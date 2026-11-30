/**
 * code2system Q&A -> Google Sheet 자동 저장
 * 시트: https://docs.google.com/spreadsheets/d/1r0fQLcRfEnMBrjPEt744V7LXUA6_fJKaBrDzfFvXkvg/edit
 *
 * 요청 형식 (POST, text/plain JSON):
 *   단건: { id, author, text, timestamp, likes? }
 *   일괄: { questions: [ {id, author, text, timestamp, likes?, answered?}, ... ] }
 * 같은 질문ID(F열)는 중복 저장하지 않습니다.
 */
var SHEET_ID = '1r0fQLcRfEnMBrjPEt744V7LXUA6_fJKaBrDzfFvXkvg';
var HEADERS = ['등록 시각', '작성자 (닉네임)', '질문 내용', '공감(좋아요) 수', '답변 상태', '질문ID'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var list = Array.isArray(data.questions) ? data.questions : [data];

    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    if (!sheet.getRange(1, 6).getValue()) sheet.getRange(1, 6).setValue('질문ID');

    var existing = {};
    var last = sheet.getLastRow();
    if (last > 1) {
      sheet.getRange(2, 6, last - 1, 1).getValues().forEach(function (r) {
        if (r[0]) existing[String(r[0])] = true;
      });
    }

    var rows = [];
    list.slice(0, 500).forEach(function (q) {
      var text = String((q && q.text) || '').slice(0, 1000);
      if (!text) return;
      var id = String(q.id || '');
      if (id && existing[id]) return;
      if (id) existing[id] = true;
      var ts = q.timestamp ? new Date(Number(q.timestamp)) : new Date();
      rows.push([
        Utilities.formatDate(ts, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss'),
        String(q.author || '익명의 청중').slice(0, 50),
        text,
        Number(q.likes) || 0,
        q.answered ? '답변완료' : '대기',
        id
      ]);
    });

    if (rows.length) {
      sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
    }
    return out_({ ok: true, added: rows.length, skipped: list.length - rows.length });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out_({ ok: true, service: 'code2system-qna' });
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
