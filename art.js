// Shared line icons and original illustrations.
const paths = {
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',external:'M5 19 19 5M6 5h13v13',down:'m6 9 6 6 6-6',plus:'M12 5v14M5 12h14',close:'M6 6l12 12M18 6 6 18',menu:'M3 5h18M3 12h18M3 19h18',
 globe:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM2.5 12h19M12 2.5c-5.3 5-5.3 14 0 19 5.3-5 5.3-14 0-19Z',
 heart:'M12 20.5C10 19 2 13.4 2 8.5A5.25 5.25 0 0 1 12 6.2a5.25 5.25 0 0 1 10 2.3c0 4.9-8 10.5-10 12Z',
 mark:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-4.5L5 21Z',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 grad:'m1.5 8.7 10.5-5 10.5 5-10.5 5zm4 2v5.5q6.5 5.1 13 0v-5.5M22 9v6.5',
 book:'M12 6Q8 3 2 4v14q6-.8 10 2 4-2.8 10-2V4q-6-1-10 2Zm0 0v14',
 college:'m2 8 10-5 10 5ZM3 20h18M5 11v6m5-6v6m4-6v6m5-6v6',
 check:'m4 13 5 5L20 6',list:'M10 5h11M10 12h11M10 19h11M2 5l1.5 1.5L6 3.6M2 12l1.5 1.5L6 10.6M2 19l1.5 1.5L6 17.6',
 search:'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2.2 5.8 5.2 5.2',
 cal:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7.5 3v4m9-4v4M3 10h18m-12 5 2.2 2.2 4.5-4.5',
 message:'M12 3c-5.5 0-10 3.7-10 9a8 8 0 0 0 3 6l-1 4 5-2q1.5.5 3 .5c5.5 0 10-3.7 10-8.5s-4.5-9-10-9Zm-4 7h8m-8 4h5',
 mail:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm-1 1 9 7 9-7',
 calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2Zm2 5h8m-8 5h.1m4 0h.1m4 0h.1M8 16h.1m4 0h.1m4 0v2',
 award:'M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM8 15l-2 7 6-3 6 3-2-7m-7-6 2 2 4-4',
 print:'M6 9V3h12v6M6 17H4q-2 0-2-2v-4q0-2 2-2h16q2 0 2 2v4q0 2-2 2h-2M6 14h12v7H6Zm12-2h.1',
 download:'M12 2v13m-5-5 5 5 5-5M3 16v4q0 1 1 1h16q1 0 1-1v-4',
 copy:'M9 9h12v12H9ZM5 15H3V3h12v2',info:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 11v5m0-9v.2',
 wallet:'M20 8V6q0-2-2-2H6Q3 4 3 7t3 3h15v10H6q-3 0-3-3V7m18 6h-5v4h5',
 plane:'m3 14 7-4-4-7L8 2l7 6 5-3q4-1 2 3l-6 4 1 8-2 1-4-7-5 3 .3 3-1.3.6-3-5.5Z',
 filter:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm6 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 6v6l4 2',
};
function icon(id,size=20) {
 const shape=id==='wa'?'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 1a10.8 10.8 0 0 0-9.3 16.3L1.1 23l5.9-1.5A10.87 10.87 0 1 0 12 1Zm0 2A8.9 8.9 0 1 1 7.4 19.5l-.35-.2-3.15.8.86-3.1-.22-.4A8.9 8.9 0 0 1 12 3Zm-3.4 3.9c-.64 0-1.85.98-1.85 2.68 0 1.55 1.19 3.37 2.46 4.67 1.39 1.43 3.43 2.63 5.42 2.86 1.17.13 2.84-.68 2.94-2.01.02-.31.09-.59-.2-.78l-2.6-1.29q-.43-.17-.66.2l-1.01 1.2q-.21.25-.56.04a8.1 8.1 0 0 1-3.28-2.99q-.19-.28.03-.5l.78-.99q.13-.23.04-.5l-.99-2.28q-.13-.31-.52-.31Z"/>':`<path d="${paths[id]}"/>`;
 return `<svg aria-hidden="true" class="ico i-${id}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`
}
const airPath=`<svg class="airpath" viewBox="0 0 212 106" aria-hidden="true"><path d="M3 95C44 95 106 67 87 45 71 26 52 60 82 70 106 78 139 57 165 30" stroke="#277f8c" stroke-linecap="round" stroke-dasharray="4 6" stroke-width="1.8" fill="none"/><path d="M169 26 205 8 192 44l-8-13-8 5 3-9Z" fill="#0c8880"/><path d="m179 27 26-19-21 23-8 5Z" fill="#13546a"/><path d="m171 27 34-19-26 19Z" fill="#48b8ad"/></svg>`;
const flagBD='<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#006a4e" d="M0 0h30v20H0z"/><circle cx="13.5" cy="10" r="6.3" fill="#f42a41"/></svg>';
const flagUK='<svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#173675" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4.3" d="m0 0 30 20M30 0 0 20"/><path stroke="#cf142b" stroke-width="1.5" d="m0 0 30 20M30 0 0 20"/><path d="M15 0v20M0 10h30" stroke="white" stroke-width="7"/><path d="M15 0v20M0 10h30" stroke="#cf142b" stroke-width="4"/></svg>';
const brand=`<a class="brand" href="#home" aria-label="Thames Padma Education"><img width="50" height="47" src="assets/mark.svg" alt=""><span>Thames Padma<small>Education</small></span></a>`;
const underline='<svg class="swash" aria-hidden="true" viewBox="0 0 350 21" preserveAspectRatio="none"><path fill="#f8b735" d="M4 14Q168-12 342 11C359 16 338 16 327 15Q186 5 8 21Q-1 20 4 14"/></svg>';
function illustration(i) {
 const graphics=[
 '<path fill="white" d="M18 37 62 14l44 23v5H18ZM25 47h9v29h-9zm20 0h9v29h-9zm24 0h9v29h-9zm20 0h9v29h-9zM20 76h83v6H20zm-6 7h95v6H14z"/><path d="m15 37 47-25 47 25Z" fill="currentColor"/><circle cx="62" cy="28" r="5" fill="white"/><path d="M22 47h78"/><path d="M25 76V48m21 28V48m23 28V48m20 28V48" stroke-width="4"/><g transform="rotate(-12 93 73)"><path d="m99 78 13 15" stroke-width="8"/><circle cx="89" cy="67" r="17" fill="#ffd377"/><circle cx="89" cy="67" r="11" fill="#fff"/><path d="M83 68q0-6 7-7" opacity=".6"/></g>',
 '<g transform="rotate(-9 62 55)"><rect x="28" y="19" width="61" height="72" rx="6" fill="currentColor"/><rect x="33" y="24" width="51" height="62" rx="3" fill="white"/><rect x="46" y="14" rx="4" width="25" height="15" fill="#ffd477"/><path d="m41 42 3 3 5-6m-8 18 3 3 5-6m-8 18 3 3 5-6M56 42h20M56 57h17M56 72h13"/></g><path d="m75 76 27-45 9 5-27 45-11 8Z" fill="#ffcc70"/><path d="m99 36 9 5M75 76l9 5-11 8Z" fill="white"/>',
 '<g transform="rotate(8 62 55)"><path d="M47 52 35 89l16-7 9 11 5-36m13-5 13 37-17-7-9 11-4-34" fill="currentColor"/><path d="m62 8 11 5 11 1 4 11 7 8-3 11 1 10-10 6-6 9-12-1-11 4-8-7-11-4-1-11-6-10 5-10 2-11 11-3 7-7Z" fill="white"/><circle cx="62" cy="39" r="22" fill="#ffcc67"/><path fill="white" d="m62 25 4 10 10 1-8 7 2 10-8-6-9 6 3-10-8-7 10-1Z"/></g>',
 '<g transform="rotate(9 65 60)"><rect x="43" y="20" rx="3" width="30" height="26" fill="white"/><rect x="49" y="26" rx="3" width="18" height="20" fill="none"/><rect x="31" y="36" rx="7" width="56" height="51" fill="currentColor"/><rect x="23" y="36" rx="7" width="56" height="51" fill="white"/><path d="M35 45v34m14-34v34m14-34v34M34 88v5m39-5v5" stroke-width="4"/></g><g transform="rotate(-17 86 59)"><rect x="68" y="37" width="36" height="49" rx="4" fill="#ffd174"/><circle cx="86" cy="58" r="11" fill="white"/><path d="M75 58h22M86 47c-7 6-7 16 0 22 7-6 7-16 0-22ZM78 76h16"/></g>'
 ];
 return `<svg viewBox="0 0 128 106" class="service-art" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5"><circle cx="61" cy="54" r="48" fill="currentColor" opacity=".085" stroke="none"/>${graphics[i]}<path d="M11 49v10m-5-5h10m84-42v12m-6-6h12" stroke-width="2.7"/><circle cx="20" cy="28" r="2.5" stroke="none" fill="#e9ad39"/></svg>`
}
