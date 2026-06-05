registerTool('bmi', function(container) {
  makeToolPage(container, 'BMI 计算器', 'calc', 'BMI 计算器', `
    <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:end;">
      <div style="flex:1;min-width:150px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">身高（cm）</label>
        <input type="number" id="bmiHeight" placeholder="例如 170" step="0.1">
      </div>
      <div style="flex:1;min-width:150px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">体重（kg）</label>
        <input type="number" id="bmiWeight" placeholder="例如 65" step="0.1">
      </div>
      <button class="btn btn-primary" onclick="calcBMI()">计算</button>
    </div>
    <div id="bmiResult" style="margin-top:20px;"></div>
  `);

  window.calcBMI = function() {
    const h = parseFloat(document.getElementById('bmiHeight').value) / 100;
    const w = parseFloat(document.getElementById('bmiWeight').value);
    if (!h || !w || h <= 0 || w <= 0) {
      document.getElementById('bmiResult').innerHTML =
        '<p style="color:#ef4444;">请输入有效的身高和体重。</p>';
      return;
    }
    const bmi = w / (h * h);
    let level, color;
    if (bmi < 18.5) { level = '偏瘦'; color = '#f59e0b'; }
    else if (bmi < 24) { level = '正常'; color = '#10b981'; }
    else if (bmi < 28) { level = '偏胖'; color = '#f59e0b'; }
    else { level = '肥胖'; color = '#ef4444'; }

    document.getElementById('bmiResult').innerHTML = `
      <div class="result-box" style="background:#f8fafc;border-color:${color};">
        <div style="font-size:32px;font-weight:700;color:${color};">${bmi.toFixed(1)}</div>
        <div style="font-size:18px;font-weight:600;color:${color};">${level}</div>
        <p style="font-size:12px;margin-top:8px;color:var(--text-secondary);">
          中国标准：<18.5 偏瘦 · 18.5-23.9 正常 · 24-27.9 偏胖 · ≥28 肥胖
        </p>
      </div>
    `;
  };
});
