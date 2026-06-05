registerTool('date', function(container) {
  makeToolPage(container, '日期计算器', 'calc', '日期计算', `
    <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:end;margin-bottom:16px;">
      <div style="flex:1;min-width:180px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">起始日期</label>
        <input type="date" id="dateStart" style="width:100%;">
      </div>
      <div style="flex:1;min-width:180px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">结束日期</label>
        <input type="date" id="dateEnd" style="width:100%;">
      </div>
      <button class="btn btn-primary" onclick="calcDateDiff()">计算相差天数</button>
    </div>

    <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:end;">
      <div style="flex:1;min-width:180px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">基准日期</label>
        <input type="date" id="dateBase" style="width:100%;">
      </div>
      <div style="width:100px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">加减天数</label>
        <input type="number" id="dateDays" placeholder="±N" style="width:100%;">
      </div>
      <button class="btn btn-secondary" onclick="calcDateAdd()">计算</button>
    </div>
    <div id="dateResult" style="margin-top:20px;"></div>
  `);

  const today = new Date().toISOString().split('T')[0];
  document.getElementById('dateStart').value = today;
  document.getElementById('dateEnd').value = today;
  document.getElementById('dateBase').value = today;
  document.getElementById('dateDays').value = '0';

  window.calcDateDiff = function() {
    const s = new Date(document.getElementById('dateStart').value);
    const e = new Date(document.getElementById('dateEnd').value);
    if (isNaN(s) || isNaN(e)) { showDateError(); return; }
    const diff = Math.abs(Math.round((e - s) / 86400000));
    document.getElementById('dateResult').innerHTML = `
      <div class="result-box">相差 <strong>${diff}</strong> 天</div>`;
  };

  window.calcDateAdd = function() {
    const base = new Date(document.getElementById('dateBase').value);
    const days = parseInt(document.getElementById('dateDays').value) || 0;
    if (isNaN(base)) { showDateError(); return; }
    const result = new Date(base.getTime() + days * 86400000);
    document.getElementById('dateResult').innerHTML = `
      <div class="result-box">
        ${base.toLocaleDateString('zh-CN')} ${days >= 0 ? '+' : ''}${days} 天
        = <strong>${result.toLocaleDateString('zh-CN')}</strong>
        （${result.toLocaleDateString('zh-CN', {weekday:'long'})}）
      </div>`;
  };

  function showDateError() {
    document.getElementById('dateResult').innerHTML =
      '<p style="color:#ef4444;">请选择有效日期。</p>';
  }
});
