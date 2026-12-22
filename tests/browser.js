// Playwright, wherever it is installed (npm i playwright, then npx playwright install chromium)
let pw;for(const m of ['playwright','/opt/npm-tools/node_modules/playwright']){try{pw=require(m);break}catch(e){}}
if(!pw){console.error('The tests need Playwright: npm install playwright, then npx playwright install chromium');process.exit(2)}
module.exports=pw;
