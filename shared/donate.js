// ToolHub — 打赏功能

// 在这里替换成你的收款码图片地址
// 获取方式：打开支付宝/微信 → 收付款 → 收款码 → 截图保存 → 上传到图床
const QR_IMG_URL = ''; // 填你的收款码图片 URL

function openDonate() {
  const qrEl = document.getElementById('donateQr');
  // 如果设置了图片地址就显示图片，否则显示占位提示
  if (QR_IMG_URL) {
    qrEl.innerHTML = `<img src="${QR_IMG_URL}" alt="收款码">`;
  }
  document.getElementById('donateOverlay').classList.add('active');
}

function closeDonate(event) {
  // 点击遮罩层关闭
  if (event.target === event.currentTarget) {
    document.getElementById('donateOverlay').classList.remove('active');
  }
}
