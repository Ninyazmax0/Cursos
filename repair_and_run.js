const fs = require('fs');

// We simply require the array data exported by our three builds,
// but wait, they had syntax errors because of the bad string write at the bottom!
// Let me just rewrite `build_db_expert.js`, `build_ruby_expert.js` and `web` to ACTUALLY do the file replacement at runtime.

const processFiles = () => {
   // 1. Database
   let dbScript = fs.readFileSync('build_db_expert.js', 'utf8');
   // Strip the bad final script part
   dbScript = dbScript.substring(0, dbScript.indexOf('const finalScript ='));
   dbScript += `
       let content = fs.readFileSync('database_course.html', 'utf8');
       content = content.replace(/const courseData = \\[[\\s\\S]*?\\];/m, 'const courseData = ' + JSON.stringify(dbContent, null, 4) + ';');
       fs.writeFileSync('database_course.html', content);
       console.log('Database Pedagogical Expansion Complete!');
   `;
   fs.writeFileSync('build_db_expert.js', dbScript);

   // 2. Ruby
   let rubyScript = fs.readFileSync('build_ruby_expert.js', 'utf8');
   rubyScript = rubyScript.substring(0, rubyScript.indexOf('const finalScript ='));
   rubyScript += `
       let content = fs.readFileSync('ruby_course.html', 'utf8');
       content = content.replace(/const courseData = \\[[\\s\\S]*?\\];/m, 'const courseData = ' + JSON.stringify(rubyContent, null, 4) + ';');
       fs.writeFileSync('ruby_course.html', content);
       console.log('Ruby Pedagogical Expansion Complete!');
   `;
   fs.writeFileSync('build_ruby_expert.js', rubyScript);

   // 3. Web
   let webScript = fs.readFileSync('build_web_expert.js', 'utf8');
   webScript = webScript.substring(0, webScript.indexOf('const finalScript ='));
   webScript += `
       let content = fs.readFileSync('web_course.html', 'utf8');
       content = content.replace(/const courseData = \\[[\\s\\S]*?\\];/m, 'const courseData = ' + JSON.stringify(webContent, null, 4) + ';');
       fs.writeFileSync('web_course.html', content);
       console.log('Web Pedagogical Expansion Complete!');
   `;
   fs.writeFileSync('build_web_expert.js', webScript);
};

processFiles();
