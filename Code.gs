/**
 * Thám tử dữ liệu – nhận kết quả học sinh vào Google Sheet.
 * Cách dùng: mở Google Sheet > Tiện ích mở rộng > Apps Script > dán toàn bộ file này > Triển khai thành Ứng dụng web.
 */
const SHEET = 'KetQua';
const HEAD = ['Thời gian', 'Họ tên', 'Lớp', 'Vòng chơi', 'Cấp', 'Kết quả', 'Chính xác (%)', 'XP vòng', 'Tổng XP', 'Hạng', 'Số phút', 'Kĩ năng còn sai'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#d7ffb8');
  }
  return sh;
}

const clip = (v, n) => String(v == null ? '' : v).replace(/^[=+\-@]/, "'$&").slice(0, n);

function saveResult(r) {
  r = r || {};
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([
      new Date(), clip(r.name, 60), clip(r.cls, 20), clip(r.round, 60), Number(r.level) || 1,
      clip(r.passed, 20), Number(r.acc) || 0, Number(r.xp) || 0, Number(r.total) || 0,
      clip(r.league, 20), Number(r.minutes) || 0, clip((r.wrong || []).join('; '), 300)
    ]);
  } finally {
    lock.releaseLock();
  }
  return true;
}

function getBoard(cls) {
  const rows = sheet_().getDataRange().getValues().slice(1);
  const best = {};
  rows.forEach(r => {
    if (cls && String(r[2]).trim().toLowerCase() !== String(cls).trim().toLowerCase()) return;
    const name = String(r[1]);
    best[name] = Math.max(best[name] || 0, Number(r[8]) || 0);
  });
  return Object.keys(best).map(n => ({ name: n, xp: best[n] }))
    .sort((a, b) => b.xp - a.xp).slice(0, 40);
}

// Trang GitHub gửi kết quả bằng POST
function doPost(e) {
  try { saveResult(JSON.parse(e.postData.contents)); } catch (err) {}
  return ContentService.createTextOutput('ok');
}

// ?action=board&cls=7A1 trả bảng xếp hạng; không có action thì mở luôn trò chơi (nếu có file index.html trong dự án)
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'board') {
    return ContentService.createTextOutput(JSON.stringify(getBoard(p.cls || '')))
      .setMimeType(ContentService.MimeType.JSON);
  }
  try {
    return HtmlService.createHtmlOutputFromFile('index')
      .setTitle('Thám tử dữ liệu')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  } catch (err) {
    return ContentService.createTextOutput('Máy chủ kết quả Thám tử dữ liệu đang chạy.');
  }
}
