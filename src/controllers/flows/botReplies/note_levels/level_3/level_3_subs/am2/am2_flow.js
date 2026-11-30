let grroupedButtonBlockGen = require("simple-messenger-blocks/groupedBtnBlockGen");
let webBtnBlockGen = require("simple-messenger-blocks/webBtnGen");
let payloadBtnGen = require("simple-messenger-blocks/payloadBtnGen");


let am2Flow = [
    grroupedButtonBlockGen(
        "📌 Full Hand Notes(2025) - ",
        [
            webBtnBlockGen("Mostakim(2025)", "https://drive.google.com/file/d/19wZtbwHMyE3AhDwZq0Id0YiiyCEik_y-/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Full Hand Notes(2024) - ",
        [
            webBtnBlockGen("Lingkon(Affli.)", "https://drive.google.com/file/d/1SiodvnAW16f-lM-ZiWTA7lXdDFxqxwNl/view?usp=sharing"),
            webBtnBlockGen("Tawhid(A)(Short Note)", "https://drive.google.com/file/d/1XwT5ijFM7GZsdH6KqGfh_FkMayhLG2j2/view?usp=sharing"),
            webBtnBlockGen("Tawhid(B)(Short Note)", "https://drive.google.com/file/d/1259oAp3bgs3eVnzlo8bLoc_Tgs2j6fym/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Topic Wise Hand Notes(2023) - ",
        [
            webBtnBlockGen("Hand Notes", "https://drive.google.com/drive/folders/1jKhXW3Z-SPywk8gMIRRxHLnQc_9GVUbc?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Math Notes(2025) - ",
        [
            webBtnBlockGen("Ratul(Part-A)", "https://drive.google.com/file/d/1CQKruhL002oxPVTR4z7nDhnI7er94DEu/view?usp=sharing")
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Full Hand Notes(2022) - ",
        [
            webBtnBlockGen("A+B(Adee)", "https://drive.google.com/file/d/1V5FVYklWE1S2ka-nO-Jl-_-p1lFNCwt4/view?usp=sharing"),
            webBtnBlockGen("Part-A(Razon)", "https://drive.google.com/file/d/1TbIIk0g1ARcxg4I36Cug-9Lj111KbK3R/view?usp=sharing"),
            webBtnBlockGen("Part-B(Razon)", "https://drive.google.com/file/d/126eXmza1IXZO2_KOzE9TIefyonceIvkr/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Question Analysis(2023) - ",
        [
            webBtnBlockGen("Arjan+Riaz", "https://drive.google.com/file/d/1XAMd3H1pNg3uU_c01Z0KvHWtbnSuHpCx/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Full Notes -",
        [
            webBtnBlockGen("Bulbul(JTEC,2026)", "https://drive.google.com/file/d/1HYCofwsauMU5fZHE3wsCHhyk9m2sFSFB/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "📌 Full Hand Notes(2026) - ",
        [
            webBtnBlockGen("Part-A(Tahin)", "https://drive.google.com/file/d/1L7FpwyC_Y9RCjM_GN4umAz89azF98uly/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for AM-II -",
        [
            payloadBtnGen("Books", "am2_books_flow"),
            payloadBtnGen("Class Lecture", "am2_classlec_flow"),
            webBtnBlockGen("Dry Wash", "https://drive.google.com/file/d/14RD6bZP0eF8tExc-Ins5j59sMY0OSfOj/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for AM-II -",
        [
            webBtnBlockGen("Wet Washing", "https://drive.google.com/file/d/13jRVPZ4MWXDrSzdMGh3kxNkch19KW1vd/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for AM-II -",
        [
            payloadBtnGen("Line Balancing", "am2_lineBalancing_flow"),
            webBtnBlockGen("Apparel Industry Inv", "https://drive.google.com/file/d/1zUJYkZ_MRqcPao_rRMG3ALNwpgqjeZ3l/view"),
            webBtnBlockGen("Apparel Washing", "https://drive.google.com/file/d/16Ry0CxGJaR1rhM8oJTPcI-AdIYHPZKII/view"),
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for AM-II -",
        [
            webBtnBlockGen("Cost & Apparel pro.", "https://drive.google.com/file/d/1XVAobJWj8DdsDTaOjE7QW7bep9xw5KkR/view"),
            webBtnBlockGen("Cutting Room Manag.", "https://drive.google.com/file/d/1lGfaKEsSbbfyKDJEoabEWFbih2Bta5eQ/view"),
            webBtnBlockGen("Dry Process", "https://drive.google.com/file/d/1TF1n9KW7eRQLOV_1CV88ZbW4ufHTxYtR/view"),
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for AM-II -",
        [
            webBtnBlockGen("Garment Dyeing", "https://drive.google.com/file/d/1nxLSgBJn3UV1IX5RjBZMhtNoWiPXXAO1/view"),
            webBtnBlockGen("Special Apparel", "https://drive.google.com/file/d/1e6NPxbkMROD8qB6IQihIyZyGEksutP8N/view"),
            webBtnBlockGen("Washing", "https://drive.google.com/file/d/1ZX-QpPJL5XKA-c5Z8O7msx-hCymvX7-q/view"),
        ]
    ),
    grroupedButtonBlockGen(
        "🔰 Select Topics for AM-II -",
        [
            payloadBtnGen("Costing Excel Sheets", "am2_costingExcel_flow"),
        ]
    ),
]





module.exports = am2Flow;
