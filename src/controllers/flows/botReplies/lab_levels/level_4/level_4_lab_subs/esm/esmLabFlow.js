let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');

let esm_lab_flow = [
    grroupedButtonBlockGen(
        "📌 All Report - ",
        [
            webBtnBlockGen("Drive Folder", "https://drive.google.com/drive/folders/1laSh0xtiO7hQqric84GgyqQrLo1Xqph2?usp=sharing"),
            webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1jg90J1cPypl12ULTvTOdxLCzQ5e7qT4_/view?usp=sharing"),
        ]
    )
]



module.exports = esm_lab_flow;
