import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

const smallW = 6;
const smallH = 5;
const smallData = new Uint8Array(smallW * smallH);
for (let i = 0; i < smallData.length; i++) smallData[i] = (i * 6 + 3) % 17;
const card = new Image(smallW, smallH, { colorModel: 'GREY', data: smallData });
console.log('pale', card.columnPale().join(' '));

const bigW = 40;
const bigH = 22;
const bigData = new Uint8Array(bigW * bigH);
for (let i = 0; i < bigData.length; i++) bigData[i] = (i * 4 + 1) % 23;
const roll = new Image(bigW, bigH, { colorModel: 'GREY', data: bigData });
const pales = roll.columnPale();
console.log('reel', createHash('sha256').update(Buffer.from(pales)).digest('hex'));
