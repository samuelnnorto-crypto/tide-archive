import { scenes, endings, clues, replay } from "./core.js";
import { $, esc, say, download } from "./ui.js";
let en = false,
  path = [],
  found = new Set();
const key = "tide-archive-v1",
  t = (s) => s.split("|")[+en],
  num = (n) => String(n).padStart(2, "0");
try {
  let v = JSON.parse(localStorage.getItem(key));
  if (v && Array.isArray(v.path) && v.path.length <= 4) {
    replay(v.path);
    path = v.path;
    en = v.en === true;
    found = new Set(Object.keys(endings).filter((x) => v.found.includes(x)));
  }
} catch {}
function render() {
  let s = replay(path),
    a = scenes[s.id],
    end = endings[s.id],
    n = path.length;
  if (end) found.add(s.id);
  try {
    localStorage.setItem(key, JSON.stringify({ path, en, found: [...found] }));
  } catch {}
  document.documentElement.lang = en ? "en" : "zh-CN";
  $("brand").textContent = t("潮汐档案|The Tide Archive");
  $("nav").innerHTML =
    `<button id="lang">${en ? "中文" : "English"}</button><button id="undo" ${n ? "" : "disabled"}>↶ ${t("回退|Undo")}</button><button id="restart">${t("重开|Restart")}</button>`;
  $("caption").textContent = t(
    "原创分支短篇　/　进度仅保存在此浏览器|Original short story · Progress stays in this browser",
  );
  $("app").innerHTML =
    `<section class="story"><div class="vista"><div class="row mono"><span><i class="dot"></i> FM 86.4　/　${a ? a[0] : "00:00"}</span><span>${t("白礁岛|WHITE REEF")}</span></div><div class="air"><span>${end ? t("结局|ENDING") : num(n + 1) + " / 04"}</span><h1>${t((a || end)[a ? 1 : 0])}</h1></div></div><div class="copy"><p>${t(a ? a[2] : end[1])}</p>
${a ? `<blockquote>“${t(a[3])}” <small> — ${t(a[4])}</small></blockquote><div class="stack">${a[5].map(([label, to], i) => `<button data-choice="${i}" ${to === "both" && !s.both ? "disabled" : ""}><span class="mono">${num(i + 1)}</span>${t(label)}<em>${to === "both" && !s.both ? "◇" : "→"}</em></button>`).join("")}</div>${s.id === "air" && !s.both ? '<p class="hint">' + t("双声道需要双方信任均为正值，并取得名单和口述授权。|Stereo requires positive trust from both, the names and consent.") + "</p>" : ""}` : `<div class="row finish"><button id="again">${t("再试一条路线|Play another route")}</button><button id="save">${t("导出记录|Save path")} ↓</button></div>`}</div></section>
<aside class="stack"><div class="block stack pad"><div class="row"><h3>${t("人物关系|Relationships")}</h3><small>${t("信任值|Trust")}</small></div>
${[
  ["叶岚 · 船长|Ye · Captain", s.ye],
  ["纪川 · 档案员|Ji · Archivist", s.ji],
]
  .map(
    ([name, v]) =>
      `<div class="person"><div class="row"><span>${t(name)}</span><b class="mono">${v > 0 ? "+" : ""}${v}</b></div><div class="meter">${[-1, 0, 1, 2, 3].map((x) => `<i class="${x <= v ? "lit" : ""}"></i>`).join("")}</div></div>`,
  )
  .join(
    "",
  )}<div class="flex">${s.items.map((c) => '<span class="chip">' + t(clues[c]) + "</span>").join("") || "<small>" + t("尚未收集线索|No evidence yet") + "</small>"}</div></div>
<div class="block stack pad"><h3>${t("航迹 · 点击回溯|Rewind to a decision")}</h3>${s.log.map((r, i) => `<button class="entry" data-back="${i}"><span>${scenes[r.scene][0]}</span>${t(r.label)}</button>`).join("")}<div class="mono clock">◉　${a ? a[0] : "00:00"}　${t(a ? a[1] : end[0])}</div></div><div class="block stack pad"><div class="row"><h3>${t("已发现结局|Endings")}</h3><span class="mono">${found.size} / 4</span></div><div class="grid">${Object.entries(
      endings,
    )
      .map(
        ([id, [name]]) =>
          `<div class="${found.has(id) ? "lit" : ""}">${found.has(id) ? "✦ " + t(name) : "◇　···"}</div>`,
      )
      .join("")}</div></div></aside>`;
  $("lang").onclick = () => {
    en = !en;
    render();
  };
  $("undo").onclick = () => {
    path.pop();
    render();
  };
  $("restart").onclick = () => {
    if (
      !n ||
      end ||
      confirm(
        t("重新开始？保留已发现的结局。|Restart and keep unlocked endings?"),
      )
    ) {
      path = [];
      render();
    }
  };
  if (end) {
    $("again").onclick = () => $("restart").click();
    $("save").onclick = () =>
      download(
        "tide-archive.json",
        JSON.stringify({ path, ...s }, null, 2),
        "application/json",
      );
  }
}
$("app").onclick = (e) => {
  let b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.dataset.choice !== undefined) path.push(+b.dataset.choice);
  else if (b.dataset.back !== undefined) path.length = +b.dataset.back;
  else return;
  render();
  if (innerWidth < 780) $("app").scrollIntoView();
};
render();
