// =====================================================
//  樣式設定（要換配色只要改這裡）
//  注意：題目內容放在 data-q='...' 裡，樣式中不可出現單引號
// =====================================================
const FONT = 'font-family: Microsoft JhengHei, PingFang TC, Noto Sans TC, sans-serif;';
const MONO = 'font-family: Consolas, Menlo, Courier New, monospace;';

// 題首：題號徽章 + 題目名稱
const qHeader = (no, name, tag) => `
<div style="${FONT} background: linear-gradient(135deg, #4a5d85, #66709a); color: #fff; padding: 16px 20px; border-radius: 12px; margin-bottom: 14px; box-shadow: 0 3px 10px rgba(60,70,100,0.18);">
<span style="display: inline-block; background: #fff; color: #4a5d85; font-weight: bold; border-radius: 999px; padding: 2px 12px; margin-right: 10px; font-size: 15px; vertical-align: middle;">第 ${no} 題</span>
<span style="font-size: 24px; font-weight: bold; letter-spacing: 2px; vertical-align: middle;">${name}</span>
${tag ? `<span style="display: inline-block; float: right; margin-top: 4px; background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.65); border-radius: 999px; padding: 2px 12px; font-size: 14px; font-weight: bold;">${tag}</span>` : ``}
</div>`;

// 題目描述卡片
const desc = (html) => `
<div style="${FONT} font-size: 17px; line-height: 1.85; color: #1f2937; background: #ffffff; border: 1px solid #e5e7eb; border-left: 6px solid #7d8bb0; border-radius: 10px; padding: 14px 18px; margin-bottom: 18px;">
<div style="color: #4a5d85; font-weight: bold; font-size: 18px; margin-bottom: 6px;">📘 題目描述</div>
${html}
</div>`;

// 範例：輸入（藍）｜輸出（綠）＋ 說明（黃）
// data 只放在最後一個範例（隱藏列）：正式評分用測資與配分，格式 {"data": [["輸入;…;輸出", 配分1~3], ...]}
// 評分測資不可與範例相同
const sample = (i, input, output, explain, data) => `
<table style="${FONT} width: 100%; border-collapse: separate; border-spacing: 0; border: 2px solid #c7d2fe; border-radius: 10px; overflow: hidden; margin-bottom: 18px; font-size: 16px; background: #fff;">
<tr>
<td colspan="2" style="background: #eef2ff; color: #3730a3; font-weight: bold; font-size: 17px; padding: 8px 14px; border-bottom: 1px solid #c7d2fe;">🧪 範例 ${i}</td>
</tr>
<tr>
<td style="width: 50%; vertical-align: top; padding: 0; border-right: 1px solid #c7d2fe; background: #eff6ff;">
<div style="background: #3b82f6; color: #fff; padding: 4px 12px; font-weight: bold; font-size: 14px;">▶ 輸入</div>
<div style="${MONO} background: #eff6ff; color: #1e3a8a; padding: 10px 14px; line-height: 1.7; font-size: 17px;">${input}</div>
</td>
<td style="width: 50%; vertical-align: top; padding: 0; background: #ecfdf5;">
<div style="background: #10b981; color: #fff; padding: 4px 12px; font-weight: bold; font-size: 14px;">◀ 輸出</div>
<div style="${MONO} background: #ecfdf5; color: #065f46; padding: 10px 14px; line-height: 1.7; font-size: 17px;">${output}</div>
</td>
</tr>
${explain ? `<tr>
<td colspan="2" style="background: #fffbeb; border-top: 1px solid #c7d2fe; padding: 10px 14px; line-height: 1.85; color: #78350f;">
<b style="color: #b45309;">💡 說明</b><br>
${explain}
</td>
</tr>` : ''}
${data ? `<tr>
<td colspan="2" style="display:none">
${data}
</td>
</tr>` : ''}
</table>`;

// 題目描述中的「輸入說明／輸出說明」標籤
const LBL_IN = 'style="display: inline-block; background: #3b82f6; color: #fff; font-weight: bold; font-size: 14px; border-radius: 6px; padding: 1px 8px; margin-right: 6px;"';
const LBL_OUT = 'style="display: inline-block; background: #10b981; color: #fff; font-weight: bold; font-size: 14px; border-radius: 6px; padding: 1px 8px; margin-right: 6px;"';

// 題目內的小表格（例如短片場次表）
const TH = 'style="background: #7d8bb0; color: #fff; padding: 6px 14px; border: 1px solid #c7d2fe; text-align: center;"';
const TD = 'style="padding: 5px 14px; border: 1px solid #c7d2fe; text-align: center;"';
const TD_HL = 'style="padding: 5px 14px; border: 1px solid #c7d2fe; text-align: center; background: #fef3c7; font-weight: bold; color: #b45309;"';

// 題目列表的按鈕
// 按鈕維持原本瀏覽器預設外觀，只加上置中（用 !important 蓋過系統 CSS 對按鈕位置的設定）
// 尺寸由 CSS 的 .test-button 控制（createFunction.css）；這裡設成行內排列，並防止系統 CSS 改變按鈕位置
const BTN_STYLE = 'display:inline-block !important; float:none !important; position:static !important; left:auto !important; right:auto !important; transform:none !important; box-sizing:border-box !important;';
// 每格都明確設定四邊框線，避免系統原本的 CSS（黑色直線）混進來
const CELL = 'padding: 10px 16px; text-align: center; vertical-align: middle; border: 0; color: #374151; background: #fff;';
// 欄位樣式：btn = 按鈕欄（匯入題目按鈕）（固定寬度、不換行），first = 最左欄（不加左框線）
const LIST_TH = (btn, first) => `style="${CELL} background: #eef1f7; color: #3a4a6b; font-weight: bold; ${btn ? 'width: 160px !important; min-width: 160px !important; white-space: nowrap; padding-left: 12px !important; padding-right: 12px !important; box-sizing: border-box !important;' : ''} ${first ? '' : 'border-left: 1px solid #dde2ec;'}"`;
const LIST_TD = (btn, first) => `style="${CELL} border-top: 1px solid #e5e8ef; ${btn ? 'width: 160px !important; min-width: 160px !important; white-space: nowrap; padding-left: 12px !important; padding-right: 12px !important; box-sizing: border-box !important;' : ''} ${first ? '' : 'border-left: 1px solid #e5e8ef;'}"`;
const ONCLICK = `window.selectExamQuestion(this);`;

// =====================================================
//  匯入題目按鈕
//  按鈕上的 data-no（題號）、data-name（題目名稱）會在點選時由
//  index.js 的 selectExamQuestion(this) 寫入全域變數 examQuestionNo / examQuestionName
// =====================================================
const ICON_IMPORT  = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAvCAYAAACc5fiSAAACuUlEQVR42u3Zb0gTYRwH8O/dhGyjV1lbTjM7XTQ5rZDQykGpkRFFwSgGaUQYkYhhQpgvgnyZERVGvYhcmIFaiIQpDvRQZw3BLf/UZOZaWUJv1LWsF7vetDDZblue3tO436txz3PHhx+/53fP7gHkkCO2gwo1kFls2A5AI6Htp8PM9UcMzyw25AK4BWA3AYmdB3DHYeauLh1QLEFnJyZoXs37vFpCKmINgDx1Vop6xu5+sXiAXjLRNP31C3H1rIpXXsgsNuQLwTNIXIjfFnwAsHfxtTihGxpq7mJHOisJ9n5bA+qfPQw5Tv+v7VCGr3bEifUgbtgK16f3gnPysw3YrE4iCz7udgouJgDYqWNFg8s1LsNleCy1Qz/P4+VgN2of3QzsIyKKktqyP79ZRo/r564gNTFl9TJOUxQO5RSguuQSVPHKqO9nGT2una36Z/SySoWmKBzOLYwaH0CnJW2VrsZpikJRTj4umy5GhGcZPapPVywbLcriVNAKHMsrCosPoPWp28jpKuHwYqNFbYcBfLmx9C+8LplBlalMVLSom6wA3njgKADgdvMDaDdsQs2ZSmSlZZC7rQ2G1yUzK4JeEXgAf6rguPzKjzrjN5rqsW6tKuS4Ml6JipPnkbwxuu9H3bZetPa0C84J931HEP7GNRYWYSo8ERXcz/OY+DiJgRGbtKUyOvUOfp6PeL7X58WEZ1L6Gm/v64T784eIs83ZrbAMcdLDnR4XHnc2Y9Y7F3bu2yknnnY/J6cdtva0w7fgQ7mxFIkJmqCZfj02hLqmejg9LrL6eMegBQMjNhzZcxD7d+0Do92C7z8WMD7lRFtfB7hhK7kvoFnvHBq7WtDY1SL/54x5+CiJyN/b5H4h+JNgXQHSn0jcc5g5S8jDqxm7e1qZvr4LAAtAS8ipW53DzFUiVs455Vjt+AXUONVRZTT++QAAAABJRU5ErkJggg==';
const IMPORT_BTN_STYLE = 'display:inline-flex !important; align-items:center; justify-content:center; gap:8px; float:none !important; position:static !important; transform:none !important; box-sizing:border-box !important; width:auto !important; min-width:120px; height:52px !important; padding:6px 16px !important; margin:2px !important; font-size:17px; font-weight:bold; cursor:pointer; vertical-align:middle;';
const IMPORT_IMG_STYLE = 'width:34px; height:34px; object-fit:contain; display:block; pointer-events:none;';
const answerMsg = (key, def) => (typeof Blockly !== 'undefined' && Blockly.Msg && Blockly.Msg[key]) || def;

// =====================================================
//  題目列表
// =====================================================
let contest = `
<table id="importQuestionTable" style="${FONT} border-collapse: separate; border-spacing: 0; table-layout: auto !important; border: 1px solid #d6dbe6; border-radius: 10px; overflow: hidden; font-size: 16px; background: #fff;">
<tbody>
<tr>
<td ${LIST_TH(false, true)}>序號</td>
<td ${LIST_TH(false, false)}>名稱</td>
<td ${LIST_TH(false, false)}>分類</td>
<td ${LIST_TH(true, false)}></td>
</tr>
`;



// ---------------- 第 1 題（基礎題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>1</td>
<td ${LIST_TD(false, false)}>校外教學買門票</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='1'
 data-name='校外教學買門票'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("1", `校外教學買門票`, `基礎題・7 分`)}
${desc(`
班上要去動物園校外教學，學生和老師的門票價錢不一樣。動物園有團體優惠：學生每滿 10 人，就有 1 位學生可以免費入場 (老師沒有優惠)。<br/>請設計程式，輸入學生人數、學生票價、老師人數和老師票價，輸出全班總共要付多少門票錢。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 4 個值：學生人數 (1 ~ 40 的整數)、學生票價 (0 ~ 500 的整數)、老師人數 (1 ~ 5 的整數)、老師票價 (0 ~ 500 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 1 個值：總共要付的門票錢。
`)}
${sample(1,
`25<br/>
100<br/>
2<br/>
150`,
`2600`,
`25 位學生有 2 位免費，只要付 23 位學生的票，再加上 2 位老師的票，共 2600 元。`)}
${sample(2,
`8<br/>
120<br/>
1<br/>
200`,
`1160`,
`學生不滿 10 人，沒有免費名額，共 1160 元。`,
`{"data": [["1;100;1;200;300", 1], ["35;250;4;400;9600", 1], ["12;60;1;0;660", 1], ["9;50;2;100;650", 2], ["30;80;3;120;2520", 2]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 2 題（基礎題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>2</td>
<td ${LIST_TD(false, false)}>舊書裝箱</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='2'
 data-name='舊書裝箱'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("2", `舊書裝箱`, `基礎題・7 分`)}
${desc(`
圖書館在整理舊書：每裝滿一箱需要固定的本數，不滿一箱的書先放回書架。裝滿的箱子要疊起來，每一疊放固定的箱數，不滿一疊的箱子先放在地上。<br/>請設計程式，輸入舊書的本數、每箱裝幾本、每疊放幾箱，輸出可以裝滿幾箱、可以疊成幾疊，以及要放回書架的書有幾本。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 3 個值：舊書的本數 (0 ~ 1000 的整數)、每箱裝幾本 (1 ~ 20 的整數)、每疊放幾箱 (1 ~ 10 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 3 個值：裝滿的箱數、疊成的疊數、放回書架的本數。
`)}
${sample(1,
`50<br/>
6<br/>
3`,
`8<br/>
2<br/>
2`,
`可以裝滿 8 箱，剩 2 本放回書架；8 箱可以疊成 2 疊。`)}
${sample(2,
`35<br/>
5<br/>
7`,
`7<br/>
1<br/>
0`,
`剛好裝滿 7 箱，沒有書要放回書架；7 箱疊成 1 疊。`,
`{"data": [["11;12;3;0;0;11", 1], ["240;10;6;24;4;0", 1], ["999;7;5;142;28;5", 1], ["0;5;2;0;0;0", 2], ["100;1;10;100;10;0", 2]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 3 題（基礎題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>3</td>
<td ${LIST_TD(false, false)}>跳繩獎章</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='3'
 data-name='跳繩獎章'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("3", `跳繩獎章`, `基礎題・7 分`)}
${desc(`
學校舉辦一分鐘跳繩檢測，依照跳的下數頒發獎章：<br/>不到 60 下：加油章；60 下 ~ 99 下：銅牌；100 下 ~ 139 下：銀牌；140 下 (含) 以上：金牌。<br/>請設計程式，輸入一位同學一分鐘跳繩的下數，輸出他得到的獎章。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 1 個值：一分鐘跳繩的下數 (0 ~ 300 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 1 個值：獎章名稱 (加油章、銅牌、銀牌或金牌)。
`)}
${sample(1,
`75`,
`銅牌`,
`75 下在 60 ~ 99 下之間，得到銅牌。`)}
${sample(2,
`150`,
`金牌`,
`150 下達到 140 下以上，得到金牌。`,
`{"data": [["59;加油章", 1], ["100;銀牌", 1], ["0;加油章", 1], ["99;銅牌", 2], ["140;金牌", 2]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 4 題（基礎題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>4</td>
<td ${LIST_TD(false, false)}>午餐水果輪流吃</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='4'
 data-name='午餐水果輪流吃'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("4", `午餐水果輪流吃`, `基礎題・7 分`)}
${desc(`
學校營養午餐的水果每天輪流供應，順序是：蘋果、香蕉、芭樂、橘子，吃完橘子後又從蘋果開始，一直重複下去。開學第 1 天吃蘋果，第 2 天吃香蕉……<br/>請設計程式，輸入開學後的第幾天 (只算有供應午餐的日子)，輸出那一天吃的水果。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 1 個值：開學後的第幾天 (1 ~ 200 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 1 個值：那一天的水果名稱 (蘋果、香蕉、芭樂或橘子)。
`)}
${sample(1,
`2`,
`香蕉`,
`第 2 天吃香蕉。`)}
${sample(2,
`7`,
`芭樂`,
`第 5 天又從蘋果開始，第 7 天吃芭樂。`,
`{"data": [["1;蘋果", 1], ["6;香蕉", 1], ["103;芭樂", 1], ["4;橘子", 2], ["200;橘子", 2]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 5 題（進階題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>5</td>
<td ${LIST_TD(false, false)}>投籃冠軍</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='5'
 data-name='投籃冠軍'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("5", `投籃冠軍`, `進階題・14 分`)}
${desc(`
體育課舉行投籃比賽，老師依照座號順序，記下每位同學投進的球數。投進最多球的同學都是冠軍，可能有好幾位同學並列冠軍。<br/>請設計程式，先輸入同學人數，再依座號順序輸入每位同學投進的球數，輸出冠軍投進幾球、有幾位同學並列冠軍，以及冠軍中座號最小的是幾號。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入多個值：第 1 個值是同學人數 (1 ~ 30 的整數)，接著依座號順序輸入每位同學投進的球數 (0 ~ 10 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>全部輸入完畢後，依序輸出 3 個值：最多的進球數、並列冠軍的人數、冠軍中最小的座號。
`)}
${sample(1,
`5<br/>
4<br/>
6<br/>
2<br/>
6<br/>
5`,
`6<br/>
2<br/>
2`,
`最多進 6 球，2 號和 4 號並列冠軍，共 2 位，最小的座號是 2 號。`)}
${sample(2,
`3<br/>
1<br/>
3<br/>
2`,
`3<br/>
1<br/>
2`,
`最多進 3 球，只有 2 號 1 位冠軍。`,
`{"data": [["1;0;0;1;1", 2], ["6;9;8;7;6;5;4;9;1;1", 2], ["7;5;6;1;8;3;10;10;10;2;6", 2], ["5;3;3;3;3;3;3;5;1", 2], ["6;0;0;0;0;0;1;1;1;6", 3], ["8;2;7;7;1;7;0;6;7;7;4;2", 3]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 6 題（進階題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>6</td>
<td ${LIST_TD(false, false)}>閱讀打卡</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='6'
 data-name='閱讀打卡'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("6", `閱讀打卡`, `進階題・14 分`)}
${desc(`
班上推行每日閱讀打卡：一天讀了 20 頁 (含) 以上，那天就算打卡成功。<br/>請設計程式，先輸入天數，再依序輸入每天讀的頁數，輸出打卡成功的天數，以及最長連續打卡成功幾天。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入多個值：第 1 個值是天數 (1 ~ 30 的整數)，接著依序輸入每天讀的頁數 (0 ~ 100 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>全部輸入完畢後，依序輸出 2 個值：打卡成功的天數、最長連續打卡成功的天數。
`)}
${sample(1,
`5<br/>
25<br/>
30<br/>
10<br/>
22<br/>
40`,
`4<br/>
2`,
`第 1、2、4、5 天打卡成功，共 4 天；第 1、2 天和第 4、5 天各連續 2 天，最長 2 天。`)}
${sample(2,
`4<br/>
5<br/>
21<br/>
8<br/>
20`,
`2<br/>
1`,
`第 2、4 天打卡成功，共 2 天；沒有連續，最長 1 天。`,
`{"data": [["1;20;1;1", 2], ["5;19;0;5;10;19;0;0", 2], ["7;20;30;0;25;25;25;1;5;3", 2], ["6;50;50;0;50;50;50;5;3", 2], ["8;20;20;20;20;1;20;20;20;7;4", 3], ["6;100;0;100;0;100;0;3;1", 3]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 7 題（進階題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>7</td>
<td ${LIST_TD(false, false)}>找零錢</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='7'
 data-name='找零錢'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("7", `找零錢`, `進階題・14 分`)}
${desc(`
福利社找零錢時只用 50 元、10 元、5 元、1 元硬幣，而且要讓找零的硬幣總數最少。<br/>請設計程式，輸入商品價錢和付的錢，輸出找零時 50 元、10 元、5 元、1 元硬幣各要幾枚。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 2 個值：商品價錢 (1 ~ 500 的整數)、付的錢 (不少於商品價錢，最多 1000 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 4 個值：50 元、10 元、5 元、1 元硬幣的枚數。
`)}
${sample(1,
`75<br/>
200`,
`2<br/>
2<br/>
1<br/>
0`,
`要找 125 元：2 枚 50 元、2 枚 10 元、1 枚 5 元。`)}
${sample(2,
`8<br/>
20`,
`0<br/>
1<br/>
0<br/>
2`,
`要找 12 元：1 枚 10 元、2 枚 1 元。`,
`{"data": [["35;100;1;1;1;0", 2], ["100;100;0;0;0;0", 2], ["499;500;0;0;0;1", 2], ["1;1000;19;4;1;4", 2], ["12;50;0;3;1;3", 3], ["44;100;1;0;1;1", 3]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 8 題（進階題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>8</td>
<td ${LIST_TD(false, false)}>數字的祕密</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='8'
 data-name='數字的祕密'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("8", `數字的祕密`, `進階題・14 分`)}
${desc(`
數學課在研究數字的每一位。例如 2026 是 4 位數，每一位的數字是 2、0、2、6。<br/>請設計程式，輸入一個正整數，輸出它是幾位數、每一位數字加起來的和，以及每一位數字中最大的數字。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 1 個值：一個正整數 (1 ~ 999999 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 3 個值：位數、每一位數字的和、最大的數字。
`)}
${sample(1,
`2026`,
`4<br/>
10<br/>
6`,
`2026 是 4 位數，2 + 0 + 2 + 6 = 10，最大的數字是 6。`)}
${sample(2,
`58`,
`2<br/>
13<br/>
8`,
`58 是 2 位數，數字和是 13，最大的數字是 8。`,
`{"data": [["7;1;7;7", 2], ["1000;4;1;1", 2], ["999999;6;54;9", 2], ["90807;5;24;9", 2], ["10;2;1;1", 3], ["123450;6;15;5", 3]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 9 題（挑戰題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>9</td>
<td ${LIST_TD(false, false)}>男女混合分組</td>
<td ${LIST_TD(false, false)}>挑戰題（18 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='9'
 data-name='男女混合分組'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("9", `男女混合分組`, `挑戰題・18 分`)}
${desc(`
體育課要把全班分成幾組，規定每一組的男生人數都一樣、女生人數也都一樣，而且所有人都要分到組裡。<br/>在符合規定的分法中，老師想要分成最多組。請設計程式，輸入男生和女生的人數，輸出最多可以分成幾組，以及每組有幾位男生、幾位女生。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 2 個值：男生人數 (1 ~ 500 的整數)、女生人數 (1 ~ 500 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 3 個值：最多的組數、每組的男生人數、每組的女生人數。
`)}
${sample(1,
`8<br/>
12`,
`4<br/>
2<br/>
3`,
`最多分成 4 組，每組 2 位男生、3 位女生。`)}
${sample(2,
`15<br/>
25`,
`5<br/>
3<br/>
5`,
`最多分成 5 組，每組 3 位男生、5 位女生。`,
`{"data": [["12;18;6;2;3", 3], ["7;7;7;1;1", 3], ["13;17;1;13;17", 3], ["20;100;20;1;5", 3], ["1;500;1;1;500", 3], ["360;480;120;3;4", 3]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

// ---------------- 第 10 題（挑戰題）----------------
contest += `
<tr>
<td ${LIST_TD(false, true)}>10</td>
<td ${LIST_TD(false, false)}>迴文數</td>
<td ${LIST_TD(false, false)}>挑戰題（18 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='10'
 data-name='迴文數'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("10", `迴文數`, `挑戰題・18 分`)}
${desc(`
一個正整數從左邊讀和從右邊讀都一樣，就叫做迴文數，例如 7、11、121、2992。<br/>請設計程式，輸入兩個正整數 L 和 R，輸出從 L 到 R (包含 L 和 R) 之間共有幾個迴文數，以及其中最大的迴文數。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 2 個值：L、R (1 ≤ L ≤ R ≤ 3000 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 2 個值：迴文數的個數、最大的迴文數 (沒有迴文數時輸出 0)。
`)}
${sample(1,
`1<br/>
30`,
`11<br/>
22`,
`1 ~ 9 都是迴文數，還有 11、22，共 11 個，最大的是 22。`)}
${sample(2,
`120<br/>
140`,
`2<br/>
131`,
`迴文數有 121、131，共 2 個，最大的是 131。`,
`{"data": [["1;9;9;9", 3], ["10;20;1;11", 3], ["12;21;0;0", 3], ["100;200;10;191", 3], ["1;3000;128;2992", 3], ["2992;3000;1;2992", 3]]}`)}
'
 onclick='${ONCLICK}'><img src="${ICON_IMPORT}" alt="Import" style="${IMPORT_IMG_STYLE}"><span>${answerMsg('IMPORT_QUESTION_BUTTON', '匯入題目')}</span>
</button></span>
</td>
</tr>
`;

contest += `
</tbody>
</table>
`;
