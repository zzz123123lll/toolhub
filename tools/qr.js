registerTool('qr', function(container) {
  makeToolPage(container, '二维码生成器', 'text', '二维码生成', `
    <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">输入文字或链接，自动生成二维码</p>
    <input type="text" id="qrInput" placeholder="输入文字或链接..." oninput="genQR()"
           style="margin-bottom:16px;">
    <div id="qrOutput" style="text-align:center;min-height:200px;"></div>
    <p style="text-align:center;font-size:12px;color:var(--text-secondary);margin-top:8px;">
      使用 <a href="https://github.com/davidshimjs/qrcodejs" target="_blank">QRCode.js</a> 库
    </p>
  `);

  if (!document.getElementById('qrcode-script')) {
    const script = document.createElement('script');
    script.id = 'qrcode-script';
    script.src = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
    script.onload = () => { if (window.QRCode) genQR(); };
    document.head.appendChild(script);
  }

  window.genQR = function() {
    const text = document.getElementById('qrInput').value.trim();
    const output = document.getElementById('qrOutput');
    output.innerHTML = '';
    if (!text) { output.innerHTML = '<p style="color:var(--text-secondary);">输入内容后自动生成...</p>'; return; }
    if (typeof QRCode === 'undefined') { output.innerHTML = '<p style="color:#f59e0b;">QRCode.js 加载中...</p>'; return; }
    new QRCode(output, {
      text: text,
      width: 200,
      height: 200,
      colorDark: '#111827',
      colorLight: '#ffffff',
    });
  };
});
