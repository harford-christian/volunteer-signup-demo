'use strict';
/*
 * Talon volunteer sign-ups: a clickable sample.
 * Everything lives in memory; nothing is saved or sent.
 *
 * The games, times, jobs and names come from the AD's 2027 basketball master sheet (as of 11/24).
 * The sheet has no phone numbers or emails, so none are shown for those people.
 * Columns: date, team, start (24h), team running concessions, concession volunteers, scoreboard, shot clock, gate.
 * '' = still open; 'x…' = job not needed for that game (no shot clock for middle school).
 *
 * Modeled on Talon v2's sign-up lists (signups/{l}, items = shifts, claims = people) and the
 * game-day worker plan (jobs per home game; a slot can belong to a group, such as a team).
 */

var TODAY = '2026-12-01'; // the sample's "today" (a Tuesday)

var SHEET = [
  ["2026-11-20", "Girls V", "16:15", "", "Coach Ann-Marie", "Tenley Lucker", "Trevor Prevost", "Andrew Tallman"],
  ["2026-12-04", "Girls V", "15:50", "", "Coach Ann-Marie", "Tenley Lucker", "Erwin Henz", "Jason + Meredith Kondilas"],
  ["2026-12-04", "Girls V", "17:20", "", "Coach Ann-Marie", "Tenley Lucker", "Erwin Henz", "Jason + Meredith Kondilas"],
  ["2026-12-04", "Boys V", "18:50", "", "Coach Ann-Marie + Diane Kurek", "Rachel Boin", "Layla Polun", ""],
  ["2026-12-04", "Boys V", "20:20", "", "Coach Ann-Marie", "Irma Henz", "Layla Polun", ""],
  ["2026-12-05", "Girls V", "09:30", "Boys V", "", "Adison Wathne", "Erwin Henz", ""],
  ["2026-12-05", "Boys V", "11:15", "", "Kelly Volmer", "Irma Henz", "Layla Polun", ""],
  ["2026-12-05", "Girls V", "13:00", "Boys V", "", "", "Erwin Henz", ""],
  ["2026-12-05", "Boys V", "14:45", "", "Kelly Volmer", "Rachel Boin", "Irma Henz", ""],
  ["2027-01-04", "Girls MS \"A\"", "16:00", "Boys MS", "", "Layla Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-04", "Boys MS \"A\"", "17:15", "Girls MS", "", "Nora Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-05", "Boys MS \"A\"", "16:00", "", "Holbrook family", "Nora Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-05", "Girls V", "17:15", "Boys V", "", "", "", ""],
  ["2027-01-05", "Boys V", "18:30", "", "Jason + Meredith Kondilas", "Rachel Boin", "Irma Henz", "Justin Polun"],
  ["2027-01-07", "Girls MS \"A\"", "16:00", "Boys MS", "", "Layla Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-07", "Boys MS \"A\"", "17:15", "Girls MS", "", "Nora Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-11", "Girls V", "16:15", "", "Coach Ann-Marie", "", "Tenley Lucker", ""],
  ["2027-01-11", "Boys JV", "17:45", "", "Coach Ann-Marie", "", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-11", "Boys V", "19:15", "", "Coach Ann-Marie", "Rachel Boin", "Irma Henz", "Justin Polun"],
  ["2027-01-12", "Boys JV", "15:50", "", "Jason + Meredith Kondilas", "Rachel Boin", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-12", "Girls V", "17:00", "Boys V", "", "", "Tenley Lucker", ""],
  ["2027-01-12", "Boys V", "18:15", "Girls V", "", "Rachel Boin", "Irma Henz", "Justin Polun"],
  ["2027-01-14", "Girls MS \"A\"", "16:00", "Boys MS \"A\"", "", "Layla Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-14", "Boys MS \"B\"", "17:15", "Girls MS \"A\"", "", "Nora Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-14", "Girls V", "18:30", "Boys MS \"A\"", "", "", "", ""],
  ["2027-01-19", "Boys MS \"A\"", "16:00", "Boys V", "", "Layla Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-19", "Boys V", "17:15", "Boys MS \"A\"", "", "Rachel Boin", "Layla Polun", "Justin Polun"],
  ["2027-01-19", "Girls V", "18:45", "Boys V", "", "", "", ""],
  ["2027-01-21", "Boys JV", "16:00", "", "Coach Ann-Marie", "Rachel Boin", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-01-21", "Girls V", "17:30", "", "Coach Ann-Marie", "Tenley Lucker", "", ""],
  ["2027-01-21", "Boys V", "19:00", "", "Coach Ann-Marie", "", "Irma Henz", "Justin Polun"],
  ["2027-02-01", "Girls MS \"A\"", "16:00", "", "Coach Ann-Marie", "Layla Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-02-01", "Boys MS \"A\"", "17:15", "", "Coach Ann-Marie", "Nora Polun", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-02-01", "Boys JV", "18:30", "", "Coach Ann-Marie", "", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-02-02", "Girls V", "16:30", "", "Diane Kurek", "Tenley Lucker", "", ""],
  ["2027-02-02", "Boys V", "18:00", "Girls V", "", "Rachel Boin", "Irma Henz", "Justin Polun"],
  ["2027-02-04", "Boys JV", "16:30", "Girls V", "", "Rachel Boin", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-02-04", "Girls V", "17:45", "Boys JV", "", "Tenley Lucker", "", ""],
  ["2027-02-04", "Boys V", "19:15", "Girls V", "Angie Boin & _____________", "Rachel Boin", "Irma Henz", "Justin Polun"],
  ["2027-02-05", "Boys JV", "16:00", "", "Coach Ann-Marie", "", "xxxxxxxxxxxxxx", "Justin Polun"],
  ["2027-02-05", "Girls V", "17:30", "", "Coach Ann-Marie", "Tenley Lucker", "", ""],
  ["2027-02-05", "Boys V", "19:00", "", "Coach Ann-Marie", "Rachel Boin", "Irma Henz", "Justin Polun"]
];

var TEAMS = ['Girls V', 'Boys V', 'Boys JV', 'Girls MS "A"', 'Boys MS "A"', 'Boys MS "B"'].map(function (n) { return { name: n }; });
var CLASSES = ['Senior class', 'Junior class', 'Sophomore class', 'Freshman class'].map(function (n) { return { name: n }; });
var JOBS = ["Eagle's Nest (concessions)", 'Scoreboard', 'Shot clock', 'Gate', 'Hospitality room', 'Team snacks', 'Setup / cleanup'];
var HOME_GAMES = []; // every home game on the sheet already has an event

var seq = 100;
function uid(p) { seq++; return (p || 'x') + seq; }

function S(job, start, end, need, note, claims, group) {
  return { id: uid('s'), job: job, start: start, end: end, need: need, note: note || '', claims: claims || [], group: group || null };
}
function claim(name) { return { id: uid('c'), name: name, email: '', phone: '', family: '', status: null }; }
/** "Jason + Meredith Kondilas" → ["Jason Kondilas", "Meredith Kondilas"]; "Angie Boin & ____" → ["Angie Boin", null (open)]. */
function names(cell) {
  var parts = cell.split(/\s*[+&]\s*/).map(function (p) { return p.trim(); });
  var last = parts[parts.length - 1].split(/\s+/);
  return parts.map(function (p) {
    if (!p || /^_+$/.test(p)) return null;
    if (!/\s/.test(p) && last.length > 1 && !/^_+$/.test(last[last.length - 1])) return p + ' ' + last[last.length - 1];
    return p;
  });
}
function addMin(t, m) { var p = t.split(':'), x = +p[0] * 60 + +p[1] + m; return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); }

function seed() {
  seq = 100;
  var byDate = {};
  SHEET.forEach(function (r) { (byDate[r[0]] = byDate[r[0]] || []).push(r); });
  var events = Object.keys(byDate).sort().map(function (date) {
    var games = byDate[date].slice().sort(function (a, b) { return a[2].localeCompare(b[2]); });
    var shifts = [];
    games.forEach(function (g, i) {
      var start = g[2], end = games[i + 1] ? games[i + 1][2] : addMin(start, 90), note = g[1] + ' game';
      if (g[3]) shifts.push(S("Eagle's Nest (concessions)", start, end, 2, note + ' · run by the ' + g[3] + ' team', [], { label: g[3] + ' team', contact: 'The ' + g[3] + ' families cover the stand' }));
      if (g[4] || !g[3]) {
        var ppl = g[4] ? names(g[4]) : [null];
        shifts.push(S("Eagle's Nest (concessions)", start, end, ppl.length, note, ppl.filter(Boolean).map(claim)));
      }
      [['Scoreboard', g[5]], ['Shot clock', g[6]], ['Gate', g[7]]].forEach(function (j) {
        if (/^x+$/i.test(j[1])) return; // not needed for this game
        var ppl = j[1] ? names(j[1]) : [null];
        shifts.push(S(j[0], start, end, ppl.length, note, ppl.filter(Boolean).map(claim)));
      });
    });
    var teams = []; games.forEach(function (g) { if (teams.indexOf(g[1]) < 0) teams.push(g[1]); });
    return { id: 'e' + date.replace(/-/g, ''), gameId: 'sheet', date: date, title: teams.join(' & ') + ' basketball',
      sub: games.map(function (g) { return g[1] + ' ' + t12(g[2]); }).join(' · '), repeat: false, auto: false, shifts: shifts };
  });
  return {
    events: events,
    sel: 'e20261204',
    daySel: 'e20261204',
    vol: { screen: 'list', eventId: 'e20261205', shiftId: null, people: 1, lastIds: [], email: '' }
  };
}

var state = seed();
var view = 'ad';

/* ---------- helpers ---------- */
function h(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function d8(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
var DOWL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function fmtDay(iso) { var d = d8(iso); return DOW[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
function daysFrom(iso) { return Math.round((d8(iso) - d8(TODAY)) / 864e5); }
function when(iso) { var n = daysFrom(iso); if (n === 0) return 'today'; if (n === 1) return 'tomorrow'; if (n > 1 && n < 7) return DOWL[d8(iso).getDay()]; return fmtDay(iso); }
function t12(t) { var p = t.split(':'); var hh = +p[0]; return ((hh + 11) % 12 + 1) + ':' + p[1]; }
function ampm(t) { return +t.split(':')[0] >= 12 ? 'PM' : 'AM'; }
function span(s) { return t12(s.start) + (ampm(s.start) !== ampm(s.end) ? ' ' + ampm(s.start) : '') + '–' + t12(s.end) + ' ' + ampm(s.end); }
function initials(n) { return n.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
function ev(id) { return state.events.find(function (e) { return e.id === id; }); }
function findShift(id) { for (var i = 0; i < state.events.length; i++) { var s = state.events[i].shifts.find(function (x) { return x.id === id; }); if (s) return { e: state.events[i], s: s }; } return null; }
function findClaim(id) { for (var i = 0; i < state.events.length; i++) for (var j = 0; j < state.events[i].shifts.length; j++) { var s = state.events[i].shifts[j]; var c = s.claims.find(function (x) { return x.id === id; }); if (c) return { e: state.events[i], s: s, c: c }; } return null; }
function open(s) { return s.group ? 0 : Math.max(0, s.need - s.claims.length); }
function filled(s) { return s.group ? s.need : Math.min(s.need, s.claims.length); }
function evOpen(e) { return e.shifts.reduce(function (a, s) { return a + open(s); }, 0); }
function evNeed(e) { return e.shifts.reduce(function (a, s) { return a + s.need; }, 0); }
function evFilled(e) { return e.shifts.reduce(function (a, s) { return a + filled(s); }, 0); }
function people(e) { var out = []; e.shifts.forEach(function (s) { s.claims.forEach(function (c) { out.push({ s: s, c: c }); }); }); return out; }
function sorted(e) { return e.shifts.slice().sort(function (a, b) { return a.start.localeCompare(b.start) || jobRank(a.job) - jobRank(b.job); }); }
function jobRank(j) { var i = JOBS.indexOf(j); return i < 0 ? 99 : i; }
function upcoming() { return state.events.filter(function (e) { return e.date >= TODAY; }).sort(function (a, b) { return a.date.localeCompare(b.date); }); }
function past() { return state.events.filter(function (e) { return e.date < TODAY; }).sort(function (a, b) { return b.date.localeCompare(a.date); }); }
function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
function cloneShifts(e) { return e.shifts.map(function (s) { return S(s.job, s.start, s.end, s.need, s.note, [], s.group ? { label: s.group.label, contact: s.group.contact } : null); }); }

var toastTimer;
function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('on'); }, 3600); }

/* ---------- top-level render ---------- */
function render() {
  document.querySelectorAll('.views button').forEach(function (b) { if (b.dataset.view === view) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  var app = document.getElementById('app');
  buildPrint();
  app.innerHTML = view === 'ad' ? renderAD() : view === 'vol' ? renderVol() : view === 'day' ? renderDay() : renderWhy();
}

/* ---------- AD view ---------- */
function needLine(e) {
  var n = evOpen(e);
  if (!n) return '<div class="need ok"><b>✓</b><span>' + h(cap(when(e.date))) + ' is fully staffed</span></div>';
  return '<div class="need"><b class="num">' + n + '</b><span>Still need ' + n + ' for ' + h(when(e.date)) + '<br><small style="font-weight:400">' + h(e.title) + '</small></span></div>';
}
function contact(c) {
  var bits = [c.phone, c.email, c.family].filter(Boolean).map(h);
  return bits.length ? bits.join(' · ') : 'From the master sheet · no phone or email on file yet';
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function renderAD() {
  var up = upcoming();
  var e = ev(state.sel) || up[0];
  if (e) state.sel = e.id;
  var next = up.filter(function (x) { return evOpen(x) > 0; })[0] || up[0];
  var side = '<aside class="side">' +
    (next ? needLine(next) : '') +
    '<div class="spread"><span class="label">Upcoming</span><button class="btn small primary" data-act="new-event">+ New event</button></div>' +
    '<div class="list">' + (up.length ? up.map(evRow).join('') : '<div class="item"><span class="empty">No events yet.</span></div>') + '</div>' +
    (past().length ? '<span class="label">Past · history of who helped</span><div class="list">' + past().map(evRow).join('') + '</div>' : '') +
    '</aside>';
  return '<div class="ad-grid">' + side + '<section style="display:grid;gap:14px;min-width:0">' + (e ? renderEvent(e) : '<p class="empty">Create an event to start.</p>') + '</section></div>';
}

function evRow(e) {
  var d = d8(e.date), n = evOpen(e), need = evNeed(e), f = evFilled(e);
  var isPast = e.date < TODAY;
  var tag = isPast ? '<span class="chip">' + plural(people(e).length, 'helper') + '</span>'
    : n ? '<span class="pill warn">' + n + ' open</span>' : '<span class="pill ok">Full</span>';
  return '<button class="item' + (e.id === state.sel ? ' sel' : '') + '" data-act="sel-event" data-id="' + e.id + '">' +
    '<span class="date"><small>' + DOW[d.getDay()] + '</small><b>' + d.getDate() + '</b><small>' + MON[d.getMonth()] + '</small></span>' +
    '<span class="grow"><span class="t" style="display:block">' + h(e.title) + '</span>' +
    (isPast ? '' : '<span class="meter' + (n ? ' warn' : '') + '" style="display:block;margin-top:6px"><i style="width:' + Math.round(100 * f / Math.max(1, need)) + '%"></i></span><span class="s num">' + f + ' of ' + need + ' spots filled' + (e.auto ? ' · from repeat' : '') + '</span>') +
    '</span>' + tag + '</button>';
}

function renderEvent(e) {
  var n = evOpen(e), isPast = e.date < TODAY, ppl = people(e);
  var head = '<div class="hero">' +
    '<div class="spread"><span class="label">' + h(fmtDay(e.date)) + (e.gameId ? ' · home game' : ' · custom date') + '</span>' +
    (isPast ? '<span class="chip">Past</span>' : n ? '<span class="pill warn">Still need ' + n + '</span>' : '<span class="pill ok">Fully staffed</span>') + '</div>' +
    '<h1 class="display">' + h(e.title) + '</h1>' +
    '<div class="meta">' + (e.sub ? '<span>' + h(e.sub) + '</span>' : '') + '<span class="num">' + evFilled(e) + ' of ' + evNeed(e) + ' spots filled</span><span>' + plural(ppl.length, 'person') .replace('persons', 'people') + ' signed up</span></div>' +
    '<div class="toolbar">' +
    (isPast ? '' :
      '<button class="btn small" data-act="remind" ' + (ppl.length ? '' : 'disabled') + '>✉ Remind everyone</button>' +
      '<button class="btn small gold" data-act="ask" ' + (n ? '' : 'disabled') + '>📣 Ask families to fill ' + (n ? n + ' open' : 'open spots') + '</button>') +
    '<button class="btn small" data-act="csv">⬇ Export CSV</button>' +
    '<button class="btn small" data-act="print">🖨 Print stand sheet</button>' +
    '<button class="btn small" data-act="volview">📱 See what families see</button>' +
    '</div>' +
    (isPast ? '' : '<label class="switch"><input type="checkbox" data-act="repeat" ' + (e.repeat ? 'checked' : '') + '><span><b>Repeat this setup for every home game</b><br><span class="note">' +
      (e.repeat ? 'On: home games added to the calendar later get these shifts automatically. Change a game on its own any time.' : 'Same shifts appear on each later home game, so you only fill names.') + '</span></span></label>') +
    '</div>';
  var shifts = sorted(e).map(function (s) { return renderShift(e, s, isPast); }).join('');
  var add = isPast ? '' : '<div class="row"><button class="btn" data-act="add-shift">+ Add a shift</button><button class="btn" data-act="copy-from">Copy shifts from another event</button>' + (e.auto || !e.shifts.length ? '' : '') + '<button class="btn danger small" data-act="del-event" style="margin-left:auto">Delete event</button></div>';
  return head + (e.shifts.length ? shifts : '<div class="card"><p class="empty">No shifts yet. Add one, or copy last week\'s setup.</p></div>') + add;
}

function renderShift(e, s, isPast) {
  var o = open(s);
  var badge = s.group ? '<span class="pill ok">' + h(s.group.label) + '</span>' : o ? '<span class="pill warn">' + o + ' open</span>' : '<span class="pill ok">Full</span>';
  var rows = '';
  if (s.group) {
    rows += '<div class="slot"><span class="avatar">★</span><span class="grow"><span class="who">Covered by ' + h(s.group.label) + '</span><br><span class="s">' + h(s.group.contact) + '</span></span>' +
      (isPast ? '' : '<button class="icon-btn" data-act="ungroup" data-id="' + s.id + '">Open to families instead</button>') + '</div>';
  }
  s.claims.forEach(function (c) {
    var st = c.status === 'here' ? ' <span class="pill ok">Showed up</span>' : c.status === 'miss' ? ' <span class="pill err">No-show</span>' : '';
    rows += '<div class="slot"><span class="avatar">' + h(initials(c.name)) + '</span><span class="grow"><span class="who">' + h(c.name) + '</span>' + st +
      '<br><span class="s">' + contact(c) + '</span></span>' +
      (isPast ? '' : '<span class="acts"><button class="icon-btn" data-act="swap" data-id="' + c.id + '">Swap / move</button><button class="icon-btn danger" data-act="remove" data-id="' + c.id + '">Remove</button></span>') + '</div>';
  });
  for (var i = 0; i < o; i++) {
    rows += '<div class="slot open"><span class="avatar">?</span><span class="grow"><span class="who">Open spot</span><br><span class="s">Families can claim this from the link</span></span>' +
      (isPast ? '' : '<button class="icon-btn" data-act="assign" data-id="' + s.id + '">Add a name</button>') + '</div>';
  }
  return '<div class="shift"><div class="shift-head"><span class="grow"><span class="t">' + h(s.job) + ' · ' + h(span(s)) + '</span><br><span class="s num">' +
    (s.group ? 'Group: ' + h(s.group.label) : filled(s) + ' of ' + s.need + ' people') + (s.note ? ' · ' + h(s.note) : '') + '</span></span>' + badge +
    (isPast ? '' : '<button class="icon-btn" data-act="edit-shift" data-id="' + s.id + '">Edit</button>') + '</div>' + rows + '</div>';
}

function repeatTargets(e) {
  var have = {}; state.events.forEach(function (x) { if (x.gameId) have[x.gameId] = 1; });
  return HOME_GAMES.filter(function (g) { return g.date > e.date && !have[g.id]; });
}

/* ---------- Volunteer view ---------- */
var vfields = [];
function renderVol() {
  var v = state.vol;
  var up = upcoming().filter(function (e) { return e.shifts.length; });
  if (!ev(v.eventId) && up[0]) v.eventId = up[0].id;
  var body;
  if (v.screen === 'form') body = volForm();
  else if (v.screen === 'done') body = volDone();
  else if (v.screen === 'manage') body = volManage();
  else body = volList(up);
  var phone = '<div class="phone" aria-label="Volunteer phone view"><div class="pbar"><img src="icon.svg" alt="" width="28" height="28" style="border-radius:6px"><div><b>Volunteer sign-up</b><small>Harford Christian Athletics</small></div></div><div class="pbody">' + body + '</div></div>';
  var aside = '<div class="aside">' +
    '<div class="card"><span class="label">How families get here</span>' +
    '<div class="row" style="align-items:start;flex-wrap:nowrap"><div>' + qrSvg() + '</div><p class="note">A link in the AD\'s email, a QR code on the stand or the gym door, or the card on their Talon Home. <b>No account, no password:</b> name, email and phone are enough.</p></div>' +
    '<p class="note" style="font-size:12px">Sample QR code: it doesn\'t open anything.</p></div>' +
    '<div class="card"><span class="label">Try it</span><p class="note">Tap an open shift, use <b>Fill sample details</b>, add a second family member, then sign up. Switch back to <b>AD view</b>: the counts have already changed.</p></div>' +
    '</div>';
  return '<div class="vol-wrap">' + phone + aside + '</div>';
}

function volList(up) {
  var v = state.vol, e = ev(v.eventId);
  var chips = '<span class="label">Games that still need help</span><div class="row">' + up.filter(function (x) { return evOpen(x) > 0 || x.id === v.eventId; }).map(function (x) {
    return '<button class="btn small' + (x.id === v.eventId ? ' primary' : '') + '" data-act="v-ev" data-id="' + x.id + '">' + h(fmtDay(x.date)) + '</button>';
  }).join('') + '</div>';
  if (!e) return '<p class="empty">Nothing to sign up for right now.</p>';
  var n = evOpen(e);
  var shifts = sorted(e).map(function (s) {
    var o = open(s);
    var right = s.group ? '<span class="chip">' + h(s.group.label) + '</span>' : o ? '<span class="pill warn">' + o + ' open</span>' : '<span class="pill ok">Full</span>';
    var sub = s.group ? 'Covered by ' + h(s.group.label) : filled(s) + ' of ' + s.need + ' signed up' + (s.note ? ' · ' + h(s.note) : '');
    return '<button class="vslot" data-act="v-pick" data-id="' + s.id + '" ' + (o ? '' : 'disabled') + '><span class="grow"><span class="t" style="display:block">' + h(s.job) + '</span><span class="s" style="display:block">' + h(span(s)) + '</span><span class="s">' + sub + '</span></span>' + right + '</button>';
  }).join('');
  var mine = myClaims().length;
  return '<p class="note" style="margin:0">Opened from the link in your email</p>' + chips +
    '<div class="card" style="gap:4px"><span class="label">' + h(fmtDay(e.date)) + '</span><h2 class="display" style="font-size:24px">' + h(e.title) + '</h2><span class="note">' + h(e.sub || '') + '</span>' +
    (n ? '<span class="pill warn" style="justify-self:start;margin-top:6px">' + n + ' spots still open</span>' : '<span class="pill ok" style="justify-self:start;margin-top:6px">All filled. Thank you!</span>') + '</div>' +
    '<div class="list">' + shifts + '</div>' +
    (mine ? '<button class="btn wide" data-act="v-manage">My sign-ups (' + mine + ')</button>' : '');
}

function volForm() {
  var v = state.vol, f = findShift(v.shiftId);
  if (!f) { v.screen = 'list'; return volList(upcoming()); }
  var o = open(f.s);
  var rows = '';
  for (var i = 0; i < v.people; i++) {
    var p = vfields[i] || {};
    rows += '<div class="person"><span class="label">' + (i === 0 ? 'You' : 'Family member ' + (i + 1)) + '</span>' +
      '<label class="field"><span>Name</span><input class="input" data-vf="' + i + '" data-k="name" autocomplete="name" value="' + h(p.name || '') + '"></label>' +
      (i === 0 ? '<label class="field"><span>Email (for your confirmation and reminder)</span><input class="input" type="email" data-vf="0" data-k="email" autocomplete="email" value="' + h(p.email || '') + '"></label>' : '') +
      '<label class="field"><span>Cell phone' + (i ? ' (optional)' : '') + '</span><input class="input" type="tel" data-vf="' + i + '" data-k="phone" autocomplete="tel" value="' + h(p.phone || '') + '"></label>' +
      (i ? '<button class="icon-btn danger" data-act="v-less" style="justify-self:start">Remove</button>' : '') + '</div>';
  }
  return '<button class="btn small" data-act="v-back" style="justify-self:start">← Back</button>' +
    '<div class="card" style="gap:4px"><span class="label">' + h(fmtDay(f.e.date)) + '</span><b style="font-size:18px">' + h(f.s.job) + '</b><span>' + h(span(f.s)) + '</span><span class="note">' + h(f.e.title) + (f.s.note ? ' · ' + h(f.s.note) : '') + '</span></div>' +
    rows +
    (v.people < o ? '<button class="btn" data-act="v-more">+ Add someone else from my family</button>' : '<p class="note">' + (o === 1 ? 'One spot left in this shift.' : 'That fills every open spot in this shift.') + '</p>') +
    '<button class="btn small" data-act="v-sample" style="justify-self:start">Fill sample details</button>' +
    '<p class="note" id="v-err" style="color:var(--err)"></p>' +
    '<button class="btn primary wide" data-act="v-submit">Sign up ' + (v.people > 1 ? v.people + ' people' : '') + '</button>' +
    '<p class="note">No account needed. Talon emails you a confirmation with a link to cancel or swap.</p>';
}

function volDone() {
  var v = state.vol;
  var got = v.lastIds.map(findClaim).filter(Boolean);
  if (!got.length) { v.screen = 'list'; return volList(upcoming()); }
  var f = got[0];
  return '<div class="check">✓</div><h2 class="display" style="text-align:center;font-size:26px">You\'re signed up!</h2>' +
    '<div class="card" style="gap:4px"><span class="label">' + h(fmtDay(f.e.date)) + '</span><b>' + h(f.s.job) + ' · ' + h(span(f.s)) + '</b><span class="note">' + h(f.e.title) + '</span>' +
    '<span>' + got.map(function (g) { return h(g.c.name); }).join(', ') + '</span></div>' +
    '<button class="btn primary wide" data-act="ics">📅 Add to my calendar</button>' +
    '<div class="mail"><span class="hdr">Email to ' + h(f.c.email) + ' (demo: not sent)</span>\n\nThanks for helping at the ' + h(f.s.job.replace(' (concessions)', '')) + '!\n' + h(fmtDay(f.e.date)) + ', ' + h(span(f.s)) + '\n\nNeed to change? <u>Cancel or swap your shift</u>\nWe\'ll remind you the day before.</div>' +
    '<button class="btn wide" data-act="v-manage">Cancel or swap (the link in the email)</button>' +
    '<button class="btn wide" data-act="v-back">See other open shifts</button>';
}

function myClaims() {
  var email = state.vol.email; if (!email) return [];
  var out = [];
  state.events.forEach(function (e) { e.shifts.forEach(function (s) { s.claims.forEach(function (c) { if (c.email === email && e.date >= TODAY) out.push({ e: e, s: s, c: c }); }); }); });
  return out;
}

function volManage() {
  var mine = myClaims();
  var list = mine.map(function (m) {
    var opts = m.e.shifts.filter(function (s) { return s !== m.s && open(s) > 0; });
    return '<div class="card" style="gap:6px"><span class="label">' + h(fmtDay(m.e.date)) + '</span><b>' + h(m.c.name) + '</b><span>' + h(m.s.job) + ' · ' + h(span(m.s)) + '</span>' +
      (opts.length ? '<label class="field"><span>Swap to</span><select class="input" data-swapsel="' + m.c.id + '"><option value="">Choose another open shift…</option>' + opts.map(function (s) { return '<option value="' + s.id + '">' + h(s.job) + ' · ' + h(span(s)) + ' (' + open(s) + ' open)</option>'; }).join('') + '</select></label>' : '<span class="note">No other open shifts that night to swap to.</span>') +
      '<div class="row">' + (opts.length ? '<button class="btn small" data-act="v-swap" data-id="' + m.c.id + '">Swap</button>' : '') + '<button class="btn small danger" data-act="v-cancel" data-id="' + m.c.id + '">Cancel</button></div></div>';
  }).join('');
  return '<button class="btn small" data-act="v-back" style="justify-self:start">← Back</button><h2 class="display" style="font-size:24px">My sign-ups</h2><p class="note">Opened from the link in your confirmation email. No sign-in needed.</p>' +
    (list || '<p class="empty">You have no upcoming shifts.</p>');
}

function qrSvg() {
  // A decorative, deterministic QR-like pattern (it encodes nothing).
  var n = 25, cells = '', x, y, r = 7;
  function finder(cx, cy) { return '<rect x="' + cx + '" y="' + cy + '" width="7" height="7" fill="#000"/><rect x="' + (cx + 1) + '" y="' + (cy + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (cx + 2) + '" y="' + (cy + 2) + '" width="3" height="3" fill="#000"/>'; }
  for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
    if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) continue;
    r = (r * 1103515245 + 12345) & 0x7fffffff;
    if ((r >> 16) % 2) cells += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
  }
  return '<svg class="qr" viewBox="0 0 25 25" role="img" aria-label="Sample QR code" shape-rendering="crispEdges"><rect width="25" height="25" fill="#fff"/><g fill="#000">' + cells + '</g>' + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7) + '</svg>';
}

/* ---------- Day-of view ---------- */
function renderDay() {
  var list = state.events.slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
  var e = ev(state.daySel) || list[0];
  if (!e) return '<p class="empty">No events.</p>';
  var ppl = people(e), here = ppl.filter(function (p) { return p.c.status === 'here'; }).length, miss = ppl.filter(function (p) { return p.c.status === 'miss'; }).length;
  var groups = sorted(e).map(function (s) {
    var rows = s.claims.map(function (c) {
      return '<div class="ci"><span class="avatar">' + h(initials(c.name)) + '</span><span class="grow"><span class="t">' + h(c.name) + '</span><br>' + (c.phone ? '<a class="s" href="tel:' + h(c.phone) + '">' + h(c.phone) + '</a>' : '<span class="s">No phone on file yet</span>') + '</span>' +
        '<span class="acts"><button class="tog here" data-act="ci" data-v="here" data-id="' + c.id + '" aria-pressed="' + (c.status === 'here') + '">✓ Here</button><button class="tog miss" data-act="ci" data-v="miss" data-id="' + c.id + '" aria-pressed="' + (c.status === 'miss') + '">No-show</button></span></div>';
    }).join('');
    if (s.group) rows += '<div class="ci"><span class="avatar">★</span><span class="grow"><span class="t">' + h(s.group.label) + '</span><br><span class="s">' + h(s.group.contact) + '</span></span></div>';
    var o = open(s);
    if (o) rows += '<div class="ci"><span class="grow"><span class="s" style="color:var(--warn);font-weight:700">' + plural(o, 'open spot') + '</span></span><button class="btn small" data-act="walkin" data-id="' + s.id + '">+ Walk-in helper</button></div>';
    return '<div class="shift"><div class="shift-head"><span class="grow"><span class="t">' + h(s.job) + '</span><br><span class="s">' + h(span(s)) + '</span></span></div>' + rows + '</div>';
  }).join('');
  return '<div class="day">' +
    '<label class="field"><span>Event</span><select class="input" data-act="day-sel">' + list.map(function (x) { return '<option value="' + x.id + '"' + (x.id === e.id ? ' selected' : '') + '>' + h(fmtDay(x.date) + ' · ' + x.title) + '</option>'; }).join('') + '</select></label>' +
    '<div class="hero"><span class="label">Stand check-in · ' + h(fmtDay(e.date)) + '</span><h1 class="display">' + h(e.title) + '</h1>' +
    '<div class="row"><span class="pill ok num">' + here + ' here</span><span class="pill err num">' + miss + ' no-show</span><span class="chip num">' + (ppl.length - here - miss) + ' not marked</span></div>' +
    '<p class="note">The AD or a parent lead opens this on a phone at the stand. Tap to call anyone who\'s late. No-shows go into the history, so you can see who helped all season.</p></div>' +
    groups + '</div>';
}

/* ---------- Why switch ---------- */
function renderWhy() {
  var rows = [
    ['Getting names', 'Email goes out; replies come back one at a time and get typed into the spreadsheet', 'Families tap an open shift and they\'re on the list. No typing for you'],
    ['Knowing what\'s open', 'Open the spreadsheet and count', 'Live counts: "Still need 2 for Friday"'],
    ['Double-booking', 'Two people reply for the last spot; someone gets an awkward email', 'A shift closes when it\'s full'],
    ['Reminders', 'Written and sent by hand, if there\'s time', 'Automatic email the day before; one tap to remind everyone now'],
    ['Changes', 'Reply-all, then fix the spreadsheet', 'Families cancel or swap from their own link; you see it right away'],
    ['Open spots', 'Another round of emails', '"Ask families" sends the open shifts to one team or class'],
    ['Game night', 'Print the spreadsheet; chase no-shows by phone', 'One-page stand sheet, and a check-in list on a phone'],
    ['Every week', 'Copy and rebuild the sheet', 'Copy last week, or repeat the setup for every home game'],
    ['End of season', 'Dig through old emails to thank people', 'History of who helped, ready to export']
  ];
  return '<div class="hero"><span class="label">For the AD</span><h1 class="display">Same volunteers, less chasing</h1>' +
    '<p style="margin:0">This would live inside <b>Talon</b>, the app families already use for schedules and team news. Families who aren\'t in Talon just use the link. The spreadsheet doesn\'t go away: <b>Export CSV</b> gives you the same columns any time.</p></div>' +
    '<div class="why"><div class="card old"><span class="label">Today: email → spreadsheet</span><ul>' +
    '<li>Collect replies by hand and type them in</li><li>Two people can take the same spot</li><li>No reminders unless you send them</li><li>Chase no-shows the night of</li><li>Rebuild the sheet every week</li></ul></div>' +
    '<div class="card new"><span class="label" style="color:var(--brand-text)">With Talon</span><ul>' +
    '<li>Families sign themselves up, no account needed</li><li>Live counts; full shifts close themselves</li><li>Automatic reminders the day before</li><li>A printable stand sheet and phone check-in</li><li>History of who helped, all season</li></ul></div></div>' +
    '<div class="card"><table class="cmp"><thead><tr><th></th><th>Today</th><th>With Talon</th></tr></thead><tbody>' +
    rows.map(function (r) { return '<tr><td>' + h(r[0]) + '</td><td>' + h(r[1]) + '</td><td>' + h(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
    '<div class="row"><button class="btn primary" data-act="goto" data-v="ad">Try the AD view</button><button class="btn" data-act="goto" data-v="vol">Try it as a parent</button></div>';
}

/* ---------- Sheets ---------- */
function sheet(title, body, foot) {
  document.getElementById('sheet-root').innerHTML = '<div class="scrim" data-act="scrim"><div class="sheet" role="dialog" aria-modal="true" aria-label="' + h(title) + '">' +
    '<div class="sheet-head"><h2 class="display" style="font-size:24px">' + h(title) + '</h2><button class="close" data-act="close" aria-label="Close">✕</button></div>' + body + (foot || '') + '</div></div>';
  var first = document.querySelector('.sheet input, .sheet select, .sheet textarea');
  if (first) first.focus();
}
function closeSheet() { document.getElementById('sheet-root').innerHTML = ''; }
function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }

function jobOptions(sel) {
  var list = JOBS.slice(); if (sel && list.indexOf(sel) < 0) list.push(sel);
  return list.map(function (j) { return '<option' + (j === sel ? ' selected' : '') + '>' + h(j) + '</option>'; }).join('') + '<option value="__other">Other…</option>';
}

function shiftSheet(s) {
  var e = ev(state.sel);
  sheet(s ? 'Edit shift' : 'Add a shift',
    '<label class="field"><span>Job</span><select class="input" id="f-job">' + jobOptions(s ? s.job : JOBS[0]) + '</select></label>' +
    '<label class="field" id="f-other-wrap" hidden><span>Job name</span><input class="input" id="f-other" placeholder="e.g. Line judge"></label>' +
    '<div class="grid2"><label class="field"><span>Starts</span><input class="input" type="time" id="f-start" value="' + (s ? s.start : '17:30') + '"></label>' +
    '<label class="field"><span>Ends</span><input class="input" type="time" id="f-end" value="' + (s ? s.end : '19:00') + '"></label>' +
    '<label class="field"><span>People needed</span><input class="input" type="number" min="1" max="20" id="f-need" value="' + (s ? s.need : 3) + '"></label></div>' +
    '<label class="field"><span>Note for volunteers</span><input class="input" id="f-note" value="' + h(s ? s.note : '') + '" placeholder="e.g. Cash box is in the front office"></label>' +
    '<label class="field"><span>Or give the whole shift to a group</span><select class="input" id="f-group"><option value="">No, families sign up one by one</option>' +
    CLASSES.concat(TEAMS).map(function (g) { return '<option' + (s && s.group && s.group.label === g.name ? ' selected' : '') + '>' + h(g.name) + '</option>'; }).join('') + '<option' + (s && s.group && s.group.label === 'Boosters' ? ' selected' : '') + '>Boosters</option></select></label>' +
    '<p class="note">' + h(e.title) + ' · ' + h(fmtDay(e.date)) + '</p>',
    '<div class="row">' + (s ? '<button class="btn danger" data-act="del-shift" data-id="' + s.id + '">Delete shift</button>' : '') + '<button class="btn primary" style="margin-left:auto" data-act="save-shift" data-id="' + (s ? s.id : '') + '">' + (s ? 'Save' : 'Add shift') + '</button></div>');
}

function newEventSheet() {
  var have = {}; state.events.forEach(function (x) { if (x.gameId) have[x.gameId] = 1; });
  var games = HOME_GAMES.filter(function (g) { return g.date >= TODAY && !have[g.id]; });
  var src = state.events.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
  sheet('New event',
    '<div class="seg" role="group" aria-label="Event source"><button type="button" data-act="ne-mode" data-v="game" aria-pressed="' + !!games.length + '">From a home game</button><button type="button" data-act="ne-mode" data-v="custom" aria-pressed="' + !games.length + '">Custom date</button></div>' +
    '<div id="ne-game"' + (games.length ? '' : ' hidden') + '><label class="field"><span>Home game (from the athletic calendar)</span><select class="input" id="ne-gid">' +
    (games.length ? games.map(function (g) { return '<option value="' + g.id + '">' + h(fmtDay(g.date) + ' · ' + g.time + ' · ' + g.title) + '</option>'; }).join('') : '<option value="">Every game on the master sheet already has an event</option>') + '</select></label></div>' +
    '<div id="ne-custom"' + (games.length ? ' hidden' : '') + '><label class="field"><span>Name</span><input class="input" id="ne-title" placeholder="e.g. Spring sports banquet"></label>' +
    '<label class="field"><span>Date</span><input class="input" type="date" id="ne-date" value="2026-12-12" min="' + TODAY + '"></label></div>' +
    '<label class="field"><span>Shifts</span><select class="input" id="ne-copy">' +
    src.map(function (x, i) { return '<option value="' + x.id + '"' + (x.id === 'e20261120' ? ' selected' : '') + '>Copy from ' + h(fmtDay(x.date) + ' · ' + x.title) + (x.id === 'e20261120' ? ' (last home game)' : '') + '</option>'; }).join('') +
    '<option value="">Start blank</option></select></label>' +
    '<p class="note">Copying brings the jobs, times, counts and notes, not the names.</p>',
    '<button class="btn primary wide" data-act="ne-save">Create event</button>');
}

function assignSheet(s) {
  sheet('Add a name',
    '<p class="note" style="margin:0">' + h(s.job) + ' · ' + h(span(s)) + '. Use this for someone who called or emailed you; they get the same confirmation and reminder.</p>' +
    '<label class="field"><span>Name</span><input class="input" id="a-name"></label>' +
    '<div class="grid2"><label class="field"><span>Email</span><input class="input" type="email" id="a-email"></label><label class="field"><span>Phone</span><input class="input" type="tel" id="a-phone"></label></div>' +
    '<p class="note" id="a-err" style="color:var(--err)"></p>',
    '<button class="btn primary wide" data-act="a-save" data-id="' + s.id + '">Add to shift</button>');
}

function swapSheet(f) {
  var opts = f.e.shifts.filter(function (s) { return s !== f.s && open(s) > 0; });
  sheet('Swap or move',
    '<p style="margin:0"><b>' + h(f.c.name) + '</b> · ' + h(f.s.job) + ' · ' + h(span(f.s)) + '</p>' +
    '<span class="label">Move to another shift</span>' +
    (opts.length ? '<select class="input" id="w-to">' + opts.map(function (s) { return '<option value="' + s.id + '">' + h(s.job) + ' · ' + h(span(s)) + ' (' + open(s) + ' open)</option>'; }).join('') + '</select><button class="btn" data-act="w-move" data-id="' + f.c.id + '">Move ' + h(f.c.name.split(' ')[0]) + '</button>' : '<p class="note">No other shift with an open spot.</p>') +
    '<span class="label">Or replace with someone else</span>' +
    '<label class="field"><span>Name</span><input class="input" id="w-name"></label>' +
    '<div class="grid2"><label class="field"><span>Email</span><input class="input" type="email" id="w-email"></label><label class="field"><span>Phone</span><input class="input" type="tel" id="w-phone"></label></div>' +
    '<p class="note" id="w-err" style="color:var(--err)"></p><button class="btn primary" data-act="w-replace" data-id="' + f.c.id + '">Replace</button>');
}

function mailSheet(kind) {
  var e = ev(state.sel), ppl = people(e);
  var openList = sorted(e).filter(function (s) { return open(s); }).map(function (s) { return '  • ' + s.job + ', ' + span(s) + ': ' + plural(open(s), 'spot'); }).join('\n');
  if (kind === 'remind') {
    sheet('Remind everyone',
      '<p class="note" style="margin:0">Talon already sends this automatically at 5 PM the day before. This sends one now.</p>' +
      '<div class="mail"><span class="hdr">To: ' + plural(ppl.length, 'volunteer') + ' (each gets their own shift)\nSubject: Reminder: you\'re helping ' + h(when(e.date)) + '</span>\n\nHi ' + h(ppl[0] ? ppl[0].c.name.split(' ')[0] : '') + ',\n\nThanks for signing up for ' + h(ppl[0] ? ppl[0].s.job : '') + ', ' + h(fmtDay(e.date)) + ', ' + h(ppl[0] ? span(ppl[0].s) : '') + '.\n' + h(e.title) + '\n' + (ppl[0] && ppl[0].s.note ? h(ppl[0].s.note) + '\n' : '') + '\nCan\'t make it? <u>Cancel or swap your shift</u></div>',
      '<button class="btn primary wide" data-act="send" data-msg="' + h('Demo: would email ' + plural(ppl.length, 'volunteer') + '. Nothing was sent.') + '">Send reminder</button>');
  } else {
    sheet('Ask families to fill open spots',
      '<div class="seg" role="group"><button type="button" data-act="aud" data-v="team" aria-pressed="true">A team</button><button type="button" data-act="aud" data-v="class" aria-pressed="false">A class</button></div>' +
      '<select class="input" id="aud-team">' + TEAMS.map(function (t) { return '<option>' + h(t.name) + ' families</option>'; }).join('') + '</select>' +
      '<select class="input" id="aud-class" hidden>' + CLASSES.map(function (t) { return '<option>' + h(t.name) + ' families</option>'; }).join('') + '</select>' +
      '<div class="mail"><span class="hdr">Subject: Can you help ' + h(when(e.date)) + '? ' + plural(evOpen(e), 'spot') + ' open</span>\n\n' + h(e.title) + '\n' + h(fmtDay(e.date)) + '\n\nStill open:\n' + h(openList) + '\n\n<u>Tap here to pick a shift</u> (takes 30 seconds, no account needed)\n\nAlready signed up? Thank you! You won\'t get this email.</div>',
      '<button class="btn primary wide" data-act="send-ask">Send to these families</button>');
  }
}

/* ---------- actions ---------- */
function addClaim(s, name, email, phone) { var c = { id: uid('c'), name: name, email: email, phone: phone, family: '', status: null }; s.claims.push(c); return c; }
function removeClaim(f) { f.s.claims = f.s.claims.filter(function (c) { return c !== f.c; }); }
function okEmail(v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); }

function csv() {
  var e = ev(state.sel);
  var rows = [['Event', 'Date', 'Job', 'Start', 'End', 'Name', 'Email', 'Phone', 'Group', 'Check-in']];
  sorted(e).forEach(function (s) {
    s.claims.forEach(function (c) { rows.push([e.title, e.date, s.job, t12(s.start) + ' ' + ampm(s.start), t12(s.end) + ' ' + ampm(s.end), c.name, c.email, c.phone, '', c.status === 'here' ? 'Here' : c.status === 'miss' ? 'No-show' : '']); });
    if (s.group) rows.push([e.title, e.date, s.job, t12(s.start) + ' ' + ampm(s.start), t12(s.end) + ' ' + ampm(s.end), '', '', '', s.group.label, '']);
    for (var i = 0; i < open(s); i++) rows.push([e.title, e.date, s.job, t12(s.start) + ' ' + ampm(s.start), t12(s.end) + ' ' + ampm(s.end), '(open)', '', '', '', '']);
  });
  var text = rows.map(function (r) { return r.map(function (v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\r\n');
  download('volunteers-' + e.date + '.csv', '﻿' + text, 'text/csv');
  toast('Downloaded a CSV of ' + plural(people(e).length, 'name') + '.');
}
function download(name, text, type) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function ics() {
  var f = findClaim(state.vol.lastIds[0]); if (!f) return;
  function dt(t) { return f.e.date.replace(/-/g, '') + 'T' + t.replace(':', '') + '00'; }
  var text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Talon sample//EN', 'BEGIN:VEVENT', 'UID:' + f.c.id + '@talon-sample', 'DTSTAMP:20261201T120000Z',
    'DTSTART:' + dt(f.s.start), 'DTEND:' + dt(f.s.end), 'SUMMARY:' + f.s.job + ' (volunteer)', 'DESCRIPTION:' + f.e.title + (f.s.note ? ' - ' + f.s.note : ''), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  download('volunteer-shift.ics', text, 'text/calendar');
  toast('Calendar file downloaded.');
}
function buildPrint() {
  var e = ev(state.sel); if (!e) { document.getElementById('print-sheet').innerHTML = ''; return; }
  // One header row per time block (each game), then one row per person: fits a busy night on one page.
  var lastBlock = '';
  var rows = sorted(e).map(function (s) {
    var block = span(s) + (s.note ? ' · ' + s.note.split(' · ')[0] : ''), r = '';
    if (block !== lastBlock) { r += '<tr class="shift-row"><td colspan="4">' + h(block) + '</td></tr>'; lastBlock = block; }
    var job = h(s.job.replace(' (concessions)', ''));
    s.claims.forEach(function (c) { r += '<tr><td>' + job + '</td><td>' + h(c.name) + '</td><td>' + h(c.phone) + '</td><td><span class="box"></span></td></tr>'; });
    if (s.group) r += '<tr><td>' + job + '</td><td>' + h(s.group.label) + '</td><td></td><td><span class="box"></span></td></tr>';
    for (var i = 0; i < open(s); i++) r += '<tr><td>' + job + '</td><td style="color:#888">(open)</td><td></td><td><span class="box"></span></td></tr>';
    return r;
  }).join('');
  document.getElementById('print-sheet').innerHTML = '<div class="head"><img src="icon.svg" width="40" height="40" alt=""><div><h1>Volunteers · ' + h(fmtDay(e.date)) + '</h1><p class="sub">' + h(e.title) + (e.sub ? ' · ' + h(e.sub) : '') + '</p></div></div>' +
    '<table><thead><tr><th style="width:22%">Job</th><th style="width:38%">Who</th><th style="width:30%">Phone</th><th>Here</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    '<div class="foot"><span>' + evFilled(e) + ' of ' + evNeed(e) + ' spots filled · printed from Talon (sample)</span><span>Questions: Athletic Office</span></div>';
}
function printSheet() { buildPrint(); window.print(); }

function setRepeat(e, on) {
  e.repeat = on;
  if (on) {
    var t = repeatTargets(e);
    t.forEach(function (g) { state.events.push({ id: uid('e'), gameId: g.id, date: g.date, title: g.title, sub: g.sub || g.time, repeat: false, auto: true, from: e.id, shifts: cloneShifts(e) }); });
    toast(t.length ? 'Added these shifts to ' + plural(t.length, 'later home game') + '.' : 'Every game on the master sheet already has shifts. New home games will get this setup automatically.');
  } else {
    var before = state.events.length;
    state.events = state.events.filter(function (x) { return !(x.auto && x.from === e.id && !people(x).length); });
    toast('Removed the repeat from ' + plural(before - state.events.length, 'game') + ' with no sign-ups yet.');
  }
}

document.addEventListener('click', function (ev0) {
  var el = ev0.target.closest('[data-act], .views button');
  if (!el) return;
  if (el.matches('.views button')) { view = el.dataset.view; closeSheet(); render(); window.scrollTo(0, 0); return; }
  var a = el.dataset.act, id = el.dataset.id, e = ev(state.sel), f, s;
  switch (a) {
    case 'scrim': if (ev0.target === el) closeSheet(); return;
    case 'close': closeSheet(); return;
    case 'goto': view = el.dataset.v; render(); window.scrollTo(0, 0); return;
    case 'sel-event': state.sel = id; state.daySel = id; render(); if (window.innerWidth < 900) document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' }); return;
    case 'new-event': newEventSheet(); return;
    case 'ne-mode':
      document.querySelectorAll('[data-act="ne-mode"]').forEach(function (b) { b.setAttribute('aria-pressed', b === el); });
      document.getElementById('ne-game').hidden = el.dataset.v !== 'game'; document.getElementById('ne-custom').hidden = el.dataset.v !== 'custom'; return;
    case 'ne-save': {
      var custom = !document.getElementById('ne-custom').hidden, ne;
      if (custom) {
        var t = val('ne-title'), d = val('ne-date');
        if (!t || !d) { toast('Add a name and a date.'); return; }
        ne = { id: uid('e'), gameId: null, date: d, title: t, sub: '', repeat: false, auto: false, shifts: [] };
      } else {
        var g = HOME_GAMES.find(function (x) { return x.id === val('ne-gid'); });
        if (!g) { toast('Every home game already has an event. Try a custom date.'); return; }
        ne = { id: uid('e'), gameId: g.id, date: g.date, title: g.title, sub: g.sub || g.time, repeat: false, auto: false, shifts: [] };
      }
      var from = ev(val('ne-copy')); if (from) ne.shifts = cloneShifts(from);
      state.events.push(ne); state.sel = ne.id; closeSheet(); render();
      toast(from ? 'Created, with ' + plural(ne.shifts.length, 'shift') + ' copied. Families can sign up as soon as you ask them.' : 'Created. Add the shifts next.');
      return;
    }
    case 'add-shift': shiftSheet(null); return;
    case 'edit-shift': shiftSheet(findShift(id).s); return;
    case 'save-shift': {
      var job = val('f-job') === '__other' ? val('f-other') : val('f-job');
      var need = Math.max(1, Math.min(20, parseInt(val('f-need'), 10) || 1));
      if (!job || !val('f-start') || !val('f-end')) { toast('Fill in the job and times.'); return; }
      var grp = val('f-group');
      var group = grp ? { label: grp, contact: grp === 'Boosters' ? 'Booster club' : 'Contact: class sponsor' } : null;
      if (id) { s = findShift(id).s; s.job = job; s.start = val('f-start'); s.end = val('f-end'); s.need = need; s.note = val('f-note'); if (!grp) s.group = null; else if (!s.group || s.group.label !== grp) s.group = group; }
      else e.shifts.push(S(job, val('f-start'), val('f-end'), need, val('f-note'), [], group));
      closeSheet(); render(); toast(id ? 'Shift saved.' : 'Shift added. It shows on the sign-up link right away.'); return;
    }
    case 'del-shift': f = findShift(id); f.e.shifts = f.e.shifts.filter(function (x) { return x !== f.s; }); closeSheet(); render(); toast('Shift deleted.'); return;
    case 'del-event': {
      if (!confirm('Delete this event and its shifts? (Demo only.)')) return;
      state.events = state.events.filter(function (x) { return x !== e; }); state.sel = (upcoming()[0] || {}).id; render(); return;
    }
    case 'copy-from': {
      var src = state.events.filter(function (x) { return x !== e && x.shifts.length; });
      sheet('Copy shifts', '<label class="field"><span>Copy the jobs, times and counts from</span><select class="input" id="cp-src">' + src.map(function (x) { return '<option value="' + x.id + '">' + h(fmtDay(x.date) + ' · ' + x.title) + '</option>'; }).join('') + '</select></label><p class="note">Names aren\'t copied. Shifts already on this event stay.</p>',
        '<button class="btn primary wide" data-act="cp-go">Copy shifts</button>'); return;
    }
    case 'cp-go': { var x = ev(val('cp-src')); if (x) { e.shifts = e.shifts.concat(cloneShifts(x)); toast('Copied ' + plural(x.shifts.length, 'shift') + '.'); } closeSheet(); render(); return; }
    case 'assign': assignSheet(findShift(id).s); return;
    case 'a-save': {
      var nm = val('a-name'), em = val('a-email'), ph = val('a-phone');
      if (!nm || (em && !okEmail(em))) { document.getElementById('a-err').textContent = 'Add a name (and a valid email, if any).'; return; }
      s = findShift(id).s; if (!open(s)) { closeSheet(); return; }
      addClaim(s, nm, em, ph); closeSheet(); render(); toast(nm + ' added. Demo: no confirmation sent.'); return;
    }
    case 'ungroup': s = findShift(id).s; s.group = null; render(); toast('Opened ' + plural(s.need, 'spot') + ' to families.'); return;
    case 'remove': f = findClaim(id); if (!confirm('Remove ' + f.c.name + ' from ' + f.s.job + '? (Demo only.)')) return; removeClaim(f); render(); toast(f.c.name + ' removed. The spot is open again.'); return;
    case 'swap': swapSheet(findClaim(id)); return;
    case 'w-move': { f = findClaim(id); var to = findShift(val('w-to')); if (!to) return; removeClaim(f); to.s.claims.push(f.c); closeSheet(); render(); toast(f.c.name + ' moved to ' + to.s.job + ', ' + span(to.s) + '.'); return; }
    case 'w-replace': {
      f = findClaim(id); var rn = val('w-name'), re = val('w-email');
      if (!rn || (re && !okEmail(re))) { document.getElementById('w-err').textContent = 'Add the new person\'s name (and a valid email, if any).'; return; }
      var old = f.c.name; f.c.name = rn; f.c.email = re; f.c.phone = val('w-phone'); f.c.family = ''; f.c.status = null;
      closeSheet(); render(); toast(old + ' replaced by ' + rn + '.'); return;
    }
    case 'remind': mailSheet('remind'); return;
    case 'ask': mailSheet('ask'); return;
    case 'aud':
      document.querySelectorAll('[data-act="aud"]').forEach(function (b) { b.setAttribute('aria-pressed', b === el); });
      document.getElementById('aud-team').hidden = el.dataset.v !== 'team'; document.getElementById('aud-class').hidden = el.dataset.v !== 'class'; return;
    case 'send': closeSheet(); toast(el.dataset.msg); return;
    case 'send-ask': { var sel = document.querySelector('#aud-team:not([hidden]), #aud-class:not([hidden])'); var nm2 = sel.options[sel.selectedIndex].text; closeSheet(); toast('Demo: would email the ' + nm2 + '. Nothing was sent.'); return; }
    case 'csv': csv(); return;
    case 'print': printSheet(); return;
    case 'volview': state.vol.eventId = e.id; state.vol.screen = 'list'; view = 'vol'; render(); window.scrollTo(0, 0); return;
    case 'repeat': return; // handled on change
    /* volunteer */
    case 'v-ev': state.vol.eventId = id; render(); return;
    case 'v-pick': state.vol.shiftId = id; state.vol.screen = 'form'; state.vol.people = 1; vfields = [vfields[0] || {}]; render(); return;
    case 'v-back': state.vol.screen = 'list'; render(); return;
    case 'v-more': state.vol.people++; render(); return;
    case 'v-less': state.vol.people = Math.max(1, state.vol.people - 1); vfields.length = state.vol.people; render(); return;
    case 'v-sample':
      vfields[0] = { name: 'Jordan Avery', email: 'jordan.avery@example.com', phone: '410-555-0199' };
      if (state.vol.people > 1) vfields[1] = { name: 'Casey Avery', phone: '410-555-0198' };
      render(); return;
    case 'v-submit': {
      var v = state.vol, sh = findShift(v.shiftId), errEl = document.getElementById('v-err');
      var ps = vfields.slice(0, v.people);
      if (!ps[0] || !ps[0].name || !okEmail(ps[0].email || '') || !ps[0].phone) { errEl.textContent = 'Please add your name, email and cell phone.'; return; }
      if (ps.some(function (p) { return !p || !p.name; })) { errEl.textContent = 'Add a name for each family member, or remove the extra.'; return; }
      if (open(sh.s) < ps.length) { errEl.textContent = 'Someone just took a spot. Only ' + open(sh.s) + ' left.'; return; }
      var em0 = ps[0].email.toLowerCase();
      v.lastIds = ps.map(function (p) { var c = addClaim(sh.s, p.name, em0, p.phone || ps[0].phone); c.family = ps[0].name.split(' ').slice(-1)[0] + ' family'; return c.id; });
      v.email = em0; v.screen = 'done'; render(); window.scrollTo(0, 0); return;
    }
    case 'ics': ics(); return;
    case 'v-manage': state.vol.screen = 'manage'; render(); return;
    case 'v-cancel': f = findClaim(id); removeClaim(f); render(); toast('Cancelled. The spot is open again, and the AD sees it right away.'); return;
    case 'v-swap': { var to2 = findShift(document.querySelector('[data-swapsel="' + id + '"]').value); if (!to2) { toast('Choose a shift to swap to.'); return; } f = findClaim(id); removeClaim(f); to2.s.claims.push(f.c); render(); toast('Swapped to ' + to2.s.job + ', ' + span(to2.s) + '.'); return; }
    /* day-of */
    case 'ci': f = findClaim(id); f.c.status = f.c.status === el.dataset.v ? null : el.dataset.v; render(); return;
    case 'walkin': {
      sheet('Walk-in helper', '<p class="note" style="margin:0">Someone showed up to help who wasn\'t on the list.</p><label class="field"><span>Name</span><input class="input" id="wk-name"></label><label class="field"><span>Phone (optional)</span><input class="input" type="tel" id="wk-phone"></label>',
        '<button class="btn primary wide" data-act="wk-save" data-id="' + id + '">Add and mark here</button>'); return;
    }
    case 'wk-save': { var wn = val('wk-name'); if (!wn) return; var c2 = addClaim(findShift(id).s, wn, '', val('wk-phone')); c2.status = 'here'; closeSheet(); render(); return; }
  }
});

document.addEventListener('change', function (e0) {
  var el = e0.target;
  if (el.dataset.act === 'repeat') { setRepeat(ev(state.sel), el.checked); render(); return; }
  if (el.dataset.act === 'day-sel') { state.daySel = el.value; render(); return; }
  if (el.id === 'f-job') { document.getElementById('f-other-wrap').hidden = el.value !== '__other'; return; }
});
document.addEventListener('input', function (e0) {
  var el = e0.target;
  if (el.dataset.vf != null) { var i = +el.dataset.vf; vfields[i] = vfields[i] || {}; vfields[i][el.dataset.k] = el.value.trim(); }
});
document.addEventListener('keydown', function (e0) { if (e0.key === 'Escape') closeSheet(); });
document.getElementById('reset').addEventListener('click', function () { state = seed(); vfields = []; closeSheet(); render(); toast('Back to the starting sample.'); });

render();
