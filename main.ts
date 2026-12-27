import { globSync, readFileSync, writeFileSync } from 'node:fs';
const file = globSync('/input/*')[0];
writeFileSync(file.split('in').join('out'), readFileSync(file).map(x => x^32*((x|32)%97<26)))