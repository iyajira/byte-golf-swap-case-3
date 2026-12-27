import { globSync, readFileSync, writeFileSync } from 'node:fs';
const target = globSync('/input/*')[0];
writeFileSync(target.split('in').join('out'), readFileSync(target).map(byte => byte^32*((byte|32)%97<26)))