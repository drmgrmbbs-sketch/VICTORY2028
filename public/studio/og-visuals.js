/* Distinct subject symbols; Atlas previews are derived from map data, not stock photos. */
const OG_SUBJECT_SYMBOLS=[
 'M4 21V9l8-6 8 6v12M2 21h20M7 10v8m5-8v8m5-8v8M3 9h18',
 'M3 20h18M6 18V8h12v10M3 8l9-5 9 5M9 11v6m6-6v6',
 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3q7 9 0 18q-7-9 0-18',
 'M9 7a3 3 0 1 0 6 0a3 3 0 0 0-6 0M4 21v-3q0-5 8-5t8 5v3M3 7v7m18-7v7',
 'M2 19l6-12 5 8 4-6 5 10zM7 19l5-5',
 'M4 20h16M7 17V9m5 8V9m5 8V9M3 8l9-5 9 5z',
 'M3 5h18v15H3zM7 9h3v3H7zm7 0h3m-3 4h3M7 16h10',
 'M12 3v18M5 8h14M5 8l-3 7h6zm14 0-3 7h6zM8 21h8',
 'M3 9h6l3 3 3-3h6M3 9l4-4 5 2 5-2 4 4M3 9v8l5 3 4-4 4 4 5-3V9',
 'M3 21h18M6 17v-5m6 5V8m6 9V4M4 9l6-4 5 1 5-4',
 'M12 22V8M12 15Q2 15 3 6q9 0 9 9M12 11q0-8 8-8q1 8-8 8',
 'M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4M4 6q8-6 16 12M20 6Q4 0 4 18M12 2q-8 10 0 20q8-10 0-20',
 'M4 20q-3-14 16-17q2 16-16 17M4 20l12-12M9 15v-5m0 5h5',
 'M12 3L2 21h20zM12 9v5m0 3v1',
 'M12 2l8 4v7q0 5-8 9q-8-4-8-9V6zM8 12l3 3 6-7',
 'M12 3v18M5 8h14M5 8l-3 7h6zm14 0-3 7h6zM8 21h8M9 3h6',
 'M4 3h12l4 4v14H4zM16 3v5h4M7 12h10m-10 4h7',
 'M4 4h16v16H4zM7 8h4m-2-2v4m5-3h3M7 15h4m3-2 3 4m0-4-3 4',
 'M4 5h16v15H4zM8 9q8-6 8 4q0 7-6 3q-4-4 2-5',
 'M3 20L10 4h4l7 16M6 14h12',
 'M3 4h7q2 0 2 3q0-3 2-3h7v16h-7q-2 0-2 2q0-2-2-2H3zM12 7v15',
 'M4 4h16v16H4zM7 8h4m-4 4h7m-7 4h10M15 7h2v3h-2z',
 'M4 4h16v16H4zM7 7h5v5H7zm8 0h2m-2 4h2M7 15h10m-10 3h10',
 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 'M5 3h14v18H5zM8 8l2 2 4-4M8 14h8m-8 3h8'
];
const ogDistinctSubjects=subjectPage;subjectPage=function(...args){let html=ogDistinctSubjects(...args);if(subject)return html;let i=0;return html.replace(/<img src="assets\/og17\/subject-\d+\.webp"[^>]*>/g,()=>`<span class="og-subject-art" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="${OG_SUBJECT_SYMBOLS[i++]||OG_SUBJECT_SYMBOLS[0]}"/></svg></span>`)};
ogMapCard=function(m){return `<button class="og-map-card" data-og-map-name="${esc(m[1])}" onclick="ogMapOpen(${jarg(m[0])})"><img src="assets/map/previews/${m[0]}.webp" alt="${esc(m[1])} overview" width="320" height="180" loading="lazy" decoding="async"><span><small>${m[3]}</small><b>${m[1]}</b></span><i aria-hidden="true">↗</i></button>`};
const ogSubjectDestination=v1OpenSubject;v1OpenSubject=function(s){if(s==='PYQ'){subject='';route='tests';if(location.hash!=='#tests')location.hash='tests';else render();return}return ogSubjectDestination(s)};
