(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function link(url, html, cls) {
    return '<a class="' + (cls || "") + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + html + "</a>";
  }
  var ARROW = '<span class="arrow" aria-hidden="true">↗</span>';
  // small clickable buttons for an entry's extra links (entries with an empty url are skipped)
  function pills(i) {
    var ls = (i.links || []).filter(function (l) { return l && l.url; });
    if (!ls.length) return "";
    return '<p class="pills">' + ls.map(function (l) { return link(l.url, esc(l.label || "Link") + ARROW, "pill"); }).join("") + "</p>";
  }

  /* =================== Hero =================== */
  var initials = S.name.split(/\s+/).map(function (w) { return w[0]; }).join("");
  var contact = [];
  if (S.contact) contact.push('<button type="button" class="cta" data-open-contact>Get in touch</button>');
  (S.links || []).forEach(function (l) { contact.push(link(l.url, esc(l.label) + ARROW)); });
  if (S.resumeUrl) contact.push(link(S.resumeUrl, "Résumé" + ARROW));
  $("hero").innerHTML =
    '<canvas class="field" id="field" aria-hidden="true"></canvas>' +
    '<div class="hero-in">' +
    '<div class="mark" aria-hidden="true">' + esc(initials) + "</div>" +
    "<h1>" + esc(S.name) + "</h1>" +
    '<p class="role">' + esc(S.title) + "</p>" +
    (S.now ? '<p class="now"><span class="pulse" aria-hidden="true"></span>Now: ' + esc(S.now) + "</p>" : "") +
    (S.location ? '<p class="loc">' + esc(S.location) + "</p>" : "") +
    '<p class="contact">' + contact.join("") + "</p>" +
    "</div>" +
    '<p class="field-note" aria-hidden="true">Move your cursor: the field retrieves its nearest neighbours.</p>';

  /* Embedding field: drifting points; the cursor acts as a query and links to its k nearest points. */
  (function field() {
    var cv = $("field"), hero = $("hero");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), pts = [], W = 0, H = 0, dpr = 1;
    var q = { x: 0, y: 0, on: false, t: 0 }, K = 6, raf = 0, visible = true;
    // resolve theme colours through a probe element (canvas can't read light-dark() strings)
    var probe = document.createElement("i"); probe.style.display = "none"; hero.appendChild(probe);
    function css(v) { probe.style.color = "var(" + v + ")"; return getComputedStyle(probe).color; }
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(140, Math.max(50, (W * H) / 9000)));
      pts = [];
      // loose clusters, like topics in an embedding space — kept clear of the text
      var wide = W > 760;
      var C = wide ? [[.72, .26], [.87, .6], [.74, .78], [.93, .2], [.82, .44]]
                   : [[.2, .12], [.55, .1], [.85, .16], [.7, .3], [.35, .28]];
      for (var i = 0; i < n; i++) {
        var c = C[i % C.length], sx = wide ? .08 : .16, sy = wide ? .14 : .07;
        var hx = (c[0] + (Math.random() - .5) * sx * 2) * W, hy = (c[1] + (Math.random() - .5) * sy * 2) * H;
        pts.push({ x: hx, y: hy, hx: hx, hy: hy, vx: (Math.random() - .5) * .2, vy: (Math.random() - .5) * .2, r: 1.2 + Math.random() * 1.6, h: 0 });
      }
      wideMode = wide;
    }
    var wideMode = true;
    function frame(time) {
      raf = 0;
      if (!visible) return;
      var ink = css("--field-dot") || "rgba(0,0,0,.35)", hi = css("--field-hi") || "#0b0b0b";
      ctx.clearRect(0, 0, W, H);
      // idle probe drifts on a slow Lissajous path when there's no pointer
      if (!q.on) {
        q.t = time * 0.00012;
        if (wideMode) { q.x = W * (0.8 + 0.12 * Math.sin(q.t * 2.1)); q.y = H * (0.47 + 0.3 * Math.sin(q.t * 3.3 + 1)); }
        else { q.x = W * (0.5 + 0.38 * Math.sin(q.t * 2.1)); q.y = H * (0.2 + 0.1 * Math.sin(q.t * 3.3 + 1)); }
      }
      var d = pts.map(function (p, i) {
        if (!reduce) {
          p.vx += (p.hx - p.x) * 0.0004 + (Math.random() - .5) * 0.01;
          p.vy += (p.hy - p.y) * 0.0004 + (Math.random() - .5) * 0.01;
          p.vx *= 0.99; p.vy *= 0.99;
          p.x += p.vx; p.y += p.vy;
        }
        var dx = p.x - q.x, dy = p.y - q.y;
        return { i: i, d: dx * dx + dy * dy };
      }).sort(function (a, b) { return a.d - b.d; }).slice(0, K);
      var near = {};
      d.forEach(function (o) { near[o.i] = 1; });
      // links from query to its neighbours
      ctx.lineWidth = 1;
      d.forEach(function (o, rank) {
        var p = pts[o.i];
        ctx.globalAlpha = 0.55 - rank * 0.06;
        ctx.strokeStyle = hi;
        ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      });
      ctx.globalAlpha = 1;
      pts.forEach(function (p, i) {
        p.h += ((near[i] ? 1 : 0) - p.h) * 0.12;
        ctx.fillStyle = p.h > 0.05 ? hi : ink;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + p.h * 2.2, 0, 6.283); ctx.fill();
      });
      // the query point
      ctx.strokeStyle = hi; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(q.x, q.y, 7, 0, 6.283); ctx.stroke();
      ctx.fillStyle = hi; ctx.beginPath(); ctx.arc(q.x, q.y, 2.5, 0, 6.283); ctx.fill();
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = cv.getBoundingClientRect();
      q.x = e.clientX - r.left; q.y = e.clientY - r.top; q.on = true; kick();
    });
    hero.addEventListener("pointerleave", function () { q.on = false; kick(); });
    var ro = new ResizeObserver(function () { size(); kick(); });
    ro.observe(cv);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) kick(); });
      io.observe(hero);
    }
    size(); kick();
  })();

  /* =================== Renderers (one per tab type) =================== */
  var render = {
    about: function (t) {
      var h = '<div class="intro">' + (t.intro || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
      if (t.highlights && t.highlights.length) {
        h += '<div class="stats">' + t.highlights.map(function (s) {
          return '<div class="stat rv"><span class="v" data-count="' + esc(s.value) + '">' + esc(s.value) + '</span><span class="l">' + esc(s.label) + "</span></div>";
        }).join("") + "</div>";
      }
      if (t.skills && t.skills.length) {
        h += '<div class="sk-head"><h2 class="sub">Toolkit</h2>' +
          '<label class="search"><span class="sr">Filter skills</span><input id="skq" type="search" placeholder="Filter skills, e.g. RAG" autocomplete="off"></label></div>' +
          '<div class="skills" id="skills">' + t.skills.map(function (g) {
            return '<div class="sg rv"><h3>' + esc(g.group) + '</h3><ul class="chips">' +
              g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>";
          }).join("") + '</div><p class="empty" id="sknone" hidden>No skills match that filter.</p>';
      }
      return h;
    },
    timeline: function (t) {
      return '<ol class="timeline">' + (t.items || []).map(function (i) {
        var pts = (i.points || []).length ? "<ul>" + i.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "";
        var org = i.url ? link(i.url, esc(i.org) + ARROW, "org-link") : esc(i.org);
        var cur = /present/i.test(i.dates || "");
        return '<li class="tl rv' + (cur ? " cur" : "") + '"><div class="when">' + esc(i.dates) + '</div><div class="what">' +
          "<h3>" + esc(i.title) + '</h3><p class="org">' + org + "</p>" + pts + pills(i) + "</div></li>";
      }).join("") + "</ol>";
    },
    list: function (t) {
      var h = t.blurb ? '<p class="blurb">' + esc(t.blurb) + "</p>" : "";
      return h + '<ul class="entries">' + (t.items || []).map(function (i) {
        var title = i.url ? link(i.url, esc(i.title) + ARROW, "title-link") : esc(i.title);
        return '<li class="entry rv"><div class="when">' + esc(i.date) + '</div><div class="what">' +
          "<h3>" + title + "</h3>" +
          '<p class="meta">' + esc(i.meta) + (i.tag ? ' <span class="tag">' + esc(i.tag) + "</span>" : "") + "</p>" +
          (i.description ? '<p class="desc">' + esc(i.description) + "</p>" : "") +
          pills(i) + "</div></li>";
      }).join("") + "</ul>";
    },
    cards: function (t) {
      var items = t.items || [];
      var teams = items.reduce(function (a, i) { return a + (Number(i.teams) || 0); }, 0);
      var years = items.map(function (i) { return parseInt(i.year, 10); }).filter(function (y) { return y; });
      var orgs = {}; items.forEach(function (i) { if (i.organizer) orgs[i.organizer] = 1; });
      var summary = [
        { v: items.length, l: items.length === 1 ? "event judged" : "events judged" },
        teams ? { v: teams + "+", l: "teams & projects evaluated" } : null,
        years.length ? { v: Math.min.apply(null, years) === Math.max.apply(null, years) ? String(years[0]) : Math.min.apply(null, years) + "–" + String(Math.max.apply(null, years)).slice(2), l: "years active" } : null,
      ].filter(Boolean);
      var h = t.blurb ? '<p class="blurb">' + esc(t.blurb) + "</p>" : "";
      if (items.some(function (i) { return i.example; })) {
        h += '<p class="note">Example cards: replace them with your real events in <code>content.js</code>.</p>';
      }
      if (items.length > 1) h += '<div class="stats small">' + summary.map(function (s) {
        return '<div class="stat rv"><span class="v" data-count="' + esc(s.v) + '">' + esc(s.v) + '</span><span class="l">' + esc(s.l) + "</span></div>";
      }).join("") + "</div>";
      h += '<ul class="cards">' + items.map(function (i) {
        var head = '<div class="c-top"><span class="c-year">' + esc(i.year) + "</span>" +
          (i.role ? '<span class="c-role">' + esc(i.role) + "</span>" : "") + "</div>";
        var body = '<h3 class="c-title">' + (i.url ? link(i.url, esc(i.event) + ARROW, "c-tl") : esc(i.event)) + "</h3>" +
          '<p class="c-org">' + esc(i.organizer) + (i.location ? " · " + esc(i.location) : "") + "</p>" +
          (i.note ? '<p class="c-note">' + esc(i.note) + "</p>" : "") + pills(i);
        var foot = "";
        if (i.teams || (i.tracks && i.tracks.length)) {
          foot = '<div class="c-foot">' +
            (i.teams ? '<span class="c-teams"><b>' + esc(i.teams) + "</b> teams</span>" : "") +
            ((i.tracks || []).length ? '<ul class="c-tracks">' + i.tracks.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
            "</div>";
        }
        var inner = head + body + foot;
        return '<li class="card rv' + (i.example ? " ex" : "") + '"><div class="c-link">' + inner + "</div></li>";
      }).join("") + "</ul>";
      return h;
    },
  };

  /* After render: count-ups, reveal on scroll, skill filter */
  function countUp(el) {
    var raw = el.getAttribute("data-count") || "", m = raw.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m || reduce || /–/.test(raw)) return;
    var pre = m[1], end = parseFloat(m[2]), post = m[3], dec = (m[2].split(".")[1] || "").length, t0 = 0;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / 900), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + (end * e).toFixed(dec) + post;
      if (k < 1) requestAnimationFrame(step);
    }
    el.textContent = pre + (0).toFixed(dec) + post;
    requestAnimationFrame(step);
  }
  var revealer = "IntersectionObserver" in window && !reduce ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      var c = e.target.querySelector("[data-count]"); if (c) countUp(c);
      revealer.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;

  function enhance(panel) {
    var rv = panel.querySelectorAll(".rv");
    [].forEach.call(rv, function (el, n) {
      if (!revealer) { el.classList.add("in"); return; }
      el.style.transitionDelay = Math.min(n, 6) * 60 + "ms";
      revealer.observe(el);
    });
    var q = panel.querySelector("#skq");
    if (q) q.addEventListener("input", function () {
      var v = q.value.trim().toLowerCase(), any = false;
      [].forEach.call(panel.querySelectorAll(".sg"), function (g) {
        var groupHit = g.querySelector("h3").textContent.toLowerCase().indexOf(v) > -1, shown = 0;
        [].forEach.call(g.querySelectorAll("li"), function (li) {
          var hit = !v || groupHit || li.textContent.toLowerCase().indexOf(v) > -1;
          li.classList.toggle("dim", !hit); li.classList.toggle("hit", !!v && hit);
          if (hit) shown++;
        });
        g.classList.toggle("dim", !!v && !shown);
        if (shown) any = true;
      });
      panel.querySelector("#sknone").hidden = any;
    });
  }

  /* =================== Tabs =================== */
  var tabs = S.tabs.filter(function (t) { return t.type === "about" || (t.items && t.items.length); });
  var nav = $("tabs");
  nav.innerHTML = tabs.map(function (t) {
    return '<a role="tab" href="#' + esc(t.id) + '" data-id="' + esc(t.id) + '">' + esc(t.label) + "</a>";
  }).join("") + '<span class="ink" aria-hidden="true"></span>';
  var inkBar = nav.querySelector(".ink");

  function moveInk() {
    var a = nav.querySelector('[aria-selected="true"]');
    if (!a) return;
    inkBar.style.width = a.offsetWidth - (a === nav.firstElementChild ? 12 : 24) + "px";
    inkBar.style.transform = "translateX(" + (a.offsetLeft + (a === nav.firstElementChild ? 0 : 12)) + "px)";
  }

  function show(id, focus) {
    var t = tabs.filter(function (x) { return x.id === id; })[0] || tabs[0];
    var fn = render[t.type];
    var panel = $("panel");
    panel.innerHTML = '<h2 class="ptitle">' + esc(t.label) + "</h2>" + (fn ? fn(t) : "<p>Unknown tab type: " + esc(t.type) + "</p>");
    panel.classList.remove("enter"); void panel.offsetWidth; panel.classList.add("enter");
    [].forEach.call(nav.querySelectorAll("a"), function (a) {
      var on = a.getAttribute("data-id") === t.id;
      a.setAttribute("aria-selected", on ? "true" : "false");
      a.tabIndex = on ? 0 : -1;
      if (on) nav.scrollLeft = Math.max(0, a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2);
    });
    moveInk();
    enhance(panel);
    document.title = t.id === tabs[0].id ? S.name : S.name + " · " + t.label;
    if (focus) {
      var top = nav.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
    }
  }
  nav.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var as = [].slice.call(nav.querySelectorAll("a")), i = as.indexOf(document.activeElement);
    if (i < 0) return;
    var n = as[(i + (e.key === "ArrowRight" ? 1 : as.length - 1)) % as.length];
    n.focus(); location.hash = n.getAttribute("data-id"); e.preventDefault();
  });
  window.addEventListener("hashchange", function () { show(location.hash.slice(1), true); });
  window.addEventListener("resize", moveInk);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInk);
  show(location.hash.slice(1), false);

  $("foot").innerHTML = "<span>© " + new Date().getFullYear() + " " + esc(S.name) + "</span>";

  /* =================== Contact form (dialog) =================== */
  (function contactForm() {
    var C = S.contact;
    if (!C) return;
    var key = (C.web3formsKey || "").trim();
    var dlg = document.createElement("dialog");
    dlg.className = "ct-dialog";
    dlg.setAttribute("aria-labelledby", "ct-title");
    dlg.innerHTML =
      '<div class="ct-head"><h2 id="ct-title">Get in touch</h2>' +
      '<button type="button" class="ct-x" aria-label="Close">×</button></div>' +
      '<form id="ct-form" novalidate>' +
      '<p class="ct-sub">Send a note about a role, a collaboration, judging or anything else. I usually reply within a few days.</p>' +
      '<label class="fld"><span>Name</span><input name="name" autocomplete="name" required maxlength="100"></label>' +
      '<label class="fld"><span>Email</span><input name="email" type="email" autocomplete="email" required maxlength="200"></label>' +
      '<label class="fld"><span>Message</span><textarea name="message" rows="6" required maxlength="5000"></textarea></label>' +
      '<input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<p class="ct-err" id="ct-err" role="alert" hidden></p>' +
      (key ? "" : '<p class="ct-warn">The form isn\'t connected yet. Add your Web3Forms key in <code>content.js</code> to start receiving messages.</p>') +
      '<div class="ct-actions"><button type="submit" class="cta" id="ct-send">Send message</button></div>' +
      "</form>" +
      '<div class="ct-done" id="ct-done" hidden><div class="ct-tick" aria-hidden="true">✓</div>' +
      '<h3 id="ct-done-h">Message sent</h3><p>I\'ll read it and get back to you soon.</p>' +
      '<button type="button" class="cta ghost" data-close>Close</button></div>';
    document.body.appendChild(dlg);
    var form = dlg.querySelector("#ct-form"), err = dlg.querySelector("#ct-err"), send = dlg.querySelector("#ct-send"), done = dlg.querySelector("#ct-done");

    function open() {
      if (!done.hidden) { done.hidden = true; form.hidden = false; form.reset(); }
      err.hidden = true;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      setTimeout(function () { var f = form.querySelector("input[name=name]"); if (f) f.focus(); }, 30);
    }
    function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-open-contact]")) { e.preventDefault(); open(); }
    });
    dlg.querySelector(".ct-x").addEventListener("click", close);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || (e.target.closest && e.target.closest("[data-close]"))) close();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dlg.open) close(); });
    form.addEventListener("input", function () { err.hidden = true; });
    function fail(msg) { err.textContent = msg; err.hidden = false; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      err.hidden = true;
      var fd = new FormData(form);
      var name = String(fd.get("name") || "").trim(), email = String(fd.get("email") || "").trim(), msg = String(fd.get("message") || "").trim();
      if (!name || !email || !msg) return fail("Please fill in your name, email and message.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.");
      if (form.botcheck.checked) return; // bots fill hidden fields
      if (!key) return fail("This form isn't connected yet. Please reach out on LinkedIn for now.");
      send.disabled = true; send.textContent = "Sending…";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key, subject: C.subject || "New message", from_name: name + " (portfolio)",
          name: name, email: email, replyto: email, message: msg, botcheck: false,
        }),
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && res.j.success !== false) {
            form.hidden = true; done.hidden = false;
            dlg.querySelector("#ct-done-h").textContent = "Thanks, " + name.split(" ")[0] + ". Message sent.";
            done.querySelector("[data-close]").focus();
          } else {
            fail((res.j && res.j.message) || "Something went wrong. Please try again in a moment.");
          }
        })
        .catch(function () { fail("Couldn't send right now. Check your connection and try again, or reach out on LinkedIn."); })
        .then(function () { send.disabled = false; send.textContent = "Send message"; });
    });
  })();
})();
