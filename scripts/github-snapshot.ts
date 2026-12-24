import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { loadStats } from '../src/services/githubData';

const stats = await loadStats(async path =>
  JSON.parse(execFileSync('gh', ['api', path], { encoding: 'utf8', maxBuffer: 8_000_000 }))
);
writeFileSync('src/services/githubSnapshot.json', JSON.stringify(stats, null, 2) + '\n');
