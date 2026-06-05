registerTool('unit', function(container) {
  const units = {
    length: {
      name: '长度', baseUnit: '米',
      items: [
        { name: '毫米', toBase: v => v / 1000, fromBase: v => v * 1000 },
        { name: '厘米', toBase: v => v / 100, fromBase: v => v * 100 },
        { name: '米', toBase: v => v, fromBase: v => v },
        { name: '千米', toBase: v => v * 1000, fromBase: v => v / 1000 },
        { name: '英寸', toBase: v => v * 0.0254, fromBase: v => v / 0.0254 },
        { name: '英尺', toBase: v => v * 0.3048, fromBase: v => v / 0.3048 },
        { name: '英里', toBase: v => v * 1609.344, fromBase: v => v / 1609.344 },
      ]
    },
    weight: {
      name: '重量', baseUnit: '千克',
      items: [
        { name: '毫克', toBase: v => v / 1e6, fromBase: v => v * 1e6 },
        { name: '克', toBase: v => v / 1000, fromBase: v => v * 1000 },
        { name: '千克', toBase: v => v, fromBase: v => v },
        { name: '吨', toBase: v => v * 1000, fromBase: v => v / 1000 },
        { name: '磅', toBase: v => v * 0.453592, fromBase: v => v / 0.453592 },
        { name: '盎司', toBase: v => v * 0.0283495, fromBase: v => v / 0.0283495 },
      ]
    },
    temperature: {
      name: '温度', baseUnit: '°C',
      items: [
        { name: '摄氏度 (°C)', toBase: v => v, fromBase: v => v },
        { name: '华氏度 (°F)', toBase: v => (v - 32) * 5 / 9, fromBase: v => v * 9 / 5 + 32 },
        { name: '开尔文 (K)', toBase: v => v - 273.15, fromBase: v => v + 273.15 },
      ]
    },
    area: {
      name: '面积', baseUnit: '平方米',
      items: [
        { name: '平方厘米', toBase: v => v / 10000, fromBase: v => v * 10000 },
        { name: '平方米', toBase: v => v, fromBase: v => v },
        { name: '平方公里', toBase: v => v * 1e6, fromBase: v => v / 1e6 },
        { name: '公顷', toBase: v => v * 10000, fromBase: v => v / 10000 },
        { name: '亩', toBase: v => v * 666.667, fromBase: v => v / 666.667 },
        { name: '平方英尺', toBase: v => v * 0.092903, fromBase: v => v / 0.092903 },
      ]
    },
  };

  let options = '';
  for (const [key, cat] of Object.entries(units)) {
    options += `<option value="${key}">${cat.name}</option>`;
  }

  makeToolPage(container, '单位换算', 'calc', '单位换算', `
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:end;margin-bottom:16px;">
      <div style="flex:1;min-width:120px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">类别</label>
        <select id="unitCat" onchange="updateUnitSelects()">
          ${options}
        </select>
      </div>
      <div style="flex:1;min-width:120px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">数值</label>
        <input type="number" id="unitValue" placeholder="输入数值" oninput="convertUnit()">
      </div>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:end;margin-bottom:16px;">
      <div style="flex:1;min-width:120px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">从</label>
        <select id="unitFrom" onchange="convertUnit()"></select>
      </div>
      <span style="font-size:20px;padding-bottom:8px;">→</span>
      <div style="flex:1;min-width:120px;">
        <label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px;">到</label>
        <select id="unitTo" onchange="convertUnit()"></select>
      </div>
    </div>
    <div id="unitResult"></div>
  `);

  window.updateUnitSelects = function() {
    const cat = units[document.getElementById('unitCat').value];
    let opts = '';
    for (const item of cat.items) {
      opts += `<option value="${item.name}">${item.name}</option>`;
    }
    document.getElementById('unitFrom').innerHTML = opts;
    document.getElementById('unitTo').innerHTML = opts;
    if (cat.items.length > 1) {
      document.getElementById('unitTo').selectedIndex = 1;
    }
    convertUnit();
  };

  window.convertUnit = function() {
    const cat = units[document.getElementById('unitCat').value];
    const val = parseFloat(document.getElementById('unitValue').value);
    const fromName = document.getElementById('unitFrom').value;
    const toName = document.getElementById('unitTo').value;
    if (isNaN(val) || !fromName || !toName) {
      document.getElementById('unitResult').innerHTML = '';
      return;
    }
    const from = cat.items.find(i => i.name === fromName);
    const to = cat.items.find(i => i.name === toName);
    const base = from.toBase(val);
    const result = to.fromBase(base);
    document.getElementById('unitResult').innerHTML = `
      <div class="result-box">
        <strong>${val} ${fromName}</strong> = <strong>${result.toFixed(6)} ${toName}</strong>
      </div>`;
  };

  updateUnitSelects();
});
