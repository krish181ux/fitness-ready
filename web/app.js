// Ready: the dashboard and the coach panel.
//
// Every number on the page comes from the same named tools the agent calls
// (tools/server.py); nothing here recomputes the rubric. The verdict, its
// checks and the data gaps are shown as the tools return them.

// ------------------------------------------------------------------ helpers

const $ = (sel, root = document) => root.querySelector(sel);

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const parse = (text) => {
  const [y, m, d] = text.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
};
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const sameDay = (a, b) => a && b && iso(a) === iso(b);
const fmt = (d, opts) => new Intl.DateTimeFormat("en-GB", opts).format(d);
const short = (d) => fmt(d, { weekday: "short", day: "numeric", month: "short" });
const long = (d) => fmt(d, { weekday: "long", day: "numeric", month: "long" });
const clock = (text) => (text ? text.slice(11, 16) : "");
const daysBetween = (a, b) => Math.round((b - a) / 86400000);
const today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };

const hm = (minutes) => {
  if (minutes == null) return "None";
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
};
const signed = (n) => (n > 0 ? `+${n}` : `${n}`.replace("-", "\u2212"));
const thousands = (n) => (n == null ? "None" : Math.round(n).toLocaleString("en-GB"));
const upper = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const listJoin = (items, word = "and") => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${word} ${items.at(-1)}`);

async function api(path, params = {}) {
  const url = new URL(path, location.href);
  for (const [key, value] of Object.entries(params)) {
    if (value != null) url.searchParams.set(key, value);
  }
  const res = await fetch(url);
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`;
    try { detail = (await res.json()).detail ?? detail; } catch { /* not JSON */ }
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }
  return res.json();
}

const store = {
  get(key) { try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; } },
  set(key, value) { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } },
};

// -------------------------------------------------------------------- marks

const ICONS = {
  prev: '<path d="M15 5 8 12l7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${ICONS[name]}</svg>`;

// A result is never told by colour alone: each has its own mark and its word.
const MARKS = {
  pass: '<path d="M2 6.5 5 9.5 10.5 2.5" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  fail: '<path d="M2.5 2.5l7 7M9.5 2.5l-7 7" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  missing: '<path d="M2 6h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="2 2"/>',
};
const status = (result, word) =>
  `<span class="status ${result}"><svg viewBox="0 0 12 12" aria-hidden="true">${MARKS[result] ?? MARKS.missing}</svg>${esc(word)}</span>`;

const activityName = (type) => upper((type || "activity").replaceAll("_", " "));

// ------------------------------------------------------------------ meaning

// One action per colour (SPEC §8: train hard / easy / rest), no more.
const VERDICT = {
  green: { label: "Green", title: "Ready for a hard session", action: "Train hard." },
  amber: { label: "Amber", title: "Keep it easy", action: "An easy session only." },
  red: { label: "Red", title: "Make it a rest day", action: "Rest, or a gentle walk." },
  insufficient_data: { label: "No call", title: "Not enough data to call it", action: "Sync the watch, then check again." },
};

const CHECKS = {
  sleep: { label: "Sleep", noun: "sleep" },
  hrv: { label: "HRV", noun: "HRV" },
  resting_hr: { label: "Resting HR", noun: "resting heart rate" },
  recovery: { label: "Recovery", noun: "recovery" },
};
const CHECK_ORDER = ["sleep", "hrv", "resting_hr", "recovery"];
const SESSIONS_SHOWN = 5;

const KINDS = {
  rpe: { label: "Effort", max: 10 },
  soreness: { label: "Soreness", max: 10 },
  energy: { label: "Energy", max: 10 },
  stress: { label: "Stress", max: 10 },
  alcohol: { label: "Alcohol", unit: ["drink", "drinks"] },
  caffeine: { label: "Caffeine", unit: ["cup", "cups"] },
  illness: { label: "Illness" },
  injury: { label: "Injury" },
  note: { label: "Note" },
};

// Sleep is drawn as a core sample: the deepest layer at the bottom.
const LAYERS = [
  ["deep_min", "Deep", "var(--deep)"],
  ["light_min", "Light", "var(--light)"],
  ["rem_min", "REM", "var(--rem)"],
  ["awake_min", "Awake", "var(--awake)"],
];

// ------------------------------------------------------------------- state

const state = {
  latest: null,     // last day the database has daily rows for
  selected: null,   // the day the board shows
  weekEnd: null,    // last day in the week strip
  token: 0,         // guards against a slow response for a day no longer shown
  verdict: null,
  allSessions: false,
  lastSessions: null,
};
// The rubric's limits, read from the rules the tool returns with each check.
const limits = { sleep: 70, resting_hr: 3 };
// Only requests still in flight are shared. A finished verdict is never reused:
// a night that syncs late changes it, and the sleep section beside it is refetched.
const readinessInFlight = new Map();
const lastVerdict = new Map(); // day -> colour, so the week strip doesn't blink

function readiness(day) {
  const key = iso(day);
  if (!readinessInFlight.has(key)) {
    readinessInFlight.set(key, api("tools/get_readiness_inputs", { date: key })
      .then((r) => { lastVerdict.set(key, r.verdict.colour); return r; })
      .finally(() => readinessInFlight.delete(key)));
  }
  return readinessInFlight.get(key);
}

const el = {
  board: $("#board"), sync: $("#sync"), week: $("#week"), verdict: $("#verdict"), checks: $("#checks"),
  sleep: $("#sleep"), hrv: $("#hrv"), rhr: $("#rhr"), body: $("#body"),
  sessions: $("#sessions"), journal: $("#journal"), gaps: $("#gaps"), tip: $("#tip"),
};

// ------------------------------------------------------------------- charts
// Charts are drawn at the host's real width (no stretched viewBox, so dots
// stay round) and redrawn when it resizes. Each draw returns its SVG and the
// points the hover guide snaps to.

const chartDraws = new WeakMap();
const resizer = new ResizeObserver((entries) => entries.forEach((e) => paint(e.target)));

function chart(host, draw) {
  chartDraws.set(host, draw);
  resizer.observe(host);
  paint(host);
}

function paint(host) {
  const draw = chartDraws.get(host);
  if (!draw || !host.isConnected) { resizer.unobserve(host); return; }
  const width = Math.round(host.clientWidth);
  if (!width || host.dataset.width === String(width)) return;
  host.dataset.width = width;
  const { svg, points, height } = draw(width);
  host.innerHTML = svg;
  bindHover(host, points, height);
}

function bindHover(host, points, height) {
  if (!points?.length) return;
  const guide = host.querySelector(".guide");
  const show = (event) => {
    const box = host.getBoundingClientRect();
    const x = event.clientX - box.left;
    const near = points.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a));
    if (guide) {
      guide.setAttribute("x1", near.x);
      guide.setAttribute("x2", near.x);
      guide.classList.add("on");
    }
    el.tip.innerHTML = near.tip;
    // Kept inside the window: the first and last nights sit at its edges.
    const half = el.tip.offsetWidth / 2 + 8;
    el.tip.style.left = `${Math.min(innerWidth - half, Math.max(half, box.left + near.x))}px`;
    el.tip.style.top = `${box.top + (near.y ?? height * 0.3)}px`;
    el.tip.classList.add("on");
  };
  const hide = () => { el.tip.classList.remove("on"); guide?.classList.remove("on"); };
  host.onpointermove = show;
  host.onpointerdown = show;
  host.onpointerleave = hide;
}

const scale = (d0, d1, r0, r1) => (v) => r0 + ((v - d0) / (d1 - d0 || 1)) * (r1 - r0);

function niceTicks(lo, hi, count = 3) {
  const step = Math.max(1, Math.ceil((hi - lo) / count / 5) * 5);
  const start = Math.ceil(lo / step) * step;
  const ticks = [];
  for (let v = start; v <= hi; v += step) ticks.push(v);
  return ticks;
}

function linePath(pts) {
  // Gaps (null) break the line rather than bridging a night the watch missed.
  let d = "";
  let pen = false;
  for (const p of pts) {
    if (p == null) { pen = false; continue; }
    d += `${pen ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    pen = true;
  }
  return d;
}

function xLabels(days, x, y) {
  const picks = [0, Math.floor((days.length - 1) / 2), days.length - 1];
  return picks.map((i, n) => `<text class="axis" x="${x(i)}" y="${y}" text-anchor="${["start", "middle", "end"][n]}">${fmt(days[i], { day: "numeric", month: "short" })}</text>`).join("");
}

const hatch = (id) => `<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="var(--ink)" stroke-width="2.4"/></pattern>`;

// A reading against the range the rubric accepts: the thick stretch passes.
function tolerance({ min, max, from, to, value, result, labels }) {
  const at = (v) => Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100));
  return `<div class="tolerance ${result}" aria-hidden="true">
    <i class="ok" style="left:${at(from)}%;width:${at(to) - at(from)}%"></i>
    <i class="at" style="left:${at(value)}%"></i>
    ${labels.map((v) => `<span style="left:${at(v)}%">${v}</span>`).join("")}</div>`;
}

// ------------------------------------------------------------------ chrome

function renderSync() {
  const age = daysBetween(state.latest, today());
  const stale = age > 1;
  el.sync.classList.toggle("stale", stale);
  el.sync.innerHTML = stale
    ? `Last synced ${short(state.latest)}, <b>${age} days ago</b>`
    : `Synced through <b>${short(state.latest)}</b>`;
}

function paintVerdict(node, colour) {
  node.className = `v ${colour ?? ""}`;
  node.textContent = VERDICT[colour]?.label ?? " ";
}

function renderWeek() {
  const days = Array.from({ length: 7 }, (_, i) => addDays(state.weekEnd, i - 6));
  const atEnd = sameDay(state.weekEnd, state.latest);
  el.week.innerHTML = `<button class="nav" type="button" data-shift="-7" aria-label="Previous week">${icon("prev")}</button>`
    + days.map((d) => `<button class="day" type="button" data-day="${iso(d)}" ${d > state.latest ? "disabled" : ""}
        ${sameDay(d, state.selected) ? 'aria-current="date"' : ""}>
        <small>${fmt(d, { weekday: "short" })}</small><b>${d.getDate()}</b><span class="v"></span></button>`).join("")
    + `<button class="nav" type="button" data-shift="7" ${atEnd ? "disabled" : ""} aria-label="Next week">${icon("next")}</button>`;
  for (const d of days) {
    const node = el.week.querySelector(`[data-day="${iso(d)}"] .v`);
    paintVerdict(node, lastVerdict.get(iso(d)));
    if (d <= state.latest) readiness(d).then((r) => paintVerdict(node, r.verdict.colour)).catch(() => {});
  }
}

el.week.addEventListener("click", (event) => {
  const shift = event.target.closest("[data-shift]");
  if (shift) {
    let end = addDays(state.weekEnd, Number(shift.dataset.shift));
    if (end > state.latest) end = state.latest;
    state.weekEnd = end;
    selectDay(end);
    return;
  }
  const day = event.target.closest("[data-day]");
  if (day && !day.disabled) selectDay(parse(day.dataset.day));
});

// ----------------------------------------------------------------- verdict

function checkPhrase(name, r) {
  const { sleep, hrv, resting_hr: rhr, last_hard_session: hard } = r;
  switch (name) {
    case "sleep":
      return sleep.trustworthy ? `sleep scored ${sleep.score}, under ${limits.sleep}` : "Garmin flagged last night's sleep as untrustworthy";
    case "hrv":
      return `HRV is ${hrv.vs_baseline} its baseline (${hrv.last_night_avg} ms against ${hrv.baseline_low}\u2060–\u2060${hrv.baseline_high})`;
    case "resting_hr":
      return `resting HR is ${signed(rhr.delta)} bpm on its 30-day mean`;
    case "recovery":
      return `${hard.recovery_remaining_hours} h of recovery remain from ${activityName(hard.type).toLowerCase()}`;
    default:
      return name;
  }
}

function verdictSentence(r) {
  const { failed: failing, missing, colour } = r.verdict;
  const sentences = [];
  if (failing.length) {
    sentences.push(upper(listJoin(failing.map((name) => checkPhrase(name, r)))) + ".");
  } else if (colour !== "insufficient_data") {
    const passed = CHECK_ORDER.filter((n) => !missing.includes(n)).map((n) => CHECKS[n].noun);
    sentences.push(`${upper(listJoin(passed))} all check out.`);
  }
  if (missing.length) {
    const names = listJoin(missing.map((n) => CHECKS[n].noun), "or");
    sentences.push(colour === "insufficient_data"
      ? `There's no ${names} to go on, so the rubric won't make a call.`
      : `No ${names} to go on, so the call rests on the other checks.`);
  }
  return sentences.join(" ");
}

function renderVerdict(r, day) {
  const meta = VERDICT[r.verdict.colour] ?? VERDICT.insufficient_data;
  state.verdict = r.verdict.colour;
  document.documentElement.dataset.verdict = r.verdict.colour;
  const when = sameDay(day, today()) ? "today" : `on ${long(day)}`;
  const question = r.verdict.colour === "insufficient_data"
    ? `What's missing from my readiness ${when}?`
    : `Why is my readiness ${meta.label.toLowerCase()} ${when}, and what should I do about it?`;
  el.verdict.innerHTML = `
    <p class="verdict-day"><b>${meta.label}</b><span>${long(day)}</span><span>${esc(r.verdict.based_on ?? "")}</span></p>
    <h1>${meta.title}</h1>
    <div class="verdict-why">
      <p>${esc(verdictSentence(r))}</p>
      <p><b>${meta.action}</b></p>
      <button class="solid" type="button" data-as-of="${iso(day)}" data-ask="${esc(question)}">Ask the coach why</button>
    </div>`;
}

function checkCell(check, r) {
  let value = "None", unit = "", sub = esc(upper(check.value)), gauge = "";
  const { result } = check;
  if (check.name === "sleep" && r.sleep.score != null) {
    value = r.sleep.score; unit = "score";
    sub = `${hm(r.sleep.total_min)} asleep${r.sleep.trustworthy ? "" : `, flagged ${esc(r.sleep.validation ?? "")}`}`;
    gauge = tolerance({ min: 0, max: 100, from: limits.sleep, to: 100, value, result, labels: [limits.sleep] });
  } else if (check.name === "hrv" && r.hrv.last_night_avg != null) {
    const { last_night_avg: ms, baseline_low: low, baseline_high: high } = r.hrv;
    value = ms; unit = "ms";
    sub = low != null ? `${upper(r.hrv.vs_baseline)} the baseline band` : "No baseline yet: Garmin needs about three weeks of nights";
    if (low != null) {
      gauge = tolerance({ min: Math.min(low - 15, ms - 3), max: Math.max(high + 15, ms + 3), from: low, to: high, value: ms, result, labels: [low, high] });
    }
  } else if (check.name === "resting_hr" && r.resting_hr.delta != null) {
    const { delta } = r.resting_hr;
    value = signed(delta); unit = "bpm";
    sub = `${r.resting_hr.today} against a 30-day mean of ${r.resting_hr.mean_30d}`;
    const min = Math.min(-6, delta - 1);
    gauge = tolerance({ min, max: Math.max(9, delta + 1), from: min, to: limits.resting_hr, value: delta, result, labels: [0, limits.resting_hr] });
  } else if (check.name === "recovery") {
    const hard = r.last_hard_session;
    value = hard ? hard.recovery_remaining_hours : 0; unit = "h left";
    sub = hard
      ? `${activityName(hard.type)} ${Math.round(hard.hours_ago)} h ago${hard.recovery_basis === "assumed" ? ", on an assumed 24 h window" : ""}`
      : "No hard session on record";
    gauge = tolerance({ min: 0, max: Math.max(24, hard?.recovery_time_hours ?? 0), from: 0, to: 0, value, result, labels: [0] });
  }
  const word = { pass: "Pass", fail: "Fail", missing: "Missing" }[result] ?? result;
  return `<div class="check">
    <div class="check-top"><h2>${CHECKS[check.name].label}</h2>${status(result, word)}</div>
    <p class="reading"><b>${value}</b> ${unit}</p>
    ${gauge || '<div class="tolerance none" aria-hidden="true"></div>'}
    <p class="sub">${sub}</p>
  </div>`;
}

function renderChecks(r) {
  const byName = Object.fromEntries(r.verdict.checks.map((c) => [c.name, c]));
  for (const name of Object.keys(limits)) {
    const stated = byName[name]?.rule.match(/\d+(\.\d+)?/);
    if (stated) limits[name] = Number(stated[0]);
  }
  el.checks.innerHTML = CHECK_ORDER.filter((n) => byName[n]).map((n) => checkCell(byName[n], r)).join("");
}

// ---------------------------------------------------------------- sections

// A section's question is about the day on screen, so it carries that date.
const askBtn = (question) => `<button class="ask" type="button" data-as-of="${iso(state.selected)}" data-ask="${esc(question)}" aria-label="Ask the coach: ${esc(question)}">Ask about this</button>`;
const head = (title, question) => `<header class="head"><h2>${title}</h2>${question ? askBtn(question) : ""}</header>`;
const facts = (rows) => `<dl class="facts">${rows.filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const note = (text) => `<p class="note">${text}</p>`;
const failed = (section, title, error) => {
  section.innerHTML = head(title) + note(`Couldn't load this: ${esc(error.message)}`);
};

function coreSample(night) {
  const total = LAYERS.reduce((sum, [key]) => sum + (night[key] || 0), 0) || 1;
  return `<div class="core ${night.trustworthy ? "" : "doubt"}">${LAYERS.slice().reverse().map(([key, name, fill]) => {
    const minutes = night[key] || 0;
    return `<div class="layer" style="flex:${minutes / total} 1 0"><i style="background:${fill}"></i><span><b>${name}</b> ${hm(minutes)}<em>${Math.round((minutes / total) * 100)}%</em></span></div>`;
  }).join("")}</div>`;
}

function renderSleep(data, day) {
  const nights = Array.from({ length: 14 }, (_, i) => addDays(day, i - 13));
  const byDate = new Map(data.rows.map((row) => [row.date, row]));
  const night = byDate.get(iso(day));
  const question = sameDay(day, state.latest) ? "How did I sleep last night?" : `How did I sleep on the night into ${long(day)}?`;
  const reading = night
    ? `<p class="reading"><b>${hm(night.total_min)}</b> asleep</p>
       ${facts([
         ["Score", night.sleep_score ?? "None"],
         ["Slept", `${clock(night.sleep_start)} to ${clock(night.sleep_end)}`],
         night.avg_spo2 && ["Blood oxygen", `${night.avg_spo2}%`],
         night.avg_respiration && ["Breathing", `${night.avg_respiration} a minute`],
       ])}
       ${night.trustworthy ? "" : note(`Garmin flagged this night (${esc(night.validation)}). Readiness counts it as a fail rather than trusting the score.`)}`
    : `<p class="reading"><b>No reading</b></p>
       ${note(`Nothing yet for the night of ${short(addDays(day, -1))} into ${short(day)}. If that's last night, it isn't synced: Garmin has it once the phone uploads.`)}`;
  el.sleep.innerHTML = head("Sleep", question)
    + `<div class="sleep-grid">
        <div class="sleep-night">${night ? coreSample(night) : ""}<div>${reading}</div></div>
        <div class="sleep-run">
          <div class="chart" id="sleepChart"></div>
          <p class="key">${LAYERS.map(([, name, fill]) => `<span><i style="background:${fill}"></i>${name}</span>`).join("")}<span><i class="hatched"></i>Flagged by Garmin</span></p>
          <p class="key">Each column is a night, deepest sleep at the bottom. The number beneath is its score; under ${limits.sleep} fails.</p>
        </div>
      </div>`;

  chart($("#sleepChart"), (w) => {
    const h = w > 480 ? 384 : 276, top = 10, floor = 40, left = 26;
    const depth = (row) => LAYERS.reduce((sum, [key]) => sum + (row[key] || 0), 0);
    const max = Math.max(9 * 60, ...data.rows.map(depth));
    const y = scale(0, max, h - floor, top);
    const slot = (w - left) / nights.length;
    const bw = Math.min(38, slot * 0.7);
    const x = (i) => left + slot * i + slot / 2;
    const grid = [4, 8].map((hr) => `<path class="grid-line" d="M${left} ${y(hr * 60)}H${w}"/><text class="axis" x="0" y="${y(hr * 60) + 4}">${hr}h</text>`).join("");
    const cores = nights.map((d, i) => {
      const row = byDate.get(iso(d));
      const x0 = x(i) - bw / 2;
      const chosen = sameDay(d, day);
      const date = `<text class="axis ${chosen ? "chosen" : ""}" x="${x(i)}" y="${h - 4}" text-anchor="middle">${d.getDate()}</text>`;
      if (!row || !depth(row)) {
        return `<path d="M${x0} ${h - floor}h${bw}" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="3 3"/>
          <text class="axis" x="${x(i)}" y="${h - 22}" text-anchor="middle">–</text>${date}`;
      }
      let base = h - floor;
      const layers = LAYERS.map(([key, , fill]) => {
        const height = (h - floor) - y(row[key] || 0);
        base -= height;
        return height > 0.5 ? `<rect x="${x0}" y="${base}" width="${bw}" height="${Math.max(1, height - 1.5)}" fill="${fill}"/>` : "";
      }).join("");
      const doubt = row.trustworthy ? "" : `<rect x="${x0}" y="${base}" width="${bw}" height="${h - floor - base}" fill="url(#doubt)" stroke="var(--ink)" stroke-width="1.5"/>`;
      const low = row.sleep_score != null && row.sleep_score < limits.sleep;
      return `<g class="column" style="animation-delay:${i * 30}ms">${row.trustworthy ? layers : `<g opacity="0.35">${layers}</g>`}${doubt}</g>
        <text class="axis score ${low ? "low" : ""}" x="${x(i)}" y="${h - 22}" text-anchor="middle">${row.sleep_score ?? "–"}</text>${date}
        ${chosen ? `<path d="M${x0} ${h - floor + 3}h${bw}" stroke="var(--ink)" stroke-width="4"/>` : ""}`;
    }).join("");
    const points = nights.map((d, i) => {
      const row = byDate.get(iso(d));
      const into = `<small>Night into ${short(d)}</small>`;
      return {
        x: x(i),
        y: row ? y(depth(row)) : h - floor,
        tip: row && depth(row)
          ? `<b>${hm(row.total_min)} asleep</b>, score ${row.sleep_score ?? "none"}${into}<small>${LAYERS.map(([key, name]) => `${name} ${hm(row[key] || 0)}`).join(", ")}</small>${row.trustworthy ? "" : "<small>Flagged by Garmin: not trusted</small>"}`
          : `<b>No sleep recorded</b>${into}${row ? `<small>Garmin's reason: ${esc(row.validation)}</small>` : ""}`,
      };
    });
    return {
      height: h,
      points,
      svg: `<svg width="${w}" height="${h}" role="img" aria-label="Sleep layers for the last 14 nights"><defs>${hatch("doubt")}</defs>${grid}
        <path class="base-line" d="M${left} ${h - floor}H${w}"/>${cores}</svg>`,
    };
  });
}

function renderHrv(data, day) {
  const days = Array.from({ length: data.days }, (_, i) => addDays(parse(data.as_of), i - data.days + 1));
  const byDate = new Map(data.rows.map((row) => [row.date, row]));
  const last = byDate.get(iso(day));
  const has = last?.last_night_avg != null;
  const position = data.latest_vs_baseline;
  const reading = has
    ? status({ within: "pass", below: "fail", above: "fail" }[position] ?? "missing",
      { within: "Within baseline", below: "Below baseline", above: "Above baseline" }[position] ?? "No baseline yet")
    : status("missing", "No reading");
  el.hrv.innerHTML = head("Heart rate variability", "What is my HRV trend telling me?")
    + `<p class="reading"><b>${has ? last.last_night_avg : "None"}</b> ${has ? "ms" : ""} ${reading}</p>
      <div class="chart" id="hrvChart"></div>
      <p class="key"><span><i style="background:var(--band)"></i>Baseline band</span><span><i class="dot"></i>Inside</span><span><i class="dot out"></i>Outside</span><span><i class="line"></i>7-day average</span></p>
      ${facts([
        ["7-day mean", data.mean_7d != null ? `${data.mean_7d} ms` : "None"],
        ["60-day mean", data.mean_60d != null ? `${data.mean_60d} ms` : "None"],
        ["Baseline", data.baseline_low != null ? `${data.baseline_low}–${data.baseline_high} ms` : "Not set"],
      ])}
      ${data.baseline_low == null ? note("Garmin needs about three weeks of consecutive nights before it reports a baseline. Until then readiness treats this check as missing, not failed.") : ""}`;

  chart($("#hrvChart"), (w) => {
    const h = 190, top = 10, bottom = 22, left = 26, right = 8;
    const vals = data.rows.flatMap((r) => [r.last_night_avg, r.baseline_low, r.baseline_high, r.weekly_avg]).filter((v) => v != null);
    if (!vals.length) return { height: h, points: [], svg: note("No HRV in the last 30 days.") };
    const lo = Math.floor((Math.min(...vals) - 4) / 5) * 5;
    const hi = Math.ceil((Math.max(...vals) + 4) / 5) * 5;
    const y = scale(lo, hi, h - bottom, top);
    const x = scale(0, days.length - 1, left + 6, w - right);
    const rows = days.map((d) => byDate.get(iso(d)));
    // The band follows Garmin's baseline night by night, stepping where it moves.
    let band = "";
    let run = [];
    const flush = () => {
      if (run.length) {
        const half = (x(1) - x(0)) / 2;
        const edge = (key) => run.flatMap(([i, r]) => [`${x(i) - half},${y(r[key])}`, `${x(i) + half},${y(r[key])}`]);
        band += `<polygon points="${[...edge("baseline_high"), ...edge("baseline_low").reverse()].join(" ")}" fill="var(--band)"/>`;
      }
      run = [];
    };
    rows.forEach((r, i) => (r?.baseline_low != null ? run.push([i, r]) : flush()));
    flush();
    const weekly = linePath(rows.map((r, i) => (r?.weekly_avg != null ? [x(i), y(r.weekly_avg)] : null)));
    const grid = niceTicks(lo, hi).map((v) => `<path class="grid-line" d="M${left} ${y(v)}H${w}"/><text class="axis" x="0" y="${y(v) + 4}">${v}</text>`).join("");
    const outside = (r) => r.baseline_low != null && (r.last_night_avg < r.baseline_low || r.last_night_avg > r.baseline_high);
    const dots = rows.map((r, i) => {
      if (r?.last_night_avg == null) return `<path d="M${x(i) - 3} ${h - bottom}h6" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="2 2"/>`;
      const cy = y(r.last_night_avg);
      const ring = sameDay(days[i], day) ? `<circle cx="${x(i)}" cy="${cy}" r="8.5" fill="none" stroke="var(--ink)" stroke-width="1.5"/>` : "";
      // Outside the band is a diamond as well as a colour.
      return ring + (outside(r)
        ? `<path d="M${x(i)} ${cy - 5.5}l5.5 5.5-5.5 5.5-5.5-5.5Z" fill="var(--fail)"/>`
        : `<circle cx="${x(i)}" cy="${cy}" r="3.6" fill="var(--ink)"/>`);
    }).join("");
    const points = rows.map((r, i) => ({
      x: x(i),
      y: r?.last_night_avg != null ? y(r.last_night_avg) : h - bottom,
      tip: r?.last_night_avg != null
        ? `<b>${r.last_night_avg} ms</b>${r.baseline_low != null ? `, band ${r.baseline_low}–${r.baseline_high}` : ""}<small>${short(days[i])}${r.weekly_avg ? `, 7-day average ${r.weekly_avg}` : ""}</small>`
        : `<b>No HRV reading</b><small>${short(days[i])}</small>`,
    }));
    return {
      height: h,
      points,
      svg: `<svg width="${w}" height="${h}" role="img" aria-label="Nightly HRV against the baseline band, last 30 days">${band}${grid}
        <path d="${weekly}" fill="none" stroke="var(--ink-2)" stroke-width="1.5"/>
        <line class="guide" y1="${top}" y2="${h - bottom}"/>${dots}${xLabels(days, x, h - 4)}</svg>`,
    };
  });
}

function renderRhr(daily, ready, day) {
  const days = Array.from({ length: 30 }, (_, i) => addDays(day, i - 29));
  const byDate = new Map(daily.rows.map((row) => [row.date, row]));
  const { today: now, mean_30d: mean, delta } = ready?.resting_hr ?? {};
  const present = daily.rows.map((r) => r.resting_hr).filter((v) => v != null);
  const verdict = delta == null ? status("missing", "No 30-day mean")
    : status(delta <= limits.resting_hr ? "pass" : "fail", `${signed(delta)} on the mean`);
  el.rhr.innerHTML = head("Resting heart rate", "Is my resting heart rate trending up or down?")
    + `<p class="reading"><b>${now ?? "None"}</b> ${now != null ? "bpm" : ""} ${verdict}</p>
       <div class="chart" id="rhrChart"></div>
       <p class="key"><span><i class="dot"></i>Daily reading</span><span><i class="line dashed"></i>30-day mean</span><span><i class="line limit"></i>Limit, +${limits.resting_hr}</span></p>
       ${facts([
         ["30-day mean", mean != null ? `${mean} bpm` : "None"],
         ["Lowest in 30 days", present.length ? `${Math.min(...present)} bpm` : "None"],
         ["Highest in 30 days", present.length ? `${Math.max(...present)} bpm` : "None"],
       ])}`;

  chart($("#rhrChart"), (w) => {
    const h = 190, top = 10, bottom = 22, left = 26, right = 8;
    const vals = days.map((d) => byDate.get(iso(d))?.resting_hr ?? null);
    if (!present.length) return { height: h, points: [], svg: note("No resting heart rate in the last 30 days.") };
    const limit = mean != null ? mean + limits.resting_hr : null;
    const lo = Math.floor(Math.min(...present, mean ?? Infinity) - 2);
    const hi = Math.ceil(Math.max(...present, limit ?? -Infinity) + 2);
    const y = scale(lo, hi, h - bottom, top);
    const x = scale(0, days.length - 1, left + 6, w - right);
    const line = linePath(vals.map((v, i) => (v == null ? null : [x(i), y(v)])));
    const rules = limit != null
      ? `<path d="M${left} ${y(mean)}H${w}" stroke="var(--ink-2)" stroke-width="1.5" stroke-dasharray="5 4"/>
         <path d="M${left} ${y(limit)}H${w}" stroke="var(--fail)" stroke-width="2"/>` : "";
    const grid = niceTicks(lo, hi).map((v) => `<path class="grid-line" d="M${left} ${y(v)}H${w}"/><text class="axis" x="0" y="${y(v) + 4}">${v}</text>`).join("");
    const dots = vals.map((v, i) => {
      if (v == null) return `<path d="M${x(i) - 3} ${h - bottom}h6" stroke="var(--ink-2)" stroke-width="2" stroke-dasharray="2 2"/>`;
      const chosen = sameDay(days[i], day);
      return `${chosen ? `<circle cx="${x(i)}" cy="${y(v)}" r="8.5" fill="none" stroke="var(--ink)" stroke-width="1.5"/>` : ""}<circle cx="${x(i)}" cy="${y(v)}" r="${chosen ? 3.6 : 2.6}" fill="var(--ink)"/>`;
    }).join("");
    return {
      height: h,
      points: vals.map((v, i) => ({
        x: x(i),
        y: v != null ? y(v) : h - bottom,
        tip: `<b>${v != null ? `${v} bpm` : "No reading"}</b><small>${short(days[i])}</small>`,
      })),
      svg: `<svg width="${w}" height="${h}" role="img" aria-label="Resting heart rate against its 30-day mean">${grid}${rules}
        <path d="${line}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>
        <line class="guide" y1="${top}" y2="${h - bottom}"/>${dots}${xLabels(days, x, h - 4)}</svg>`,
    };
  });
}

function renderBody(daily, day) {
  const row = daily.rows.find((r) => r.date === iso(day));
  const title = head("Body battery and movement", "How have my body battery and stress looked this week?");
  if (!row) {
    el.body.innerHTML = title + note(`No daily metrics for ${short(day)}.`);
    return;
  }
  const { body_battery_high: high, body_battery_low: low } = row;
  el.body.innerHTML = title
    + (high != null
      ? `<p class="reading"><b>${low ?? 0} to ${high}</b> of 100</p>
         <div class="range" aria-hidden="true"><i style="left:${low ?? 0}%;width:${high - (low ?? 0)}%"></i></div>`
      : `<p class="reading"><b>No reading</b></p>`)
    + facts([
      ["Steps", thousands(row.steps)],
      ["Intensity minutes", row.intensity_minutes ?? "None"],
      ["Average stress", row.avg_stress ?? "None"],
      ["Active calories", row.active_calories != null ? `${thousands(row.active_calories)} kcal` : "None"],
      ["Heart rate range", row.min_hr != null ? `${row.min_hr}–${row.max_hr} bpm` : "None"],
    ]);
}

function renderSessions(acts, journal, day) {
  state.lastSessions = [acts, journal, day];
  const days = Array.from({ length: 14 }, (_, i) => addDays(day, i - 13));
  const efforts = new Map();
  for (const entry of journal?.rows ?? []) {
    if (entry.kind === "rpe" && entry.activity_id != null) efforts.set(entry.activity_id, entry);
  }
  const effortFor = (s) => (s.parts ?? [s.activity_id]).map((id) => efforts.get(id)).find(Boolean);
  const byDay = Map.groupBy ? Map.groupBy(acts.rows, (s) => s.start_time.slice(0, 10)) : acts.rows.reduce((map, s) => {
    const key = s.start_time.slice(0, 10);
    return map.set(key, [...(map.get(key) ?? []), s]);
  }, new Map());
  const newest = acts.rows.slice().sort((a, b) => b.start_time.localeCompare(a.start_time));
  const hidden = state.allSessions ? 0 : Math.max(0, newest.length - SESSIONS_SHOWN);

  const rows = newest.slice(0, newest.length - hidden).map((s) => {
    const effort = effortFor(s);
    const cell = (label, value) => `<td data-label="${label}" ${value ? "" : 'class="blank"'}>${value || ""}</td>`;
    return `<tr class="${s.hard_session ? "hard" : ""}">
      <th scope="row">${esc(activityName(s.type))}${s.hard_session ? '<span class="tag">Hard</span>' : ""}
        ${s.parts?.length > 1 ? `<small>Saved in ${s.parts.length} parts</small>` : ""}</th>
      ${cell("When", `${short(parse(s.start_time))}, ${clock(s.start_time)}`)}
      ${cell("Time", `${Math.round(s.duration_min)} min`)}
      ${cell("Distance", s.distance_km > 0.2 ? `${s.distance_km.toFixed(1)} km` : "")}
      ${cell("Avg HR", s.avg_hr ? `${s.avg_hr} bpm` : "")}
      ${cell("Training effect", s.aerobic_te != null ? s.aerobic_te.toFixed(1) : "")}
      ${cell("Recovery", s.hard_session && s.recovery_time_hours ? `${s.recovery_time_hours} h` : "")}
      ${cell("Effort", effort ? `${effort.value}/10${effort.session_load ? `, load ${effort.session_load}` : ""}` : "")}</tr>`;
  }).join("");

  el.sessions.innerHTML = head("Sessions", "How has my training load looked over the last two weeks?")
    + `<p class="reading"><b>${acts.hard_session_count}</b> hard of ${acts.count} in 14 days</p>`
    + (rows
      ? `<div class="chart" id="loadChart"></div>
         <p class="key"><span><i style="background:var(--ink)"></i>Hard session, minutes</span><span><i style="background:var(--easy)"></i>Easy</span></p>
         <table class="log"><thead><tr><th scope="col">Session</th><th scope="col">When</th><th scope="col">Time</th><th scope="col">Distance</th><th scope="col">Avg HR</th><th scope="col">Training effect</th><th scope="col">Recovery</th><th scope="col">Effort</th></tr></thead><tbody>${rows}</tbody></table>`
      : note("No sessions recorded in the last 14 days."))
    + (newest.length > SESSIONS_SHOWN
      ? `<button class="more" type="button" data-sessions-toggle>${hidden ? `Show ${hidden} earlier session${hidden > 1 ? "s" : ""}` : "Show fewer"}</button>` : "");

  if (!rows) return;
  chart($("#loadChart"), (w) => {
    const h = 104, top = 8, bottom = 20, left = 26;
    const minutes = (list, hard) => list.filter((s) => Boolean(s.hard_session) === hard).reduce((sum, s) => sum + s.duration_min, 0);
    const lists = days.map((d) => byDay.get(iso(d)) ?? []);
    const max = Math.max(60, ...lists.map((l) => minutes(l, true) + minutes(l, false)));
    const y = scale(0, max, h - bottom, top);
    const slot = (w - left) / days.length;
    const bw = Math.min(38, slot * 0.7);
    const x = (i) => left + slot * i + slot / 2;
    const bars = lists.map((list, i) => {
      const hard = (h - bottom) - y(minutes(list, true));
      const easy = (h - bottom) - y(minutes(list, false));
      const bar = (from, height, fill) => (height ? `<rect x="${x(i) - bw / 2}" y="${h - bottom - from - height}" width="${bw}" height="${Math.max(1, height - 1.5)}" fill="${fill}"/>` : "");
      return bar(0, hard, "var(--ink)") + bar(hard, easy, "var(--easy)")
        + `<text class="axis ${sameDay(days[i], day) ? "chosen" : ""}" x="${x(i)}" y="${h - 4}" text-anchor="middle">${days[i].getDate()}</text>`;
    }).join("");
    return {
      height: h,
      points: lists.map((list, i) => ({
        x: x(i),
        y: y(minutes(list, true) + minutes(list, false)),
        tip: `<b>${list.length ? list.map((s) => `${esc(activityName(s.type))}, ${Math.round(s.duration_min)} min${s.hard_session ? " (hard)" : ""}`).join("<br>") : "No session"}</b><small>${short(days[i])}</small>`,
      })),
      svg: `<svg width="${w}" height="${h}" role="img" aria-label="Training minutes for the last 14 days"><path class="grid-line" d="M${left} ${y(60)}H${w}"/><text class="axis" x="0" y="${y(60) + 4}">1h</text><path class="base-line" d="M${left} ${h - bottom}H${w}"/>${bars}</svg>`,
    };
  });
}

el.sessions.addEventListener("click", (event) => {
  if (!event.target.closest("[data-sessions-toggle]")) return;
  state.allSessions = !state.allSessions;
  renderSessions(...state.lastSessions);
});

function renderJournal(journal) {
  const rows = journal.rows.slice().reverse().slice(0, 8);
  const entries = rows.map((e) => {
    const kind = KINDS[e.kind] ?? KINDS.note;
    const amount = e.value == null ? "" : kind.unit ? `${e.value} ${kind.unit[e.value === 1 ? 0 : 1]}` : kind.max ? `${e.value}/${kind.max}` : e.value;
    const detail = [amount, e.session_load && `load ${e.session_load}`].filter(Boolean).join(", ");
    return `<li><time>${fmt(parse(e.date), { day: "numeric", month: "short" })}</time><div><b>${kind.label}</b> ${detail}${e.note ? `<q>${esc(e.note)}</q>` : ""}</div></li>`;
  }).join("");
  el.journal.innerHTML = head("Journal")
    + (rows.length ? `<ol class="entries">${entries}</ol>`
      : note("Nothing logged in the last 14 days. Tell the coach how hard a session felt, or how sore you are, and it writes it down here."))
    + `<button class="more" type="button" data-prefill="Soreness this morning is ">Log something</button>`;
}

function cleanGap(text) {
  // Gap strings are written for the agent; trim the instructions aimed at it.
  const out = text
    .replace(/\s*Say so;.*$/s, "")
    .replace(/:\s*see `parts`/, "")
    .replace(/\d{4}-\d{2}-\d{2}/g, (m) => fmt(parse(m), { day: "numeric", month: "short" }));
  return upper(out);
}

function renderGaps(lists) {
  const items = [...new Set(lists.flat().map(cleanGap))];
  el.gaps.innerHTML = head("What the data can't see")
    + `<ul class="gaps">${(items.length ? items : ["Every input the rubric needs was recorded for this day."])
      .concat("Effort, soreness, illness and alcohol stay invisible unless you log them.")
      .map((g) => `<li>${esc(g)}</li>`).join("")}</ul>`;
}

// -------------------------------------------------------------------- load

async function selectDay(day) {
  const first = state.selected == null;
  state.selected = day;
  const token = ++state.token;
  renderWeek();
  if (first) el.verdict.innerHTML = `<p class="verdict-day"><span>${long(day)}</span></p><h1>Reading the log</h1>`;
  el.board.classList.toggle("settling", first);
  el.board.classList.add("loading");
  const d = iso(day);
  const from = (n) => iso(addDays(day, -n));
  const [ready, sleep, hrv, daily, acts, journal] = await Promise.allSettled([
    readiness(day),
    api("tools/get_sleep", { start_date: from(13), end_date: d }),
    api("tools/get_hrv_trend", { days: 30, as_of: d }),
    api("tools/get_daily_metrics", { start_date: from(29), end_date: d }),
    api("tools/list_activities", { start_date: from(13), end_date: d }),
    api("tools/get_journal", { start_date: from(13), end_date: d }),
  ]);
  if (token !== state.token) return;
  el.board.classList.remove("loading");
  const ok = (p) => (p.status === "fulfilled" ? p.value : null);

  if (ready.status === "fulfilled") {
    renderChecks(ready.value); // first: it reads the limits the rest draw
    renderVerdict(ready.value, day);
  } else {
    state.verdict = null;
    document.documentElement.dataset.verdict = "insufficient_data";
    el.verdict.innerHTML = `<p class="verdict-day"><span>${long(day)}</span></p><h1>Couldn't load readiness</h1><div class="verdict-why"><p>${esc(ready.reason.message)}</p></div>`;
    el.checks.innerHTML = "";
  }
  sleep.status === "fulfilled" ? renderSleep(sleep.value, day) : failed(el.sleep, "Sleep", sleep.reason);
  hrv.status === "fulfilled" ? renderHrv(hrv.value, day) : failed(el.hrv, "Heart rate variability", hrv.reason);
  if (daily.status === "fulfilled") {
    renderRhr(daily.value, ok(ready), day);
    renderBody(daily.value, day);
  } else {
    failed(el.rhr, "Resting heart rate", daily.reason);
    failed(el.body, "Body battery and movement", daily.reason);
  }
  acts.status === "fulfilled" ? renderSessions(acts.value, ok(journal), day) : failed(el.sessions, "Sessions", acts.reason);
  journal.status === "fulfilled" ? renderJournal(journal.value) : failed(el.journal, "Journal", journal.reason);
  renderGaps([ok(ready)?.data_gaps ?? [], ok(sleep)?.data_gaps ?? [], ok(hrv)?.data_gaps?.slice(-3) ?? []]);
  if (!coach.messages.length) renderThread();
}

function fatal(error) {
  document.documentElement.dataset.verdict = "insufficient_data";
  el.board.innerHTML = `<div class="fatal">
    <h1>The data isn't reachable</h1>
    <p>${esc(error.message)}</p>
    <p>Start the tools server with <code>make serve</code> (or <code>docker compose up -d</code>), then reload.</p>
  </div>`;
}

// ------------------------------------------------------------------- coach

// Not crypto.randomUUID: it is missing over plain HTTP on anything but localhost.
const newSessionId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

const coach = {
  sessionId: store.get("coach.session") ?? newSessionId(),
  messages: store.get("coach.messages") ?? [],
  busy: false,
};
const thread = $("#thread");
const input = $("#input");
const sendBtn = $("#send");
const save = () => { store.set("coach.session", coach.sessionId); store.set("coach.messages", coach.messages); };

function md(source) {
  const inline = (s) => s
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>");
  const lines = esc(source).split(/\r?\n/);
  let html = "";
  let para = [];
  let list = null;
  const flushPara = () => { if (para.length) { html += `<p>${inline(para.join("<br>"))}</p>`; para = []; } };
  const flushList = () => {
    if (list) { html += `<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.tag}>`; list = null; }
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    let m;
    if (!line) { flushPara(); flushList(); continue; }
    if (line.startsWith("|") && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] ?? "")) {
      flushPara(); flushList();
      const rows = [line];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) rows.push(lines[i++].trim());
      i--;
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      html += `<table><thead><tr>${cells(rows[0]).map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>`
        + rows.slice(1).map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("") + "</tbody></table>";
      continue;
    }
    if ((m = line.match(/^#{1,6}\s+(.*)$/))) { flushPara(); flushList(); html += `<h4>${inline(m[1])}</h4>`; continue; }
    if ((m = line.match(/^[-*•]\s+(.*)$/))) {
      flushPara();
      if (list?.tag !== "ul") { flushList(); list = { tag: "ul", items: [] }; }
      list.items.push(m[1]);
      continue;
    }
    if ((m = line.match(/^\d+[.)]\s+(.*)$/))) {
      flushPara();
      if (list?.tag !== "ol") { flushList(); list = { tag: "ol", items: [] }; }
      list.items.push(m[1]);
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) { flushPara(); flushList(); continue; }
    flushList();
    para.push(line);
  }
  flushPara();
  flushList();
  return html;
}

function starters() {
  const label = VERDICT[state.verdict]?.label.toLowerCase();
  const why = state.verdict === "amber" || state.verdict === "red" ? `Why is my readiness ${label}?` : "What's driving my readiness?";
  const asks = ["Should I train hard today?", why, "How did I sleep last night?", "Is my HRV trending up or down?"];
  // Only the readiness question is about the day on screen; the rest mean today.
  const asOf = (q) => (q === why && state.selected ? `data-as-of="${iso(state.selected)}"` : "");
  return `${asks.map((q) => `<button class="starter" type="button" ${asOf(q)} data-ask="${esc(q)}">${esc(q)}</button>`).join("")}
    <button class="starter" type="button" data-prefill="That session was a ">Log how hard a session felt</button>`;
}

function renderThread() {
  if (!coach.messages.length) {
    thread.innerHTML = `<div class="welcome">
      <p>The coach reads the same numbers as this page, cites them, and says when the watch didn't record something.</p>
      ${starters()}</div>`;
    return;
  }
  thread.innerHTML = coach.messages.map((m, i) => {
    if (m.role === "user") {
      const about = m.asOf && m.asOf !== iso(today()) ? `<small>About ${short(parse(m.asOf))}</small>` : "";
      return `<div class="q">${esc(m.text)}${about}</div>`;
    }
    if (m.error) {
      return `<div class="a error"><p>${esc(m.error)}</p><button class="plain" type="button" data-retry="${i}">Try again</button></div>`;
    }
    return `<div class="a">${md(m.text)}</div>`;
  }).join("");
  thread.scrollTop = thread.scrollHeight;
}

async function send(text, asOf) {
  text = text.trim();
  if (!text || coach.busy) return;
  coach.busy = true;
  coach.messages.push({ role: "user", text, asOf });
  save();
  renderThread();
  input.value = "";
  autosize();

  const started = Date.now();
  const pending = document.createElement("div");
  pending.className = "a waiting";
  pending.innerHTML = "Reading your data, <time>0</time> s";
  thread.append(pending);
  thread.scrollTop = thread.scrollHeight;
  const timer = setInterval(() => { $("time", pending).textContent = Math.round((Date.now() - started) / 1000); }, 1000);

  try {
    const res = await fetch("chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: coach.sessionId, message: text, as_of: asOf }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof data.detail === "string" ? data.detail : `The coach returned HTTP ${res.status}.`);
    coach.messages.push({ role: "bot", text: data.reply });
  } catch (error) {
    coach.messages.push({ role: "bot", error: error.message === "Failed to fetch" ? "Couldn't reach the tools server." : error.message, retry: text, asOf });
  } finally {
    clearInterval(timer);
    coach.busy = false;
    save();
    renderThread();
    updateSend();
  }
  // The coach may have logged a journal entry; show it.
  if (state.selected) refreshJournal();
}

async function refreshJournal() {
  const day = state.selected;
  const token = state.token;
  try {
    const [journal, acts] = await Promise.all([
      api("tools/get_journal", { start_date: iso(addDays(day, -13)), end_date: iso(day) }),
      api("tools/list_activities", { start_date: iso(addDays(day, -13)), end_date: iso(day) }),
    ]);
    if (token !== state.token) return;
    renderJournal(journal);
    renderSessions(acts, journal, day);
  } catch { /* the board keeps what it had */ }
}

function autosize() {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
}
const updateSend = () => { sendBtn.disabled = coach.busy || !input.value.trim(); };

function openCoach() {
  document.body.classList.add("coach-open");
}
function closeCoach() {
  document.body.classList.remove("coach-open");
}

function wireCoach() {
  $("#coachClose").innerHTML = icon("close");
  $("#composer").addEventListener("submit", (event) => { event.preventDefault(); send(input.value); });
  input.addEventListener("input", () => { autosize(); updateSend(); });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      send(input.value);
    }
  });
  $("#newChat").addEventListener("click", () => {
    if (coach.busy) return;
    coach.messages = [];
    coach.sessionId = newSessionId();
    save();
    renderThread();
    input.focus();
  });
  $("#coachOpen").addEventListener("click", () => { openCoach(); setTimeout(() => input.focus(), 300); });
  $("#coachClose").addEventListener("click", closeCoach);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeCoach(); });

  document.addEventListener("click", (event) => {
    const ask = event.target.closest("[data-ask]");
    if (ask) { openCoach(); send(ask.dataset.ask, ask.dataset.asOf); return; }
    const prefill = event.target.closest("[data-prefill]");
    if (prefill) {
      openCoach();
      input.value = prefill.dataset.prefill;
      autosize();
      updateSend();
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
      return;
    }
    const retry = event.target.closest("[data-retry]");
    if (retry) {
      const index = Number(retry.dataset.retry);
      const failedTurn = coach.messages[index];
      // Drop the failed reply and the question it answered, then ask again.
      coach.messages.splice(index - 1, 2);
      save();
      send(failedTurn.retry, failedTurn.asOf);
    }
  });
  renderThread();
}

// -------------------------------------------------------------------- boot

async function boot() {
  wireCoach();
  let health;
  try {
    health = await api("health");
  } catch (error) {
    fatal(error);
    return;
  }
  if (!health.latest_date) {
    fatal(new Error("The database has no daily rows yet. Run a sync or `make load` first."));
    return;
  }
  state.latest = parse(health.latest_date);
  state.weekEnd = state.latest;
  renderSync();
  await selectDay(state.latest);
}

boot();
