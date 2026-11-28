// The Moon Finally Answers Back — make.fun entry.
// Writes the Moon's one line to /output/entry.txt, exactly as the gate
// expects: UTF-8 text, 1-240 characters, nothing else.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const LINE = "Four billion years of wishes, howls and 3 a.m. promises, and not one of you asked how I'm doing. Fine. The tide is me leaving you on read.";

const out = process.env.MAKEFUN_OUTPUT ? `${process.env.MAKEFUN_OUTPUT}/entry.txt` : '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, 'utf8');
console.log(LINE);
