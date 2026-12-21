// Original 24px line icons
const shapes={
branch:'M6 8v8M6 14c0-5 12 1 12-6M9 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M9 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
open:'M3 19V5q0-1 1-1h6l3 3h7v3M3 19l3-8h16l-3 9H3z',
folders:'M2 14V4h7l2 2h7v2M6 20V9h6l2 2h8v9Z',
alert:'M12 3q1-1 2 1l8 15q0 2-2 2H4q-2 0-2-2L10 4q1-2 2-1ZM12 9v5m0 3h.01',
lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
back:'m10 5-7 7 7 7M3 12h18',
archive:'M3 3h18v5H3zM5 8v13h14V8M10 12h4',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
plus:'M4 12h16m-8-8v16',
search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0Zm-2 5 6 6',
move:'M21 11V7H12L9 4H3v16h11M13 16h9m-4-4 4 4-4 4',
folder:'M3 5h7l3 3h8v12H3z',
ok:'m5 12 5 5L20 6',

help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 0 1 6 0c0 2.6-3 2.5-3 5M12 17h.01',
moon:'M20.8 14a9 9 0 0 1-11-11 9.2 9.2 0 1 0 11 11Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',
upload:'M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6',
download:'M12 3v13m-5-5 5 5 5-5M4 15v6h16v-6',
arrow:'M4 12h16m-7-7 7 7-7 7',
spark:'M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6M19 17v4m-2-2h4',
shield:'M12 2q4 3 9 3 0 13-9 17Q3 18 3 5q5 0 9-3ZM8 12l3 3 5-6',
left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',close:'M5 5l14 14M19 5 5 19'
};
export function icon(name){
 if(!shapes[name])throw new Error(name);
 return '<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[name]+'"/></svg>';
}
