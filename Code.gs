/**
 * VCL Tự Thu — máy chủ nhỏ trên Apps Script
 * - ?a=search&q=...  : tìm video YouTube (cần bật dịch vụ "YouTube Data API v3" trong mục Dịch vụ)
 * - POST {kind:'file'} : lưu file WAV vào Drive / VCL TU THU / <phiên>
 * - POST {kind:'meta'} : lưu thong-tin.json + ghi 1 dòng vào sheet "VCL Tu Thu - don"
 * Dự án riêng, không dùng trigger nên không ăn hạn mức 90 phút trigger.
 */
const ROOT_NAME = 'VCL TU THU';

function doGet(e) {
  const a = (e.parameter.a || '');
  if (a === 'search') return json(search_(e.parameter.q || ''));
  return json({ok: true});
}

function search_(q) {
  q = String(q).trim().slice(0, 80);
  if (!q) return {items: []};
  const cache = CacheService.getScriptCache(), key = 'q_' + Utilities.base64EncodeWebSafe(q.toLowerCase()).slice(0, 200);
  const hit = cache.get(key);
  if (hit) return JSON.parse(hit);
  const r = YouTube.Search.list('snippet', {
    q: q + ' karaoke beat', type: 'video', maxResults: 10, videoEmbeddable: 'true', regionCode: 'VN'
  });
  const out = {items: (r.items || []).map(function (it) {
    return {id: it.id.videoId, title: it.snippet.title, channel: it.snippet.channelTitle,
            thumb: (it.snippet.thumbnails.medium || it.snippet.thumbnails.default).url};
  })};
  cache.put(key, JSON.stringify(out), 21600); // 6 giờ, đỡ tốn lượt tìm
  return out;
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const session = String(d.session || 'khong-ro').replace(/[^\w-]/g, '').slice(0, 40);
    const folder = sub_(root_(), session);
    if (d.kind === 'file') {
      const name = String(d.name || 'file.wav').replace(/[^\w.-]/g, '').slice(0, 60);
      folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), 'audio/wav', name));
      return json({ok: true});
    }
    if (d.kind === 'meta') {
      folder.createFile('thong-tin.json', JSON.stringify(d, null, 2), 'application/json');
      sheet_().appendRow([new Date(), d.name, "'" + d.phone, d.title, 'https://youtu.be/' + d.videoId,
                          (d.takes || []).length, folder.getUrl(), 'Mới']);
      return json({ok: true});
    }
    return json({ok: false, err: 'kind'});
  } catch (err) {
    return json({ok: false, err: String(err)});
  }
}

function root_() {
  const it = DriveApp.getFoldersByName(ROOT_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(ROOT_NAME);
}
function sub_(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}
function sheet_() {
  const p = PropertiesService.getScriptProperties();
  let id = p.getProperty('SHEET_ID'), ss;
  if (id) ss = SpreadsheetApp.openById(id);
  else {
    ss = SpreadsheetApp.create('VCL Tu Thu - don');
    ss.getSheets()[0].appendRow(['Thời gian', 'Tên', 'SĐT', 'Bài', 'Link', 'Số đoạn', 'Thư mục', 'Trạng thái']);
    DriveApp.getFileById(ss.getId()).moveTo(root_());
    p.setProperty('SHEET_ID', ss.getId());
  }
  return ss.getSheets()[0];
}
function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Chạy tay 1 lần trong trình soạn thảo để cấp quyền và thử tìm kiếm. */
function thuTimKiem() {
  Logger.log(JSON.stringify(search_('ngày đầu tiên')));
  Logger.log(root_().getUrl());
}
