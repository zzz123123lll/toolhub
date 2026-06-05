// ToolHub UI — shared components

const TOOLS = [
  { id: 'json',  icon: '📋', title: 'JSON 格式化', desc: '美化、校验、压缩 JSON', cat: 'dev' },
  { id: 'base64',icon: '🔤', title: 'Base64 编解码', desc: '文本与 Base64 互转', cat: 'dev' },
  { id: 'color', icon: '🎨', title: '颜色工具', desc: 'RGB / HEX / HSL 互转', cat: 'dev' },
  { id: 'regex', icon: '🔍', title: '正则测试', desc: '正则表达式实时匹配', cat: 'dev' },
  { id: 'img',   icon: '🖼️', title: '图片压缩', desc: '在线压缩 PNG/JPEG/WebP', cat: 'file' },
  { id: 'qr',    icon: '📱', title: '二维码生成', desc: '文字/链接生成二维码', cat: 'text' },
  { id: 'uuid',  icon: '🔢', title: 'UUID / 密码', desc: '生成 UUID 和随机密码', cat: 'gen' },
  { id: 'unit',  icon: '📐', title: '单位换算', desc: '长度、重量、温度、面积', cat: 'calc' },
  { id: 'bmi',   icon: '⚖️', title: 'BMI 计算器', desc: '身体质量指数计算', cat: 'calc' },
  { id: 'date',  icon: '📅', title: '日期计算', desc: '日期差、加减天数、年龄', cat: 'calc' },
];

const CAT_NAMES = {
  dev: '🔧 开发工具',
  file: '📄 文件处理',
  text: '📝 文本工具',
  gen: '🎲 生成器',
  calc: '📐 计算器',
};

function renderHome(container) {
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase();
  let filtered = TOOLS;
  if (query) {
    filtered = TOOLS.filter(t =>
      t.title.includes(query) || t.desc.includes(query) || t.id.includes(query)
    );
  }

  let html = `
    <div class="hero">
      <h1>免费在线工具，即开即用</h1>
      <p>JSON · Base64 · 图片压缩 · 二维码 · 单位换算 · BMI · 更多</p>
    </div>
  `;

  const cats = ['dev', 'file', 'text', 'gen', 'calc'];
  const grouped = {};
  for (const t of filtered) {
    if (!grouped[t.cat]) grouped[t.cat] = [];
    grouped[t.cat].push(t);
  }

  for (const cat of cats) {
    const tools = grouped[cat];
    if (!tools || tools.length === 0) continue;
    html += `<div class="category-section" style="max-width:var(--max-width);margin:0 auto;padding:0 20px;"><div class="category-title">${CAT_NAMES[cat]}</div>`;
    html += `<div class="tool-grid" style="padding:0;margin-bottom:24px;">`;
    for (const t of tools) {
      html += `
        <div class="tool-card" onclick="location.hash='#/${t.id}'">
          <span class="tool-card-icon">${t.icon}</span>
          <div>
            <div class="tool-card-title">${t.title}</div>
            <div class="tool-card-desc">${t.desc}</div>
          </div>
        </div>`;
    }
    html += `</div></div>`;
  }

  if (filtered.length === 0) {
    html += '<p style="text-align:center;color:var(--text-secondary);padding:40px;">没有匹配的工具</p>';
  }

  html += `
    <div style="text-align:center;padding:16px 20px 8px;">
      <button class="donate-btn" onclick="openDonate()">☕ 请开发者喝杯咖啡</button>
    </div>
  `;

  container.innerHTML = html;

  if (typeof renderAd === 'function') renderAd(container);

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.oninput = () => renderHome(container);
  }
}

function makeToolPage(container, title, category, breadcrumbHtml, bodyHtml) {
  container.innerHTML = `
    <div class="tool-page">
      <div class="breadcrumb">
        <a href="#/">首页</a> &rsaquo; ${breadcrumbHtml}
      </div>
      <h2>${title}</h2>
      ${bodyHtml}
    </div>
  `;
}

window.TOOLS = TOOLS;
window.renderHome = renderHome;
window.makeToolPage = makeToolPage;
