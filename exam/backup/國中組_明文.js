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
<td ${LIST_TD(false, false)}>畢業旅行租遊覽車</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='1'
 data-name='畢業旅行租遊覽車'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("1", `畢業旅行租遊覽車`, `基礎題・7 分`)}
${desc(`
九年級要搭遊覽車去畢業旅行。每輛遊覽車的座位數都一樣，每輛車都要留 1 個座位給隨車老師，其餘座位給學生坐。<br/>請設計程式，輸入學生人數和每輛車的座位數，輸出至少要租幾輛遊覽車，才能載完所有學生。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 2 個值：學生人數 (1 ~ 1000 的整數)、每輛車的座位數 (2 ~ 60 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 1 個值：至少需要租的車輛數。
`)}
${sample(1,
`45<br/>
30`,
`2`,
`每輛車可以坐 29 位學生，45 位學生需要 2 輛車。`)}
${sample(2,
`100<br/>
46`,
`3`,
`每輛車可以坐 45 位學生，100 位學生需要 3 輛車。`,
`{"data": [["1;2;1", 1], ["29;30;1", 1], ["300;46;7", 1], ["58;30;2", 2], ["1000;2;1000", 2]]}`)}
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
<td ${LIST_TD(false, false)}>科學競賽校隊錄取</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='2'
 data-name='科學競賽校隊錄取'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("2", `科學競賽校隊錄取`, `基礎題・7 分`)}
${desc(`
學校要選出科學競賽的代表隊員。參加校內複賽的同學要考數學、自然、科技三科，錄取方式有兩種：<br/>(1) 一般錄取：三科都達到 60 分 (含) 以上，而且三科總分達到 210 分 (含) 以上。<br/>(2) 特殊錄取：不符合一般錄取，但至少有一科考 100 分，而且三科都達到 50 分 (含) 以上。<br/>兩種都不符合就「不錄取」。請設計程式，輸入一位同學三科的分數，輸出他的三科總分與錄取結果。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 3 個值：數學、自然、科技的分數 (皆為 0 ~ 100 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 2 個值：三科總分、錄取結果 (「一般錄取」、「特殊錄取」或「不錄取」)。
`)}
${sample(1,
`80<br/>
75<br/>
70`,
`225<br/>
一般錄取`,
`三科都在 60 分以上，總分 225 分，符合一般錄取。`)}
${sample(2,
`100<br/>
55<br/>
52`,
`207<br/>
特殊錄取`,
`自然與科技未達 60 分，不符合一般錄取；但數學 100 分，三科都在 50 分以上，符合特殊錄取。`,
`{"data": [["60;60;90;210;一般錄取", 1], ["70;70;69;209;不錄取", 1], ["100;59;100;259;特殊錄取", 1], ["100;49;90;239;不錄取", 2], ["100;100;100;300;一般錄取", 2]]}`)}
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
<td ${LIST_TD(false, false)}>扭蛋機優惠</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='3'
 data-name='扭蛋機優惠'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("3", `扭蛋機優惠`, `基礎題・7 分`)}
${desc(`
文具店的扭蛋機每轉一次要付固定的錢。店家推出優惠：每「付費」轉滿 5 次，就再送 1 次免費轉；免費轉的次數不必付錢，也不會再累計送次數。<br/>小明想用零用錢轉越多次越好。請設計程式，輸入零用錢和每轉一次的價錢，輸出小明總共可以轉幾次 (付費加免費)，以及最後剩下多少錢。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 2 個值：零用錢 (0 ~ 10000 的整數，單位元)、每轉一次的價錢 (1 ~ 500 的整數，單位元)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 2 個值：總共可以轉的次數、剩下的錢。
`)}
${sample(1,
`300<br/>
20`,
`18<br/>
0`,
`付費可以轉 15 次，另外送 3 次，總共 18 次，錢剛好用完。`)}
${sample(2,
`200<br/>
30`,
`7<br/>
20`,
`付費可以轉 6 次，另外送 1 次，總共 7 次，剩下 20 元。`,
`{"data": [["30;50;0;30", 1], ["1000;25;48;0", 1], ["999;70;16;19", 1], ["0;7;0;0", 2], ["124;25;4;24", 2]]}`)}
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
<td ${LIST_TD(false, false)}>校慶是星期幾</td>
<td ${LIST_TD(false, false)}>基礎題（7 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='4'
 data-name='校慶是星期幾'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("4", `校慶是星期幾`, `基礎題・7 分`)}
${desc(`
學生會在籌備校慶，想知道活動當天是星期幾。一週的星期一到星期日會不斷循環，這裡用數字 1 ~ 7 代表星期一到星期日 (7 代表星期日)。<br/>請設計程式，輸入今天是星期幾，以及再過幾天，輸出那一天是星期幾。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 2 個值：今天是星期幾 (1 ~ 7 的整數)、再過幾天 (0 ~ 10000 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 1 個值：那一天是星期幾 (1 ~ 7 的整數)。
`)}
${sample(1,
`3<br/>
10`,
`6`,
`今天是星期三，再過 10 天是星期六。`)}
${sample(2,
`4<br/>
15`,
`5`,
`今天是星期四，再過 15 天是星期五。`,
`{"data": [["7;1;1", 1], ["2;365;3", 1], ["6;9999;2", 1], ["3;4;7", 2], ["7;0;7", 2]]}`)}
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
<td ${LIST_TD(false, false)}>健走連續紀錄</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='5'
 data-name='健走連續紀錄'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("5", `健走連續紀錄`, `進階題・14 分`)}
${desc(`
健康教育課鼓勵大家每天走 8000 步。小華用手錶記錄了連續好幾天的步數，他想知道兩件事：<br/>(1) 最長「連續達標」天數：步數達到 8000 步 (含) 以上算達標，最多連續幾天達標。<br/>(2) 最長「連續進步」天數：某一天的步數比前一天多，那一天就算進步 (第 1 天沒有前一天，不算進步；和前一天一樣多也不算)，最多連續幾天進步。<br/>請設計程式，先輸入天數，再依序輸入每天的步數，輸出這兩個天數。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入多個值：第 1 個值是天數 (1 ~ 30 的整數)，接著依序輸入每天的步數 (0 ~ 30000 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>全部輸入完畢後，依序輸出 2 個值：最長連續達標天數、最長連續進步天數。
`)}
${sample(1,
`5<br/>
8000<br/>
9500<br/>
3000<br/>
8200<br/>
8800`,
`2<br/>
2`,
`第 1、2 天連續達標，第 4、5 天也連續達標，最長 2 天；第 2 天進步，第 4、5 天連續進步，最長 2 天。`)}
${sample(2,
`4<br/>
7000<br/>
7500<br/>
7400<br/>
7600`,
`0<br/>
1`,
`沒有任何一天達標；第 2 天和第 4 天進步，但都沒有連續，最長 1 天。`,
`{"data": [["1;10000;1;0", 2], ["7;1000;2000;3000;8000;9000;8500;20000;4;4", 2], ["6;8000;8000;8001;7000;8000;8000;3;1", 2], ["5;100;90;80;70;60;0;0", 2], ["8;9000;8000;7999;8000;8001;8002;8003;1;4;4", 3], ["6;5000;6000;7000;8000;9000;10000;3;5", 3]]}`)}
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
<td ${LIST_TD(false, false)}>段考進步獎</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='6'
 data-name='段考進步獎'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("6", `段考進步獎`, `進階題・14 分`)}
${desc(`
段考成績公布了，老師要頒發進步獎給前兩名。每位同學的進步分數 = 這次成績 − 上次成績 (退步時是負數)。<br/>進步分數由大到小排名；進步分數一樣時，座號小的排前面。<br/>請設計程式，先輸入全班人數，再依座號順序輸入每位同學的上次成績與這次成績，輸出第 1 名和第 2 名的座號。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入多個值：第 1 個值是全班人數 (2 ~ 35 的整數)，接著依座號順序，每位同學依序輸入 2 個值：上次成績、這次成績 (皆為 0 ~ 100 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>全部輸入完畢後，依序輸出 2 個值：第 1 名的座號、第 2 名的座號。
`)}
${sample(1,
`4<br/>
70<br/>
80<br/>
60<br/>
85<br/>
55<br/>
60<br/>
90<br/>
95`,
`2<br/>
1`,
`4 位同學的進步分數依序是 10、25、5、5，第 1 名是 2 號，第 2 名是 1 號。`)}
${sample(2,
`3<br/>
80<br/>
90<br/>
70<br/>
80<br/>
65<br/>
60`,
`1<br/>
2`,
`進步分數依序是 10、10、-5；1 號和 2 號同分，座號小的排前面。`,
`{"data": [["2;50;60;50;70;2;1", 2], ["5;40;90;30;85;60;61;20;75;10;70;5;2", 2], ["3;90;80;85;75;70;60;1;2", 2], ["4;60;80;50;70;70;90;10;20;1;2", 2], ["6;50;50;40;41;30;80;20;30;60;59;10;60;3;6", 3], ["5;0;100;100;0;50;60;50;61;50;59;1;4", 3]]}`)}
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
<td ${LIST_TD(false, false)}>空瓶換飲料</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='7'
 data-name='空瓶換飲料'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("7", `空瓶換飲料`, `進階題・14 分`)}
${desc(`
福利社推出環保活動：用零用錢買飲料喝完後，每集滿固定個數的空瓶，就可以換 1 瓶新的飲料；換來的飲料喝完也會變成空瓶，可以繼續拿去換。<br/>小明想喝越多瓶越好。請設計程式，輸入零用錢、每瓶飲料的價錢，以及幾個空瓶可以換 1 瓶，輸出小明總共可以喝幾瓶、剩下多少錢，以及最後剩下幾個空瓶。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 3 個值：零用錢 (0 ~ 10000 的整數，單位元)、每瓶價錢 (1 ~ 100 的整數，單位元)、幾個空瓶換 1 瓶 (2 ~ 10 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 3 個值：總共喝的瓶數、剩下的錢、最後剩下的空瓶數。
`)}
${sample(1,
`60<br/>
20<br/>
2`,
`5<br/>
0<br/>
1`,
`先買 3 瓶；喝完的空瓶一直拿去換，總共可以喝 5 瓶，最後剩下 1 個空瓶。`)}
${sample(2,
`75<br/>
10<br/>
4`,
`9<br/>
5<br/>
1`,
`先買 7 瓶，剩 5 元；空瓶換完後總共喝 9 瓶，最後剩下 1 個空瓶。`,
`{"data": [["100;25;3;5;0;2", 2], ["30;50;2;0;30;0", 2], ["200;20;2;19;0;1", 2], ["99;10;3;13;9;1", 2], ["1000;1;10;1111;0;1", 3], ["50;10;5;6;0;1", 3]]}`)}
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
<td ${LIST_TD(false, false)}>販賣機找零</td>
<td ${LIST_TD(false, false)}>進階題（14 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='8'
 data-name='販賣機找零'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("8", `販賣機找零`, `進階題・14 分`)}
${desc(`
學校的自動販賣機只會用 50 元、10 元、5 元、1 元硬幣找零，而且會讓找零的硬幣總數最少。<br/>請設計程式，輸入商品價錢和投入的金額。如果投入的錢不夠，只輸出「金額不足」；否則輸出找零時 50 元、10 元、5 元、1 元硬幣各幾枚。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 2 個值：商品價錢 (1 ~ 1000 的整數)、投入金額 (0 ~ 2000 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>投入金額足夠時，依序輸出 4 個值：50 元、10 元、5 元、1 元硬幣的枚數；投入金額不足時，只輸出 1 個值：「金額不足」。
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
`60<br/>
50`,
`金額不足`,
`投入的錢不夠，只輸出金額不足。`,
`{"data": [["35;100;1;1;1;0", 2], ["100;100;0;0;0;0", 2], ["999;1000;0;0;0;1", 2], ["120;100;金額不足", 2], ["1;2000;39;4;1;4", 3], ["27;82;1;0;1;0", 3]]}`)}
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
<td ${LIST_TD(false, false)}>校慶日期推算</td>
<td ${LIST_TD(false, false)}>挑戰題（18 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='9'
 data-name='校慶日期推算'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("9", `校慶日期推算`, `挑戰題・18 分`)}
${desc(`
學生會要倒數計時，想知道從某一天開始，再過幾天是幾年幾月幾日。<br/>每個月的天數：1、3、5、7、8、10、12 月有 31 天；4、6、9、11 月有 30 天；2 月平年 28 天、閏年 29 天。<br/>閏年的規則：西元年是 4 的倍數，而且不是 100 的倍數；或者西元年是 400 的倍數。<br/>請設計程式，輸入年、月、日，以及再過幾天，輸出那一天的年、月、日。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入 4 個值：年 (2000 ~ 2100 的整數)、月 (1 ~ 12 的整數)、日 (該月份合理的日期)、再過幾天 (0 ~ 1000 的整數)。<br/>
<span ${LBL_OUT}>輸出說明</span>依序輸出 3 個值：那一天的年、月、日。
`)}
${sample(1,
`2027<br/>
1<br/>
30<br/>
5`,
`2027<br/>
2<br/>
4`,
`2027 年 1 月 30 日再過 5 天，是 2027 年 2 月 4 日。`)}
${sample(2,
`2024<br/>
12<br/>
30<br/>
3`,
`2025<br/>
1<br/>
2`,
`2024 年 12 月 30 日再過 3 天，跨年到 2025 年 1 月 2 日。`,
`{"data": [["2027;1;1;0;2027;1;1", 3], ["2028;2;28;1;2028;2;29", 3], ["2100;2;28;1;2100;3;1", 3], ["2000;2;28;2;2000;3;1", 3], ["2026;12;13;30;2027;1;12", 3], ["2027;3;15;1000;2029;12;9", 3]]}`)}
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
<td ${LIST_TD(false, false)}>避開破損的樓梯</td>
<td ${LIST_TD(false, false)}>挑戰題（18 分）</td>
<td ${LIST_TD(true, false)}>
<span style="white-space:nowrap;"><button
 class='answer-button import-question-button'
 style='${IMPORT_BTN_STYLE}'
 data-no='10'
 data-name='避開破損的樓梯'
 title="${answerMsg('IMPORTQUESTION_HEADER', '匯入題目與測資數據')}"
 data-q='
${qHeader("10", `避開破損的樓梯`, `挑戰題・18 分`)}
${desc(`
教室前的樓梯共有 n 階，小明從地面 (第 0 階) 往上走到最上面的第 n 階，每一步可以往上走 1 階或 2 階。<br/>有些階梯破損了，不能踩在上面 (可以跨過去)；地面和第 n 階不會破損。<br/>請設計程式，輸入樓梯階數、破損的階數個數，以及每一個破損的是第幾階，輸出小明從地面走到第 n 階共有幾種不同的走法。<br/>
<br/>
<span ${LBL_IN}>輸入說明</span>依序輸入多個值：第 1 個值是樓梯階數 n (1 ~ 40 的整數)，第 2 個值是破損的階數個數 (0 ~ n − 1 的整數)，接著由小到大輸入每一個破損的是第幾階 (1 ~ n − 1 的整數，不重複)。<br/>
<span ${LBL_OUT}>輸出說明</span>全部輸入完畢後，依序輸出 1 個值：走法的總數 (無法走到時輸出 0)。
`)}
${sample(1,
`4<br/>
0`,
`5`,
`沒有破損時，走到第 4 階的走法有：1+1+1+1、1+1+2、1+2+1、2+1+1、2+2，共 5 種。`)}
${sample(2,
`5<br/>
1<br/>
2`,
`2`,
`第 2 階破損不能踩，走到第 5 階的走法有：1+2+1+1、1+2+2，共 2 種。`,
`{"data": [["1;0;1", 3], ["5;0;8", 3], ["10;2;3;4;0", 3], ["10;1;5;25", 3], ["40;0;165580141", 3], ["12;3;2;7;11;6", 3]]}`)}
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
