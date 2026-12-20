// Danh sách các chương có bài luyện (trừ bảng cửu chương có màn riêng).
import { NUMBER_TOPICS } from './numbers.js';
import { SHAPE_TOPICS } from './shapes.js';
import { donVi } from './measure.js';
import { LOP1_HK1 } from './lop1-hk1.js';

export const TOPICS = Object.fromEntries([...NUMBER_TOPICS, donVi, ...SHAPE_TOPICS, ...LOP1_HK1].map((t) => [t.id, t]));
