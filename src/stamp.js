// new number on every file, so browsers never mix old and new ones. Run before every push to main: node src/stamp.js
const fs=require('fs'),D=__dirname+'/../docs/',N=+fs.readFileSync(D+'version.txt','utf8').trim()+1;
fs.writeFileSync(D+'version.txt',N+'\n');
fs.writeFileSync(D+'index.html',fs.readFileSync(D+'index.html','utf8').replace(/((?:src|href)="(?:js\/)?[a-z]+\.(?:js|css))(?:\?v=\d+)?"/g,`$1?v=${N}"`).replace(/KQR=\d+/,'KQR='+N));console.log('version',N);
