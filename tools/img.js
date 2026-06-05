registerTool('img', function(container) {
  makeToolPage(container, '图片压缩', 'file', '图片压缩', `
    <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">上传图片，调整质量，下载压缩后的文件。纯本地处理，不上传服务器。</p>
    <div style="border:2px dashed var(--border);border-radius:var(--radius);padding:40px;text-align:center;margin-bottom:16px;cursor:pointer;"
         onclick="document.getElementById('imgFile').click()" id="imgDropZone">
      <p style="font-size:24px;margin-bottom:8px;">📁</p>
      <p>点击上传或拖拽图片到此处</p>
      <p style="font-size:12px;color:var(--text-secondary);">支持 PNG / JPEG / WebP</p>
      <input type="file" id="imgFile" accept="image/*" onchange="loadImage()" style="display:none;">
    </div>
    <div id="imgPreview" style="display:none;margin-bottom:16px;">
      <div style="display:flex;gap:16px;flex-wrap:wrap;">
        <div style="flex:1;min-width:200px;">
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">原图</p>
          <img id="imgOriginal" style="max-width:100%;max-height:300px;border:1px solid var(--border);border-radius:var(--radius);">
          <p style="font-size:11px;color:var(--text-secondary);" id="imgOriginalSize"></p>
        </div>
        <div style="flex:1;min-width:200px;">
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">压缩后</p>
          <img id="imgCompressed" style="max-width:100%;max-height:300px;border:1px solid var(--border);border-radius:var(--radius);">
          <p style="font-size:11px;color:var(--text-secondary);" id="imgCompressedSize"></p>
        </div>
      </div>
      <div style="margin-top:12px;display:flex;align-items:center;gap:12px;">
        <label style="font-size:13px;">质量：</label>
        <input type="range" id="imgQuality" min="10" max="100" value="80" oninput="compressImage()" style="flex:1;">
        <span id="imgQualityLabel" style="font-size:13px;">80%</span>
        <button class="btn btn-primary" onclick="downloadImage()">下载</button>
      </div>
    </div>
  `);

  let originalFile = null, compressedBlob = null;

  window.loadImage = function() {
    const file = document.getElementById('imgFile').files[0];
    if (!file) return;
    originalFile = file;
    document.getElementById('imgOriginalSize').textContent = '大小：' + formatSize(file.size);
    document.getElementById('imgPreview').style.display = 'block';
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById('imgOriginal').src = e.target.result;
      compressImage();
    };
    reader.readAsDataURL(file);
  };

  window.compressImage = function() {
    if (!originalFile) return;
    const quality = parseInt(document.getElementById('imgQuality').value) / 100;
    document.getElementById('imgQualityLabel').textContent = Math.round(quality * 100) + '%';
    const img = new Image();
    img.onload = function() {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(function(blob) {
        compressedBlob = blob;
        document.getElementById('imgCompressed').src = URL.createObjectURL(blob);
        document.getElementById('imgCompressedSize').textContent = '大小：' + formatSize(blob.size);
      }, originalFile.type, quality);
    };
    img.src = document.getElementById('imgOriginal').src;
  };

  window.downloadImage = function() {
    if (!compressedBlob) return;
    const url = URL.createObjectURL(compressedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'compressed_' + (originalFile?.name || 'image');
    a.click();
    URL.revokeObjectURL(url);
  };

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(1) + ' MB';
  }

  const dropZone = document.getElementById('imgDropZone');
  if (dropZone) {
    dropZone.addEventListener('dragover', e => { e.preventDefault(); });
    dropZone.addEventListener('drop', e => {
      e.preventDefault();
      document.getElementById('imgFile').files = e.dataTransfer.files;
      loadImage();
    });
  }
});
