registerTool('color', function(container) {
  makeToolPage(container, '颜色工具', 'dev', '颜色工具', `
    <div style="display:flex;gap:16px;flex-wrap:wrap;">
      <div style="flex:1;min-width:200px;">
        <input type="color" id="colorPicker" value="#3b82f6" oninput="colorFromPicker()"
               style="width:100%;height:200px;border:none;cursor:pointer;border-radius:var(--radius);padding:0;">
      </div>
      <div style="flex:1;min-width:250px;">
        <div style="margin-bottom:12px;">
          <label style="font-size:13px;color:var(--text-secondary);">HEX</label>
          <input type="text" id="colorHex" value="#3b82f6" oninput="colorFromHex()" placeholder="#000000">
        </div>
        <div style="margin-bottom:12px;">
          <label style="font-size:13px;color:var(--text-secondary);">RGB</label>
          <input type="text" id="colorRgb" value="rgb(59, 130, 246)" oninput="colorFromRgb()" placeholder="rgb(255,255,255)">
        </div>
        <div>
          <label style="font-size:13px;color:var(--text-secondary);">HSL</label>
          <input type="text" id="colorHsl" value="hsl(217, 91%, 60%)" oninput="colorFromHsl()" placeholder="hsl(0,100%,50%)">
        </div>
      </div>
    </div>
  `);

  function setColor(hex) {
    document.getElementById('colorPicker').value = hex;
    document.getElementById('colorHex').value = hex;
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    document.getElementById('colorRgb').value = `rgb(${r}, ${g}, ${b})`;
    const rr = r/255, gg = g/255, bb = b/255;
    const max = Math.max(rr,gg,bb), min = Math.min(rr,gg,bb);
    let h = 0, s = 0, l = (max+min)/2;
    if (max !== min) {
      const d = max-min;
      s = l > 0.5 ? d/(2-max-min) : d/(max+min);
      if (max === rr) h = ((gg-bb)/d+(gg<bb?6:0))/6;
      else if (max === gg) h = ((bb-rr)/d+2)/6;
      else h = ((rr-gg)/d+4)/6;
    }
    document.getElementById('colorHsl').value =
      `hsl(${Math.round(h*360)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`;
  }

  window.colorFromPicker = function() {
    setColor(document.getElementById('colorPicker').value);
  };
  window.colorFromHex = function() {
    let h = document.getElementById('colorHex').value.trim();
    if (/^[0-9a-fA-F]{6}$/.test(h)) h = '#' + h;
    if (/^#[0-9a-fA-F]{6}$/.test(h)) setColor(h);
  };
  window.colorFromRgb = function() {
    const m = document.getElementById('colorRgb').value.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
    if (m) {
      const hex = '#' + [m[1],m[2],m[3]].map(x => parseInt(x).toString(16).padStart(2,'0')).join('');
      setColor(hex);
    }
  };
  window.colorFromHsl = function() {
    const m = document.getElementById('colorHsl').value.match(/hsl\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*\)/);
    if (m) {
      const h = parseInt(m[1])/360, s = parseInt(m[2])/100, l = parseInt(m[3])/100;
      let r, g, b;
      if (s === 0) { r = g = b = l; }
      else {
        const hue2rgb = (p,q,t) => { if(t<0)t+=1; if(t>1)t-=1; if(t<1/6)return p+(q-p)*6*t; if(t<1/2)return q; if(t<2/3)return p+(q-p)*(2/3-t)*6; return p; };
        const q = l < 0.5 ? l*(1+s) : l+s-l*s;
        const p = 2*l - q;
        r = hue2rgb(p,q,h+1/3);
        g = hue2rgb(p,q,h);
        b = hue2rgb(p,q,h-1/3);
      }
      const hex = '#' + [r,g,b].map(x => Math.round(x*255).toString(16).padStart(2,'0')).join('');
      setColor(hex);
    }
  };
});
