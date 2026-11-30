/**
 * code2system Q&A -> Google Sheet 자동 저장
 * 시트: https://docs.google.com/spreadsheets/d/1r0fQLcRfEnMBrjPEt744V7LXUA6_fJKaBrDzfFvXkvg/edit
 *
 * 배포: 배포 > 새 배포 > 유형 "웹 앱"
 *   - 다음 사용자 인증 정보로 실행: 나
 *   - 액세스 권한이 있는 사용자: 모든 사용자
 */
var SHEET_ID = '1r0fQLcRfEnMBrjPEt744V7LXUA6_fJKaBrDzfFvXkvg';
var HEADERS = ['등록 시각', '작성자 (닉네임)', '질문 내용', '공감(좋아요) 수', '답변 상태'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var text = String(data.text || '').slice(0, 1000);
    if (!text) return out_({ ok: false, error: 'empty' });

    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    var ts = data.timestamp ? new Date(Number(data.timestamp)) : new Date();
    sheet.appendRow([
      Utilities.formatDate(ts, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss'),
      String(data.author || '익명의 청중').slice(0, 50),
      text,
      0,
      '대기'
    ]);
    return out_({ ok: true });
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
