let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');

// SPE (TEM dept, level 3). Distinct course from the level-2 "spe" subject (AE dept) -
// same acronym, different subject, hence the separate payload (spe_l3_flow) below.
let speFlow = [
  grroupedButtonBlockGen("📌 Part A -", [
    webBtnBlockGen("Tahin(TEM-49,26)", "https://drive.google.com/file/d/19p1G4kTpeTiKXu0vwe6zQLcydaoGPA4h/view?usp=sharing"),
  ]),
];

module.exports = speFlow;
