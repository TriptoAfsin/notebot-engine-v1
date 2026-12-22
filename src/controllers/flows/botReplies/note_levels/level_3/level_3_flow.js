let grroupedButtonBlockGen = require("simple-messenger-blocks/groupedBtnBlockGen");
let webBtnBlockGen = require("simple-messenger-blocks/webBtnGen");
let payloadBtnGen = require("simple-messenger-blocks/payloadBtnGen");
let cardGen = require("simple-messenger-blocks/cardGenerator");
let bondiFlow = require("../../sponsoredFlows/bondiCard");

let level_3_note = [
  bondiFlow,
  grroupedButtonBlockGen(`📌 All QB for level 3 -`, [
    webBtnBlockGen(
      "All QB",
      "https://drive.google.com/drive/folders/1mbygPQPSEDkP6NoRxJxJATWI8aBgzxsZ?usp=sharing"
    ),
    webBtnBlockGen(
      "All QB(2021)",
      "https://drive.google.com/drive/folders/1aMIGuCLJsTWPq9hm9F_KbaSiU9yxwvNm?usp=sharing"
    ),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("Economics", "econo_flow"),
    payloadBtnGen("TCP", "tcp_flow"),
    payloadBtnGen("AM-II", "am2_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("IM (new)", "im_flow"),
    payloadBtnGen("WP-II", "wp2_flow"),
    payloadBtnGen("FM-II", "fm2_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("YM-II", "ym2_flow"),
    payloadBtnGen("PCS", "pcs_flow"),
    payloadBtnGen("LSS", "lss_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("Knitting-I", "kint1_flow"),
    payloadBtnGen("FSD", "fsd_flow"),
    payloadBtnGen("AP-II", "ap2_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    webBtnBlockGen("Knitting-II", "https://drive.google.com/drive/folders/10q4PsdhyUZlyGO8McbJoGF8mvkBVQI2u?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("ACE", "ace_flow"),
    payloadBtnGen("PD", "pd_flow"),
    payloadBtnGen("MIC", "mic_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("ACM", "acm_flow"),
    payloadBtnGen("TQM", "tqm_flow"),
    payloadBtnGen("ACFD", "acfd_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("TTM", "ttm_flow"),
    payloadBtnGen("Weaving-II", "weave2_flow"),
    payloadBtnGen("MPP", "mpp_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("HRM", "hrm_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    webBtnBlockGen(
      "TC-I",
      "https://drive.google.com/drive/folders/1Tg0ruIBuznlNWYGNYZVxGHnwu8UUNa2r?usp=sharing"
    ),
    webBtnBlockGen(
      "CDP",
      "https://drive.google.com/drive/folders/1RQAbOpyuvqFSNgUBuDLJB5I51Tx5p8sV?usp=sharing"
    ),
    webBtnBlockGen(
      "UM",
      "https://drive.google.com/drive/folders/1JtOZ552EnvWUX8RZ-5XA1WaQliujL-TV?usp=sharing"
    ),
  ]),
  grroupedButtonBlockGen(`📌 CDP/UM Notes -`, [
    webBtnBlockGen("CDP-Bulbul(JTEC,2026)", "https://drive.google.com/file/d/1y2TxJZ9oRHZUnzmH6zaPn0k-2lIMh4m5/view?usp=sharing"),
    webBtnBlockGen("UM", "https://drive.google.com/drive/folders/1v_0wmUeF3vh45cy6Jmi-tGTh-4nQUE8F?usp=sharing"),
    webBtnBlockGen("CDP-Tawkir(WPE,2026)", "https://drive.google.com/file/d/1wovaUNL0vNjyIXQcIJhmxv4vJpwEtK0Y/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    webBtnBlockGen(
      "CTPC",
      "https://drive.google.com/drive/folders/1VU_oIoVdv4ERdazfucJHUf7sKY4pW9s4?usp=sharing"
    ),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    webBtnBlockGen(
      "AWDP",
      "https://drive.google.com/drive/folders/1l_xuqNbZyDC_aHw4MgHiRd_7FMMDra8v?usp=sharing"
    ),
    webBtnBlockGen(
      "ACYM",
      "https://drive.google.com/drive/folders/1c0nOFo78pJUI_Ja6iTRHonwUQnO1SnTL?usp=sharing"
    ),
    webBtnBlockGen(
      "ACWP",
      "https://drive.google.com/drive/folders/1pCqxLyVgJ-BwhCpCtut7f6v9oQucaHzN?usp=sharing"
    ),
  ]),
  grroupedButtonBlockGen(`📌 ACWP Note -`, [
    webBtnBlockGen("Bulbul(JTEC,2026)", "https://drive.google.com/file/d/1__8PYpwPbJeMru6Q6ptyB9CDbsrV6WZl/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    webBtnBlockGen(
      "ACAM",
      "https://drive.google.com/drive/folders/1Z1Xzjtc_9suoB12JBU0zoFud5y6pYC2k?usp=sharing"
    ),
    webBtnBlockGen(
      "SYM",
      "https://drive.google.com/drive/folders/1632Rlb5rOPeQkKsGmO_VTxIEz6EY5OSY?usp=sharing"
    ),
    webBtnBlockGen("ACDCE", "https://drive.google.com/drive/folders/1ekFNG-qN4P-9fpnxnn0gdGrYsW-AC4UO?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`📌 SYM/ES Notes -`, [
    webBtnBlockGen("SYM-Alim(Affli.)", "https://drive.google.com/file/d/1os8s5lUwC16OMwJkZbzjROaxGsub1u3A/view?usp=sharing"),
    webBtnBlockGen("ES-Alim(Affli.)", "https://drive.google.com/file/d/12Kg34TygC6M9Df0F12JxEtLbfphuOvpa/view?usp=sharing"),
  ]),
    grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
      webBtnBlockGen("ACTM", "https://drive.google.com/drive/folders/1Xn9FeVZIKi8eRz_LkE0gEt2FkzGalhRb?usp=sharing"),
      webBtnBlockGen("ES(Environmental Studies)", "https://drive.google.com/drive/folders/1V_LjWmWR2DZ7SYKgmzk_s9SKezIkC7gh?usp=sharing"),
      webBtnBlockGen("FFTA(Fashion..)", "https://drive.google.com/drive/folders/1zozzpnNER_2F9VCbiP80A_tR-6QcTzwP?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    webBtnBlockGen("FMR(Fashion..)", "https://drive.google.com/drive/folders/1lJh8TwfpZ_wft_S3OVfVULEbsJX6zn8p?usp=sharing"),
    webBtnBlockGen("Special Clothing Materials", "https://drive.google.com/drive/folders/1SUb1uFAipbF8fwB7f-YiHUpm_duHt5So?usp=sharing"),
    webBtnBlockGen("CIAB", "https://drive.google.com/drive/folders/1dmMu64YUwiA6CN9iFVc7VRnosW8aAIh5?usp=sharing"),
    webBtnBlockGen("CC", "https://drive.google.com/drive/folders/11oHS9OXplYQfwCzNTwmNjNvFeMKUt3LC?usp=sharing"),
]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    webBtnBlockGen("WPM(Wet Pro. Machinery)", "https://drive.google.com/drive/folders/1ozBKLhqdHnXUI8_L57cwnum32lPOedln?usp=sharing"),
    webBtnBlockGen("MYM(Modern Yarn Mfg.)", "https://drive.google.com/drive/folders/1XVr30rkPpNrfx3-FNwZjmNbTlzjSqCeM?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`📌 MYM Note -`, [
    webBtnBlockGen("Alim(Affli.)", "https://drive.google.com/file/d/1ZO5jgiw6JtOQAabKDEH3DDYYFB7OtFHj/view?usp=sharing"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("IE Textiles-I", "ietex_flow"),
    payloadBtnGen("TPD", "tpd_flow"),
    payloadBtnGen("IE Textiles-II", "ietex2_flow"),
  ]),
  grroupedButtonBlockGen(`🔰 Select Subject for level 3 -`, [
    payloadBtnGen("SPE", "spe_flow"),
  ]),
];

module.exports = level_3_note;
