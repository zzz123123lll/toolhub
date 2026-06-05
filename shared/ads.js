// AdSense placeholder
function renderAd(container) {
  const adEl = document.createElement('div');
  adEl.className = 'ad-unit';
  adEl.innerHTML = '<div class="ad-placeholder">📢 广告位 — Google AdSense 审核通过后自动展示</div>';
  container.appendChild(adEl);
}

// 工具页面底部也插入广告
const origMakeToolPage = window.makeToolPage;
window.makeToolPage = function(container, title, category, breadcrumbHtml, bodyHtml) {
  origMakeToolPage(container, title, category, breadcrumbHtml, bodyHtml + '<div class="ad-unit" style="margin-top:24px;"><div class="ad-placeholder">📢 广告位</div></div>');
};
