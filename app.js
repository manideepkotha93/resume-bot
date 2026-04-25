/* ---------- THEME TOGGLE ---------- */
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('mk-theme');
  if (saved) root.setAttribute('data-theme', saved);
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('mk-theme', next);
  });
})();

/* ---------- TAGLINE TYPEWRITER ---------- */
(function () {
  const el = document.getElementById('tagline-text');
  const lines = [
    'Senior Data Engineer · 9+ years · AWS · Spark · LangChain',
    'I build cloud-native pipelines that move terabytes and bills smaller.'
  ];
  let i = 0, j = 0, dir = 1;
  function tick() {
    const line = lines[i];
    j += dir;
    el.innerHTML = line.slice(0, j) + '<span class="cursor"></span>';
    if (dir === 1 && j === line.length) {
      dir = 0; setTimeout(() => { dir = -1; tick(); }, 2400); return;
    }
    if (dir === -1 && j === 0) {
      dir = 1; i = (i + 1) % lines.length;
    }
    setTimeout(tick, dir === 1 ? 36 : 18);
  }
  tick();
})();

/* ---------- PROJECTS ---------- */
(function () {
  const data = JSON.parse(document.getElementById('projects-data').textContent);
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = data.map(p => `
    <article class="project-card">
      <span class="project-tag">${p.tag}</span>
      <h3>${p.title}</h3>
      <div class="project-impact">▲ ${p.impact}</div>
      <p>${p.blurb}</p>
      <div class="project-meta">
        ${p.stack.map(s => `<span>${s}</span>`).join('')}
      </div>
    </article>
  `).join('');
})();

/* ---------- CONTACT FORM ---------- */
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const msg = document.getElementById('cf-msg').value.trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${msg}\n\n— ${name}\n${email}`);
  window.location.href = `mailto:manideepkotha93@gmail.com?subject=${subject}&body=${body}`;
});

/* ---------- CHATBOT ---------- */
(function () {
  const resume = JSON.parse(document.getElementById('resume-data').textContent);
  const chatBody = document.getElementById('chat-body');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  const suggested = document.getElementById('suggested');

  const history = [];

  function escapeHTML(s) {
    return s.replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  }

  // very light markdown: **bold**, `code`, bullet lines, paragraphs
  function renderMarkdown(text) {
    const lines = text.split('\n');
    let html = '';
    let inList = false;
    for (let raw of lines) {
      const line = raw.trim();
      if (!line) {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      let formatted = escapeHTML(line)
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code>$1</code>');
      if (/^[-*•]\s+/.test(line)) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += '<li>' + formatted.replace(/^[-*•]\s+/, '') + '</li>';
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += '<p>' + formatted + '</p>';
      }
    }
    if (inList) html += '</ul>';
    return html;
  }

  function addMessage(role, text, opts = {}) {
    const wrap = document.createElement('div');
    wrap.className = 'msg';
    const prefix = document.createElement('div');
    prefix.className = 'msg-prefix ' + (role === 'user' ? 'user' : role === 'system' ? 'sys' : 'bot');
    prefix.textContent =
      role === 'user' ? 'visitor:~$' :
      role === 'system' ? '[system]' :
      'manideep:~$';
    const body = document.createElement('div');
    body.className = 'msg-body';
    if (opts.html) body.innerHTML = text;
    else body.innerHTML = renderMarkdown(text);
    wrap.appendChild(prefix);
    wrap.appendChild(body);
    chatBody.appendChild(wrap);
    chatBody.scrollTop = chatBody.scrollHeight;
    return body;
  }

  function showTyping() {
    return addMessage('bot', '<span class="typing"><span></span><span></span><span></span></span>', { html: true });
  }

  const SYSTEM = `You are a portfolio chatbot answering questions about Manideep Kotha. You are speaking AS Manideep in first person ("I worked at...", "I built..."). Stay strictly grounded in the resume below — do not invent jobs, dates, projects, technologies or skills not listed. If something is not in the resume, say so honestly and offer the closest related thing that IS in the resume.

Tone: confident, concrete, friendly. Short paragraphs. Lead with the most useful thing. When you mention a metric (TB, %, runtime, cost), include it. Use markdown (**bold**, \`code\`, bullets) when it helps clarity. Keep answers under 180 words unless explicitly asked for more.

If asked about availability or interest in a role: confirm I'm open to senior data engineering roles and point them to the email at the bottom of the page (manideepkotha93@gmail.com).

RESUME (source of truth):

${JSON.stringify(resume, null, 2)}`;

  async function ask(question) {
    history.push({ role: 'user', content: question });
    addMessage('user', question);
    suggested.style.display = 'none';

    sendBtn.disabled = true;
    input.disabled = true;
    const typing = showTyping();

    try {
      const reply = await window.claude.complete({
        messages: [
          { role: 'user', content: SYSTEM + '\n\n---\n\nQuestion: ' + question + (history.length > 1 ? '\n\nPrior conversation:\n' + history.slice(0, -1).map(m => `${m.role === 'user' ? 'Visitor' : 'Me'}: ${m.content}`).join('\n') : '') }
        ]
      });
      typing.parentElement.remove();
      const msgBody = addMessage('bot', reply || "Sorry — I didn't catch that. Try again?");
      history.push({ role: 'assistant', content: reply });
    } catch (err) {
      typing.parentElement.remove();
      addMessage('bot', "I hit a snag connecting just now. Try once more, or email me at **manideepkotha93@gmail.com**.");
      console.error(err);
    } finally {
      sendBtn.disabled = false;
      input.disabled = false;
      input.focus();
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q);
  });

  document.querySelectorAll('.prompt-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      ask(btn.dataset.prompt);
    });
  });
})();
