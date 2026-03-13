// ============================================================
//  Grade Pyramid Builder — Squamish Route Tracker
// ============================================================

// === Grade system (Yosemite Decimal System, sport/trad) ===
const GRADES = [
  '5.6', '5.7', '5.8', '5.9',
  '5.10a', '5.10b', '5.10c', '5.10d',
  '5.11a', '5.11b', '5.11c', '5.11d',
  '5.12a', '5.12b', '5.12c', '5.12d',
  '5.13a', '5.13b', '5.13c', '5.13d',
];

// ============================================================
//  Squamish route database
//  Fields: name, grade, area, style ('sport'|'trad'|'mixed'),
//          pitches, quality (1-3 stars), notes
// ============================================================
const ROUTES = [
  // 5.6
  { name: 'Diedre', grade: '5.6', area: 'Apron', style: 'trad', pitches: 6, quality: 3, notes: 'Classic multi-pitch on the Grand Wall Apron; stunning position' },
  { name: 'Burgers & Fries', grade: '5.6', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Friendly crack at the Smoke Bluffs; great intro to trad' },
  { name: 'Left Wing', grade: '5.6', area: 'Murrin Park', style: 'trad', pitches: 1, quality: 2, notes: 'Short slab route, good footwork practice' },

  // 5.7
  { name: 'Angel\'s Crest', grade: '5.7', area: 'Apron', style: 'trad', pitches: 8, quality: 3, notes: 'One of the best moderate multi-pitches in North America' },
  { name: 'Neat and Cool', grade: '5.7', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Perfect hand crack; quintessential Squamish granite' },
  { name: 'Chunky Monkey', grade: '5.7', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Fun single-pitch crack, popular warm-up' },
  { name: 'Fossil', grade: '5.7', area: 'Murrin Park', style: 'trad', pitches: 2, quality: 2, notes: 'Varied multi-pitch with great views of Howe Sound' },

  // 5.8
  { name: 'Squamish Buttress', grade: '5.8', area: 'Apron', style: 'trad', pitches: 4, quality: 3, notes: 'A must-do moderate, links beautiful slabs and cracks' },
  { name: 'Calculus Crack', grade: '5.8', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Sustained hand-and-fist crack; iconic splitter' },
  { name: 'Cat Crack', grade: '5.8', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Perfect finger crack seam; one of the best 5.8s around' },
  { name: 'Penny Lane', grade: '5.8', area: 'Apron', style: 'trad', pitches: 3, quality: 2, notes: 'Long slab route, confidence builder on slabby terrain' },
  { name: 'Banana Peel', grade: '5.8', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Fun short crack with a sneaky crux' },

  // 5.9
  { name: 'Exasperator', grade: '5.9', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'The most famous 5.9 in Squamish; perfect hand crack splitter' },
  { name: 'Skywalker', grade: '5.9', area: 'Apron', style: 'trad', pitches: 5, quality: 3, notes: 'Gorgeous multi-pitch mixing cracks and slabs' },
  { name: 'Diedre Direct', grade: '5.9', area: 'Apron', style: 'trad', pitches: 7, quality: 3, notes: 'Sustained and varied, one of the great Squamish classics' },
  { name: 'Butt Walk', grade: '5.9', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Wide crack / chimney experience, great for technique' },
  { name: 'Left of the Chicken', grade: '5.9', area: 'Murrin Park', style: 'trad', pitches: 1, quality: 2, notes: 'Good single-pitch crack at a quiet crag' },

  // 5.10a
  { name: 'Merci Me', grade: '5.10a', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Technical thin crack, demands precise footwork' },
  { name: 'Slot Machine', grade: '5.10a', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Classic hand crack with a crux slot section' },
  { name: 'Rock On', grade: '5.10a', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Good intro to harder sport climbing at Murrin' },
  { name: 'Leaving Home', grade: '5.10a', area: 'Apron', style: 'trad', pitches: 4, quality: 2, notes: 'Long adventure route up the Apron, airy and committing' },

  // 5.10b
  { name: 'The Sword', grade: '5.10b', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Thin seam crack, demanding footwork, a Squamish testpiece' },
  { name: 'Burly Girly', grade: '5.10b', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Sustained crack, good stepping stone to 5.11' },
  { name: 'Cornerstone', grade: '5.10b', area: 'Smoke Bluffs', style: 'trad', pitches: 2, quality: 3, notes: 'Brilliant two-pitch crack climb with an exposed finish' },
  { name: 'Trivial Pursuit', grade: '5.10b', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Popular bolted face route, good movement practice' },

  // 5.10c
  { name: 'Crescent Crack', grade: '5.10c', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Flared crack demands off-width technique; a memorable battle' },
  { name: 'Split Beaver', grade: '5.10c', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Pumpy sustained crack, technical stemming helps' },
  { name: 'Whodunnit', grade: '5.10c', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Fun bolted line, good intro to steeper sport routes' },
  { name: 'Adrenaline', grade: '5.10c', area: 'Apron', style: 'trad', pitches: 3, quality: 2, notes: 'Technical slab pitches high on the Apron with great exposure' },

  // 5.10d
  { name: 'Magic Carpet Ride', grade: '5.10d', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Excellent thin crack and face, balancy and technical' },
  { name: 'Freeway', grade: '5.10d', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'High-quality sustained crack, pushes the 5.10 boundary' },
  { name: 'Burning Daylight', grade: '5.10d', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Pumpy endurance sport route, good for power-endurance training' },
  { name: 'Cruel Shoes', grade: '5.10d', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Fingery seam requiring delicate footwork and composure' },

  // 5.11a
  { name: 'Layback and Enjoy It', grade: '5.11a', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Sustained layback crack, pumpy and brilliant' },
  { name: 'Neat and Tidy', grade: '5.11a', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Thin crack with a sharper crux, logical step from Neat and Cool' },
  { name: 'Borderline', grade: '5.11a', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Popular sport route, crimpy face climbing on good rock' },
  { name: 'Black Dyke', grade: '5.11a', area: 'Apron', style: 'trad', pitches: 2, quality: 2, notes: 'Balancy slab pitches following a striking dark dike' },

  // 5.11b
  { name: 'Gold Digger', grade: '5.11b', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Thin finger crack in a corner, technical and rewarding' },
  { name: 'Crime Wave', grade: '5.11b', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Fun overhanging sport route, great for building steeper fitness' },
  { name: 'Preamble', grade: '5.11b', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Technical finger crack, committing and sustained' },
  { name: 'Out to Lunch', grade: '5.11b', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Endurance bolted route with a stiff finish' },

  // 5.11c
  { name: 'Stir It Up', grade: '5.11c', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Beautiful thin crack, one of the best 5.11s at the Bluffs' },
  { name: 'Psyche', grade: '5.11c', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Classic sport route, steep and sustained with great moves' },
  { name: 'Thin Ice', grade: '5.11c', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Runout thin seam requiring total commitment' },
  { name: 'Sticky Fingers', grade: '5.11c', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Balancy and technical, good for slab confidence' },

  // 5.11d
  { name: 'Dumpster Fire', grade: '5.11d', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Hard crack crux off a rest, then sustained to the anchor' },
  { name: 'Post Mortem', grade: '5.11d', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Powerful move off the ground into sustained face climbing' },
  { name: 'Double Vision', grade: '5.11d', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Classic Murrin sport line, sequences well once decoded' },
  { name: 'Invisible Idiot', grade: '5.11d', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Challenging thin crack, demanding for the grade' },

  // 5.12a
  { name: 'Wild Thing', grade: '5.12a', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'One of Squamish\'s best 5.12s; bouldery start then sustained' },
  { name: 'The Groove', grade: '5.12a', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'Fingery groove crack requiring excellent footwork and technique' },
  { name: 'Burning Void', grade: '5.12a', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Power-endurance sport route on good rock' },
  { name: 'Borderline Crack', grade: '5.12a', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Hard finger crack, great training ground for steep crack skills' },

  // 5.12b
  { name: 'Latin Lover', grade: '5.12b', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'High-quality sustained sport route with beautiful movement' },
  { name: 'Wailing Wall', grade: '5.12b', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Continuous difficulty from start to anchor' },
  { name: 'Presto', grade: '5.12b', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 2, notes: 'Technical face and crack climbing, demanding and precise' },

  // 5.12c
  { name: 'The Persistence of Memory', grade: '5.12c', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Technical, thought-provoking sequence on vertical rock' },
  { name: 'Cobra Crack', grade: '5.12c', area: 'Smoke Bluffs', style: 'trad', pitches: 1, quality: 3, notes: 'World-renowned finger crack, one of the finest 5.12s anywhere' },
  { name: 'The Blowhard', grade: '5.12c', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Sustained crimping on slightly featured vertical wall' },

  // 5.12d
  { name: 'The Chief Overhangs', grade: '5.12d', area: 'The Chief', style: 'sport', pitches: 1, quality: 3, notes: 'Powerful roof sequence on the Chief\'s north face; spectacular position' },
  { name: 'Remembrance', grade: '5.12d', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 2, notes: 'Hard power-endurance testpiece, few holds above good' },

  // 5.13a
  { name: 'The Grand Wall', grade: '5.13a', area: 'The Chief', style: 'trad', pitches: 9, quality: 3, notes: 'Legendary multi-pitch; Split Pillar and Perry\'s Layback are the cruxes' },
  { name: 'Oxygen', grade: '5.13a', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Sustained crimping with a tough clip, polished but brilliant' },

  // 5.13b
  { name: 'Power of Lard', grade: '5.13b', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Iconic boulder problem start into sustained wall climbing' },

  // 5.13c
  { name: 'The Red Dragon', grade: '5.13c', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Elite technical face route, one of Squamish\'s hardest sport lines' },

  // 5.13d
  { name: 'Big Daddy', grade: '5.13d', area: 'Murrin Park', style: 'sport', pitches: 1, quality: 3, notes: 'Squamish\'s hardest established sport route; power meets endurance' },
];

// ============================================================
//  Pyramid logic
// ============================================================

// For a healthy pyramid: each grade below the highest should have
// ~2× the routes of the grade above it. We allow some flexibility.
// "Ideal" counts are calculated dynamically from the top down.
function idealCounts(highestGradeIdx, topCount = 1) {
  const counts = {};
  counts[GRADES[highestGradeIdx]] = topCount;
  let prev = topCount;
  for (let i = highestGradeIdx - 1; i >= 0 && i >= highestGradeIdx - 6; i--) {
    prev = Math.round(prev * 2);
    counts[GRADES[i]] = prev;
  }
  return counts;
}

// ============================================================
//  State
// ============================================================
let ticks = loadTicks();      // [{ id, grade, style, name, date }]
let tickedRouteNames = new Set(ticks.map(t => t.name.toLowerCase()).filter(Boolean));

function loadTicks() {
  try {
    const raw = localStorage.getItem('pyramid_ticks');
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveTicks() {
  localStorage.setItem('pyramid_ticks', JSON.stringify(ticks));
}

function addTick(grade, style, name) {
  const tick = { id: Date.now(), grade, style, name: name.trim(), date: new Date().toISOString() };
  ticks.unshift(tick);
  if (tick.name) tickedRouteNames.add(tick.name.toLowerCase());
  saveTicks();
  render();
}

function removeTick(id) {
  const tick = ticks.find(t => t.id === id);
  ticks = ticks.filter(t => t.id !== id);
  // Rebuild ticked names
  tickedRouteNames = new Set(ticks.map(t => t.name.toLowerCase()).filter(Boolean));
  saveTicks();
  render();
}

function tickRouteByName(routeName, routeGrade) {
  const already = ticks.find(t => t.name.toLowerCase() === routeName.toLowerCase());
  if (already) {
    removeTick(already.id);
  } else {
    addTick(routeGrade, 'redpoint', routeName);
  }
}

// ============================================================
//  Grade counts from ticks
// ============================================================
function gradeCounts() {
  const counts = {};
  for (const g of GRADES) counts[g] = 0;
  for (const t of ticks) {
    if (counts[t.grade] !== undefined) counts[t.grade]++;
  }
  return counts;
}

function highestGradeIdx(counts) {
  for (let i = GRADES.length - 1; i >= 0; i--) {
    if (counts[GRADES[i]] > 0) return i;
  }
  return -1;
}

// ============================================================
//  Pyramid health score
// ============================================================
function pyramidHealth(counts, topIdx) {
  if (topIdx < 0) return null;
  const ideal = idealCounts(topIdx);
  let score = 0, total = 0;
  for (const [grade, need] of Object.entries(ideal)) {
    const have = counts[grade] ?? 0;
    score += Math.min(have, need);
    total += need;
  }
  const pct = total > 0 ? Math.round(score / total * 100) : 0;
  if (pct >= 90) return '⭐⭐⭐';
  if (pct >= 70) return '⭐⭐';
  if (pct >= 40) return '⭐';
  return 'Flat';
}

// ============================================================
//  Suggestions — which grades to focus on and what to climb
// ============================================================
function buildSuggestions(counts, topIdx) {
  if (topIdx < 0) return [];
  const ideal = idealCounts(topIdx);
  const suggestions = [];

  // Find grades with gaps
  const gapGrades = [];
  for (const [grade, need] of Object.entries(ideal)) {
    const have = counts[grade] ?? 0;
    if (have < need) {
      gapGrades.push({ grade, have, need, deficit: need - have });
    }
  }

  // Also suggest the next project grade (one above top)
  if (topIdx + 1 < GRADES.length) {
    const projGrade = GRADES[topIdx + 1];
    gapGrades.push({ grade: projGrade, have: counts[projGrade] ?? 0, need: 0, deficit: 0, isProject: true });
  }

  for (const item of gapGrades) {
    const routesForGrade = ROUTES.filter(r => r.grade === item.grade)
      .sort((a, b) => b.quality - a.quality);
    suggestions.push({ ...item, routes: routesForGrade });
  }

  return suggestions;
}

// ============================================================
//  Render
// ============================================================
function render() {
  const counts = gradeCounts();
  const topIdx = highestGradeIdx(counts);
  const total = ticks.length;

  // Stats
  const statsSection = document.getElementById('stats-section');
  const logSection = document.getElementById('log-section');
  if (total > 0) {
    statsSection.style.display = '';
    logSection.style.display = '';
  } else {
    statsSection.style.display = 'none';
    logSection.style.display = 'none';
  }

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-highest').textContent = topIdx >= 0 ? GRADES[topIdx] : '—';
  document.getElementById('stat-pyramid').textContent = pyramidHealth(counts, topIdx) ?? '—';

  // Count gaps
  let gaps = 0;
  if (topIdx >= 0) {
    const ideal = idealCounts(topIdx);
    for (const [g, need] of Object.entries(ideal)) {
      if ((counts[g] ?? 0) < need) gaps++;
    }
  }
  document.getElementById('stat-gaps').textContent = gaps;

  renderPyramid(counts, topIdx);
  renderSuggestions(counts, topIdx);
  renderLog();
}

function renderPyramid(counts, topIdx) {
  const chart = document.getElementById('pyramid-chart');
  const empty = document.getElementById('pyramid-empty');

  if (topIdx < 0) {
    chart.innerHTML = '';
    empty.style.display = '';
    return;
  }
  empty.style.display = 'none';

  const ideal = idealCounts(topIdx);
  // Show grades from topIdx+1 down to max(0, topIdx-7)
  const startShow = Math.min(topIdx + 1, GRADES.length - 1);
  const endShow = Math.max(0, topIdx - 7);

  const gradesToShow = [];
  for (let i = startShow; i >= endShow; i--) {
    gradesToShow.push(GRADES[i]);
  }

  const maxCount = Math.max(...gradesToShow.map(g => Math.max(counts[g] ?? 0, ideal[g] ?? 0, 1)));

  chart.innerHTML = gradesToShow.map(grade => {
    const have = counts[grade] ?? 0;
    const need = ideal[grade] ?? 0;
    const isTop = GRADES.indexOf(grade) === topIdx;
    const isAbove = GRADES.indexOf(grade) > topIdx;

    let barClass, barWidth, needText, needClass;
    const barPct = n => Math.round(n / maxCount * 100);

    if (isAbove) {
      // Project level — show what user has (possibly 0)
      barClass = have > 0 ? 'project' : 'gap';
      barWidth = have > 0 ? barPct(have) : 0;
      needText = have > 0 ? `${have}` : 'project';
      needClass = 'gap';
    } else if (have === 0 && need > 0) {
      barClass = 'gap';
      barWidth = 0;
      needText = `need ${need}`;
      needClass = 'gap';
    } else if (have >= need) {
      barClass = need === 0 ? 'solid' : 'solid';
      barWidth = barPct(have);
      needText = `+${have - need > 0 ? have - need : ''}`.replace('+ ', '+') || '✓';
      needText = have >= need ? (have > need ? `+${have - need}` : '✓') : '';
      needClass = 'over';
    } else {
      barClass = 'working';
      barWidth = barPct(have);
      needText = `${have}/${need}`;
      needClass = 'under';
    }

    const targetPct = need > 0 ? barPct(need) : 0;
    const gradeIdx = GRADES.indexOf(grade);
    const gradeClass = isTop ? 'is-highest' : (isAbove ? 'is-project' : '');
    const countLabel = have > 0 ? `${have}` : '';

    return `
      <div class="pyramid-row">
        <span class="pyramid-grade ${gradeClass}">${grade}</span>
        <div class="bar-track">
          <div class="bar-fill ${barClass}" style="width:${barWidth}%">
            ${countLabel ? `<span class="bar-count">${countLabel}</span>` : ''}
          </div>
          ${targetPct > 0 ? `<div class="bar-target" style="left:${targetPct}%"></div>` : ''}
        </div>
        <span class="pyramid-need ${needClass}">${needText}</span>
      </div>
    `;
  }).join('');
}

function renderSuggestions(counts, topIdx) {
  const container = document.getElementById('suggestions-list');
  const empty = document.getElementById('suggestions-empty');
  const suggestions = buildSuggestions(counts, topIdx);

  if (suggestions.length === 0) {
    empty.style.display = '';
    container.innerHTML = '';
    return;
  }
  empty.style.display = 'none';

  container.innerHTML = suggestions.map(item => {
    if (item.routes.length === 0) return '';

    let headerClass, headerLabel, icon;
    if (item.isProject) {
      headerClass = 'grade-header-proj';
      headerLabel = `${item.grade} — Next project grade`;
      icon = '🎯';
    } else if (item.deficit >= 3) {
      headerClass = 'grade-header-fill';
      headerLabel = `${item.grade} — Fill the gap (need ${item.deficit} more)`;
      icon = '📍';
    } else {
      headerClass = 'grade-header-warm';
      headerLabel = `${item.grade} — Almost there (${item.have}/${item.need})`;
      icon = '🔥';
    }

    const cards = item.routes.map(route => {
      const isTicked = tickedRouteNames.has(route.name.toLowerCase());
      const stars = '★'.repeat(route.quality) + '☆'.repeat(3 - route.quality);
      const styleIcon = route.style === 'trad' ? '🪨' : route.style === 'sport' ? '🔩' : '⚡';
      const pitchLabel = route.pitches > 1 ? `${route.pitches}p` : '1 pitch';
      return `
        <div class="route-card ${isTicked ? 'ticked' : ''}">
          <div>
            <div class="route-name ${isTicked ? 'ticked-name' : ''}">${route.name}</div>
            <div class="route-meta">
              <span>${styleIcon} ${route.style}</span>
              <span>${pitchLabel}</span>
              <span>${route.area}</span>
              <span title="Quality">${stars}</span>
            </div>
            <div class="route-meta" style="margin-top:0.3rem; color: var(--text-muted); font-style: italic; font-size:0.76rem">${route.notes}</div>
          </div>
          <div class="route-right">
            <span class="route-grade-badge">${route.grade}</span>
            <button class="btn-tick ${isTicked ? 'ticked-btn' : ''}"
              data-action="tick-route"
              data-route-name="${route.name.replace(/"/g, '&quot;')}"
              data-route-grade="${route.grade}">
              ${isTicked ? '✓ Ticked' : '+ Tick'}
            </button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="suggestions-grade-group">
        <div class="suggestions-grade-header ${headerClass}">${icon} ${headerLabel}</div>
        <div class="route-cards">${cards}</div>
      </div>
    `;
  }).join('');
}

function renderLog() {
  const list = document.getElementById('log-list');
  const count = document.getElementById('log-count');
  count.textContent = ticks.length;

  if (ticks.length === 0) {
    list.innerHTML = '';
    return;
  }

  list.innerHTML = ticks.map(t => {
    const routeDisplay = t.name || '<em style="opacity:0.5">unnamed</em>';
    const dateStr = new Date(t.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
    return `
      <div class="log-item">
        <span class="log-grade">${t.grade}</span>
        <span class="log-route-name">${routeDisplay}</span>
        <span class="log-style style-${t.style}">${t.style}</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">${dateStr}</span>
        <button class="btn-remove" data-action="remove-tick" data-tick-id="${t.id}" title="Remove">✕</button>
      </div>
    `;
  }).join('');
}

// ============================================================
//  Populate grade selector
// ============================================================
function populateGradeSelect() {
  const sel = document.getElementById('grade-select');
  sel.innerHTML = GRADES.map(g => `<option value="${g}">${g}</option>`).join('');
  // Default to 5.10a as a reasonable starting grade
  sel.value = '5.10a';
}

// ============================================================
//  Event listeners — log form
// ============================================================
document.getElementById('btn-log').addEventListener('click', () => {
  const grade = document.getElementById('grade-select').value;
  const style = document.getElementById('style-select').value;
  const name = document.getElementById('route-name').value;
  addTick(grade, style, name);
  document.getElementById('route-name').value = '';
  document.getElementById('route-name').focus();
});

document.getElementById('route-name').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('btn-log').click();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm('Remove all ticks and start fresh?')) {
    ticks = [];
    tickedRouteNames = new Set();
    saveTicks();
    render();
  }
});

// ============================================================
//  Event delegation — suggestions tick buttons
// ============================================================
document.getElementById('suggestions-list').addEventListener('click', e => {
  const btn = e.target.closest('[data-action="tick-route"]');
  if (!btn) return;
  const name  = btn.dataset.routeName;
  const grade = btn.dataset.routeGrade;
  tickRouteByName(name, grade);
});

// ============================================================
//  Event delegation — log remove buttons
// ============================================================
document.getElementById('log-list').addEventListener('click', e => {
  const btn = e.target.closest('[data-action="remove-tick"]');
  if (!btn) return;
  removeTick(Number(btn.dataset.tickId));
});

// ============================================================
//  Import feature
// ============================================================

// Build a name→route lookup for fast matching
const ROUTE_BY_NAME = new Map(ROUTES.map(r => [r.name.toLowerCase(), r]));

// Accepted grade patterns: 5.9, 5.10a, 5.10A  (case-insensitive)
const GRADE_RE = /\b(5\.\d{1,2}[a-dA-D]?)\b/;

/**
 * Parse an import blob. Each line is one of:
 *   "5.10a Exasperator"  — explicit grade first
 *   "Exasperator 5.10a"  — explicit grade last
 *   "Exasperator"        — no grade, try DB lookup
 *   "#..."               — comment / header, skip
 *
 * Returns array of { name, grade, style:'redpoint', matched:bool }
 */
function parseImport(text) {
  const results = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;

    const gradeMatch = line.match(GRADE_RE);
    const grade = gradeMatch ? gradeMatch[1].toLowerCase() : null;
    // normalise grade: 5.10A → 5.10a
    const normGrade = grade ? grade.toLowerCase() : null;

    // Route name = line with the grade token stripped
    const nameRaw = gradeMatch ? line.replace(gradeMatch[0], '').trim() : line;
    const name = nameRaw.replace(/^[-–—,]+|[-–—,]+$/g, '').trim();

    if (!name && !normGrade) continue;

    // Try DB match by name
    const dbRoute = ROUTE_BY_NAME.get(name.toLowerCase());
    const finalGrade = normGrade
      ? (GRADES.includes(normGrade) ? normGrade : null)
      : (dbRoute ? dbRoute.grade : null);

    if (!finalGrade) continue;   // can't determine grade — skip

    results.push({
      name: dbRoute ? dbRoute.name : name,   // prefer canonical casing
      grade: finalGrade,
      style: 'redpoint',
      matched: !!dbRoute,
    });
  }
  return results;
}

function showImportPreview(parsed) {
  const preview = document.getElementById('import-preview');
  const previewBody = document.getElementById('import-preview-body');
  const btnConfirm = document.getElementById('btn-import-confirm');

  if (parsed.length === 0) {
    previewBody.innerHTML = '<p class="import-note">Nothing recognised. Make sure each line has a grade (e.g. <code>5.10a Exasperator</code>) or matches a known Squamish route name.</p>';
    btnConfirm.disabled = true;
  } else {
    const dupes = parsed.filter(r => tickedRouteNames.has(r.name.toLowerCase())).length;
    const newCount = parsed.length - dupes;
    previewBody.innerHTML = `
      <p class="import-note">${parsed.length} route${parsed.length !== 1 ? 's' : ''} found &nbsp;·&nbsp; <strong>${newCount} new</strong>${dupes ? ` &nbsp;·&nbsp; ${dupes} already ticked (will be skipped)` : ''}</p>
      <div class="import-table">
        ${parsed.map(r => {
          const isDupe = tickedRouteNames.has(r.name.toLowerCase());
          return `<div class="import-row ${isDupe ? 'import-dupe' : ''}">
            <span class="import-row-grade">${r.grade}</span>
            <span class="import-row-name">${r.name}</span>
            <span class="import-row-status">${isDupe ? '↩ skip' : r.matched ? '✓ matched' : '+ new'}</span>
          </div>`;
        }).join('')}
      </div>`;
    btnConfirm.disabled = newCount === 0;
  }
  preview.style.display = '';
  btnConfirm.dataset.pendingJson = JSON.stringify(parsed);
}

document.getElementById('btn-import-preview').addEventListener('click', () => {
  const text = document.getElementById('import-textarea').value;
  const parsed = parseImport(text);
  showImportPreview(parsed);
});

document.getElementById('btn-import-confirm').addEventListener('click', () => {
  const parsed = JSON.parse(document.getElementById('btn-import-confirm').dataset.pendingJson || '[]');
  let added = 0;
  for (const r of parsed) {
    if (!tickedRouteNames.has(r.name.toLowerCase())) {
      addTick(r.grade, r.style, r.name);
      added++;
    }
  }
  document.getElementById('import-textarea').value = '';
  document.getElementById('import-preview').style.display = 'none';
  document.getElementById('import-section').classList.remove('open');
  if (added > 0) render();
});

document.getElementById('btn-import-toggle').addEventListener('click', () => {
  const sec = document.getElementById('import-section');
  sec.classList.toggle('open');
  if (!sec.classList.contains('open')) {
    document.getElementById('import-preview').style.display = 'none';
  }
});

// ============================================================
//  Init
// ============================================================
populateGradeSelect();
render();
