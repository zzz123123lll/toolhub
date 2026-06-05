registerTool('base64', function(container) {
  makeToolPage(container, 'Base64 编解码', 'dev', 'Base64 编解码', `
    <div style="display:flex;gap:12px;margin-bottom:16px;">
      <button class="btn btn-primary" onclick="doEncode()">编码 → Base64</button>
      <button class="btn btn-secondary" onclick="doDecode()">解码 → 文本</button>
      <button class="btn btn-secondary" onclick="doClear()">清空</button>
    </div>
    <textarea id="base64Input" placeholder="输入文本或 Base64 字符串..."></textarea>
    <p style="font-size:13px;color:var(--text-secondary);margin:8px 0;">输出：</p>
    <textarea id="base64Output" readonly onclick="this.select()" style="font-family:monospace;"></textarea>
  `);

  window.doEncode = function() {
    const input = document.getElementById('base64Input').value;
    try {
      document.getElementById('base64Output').value = btoa(unescape(encodeURIComponent(input)));
    } catch(e) {
      document.getElementById('base64Output').value = '编码失败：' + e.message;
    }
  };

  window.doDecode = function() {
    const input = document.getElementById('base64Input').value.trim();
    try {
      document.getElementById('base64Output').value = decodeURIComponent(escape(atob(input)));
    } catch(e) {
      document.getElementById('base64Output').value = '解码失败：请检查输入是否为有效 Base64';
    }
  };

  window.doClear = function() {
    document.getElementById('base64Input').value = '';
    document.getElementById('base64Output').value = '';
  };
});
