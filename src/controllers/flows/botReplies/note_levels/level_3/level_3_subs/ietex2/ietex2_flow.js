let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');

// IE Textiles-II (IPE dept, L3). The sequel to IE Textiles-I (ietex), not the same course.
let ietex2Flow = [
  grroupedButtonBlockGen("📌 Notes - Lamia(IPE-49,26)", [
    webBtnBlockGen("Decision Analysis", "https://drive.google.com/file/d/1gJpP3lDNlQBNoS2ziCXsT1VUjb33j64h/view?usp=sharing"),
    webBtnBlockGen("Cross Func. Business", "https://drive.google.com/file/d/1thX2LDUuoMDbHTLkZg4wT9vOjjU7Wd-Q/view?usp=sharing"),
    webBtnBlockGen("Gemba Walk", "https://drive.google.com/file/d/1CQ9mSVHKFBDRs9MLBdxaxX6UrU_uRcPU/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Notes - Lamia(IPE-49,26)", [
    webBtnBlockGen("Value Stream Mapping", "https://drive.google.com/file/d/1ddtzYVPmc1oxgn7BGTdhySbRyGuS9TLJ/view?usp=sharing"),
    webBtnBlockGen("Costing Math", "https://drive.google.com/file/d/1tNj3q7XXpaefUSI1gyKIb-o7HPMaRKM-/view?usp=sharing"),
    webBtnBlockGen("Production Math", "https://drive.google.com/file/d/1p2cNNUiDPr59I2_IO91LmQYf6D8rIp_Z/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Notes - Lamia(IPE-49,26)", [
    webBtnBlockGen("Merchandising", "https://drive.google.com/file/d/1KlETS50-3jDwThie26m-JA5IZHgyE01Y/view?usp=sharing"),
  ]),
];

module.exports = ietex2Flow;
