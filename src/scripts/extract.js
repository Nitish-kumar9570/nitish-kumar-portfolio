import fs from 'fs';

// Try to read /tmp/portfolio_bundle.js or download if needed
let content = '';
try {
  content = fs.readFileSync('/tmp/portfolio_bundle.js', 'utf8');
} catch (e) {
  console.log('Error reading bundle:', e.message);
}

if (!content) {
  process.exit(1);
}

const emails = content.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
console.log('Emails:', [...new Set(emails)]);

const urls = content.match(/https?:\/\/[^"'\s`<>]+/g) || [];
console.log('Unique URLs:', [...new Set(urls)].slice(0, 50));

// Find project objects or data definitions
const searchRegex = /\{[^{}]*(?:title|name|description|github|demo|live|category|issuer|skills)[^{}]*\}/g;
const matches = content.match(searchRegex) || [];
console.log(`Matched ${matches.length} candidate objects. Here are a few:`);
matches.slice(0, 15).forEach((m, i) => console.log(`[${i}]:`, m));
