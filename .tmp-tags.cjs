const fs = require('fs');
const s = fs.readFileSync(process.argv[2] || 'python_course.html', 'utf8');
const tags = s.match(/<script[^>]*>/g) || [];
for (const t of tags) console.log(t.slice(0, 160));
const links = s.match(/<link[^>]*>/g) || [];
for (const l of links) console.log(l.slice(0, 160));
