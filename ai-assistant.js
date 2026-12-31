(() => {
  // Paste your deployed Cloudflare Worker URL here after setup.
  const AI_ENDPOINT = "https://neko-ai.neko-kuro026.workers.dev";
  const $ = (s) => document.querySelector(s);
  const launcher = document.createElement("button");
  launcher.id = "neko-ai-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Chat với trợ lí Neko");
  launcher.title = "Hỏi trợ lí Pen Spinning";
  launcher.textContent = "✦";
  const panel = document.createElement("section");
  panel.id = "neko-ai-panel";
  panel.setAttribute("aria-label", "Trợ lí AI Neko");
  panel.innerHTML = `
    <header id="neko-ai-head"><div><strong>✦ Neko AI Assistant</strong><small>Trợ lí Pen Spinning · Tiếng Việt</small></div><button id="neko-ai-close" aria-label="Đóng">×</button></header>
    <div id="neko-ai-messages" aria-live="polite"></div>
    <div id="neko-ai-suggestions"><button type="button">Học trick nào đầu tiên?</button><button type="button">Tìm video ThumbAround</button><button type="button">Linkage là gì?</button></div>
    <form id="neko-ai-form"><textarea id="neko-ai-input" rows="1" maxlength="1000" placeholder="Hỏi về Pen Spinning..." aria-label="Nhập câu hỏi"></textarea><button id="neko-ai-send" type="submit">Gửi</button></form>`;
  document.body.append(launcher, panel);
  const messages = $("#neko-ai-messages"), input = $("#neko-ai-input"), send = $("#neko-ai-send");
  let history = [];
  function add(text, who) {
    const div = document.createElement("div");
    div.className = "neko-ai-msg " + who;
    div.textContent = text;
    messages.append(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }
  add("Chào bạn! Mình là trợ lí Pen Spinning của Neko. Bạn muốn học trick, tìm video, hỏi về linkage hay làm bút mod?", "bot");
  launcher.onclick = () => panel.classList.toggle("open");
  $("#neko-ai-close").onclick = () => panel.classList.remove("open");
  $("#neko-ai-suggestions").querySelectorAll("button").forEach(b => b.onclick = () => { input.value = b.textContent; input.focus(); });
  $("#neko-ai-form").addEventListener("submit", async e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text || send.disabled) return;
    add(text, "user"); input.value = ""; send.disabled = true; send.textContent = "…";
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
      history.push({role:"user",content:text},{role:"assistant",content:answer});
      history = history.slice(-8);
    } catch (err) {
      waiting.textContent = "Chưa kết nối được AI: " + err.message + "\n\nKhi đã deploy Worker, hãy dán URL vào ai-assistant.js.";
    } finally { send.disabled = false; send.textContent = "Gửi"; input.focus(); }
  });
})();
