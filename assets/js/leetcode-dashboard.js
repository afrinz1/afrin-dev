"use strict";
/* LeetCode dashboard rendering module.
   Mounted by the portfolio router after the /leetcode/ view is drawn. It reads
   the API config + service, fetches the three endpoints independently with
   Promise.allSettled, and fills one slot per section so a single failing
   endpoint never blocks the others. */
(function () {
  var API = window.LeetCodeAPI;
  var controller = null;

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------- small helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dayKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function toNumber(value) {
    if (value === null || value === undefined || value === "") return null;
    var n = Number(value);
    return isFinite(n) ? n : null;
  }
  function dash(n) { return n === null ? "\u2014" : n; }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
    return m ? Number(m[3]) + " " + MONTHS[Number(m[2]) - 1] + " " + m[1] : String(iso || "");
  }
  function isAbort(err) { return !!err && (err.name === "AbortError" || err.code === 20); }

  /* ---------- state markup ---------- */
  function loadingHTML() {
    return '<div class="lc-skel" aria-hidden="true"><i></i><i></i><i></i></div>';
  }
  function errorHTML(section) {
    return '<p class="lc-msg">This could not load just now \u2014 the API may be starting up.</p>' +
      '<button type="button" class="lc-retry" data-retry="' + esc(section) + '">Try again</button>';
  }
  function emptyHTML(text) { return '<p class="lc-msg">' + esc(text) + '</p>'; }

  /* ---------- section: profile ---------- */
  function renderProfile(data, slot) {
    data = data || {};
    var solved = data.solved || {};
    var all = toNumber(solved.All);
    var stats = [
      { label: "Username", html: userHTML(data.username) },
      { label: "Problems solved", text: dash(all) }
    ];
    slot.innerHTML =
      '<ul class="lc-stats">' + stats.map(stat).join("") + "</ul>" +
      '<ul class="lc-diff">' +
        diffRow("Easy", toNumber(solved.Easy), all) +
        diffRow("Medium", toNumber(solved.Medium), all) +
        diffRow("Hard", toNumber(solved.Hard), all) +
      "</ul>";
  }
  function userHTML(username) {
    if (!username) return "\u2014";
    return '<a href="https://leetcode.com/u/' + encodeURIComponent(username) +
      '/" target="_blank" rel="noopener noreferrer">' + esc(username) + "</a>";
  }
  function stat(item) {
    var value = item.html !== undefined ? item.html : esc(item.text);
    return "<li><b>" + value + "</b><span>" + esc(item.label) + "</span></li>";
  }
  function diffRow(label, count, all) {
    var pct = (all && count !== null) ? Math.max(2, Math.round(count / all * 100)) : 0;
    return '<li><span class="lc-dl">' + label + "</span><b>" + dash(count) + '</b>' +
      '<span class="lc-track"><i style="width:' + pct + '%"></i></span></li>';
  }

  /* ---------- section: activity (stats + heatmap) ---------- */
  function renderActivity(data, slot) {
    data = data || {};
    var stats = [
      { label: "Total submissions", text: dash(toNumber(data.total_submissions)) },
      { label: "Active days", text: dash(toNumber(data.total_active_days)) },
      { label: "Current streak", text: dash(toNumber(data.streak)) }
    ];
    slot.innerHTML =
      '<ul class="lc-stats">' + stats.map(stat).join("") + "</ul>" +
      heatmap(data.submissions) +
      '<p class="lc-legend"><span>Less</span>' +
        '<i class="lc-cell l0"></i><i class="lc-cell l1"></i><i class="lc-cell l2"></i>' +
        '<i class="lc-cell l3"></i><i class="lc-cell l4"></i><span>More</span></p>' +
      '<div class="lc-tip" role="tooltip"></div>';
  }

  /* Builds the GitHub-style grid for the current calendar year: Jan 1 to
     Dec 31, padded out to whole Sun-Sat weeks so every column has 7 rows.
     Missing days are zero-filled, days outside the year are hidden, and leap
     years fall out of ordinary Date arithmetic, so no special casing is needed. */
  function heatmap(entries) {
    var counts = {};
    var max = 0;
    (entries || []).forEach(function (entry) {
      if (!entry || !entry.date) return;
      var c = toNumber(entry.count) || 0;
      counts[entry.date] = c;
      if (c > max) max = c;
    });
    var t1 = Math.max(1, Math.round(max * 0.25));
    var t2 = Math.max(2, Math.round(max * 0.5));
    var t3 = Math.max(3, Math.round(max * 0.75));
    function level(c) {
      if (c <= 0) return 0;
      if (c <= t1) return 1;
      if (c <= t2) return 2;
      if (c <= t3) return 3;
      return 4;
    }

    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var year = today.getFullYear();

    /* First Sunday on/before Jan 1, through the Saturday on/after Dec 31. */
    var start = new Date(year, 0, 1);
    start.setDate(start.getDate() - start.getDay());
    var end = new Date(year, 11, 31);
    end.setDate(end.getDate() + (6 - end.getDay()));
    var WEEKS = Math.round(((end - start) / 86400000 + 1) / 7);

    var months = [];
    var cells = [];
    var active = 0;
    for (var col = 0; col < WEEKS; col++) {
      var first = new Date(start.getTime());
      first.setDate(start.getDate() + col * 7);
      var month = first.getMonth();
      if (!months.length || months[months.length - 1].month !== month) months.push({ month: month, span: 1 });
      else months[months.length - 1].span++;

      for (var row = 0; row < 7; row++) {
        var day = new Date(start.getTime());
        day.setDate(start.getDate() + col * 7 + row);
        var hidden = day.getTime() > today.getTime() || day.getFullYear() !== year;
        var key = dayKey(day);
        var count = counts[key] || 0;
        if (count > 0) active++;
        cells.push('<i class="lc-cell l' + level(count) + (hidden ? " future" : "") +
          '" data-date="' + key + '" data-count="' + count + '"></i>');
      }
    }

    var monthHTML = months.map(function (m) {
      return m.span > 1
        ? '<span style="grid-column:span ' + m.span + '">' + MONTHS[m.month] + "</span>"
        : "<span></span>";
    }).join("");
    var weekdayHTML = ["", "Mon", "", "Wed", "", "Fri", ""].map(function (d) {
      return "<span>" + d + "</span>";
    }).join("");
    var summary = "Submission activity in " + year + ": " + active + " active days.";

    return '<div class="lc-heat" role="img" aria-label="' + esc(summary) + '">' +
      '<div class="lc-months">' + monthHTML + "</div>" +
      '<div class="lc-heat-rows"><div class="lc-wd">' + weekdayHTML + "</div>" +
      '<div class="lc-grid">' + cells.join("") + "</div></div>" +
    "</div>";
  }

  /* ---------- section: recent submissions ---------- */
  function renderSubmissions(data, slot) {
    data = data || {};
    var items = (Array.isArray(data.results) ? data.results : []).filter(function (s) {
      return s && (s.title || s.url);
    });
    if (!items.length) { slot.innerHTML = emptyHTML("No recent accepted submissions to show."); return; }
    slot.innerHTML = '<ul class="lc-subs">' + items.map(function (s) {
      var title = esc(s.title || "Untitled");
      var link = s.url
        ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + title + "</a>"
        : title;
      var when = s.date ? fmtDate(s.date) : (s.submitted_at ? fmtDate(s.submitted_at) : "");
      return "<li>" + link + '<span class="lc-date">' + esc(when) + "</span></li>";
    }).join("") + "</ul>";
  }

  /* ---------- orchestration ---------- */
  function slotMap(container) {
    var slots = {};
    container.querySelectorAll("[data-lc]").forEach(function (el) {
      slots[el.getAttribute("data-lc")] = el;
    });
    return slots;
  }
  function call(name, signal) {
    if (name === "profile") return API.getProfile({ signal: signal });
    if (name === "activity") return API.getActivity({ signal: signal });
    return API.getSubmissions({ signal: signal });
  }
  function renderSection(name, data, slot) {
    if (name === "profile") renderProfile(data, slot);
    else if (name === "activity") renderActivity(data, slot);
    else renderSubmissions(data, slot);
  }
  function apply(name, settled, slot) {
    if (!slot) return;
    if (settled.status === "fulfilled") renderSection(name, settled.value, slot);
    else if (!isAbort(settled.reason)) slot.innerHTML = errorHTML(name);
  }

  function mount(container) {
    destroy();
    if (!container) return;
    var slots = slotMap(container);
    var names = Object.keys(slots);
    if (!names.length) return;

    if (!API) {
      names.forEach(function (name) { slots[name].innerHTML = errorHTML(name); });
      return;
    }

    controller = new AbortController();
    var signal = controller.signal;
    Promise.allSettled(names.map(function (name) { return call(name, signal); })).then(function (results) {
      if (!controller) return; /* destroyed while in flight */
      names.forEach(function (name, i) { apply(name, results[i], slots[name]); });
    });
  }

  function retry(name, button) {
    var slot = button.closest(".lc-slot");
    if (!slot || !API) return;
    if (!controller) controller = new AbortController();
    slot.innerHTML = loadingHTML();
    call(name, controller.signal).then(function (data) {
      renderSection(name, data, slot);
    }).catch(function (err) {
      if (!isAbort(err)) slot.innerHTML = errorHTML(name);
    });
  }

  function destroy() {
    if (controller) { controller.abort(); controller = null; }
    document.querySelectorAll(".lc-tip.on").forEach(function (tip) {
      tip.classList.remove("on");
    });
  }

  /* ---------- one-time delegated listeners ---------- */
  document.addEventListener("click", function (e) {
    var button = e.target.closest("[data-retry]");
    if (button) retry(button.getAttribute("data-retry"), button);
  });
  document.addEventListener("mouseover", function (e) {
    var cell = e.target.closest && e.target.closest(".lc-cell[data-date]");
    if (cell) showTip(cell);
  });
  document.addEventListener("mouseout", function (e) {
    var cell = e.target.closest && e.target.closest(".lc-cell[data-date]");
    if (cell) hideTip(cell);
  });

  function showTip(cell) {
    var slot = cell.closest(".lc-slot");
    var tip = slot && slot.querySelector(".lc-tip");
    if (!tip) return;
    var count = toNumber(cell.getAttribute("data-count")) || 0;
    var date = fmtDate(cell.getAttribute("data-date"));
    tip.textContent = count > 0
      ? count + (count === 1 ? " submission on " : " submissions on ") + date
      : "No submissions on " + date;
    var box = cell.getBoundingClientRect();
    var host = slot.getBoundingClientRect();
    tip.style.left = (box.left - host.left + box.width / 2) + "px";
    tip.style.top = (box.top - host.top - 6) + "px";
    tip.classList.add("on");
  }
  function hideTip(cell) {
    var slot = cell.closest(".lc-slot");
    var tip = slot && slot.querySelector(".lc-tip");
    if (tip) tip.classList.remove("on");
  }

  window.LeetCodeDashboard = { mount: mount, destroy: destroy };
})();
