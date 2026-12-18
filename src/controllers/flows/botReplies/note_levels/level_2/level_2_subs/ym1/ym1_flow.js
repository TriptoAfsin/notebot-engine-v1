let grroupedButtonBlockGen = require("../../../../../../genrators/grroupedButtonBlockGen");
let webBtnBlockGen = require("../../../../../../genrators/webBtnBlockGen");
let payloadBtnGen = require("../../../../../../genrators/payloadBtnGen");
let bondiFlow = require("../../../../sponsoredFlows/bondiCard");


let ym1Flow = [
    bondiFlow,
    grroupedButtonBlockGen(`📌 Full Notes -`, [
        webBtnBlockGen("Sinha(FE,26)", "https://drive.google.com/file/d/1Hdx6ria4iAKSBRx4nL9ycG7U8a14S4RB/view?usp=sharing"),
        webBtnBlockGen("Fardin(AE,26)", "https://drive.google.com/drive/folders/1GoOgn8ja_i_hOURhb4LBonqjF0KVY5zb"),
        webBtnBlockGen("Shirsho(JTEC-03,26)", "https://drive.google.com/file/d/1AtPXVZKX6p-OhZW1zqSaVfXTz5gJxNmD/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(`📌 Math Solve -`, [
        webBtnBlockGen("Anonna(FE,26)", "https://drive.google.com/file/d/1etRESSPlzV88EQBKeVH_1FFb3XBi_u8V/view?usp=sharing"),
        webBtnBlockGen("QB Solve(Anonna,26)", "https://drive.google.com/file/d/1eR-LF9IQSV65DJNBA10J1EUzAmRAE5CL/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(
        `📌 Question Bank Solve -   `,
        [
            webBtnBlockGen("Part A(Tiasha)","https://drive.google.com/file/d/1BKv0ypkstPNvGxxRTMllSOpPU0ZD77d-/view"),
            webBtnBlockGen("Part B(Tiasha)","https://drive.google.com/file/d/1-R7HoLO03jd5801KCseWvljwSSZHBv1c/view"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 QB Solve -",
        [
            webBtnBlockGen("Arjan(2022)", "https://drive.google.com/file/d/13XiVix-zmVQL_uQlgLw6Lhe21izJiZIQ/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Hand Notes  `,
        [
            webBtnBlockGen("Bashar Sir(2025)","https://drive.google.com/file/d/1D-2KdxdtdPmlpLGhWVlzreRbBxp5pcH4/view?usp=sharing"),
            webBtnBlockGen("Zahid Sir(2025)","https://drive.google.com/file/d/1k9rQN16oKrVPDZptYbG7IpRY0waZygdU/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Akib's Hand Notes -   `,
        [
            webBtnBlockGen("Part A","https://drive.google.com/file/d/1LtfOtf5NkgwEFfcSdfSzFiBTnFdc_N3G/view"),
            webBtnBlockGen("Part B","https://drive.google.com/file/d/1-R7HoLO03jd5801KCseWvljwSSZHBv1c/view"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Full Hand Notes -   `,
        [
            webBtnBlockGen("Arindom(AE-46,2023)", "https://drive.google.com/file/d/1Licfq20XlebNEsd-MKNoySU44fwzn0Lt/view?usp=sharing"),
            webBtnBlockGen("Nirob(BHETI,2023)", "https://drive.google.com/file/d/1odGZ-NPeH_GWYPVbS0-EdLmJfY2ZQXrt/view?usp=sharing"),
            webBtnBlockGen("Linkon(CTEC,2023)", "https://drive.google.com/file/d/1le7Y0Di_V7CKujbrFH4t3ciH-kZSGj90/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Full Hand Notes -   `,
        [
            webBtnBlockGen("Part A(Samet)","https://drive.google.com/file/d/1robnVSY9SE1Bo21ZzvW5MzgmfiFUU03y/view?usp=sharing"),
            webBtnBlockGen("Part B(Samet)","https://drive.google.com/file/d/1pTgK7YzubpvG9QEbi64aYLeIiUkFJ_IT/view?usp=sharing"),
            webBtnBlockGen("Part B(Joty)","https://drive.google.com/drive/folders/1BDjHIG2298-gOn9NjNhJNjLvlwe1Jh60?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(`📌 Gear & Belt -`, [
        webBtnBlockGen("Midul(WPE,26)", "https://drive.google.com/file/d/1sAPGOR8CDMZlDScarPll_Ul72_OrBpgr/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(`📌 Intro to YM -`, [
        webBtnBlockGen("Lily(TFD-51,26)", "https://drive.google.com/file/d/1aDu9fk1ggZ-9M5yoTLJNBnyQcumiD5ci/view?usp=sharing"),
        webBtnBlockGen("Turag(FE-51,26)", "https://drive.google.com/file/d/1g95KxtMi4TG2KQgXkVkr7bHwNsu8lr_O/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(`📌 Full Hand Notes -`, [
        webBtnBlockGen("Turag(PtB,FE-51,26)", "https://drive.google.com/file/d/1zFNN-Tl5zlmsVvKp5m3ut1N9HXTxEUem/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(`📌 Lab Viva Prep -`, [
        webBtnBlockGen("Turag(FE-51,26)", "https://drive.google.com/file/d/1Z5AB-pCjX_0DfeXEMQVWFq4a1MlfucjV/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(`📌 Mixing & Blend -`, [
        webBtnBlockGen("Lily(TFD-51,26)", "https://drive.google.com/file/d/1IDS_R2UYF0r6_KZ5Jaho-hLWpcOAkfPX/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(`📌 Fibre Prop. -`, [
        webBtnBlockGen("Lily(TFD-51,26)", "https://drive.google.com/file/d/1WHe1c3n63oMMWVJcnS_coQqAdDKp_7VV/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(`📌 Carding -`, [
        webBtnBlockGen("Taohid(WPE-51,26)", "https://drive.google.com/file/d/1zuXMM8ISOjUqEUR0GOxYJDNRKXIXStH2/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(
        `🔰 Select Topics for YM-I - `,
        [
            payloadBtnGen("Intro to YM","ym1_intro_flow"),
            payloadBtnGen("Indeterminer Stress","ym1_indeterminer_flow"),
            payloadBtnGen("Blowroom","ym1_blowroom_flow")
        ]
    ),
    grroupedButtonBlockGen(
        `🔰 Select Topics for YM-I - `,
        [
            payloadBtnGen("Mixing & Blend","ym1_mixing_blend_flow"),
            payloadBtnGen("Fibre Prop.","ym1_fibreProp_flow"),
            payloadBtnGen("Yarn Condi.","ym1_yarnCondi_flow")
        ]
    ),
    grroupedButtonBlockGen(
        `🔰 Select Topics for YM-I - `,
        [
            payloadBtnGen("Comber","ym1_comber_flow"),
            payloadBtnGen("Draw Frame","ym1_drawFrame_flow"),
            payloadBtnGen("Winding","ym1_winding_flow")
        ]
    ),
    grroupedButtonBlockGen(
        `🔰 Select Topics for YM-I - `,
        [
            payloadBtnGen("Lap Former","ym1_lapFormer_flow"),
            payloadBtnGen("Carding","ym1_carding_flow"),
            payloadBtnGen("Ring Frame","ym1_ringFrame_flow")
        ]
    ),
    grroupedButtonBlockGen(
        `🔰 Select Topics for YM-I - `,
        [
            payloadBtnGen("Speed/Simplex","ym1_speedFrame_flow"),
        ]
    )
]





module.exports = ym1Flow;
