// @ts-ignore
type languageType = {
  title: string;
  subtext: string;
  value: string;
};

export const BASE64STRING: string = "data:image/jpeg;base64,";

export const SERIES_LIST = [
  { id: 13, identitydocumentid: 1, code: "I-AN", text: "I-AN" },
  { id: 12, identitydocumentid: 1, code: "I-BH", text: "I-BH" },
  { id: 4, identitydocumentid: 1, code: "I-FR", text: "I-FR" },
  { id: 11, identitydocumentid: 1, code: "I-GZ", text: "I-GZ" },
  { id: 3, identitydocumentid: 1, code: "I-HR", text: "I-HR" },
  { id: 41, identitydocumentid: 1, code: "II-AN", text: "II-AN" },
  { id: 40, identitydocumentid: 1, code: "II-BH", text: "II-BH" },
  { id: 32, identitydocumentid: 1, code: "II-FR", text: "II-FR" },
  { id: 39, identitydocumentid: 1, code: "II-GZ", text: "II-GZ" },
  { id: 31, identitydocumentid: 1, code: "II-HR", text: "II-HR" },
  { id: 27, identitydocumentid: 1, code: "III-AN", text: "III-AN" },
  { id: 26, identitydocumentid: 1, code: "III-BH", text: "III-BH" },
  { id: 18, identitydocumentid: 1, code: "III-FR", text: "III-FR" },
  { id: 25, identitydocumentid: 1, code: "III-GZ", text: "III-GZ" },
  { id: 17, identitydocumentid: 1, code: "III-HR", text: "III-HR" },
  { id: 45, identitydocumentid: 1, code: "III-KK", text: "III-KK" },
  { id: 22, identitydocumentid: 1, code: "III-NA", text: "III-NA" },
  { id: 23, identitydocumentid: 1, code: "III-NV", text: "III-NV" },
  { id: 24, identitydocumentid: 1, code: "III-QD", text: "III-QD" },
  { id: 28, identitydocumentid: 1, code: "III-QQ", text: "III-QQ" },
  { id: 21, identitydocumentid: 1, code: "III-SM", text: "III-SM" },
  { id: 20, identitydocumentid: 1, code: "III-SR", text: "III-SR" },
  { id: 19, identitydocumentid: 1, code: "III-SU", text: "III-SU" },
  { id: 15, identitydocumentid: 1, code: "III-TN", text: "III-TN" },
  { id: 16, identitydocumentid: 1, code: "III-TV", text: "III-TV" },
  { id: 46, identitydocumentid: 1, code: "II-KK", text: "II-KK" },
  { id: 44, identitydocumentid: 1, code: "II-KS", text: "II-KS" },
  { id: 36, identitydocumentid: 1, code: "II-NA", text: "II-NA" },
  { id: 37, identitydocumentid: 1, code: "II-NV", text: "II-NV" },
  { id: 38, identitydocumentid: 1, code: "II-QD", text: "II-QD" },
  { id: 42, identitydocumentid: 1, code: "II-QQ", text: "II-QQ" },
  { id: 35, identitydocumentid: 1, code: "II-SM", text: "II-SM" },
  { id: 34, identitydocumentid: 1, code: "II-SR", text: "II-SR" },
  { id: 33, identitydocumentid: 1, code: "II-SU", text: "II-SU" },
  { id: 29, identitydocumentid: 1, code: "II-TN", text: "II-TN" },
  { id: 43, identitydocumentid: 1, code: "II-TS", text: "II-TS" },
  { id: 30, identitydocumentid: 1, code: "II-TV", text: "II-TV" },
  { id: 47, identitydocumentid: 1, code: "I-KK", text: "I-KK" },
  { id: 8, identitydocumentid: 1, code: "I-NA", text: "I-NA" },
  { id: 9, identitydocumentid: 1, code: "I-NV", text: "I-NV" },
  { id: 10, identitydocumentid: 1, code: "I-QD", text: "I-QD" },
  { id: 14, identitydocumentid: 1, code: "I-QQ", text: "I-QQ" },
  { id: 7, identitydocumentid: 1, code: "I-SM", text: "I-SM" },
  { id: 6, identitydocumentid: 1, code: "I-SR", text: "I-SR" },
  { id: 5, identitydocumentid: 1, code: "I-SU", text: "I-SU" },
  { id: 1, identitydocumentid: 1, code: "I-TN", text: "I-TN" },
  { id: 2, identitydocumentid: 1, code: "I-TV", text: "I-TV" },
  { id: 49, identitydocumentid: 1, code: "T", text: "T" },
  { id: 48, identitydocumentid: 1, code: "TA", text: "TA" },
  { id: 51, identitydocumentid: 1, code: "TT", text: "TT" },
  { id: 50, identitydocumentid: 1, code: "ww", text: "ww" }
];


export const PATIENT_TYPE_SELECT_LIST = [
  {
    value: null,
    text_ru: 'Все',
    [`text_uz-cyrl`]:"Ҳаммаси",
    [`text_uz-latn`]:"Hammasi",
    qr:"Все"
  },
  {
    value: 1,
    text_ru: 'Keksa',
    [`text_uz-cyrl`]:"Keksa",
    [`text_uz-latn`]:"Keksa",
    text_qr:"Keksa"
  },
  {
    value: 2,
    text_ru: 'Nogiron',
    [`text_uz-cyrl`]:"Nogiron",
    [`text_uz-latn`]:"Nogiron",
    text_qr:"Nogiron"
  },
]