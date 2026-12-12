const fs = require('fs');
const content = fs.readFileSync('/tmp/portfolio_bundle.js', 'utf8');

// Let's search for sections like projects, skills, certifications, about, education
const emails = content.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
console.log('Emails:', [...new Set(emails)]);

const urls = content.match(/https?:\/\/[^"'\s`<>]+/g) || [];
console.log('Unique URLs:', [...new Set(urls)]);

// Find project titles or data arrays
// Let's search for keywords in the bundle
const keywords = ['BCA', 'Nitish', 'Kumar', 'github.com', 'linkedin.com', 'skills', 'projects', 'certifications', 'experience', 'education', 'about'];
keywords.forEach(kw => {
  let idx = 0;
  let count = 0;
  while ((idx = content.indexOf(kw, idx)) !== -1 && count < 3) {
    const snippet = content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 200));
    console.log(`\n--- Keyword "${kw}" snippet ${count + 1} ---:\n${snippet}`);
    idx += kw.length;
    count++;
  }
});
