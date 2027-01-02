(() => {
  // Paste your deployed Cloudflare Worker URL here after setup.
  const AI_ENDPOINT = "https://neko-ai.neko-kuro026.workers.dev";
  const $ = (s) => document.querySelector(s);
  const launcher = document.createElement("button");
  launcher.id = "neko-ai-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Chat với trợ lí Neko");
  launcher.title = "Hỏi trợ lí Pen Spinning";
  launcher.innerHTML = `<svg viewBox="0 0 100 112" aria-hidden="true">
<g class="m-bong"><path class="m-duoi" d="M70 92c16 4 24-6 20-18-2-7-9-6-9 0"/><path d="M50 50c-20 0-27 20-27 38 0 11 8 14 27 14s27-3 27-14c0-18-7-38-27-38z"/><path d="M19 39 18 12c0-4 4-5 7-3l15 11q10-2 20 0L75 9c3-2 7-1 7 3l-1 27c0 17-13 26-31 26S19 56 19 39z"/></g>
<path class="m-duoi m-than" d="M70 92c16 4 24-6 20-18-2-7-9-6-9 0"/>
<path class="m-long" d="M50 50c-20 0-27 20-27 38 0 11 8 14 27 14s27-3 27-14c0-18-7-38-27-38z"/>
<path class="m-trang" d="M50 62c-8 0-11 6-10 13s5 12 10 12 9-5 10-12-2-13-10-13z"/>
<text class="m-chu" x="50" y="82" text-anchor="middle">AI</text>
<path class="m-trang" d="M33 102c-5 0-7-3-6-6s5-5 9-5 8 2 8 6-3 5-11 5zM67 102c5 0 7-3 6-6s-5-5-9-5-8 2-8 6 3 5 11 5z"/>
<path class="m-long" d="M19 39 18 12c0-4 4-5 7-3l15 11q10-2 20 0L75 9c3-2 7-1 7 3l-1 27c0 17-13 26-31 26S19 56 19 39z"/>
<path class="m-tai" d="M24 27 23.500 16l9 7zM76 27l.5-11-9 7z"/>
<g class="m-mat"><ellipse cx="36" cy="39" rx="9" ry="9.500"/><ellipse cx="64" cy="39" rx="9" ry="9.500"/><g class="m-nguoi"><ellipse cx="36" cy="39" rx="5" ry="6.500"/><ellipse cx="64" cy="39" rx="5" ry="6.500"/><circle cx="38" cy="36" r="1.800"/><circle cx="66" cy="36" r="1.800"/></g></g>
<path class="m-mui" d="M47 49h6l-3 3.200z"/><path class="m-khep" d="M43 53.500c2 3 6 2.500 7-1 1 3.500 5 4 7 1"/><path class="m-mo" d="M43.500 53.500q6.500-2 13 0c0 5-2.500 8-6.500 8s-6.500-3-6.500-8z"/>
<g class="m-but"><rect x="8" y="102" width="84" height="6" rx="3"/><path d="M8 102h12v6H8zM80 102h12v6H80z"/><path d="M20 102h9v6h-9zM71 102h9v6h-9z"/></g></svg>`;
  launcher.setAttribute("aria-label", "Hỏi mèo Neko, trợ lí AI");
  const panel = document.createElement("section");
  panel.id = "neko-ai-panel";
  panel.setAttribute("aria-label", "Trợ lí AI Neko");
  panel.innerHTML = `
    <header id="neko-ai-head"><div><strong>✦ Neko AI Assistant</strong><small>Trợ lí Pen Spinning · Tiếng Việt</small></div><button id="neko-ai-close" aria-label="Đóng">×</button></header>
    <div id="neko-ai-messages" aria-live="polite"></div>
    <div id="neko-ai-suggestions"><button type="button">Học trick nào đầu tiên?</button><button type="button">Tìm video ThumbAround</button><button type="button">Linkage là gì?</button><a id="neko-ai-contact" href="https://m.me/nekookenakachan" target="_blank" rel="noopener">💬 Nhắn trực tiếp cho Neko</a></div>
    <form id="neko-ai-form"><textarea id="neko-ai-input" rows="1" maxlength="1000" placeholder="Hỏi về Pen Spinning..." aria-label="Nhập câu hỏi"></textarea><button id="neko-ai-send" type="submit">Gửi</button></form>`;
  document.body.append(launcher, panel);
  // Mèo: mắt nhìn theo tay và chiều cuộn. Lướt tới lướt lui vài lần (đang tìm mà chưa thấy) thì mèo mở miệng hỏi.
  const bubble = document.createElement("div");
  bubble.id = "meo-noi"; bubble.hidden = true;
  bubble.innerHTML = '<button type="button" class="n"></button><button type="button" class="x" aria-label="Để sau">×</button>';
  document.body.append(bubble);
  const dangXem = id => { const t = $(id); return t ? t.textContent.replace(/^Đang phát:\s*/, "").replace(/["“”]/g, "").trim() : ""; };
  const tap = id => () => { const n = dangXem(id); return n && !/video từ link/.test(n) ? "Mình tập bài " + n + " mãi chưa được, hay sai chỗ nào?" : "Mình tập mãi một trick chưa được, nên làm sao?"; };
  // mỗi mục: [câu mèo hỏi, câu điền sẵn cho người dùng]
  const LOI = {
    home: [["Kiếm gì á? Hỏi mình nè", ""], ["Chưa biết bắt đầu từ đâu hả?", "Mình mới chơi quay bút, nên bắt đầu từ đâu?"]],
    basic: [["Tập mãi chưa được hả?", tap("#playing-title")]],
    advanced: [["Tập mãi chưa được hả?", tap("#advanced-playing-title")]],
    linkage: [["Nhiều quá khó chọn hả?", "Linkage nào dễ cho người mới?"], ["Tập mãi chưa được hả?", tap("#linkage-playing-title")]],
    mods: [["Muốn tự làm bút hả?", "Mới làm mod thì nên bắt đầu với bút nào?"]],
    review: [["Chưa biết chọn bút nào hả?", "Người mới nên chọn bút quay nào?"]]
  };
  const CHO = 40000, TOI_DA = 4; // cách nhau ít nhất 40 giây, tối đa 4 lần mỗi lượt xem
  let daNoi = 0, lanCuoi = -CHO, im = false, tat = 0, dem = {}, cau = "";
  const thoi = () => { clearTimeout(tat); bubble.hidden = true; launcher.classList.remove("noi"); };
  function noi() {
    const t = performance.now(), ae = document.activeElement;
    if (im || daNoi >= TOI_DA || t - lanCuoi < CHO || panel.classList.contains("open") || !launcher.offsetParent && !launcher.getClientRects().length || ae && /INPUT|TEXTAREA/.test(ae.tagName)) return;
    const p = document.querySelector(".page.active"), k = p && p.id || "home", ds = LOI[k] || [LOI.home[0]], c = ds[(dem[k] = (dem[k] || 0) + 1) % ds.length === 0 ? ds.length - 1 : (dem[k] % ds.length) - 1];
    daNoi++; lanCuoi = t; cau = typeof c[1] === "function" ? c[1]() : c[1];
    bubble.querySelector(".n").textContent = c[0]; bubble.hidden = false;
    launcher.classList.remove("noi"); void launcher.offsetWidth; launcher.classList.add("noi");
    clearTimeout(tat); tat = setTimeout(thoi, 7000);
  }
  bubble.querySelector(".n").onclick = () => { thoi(); if (cau && !input.value.trim()) { input.value = cau; input.rows = 3; } panel.classList.add("open"); fit(); };
  bubble.querySelector(".x").onclick = () => { im = true; thoi(); };
  const nhin = (x, y) => { launcher.style.setProperty("--nx", x + "px"); launcher.style.setProperty("--ny", y + "px"); };
  let yDau = scrollY, yCu = scrollY, chieu = 0, doi = [], ve = 0;
  addEventListener("scroll", () => {
    const y = scrollY, d = Math.sign(y - yCu); yCu = y; if (!d) return;
    if (d !== chieu) { if (chieu && Math.abs(y - yDau) > 150) { const t = performance.now(); doi = doi.filter(x => t - x < 9000); doi.push(t); if (doi.length >= 3) { doi = []; noi(); } } chieu = d; yDau = y; nhin(0, d * 2.5); }
    clearTimeout(ve); ve = setTimeout(() => nhin(0, 0), 900);
  }, { passive: true });
  addEventListener("pointerdown", e => { const r = launcher.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 3, l = Math.hypot(x, y) || 1; nhin((x / l * 3).toFixed(1), (y / l * 2.5).toFixed(1)); clearTimeout(ve); ve = setTimeout(() => nhin(0, 0), 1500); }, { passive: true });
  addEventListener("popstate", thoi);
  const messages = $("#neko-ai-messages"), input = $("#neko-ai-input"), send = $("#neko-ai-send");
  let history = [];
  // Link video lấy từ neko-knowledge.json, không để AI tự nghĩ ra
  let videos = [], data = [];
  fetch("./neko-knowledge.json", { cache: "no-cache" }).then(r => r.json()).then(k => { videos = k.videos || []; data = k.data || []; }).catch(() => {});
  const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
  const KEYS = ["thumbaround", "charge", "sonic", "fingerpass", "reverse", "linkage", "combo", "hybrid", "mod", "review", "rsvp", "dna"];
  function related(q) {
    const n = norm(q).replace(/thumb around/g, "thumbaround").replace(/finger pass/g, "fingerpass").replace(/lam but/g, "mod");
    const keys = KEYS.filter(k => new RegExp("\\b" + k + "\\b").test(n));
    if (!keys.length) return [];
    return videos.map(v => {
      const title = norm(v.title).replace(/thumb around/g, "thumbaround").replace(/finger pass/g, "fingerpass");
      const all = title + " " + norm(v.category).replace("lam but", "mod");
      const hit = keys.filter(k => all.includes(k)).length;
      const extra = title.includes("reverse") && !keys.includes("reverse") ? 1 : 0;
      return { v, score: hit * 10 - extra * 5 + (v.category === "Hướng dẫn cơ bản" ? 2 : 0), hit };
    }).filter(x => x.hit).sort((a, b) => b.score - a.score).slice(0, 3).map(x => x.v);
  }
  function addData(box, q, full) {
    const n = " " + norm(q).replace(/[^a-z0-9.]+/g, " ") + " ";
    const has = k => n.includes(" " + norm(k).replace(/[^a-z0-9.]+/g, " ").trim() + " ");
    let hits = data.filter(d => [d.name, ...d.aliases].some(has));
    // Tên dài thắng tên ngắn: "Twisted Sonic" thì không kèm "Sonic"
    hits = hits.filter(d => !hits.some(o => o !== d && o.name.length > d.name.length && norm(o.name).includes(norm(d.name))));
    hits.slice(0, 3).forEach(d => {
      const p = document.createElement("div"), a = document.createElement("a");
      p.textContent = full ? "📚 " + d.name + ": " + d.info + " " : "";
      a.href = d.source; a.target = "_blank"; a.rel = "noopener"; a.textContent = full ? "Nguồn ↗" : "📚 Nguồn: " + d.name + " ↗";
      p.style.marginTop = "8px"; p.append(a); box.append(p);
    });
  }
  function addVideos(box, q, full) {
    addData(box, q, full);
    related(q).forEach(v => {
      const a = document.createElement("a");
      a.href = v.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "▶ " + v.title;
      box.append(a);
    });
    messages.scrollTop = messages.scrollHeight;
  }
  function add(text, who) {
    const div = document.createElement("div");
    div.className = "neko-ai-msg " + who;
    div.textContent = text;
    messages.append(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }
  add("Chào bạn! Mình là trợ lí Pen Spinning của Neko. Bạn muốn học trick, tìm video, hỏi về linkage hay làm bút mod?", "bot");
  // Khi bàn phím bật, ép khung chat nằm gọn trong phần màn hình còn nhìn thấy
  const vv = window.visualViewport, phone = matchMedia("(max-width:600px)"), touch = matchMedia("(pointer:coarse)");
  function fit() {
    const s = panel.style;
    s.top = s.bottom = s.height = "";
    panel.classList.remove("kb");
    if (!vv || !panel.classList.contains("open") || vv.scale > 1.05) return;
    const kb = document.activeElement === input && window.innerHeight - vv.height > 120;
    panel.classList.toggle("kb", kb);
    if (phone.matches) { s.top = vv.offsetTop + "px"; s.height = vv.height + "px"; }
    else if (kb) { s.top = (vv.offsetTop + 8) + "px"; s.bottom = "auto"; s.height = (vv.height - 16) + "px"; }
    messages.scrollTop = messages.scrollHeight;
  }
  if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); }
  input.addEventListener("focus", () => setTimeout(fit, 300));
  input.addEventListener("blur", () => setTimeout(fit, 300));
  // Bấm Gửi không làm bàn phím tụt xuống giữa chừng
  send.addEventListener("pointerdown", e => e.preventDefault());
  input.setAttribute("enterkeyhint", "send");
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("#neko-ai-form").requestSubmit(); }
  });
  launcher.onclick = () => { thoi(); panel.classList.toggle("open"); fit(); };
  $("#neko-ai-close").onclick = () => { input.blur(); panel.classList.remove("open"); fit(); };
  $("#neko-ai-suggestions").querySelectorAll("button").forEach(b => b.onclick = () => { input.value = b.textContent; input.focus(); });
  // Nhắn Neko qua Messenger: chép sẵn nội dung đang gõ để dán vào tin nhắn
  $("#neko-ai-contact").onclick = () => {
    const draft = input.value.trim();
    if (draft && navigator.clipboard) navigator.clipboard.writeText(draft).then(() => add("Đã chép tin nhắn của bạn, qua Messenger chỉ cần dán vào và gửi nhé.", "bot")).catch(() => {});
  };
  function addContact(box, q) {
    if (!/lien he|contact|inbox|(nhan tin|nhan|gap|hoi truc tiep) (cho |voi )?(neko|admin|ad|chu web)\b/.test(norm(q))) return;
    const a = document.createElement("a");
    a.href = "https://m.me/nekookenakachan"; a.target = "_blank"; a.rel = "noopener"; a.textContent = "💬 Nhắn trực tiếp cho Neko";
    box.append(a);
  }
  function confirmed(q) {
    const n = norm(q);
    if (!/\bdna\b/.test(n) || /video|clip|talkshow|quay choi/.test(n)) return null;
    if (!/la gi|la ai|nhom|team|thanh lap|lap|gom|thanh vien|gioi thieu|ve dna|biet/.test(n)) return null;
    return data.find(d => d.type === "nhom" && d.name === "DNA" && d.verified);
  }
  $("#neko-ai-form").addEventListener("submit", async e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || send.disabled) return;
    const known = confirmed(text);
    if (known) {
      add(text, "user"); input.value = "";
      add(known.info, "bot");
      history.push({role:"user",content:text},{role:"assistant",content:known.info});
      history = history.slice(-8);
      return;
    }
    add(text, "user"); input.value = ""; input.rows = 1; send.disabled = true; send.textContent = "…";
    const waiting = add("Đang suy nghĩ…", "bot");
    try {
      if (!AI_ENDPOINT.startsWith("https://") || AI_ENDPOINT.includes("PASTE_YOUR")) throw new Error("Chưa cấu hình địa chỉ AI server.");
      const res = await fetch(AI_ENDPOINT, {
        method: "POST", headers: {"Content-Type":"application/json"},
        body: JSON.stringify({message:text, history:history.slice(-8)})
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "AI server đang bận, thử lại sau nhé.");
      const answer = data.reply || "Mình chưa có câu trả lời cho câu này.";
      waiting.textContent = answer;
      (data.sources || []).filter(s => /^https?:\/\//.test(s.url)).forEach(s => {
        const a = document.createElement("a");
        a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "🌐 " + s.title;
        waiting.append(a);
      });
      addContact(waiting, text);
      addVideos(waiting, text);
      history.push({role:"user",content:text},{role:"assistant",content:answer});
      history = history.slice(-8);
    } catch (err) {
      waiting.textContent = "Chưa kết nối được AI: " + err.message + "\n\nBạn thử lại sau ít phút nhé.";
      addContact(waiting, text);
      addVideos(waiting, text, true);
    } finally { send.disabled = false; send.textContent = "Gửi"; if (!touch.matches) input.focus(); }
  });
})();
