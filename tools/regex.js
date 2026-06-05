registerTool('regex', function(container) {
  makeToolPage(container, '正则表达式测试', 'dev', '正则测试', `
    <div style="margin-bottom:12px;">
      <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">正则表达式</label>
      <input type="text" id="regexPattern" placeholder="/pattern/flags" oninput="runRegex()">
    </div>
    <div style="margin-bottom:12px;display:flex;gap:8px;">
      <label style="font-size:13px;display:flex;align-items:center;gap:4px;cursor:pointer;">
        <input type="checkbox" id="regexGlobal" onchange="runRegex()"> 全局 (g)
      </label>
      <label style="font-size:13px;display:flex;align-items:center;gap:4px;cursor:pointer;">
        <input type="checkbox" id="regexIgnore" checked onchange="runRegex()"> 忽略大小写 (i)
      </label>
      <label style="font-size:13px;display:flex;align-items:center;gap:4px;cursor:pointer;">
        <input type="checkbox" id="regexMultiline" onchange="runRegex()"> 多行 (m)
      </label>
    </div>
    <textarea id="regexText" placeholder="输入测试文本..." oninput="runRegex()"></textarea>
    <p style="font-size:13px;color:var(--text-secondary);margin:8px 0;">匹配结果：</p>
    <div id="regexResult" style="background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:16px;min-height:60px;font-family:monospace;font-size:14px;white-space:pre-wrap;"></div>
  `);

  window.runRegex = function() {
    const pattern = document.getElementById('regexPattern').value;
    const text = document.getElementById('regexText').value;
    const resultEl = document.getElementById('regexResult');
    if (!pattern) { resultEl.innerHTML = '<span style="color:var(--text-secondary);">输入正则表达式开始...</span>'; return; }

    try {
      let flags = '';
      if (document.getElementById('regexGlobal').checked) flags += 'g';
      if (document.getElementById('regexIgnore').checked) flags += 'i';
      if (document.getElementById('regexMultiline').checked) flags += 'm';
      const re = new RegExp(pattern, flags);
      const matches = [...text.matchAll(re)];

      if (matches.length === 0) {
        resultEl.innerHTML = '<span style="color:#f59e0b;">无匹配</span>';
        return;
      }

      let html = '';
      let lastIdx = 0;
      for (const m of matches) {
        html += escapeHtml(text.slice(lastIdx, m.index));
        html += `<mark style="background:#fef08a;padding:1px 2px;border-radius:2px;">${escapeHtml(m[0])}</mark>`;
        lastIdx = m.index + m[0].length;
      }
      html += escapeHtml(text.slice(lastIdx));
      resultEl.innerHTML = html;

      const summary = document.createElement('p');
      summary.style.cssText = 'font-size:12px;color:var(--text-secondary);margin-top:8px;';
      summary.textContent = `找到 ${matches.length} 处匹配`;
      resultEl.appendChild(summary);
    } catch(e) {
      resultEl.innerHTML = `<span style="color:#ef4444;">正则错误：${e.message}</span>`;
    }
  };

  function escapeHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
});
