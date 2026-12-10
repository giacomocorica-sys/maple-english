'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"index.html": "cd45dadcb09cb0673b0abaf4934b9d21",
"/": "cd45dadcb09cb0673b0abaf4934b9d21",
"manifest.json": "f5e19cd7d7db9c00f6796255bd845dfe",
"version.json": "d247c509f8ef54143c2a292e5e4ed466",
"flutter.js": "f393d3c16b631f36852323de8e583132",
"pdfjs/cmaps/KSC-Johab-H.bcmap": "45d61007e3761bb08e3479971b7cea94",
"pdfjs/cmaps/GBT-H.bcmap": "4e90c37287e2b90c921e4a19c57d6608",
"pdfjs/cmaps/KSC-Johab-V.bcmap": "7c054594c09a5ac87361e486afe689bf",
"pdfjs/cmaps/Adobe-Korea1-UCS2.bcmap": "2b666a3cd23be13c9d2b77189345150a",
"pdfjs/cmaps/78-EUC-H.bcmap": "6d23b789047f6fa8f6923e7ae411d642",
"pdfjs/cmaps/V.bcmap": "fe6a499319094136b2aa5b7edc627117",
"pdfjs/cmaps/UniJIS2004-UTF8-V.bcmap": "8920d15338280d50b89404dc6209e3c4",
"pdfjs/cmaps/UniCNS-UTF16-H.bcmap": "8243da01521d95e9cbbf0a9581cb9b8a",
"pdfjs/cmaps/UniKS-UTF16-V.bcmap": "0d45980df8769bd3b1b14687206d0c63",
"pdfjs/cmaps/KSCpc-EUC-V.bcmap": "65e5a7c51efeb1a7d286edd3bc9e6e26",
"pdfjs/cmaps/UniJIS-UTF16-H.bcmap": "84f5a941b57142fe3f1941442b0e5be6",
"pdfjs/cmaps/UniJIS-UCS2-HW-V.bcmap": "86ac1bd54fadca24ad7b1e819e3be5c9",
"pdfjs/cmaps/Katakana.bcmap": "28405011de4a74f5e78e02bccb85eaf6",
"pdfjs/cmaps/KSC-EUC-H.bcmap": "28a11b2394ffab355c68bf51629fa95c",
"pdfjs/cmaps/ETenms-B5-V.bcmap": "fd9fcb08808af325bb9d7c65b8f5332b",
"pdfjs/cmaps/GBK-EUC-H.bcmap": "546ff998ffca9e8f5171705548b73947",
"pdfjs/cmaps/CNS1-H.bcmap": "e2abbde56299f848291e059d041312e8",
"pdfjs/cmaps/Adobe-Japan1-4.bcmap": "1d1305c42d75b212dad20c6fb80d0bf1",
"pdfjs/cmaps/UniGB-UTF8-V.bcmap": "c488f7851343b8c193fa7d60ee961272",
"pdfjs/cmaps/KSCms-UHC-HW-V.bcmap": "32424d5d84512218ea0812fe6db587c6",
"pdfjs/cmaps/UniGB-UTF32-H.bcmap": "7e80b8251c61612c682fc1722caa8fed",
"pdfjs/cmaps/Adobe-GB1-4.bcmap": "e21e5a23751a1bcf9a05868190506a56",
"pdfjs/cmaps/CNS2-V.bcmap": "1a116f3db2e9f2d5871246c0a72d79d2",
"pdfjs/cmaps/UniCNS-UTF32-H.bcmap": "ffd5764a6de25e35c218633a153aee60",
"pdfjs/cmaps/HKm471-B5-V.bcmap": "cc4d2cb9929ed45e16bf61c0abc7479f",
"pdfjs/cmaps/GBpc-EUC-V.bcmap": "b5cde365a48639163ecd3086ee0dab23",
"pdfjs/cmaps/Add-V.bcmap": "f70574fdd480d364a32532c5af31a397",
"pdfjs/cmaps/Add-RKSJ-V.bcmap": "0caedf6b6009d36caa4a3f354856bbc8",
"pdfjs/cmaps/UniCNS-UTF32-V.bcmap": "2db93aee01ee80ec4f91dce93f48501a",
"pdfjs/cmaps/HKgccs-B5-H.bcmap": "9261c86d4041514d3a635b7d594d6abc",
"pdfjs/cmaps/90msp-RKSJ-H.bcmap": "155fc53b29911db7197dd92832157fbe",
"pdfjs/cmaps/GBKp-EUC-H.bcmap": "ae828bc249c7fc18c84c2f5c58eceb58",
"pdfjs/cmaps/HKm471-B5-H.bcmap": "1aae686eacbdb6060b539fc0c707d8cf",
"pdfjs/cmaps/Adobe-CNS1-3.bcmap": "68996101860e16ad38924a1c5a7b54d8",
"pdfjs/cmaps/CNS-EUC-V.bcmap": "dfc3bd3ebe7c403150cabf10d66d6231",
"pdfjs/cmaps/Adobe-Korea1-1.bcmap": "84eb56b5caf745cabd9229f37db72db9",
"pdfjs/cmaps/UniCNS-UCS2-H.bcmap": "94e0d8eda9e3cfcd6447ba6be938286a",
"pdfjs/cmaps/KSC-H.bcmap": "858801396e7064112f546954633f1a61",
"pdfjs/cmaps/ETHK-B5-V.bcmap": "7a10542e0ff8112686846d6c50fefc7f",
"pdfjs/cmaps/GBTpc-EUC-V.bcmap": "e8eba8d9c036830493e148720377d119",
"pdfjs/cmaps/UniGB-UTF8-H.bcmap": "efe5b01ff58a88047f2927a06c44d8af",
"pdfjs/cmaps/Adobe-Japan1-5.bcmap": "123581eb09766fcd3d1626b5e2fa2f0c",
"pdfjs/cmaps/Ext-RKSJ-H.bcmap": "bb6a6dfab041b3820249bb72bf23cba8",
"pdfjs/cmaps/UniJISX0213-UTF32-H.bcmap": "1af0093c3e866566e599f4122ffd3738",
"pdfjs/cmaps/GBKp-EUC-V.bcmap": "986a674beebba7ffa85c0a351f571e19",
"pdfjs/cmaps/UniJIS2004-UTF8-H.bcmap": "ce0f823592f53616c7ae6544ceec099b",
"pdfjs/cmaps/Add-RKSJ-H.bcmap": "efcdf16f5fd9e20c90f9e393fbea3e1d",
"pdfjs/cmaps/GBpc-EUC-H.bcmap": "f5693d775aec9a96a26b2970a61d2e8e",
"pdfjs/cmaps/GBT-EUC-V.bcmap": "f5ff779f0b6e6fdef747f22e8ddff800",
"pdfjs/cmaps/WP-Symbol.bcmap": "b24c3ddd810f5a50a671731381c3faf5",
"pdfjs/cmaps/UniJIS-UTF8-H.bcmap": "48bfd003325873efab276db8a1ae34b9",
"pdfjs/cmaps/B5-V.bcmap": "dd87b4ad5c26fad4efe5655dcd150c3c",
"pdfjs/cmaps/UniKS-UTF32-H.bcmap": "0c33937aceaa1b85e4aad18b3906b906",
"pdfjs/cmaps/Adobe-CNS1-UCS2.bcmap": "6a32d36d37017a2e157b06dcc57b9eef",
"pdfjs/cmaps/HKdlb-B5-V.bcmap": "92dc4bf1a4567215adab3d797654ad46",
"pdfjs/cmaps/UniJISPro-UCS2-V.bcmap": "b3a9a06f3284bc0b5b653998c57dd2c7",
"pdfjs/cmaps/Hiragana.bcmap": "649cb471527a4da81e6d07664c035477",
"pdfjs/cmaps/Adobe-GB1-UCS2.bcmap": "af9f90c0950eb1a4523bcca7a679d19b",
"pdfjs/cmaps/UniKS-UTF32-V.bcmap": "534254835ba655f6e61b36796c73f1a8",
"pdfjs/cmaps/Adobe-Japan1-1.bcmap": "2296cdd2b9e96b0a95d3cb9a0f98747c",
"pdfjs/cmaps/78-RKSJ-H.bcmap": "a3820f0a3029a225c3006b28153a518d",
"pdfjs/cmaps/Adobe-Japan1-2.bcmap": "a935e26eb05160ba7b3c45255b0156ee",
"pdfjs/cmaps/UniJIS-UTF16-V.bcmap": "db6a81ba21b84fa2a59faac42b323242",
"pdfjs/cmaps/Adobe-CNS1-1.bcmap": "1706915b9e351f7bf784e45ff0bc5d35",
"pdfjs/cmaps/Adobe-Japan1-6.bcmap": "1c541669cdee3ef8c2e8f29f99f4a9f8",
"pdfjs/cmaps/HKscs-B5-V.bcmap": "2806aabef1c7dc9b36ef8182ceaab582",
"pdfjs/cmaps/CNS-EUC-H.bcmap": "25edb8902ccdf5cca8393826ba76537c",
"pdfjs/cmaps/ETHK-B5-H.bcmap": "6992841a10b5b04cd62f1ec7a2fd8bb8",
"pdfjs/cmaps/78-H.bcmap": "1185e3229597bc4c1fb1ae6f0c7b2e13",
"pdfjs/cmaps/GBT-EUC-H.bcmap": "a109d1ca6837ce5f5565c28d3b10db14",
"pdfjs/cmaps/UniJIS2004-UTF16-V.bcmap": "cd2354135bdca01b516f0ab5d23198dd",
"pdfjs/cmaps/78ms-RKSJ-V.bcmap": "4a0fc4d9e4b243bbc1aaa24f7dc35f90",
"pdfjs/cmaps/UniCNS-UCS2-V.bcmap": "2e01733017a16eddd9ab837f8ca275e4",
"pdfjs/cmaps/Adobe-Korea1-2.bcmap": "1752dd13143dafcbd7674bdc35acdaeb",
"pdfjs/cmaps/Adobe-CNS1-4.bcmap": "52f19088dd3f2dc15715d4204fd68b7c",
"pdfjs/cmaps/UniJISPro-UCS2-HW-V.bcmap": "982413ac0838783f38bdffc16dae96e5",
"pdfjs/cmaps/GBK-EUC-V.bcmap": "e801ec722f7eabf2a3f7e3fd00d92c36",
"pdfjs/cmaps/Ext-H.bcmap": "f78457b4f98a6be2820e6bbad710474d",
"pdfjs/cmaps/UniKS-UTF8-H.bcmap": "23efe636bda29ae5c4fcbc710b970e0a",
"pdfjs/cmaps/NWP-V.bcmap": "562550c483c23aeefcdb3e8e1e5eadb8",
"pdfjs/cmaps/UniJISX0213-UTF32-V.bcmap": "c7b74503909b3143712fa48df5bac8dd",
"pdfjs/cmaps/GBK2K-H.bcmap": "ace168da92203829634b37aa60636b46",
"pdfjs/cmaps/Adobe-GB1-5.bcmap": "4fe4c440c3f09425f2b114e42ecb866e",
"pdfjs/cmaps/KSCpc-EUC-H.bcmap": "6beae596a780f2e4a4de74b5ed9999e1",
"pdfjs/cmaps/Adobe-GB1-2.bcmap": "4b816ff568b22bcd31417ae176c2af06",
"pdfjs/cmaps/CNS1-V.bcmap": "2793eed7c84487bd846f38f26843722c",
"pdfjs/cmaps/GB-EUC-V.bcmap": "4489f113f6405d419c7590a59520ed2f",
"pdfjs/cmaps/GBK2K-V.bcmap": "3e25abf6ef781f84dc1fbe21776ca2fe",
"pdfjs/cmaps/HKscs-B5-H.bcmap": "1bd13e99b26e216ecb42b311df49e6af",
"pdfjs/cmaps/UniGB-UTF16-H.bcmap": "197ead1238cf310794bf8c440c6c951e",
"pdfjs/cmaps/UniJIS-UCS2-HW-H.bcmap": "88d9668d4e0fe2cca6a05126eda0ff33",
"pdfjs/cmaps/H.bcmap": "627aeed8bfccb1ed45805efc48dd4ce0",
"pdfjs/cmaps/UniKS-UTF8-V.bcmap": "f7b676cfe90f97ea650baf780b4886f9",
"pdfjs/cmaps/B5-H.bcmap": "683aa95fc49aa53b2982c076e1d57463",
"pdfjs/cmaps/GB-H.bcmap": "69530bd74ed5eb6e117f5ebbbb869664",
"pdfjs/cmaps/90ms-RKSJ-V.bcmap": "04d52a362bd8c27fec29dcec9728ef77",
"pdfjs/cmaps/Adobe-Korea1-0.bcmap": "8bd552079ccb0724d40e8fb3a0724006",
"pdfjs/cmaps/HKm314-B5-V.bcmap": "4286ece506e56645b39ba68db5a07083",
"pdfjs/cmaps/90msp-RKSJ-V.bcmap": "22e09450e898241b030ce5b4d542659b",
"pdfjs/cmaps/B5pc-V.bcmap": "f082e890137d28d3ff1db7dd53d857df",
"pdfjs/cmaps/Ext-V.bcmap": "c6bf9c0e52edc7f7c9c28b4ba34bc311",
"pdfjs/cmaps/RKSJ-H.bcmap": "8bcf3f8777b3a7e8dc52fa3a921cea13",
"pdfjs/cmaps/ETenms-B5-H.bcmap": "c00836e71e8c4e521632634f03990b6c",
"pdfjs/cmaps/EUC-V.bcmap": "085cdc069606e1879e9a53db7c695581",
"pdfjs/cmaps/UniGB-UTF32-V.bcmap": "d1716f8249d50ce2c0483c56e8905e85",
"pdfjs/cmaps/ETen-B5-H.bcmap": "64f3db1a350af8c595f591b39ba96e21",
"pdfjs/cmaps/GB-V.bcmap": "576c153301c977f903a01e28927f721b",
"pdfjs/cmaps/UniJIS2004-UTF32-V.bcmap": "bae31bac63e6b5d498116be513776f4b",
"pdfjs/cmaps/UniJISX02132004-UTF32-V.bcmap": "34a245178a071696fa87285a14a6a572",
"pdfjs/cmaps/GB-EUC-H.bcmap": "1982d7870002a219da5cb6a80e418445",
"pdfjs/cmaps/CNS2-H.bcmap": "6ceb8bae07c42f08b9bada4cc611caea",
"pdfjs/cmaps/KSCms-UHC-H.bcmap": "573d3648c7706e998b055e6af116cf72",
"pdfjs/cmaps/KSC-V.bcmap": "b4ce24d7d1f815927c5559e983b86ffd",
"pdfjs/cmaps/UniGB-UTF16-V.bcmap": "816ee62d950547ef64157ffc9c8eb7a1",
"pdfjs/cmaps/NWP-H.bcmap": "b7cce8e1696a0f3f18f5fea7201ffd87",
"pdfjs/cmaps/Adobe-CNS1-2.bcmap": "c32fa54e54bd3a328ce0cbed30a6d09e",
"pdfjs/cmaps/HKgccs-B5-V.bcmap": "f132983d5f5420286682b172658a2ec1",
"pdfjs/cmaps/UniGB-UCS2-V.bcmap": "e612b97dc2bf7592a35941a01f2c0fb2",
"pdfjs/cmaps/90ms-RKSJ-H.bcmap": "f004fca8008bd7c441dd3c58a390f266",
"pdfjs/cmaps/B5pc-H.bcmap": "ad22300d6dba5b2343e2c05d38725b5d",
"pdfjs/cmaps/KSCms-UHC-HW-H.bcmap": "d2890889e32e6582435b33aae2ff4e2a",
"pdfjs/cmaps/Adobe-GB1-0.bcmap": "f2997b05ae8aafd00114f98b2718f712",
"pdfjs/cmaps/GBT-V.bcmap": "6b7422f3be63297a537edb3f16e72b98",
"pdfjs/cmaps/HKm314-B5-H.bcmap": "6cef006196f7b8f5fc8900f3b5401381",
"pdfjs/cmaps/Adobe-CNS1-0.bcmap": "175673c4e9ae968dcea3eaca4b7b7d1a",
"pdfjs/cmaps/UniJISX02132004-UTF32-H.bcmap": "78f91a094e3ba73570a907f26e5dfb6b",
"pdfjs/cmaps/UniCNS-UTF8-V.bcmap": "380c81f19a765fa3577e9b9c030c90a0",
"pdfjs/cmaps/78ms-RKSJ-H.bcmap": "fe0b824fd3c0c4d56bb71fc83f5e3b00",
"pdfjs/cmaps/GBTpc-EUC-H.bcmap": "25eeeca5113ba0b3f5e6b3801c94e7d5",
"pdfjs/cmaps/Roman.bcmap": "ccd95559d60a9d72d3a50039e83f6b54",
"pdfjs/cmaps/UniJIS-UCS2-H.bcmap": "d3c57acf7d97190d2f44607c35cf8985",
"pdfjs/cmaps/UniCNS-UTF16-V.bcmap": "273d10d22bfd890d0c7a4a1c0fac3d0c",
"pdfjs/cmaps/Adobe-Japan1-3.bcmap": "a97917c0e0f219e1cac2e471f69ba409",
"pdfjs/cmaps/Adobe-CNS1-6.bcmap": "50690e841492eb306a3554ec93d22727",
"pdfjs/cmaps/UniKS-UCS2-V.bcmap": "b5f48b86ad0a973ab4363d76dd02c82f",
"pdfjs/cmaps/UniJIS-UCS2-V.bcmap": "54bac7377fcb902bec305b2589a742b9",
"pdfjs/cmaps/UniJIS2004-UTF16-H.bcmap": "1f037331a2bf13ecac7b25e749d77b61",
"pdfjs/cmaps/HKdla-B5-V.bcmap": "09e2c1b09885843ac57479d72402145a",
"pdfjs/cmaps/HKdla-B5-H.bcmap": "c31304dbfa1fe8990e5ea68676a0df95",
"pdfjs/cmaps/UniJIS-UTF32-H.bcmap": "09e701c16b91705c4a74e54f9b5548e4",
"pdfjs/cmaps/UniJIS-UTF32-V.bcmap": "b5d631a40f709e3747220de2641b4e39",
"pdfjs/cmaps/Adobe-GB1-3.bcmap": "be5c8267c6fe28d9f4ae11221a3c8c3c",
"pdfjs/cmaps/UniGB-UCS2-H.bcmap": "f19fb20d2b1cb681ef320816e6064b28",
"pdfjs/cmaps/UniKS-UCS2-H.bcmap": "1bccd691db023fbebc2300c5053075f2",
"pdfjs/cmaps/78-V.bcmap": "0d300f0f9e60396df0a524511c245944",
"pdfjs/cmaps/UniCNS-UTF8-H.bcmap": "edcae260fcd8ae26bd68c787c3a9fb19",
"pdfjs/cmaps/90pv-RKSJ-H.bcmap": "87fe105691f63e1ca8fa6269a99e20c8",
"pdfjs/cmaps/ETen-B5-V.bcmap": "20fc6bca6d21e5cad9fb2e650f9ae034",
"pdfjs/cmaps/Ext-RKSJ-V.bcmap": "4b3106c186de7ccf3b56999b6b3bf32c",
"pdfjs/cmaps/78-EUC-V.bcmap": "5d7d0e488fb52b2a4f8d240b0d572e89",
"pdfjs/cmaps/UniJISPro-UTF8-V.bcmap": "870c2e8dbbce67547c940cc04d9aea76",
"pdfjs/cmaps/EUC-H.bcmap": "a148cb650e78045565f5a93f9fdf4352",
"pdfjs/cmaps/KSC-EUC-V.bcmap": "61f1b5baf1ce16facee14cf148554e10",
"pdfjs/cmaps/Add-H.bcmap": "f6efdbb61d3d966df09cc6c298c29868",
"pdfjs/cmaps/Adobe-Japan1-UCS2.bcmap": "35f4e7f02523120aa37c79790a1b48bb",
"pdfjs/cmaps/UniKS-UTF16-H.bcmap": "f3f4d4d463821193c6989f2b65c20863",
"pdfjs/cmaps/Adobe-CNS1-5.bcmap": "6f7e75c26fd017c6070ce087170c79df",
"pdfjs/cmaps/RKSJ-V.bcmap": "4bda602f6d2cdd94ba08c2f9c388e582",
"pdfjs/cmaps/UniJIS-UTF8-V.bcmap": "029c1bbcf404512f1a7fe5d48833d41d",
"pdfjs/cmaps/UniJIS2004-UTF32-H.bcmap": "d8fe0443a0412540621c8717030cea0a",
"pdfjs/cmaps/HKdlb-B5-H.bcmap": "3e1ec904aae270a8be1b6fd4c96326eb",
"pdfjs/cmaps/Adobe-Japan1-0.bcmap": "a066edf925d652e4566741be7aaf2e77",
"pdfjs/cmaps/90pv-RKSJ-V.bcmap": "a6bea88d2434f1daeffe7965347ad534",
"pdfjs/cmaps/83pv-RKSJ-H.bcmap": "94b942a274043dac7fb8c9325a944be9",
"pdfjs/cmaps/Adobe-GB1-1.bcmap": "8cb590d42c29a684b45cd2323d804f2e",
"pdfjs/cmaps/78-RKSJ-V.bcmap": "5c65c928ce1d77770cff741c2f33bc11",
"pdfjs/cmaps/LICENSE": "18b1bb59e2bec1a9142d820c8f2b3a69",
"pdfjs/cmaps/Hankaku.bcmap": "417dcb6fd94965007413db517d3fd067",
"pdfjs/cmaps/KSCms-UHC-V.bcmap": "8a7816d2df1da6d26e916b7c90cdc59c",
"pdfjs/standard_fonts/FoxitFixedItalic.pfb": "1fe3439747ae310e7f40810d4f82a451",
"pdfjs/standard_fonts/FoxitSerifItalic.pfb": "317e621502668c351d7da56d5f49142c",
"pdfjs/standard_fonts/LiberationSans-Regular.ttf": "dceebf9db79d2acf4a12b8ef7c6fda3e",
"pdfjs/standard_fonts/FoxitFixed.pfb": "7a3a4872294289b49d4b2f396d4ec2f4",
"pdfjs/standard_fonts/FoxitSymbol.pfb": "bf32dea01c56a04d7acede124ce34203",
"pdfjs/standard_fonts/FoxitSerifBold.pfb": "1cd12e9c39eb66347c75e32cb1d9660e",
"pdfjs/standard_fonts/FoxitFixedBoldItalic.pfb": "02c104df79fe576e33d0ada201e84ebb",
"pdfjs/standard_fonts/LICENSE_FOXIT": "defd64fe3646eb60a5d01fcbcc8b6b7c",
"pdfjs/standard_fonts/LICENSE_LIBERATION": "f96db970a9a46c5369142b99f530366b",
"pdfjs/standard_fonts/LiberationSans-BoldItalic.ttf": "c190aa8a01fe181754e83d8fe9d6425d",
"pdfjs/standard_fonts/LiberationSans-Bold.ttf": "a720cdc76cacedfaaddc13de2bb7e6b5",
"pdfjs/standard_fonts/FoxitDingbats.pfb": "0ede4a10145bb9a3cfb4cf53fe3e6f22",
"pdfjs/standard_fonts/FoxitSerifBoldItalic.pfb": "727374189158907be1f3da01c224f0f3",
"pdfjs/standard_fonts/LiberationSans-Italic.ttf": "d235bec3a6ae3a86fec2a79f2ab42c97",
"pdfjs/standard_fonts/FoxitSerif.pfb": "65b3795a07441301ba4baacf5b3c9381",
"pdfjs/standard_fonts/FoxitFixedBold.pfb": "4225d6a0b272fc4ce8369911f1184c3c",
"pdfjs/pdf.worker.min.mjs": "e26ae6353d36eac67e8513d43ab7c60c",
"pdfjs/pdf.min.mjs": "7540e6f54b861bea87ad5dc328a6a33f",
"assets/AssetManifest.bin": "2e3204a1a4dc329459765363fb54e905",
"assets/fonts/MaterialIcons-Regular.otf": "99d0861bc5a9472574d8420c5517092c",
"assets/NOTICES": "2385a6907effa0ce7091eea25488e179",
"assets/AssetManifest.bin.json": "886bf024668135000d98729ce0121770",
"assets/assets/fonts/AtkinsonHyperlegible-Bold.ttf": "4de508efffb2d7043a48713a238812db",
"assets/assets/fonts/AtkinsonHyperlegible-Regular.ttf": "43b63ccfb94f25a68c23a34e556753d1",
"assets/assets/fonts/PlusJakartaSans.ttf": "6b68a2205325ea49b65af07e4061f320",
"assets/assets/fonts/Fraunces.ttf": "df89c7ab0af2020b3949cf8a4bece47a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/packages/record_web/assets/js/record.fixwebmduration.js": "1f0108ea80c8951ba702ced40cf8cdce",
"assets/packages/record_web/assets/js/record.worklet.js": "6d247986689d283b7e45ccdf7214c2ff",
"assets/packages/quill_native_bridge_linux/assets/xclip": "d37b0dbbc8341839cde83d351f96279e",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size4-Regular.ttf": "85554307b465da7eb785fd3ce52ad282",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size1-Regular.ttf": "1e6a3368d660edc3a2fbbe72edfeaa85",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Italic.ttf": "ac3b1882325add4f148f05db8cafd401",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Caligraphic-Bold.ttf": "a9c8e437146ef63fcd6fae7cf65ca859",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Math-Italic.ttf": "a7732ecb5840a15be39e1eda377bc21d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size2-Regular.ttf": "959972785387fe35f7d47dbfb0385bc4",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Italic.ttf": "d89b80e7bdd57d238eeaa80ed9a1013a",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Caligraphic-Regular.ttf": "7ec92adfa4fe03eb8e9bfb60813df1fa",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Math-BoldItalic.ttf": "946a26954ab7fbd7ea78df07795a6cbc",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Script-Regular.ttf": "55d2dcd4778875a53ff09320a85a5296",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Fraktur-Bold.ttf": "46b41c4de7a936d099575185a94855c4",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Bold.ttf": "9eef86c1f9efa78ab93d41a0551948f7",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Typewriter-Regular.ttf": "87f56927f1ba726ce0591955c8b3b42d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Bold.ttf": "ad0a28f28f736cf4c121bcb0e719b88a",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Size3-Regular.ttf": "e87212c26bb86c21eb028aba2ac53ec3",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-BoldItalic.ttf": "e3c361ea8d1c215805439ce0941a1c8d",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_AMS-Regular.ttf": "657a5353a553777e270827bd1630e467",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_SansSerif-Regular.ttf": "b5f967ed9e4933f1c3165a12fe3436df",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Main-Regular.ttf": "5a5766c715ee765aa1398997643f1589",
"assets/packages/flutter_math_fork/lib/katex_fonts/fonts/KaTeX_Fraktur-Regular.ttf": "dede6f2c7dad4402fa205644391b3a94",
"assets/FontManifest.json": "69316725221fef03cb2347e307be4d01",
"assets/AssetManifest.json": "5bd53b974cd4740bb73dd41c5c39a04f",
"icons/apple-touch-icon.png": "303bedbb8a6f0667e4ae8f4534ae9d47",
"icons/Icon-192.png": "6d34ecc84fc126273518ff19698b05f1",
"icons/Icon-512.png": "7dacd390afacecdb5d2a3db1af6f2296",
"icons/Icon-maskable-512.png": "7dacd390afacecdb5d2a3db1af6f2296",
"icons/Icon-maskable-192.png": "6d34ecc84fc126273518ff19698b05f1",
"canvaskit/skwasm.js": "694fda5704053957c2594de355805228",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"canvaskit/chromium/canvaskit.js": "671c6b4f8fcc199dcc551c7bb125f239",
"canvaskit/chromium/canvaskit.js.symbols": "a012ed99ccba193cf96bb2643003f6fc",
"canvaskit/chromium/canvaskit.wasm": "b1ac05b29c127d86df4bcfbf50dd902a",
"canvaskit/canvaskit.js": "66177750aff65a66cb07bb44b8c6422b",
"canvaskit/skwasm.js.symbols": "262f4827a1317abb59d71d6c587a93e2",
"canvaskit/canvaskit.js.symbols": "48c83a2ce573d9692e8d970e288d75f7",
"canvaskit/skwasm.wasm": "9f0c0c02b82a910d12ce0543ec130e60",
"canvaskit/canvaskit.wasm": "1f237a213d7370cf95f443d896176460",
"favicon.png": "348e69128f4f1e6b1ec907a3fe560d3d",
"tess/tesseract.min.js": "f986aa1f194139ec6bee969f02a3c707",
"tess/core/tesseract-core-lstm.wasm.js": "a3c227d2e04b7be5d1ef50d75f3a5ee3",
"tess/core/tesseract-core-relaxedsimd-lstm.wasm.js": "f267f4efd6219843707c73b3a9a70604",
"tess/core/tesseract-core-simd-lstm.wasm.js": "2bd630487581a49b7d7cce1bfe42314c",
"tess/lang/eng.traineddata.gz": "fc3fd803ea042eed89dbb5f96dad14f7",
"tess/lang/deu.traineddata.gz": "ea13c902a5167b69c57a332a6b01c873",
"tess/lang/ita.traineddata.gz": "eb3e196f2af29db0296eeb81b781c17d",
"tess/worker.min.js": "b1ab464237e687b323da236fff45ba05",
"flutter_bootstrap.js": "e5c913410e6f34b8cf5009106a61eb87",
"main.dart.js": "7b1ceb80cda64f88e58fb0b8394e44e3"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
