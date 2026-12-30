(function() {
  // Lấy tên miền Google Drive chuẩn từ biến cấu hình gốc
  const driveOrigin = new URL(window.TOM_CONFIG.moreProjects).origin;

  // Danh sách các file PDF của bạn
  const MORE_FILES = [
    { 
      name: "Digital Strategy.pdf", 
      id: "1vADFaRRNDTHOBAvHSB-Ase09-sWSp9RQ" 
    },
    { 
      name: "Zéro_Brand Guideline.pdf", 
      id: "1F59LKY5lxPEhF17NoFZAoYVzseWekiSc" 
    },
    { 
      name: "Zéro_Logo Guideline.pdf", 
      id: "1_LOYVgih0LdtV_6gJGMKRrRnXRGyn1Qf" 
    }
  ];

  let activeGrid = null;
  let activeIframe = null;

  function hideOpenInNewTab(container) {
    if (!container) return;
    container.querySelectorAll('a, button').forEach(el => {
      const text = (el.innerText || '').toLowerCase();
      if (text.includes('open in new tab')) {
        el.style.display = 'none';
      }
    });
  }

  function replaceDriveFolder(iframe) {
    if (iframe.dataset.customized) return;
    iframe.dataset.customized = "true";

    const parent = iframe.parentElement;
    parent.style.position = "relative";

    // Ẩn nút "Open in new tab" trong khung popup này
    hideOpenInNewTab(parent);
    if (parent.parentElement) {
      hideOpenInNewTab(parent.parentElement);
    }

    // Tạo lưới file bắt đầu từ top: 68px để chừa chỗ cho nút "X" ở góc phải
    const grid = document.createElement('div');
    grid.style.cssText = "position:absolute; top:68px; left:0; right:0; bottom:0; background:#ffffff; padding:12px 44px 32px 44px; overflow-y:auto; display:flex; flex-wrap:wrap; gap:32px; align-items:flex-end; align-content:flex-start; font-family:system-ui, -apple-system, sans-serif; z-index:5;";

    activeGrid = grid;
    activeIframe = iframe;

    MORE_FILES.forEach(file => {
      const card = document.createElement('div');
      card.style.cssText = "width:165px; cursor:pointer; display:flex; flex-direction:column; align-items:center; transition:transform 0.2s ease;";
      card.onmouseover = () => card.style.transform = "translateY(-4px)";
      card.onmouseout = () => card.style.transform = "translateY(0)";

      const thumbUrl = `${driveOrigin}/thumbnail?id=${file.id}&sz=w400`;

      card.innerHTML = `
        <div style="width:100%; border-radius:6px; overflow:hidden; box-shadow:0 4px 12px rgba(0,0,0,0.12); border:1px solid #e2e8f0; background:#f8fafc; margin-bottom:10px;">
          <img src="${thumbUrl}" alt="${file.name}" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="width:100%; font-size:13px; color:#334155; text-align:center; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${file.name}">
          ${file.name}
        </div>
      `;

      // Bấm vào file -> Ẩn lưới file để hiện trình đọc PDF
      card.onclick = () => {
        grid.style.display = "none";
        iframe.contentWindow.location.replace(`${driveOrigin}/file/d/${file.id}/preview`);
      };

      grid.appendChild(card);
    });

    parent.appendChild(grid);
  }

  // Chặn nút X gốc khi đang xem file PDF để quay lại danh sách thay vì tắt hẳn popup
  document.addEventListener('click', function(e) {
    if (activeGrid && activeGrid.style.display === 'none' && document.body.contains(activeGrid)) {
      const btn = e.target.closest('button');
      if (btn && !activeGrid.contains(btn)) {
        const text = (btn.innerText || '').trim().toLowerCase();
        const aria = (btn.getAttribute('aria-label') || '').toLowerCase();
        if (text === '×' || text === 'x' || text === '✕' || aria.includes('close') || btn.querySelector('svg')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          activeIframe.contentWindow.location.replace("about:blank");
          activeGrid.style.display = "flex";
        }
      }
    }
  }, true);

  const observer = new MutationObserver(() => {
    document.querySelectorAll('iframe').forEach(iframe => {
      if (iframe.src && iframe.src.includes('1g2Z0wfGnvheYfuW-7Bppj5ke4AAm29Tt')) {
        replaceDriveFolder(iframe);
      }
    });
  });

  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
})();
