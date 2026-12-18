let grroupedButtonBlockGen = require("simple-messenger-blocks/groupedBtnBlockGen");
let webBtnBlockGen = require("simple-messenger-blocks/webBtnGen");
let payloadBtnGen = require("simple-messenger-blocks/payloadBtnGen");
let cardGenerator = require("simple-messenger-blocks/cardGenerator");
let bondiFlow = require("../../../../sponsoredFlows/bondiCard");


let chem1_flow = [
    grroupedButtonBlockGen(`📌 Suggestions -`, [
        webBtnBlockGen("Durjoy(FE)-1", "https://drive.google.com/file/d/11SflDcxeIu0p2MjvzIBaRzzwbRyy1ZOB/view?usp=sharing"),
        webBtnBlockGen("Durjoy(FE)-2", "https://drive.google.com/file/d/1kzb5NdTKg7z6wWCmZOuxSStg3xszICfF/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(
        "📌 Suggestions -",
        [
            webBtnBlockGen("Durjoy(2026)", "https://drive.google.com/file/d/138ie-n-TJmfwSziaUzD2j56-unJ-G1Mm/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Full Notes -",
        [
            webBtnBlockGen("Turag(FE-51,26)", "https://drive.google.com/file/d/1oUcblEslCC193L8Jqq7nLIMlW-p_Fwjm/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Select Topics for CHE-I -",
        [
            webBtnBlockGen("QB Solve(2025)", "https://drive.google.com/drive/folders/1fU_VX4oH9Yj8mTc85aDzQsdbH9PFryT8?usp=sharing"),
            webBtnBlockGen("QB Solve(2021)", "https://drive.google.com/drive/folders/1tOXp7lwSuoENfugIFQ3djiDgahxvR8Un?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Sheets(2021) -",
        [
            webBtnBlockGen("Brishty Mam", "https://drive.google.com/drive/folders/1XJqRTgawf-FQdWAb8Q42npba2sIW-mpa?usp=sharing"),
            webBtnBlockGen("Samiul Sir", "https://drive.google.com/drive/folders/10absc61DIVDG6jzxzYA0_WgpQDi-bXtl?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for CHE-I -",
        [
            payloadBtnGen("Books", "chem1_books_flow"),
            payloadBtnGen("Questions", "chem1_ques_flow"),
            payloadBtnGen("Periodic Properties", "chem1_periodic_flow")
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for CHE-I -",
        [
            payloadBtnGen("Dilute Solution", "chem1_dilute_flow"),
            payloadBtnGen("Complex Compound", "chem1_complx_flow"),
            payloadBtnGen("Chemical Bond", "chem1_bond_flow")
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for CHE-I -",
        [
            payloadBtnGen("Chemical Kinetics", "chem1_kinetics_flow"),
            payloadBtnGen("Chemical Equilibrium", "chem1_equi_flow"),
            payloadBtnGen("Photo Chemistry", "chem1_photo_flow")
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for CHE-I -",
        [
            payloadBtnGen("Analytical Analysis", "chem1_analy_flow"),
            payloadBtnGen("Colloid", "chem1_coll_flow"),
            payloadBtnGen("Acid & Base", "chem1_acid_base_flow")
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for CHE-I -",
        [
            webBtnBlockGen("Colligative Properties", "https://drive.google.com/drive/folders/1it7e1zEFk5wF-TVE7coP7ACXd2U37oXB?usp=sharing"),
            webBtnBlockGen("Green Chemistry", "https://drive.google.com/drive/folders/1PHpQ-xKy-XqU26oig9VMc-ZbEFdnbCbM?usp=sharing"),
        ]
    ),
]





module.exports = chem1_flow;