let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');

// IE Textiles-II (IPE dept). Not the same course as IE Textiles-I (ietex).
let ietex2Flow = [
  grroupedButtonBlockGen("📌 Decision Analysis Method -", [
    webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1gJpP3lDNlQBNoS2ziCXsT1VUjb33j64h/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Cross Functional Business -", [
    webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1thX2LDUuoMDbHTLkZg4wT9vOjjU7Wd-Q/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Gemba Walk -", [
    webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1CQ9mSVHKFBDRs9MLBdxaxX6UrU_uRcPU/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Value Stream Mapping -", [
    webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1ddtzYVPmc1oxgn7BGTdhySbRyGuS9TLJ/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Costing Math -", [
    webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1tNj3q7XXpaefUSI1gyKIb-o7HPMaRKM-/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Production Math -", [
    webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1p2cNNUiDPr59I2_IO91LmQYf6D8rIp_Z/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Merchandising -", [
    webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1KlETS50-3jDwThie26m-JA5IZHgyE01Y/view?usp=sharing"),
  ]),
];

module.exports = ietex2Flow;
