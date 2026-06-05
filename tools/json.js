registerTool('json', function(container) {
  makeToolPage(container, 'JSON 格式化', 'dev', 'JSON 格式化', `
    <div style="display:flex;gap:12px;margin-bottom:16px;">
      <button class="btn btn-primary" onclick="jsonFormat()">格式化</button>
      <button class="btn btn-secondary" onclick="jsonMinify()">压缩</button>
      <button class="btn btn-secondary" onclick="jsonValidate()">校验</button>
      <button class="btn btn-secondary" onclick="jsonClear()">清空</button>
    </div>
    <textarea id="jsonInput" placeholder='粘贴 JSON 字符串，例如 {"name":"张三","age":25}'></textarea>
    <p style="font-size:13px;color:var(--text-secondary);margin:8px 0;">输出：</p>
    <textarea id="jsonOutput" readonly style="font-family:monospace;"></textarea>
  `);

  window.jsonFormat = function() {
    try {
      const obj = JSON.parse(document.getElementById('jsonInput').value);
      document.getElementById('jsonOutput').value = JSON.stringify(obj, null, 2);
    } catch(e) {
      document.getElementById('jsonOutput').value = '❌ JSON 解析失败：' + e.message;
    }
  };

  window.jsonMinify = function() {
    try {
      const obj = JSON.parse(document.getElementById('jsonInput').value);
      document.getElementById('jsonOutput').value = JSON.stringify(obj);
    } catch(e) {
      document.getElementById('jsonOutput').value = '❌ JSON 解析失败：' + e.message;
    }
  };

  window.jsonValidate = function() {
    try {
      const obj = JSON.parse(document.getElementById('jsonInput').value);
      document.getElementById('jsonOutput').value = '✅ 有效的 JSON！\n\n类型：' + (Array.isArray(obj) ? '数组' : typeof obj) +
        '\n顶层键数：' + (typeof obj === 'object' && obj !== null ? Object.keys(obj).length : 'N/A');
    } catch(e) {
      document.getElementById('jsonOutput').value = '❌ 无效 JSON：' + e.message;
    }
  };

  window.jsonClear = function() {
    document.getElementById('jsonInput').value = '';
    document.getElementById('jsonOutput').value = '';
  };
});
