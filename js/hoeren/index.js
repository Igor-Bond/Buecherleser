// Все варианты Hören B1. Новый вариант — отдельный файл hNN.js, добавляется сюда и в SHELL в sw.js.
import h01 from './h01.js';
import h02 from './h02.js';
import h03 from './h03.js';
import h04 from './h04.js';
import h05 from './h05.js';
import h06 from './h06.js';
import h07 from './h07.js';
import h08 from './h08.js';
import h11 from './h11.js';
import h12 from './h12.js';
import h13 from './h13.js';
import h14 from './h14.js';
import h15 from './h15.js';
import h16 from './h16.js';
import h17 from './h17.js';
import h18 from './h18.js';

// Вторая книга — сложнее: тексты длиннее и плотнее, варианты ответа пересказывают текст другими словами (h11–h18)
import h21 from './h21.js';
import h22 from './h22.js';
import h23 from './h23.js';
import h24 from './h24.js';
import h25 from './h25.js';
import h26 from './h26.js';
import h27 from './h27.js';
import h28 from './h28.js';
import h31 from './h31.js';
import h32 from './h32.js';
import h33 from './h33.js';
import h34 from './h34.js';
import h35 from './h35.js';
import h36 from './h36.js';
import h37 from './h37.js';
import h38 from './h38.js';
import h41 from './h41.js';
import h42 from './h42.js';
import h43 from './h43.js';
import h44 from './h44.js';
import h45 from './h45.js';
import h46 from './h46.js';
import h47 from './h47.js';
import h48 from './h48.js';
// Ещё три книги по нарастающей сложности: Level 1 сложнее «Prüfungsniveau», Level 3 — верхняя граница B1 (h21–h28, h31–h38, h41–h48)
export const HOEREN_L1 = { title: 'Hören B1 — Level 1', minutes: 25, variants: [h21, h22, h23, h24, h25, h26, h27, h28] };
export const HOEREN_L2 = { title: 'Hören B1 — Level 2', minutes: 25, variants: [h31, h32, h33, h34, h35, h36, h37, h38] };
export const HOEREN_L3 = { title: 'Hören B1 — Level 3', minutes: 25, variants: [h41, h42, h43, h44, h45, h46, h47, h48] };
export const HOEREN_B1_2 = { title: 'Hören B1 — Prüfungsniveau', minutes: 25, variants: [h11, h12, h13, h14, h15, h16, h17, h18] };
export const HOEREN_B1 = { title: 'Hören B1 — Hörtraining', minutes: 25, variants: [h01, h02, h03, h04, h05, h06, h07, h08] };
