let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');

// TPD = Textile Product Development (TEM dept). Not the same course as PD (Product Design).
let tpdFlow = [
  grroupedButtonBlockGen("📌 Full Hand Notes -", [
    webBtnBlockGen("Tahin(A,TEM-49,26)", "https://drive.google.com/file/d/1COuCHwAWcULCgKmvbSyEeKhlzkTs8jvj/view?usp=sharing"),
  ]),
];

module.exports = tpdFlow;
