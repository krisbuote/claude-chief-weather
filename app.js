// === Squamish, BC coordinates ===
const LAT = 49.7016;
const LON = -123.1558;

// === Open-Meteo API ===
const API_URL =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${LAT}&longitude=${LON}` +
  `&current=temperature_2m,apparent_temperature,relative_humidity_2m,` +
  `precipitation,weather_code,wind_speed_10m,wind_direction_10m,` +
  `dew_point_2m,uv_index` +
  `&hourly=temperature_2m,apparent_temperature,precipitation_probability,` +
  `precipitation,weather_code,wind_speed_10m,relative_humidity_2m,` +
  `dew_point_2m,freezing_level_height` +
  `&daily=weather_code,temperature_2m_max,temperature_2m_min,` +
  `precipitation_sum,precipitation_probability_max,wind_speed_10m_max,` +
  `uv_index_max,sunrise,sunset` +
  `&timezone=America%2FVancouver` +
  `&forecast_days=7`;

// === WMO Weather Code Descriptions & Icons ===
function wmoInfo(code) {
  if (code === 0)  return { desc: 'Clear sky',           icon: '☀️' };
  if (code === 1)  return { desc: 'Mainly clear',        icon: '🌤️' };
  if (code === 2)  return { desc: 'Partly cloudy',       icon: '⛅' };
  if (code === 3)  return { desc: 'Overcast',            icon: '☁️' };
  if (code <= 49)  return { desc: 'Foggy/Hazy',          icon: '🌫️' };
  if (code <= 55)  return { desc: 'Drizzle',             icon: '🌦️' };
  if (code <= 57)  return { desc: 'Freezing drizzle',    icon: '🌧️' };
  if (code <= 65)  return { desc: 'Rain',                icon: '🌧️' };
  if (code <= 67)  return { desc: 'Freezing rain',       icon: '🌨️' };
  if (code <= 75)  return { desc: 'Snow',                icon: '❄️' };
  if (code <= 77)  return { desc: 'Snow grains',         icon: '🌨️' };
  if (code <= 82)  return { desc: 'Rain showers',        icon: '🌦️' };
  if (code <= 86)  return { desc: 'Snow showers',        icon: '🌨️' };
  if (code <= 99)  return { desc: 'Thunderstorm',        icon: '⛈️' };
  return { desc: 'Unknown', icon: '🌡️' };
}

// === Climbing Score (0–100) ===
// Scoring criteria based on Squamish granite climbing best practices:
//   - Ideal temp: 10–20°C (granite friction drops in heat)
//   - Low humidity: <60% ideal; >80% = greasy rock
//   - Dew point: <10°C ideal for friction
//   - No precipitation (even recent rain = wet rock for hours)
//   - Wind: <30 km/h ideal
//   - WMO code: clear/cloudy fine; rain/snow = bad

function climbScore(temp, humidity, dewpoint, precip, wind, wmoCode) {
  let score = 100;
  const reasons = [];

  // Temperature penalty
  if (temp < 0) {
    score -= 40; reasons.push('Freezing temps');
  } else if (temp < 5) {
    score -= 20; reasons.push('Very cold');
  } else if (temp < 8) {
    score -= 8; reasons.push('Cold');
  } else if (temp >= 28) {
    score -= 25; reasons.push('Very hot — poor friction');
  } else if (temp >= 23) {
    score -= 12; reasons.push('Hot — reduced friction');
  } else if (temp >= 10 && temp <= 20) {
    score += 5; reasons.push('Ideal temperature');
  }

  // Precipitation penalty (wet rock)
  if (precip > 5) {
    score -= 50; reasons.push('Heavy rain — wet rock');
  } else if (precip > 1) {
    score -= 35; reasons.push('Rain — wet rock');
  } else if (precip > 0.2) {
    score -= 20; reasons.push('Light rain');
  } else if (precip > 0) {
    score -= 10; reasons.push('Trace precipitation');
  }

  // WMO code penalty
  if (wmoCode >= 60 && wmoCode <= 67) {
    score -= 30; reasons.push('Rain in forecast');
  } else if (wmoCode >= 70 && wmoCode <= 77) {
    score -= 35; reasons.push('Snow in forecast');
  } else if (wmoCode >= 80 && wmoCode <= 82) {
    score -= 20; reasons.push('Rain showers');
  } else if (wmoCode >= 95) {
    score -= 45; reasons.push('Thunderstorm risk');
  } else if (wmoCode >= 45 && wmoCode <= 49) {
    score -= 10; reasons.push('Foggy');
  } else if (wmoCode === 0) {
    score += 5; reasons.push('Clear skies');
  }

  // Humidity penalty (greasy rock)
  if (humidity > 90) {
    score -= 25; reasons.push('Very high humidity — slick rock');
  } else if (humidity > 80) {
    score -= 15; reasons.push('High humidity');
  } else if (humidity > 70) {
    score -= 5; reasons.push('Moderate humidity');
  } else if (humidity < 45) {
    score += 5; reasons.push('Low humidity — dry rock');
  }

  // Dew point penalty (friction killer)
  if (dewpoint > 15) {
    score -= 20; reasons.push('High dew point — sweaty holds');
  } else if (dewpoint > 10) {
    score -= 10; reasons.push('Elevated dew point');
  } else if (dewpoint < 5) {
    score += 5; reasons.push('Low dew point — crispy conditions');
  }

  // Wind penalty
  if (wind > 60) {
    score -= 30; reasons.push('Dangerous wind');
  } else if (wind > 40) {
    score -= 15; reasons.push('Strong wind');
  } else if (wind > 30) {
    score -= 8; reasons.push('Gusty');
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  // Deduplicate and filter positives for display
  const deduped = [...new Set(reasons)];
  return { score, reasons: deduped };
}

function scoreClass(score) {
  if (score >= 80) return 'great';
  if (score >= 65) return 'good';
  if (score >= 45) return 'ok';
  if (score >= 25) return 'poor';
  return 'bad';
}

function scoreVerdict(score) {
  if (score >= 80) return '🧗 Send it!';
  if (score >= 65) return '👍 Good day to climb';
  if (score >= 45) return '😐 Marginal conditions';
  if (score >= 25) return '⚠️ Poor conditions';
  return '🚫 Stay home';
}

function scoreBadgeStyle(score) {
  const cls = scoreClass(score);
  const colors = {
    great: { bg: 'rgba(76,223,138,0.15)', color: '#4cdf8a' },
    good:  { bg: 'rgba(160,223,76,0.15)', color: '#a0df4c' },
    ok:    { bg: 'rgba(245,200,66,0.15)', color: '#f5c842' },
    poor:  { bg: 'rgba(245,138,31,0.15)', color: '#f58a1f' },
    bad:   { bg: 'rgba(224,85,85,0.15)',  color: '#e05555' },
  };
  const c = colors[cls];
  return `background:${c.bg};color:${c.color}`;
}

// === Wind direction arrow ===
function windDirArrow(deg) {
  const dirs = ['N','NE','E','SE','S','SW','W','NW'];
  return dirs[Math.round(deg / 45) % 8];
}

// === Format time ===
function fmtHour(isoStr) {
  const d = new Date(isoStr);
  const h = d.getHours();
  if (h === 0) return '12 AM';
  if (h === 12) return '12 PM';
  return h < 12 ? `${h} AM` : `${h - 12} PM`;
}

function fmtDay(isoStr, short = false) {
  const d = new Date(isoStr + 'T12:00:00');
  const today = new Date();
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);

  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

  const opts = short
    ? { weekday: 'short' }
    : { weekday: 'long', month: 'short', day: 'numeric' };
  return d.toLocaleDateString('en-CA', opts);
}

// === Build rock condition alerts ===
function buildAlerts(current, daily) {
  const alerts = [];
  const { temp, humidity, dewpoint, precip, wind, wmoCode } = current;

  if (wmoCode >= 60 && wmoCode <= 99) {
    alerts.push({ level: 'red', icon: '🌧️', title: 'Active Precipitation', body: 'Rock is wet — climbing is dangerous and damages soft rock.' });
  }
  if (precip > 0 && precip <= 1 && wmoCode < 60) {
    alerts.push({ level: 'orange', icon: '💧', title: 'Recent/Trace Precipitation', body: `${precip.toFixed(1)} mm recorded. Shaded areas and slabs may still be wet.` });
  }
  if (humidity > 85) {
    alerts.push({ level: 'orange', icon: '💦', title: 'Very High Humidity', body: `${humidity}% humidity. Holds will feel slick and friction is severely reduced.` });
  } else if (humidity > 70) {
    alerts.push({ level: 'yellow', icon: '💧', title: 'Elevated Humidity', body: `${humidity}% humidity. Expect reduced friction, especially on slab routes.` });
  }
  if (dewpoint > 15) {
    alerts.push({ level: 'orange', icon: '🌡️', title: 'High Dew Point', body: `Dew point ${dewpoint.toFixed(1)}°C — expect sweaty holds and greasy rock surfaces.` });
  }
  if (temp >= 25) {
    alerts.push({ level: 'yellow', icon: '🌞', title: 'Heat Warning', body: `${temp.toFixed(1)}°C — granite friction drops significantly above 22°C. Try shaded routes.` });
  }
  if (temp < 0) {
    alerts.push({ level: 'red', icon: '🧊', title: 'Below Freezing', body: `${temp.toFixed(1)}°C — ice on holds possible. Check aspect and time of day carefully.` });
  }
  if (wind > 50) {
    alerts.push({ level: 'red', icon: '💨', title: 'High Wind Warning', body: `Winds at ${wind.toFixed(0)} km/h. Dangerous on exposed routes and big walls.` });
  } else if (wind > 30) {
    alerts.push({ level: 'yellow', icon: '💨', title: 'Gusty Conditions', body: `Winds at ${wind.toFixed(0)} km/h. Caution on slabs and multi-pitch routes.` });
  }

  // Check next 48h rain
  const todayPrecip = daily?.precipitation_sum?.[0] ?? 0;
  const tomorrowPrecip = daily?.precipitation_sum?.[1] ?? 0;
  if (todayPrecip === 0 && tomorrowPrecip === 0 && humidity < 65 && wmoCode <= 3) {
    alerts.push({ level: 'green', icon: '✅', title: 'Dry Window', body: 'No precipitation in 48-hour forecast. Rock should be dry and conditions are good.' });
  }

  if (alerts.length === 0) {
    alerts.push({ level: 'green', icon: '🧗', title: 'Conditions Look Good', body: 'No major concerns. Check hourly for any afternoon changes.' });
  }

  return alerts;
}

// === Render functions ===
function renderScore(score, reasons) {
  const card = document.getElementById('score-card');
  card.className = `climb-score-card score-${scoreClass(score)}`;
  document.getElementById('score-value').textContent = score;
  document.getElementById('score-verdict').textContent = scoreVerdict(score);

  const reasonsEl = document.getElementById('score-reasons');
  reasonsEl.innerHTML = reasons.slice(0, 5).map(r =>
    `<span class="reason-tag">${r}</span>`
  ).join('');
}

function renderCurrent(data) {
  const c = data.current;
  const { desc, icon } = wmoInfo(c.weather_code);

  document.getElementById('current-icon').textContent = icon;
  document.getElementById('current-desc').textContent = desc;
  document.getElementById('current-temp').textContent = `${c.temperature_2m.toFixed(1)}°C`;
  document.getElementById('current-feels').textContent = `Feels like ${c.apparent_temperature.toFixed(1)}°C`;
  document.getElementById('humidity').textContent = `${c.relative_humidity_2m}%`;

  const windDir = windDirArrow(c.wind_direction_10m);
  document.getElementById('wind').textContent = `${c.wind_speed_10m.toFixed(0)} km/h ${windDir}`;
  document.getElementById('dewpoint').textContent = `${c.dew_point_2m.toFixed(1)}°C`;
  document.getElementById('precip').textContent = `${c.precipitation.toFixed(1)} mm`;
  document.getElementById('uv').textContent = c.uv_index.toFixed(1);

  // Freezing level from first hourly entry
  const idx = data.hourly.time.findIndex(t => t === data.current.time.slice(0, 13) + ':00');
  const fz = idx >= 0 ? data.hourly.freezing_level_height[idx] : null;
  document.getElementById('freezing').textContent = fz != null ? `${Math.round(fz)} m` : 'N/A';
}

function renderAlerts(current, daily) {
  const alerts = buildAlerts(current, daily);
  const list = document.getElementById('alerts-list');
  list.innerHTML = alerts.map(a => `
    <div class="alert-item alert-${a.level}">
      <span class="alert-icon">${a.icon}</span>
      <span class="alert-text"><strong>${a.title}</strong>${a.body}</span>
    </div>
  `).join('');
}

function renderHourly(data) {
  const now = new Date();
  const currentHour = now.getHours();
  const todayStr = now.toISOString().slice(0, 10);

  // Show next 24 hours starting from current hour
  const times = data.hourly.time;
  const startIdx = times.findIndex(t => t.startsWith(todayStr) && parseInt(t.slice(11, 13)) >= currentHour);
  const endIdx = Math.min(startIdx + 24, times.length);
  const slice = (arr) => arr.slice(startIdx, endIdx);

  const hourlyTimes = slice(times);
  const temps = slice(data.hourly.temperature_2m);
  const precips = slice(data.hourly.precipitation);
  const precipProbs = slice(data.hourly.precipitation_probability);
  const codes = slice(data.hourly.weather_code);
  const winds = slice(data.hourly.wind_speed_10m);
  const humidities = slice(data.hourly.relative_humidity_2m);
  const dewpoints = slice(data.hourly.dew_point_2m);

  const list = document.getElementById('hourly-list');
  list.innerHTML = hourlyTimes.map((t, i) => {
    const hour = parseInt(t.slice(11, 13));
    const isNow = i === 0;
    const { score } = climbScore(temps[i], humidities[i], dewpoints[i], precips[i], winds[i], codes[i]);
    const cls = scoreClass(score);
    const { icon } = wmoInfo(codes[i]);
    const precipStr = precipProbs[i] > 0 ? `${precipProbs[i]}%` : '';

    return `
      <div class="hourly-item ${isNow ? 'current-hour' : ''}">
        <span class="hourly-time">${isNow ? 'Now' : fmtHour(t)}</span>
        <span class="hourly-icon">${icon}</span>
        <span class="hourly-temp">${temps[i].toFixed(0)}°</span>
        <span class="hourly-precip">${precipStr}</span>
        <span class="hourly-climb climb-${cls}">${score}</span>
      </div>
    `;
  }).join('');
}

function renderForecast(data) {
  const daily = data.daily;
  const temps = daily.temperature_2m_max;
  const tempsMin = daily.temperature_2m_min;
  const allMax = Math.max(...temps);
  const allMin = Math.min(...tempsMin);
  const range = allMax - allMin || 1;

  const list = document.getElementById('forecast-list');
  list.innerHTML = daily.time.map((date, i) => {
    const isToday = i === 0;
    const { icon, desc } = wmoInfo(daily.weather_code[i]);

    // Daily score using mid-day approximation
    const avgTemp = (temps[i] + tempsMin[i]) / 2;
    const { score } = climbScore(
      avgTemp,
      70,  // we don't have daily humidity; use moderate estimate
      avgTemp - 5,
      daily.precipitation_sum[i],
      daily.wind_speed_10m_max[i],
      daily.weather_code[i]
    );
    const cls = scoreClass(score);

    const barWidth = ((temps[i] - allMin) / range * 100).toFixed(0);
    const dayLabel = fmtDay(date);

    return `
      <div class="forecast-item ${isToday ? 'today' : ''}">
        <span class="forecast-day ${isToday ? '' : 'muted'}">${dayLabel}</span>
        <span class="forecast-icon">${icon}</span>
        <span class="forecast-desc">${desc}</span>
        <div class="forecast-bar-wrap">
          <div class="forecast-bar" style="width:${barWidth}%"></div>
        </div>
        <span class="forecast-temps">
          <span class="forecast-high">${temps[i].toFixed(0)}°</span>
          <span class="forecast-low">${tempsMin[i].toFixed(0)}°</span>
        </span>
        <span class="forecast-score-badge" style="${scoreBadgeStyle(score)}">${score}</span>
      </div>
    `;
  }).join('');
}

// === Main load function ===
async function loadWeather() {
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const content = document.getElementById('content');
  const lastUpdated = document.getElementById('last-updated');

  loading.classList.remove('hidden');
  error.classList.add('hidden');
  content.classList.add('hidden');

  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const c = data.current;
    const currentConditions = {
      temp: c.temperature_2m,
      humidity: c.relative_humidity_2m,
      dewpoint: c.dew_point_2m,
      precip: c.precipitation,
      wind: c.wind_speed_10m,
      wmoCode: c.weather_code,
    };

    // Today's score uses current conditions
    const { score, reasons } = climbScore(
      currentConditions.temp,
      currentConditions.humidity,
      currentConditions.dewpoint,
      currentConditions.precip,
      currentConditions.wind,
      currentConditions.wmoCode
    );

    renderScore(score, reasons);
    renderCurrent(data);
    renderAlerts(currentConditions, data.daily);
    renderHourly(data);
    renderForecast(data);

    const now = new Date();
    lastUpdated.textContent = `Updated ${now.toLocaleTimeString('en-CA', { hour: '2-digit', minute: '2-digit' })}`;

    loading.classList.add('hidden');
    content.classList.remove('hidden');
  } catch (err) {
    console.error('Weather fetch failed:', err);
    loading.classList.add('hidden');
    error.classList.remove('hidden');
  }
}

// Auto-refresh every 15 minutes
loadWeather();
setInterval(loadWeather, 15 * 60 * 1000);
