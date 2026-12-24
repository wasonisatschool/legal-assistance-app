// checked: true 的步驟已對照官方頁面（勞動事件法頁面所列修正日期：民國 112-12-15）。
// 其他步驟是一般建議，只附官方窗口，畫面上會分開標示。更新內容時請一併更新 CHECKED。
const LAF = { name: '法律扶助基金會', url: 'https://www.laf.org.tw/' };
export const CHECKED = '2026-12-24';
export const guides = {
  labor: { label: '勞資糾紛', steps: [
    { title: '向地方主管機關申請調解', checked: true, body: '向勞務提供地的直轄市或縣（市）主管機關提出調解申請書。可以選擇由主管機關指派調解人，或組成調解委員會。', source: { name: '勞資爭議調解（勞動部）', url: 'https://www.mol.gov.tw/1607/28162/28296/28410/28412/' } },
    { title: '法院勞動調解', checked: true, body: '勞動事件原則上起訴前要先經法院勞動調解，法律另有例外。標的金額或價額在新臺幣 50 萬元以下時，可以在書記官面前以言詞聲請。', source: { name: '勞動事件法第 16、18 條', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0010064' } },
    { title: '準備事實與證據', checked: true, body: '除有特別情事外，調解應在 3 個月內、3 次期日內終結。事實和證據原則上要在第 2 次期日終結前提出，所以要及早整理。', source: { name: '勞動事件法第 24 條', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0010064' } },
    { title: '調解不成立', checked: true, body: '調解不成立時，除聲請人在 10 日內表示反對，訴訟程序會接著進行。收到法院提出的適當方案後，異議期間是 10 日。', source: { name: '勞動事件法第 29 條', url: 'https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=B0010064' } } ] },
  account: { label: '帳戶被列為警示或人頭帳戶', steps: [
    { title: '確認狀況並保留紀錄', body: '向開戶銀行或警察機關確認帳戶狀態。保留對話、交易明細和任何公文，不要刪除。', source: { name: '165 全民防騙網', url: 'https://165.npa.gov.tw/' } },
    { title: '取得法律協助', body: '收到警方或檢察官通知時，建議先與律師討論再說明案情。', source: LAF } ] },
  fraud: { label: '遭到詐騙', steps: [
    { title: '立即報案並通知銀行', body: '撥打 165 或前往警察機關報案，並通知匯款銀行。保留轉帳紀錄、對話和網址。', source: { name: '165 全民防騙網', url: 'https://165.npa.gov.tw/' } },
    { title: '評估後續求償', body: '是否提告或求償要看個案證據，可以預約法律諮詢。', source: LAF } ] },
  civil: { label: '民事糾紛', steps: [{ title: '整理事實後諮詢', body: '把時間、金額、契約和往來紀錄整理成時間軸，再向律師諮詢適合的處理方式。', source: LAF }] },
  criminal: { label: '刑事案件', steps: [{ title: '儘早找律師', body: '收到通知書或傳票時，記下日期和案號，並儘快聯絡律師。', source: LAF }] },
  family: { label: '家事案件', steps: [{ title: '整理文件後諮詢', body: '準備戶籍、財產和子女照顧的相關資料，再與律師討論。若有立即危險，請撥打 110 或 113。', source: LAF }] },
  other: { label: '其他', steps: [{ title: '先做法律諮詢', body: '不確定屬於哪一類時，先預約法律諮詢，釐清問題性質。', source: LAF }] },
};
export const official = [
  { name: '法扶全國專線 412-8518', note: '市話直撥，手機加 02', url: 'https://www.laf.org.tw/' },
  { name: '法扶線上預約', note: '預約法律諮詢或申請法扶律師', url: 'https://legal-advice.laf.org.tw/' },
  { name: '法務部律師查詢系統', note: '查證律師資格與懲戒紀錄', url: 'https://lawyerbc.moj.gov.tw/' },
  { name: '165 全民防騙網', note: '詐騙報案與諮詢', url: 'https://165.npa.gov.tw/' },
];
