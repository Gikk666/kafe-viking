// =====================================================================
// gambar.js : semua gambar SVG (kru, kapal, makanan, minuman)
// File ini hanya soal tampilan, bukan bagian inti OOP.
// =====================================================================

const T = "#3B3767"; // warna tinta untuk garis tepi

// ---------- Bagian wajah gaya anime ----------
// Satu mata besar: putih mata, iris, pupil, kilau, lalu bulu mata
const mata = (x, warna, gelap, arah) => `
  <g transform="translate(${x} 108)">
    <ellipse rx="13" ry="16" fill="#fff"/><g class="iris">
    <ellipse cy="1" rx="10" ry="14" fill="${warna}"/>
    <path d="M-10 1A10 14 0 0 1 10 1Q0 -5 -10 1Z" fill="${gelap}"/>
    <ellipse cy="2" rx="4" ry="6.5" fill="${T}"/>
    <circle cx="-4" cy="-6" r="4.2" fill="#fff"/><circle cx="4.5" cy="8" r="2.2" fill="#fff"/></g>
    <path d="M${-15 * arah} -4Q${-8 * arah} -19 ${4 * arah} -17Q${13 * arah} -15 ${15 * arah} -4L${18 * arah} -8" fill="none" stroke="${T}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
const pipi = `<path d="M62 129l-4 7M69 130l-4 7M135 130l-4 7M142 129l-4 7" stroke="#F2795F" stroke-width="2.6" stroke-linecap="round"/>`;
const muka = kulit => `
  <path d="M84 145v26h32v-26Z" fill="#EFB99B" stroke="${T}" stroke-width="3"/>
  <path d="M52 88C52 128 72 148 100 159C128 148 148 128 148 88C148 48 52 48 52 88Z" fill="${kulit}" stroke="${T}" stroke-width="3.5"/>`;
const kepang = (x, arah) => `
  <g fill="#F47B2B" stroke="${T}" stroke-width="3.2" stroke-linejoin="round">
    ${[118, 138, 158].map((y, i) => `<path d="M${x} ${y - 12}Q${x + 17 * arah} ${y - 8} ${x + 12 * arah} ${y + 10}Q${x} ${y + 16} ${x - 8 * arah} ${y + 8}Q${x - 14 * arah} ${y - 6} ${x} ${y - 12}Z"/>`).join("")}
    <rect x="${x - 9 + arah * 2}" y="166" width="18" height="9" rx="3" fill="#FFC42E"/>
    <path d="M${x - 7 + arah * 2} 175h14l-3 20h-8Z"/>
  </g>`;

// ---------- Tiga kru kedai ----------
const KRU = {
  // Runa, kapten: helm kebesaran, dua kepang, selalu semangat
  runa: `
    <path d="M30 200Q36 164 78 164H122Q164 164 170 200Z" fill="#2F7FC1" stroke="${T}" stroke-width="3.5"/>
    ${muka("#FFE6D3")}
    <path d="M58 172q8-14 18-6 8-10 18 0 10-10 18 0 10-8 18 6-6 16-18 10-10 12-18 2-10 8-18-2-12 6-18-10Z" fill="#fff" stroke="${T}" stroke-width="3"/>
    ${mata(77, "#3DBE8B", "#177556", -1)}${mata(123, "#3DBE8B", "#177556", 1)}
    <path d="M62 84l22 5M138 84l-22 5" stroke="#B94F14" stroke-width="4.5" stroke-linecap="round"/>
    ${pipi}
    <path d="M86 134Q100 130 114 134Q113 152 100 152Q87 152 86 134Z" fill="#A81E2C" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M91 146q9-7 18 0-9 9-18 0Z" fill="#FF8C8C"/><path d="M106 133.5l3 6 3-5.5Z" fill="#fff"/>
    ${kepang(44, -1)}${kepang(156, 1)}
    <path d="M46 106Q38 52 100 44Q162 52 154 106L143 84L136 102L124 76L113 97L101 74L88 98L78 76L65 102L58 84Z" fill="#F47B2B" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M64 74q14-10 30-11M112 64q14 2 24 10" stroke="#FFC08A" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M47 58C14 58 4 30 14 4C22 26 34 32 58 34ZM153 58C186 58 196 30 186 4C178 26 166 32 142 34Z" fill="#FFF1CF" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M40 72C38 24 72 6 100 6C128 6 162 24 160 72Q100 48 40 72Z" fill="#B7C4D6" stroke="${T}" stroke-width="3.5"/>
    <path d="M58 40Q66 20 86 15" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
    <path d="M40 72Q100 46 160 72L159 60Q100 34 41 60Z" fill="#FFC42E" stroke="${T}" stroke-width="3.2"/>
    <path d="M93 6h14l-2 40h-10Z" fill="#FFC42E" stroke="${T}" stroke-width="3"/>`,

  // Bjarni, juru masak: badan besar, jenggot tebal, mabuk laut
  bjarni: `
    <path d="M8 200Q12 156 66 154H134Q188 156 192 200Z" fill="#C8443A" stroke="${T}" stroke-width="3.5"/>
    <path d="M50 88C50 128 72 148 100 159C128 148 150 128 150 88C150 44 50 44 50 88Z" fill="#F6D9BE" stroke="${T}" stroke-width="3.5"/>
    <path d="M58 116Q66 126 82 120M142 116Q134 126 118 120" stroke="#9CCB7A" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M38 92C26 150 58 196 78 184Q90 204 100 186Q110 204 122 184C142 196 174 150 162 92Q150 116 126 120Q112 112 100 118Q88 112 74 120Q50 116 38 92Z" fill="#8A4B24" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M56 142q4 20 16 28M144 142q-4 20-16 28M100 152v22" stroke="#6B3615" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M84 136q5-7 10 0t11 0 11 0" stroke="${T}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g fill="#fff" stroke="${T}" stroke-width="3"><circle cx="78" cy="98" r="10"/><circle cx="122" cy="98" r="10"/></g>
    <g class="iris"><circle cx="80" cy="99" r="4" fill="${T}"/><circle cx="120" cy="99" r="4" fill="${T}"/></g>
    <path d="M62 86Q76 72 92 84M138 86Q124 72 108 84" stroke="#6B3615" stroke-width="8" stroke-linecap="round" fill="none"/>
    <ellipse cx="100" cy="110" rx="8" ry="6" fill="#EFB18E" stroke="${T}" stroke-width="3"/>
    <path d="M46 70Q36 60 44 46Q30 24 56 18Q70 -4 100 6Q130 -4 144 18Q170 24 156 46Q164 60 154 70Q100 54 46 70Z" fill="#fff" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M68 24q6 12 4 26M100 18v28M132 24q-6 12-4 26" stroke="#BFD3E6" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M46 72Q100 54 154 72L153 58Q100 42 47 58Z" fill="#2F7FC1" stroke="${T}" stroke-width="3.2"/>
    <path d="M164 66q12 16 0 22-12-6 0-22Z" fill="#fff" stroke="${T}" stroke-width="2.6"/>`,

  // Ylva, peracik minuman: tudung serigala, selalu mengantuk
  ylva: `
    <path d="M28 200Q34 160 76 160H124Q166 160 172 200Z" fill="#59678F" stroke="${T}" stroke-width="3.5"/>
    <path d="M40 60L28 8L74 34ZM160 60L172 8L126 34Z" fill="#7887B0" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M46 44L39 23L60 36ZM154 44L161 23L140 36Z" fill="#F4B6C6"/>
    <path d="M100 18C36 18 24 84 34 164Q66 190 100 180Q134 190 166 164C176 84 164 18 100 18Z" fill="#7887B0" stroke="${T}" stroke-width="3.5"/>
    <path d="M50 78Q38 130 52 160L74 164V80ZM150 78Q162 130 148 160L126 164V80Z" fill="#E9EFFB" stroke="${T}" stroke-width="3.2" stroke-linejoin="round"/>
    ${muka("#FFEDE2")}
    ${mata(77, "#9B7BEA", "#5636A8", -1)}${mata(123, "#9B7BEA", "#5636A8", 1)}
    <path d="M60 88H94V105Q77 99 60 105ZM106 88H140V105Q123 99 106 105Z" fill="#FFEDE2"/>
    <path d="M60 106Q77 98 94 106M140 106Q123 98 106 106" stroke="${T}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    ${pipi}
    <path d="M95 141q5 3.5 10 0" stroke="${T}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <path d="M44 110Q36 50 100 46Q164 50 156 110L146 88Q140 96 134 84L126 98L112 74L102 98L90 76L78 98L68 84Q60 98 54 88Z" fill="#E9EFFB" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M62 78q10-14 28-16M116 62q16 3 24 14" stroke="#B9C8E8" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M36 92Q32 32 100 30Q168 32 164 92Q158 50 100 48Q42 50 36 92Z" fill="#fff" stroke="${T}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M86 172h28l-14 14Z" fill="#FFC42E" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>`
};
const wajah = nama => `<svg viewBox="0 0 200 200" aria-hidden="true">${KRU[nama]}</svg>`;

// ---------- Kapal kedai ----------
// Kru di kapal bisa ditekan, jadi tiap kru diberi peran tombol
const kruKapal = (nama, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <g class="kru" data-kru="${nama}" role="button" tabindex="0" aria-label="Sapa ${nama}">${KRU[nama]}</g></g>`;
const garisLayar = [0, 1, 2, 3, 4, 5, 6].map(i =>
  `<rect x="${200 + i * 88}" y="20" width="88" height="300" fill="${i % 2 ? "#fff" : "#D92B3A"}"/>`).join("");
const KAPAL = `<svg viewBox="0 0 1000 600" role="group" aria-label="Kru kedai">
  <defs><clipPath id="layar"><path d="M226 62Q500 40 774 62Q806 180 772 300Q500 256 228 300Q194 180 226 62Z"/></clipPath></defs>
  <path d="M500 22L90 300M500 22L900 280" stroke="${T}" stroke-width="3"/>
  <path d="M500 10l84 14-84 20Z" fill="#FFC42E" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
  <rect x="490" y="8" width="20" height="450" fill="#8A4B24" stroke="${T}" stroke-width="4"/>
  <g clip-path="url(#layar)">${garisLayar}<path d="M180 330V240Q500 200 820 240V330Z" fill="${T}" opacity=".14"/></g>
  <path d="M226 62Q500 40 774 62Q806 180 772 300Q500 256 228 300Q194 180 226 62Z" fill="none" stroke="${T}" stroke-width="5"/>
  <path d="M204 60Q500 36 796 60" stroke="${T}" stroke-width="20" stroke-linecap="round" fill="none"/>
  <path d="M204 60Q500 36 796 60" stroke="#8A4B24" stroke-width="12" stroke-linecap="round" fill="none"/>
  ${kruKapal("bjarni", 226, 262, 0.96)}${kruKapal("ylva", 598, 272, 0.92)}${kruKapal("runa", 406, 262, 0.96)}
  <path d="M66 340C44 268 30 200 74 186C108 178 116 220 86 224" stroke="${T}" stroke-width="38" stroke-linecap="round" fill="none"/>
  <path d="M66 340C44 268 30 200 74 186C108 178 116 220 86 224" stroke="#8A4B24" stroke-width="29" stroke-linecap="round" fill="none"/>
  <path d="M914 392C962 300 950 230 906 196" stroke="${T}" stroke-width="50" fill="none"/>
  <path d="M914 392C962 300 950 230 906 196" stroke="#1FA58A" stroke-width="41" fill="none"/>
  <path d="M944 300l-32-8M948 268l-34-1M940 236l-30 10" stroke="#8FE3C4" stroke-width="7" stroke-linecap="round"/>
  <g stroke="${T}" stroke-width="5" stroke-linejoin="round">
    <path d="M886 146L862 104L904 122L910 82L934 118Z" fill="#FFC42E"/>
    <path d="M930 176Q934 214 948 214Q962 212 954 176Z" fill="#FF7A8A"/>
    <path d="M874 200C856 148 884 116 924 116C968 118 994 140 992 162C990 182 964 184 940 180L912 216Z" fill="#1FA58A"/>
    <path d="M938 181l7 13 8-12 7 11 8-13" fill="#fff" stroke-width="4"/>
    <circle cx="920" cy="146" r="19" fill="#fff"/>
  </g>
  <g class="iris"><circle cx="924" cy="149" r="7" fill="${T}"/></g><circle cx="978" cy="150" r="3.5" fill="${T}"/>
  <path d="M30 318C70 420 160 446 300 452H700C840 446 912 414 950 312L978 326C966 470 880 590 720 600H280C120 590 26 470 14 332Z" fill="#A65D2E" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M24 384C70 480 170 500 300 504H700C840 498 920 470 966 384M54 460C110 530 190 548 300 552H700C820 548 890 520 936 460" stroke="#6B3615" stroke-width="4" fill="none"/>
  <path d="M30 318C70 420 160 446 300 452H700C840 446 912 414 950 312L978 326C940 440 850 470 700 474H300C150 470 60 440 14 332Z" fill="#FFC42E" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>
</svg>`;

// ---------- Langit, gunung, dan awan di belakang kapal ----------
const awan = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 60Q-6 34 24 32Q30 0 66 8Q92 -20 124 6Q160 0 164 32Q196 34 190 60Z" fill="#fff"/>
  <path d="M0 60Q-3 44 12 38Q40 54 76 44Q120 58 164 40Q192 44 190 60Z" fill="#D3EEFB"/></g>`;
const gunung = (x, y, l, t) => `
  <path d="M${x - l} ${y}L${x} ${y - t}L${x + l} ${y}Z" fill="#7FA9D6"/>
  <path d="M${x} ${y - t}L${x + l} ${y}H${x + l * 0.25}Z" fill="#5F8AC0"/>
  <path d="M${x - l * 0.36} ${y - t * 0.64}L${x} ${y - t}L${x + l * 0.36} ${y - t * 0.64}L${x + l * 0.18} ${y - t * 0.72}L${x + l * 0.06} ${y - t * 0.56}L${x - l * 0.1} ${y - t * 0.7}Z" fill="#fff"/>`;
const LANGIT = `<svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  ${awan(90, 90, 1.5)}${awan(1190, 60, 1.7)}${awan(420, 210, 0.9)}${awan(1050, 250, 0.8)}
  ${gunung(180, 600, 330, 330)}${gunung(1430, 600, 340, 370)}${gunung(470, 600, 240, 210)}${gunung(1140, 600, 260, 230)}
</svg>`;

// ---------- Makanan dan minuman (kotak 100 x 100) ----------
const g = isi => `<g stroke="${T}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${isi}</g>`;
const uap = `<path d="M38 20q-6-7 0-13t0-9M52 18q-6-7 0-13t0-9M66 20q-6-7 0-13t0-9" transform="translate(0 6)" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
const piring = `<ellipse cx="50" cy="80" rx="44" ry="11" fill="#fff"/><ellipse cx="50" cy="78" rx="32" ry="6" fill="#D3EEFB" stroke="none"/>`;
const api = `<path d="M0 0C-9 -8 -3 -15 -4 -22C4 -17 4 -13 6 -10C8 -12 8 -14 8 -16C14 -8 10 0 4 1Z" fill="#FF5A36"/><path d="M2 0C-2 -5 2 -8 2 -11C7 -7 7 -2 3 0Z" fill="#FFC42E" stroke="none"/>`;

const HIDANGAN = {
  iga: piring + `<path d="M16 72Q12 46 34 42L74 36Q90 40 86 62L82 74Q50 82 16 72Z" fill="#A5432A"/>
    <path d="M22 52Q40 44 78 42" stroke="#E27A4C" stroke-width="5" fill="none"/>
    <path d="M32 46l-4 28M46 43l-2 34M60 41v35M73 39l3 35" stroke="#6E2617" fill="none"/>
    <g fill="#FFF1CF"><path d="M27 43l-5-17q6-6 9 1l3 14ZM42 41l-3-18q6-6 9 1l1 15ZM57 39l-1-18q6-6 9 1v15ZM71 37l2-17q6-5 9 2l-3 16Z"/></g>`,
  paha: piring + `<path d="M60 40L78 20Q74 10 83 10Q88 4 92 11Q100 14 94 21Q92 29 84 26L68 48Z" fill="#FFF1CF"/>
    <path d="M14 58Q12 36 36 32Q60 28 70 42Q76 60 58 72Q40 82 24 76Q14 72 14 58Z" fill="#C9692F"/>
    <path d="M24 50Q28 40 42 38" stroke="#F3AE6C" stroke-width="6" fill="none"/>
    <path d="M36 66q10 2 18-6M30 58q5 1 8-2" stroke="#8F3F18" fill="none"/>`,
  sup: `<path d="M8 48H92Q90 88 50 90Q10 88 8 48Z" fill="#8A4B24"/><path d="M12 62Q50 72 88 62" stroke="#FFC42E" stroke-width="4" fill="none"/>
    <ellipse cx="50" cy="48" rx="42" ry="13" fill="#FFF1CF"/>
    <path d="M44 50Q46 34 52 25L38 9Q52 9 57 18Q62 9 76 9L62 25Q68 36 66 50Z" fill="#7FB7DE"/>
    <circle cx="28" cy="48" r="6" fill="#FF8A3C"/><circle cx="76" cy="47" r="5.5" fill="#FF8A3C"/><path d="M36 53l6-4M68 53l4-5" stroke="#3E9B4F" stroke-width="4"/>`,
  nasi: piring + `<path d="M14 76Q14 40 50 38Q86 40 86 76Q50 86 14 76Z" fill="#E8A13C"/>
    <path d="M22 68l5 2M30 58l4 3M72 60l4-3M78 70l-5 1M36 74h5M62 75h5" stroke="#B4671B"/>
    <path d="M24 64l4-3M76 66l3 3M66 72l4 2" stroke="#3E9B4F" stroke-width="4"/>
    <path d="M26 48Q22 30 44 32Q58 20 70 34Q84 40 74 52Q64 62 50 56Q32 62 26 48Z" fill="#fff"/><circle cx="51" cy="43" r="10" fill="#FFB627"/><path d="M46 39q3-4 7-3" stroke="#fff" stroke-width="3" fill="none"/>`,
  roti: piring + `<path d="M20 76L58 30L67 37L30 84Z" fill="#D98E45"/>
    <path d="M50 38Q42 18 60 8Q64 22 78 26Q92 30 92 46Q76 58 62 46Z" fill="#EDB063"/>
    <path d="M58 16Q62 30 84 40" stroke="#FBDDA4" stroke-width="5" fill="none"/><path d="M34 66l8 5M42 56l8 5" stroke="#9B5320"/>`,
  gulung: piring + `<path d="M16 56V72Q50 86 84 72V56Z" fill="#C67A3A"/><ellipse cx="50" cy="54" rx="34" ry="22" fill="#E8AE6B"/>
    <path d="M50 54q6-5 10 1t-9 11q-18 1-18-13t20-14q24 1 24 16" stroke="#8A4B24" stroke-width="4" fill="none"/>
    <path d="M20 46Q40 28 66 34Q84 40 80 50Q72 48 70 60Q62 58 60 46Q50 42 44 52Q38 62 34 48Q26 46 20 46Z" fill="#fff" fill-opacity=".92"/>`
};

const GAMBAR = {
  // Porsi raksasa memperbesar gambar, level pedas menambah api
  makanan: (id, besar, pedas) => g(`
    <g transform="${besar ? "" : "translate(5 7) scale(.9)"}">${HIDANGAN[id]}</g>
    ${pedas ? `<g transform="translate(12 97)">${api}</g><g transform="translate(82 97)">${api}</g>` : ""}
    ${pedas === 2 ? `<g transform="translate(26 98) scale(1.5)">${api}</g><g transform="translate(62 98) scale(1.5)">${api}</g>` : ""}`),

  // Ukuran besar mengganti cangkir menjadi tanduk
  minuman: (warna, tanduk, dingin) => g((dingin ? "" : uap) + (tanduk
    ? `<path d="M20 34H76Q78 66 54 82Q36 94 14 88Q34 80 34 66Q24 54 20 34Z" fill="#FFF1CF"/>
       <path d="M24 50Q50 58 75 48L73 57Q50 66 28 59Z" fill="#FFC42E"/><path d="M14 88Q24 88 30 80L36 88Q26 92 14 88Z" fill="#FFC42E"/>
       <ellipse cx="48" cy="34" rx="28" ry="8" fill="${warna}"/>`
    : `<path d="M74 44Q96 42 94 60Q92 76 72 74" fill="none" stroke-width="11"/><path d="M74 44Q96 42 94 60Q92 76 72 74" fill="none" stroke="#8A4B24" stroke-width="6"/>
       <path d="M20 34H76L72 86Q48 94 24 86Z" fill="#A65D2E"/><path d="M36 42l2 46M58 42l-1 47" stroke="#6B3615"/>
       <path d="M21 48Q48 56 75 48L74 56Q48 64 22 56ZM23 74Q48 82 73 74L72 81Q48 89 24 81Z" fill="#B7C4D6"/>
       <ellipse cx="48" cy="34" rx="28" ry="8" fill="${warna}"/>`)
    + (dingin ? `<path d="M34 32l3-13 13 2-2 13ZM52 34l-1-11 12-3 4 12Z" fill="#DDF5FF"/><path d="M39 23l5 1" stroke="#fff"/>` : "")),

  // Isi paket dijajarkan dari kiri ke kanan
  paket: isi => isi.map((gambar, i) => `<g transform="translate(${i * 88} 0)">${gambar}</g>`).join("")
};
