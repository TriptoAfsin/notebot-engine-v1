let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');

let mhmm_lab_flow = [
    grroupedButtonBlockGen(
        "📌 All Report - ",
        [
            webBtnBlockGen("Drive Folder", "https://drive.google.com/drive/folders/1_q_HFcY657iBKyJSZjN40uIcpQj0dYC5?usp=sharing"),
            webBtnBlockGen("Lamia(IPE-49,26)", "https://drive.google.com/file/d/1jtLkXL0qBgobzlFvRQzvUQDFMoPgcsOe/view?usp=sharing"),
        ]
    )
]



module.exports = mhmm_lab_flow;
