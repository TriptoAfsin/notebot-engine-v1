let grroupedButtonBlockGen = require('simple-messenger-blocks/groupedBtnBlockGen');
let webBtnBlockGen = require('simple-messenger-blocks/webBtnGen');
let payloadBtnGen = require('simple-messenger-blocks/payloadBtnGen');
let cardGenerator = require('simple-messenger-blocks/cardGenerator');
let bondiFlow = require("../../../../sponsoredFlows/bondiCard");

let wppFlow = [
  bondiFlow,
  grroupedButtonBlockGen(`📌 Full Notes -`, [
    webBtnBlockGen("Sinha(FE,26)", "https://drive.google.com/file/d/1btZBRE4be96fHE9n-pxEgaYk1yRohUlc/view?usp=sharing"),
    webBtnBlockGen("Anonna(FE)PartA", "https://drive.google.com/file/d/1Jev0cmX3TyWBzC4JtJ5EdnxS0kUrWWmD/view?usp=sharing"),
    webBtnBlockGen("Debdas(FE,26)", "https://drive.google.com/file/d/1W1qT1laWp3H3oCwmjtjhy59L7zphi_Mk/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`📌 Full Notes -`, [
    webBtnBlockGen("Shirsho(Aff,26)", "https://drive.google.com/file/d/1Y3DLmDZUHhu1pm02fzx_u67o7AZA1Eqt/view?usp=sharing"),
    webBtnBlockGen("Turag(PtA,FE-51,26)", "https://drive.google.com/file/d/1maU5s_zSELzi_3aSdOsB2l5vm85__2j8/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`📌 Sizing -`, [
    webBtnBlockGen("Anonna(FE,26)", "https://drive.google.com/file/d/1ooAUSM4_7fkb0JNyn71ITCW193M1cI6l/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen("📌Sheets -", [
    webBtnBlockGen(
      "Mohaddesh Sir(2023)",
      "https://drive.google.com/drive/folders/1L7Eb-TlLuqNUjtVVT-JYMvMecvcdFnpv?usp=sharing"
    ),
    webBtnBlockGen(
      "Arin Sir(2023)",
      "https://drive.google.com/drive/folders/1uGNMAVF_ldaF1nmYlmp_dxmwJ8w-fEBD?usp=sharing"
    ),
  ]),
  grroupedButtonBlockGen("📌 Question Solve -", [
    webBtnBlockGen(
      "2023",
      "https://drive.google.com/file/d/1NVkYONOZcgnJcHm4dv265Z1SidLWlSWZ/view?usp=sharing"
    ),
  ]),
  grroupedButtonBlockGen("📌 Select Topics for WPP -", [
    payloadBtnGen("Questions", "wpp_quess_flow"),
    webBtnBlockGen(
      "2023 Notes",
      "https://drive.google.com/drive/folders/1eZzB2DtxmhS6dY6xUbt205vFWlnWPe0P?usp=sharing"
    ),
  ]),
  grroupedButtonBlockGen("🔰 Select Topics for WPP -", [
    payloadBtnGen("Pretreatment", "wpp_pretreatment_flow"),
    payloadBtnGen("Singeing", "wpp_singeing_flow"),
    payloadBtnGen("Desizing", "wpp_desizing_flow"),
  ]),
  grroupedButtonBlockGen("🔰 Select Topics for WPP -", [
    payloadBtnGen("Impurities", "wpp_impurities_flow"),
    payloadBtnGen("Bio-Scouring", "wpp_bioScouring"),
  ]),
];

module.exports = wppFlow;