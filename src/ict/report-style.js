// Shared between the on-screen preview, self-contained download and print document.
export const paperStyle = `
.irPage{font:14px/1.55 system-ui,sans-serif;color:#183046;background:white;max-width:860px;margin:auto;overflow-wrap:anywhere}
.irPage .irBand{display:flex;justify-content:space-between;color:#036960;font-weight:700;font-size:13px;border-bottom:2px solid #183e5e;padding:0 0 10px}
.irPage h2{margin:16px 0 2px;font-size:24px;line-height:1.4;letter-spacing:-.02em}
.irPage .irTopic{color:#47617b;margin-bottom:13px}
.irPage .irIdentity{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px}
.irPage .irItem{margin-bottom:13px;white-space:pre-wrap;break-inside:avoid;border-bottom:1px solid #d0dfe8;padding-bottom:7px}
.irPage .irItem b{display:block;color:#174768;padding-bottom:3px}
.irPage table{border-collapse:collapse;width:100%;table-layout:fixed;margin:16px 0;font-size:13px}
.irPage th,.irPage td{padding:7px 8px;border:1px solid #c1d4de;text-align:left;vertical-align:top;white-space:pre-wrap;overflow-wrap:anywhere}
.irPage thead th{background:#173f5d;color:white}
.irPage tbody th{color:#1e4860;background:#f0f6f8}
.irPage tr{break-inside:avoid}
.irPage .ir-pass{color:#04685c}
.irPage .ir-fail{color:#a74122}
.irPage .irSource{font-size:12px;color:#506079}
@media screen and (max-width:640px){
.irPage .irIdentity{grid-template-columns:1fr 1fr}
.irPage .irIdentity .irItem:first-child{grid-column:span 2}
.irPage table,.irPage tbody,.irPage tr{display:block}
.irPage thead{display:none}
.irPage tr{margin-bottom:12px}
.irPage tbody th,.irPage td{display:block}
.irPage td:before{display:block;font-size:11px;color:#516074;font-weight:700;content:attr(data-label)}
}
@media print{
.irPage{font-size:10pt;line-height:1.35;print-color-adjust:exact;-webkit-print-color-adjust:exact}
.irPage table{font-size:9pt}
.irPage h2{font-size:17pt}
.irPage .irItem{margin-bottom:9px}
.irPage th,.irPage td{padding:5px}
}
`;
