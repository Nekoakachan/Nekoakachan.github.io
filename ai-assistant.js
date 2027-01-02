(() => {
  // Paste your deployed Cloudflare Worker URL here after setup.
  const AI_ENDPOINT = "https://neko-ai.neko-kuro026.workers.dev";
  const $ = (s) => document.querySelector(s);
  const launcher = document.createElement("button");
  launcher.id = "neko-ai-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Chat với trợ lí Neko");
  launcher.title = "Hỏi trợ lí Pen Spinning";
  launcher.innerHTML = "✦<span><i>Hỏi </i>AI</span>";
  launcher.setAttribute("aria-label", "Hỏi AI");
  const panel = document.createElement("section");
  panel.id = "neko-ai-panel";
  panel.setAttribute("aria-label", "Trợ lí AI Neko");
  panel.innerHTML = `
    <header id="neko-ai-head"><div><strong>✦ Neko AI Assistant</strong><small>Trợ lí Pen Spinning · Tiếng Việt</small></div><button id="neko-ai-close" aria-label="Đóng">×</button></header>
    <div id="neko-ai-messages" aria-live="polite"></div>
    <div id="neko-ai-suggestions"><button type="button" id="ai-bai-nay" hidden>Bài này tập mãi chưa được</button><button type="button">Mới chơi thì học gì trước?</button><button type="button">Nên chọn bút nào?</button><button type="button">Tám chuyện chút đi</button><a id="neko-ai-contact" href="https://m.me/nekookenakachan" target="_blank" rel="noopener">💬 Nhắn trực tiếp cho Neko</a></div>
    <form id="neko-ai-form"><textarea id="neko-ai-input" rows="1" maxlength="1000" placeholder="Hỏi gì cũng được..." aria-label="Nhập câu hỏi"></textarea><button id="neko-ai-send" type="submit">Gửi</button></form>`;
  document.body.append(launcher, panel);
  // Mỗi lúc chỉ có một lối vào AI: cạnh ô tìm, hoặc dòng hỏi dưới video bài học; không thấy cả hai thì nút nổi mới hiện
  const seen = new Set(), watch = el => io && io.observe(el);
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => { es.forEach(e => seen[e.isIntersecting ? "add" : "delete"](e.target)); launcher.classList.toggle("cat", seen.size > 0); }, { rootMargin: "-66px 0px 0px" }) : null;
  const finderInput = $(".finder #finder-q");
  if (finderInput) {
    const near = document.createElement("button");
    near.id = "ai-canh-tim"; near.type = "button"; near.textContent = "✦ Hỏi AI";
    near.onclick = () => launcher.click();
    finderInput.after(near); watch(near);
  }
  ["basic", "advanced", "linkage"].forEach(k => {
    const box = $("#" + k + " .tap"), title = $(k === "basic" ? "#playing-title" : "#" + k + "-playing-title");
    if (!box || !title) return;
    const row = document.createElement("button");
    row.className = "ai-bi"; row.type = "button"; row.innerHTML = "<span>Có gì muốn hỏi không?</span><b>✦ Hỏi AI</b>";
    row.onclick = () => launcher.click();
    box.after(row); watch(row);
  });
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
  add("Chào bạn! Mình là trợ lí của Neko. Hỏi trick, chọn bút, tìm video hay hỏi linh tinh đều được nha.", "bot");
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
  // đang ở trang bài học thì có thêm gợi ý hỏi về đúng bài đang xem, còn lại hỏi gì cũng được
  const baiNay = $("#ai-bai-nay"), dangXem = () => { const t = $(".page.active [id$=playing-title]"); return t ? t.textContent.replace(/^Đang phát:\s*/, "").replace(/["“”]/g, "").trim() : ""; };
  launcher.onclick = () => { baiNay.hidden = !dangXem(); panel.classList.toggle("open"); fit(); };
  $("#neko-ai-close").onclick = () => { input.blur(); panel.classList.remove("open"); fit(); };
  $("#neko-ai-suggestions").querySelectorAll("button").forEach(b => b.onclick = () => { const bai = b === baiNay; input.value = bai ? "Mình tập bài " + dangXem() + " mãi chưa được, hay sai chỗ nào?" : b.textContent; input.rows = bai ? 3 : 1; input.focus(); });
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
