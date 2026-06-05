registerTool('uuid', function(container) {
  makeToolPage(container, 'UUID / 随机密码生成', 'gen', 'UUID / 密码', `
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
      <button class="btn btn-primary" onclick="genUUID()">生成 UUID</button>
      <button class="btn btn-secondary" onclick="genPassword()">生成 16 位密码</button>
      <button class="btn btn-secondary" onclick="genPassword(32)">生成 32 位密码</button>
    </div>
    <textarea id="uuidOutput" readonly onclick="this.select()" style="font-family:monospace;min-height:60px;"></textarea>
    <p style="margin-top:8px;font-size:12px;color:var(--text-secondary);" id="uuidCount"></p>
  `);

  window.genUUID = function() {
    const u = crypto.randomUUID();
    document.getElementById('uuidOutput').value = u;
    document.getElementById('uuidCount').textContent = 'UUID v4 · 点击文本框全选复制';
  };

  window.genPassword = function(len) {
    len = len || 16;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let pw = '';
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    for (let i = 0; i < len; i++) pw += chars[arr[i] % chars.length];
    document.getElementById('uuidOutput').value = pw;
    document.getElementById('uuidCount').textContent = len + ' 位随机密码 · 点击文本框全选复制';
  };
});
