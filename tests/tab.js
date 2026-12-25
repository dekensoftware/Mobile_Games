// the phone's game list is in tabs: open the one with this game in it, then tap the game
module.exports=async(p,game,opt)=>{const g=p.locator(`button[data-g="${game}"]`);await p.locator('.mntabs button').first().waitFor(opt);
  for(const t of await p.locator('.mntabs button').all()){if(await g.count())break;await t.click();await p.waitForTimeout(150)}await g.click(opt)};
