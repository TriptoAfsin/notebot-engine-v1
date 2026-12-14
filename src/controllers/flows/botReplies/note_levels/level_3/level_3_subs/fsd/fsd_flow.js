
let grroupedButtonBlockGen = require("simple-messenger-blocks/groupedBtnBlockGen");
let webBtnBlockGen = require("simple-messenger-blocks/webBtnGen");
let payloadBtnGen = require("simple-messenger-blocks/payloadBtnGen");
let cardGenerator = require("simple-messenger-blocks/cardGenerator");
let bondiFlow = require("../../../../sponsoredFlows/bondiCard");

let fsdFlow = [
    bondiFlow,
    grroupedButtonBlockGen(`📌 Full Notes -`, [
        webBtnBlockGen("Ratul(TEM,26)", "https://drive.google.com/file/d/1OrfwNOu8c0wyRA7uTamIp7AdPID8pg78/view?usp=sharing"),
    ]),
    grroupedButtonBlockGen(
        `📌 YouTube Playlist  `,
        [
            webBtnBlockGen("Watch 📺", "https://www.youtube.com/playlist?list=PLpFoI_N-jBPE6RvaZS-J5PZNj11hzVr0K"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Full Notes -  `,
        [
            webBtnBlockGen("Lingkon(Affli.)", "https://drive.google.com/file/d/1JE_2banZEmUZkjJWJhcf4bunpQbgif0O/view?usp=sharing"),
            webBtnBlockGen("Ratul(2026)", "https://drive.google.com/file/d/1aCiunoaxLvnRd526Vy2EynCKyGuysMeP/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Full Notes  `,
        [
            webBtnBlockGen("Akib(A)", "https://drive.google.com/file/d/1AIDhY0Y6KIHkzUgxsbKs2OxhDlwhGeS3/view"),
            webBtnBlockGen("Akib(B)", "https://drive.google.com/file/d/1033CG6uvSwnAvLoRxx5WIV0XArqPy5r_/view"),
            webBtnBlockGen("Osmani(A)", "https://drive.google.com/file/d/1cFtjEQop5TiV0DJQgntfwuOPBGFIoUhN/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Full Notes  `,
        [
            webBtnBlockGen("Nahid(A)", "https://drive.google.com/file/d/1qH1SpbJBfUG0YU7TgpEcpGVyC_duBAnA/view?usp=sharing"),
            webBtnBlockGen("Nahid(B)", "https://drive.google.com/file/d/1b52DeegYrUEblmkPkfJgxZ3QiM3Pq6GG/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Excel Sheets  `,
        [
            webBtnBlockGen("Najib(2023)", "https://docs.google.com/spreadsheets/d/1TT1w7CGsAcFL8WZfEeUPFH_yPeObsws9/edit#gid=253832614"),
        ]
    ),
    grroupedButtonBlockGen(
        `⚡ All Designs`,
        [
            webBtnBlockGen("Excel(Taqi-43)", "https://docs.google.com/spreadsheets/d/1c8n5ldfZOU76mjk6jtxOw1jcAN09N8ne/edit?usp=sharing&ouid=104261757061783772055&rtpof=true&sd=true"),
            webBtnBlockGen("PDFs(Akib-44)", "https://drive.google.com/drive/u/0/folders/17BQq9bdEfQiUKU9doB90FaNbl4-rbKat"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 All Lectures -  `,
        [
            webBtnBlockGen("Shilpi Mam", "https://drive.google.com/drive/folders/1MK9LPivN1r7G-cAWD5zCeS9wkUkyVKms?usp=sharing"),
            webBtnBlockGen("Belal Sir", "https://drive.google.com/drive/folders/1tvTRzUgMdGJY2L4wvvt0rAejHwxHfUsn?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 All Sheets -  `,
        [
            webBtnBlockGen("Shilpi Mam(A)", "https://drive.google.com/file/d/1RLy1u-ZcZd-KVHGK0GtO6sk1GGoIam-k/view?usp=sharing"),
            webBtnBlockGen("Shilpi Mam(B)", "https://drive.google.com/drive/folders/1e1UO-hd553hsqSOd6oQKkLaOIcf2DQuD?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Full Notes -`,
        [
            webBtnBlockGen("Bulbul(JTEC,2026)", "https://drive.google.com/file/d/1eMeAs0ATsr3hl1CObahnpENv1eZYL7Nc/view?usp=sharing"),
            webBtnBlockGen("Alim(Affli.)", "https://drive.google.com/file/d/1tr3g6o2fSs03Tl6_M3FLoi_GeiQx3AMp/view?usp=sharing"),
            webBtnBlockGen("Anonna(TEM,2026)", "https://drive.google.com/file/d/1B8rObXcygpfIqGG-xTbMs7LnlNSgaWA9/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 QB Solve -`,
        [
            webBtnBlockGen("QB Solve(Tawkir,26)", "https://drive.google.com/file/d/1c3nhhTW99LRpFa6fYfrjprEycgBEVYvL/view?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Select Topics for FSD - `,
        [
            payloadBtnGen("Books", "fsd_books_flow"),
            webBtnBlockGen("Questions", "https://drive.google.com/drive/folders/1tHf6Nwt-HZ4MeyADjVox8g5zUrybZDkl?usp=sharing"),
        ]
    ),
    grroupedButtonBlockGen(
        `🔰 Select Topics for FSD - `,
        [
            payloadBtnGen("Intro to FSD", "fsd_intro_flow"),
            payloadBtnGen("Plain Weave", "fsd_plainWeave_flow"),
            payloadBtnGen("Twill Weave", "fsd_twillWeave_flow"),
        ]
    ),
    grroupedButtonBlockGen(
        `🔰 Select Topics for FSD - `,
        [
            payloadBtnGen("Fancy Weave", "fsd_fancyWeave_flow"),
            payloadBtnGen("Color & Weave Eff.", "fsd_colorWeave_flow"),
            payloadBtnGen("Satin Weave", "fsd_satin_flow"),
        ]
    ),
    grroupedButtonBlockGen(
        `🔰 Select Topics for FSD - `,
        [
            webBtnBlockGen("Fig. Extra Threads", "https://drive.google.com/file/d/1AXlX8JVt94QIwkqVFdZGO-iJu9w_rcM6/view"),
            webBtnBlockGen("Double Cloth", "https://drive.google.com/file/d/109_6KUwyDrvN9d84EU02WhH9tRZ_Efss/view"),
            webBtnBlockGen("Compound Fabric", "https://drive.google.com/file/d/109GIHbKWJvgCXYQ8ha2sKQ3n00jMFQsR/view"),
        ]
    ),
    grroupedButtonBlockGen(
        `📌 Shortcuts, Suggestions & Excel Sheets  `,
        [
            webBtnBlockGen("Shortcuts", "https://drive.google.com/file/d/1rY9ENH_FzyulkeGrpzsH0KCFskTTRBw1/view?usp=sharing"),
            webBtnBlockGen("Suggestion", "https://drive.google.com/file/d/1NPmisAZt-wXTaGt5zJFCQJYdv-I8ViuI/view?usp=sharing"),
            webBtnBlockGen("Excel Sheets", "https://drive.google.com/drive/folders/10joH2jDP3T8Obdc2TJqZR4OWJp4CGZzr?usp=sharing"),
        ]
    ),
]



module.exports = fsdFlow;