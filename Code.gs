/**
 * Thám tử dữ liệu – nhận kết quả học sinh vào Google Sheet.
 *
 * CÁCH DÙNG
 * 1. Vào script.google.com > Dự án mới > xoá hết > dán toàn bộ file này > Lưu.
 * 2. Ở ô chọn hàm, chọn  caiDat  rồi bấm Chạy (cho phép quyền khi Google hỏi).
 *    Mã tự tạo Google Sheet "Kết quả Thám tử dữ liệu" trong Drive và in đường link ở Nhật ký thực thi.
 * 3. Triển khai > Tùy chọn triển khai mới > Ứng dụng web (Thực thi: Tôi; Truy cập: Bất kỳ ai).
 */
const SHEET = 'KetQua';
const FILE_NAME = 'Kết quả Thám tử dữ liệu';
const HEAD = ['Thời gian', 'Họ tên', 'Lớp', 'Vòng chơi', 'Cấp', 'Kết quả', 'Chính xác (%)', 'XP vòng', 'Tổng XP', 'Hạng', 'Số phút', 'Kĩ năng còn sai'];

// Tìm bảng tính: gắn sẵn với dự án > đã lưu ID > tự tạo mới
function book_() {
  const props = PropertiesService.getScriptProperties();
  let ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}
  if (!ss) {
    const id = props.getProperty('SHEET_ID');
    if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  }
  if (!ss) {
    ss = SpreadsheetApp.create(FILE_NAME);
    props.setProperty('SHEET_ID', ss.getId());
  }
  return ss;
}

function sheet_() {
  const ss = book_();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold').setBackground('#d7ffb8');
  }
  return sh;
}

// CHẠY HÀM NÀY MỘT LẦN: tạo bảng tính, ghi một dòng thử và in đường link
function caiDat() {
  saveResult({ name: 'Dòng thử (có thể xoá)', cls: '7A1', round: 'Kiểm tra cài đặt', level: 1, passed: 'Hoàn thành', acc: 100, xp: 0, total: 0, league: 'Đồng', minutes: 0, wrong: [] });
  const url = book_().getUrl();
  Logger.log('ĐÃ CÀI ĐẶT XONG. Mở bảng tính kết quả tại: ' + url);
  return url;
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
    if (String(r[3]) === 'Kiểm tra cài đặt') return;
    if (cls && String(r[2]).trim().toLowerCase() !== String(cls).trim().toLowerCase()) return;
    const name = String(r[1]);
    best[name] = Math.max(best[name] || 0, Number(r[8]) || 0);
  });
  return Object.keys(best).map(n => ({ name: n, xp: best[n] }))
    .sort((a, b) => b.xp - a.xp).slice(0, 40);
}

// Trang GitHub gửi kết quả bằng POST
function doPost(e) {
  try { saveResult(JSON.parse(e.postData.contents)); } catch (err) { console.error(err); }
  return ContentService.createTextOutput('ok');
}

// ?action=board&cls=7A1 trả bảng xếp hạng; không có action thì báo máy chủ đang chạy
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
