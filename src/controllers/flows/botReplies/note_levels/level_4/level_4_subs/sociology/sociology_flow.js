let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');

let sociologyFlow = [
  grroupedButtonBlockGen("📌 Full Notes -", [
    webBtnBlockGen("Shahed(TEM,26)", "https://drive.google.com/drive/folders/1ZmTUnOE2MlVBJfaQWMgSKAHh2JwxJp1V"),
    webBtnBlockGen("Farabi(A,WPE,26)", "https://drive.google.com/file/d/1c8_UxMOwZp-4546wAg5GVNx1lVlekYk9/view?usp=sharing"),
  ]),
];

module.exports = sociologyFlow;
