/* Renders FDC_DATA into the page and handles route tab switching.
 * Later: swap loadData() to fetch a published Google Sheet and map
 * rows (route, section, name, description, map, photo) into this shape.
 */

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function photoSrc(photo) {
    if (!photo) return "";
    if (/^https?:\/\//i.test(photo) || photo.startsWith("data:")) return photo;
    return "img/" + encodeURIComponent(photo);
  }

  function nl2br(str) {
    return esc(str).replace(/\n/g, "<br>");
  }

  function renderPhoto(item, height) {
    const label = item.photoLabel || "照片";
    if (item.photo) {
      return (
        '<div class="photo">' +
        '<img src="' + esc(photoSrc(item.photo)) + '" alt="' + esc(item.name || "") + '">' +
        "</div>"
      );
    }
    return (
      '<div class="photo photo-ph" role="img" aria-label="' + esc(label) + '">' +
      "<span>" + esc(label) + "</span>" +
      "</div>"
    );
  }

  function catOf(secTitle, item) {
    var t = String(secTitle || "");
    if (/住宿/.test(t)) return "住宿";
    if (t === "雪場") return "雪場";
    if (/亮點/.test(t)) return "亮點";
    var l = String((item && item.photoLabel) || "");
    if (/飯店照片/.test(l)) return "住宿";
    if (/雪場/.test(l)) return "雪場";
    return "亮點";
  }

  function pickBtn(key, extra) {
    var on = isPicked(key);
    return (
      '<button type="button" class="pick' + (extra ? " " + extra : "") + (on ? " on" : "") +
      '" data-key="' + esc(key) + '" aria-pressed="' + (on ? "true" : "false") + '">' +
      '<span class="pick-heart" aria-hidden="true">' + (on ? "♥" : "♡") + "</span>" +
      '<span class="pick-text">' + (extra === "pick-route" ? (on ? "已選這條路線" : "這條路線有興趣") : (on ? "已選" : "有興趣")) + "</span></button>"
    );
  }

  function renderCard(item, routeId, secTitle) {
    const hasMap = item.map !== null && item.map !== undefined && item.map !== "";
    const href = hasMap ? item.map : "#";
    const cat = catOf(secTitle, item);
    const key = routeId + "|" + cat + "|" + item.name;
    let html =
      '<article class="card">' +
      renderPhoto(item) +
      '<div class="card-body">' +
      '<div class="card-name">' + esc(item.name) + "</div>" +
      '<p class="card-desc">' + nl2br(item.description || "") + "</p>" +
      '<div class="card-actions">';
    if (hasMap) {
      html +=
        '<a class="card-map" href="' +
        esc(href) +
        '" target="_blank" rel="noopener noreferrer">&gt; Google 地圖</a>';
    } else {
      html += "<span></span>";
    }
    html += pickBtn(key) + "</div></div></article>";
    return html;
  }

  /* ---------- selection (有興趣) ---------- */
  var STORE_KEY = "fdc-picks-v1";
  var picks = {};
  var PICK_INDEX = {}; // key -> {route, cat, name}
  var ROUTE_NAMES = {};
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
    if (Array.isArray(saved)) saved.forEach(function (k) { picks[k] = true; });
  } catch (e) {}
  function savePicks() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(Object.keys(picks))); } catch (e) {}
  }
  function isPicked(key) { return !!picks[key]; }
  function validPicks() {
    return Object.keys(picks).filter(function (k) { return PICK_INDEX[k]; });
  }
  var CATS = ["住宿", "雪場", "亮點"];
  function buildMessage() {
    var keys = validPicks();
    if (!keys.length) return "您好，我想了解冬季親子雪旅提案。";
    var lines = ["您好，我們看了冬季親子雪旅提案，有興趣的選擇如下：", ""];
    Object.keys(ROUTE_NAMES).forEach(function (rid) {
      var mine = keys.filter(function (k) { return PICK_INDEX[k].route === rid; });
      var routePicked = mine.some(function (k) { return PICK_INDEX[k].cat === "路線"; });
      var items = mine.filter(function (k) { return PICK_INDEX[k].cat !== "路線"; });
      if (!routePicked && !items.length) return;
      lines.push("【" + ROUTE_NAMES[rid] + "】" + (routePicked ? " 有興趣" : ""));
      CATS.forEach(function (cat) {
        var names = items.filter(function (k) { return PICK_INDEX[k].cat === cat; }).map(function (k) { return PICK_INDEX[k].name; });
        if (names.length) lines.push(cat + "：" + names.join("、"));
      });
      lines.push("");
    });
    lines.push("想請你們依這些選擇幫我們安排日程，謝謝。");
    return lines.join("\n");
  }
  function lineUrl(text) {
    var cfg = window.FDC_LINE || {};
    var id = String(cfg.id || "").trim();
    if (id) return "https://line.me/R/oaMessage/" + encodeURIComponent(id) + "/?" + encodeURIComponent(text);
    return "https://line.me/R/share?text=" + encodeURIComponent(text);
  }
  function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return false; });
      }
    } catch (e) {}
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return Promise.resolve(ok);
    } catch (e) { return Promise.resolve(false); }
  }
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 4200);
  }
  function sendToLine(e) {
    var text = buildMessage();
    var hasId = !!String((window.FDC_LINE || {}).id || "").trim();
    var url = lineUrl(text);
    if (e) e.preventDefault();
    copyText(text).then(function (ok) {
      if (ok) toast(hasId ? "已複製您的選擇；若 LINE 沒有自動帶入文字，貼上送出即可。" : "已複製您的選擇，請在 LINE 貼上送出。");
      window.location.href = url;
    });
  }
  function refreshPicks() {
    var keys = validPicks();
    document.querySelectorAll(".pick").forEach(function (b) {
      var on = isPicked(b.dataset.key);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.querySelector(".pick-heart").textContent = on ? "♥" : "♡";
      var t = b.querySelector(".pick-text");
      t.textContent = on ? (b.classList.contains("pick-route") ? "已選這條路線" : "已選") : (b.classList.contains("pick-route") ? "這條路線有興趣" : "有興趣");
    });
    document.querySelectorAll(".tab").forEach(function (tb) {
      var has = keys.some(function (k) { return PICK_INDEX[k].route === tb.dataset.route; });
      tb.classList.toggle("has-pick", has);
    });
    var bar = $("#pickbar");
    if (bar) {
      bar.classList.toggle("show", keys.length > 0);
      $("#pickcount").textContent = keys.length;
      document.body.classList.toggle("has-bar", keys.length > 0);
    }
    var fl = $("#footer-line");
    if (fl) {
      fl.textContent = keys.length ? "把我的選擇傳給 FineDayClub" : (fl.dataset.label || "加入 LINE 與我們聯繫");
      fl.href = lineUrl(buildMessage());
    }
    var bl = $("#bar-line");
    if (bl) bl.href = lineUrl(buildMessage());
  }
  function bindPicks() {
    document.addEventListener("click", function (e) {
      var b = e.target.closest(".pick");
      if (!b) return;
      var k = b.dataset.key;
      if (picks[k]) delete picks[k]; else picks[k] = true;
      savePicks();
      refreshPicks();
    });
    ["bar-line", "footer-line"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("click", sendToLine);
    });
  }

  function renderNotes(notes) {
    if (!notes) return "";
    return (
      '<aside class="notes">' +
      '<div class="notes-title">' + esc(notes.title || "需要留意") + "</div>" +
      '<p class="notes-body">' + nl2br(notes.body || "") + "</p>" +
      "</aside>"
    );
  }

  function renderSection(sec, routeId) {
    if (sec.type === "text") {
      return (
        '<section class="sec">' +
        "<h3>" + esc(sec.title) + "</h3>" +
        '<p class="sec-text">' + nl2br(sec.body || "") + "</p>" +
        "</section>"
      );
    }
    if (sec.type === "cards") {
      return (
        '<section class="sec">' +
        "<h3>" + esc(sec.title) + "</h3>" +
        (sec.items || []).map(function (it) { return renderCard(it, routeId, sec.title); }).join("") +
        "</section>"
      );
    }
    if (sec.type === "choice") {
      const options = (sec.options || [])
        .map(function (opt) {
          return (
            '<div class="choice-option">' +
            '<div class="choice-label">' + esc(opt.label) + "</div>" +
            (opt.items || []).map(function (it) { return renderCard(it, routeId, sec.title + "|" + opt.label); }).join("") +
            renderNotes(opt.notes) +
            "</div>"
          );
        })
        .join("");
      return (
        '<section class="sec">' +
        "<h3>" + esc(sec.title) + "</h3>" +
        options +
        "</section>"
      );
    }
    if (sec.type === "notes") {
      return renderNotes(sec);
    }
    return "";
  }

  function renderNeeds(needs) {
    return needs
      .map(function (n) {
        return (
          '<div class="need-card">' +
          '<div class="label">' + esc(n.label) + "</div>" +
          '<div class="value">' + esc(n.value) + "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function formatCompareValue(v) {
    var s = String(v || "").replace(/\u200b/g, "").trim();
    if (!s) return "";
    var chunks = [];
    var cur = "";
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      cur += ch;
      if (ch === "，" || ch === "、" || ch === "＋") {
        chunks.push(cur);
        cur = "";
      }
    }
    if (cur) chunks.push(cur);
    var extra = [
      ["新幹線到長野", "再包車"],
      ["白色戀人", "公園"],
      ["二世谷", "在隔壁"],
      ["Tomamu ", "或二世谷"]
    ];
    var lines = [];
    chunks.forEach(function (chunk) {
      var t = chunk.trim();
      if (!t) return;
      var split = false;
      extra.forEach(function (pair) {
        if (split) return;
        var needle = pair[0] + pair[1];
        var k = t.indexOf(needle);
        if (k === -1) return;
        if (k > 0) lines.push(t.slice(0, k));
        lines.push(pair[0]);
        lines.push(pair[1]);
        if (k + needle.length < t.length) lines.push(t.slice(k + needle.length));
        split = true;
      });
      if (!split) lines.push(t);
    });
    return lines.map(esc).join("<br>");
  }

  function renderCompare(compare) {
    const cols = compare.columns || [];
    let html = '<table class="compare-table">';
    html += '<colgroup><col class="col-label">';
    cols.forEach(function () {
      html += '<col class="col-route">';
    });
    html += "</colgroup><thead><tr>";
    html += '<th scope="col"></th>';
    cols.forEach(function (c) {
      html += '<th scope="col">' + esc(c) + "</th>";
    });
    html += "</tr></thead><tbody>";
    (compare.rows || []).forEach(function (row) {
      html += '<tr><th class="row-label" scope="row">' + esc(row.label) + "</th>";
      (row.values || ["", "", ""]).forEach(function (v) {
        if (v) {
          html += "<td>" + formatCompareValue(v) + "</td>";
        } else {
          html += '<td><span class="ph-bar" aria-hidden="true"></span></td>';
        }
      });
      html += "</tr>";
    });
    html += "</tbody></table>";
    return html;
  }

  function renderRoute(route, index) {
    return (
      '<article class="route-panel' +
      (index === 0 ? " active" : "") +
      '" id="panel-' +
      esc(route.id) +
      '" role="tabpanel" data-route="' +
      esc(route.id) +
      '" aria-labelledby="tab-' +
      esc(route.id) +
      '"' +
      (index === 0 ? "" : " hidden") +
      ">" +
      '<p class="kicker">' +
      esc(route.code) +
      "</p>" +
      "<h2>" +
      esc(route.name) +
      "</h2>" +
      pickBtn(route.id + "|路線|" + route.name, "pick-route") +
      (route.intro ? '<p class="route-intro">' + nl2br(route.intro) + "</p>" : "") +
      (route.sections || []).map(function (sec) { return renderSection(sec, route.id); }).join("") +
      "</article>"
    );
  }

  function indexPicks(routes) {
    PICK_INDEX = {};
    ROUTE_NAMES = {};
    routes.forEach(function (r) {
      ROUTE_NAMES[r.id] = r.name;
      PICK_INDEX[r.id + "|路線|" + r.name] = { route: r.id, cat: "路線", name: r.name };
      (r.sections || []).forEach(function (sec) {
        var groups = [];
        if (sec.type === "cards") groups.push({ title: sec.title, items: sec.items || [] });
        if (sec.type === "choice") (sec.options || []).forEach(function (o) {
          groups.push({ title: sec.title + "|" + o.label, items: o.items || [] });
        });
        groups.forEach(function (g) {
          g.items.forEach(function (it) {
            var cat = catOf(g.title, it);
            PICK_INDEX[r.id + "|" + cat + "|" + it.name] = { route: r.id, cat: cat, name: it.name };
          });
        });
      });
    });
  }

  function render(data) {
    const routes = data.routes || [];
    indexPicks(routes);
    const tabs = routes
      .map(function (r, i) {
        const selected = i === 0;
        return (
          '<button class="tab" type="button" role="tab" id="tab-' +
          esc(r.id) +
          '" data-route="' +
          esc(r.id) +
          '" aria-controls="panel-' +
          esc(r.id) +
          '" aria-selected="' +
          selected +
          '"' +
          (selected ? "" : ' tabindex="-1"') +
          ">" +
          esc(r.tab) +
          "</button>"
        );
      })
      .join("");

    const hero = data.hero;
    const next = data.next;

    $("#app").innerHTML =
      '<div class="page">' +
      '<header class="hero">' +
      renderPhoto({ photo: hero.photo || "", photoLabel: hero.photoLabel, name: hero.title }) +
      '<div class="hero-overlay">' +
      '<div class="hero-kicker">' + esc(hero.kicker) + "</div>" +
      '<div class="hero-title">' + esc(hero.title) + "</div>" +
      '<div class="hero-sub">' + esc(hero.subtitle) + "</div>" +
      "</div></header>" +
      "<main>" +
      (hero.intro ? '<p class="intro">' + nl2br(hero.intro) + "</p>" : "") +
      '<section class="section">' +
      '<p class="kicker">YOUR TRIP</p>' +
      " <h2>您的需求</h2>" +
      '<div class="need-list">' +
      renderNeeds(data.needs) +
      "</div></section>" +
      '<section class="section">' +
      '<p class="kicker">OUR SERVICE</p>' +
      "<h2>" +
      esc(data.service.title) +
      "</h2>" +
      '<ul class="service-list">' +
      data.service.items
        .map(function (t) {
          return "<li>" + esc(t) + "</li>";
        })
        .join("") +
      "</ul></section>" +
      '<section class="section">' +
      '<p class="kicker">COMPARE</p>' +
      " <h2>三條路線比較</h2>" +
      '<div class="compare-wrap">' +
      renderCompare(data.compare) +
      "</div></section>" +
      '<div class="tabs-block">' +
      '<p class="tabs-hint">↓ 點選路線切換</p>' +
      '<div class="tabs" role="tablist" aria-label="路線">' +
      tabs +
      "</div></div>" +
      '<div id="route-panels">' +
      routes.map(renderRoute).join("") +
      "</div>" +
      "</main>" +
      '<footer class="next">' +
      '<div class="next-kicker">' +
      esc(next.kicker) +
      "</div>" +
      '<div class="next-title">' +
      next.title.map(esc).join("<br>") +
      "</div>" +
      (next.body ? '<p class="next-body">' + esc(next.body) + "</p>" : "") +
      '<a class="line-btn" id="footer-line" data-label="' + esc(next.lineLabel) + '" href="#">' +
      esc(next.lineLabel) +
      "</a>" +
      "</footer></div>" +
      '<div class="pickbar" id="pickbar" role="region" aria-label="我的選擇">' +
      '<div class="pickbar-count">已勾選 <b id="pickcount">0</b> 項</div>' +
      '<a class="pickbar-btn" id="bar-line" href="#">把我的選擇傳給 FineDayClub</a>' +
      "</div>" +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
  }

  function selectRoute(id, opts) {
    const options = opts || {};
    const tabs = document.querySelectorAll('.tab[role="tab"]');
    const panels = document.querySelectorAll(".route-panel");
    let found = false;
    tabs.forEach(function (tab) {
      const on = tab.dataset.route === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (on) found = true;
    });
    if (!found) return;
    panels.forEach(function (panel) {
      const on = panel.dataset.route === id;
      panel.classList.toggle("active", on);
      if (on) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    });
    if (history.replaceState) {
      history.replaceState(null, "", "#" + id);
    } else {
      location.hash = id;
    }
    if (options.scrollToTabs) {
      const block = $(".tabs-block");
      if (block) block.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function bindTabs() {
    const tablist = $('[role="tablist"]');
    if (!tablist) return;
    tablist.addEventListener("click", function (e) {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      selectRoute(btn.dataset.route, { scrollToTabs: true });
    });
    tablist.addEventListener("keydown", function (e) {
      const tabs = Array.from(document.querySelectorAll('.tab[role="tab"]'));
      const i = tabs.findIndex(function (t) {
        return t.getAttribute("aria-selected") === "true";
      });
      let next = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next < 0) return;
      e.preventDefault();
      tabs[next].focus();
      selectRoute(tabs[next].dataset.route, { scrollToTabs: true });
    });
  }

  function initialRoute(data) {
    const hash = (location.hash || "").replace(/^#/, "");
    const ids = (data.routes || []).map(function (r) {
      return r.id;
    });
    if (hash && ids.indexOf(hash) !== -1) return hash;
    return ids[0];
  }

  function parseCsv(text) {
    var rows = [];
    var row = [];
    var cell = "";
    var i = 0;
    var inQuotes = false;
    while (i < text.length) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') {
            cell += '"';
            i += 2;
            continue;
          }
          inQuotes = false;
          i++;
          continue;
        }
        cell += ch;
        i++;
        continue;
      }
      if (ch === '"') {
        inQuotes = true;
        i++;
        continue;
      }
      if (ch === ",") {
        row.push(cell);
        cell = "";
        i++;
        continue;
      }
      if (ch === "\r") {
        i++;
        continue;
      }
      if (ch === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
        i++;
        continue;
      }
      cell += ch;
      i++;
    }
    if (cell !== "" || row.length) {
      row.push(cell);
      rows.push(row);
    }
    return rows;
  }

  function rowsToObjects(rows) {
    if (!rows || !rows.length) return [];
    var headers = rows[0].map(function (h) {
      return String(h || "").trim();
    });
    var out = [];
    for (var r = 1; r < rows.length; r++) {
      var line = rows[r];
      if (!line || line.every(function (c) { return !String(c || "").trim(); })) continue;
      var obj = {};
      headers.forEach(function (h, i) {
        obj[h] = line[i] == null ? "" : String(line[i]);
      });
      out.push(obj);
    }
    return out;
  }

  function col(obj, names) {
    for (var i = 0; i < names.length; i++) {
      if (Object.prototype.hasOwnProperty.call(obj, names[i]) && obj[names[i]] != null && obj[names[i]] !== "") {
        return obj[names[i]];
      }
    }
    for (var i = 0; i < names.length; i++) {
      if (Object.prototype.hasOwnProperty.call(obj, names[i])) return obj[names[i]] || "";
    }
    var keys = Object.keys(obj);
    for (var k = 0; k < keys.length; k++) {
      for (var i = 0; i < names.length; i++) {
        if (keys[k].trim() === names[i]) return obj[keys[k]] == null ? "" : String(obj[keys[k]]);
      }
    }
    return "";
  }

  function cleanText(s) {
    return String(s || "").replace(/\u200b/g, "").trim();
  }

  function sheetCsvUrl(tab) {
    var id = window.FDC_SHEET && window.FDC_SHEET.id;
    return (
      "https://docs.google.com/spreadsheets/d/" +
      encodeURIComponent(id) +
      "/gviz/tq?tqx=out:csv&sheet=" +
      encodeURIComponent(tab)
    );
  }

  function fetchCsvTab(tab) {
    return fetch(sheetCsvUrl(tab), { cache: "no-store", mode: "cors" }).then(function (res) {
      if (!res.ok) throw new Error("sheet HTTP " + res.status + " (" + tab + ")");
      return res.text();
    }).then(function (text) {
      if (/<html|sign in|accounts\.google/i.test(text.slice(0, 400))) {
        throw new Error("sheet not publicly readable (" + tab + ")");
      }
      return rowsToObjects(parseCsv(text));
    });
  }

  var ROUTE_IDS = { "白馬": "hakuba", "琵琶湖": "biwako", "北海道": "hokkaido" };
  var ROUTE_ORDER = ["白馬", "琵琶湖", "北海道"];

  function inferType(section, name, explicit) {
    var t = cleanText(explicit).toLowerCase();
    if (t) return t;
    var sec = cleanText(section);
    var nm = cleanText(name);
    if (sec === "雪場二選一" && !nm) return "choice";
    if (!nm && (sec === "進出")) return "text";
    if (!nm && /需要留意/.test(sec)) return "notes";
    if (!nm && /^[AB]｜/.test(sec)) return "notes";
    return "card";
  }

  function mapSheetToSite(tabs) {
    var meta = tabs.meta || [];
    var compareRows = tabs.compare || [];
    var routeRows = tabs.routes || [];
    var placeRows = tabs.places || [];
    var data = JSON.parse(JSON.stringify(window.FDC_DATA || {}));

    meta.forEach(function (row) {
      var block = cleanText(col(row, ["區塊", "block"]));
      var field = cleanText(col(row, ["欄位", "field"]));
      var value = col(row, ["內容", "value"]);
      if (!block && !field) return;
      if (block === "主視覺") {
        data.hero = data.hero || {};
        if (field === "眉題") data.hero.kicker = value;
        if (field === "標題") data.hero.title = value;
        if (field === "副標") data.hero.subtitle = value;
        if (field === "說明") data.hero.intro = value;
        if (field === "照片") data.hero.photo = cleanText(value);
        if (field === "照片標籤") data.hero.photoLabel = value;
      } else if (block === "您的需求") {
        data.needs = data.needs || [];
        var found = false;
        data.needs.forEach(function (n) {
          if (n.label === field) {
            n.value = value;
            found = true;
          }
        });
        if (!found && field) data.needs.push({ label: field, value: value });
      } else if (block === "服務") {
        data.service = data.service || { title: "", items: [] };
        if (field === "標題") data.service.title = value;
        else if (/^項目/.test(field)) {
          var idx = parseInt(field.replace(/\D/g, ""), 10) - 1;
          if (!data.service.items) data.service.items = [];
          if (idx >= 0) data.service.items[idx] = value;
        }
      } else if (block === "頁尾") {
        data.next = data.next || {};
        if (field === "眉題") data.next.kicker = value;
        if (field === "標題1") {
          data.next.title = data.next.title || ["", ""];
          data.next.title[0] = value;
        }
        if (field === "標題2") {
          data.next.title = data.next.title || ["", ""];
          data.next.title[1] = value;
        }
        if (field === "說明") data.next.body = value;
        if (field === "LINE按鈕") data.next.lineLabel = value;
        if (field === "LINE連結") data.next.lineHref = cleanText(value) || "#";
      }
    });
    if (compareRows.length) {
      var cols = ["白馬", "琵琶湖", "北海道"];
      data.compare = {
        columns: cols,
        rows: compareRows.map(function (row) {
          return {
            label: cleanText(col(row, ["項目", "label"])),
            values: cols.map(function (c) {
              return cleanText(col(row, [c]));
            })
          };
        }).filter(function (r) { return r.label; })
      };
    }

    var routeMeta = {};
    routeRows.forEach(function (row) {
      var key = cleanText(col(row, ["路線", "route"]));
      if (!key) return;
      routeMeta[key] = {
        tab: key,
        id: ROUTE_IDS[key] || key,
        code: cleanText(col(row, ["代碼", "code"])) || "",
        name: cleanText(col(row, ["標題", "name"])) || key + "路線",
        intro: col(row, ["介紹", "intro"]) || ""
      };
    });

    var grouped = {};
    ROUTE_ORDER.forEach(function (k) { grouped[k] = []; });
    placeRows.forEach(function (row) {
      var route = cleanText(col(row, ["路線", "route"]));
      if (!grouped[route]) grouped[route] = [];
      grouped[route].push(row);
    });

    function rowsToSections(rows) {
      var sections = [];
      var current = null;
      var currentChoice = null;
      var currentOption = null;

      function flush() {
        current = null;
        currentChoice = null;
        currentOption = null;
      }

      rows.forEach(function (row) {
        var section = cleanText(col(row, ["區塊", "section"]));
        var name = col(row, ["名稱", "name"]);
        var desc = col(row, ["說明", "description"]);
        var map = cleanText(col(row, ["地圖", "map"]));
        var photo = cleanText(col(row, ["照片", "photo"]));
        var typ = inferType(section, name, col(row, ["類型", "type"]));
        var photoLabel = cleanText(col(row, ["照片標籤", "photoLabel"])) || "照片";

        if (typ === "choice") {
          currentChoice = { type: "choice", title: section || "雪場二選一", options: [] };
          sections.push(currentChoice);
          current = currentChoice;
          currentOption = null;
          return;
        }

        if (typ === "text") {
          sections.push({ type: "text", title: section, body: desc });
          current = sections[sections.length - 1];
          currentChoice = null;
          currentOption = null;
          return;
        }

        if (typ === "notes") {
          var notes = { type: "notes", title: section || "需要留意", body: desc };
          if (currentOption && section === currentOption.label) {
            currentOption.notes = { title: "需要留意", body: notes.body };
          } else {
            sections.push(notes);
            currentChoice = null;
            currentOption = null;
          }
          return;
        }

        // card
        var item = {
          name: cleanText(name),
          description: desc,
          map: map === "" ? null : map,
          photo: photo,
          photoLabel: photoLabel
        };

        // Under a choice group, section is the option label (A｜…)
        if (currentChoice && /^[AB]｜/.test(section)) {
          if (!currentOption || currentOption.label !== section) {
            currentOption = { label: section, items: [] };
            currentChoice.options.push(currentOption);
          }
          currentOption.items.push(item);
          return;
        }

        if (!current || current.type !== "cards" || current.title !== section) {
          current = { type: "cards", title: section, items: [] };
          sections.push(current);
          currentChoice = null;
          currentOption = null;
        }
        current.items.push(item);
      });
      return sections;
    }

    var routes = [];
    ROUTE_ORDER.forEach(function (key, i) {
      var metaR = routeMeta[key] || {
        id: ROUTE_IDS[key],
        tab: key,
        code: "ROUTE 0" + (i + 1),
        name: key + "路線",
        intro: ""
      };
      var fallback = (data.routes || []).filter(function (r) { return r.id === metaR.id; })[0];
      routes.push({
        id: metaR.id,
        tab: metaR.tab,
        code: metaR.code || (fallback && fallback.code) || "",
        name: metaR.name || (fallback && fallback.name) || key,
        intro: metaR.intro != null && metaR.intro !== "" ? metaR.intro : (fallback && fallback.intro) || "",
        sections: grouped[key] && grouped[key].length ? rowsToSections(grouped[key]) : (fallback && fallback.sections) || []
      });
    });
    if (routes.length) data.routes = routes;
    return data;
  }

  function loadFromSheet() {
    var cfg = window.FDC_SHEET;
    if (!cfg || !cfg.id || !cfg.tabs) return Promise.reject(new Error("no sheet config"));
    return Promise.all([
      fetchCsvTab(cfg.tabs.meta),
      fetchCsvTab(cfg.tabs.compare),
      fetchCsvTab(cfg.tabs.routes),
      fetchCsvTab(cfg.tabs.places)
    ]).then(function (parts) {
      var data = mapSheetToSite({
        meta: parts[0],
        compare: parts[1],
        routes: parts[2],
        places: parts[3]
      });
      if (!data.routes || !data.routes.length) throw new Error("sheet parsed empty");
      return data;
    });
  }

  function loadData() {
    return loadFromSheet()
      .then(function (data) {
        console.info("[FDC] content loaded from Google Sheet");
        window.FDC_SOURCE = "sheet";
        return data;
      })
      .catch(function (err) {
        console.warn("[FDC] sheet fetch failed, using local data.js", err);
        window.FDC_SOURCE = "local";
        return window.FDC_DATA;
      });
  }

  loadData().then(function (data) {
    render(data);
    bindTabs();
    bindPicks();
    refreshPicks();
    const start = initialRoute(data);
    if (start !== data.routes[0].id) selectRoute(start);
    window.addEventListener("hashchange", function () {
      const id = initialRoute(data);
      selectRoute(id);
    });
  });
})();
