let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');

// SPE is one course taken at different levels by department: L2 for WPE, L3 for AE and TEM.
// Keep every part here; level_3_flow.js and level3Subs.js link to this same subject.
let speFlow = [
  grroupedButtonBlockGen("📌 Full Course -", [
    webBtnBlockGen("Fardin(AE,26)", "https://drive.google.com/drive/folders/1Wfu6aZbOT-cYpUSb4sBfheOVttySUQvU"),
  ]),
  grroupedButtonBlockGen("📌 Part A -", [
    webBtnBlockGen("Tahin(A,TEM-49,26)", "https://drive.google.com/file/d/19p1G4kTpeTiKXu0vwe6zQLcydaoGPA4h/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Part B -", [
    webBtnBlockGen("Tahin(B,TEM-49,26)", "https://drive.google.com/file/d/11MVlpROJalh-eTPGGh9zjtx3lsNJNXGo/view?usp=sharing"),
    webBtnBlockGen("Nirzon(B,WPE-51,26)", "https://drive.google.com/file/d/1vMzNc1Aah3Xq4Cx76vi2tbXC78aYaf2y/view?usp=sharing"),
  ]),
];

module.exports = speFlow;
