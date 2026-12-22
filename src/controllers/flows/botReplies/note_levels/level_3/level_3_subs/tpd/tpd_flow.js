let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');

// TPD = Textile Product Development (TEM dept). Not the same course as PD (Product Design).
let tpdFlow = [
  grroupedButtonBlockGen("📌 Full Hand Notes -", [
    webBtnBlockGen("Tahin(A,TEM-49,26)", "https://drive.google.com/file/d/1COuCHwAWcULCgKmvbSyEeKhlzkTs8jvj/view?usp=sharing"),
    webBtnBlockGen("Tahin(B,TEM-49,26)", "https://drive.google.com/file/d/1xxRVOz7TDYlyIuRtpeh6oABMbtQS8czP/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌 Course Outline (Tahin, TEM-49) -", [
    webBtnBlockGen("Course Outline", "https://drive.google.com/file/d/1dnxhmN6ifPnwhyXJ9w9Szc4I0IyeOYZQ/view?usp=sharing"),
  ]),
];

module.exports = tpdFlow;
