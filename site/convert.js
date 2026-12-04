const fs = require('fs');
const path = require('path');

const SRC = 'C:\\Users\\david\\Desktop\\O Dark Hour\\canvas-project\\project';
const OUT = __dirname;

const files = [
  'Main.dc.html', 'ComingSoon.dc.html', 'About.dc.html', 'Team.dc.html',
  'TeamLT.dc.html', 'TeamDrJW.dc.html', 'TeamTD.dc.html', 'TeamPK.dc.html', 'TeamShanks.dc.html', 'TeamB.dc.html', 'TeamZ.dc.html',
  'LetterLT.dc.html',
  'Warfighter.dc.html', 'Peacemaker.dc.html',
  'CrucibleProtocol.dc.html', 'BoxBreathing.dc.html', 'InductionRelaxation.dc.html', 'ScreeningRoomBuild.dc.html',
  'ExtractionAwaken.dc.html', 'GripStrength.dc.html', 'Partners.dc.html', 'ReadAndWatch.dc.html', 'FAQ.dc.html', 'Links.dc.html'
];

const blobMap = {
  '/_blob/716a2de9553dd66c0404a180968c1fcd': 'images/cruc-man-final.png',
  '/_blob/ced25d36eb14f84076050ae66baba265': 'images/lt-intro-card.jpg',
  '/_blob/9f35f39bee9fa88b1014a6b25102405d': 'images/everyone-has-an-angel.png',
  '/_blob/a3032b6b983b755ab58e418f5ee8bed8': 'images/no-armor-nor-sword.png',
  '/_blob/eeef73dda44590e0974491994eb58f1a': 'images/gold.jpg',
  '/_blob/b81d04c28e4d54fe8cb985a276f44eff': 'images/parents-and-breathing.png',
  '/_blob/cbe58bd0b23fe4b25beb9ead94af37fd': 'images/drjw-card.jpg',
  '/_blob/20b59d9cf846e1584a03bfbd6d7b612b': 'images/td-card.jpg',
  '/_blob/db9f6a15df56b8f6fdcdda1e1fb8dbc6': 'images/pk-card.jpg',
  '/_blob/b22b53d1e7b26a409297cbff1e97cde0': 'images/shanks-card.jpg',
  '/_blob/27344382251b2f822d0ed259896cb474': 'images/b-card.jpg',
  '/_blob/35b986c24ef7a2672a55fe8399c39d26': 'images/z-card.jpg',
  '/_blob/8cf42734691666b24e93b4427e0e59e': 'images/lt-letter-hero.jpg',
  '/_blob/0af0d88ce82ff3f358512993ef10d40f': 'video/odh-knight.mp4',
  '/_blob/848f75022f0a9fa74cc85463a8e805da': 'images/woman-relaxation.png',
  '/_blob/b6f3e3c7f02cd63cf16b78a04f1bc92e': 'video/woman-relaxation.mp4',
  '/_blob/a70f099bc6ab220fab3c9db4e5bc6004': 'images/screening-room.png',
  '/_blob/37c434596edf67ae266c3c75b13b0a93': 'images/forest-path-vault.png',
  '/_blob/d07ba908878e4d5ba07d31552beb6565': 'video/screening-room.mp4',
  '/_blob/be79e9cd4ef246fac04067742999e385': 'images/fist-energy.png',
  '/_blob/037f678e7508a2c4fde641371d6605fd': 'video/fist-energy.mp4',
  '/_blob/a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4': 'audio/stage-a-c-induction-relaxation.mp3',
  '/_blob/b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5': 'audio/grip-strength-stage-d-g.mp3',
  '/_blob/c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6': 'audio/grip-strength-stage-h-j.mp3',
  '/_blob/607a87e66fe410fd0a76d042b1058f54': 'audio/induction-relaxation-stage-a-c-v2.mp3',
  '/_blob/02c6e4ec58915561b6fa4ce01b0c096b': 'audio/grip-strength-stage-d-g-v2.mp3',
  '/_blob/e91894973aa41fb8975c6b5b8cd3078c': 'audio/grip-strength-stage-h-j-v2.mp3'
};

for (const file of files) {
  const srcPath = path.join(SRC, file);
  let data = fs.readFileSync(srcPath, 'utf-8');

  const titleMatch = data.match(/<title>([\s\S]*?)<\/title>/);
  const title = titleMatch ? titleMatch[1] : 'O\'Dark Hour';

  const helmetMatch = data.match(/<helmet>([\s\S]*?)<\/helmet>/);
  const helmetContent = helmetMatch ? helmetMatch[1] : '';

  const bodyMatch = data.match(/<\/helmet>([\s\S]*?)<\/x-dc>/);
  let bodyContent = bodyMatch ? bodyMatch[1] : '';

  let out = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${title}</title>\n${helmetContent}\n</head>\n<body>${bodyContent}</body>\n</html>\n`;

  // internal page links
  out = out.replace(/Main\.dc\.html/g, 'index.html');
  out = out.replace(/([A-Za-z]+)\.dc\.html/g, '$1.html');

  // image blobs
  for (const [blob, local] of Object.entries(blobMap)) {
    out = out.split(blob).join(local);
  }

  const outName = file === 'Main.dc.html' ? 'index.html' : file.replace('.dc.html', '.html');
  fs.writeFileSync(path.join(OUT, outName), out, 'utf-8');
  console.log('wrote', outName);
}
