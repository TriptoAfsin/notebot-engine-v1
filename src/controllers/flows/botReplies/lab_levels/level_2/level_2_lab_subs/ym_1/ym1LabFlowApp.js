let grroupedButtonBlockGen = require("../../../../../../genrators/grroupedButtonBlockGen");
let webBtnBlockGen = require("../../../../../../genrators/webBtnBlockGen");
let payloadBtnGen = require("../../../../../../genrators/payloadBtnGen");
let cardGenerator = require("../../../../../../genrators/cardGenerator");


let ym1_lab_flow = [
    grroupedButtonBlockGen("⚡ All Report -", [
        webBtnBlockGen("Antor(2025)", "https://drive.google.com/drive/folders/1uIMzhNm1AUHj_OJpCG8m5NQb0WnrH8N7?usp=sharing"),
        webBtnBlockGen("All(Jabbar, 2023)", "https://drive.google.com/file/d/1COWcYUaxjJFu6u__jDh1d5M0N5TJSA4C/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen("⚡ All Report - ",
        [
            webBtnBlockGen("Dipa(2023)", "https://drive.google.com/file/d/1D-fdyVQm3armVryKPrG8F64T3oA3oVzv/view?usp=sharing"),
            webBtnBlockGen("Saidul(2019)", "https://drive.google.com/file/d/1Cp6EuJvXW6YqWeDDRX8k_kPu4WR5Nieb/view"),
            webBtnBlockGen("Hasibul(2019)", "https://drive.google.com/file/d/1ocvUyMPhtF62movL_qwKW46WdGcQVgbP/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen("⚡ All Report - ",
        [
            webBtnBlockGen("Tahin(2025)", "https://drive.google.com/drive/folders/1tsdkemeaIi4rnmpogDI818ROShF7cZF4?usp=sharing"),
            webBtnBlockGen("Fuad(2023)", "https://drive.google.com/file/d/1HVZKrJv2vdI51jOv0kZkouAEQp-6K4rj/view?usp=sharing"),
            webBtnBlockGen("Wasima(2023)", "https://drive.google.com/drive/folders/1U8bd2PTduCjrsTXo_2mLFSLXkp1EPqKZ?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen("⚡ Lab Viva Note(Naimur, 2020) - ",
        [
            webBtnBlockGen("Download", "https://drive.google.com/file/d/1roX4eDoc75v2Mfk-8jHm8t9YuXRDb5Rk/view"),
        ]
    ),
    grroupedButtonBlockGen("⚡ Lab Viva Note(Sazzad, 2023) - ",
        [
            webBtnBlockGen("Download", "https://drive.google.com/file/d/1jxCxZI8N3t0BfdmDOOH9HCkoxDDU1WwE/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen("⚡ Lab Viva Note(Turag, FE-51, 2026) - ",
        [
            webBtnBlockGen("Download", "https://drive.google.com/file/d/1Z5AB-pCjX_0DfeXEMQVWFq4a1MlfucjV/view?usp=sharing"),
        ]
    ),
]



module.exports = ym1_lab_flow;