const fs = require('fs');
const path = require('path');

const SRC = 'C:\\Users\\david\\Desktop\\O Dark Hour\\canvas-project\\project';
const OUT = path.join(__dirname, 'wp-fragments');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

// slug: WP page slug ('' = front page / home)
const pages = [
  { file: 'Main.dc.html', slug: '' },
  { file: 'ComingSoon.dc.html', slug: 'coming-soon' },
  { file: 'About.dc.html', slug: 'about' },
  { file: 'Team.dc.html', slug: 'team' },
  { file: 'TeamLT.dc.html', slug: 'team-lt' },
  { file: 'TeamDrJW.dc.html', slug: 'team-dr-jamie-williams' },
  { file: 'TeamTD.dc.html', slug: 'team-td' },
  { file: 'TeamPK.dc.html', slug: 'team-pk' },
  { file: 'TeamShanks.dc.html', slug: 'team-shanks' },
  { file: 'TeamB.dc.html', slug: 'team-b' },
  { file: 'TeamZ.dc.html', slug: 'team-z' },
  { file: 'LetterLT.dc.html', slug: 'letter-lt' },
  { file: 'Warfighter.dc.html', slug: 'warfighter' },
  { file: 'Peacemaker.dc.html', slug: 'peacemaker' },
  { file: 'CrucibleProtocol.dc.html', slug: 'crucible-protocol' },
  { file: 'BoxBreathing.dc.html', slug: 'box-breathing' },
  { file: 'InductionRelaxation.dc.html', slug: 'induction-relaxation' },
  { file: 'ScreeningRoomBuild.dc.html', slug: 'screening-room-build' },
  { file: 'ExtractionAwaken.dc.html', slug: 'extraction-awaken' },
  { file: 'GripStrength.dc.html', slug: 'grip-strength' },
  { file: 'Partners.dc.html', slug: 'partners' },
  { file: 'ReadAndWatch.dc.html', slug: 'read-watch' },
  { file: 'FAQ.dc.html', slug: 'faq' },
  { file: 'Links.dc.html', slug: 'links' }
];

// internal .dc.html link -> WP path
const linkMap = {
  'Main.dc.html': '/',
  'About.dc.html': '/about/',
  'Team.dc.html': '/team/',
  'TeamLT.dc.html': '/team-lt/',
  'TeamDrJW.dc.html': '/team-dr-jamie-williams/',
  'TeamTD.dc.html': '/team-td/',
  'TeamPK.dc.html': '/team-pk/',
  'TeamShanks.dc.html': '/team-shanks/',
  'TeamB.dc.html': '/team-b/',
  'TeamZ.dc.html': '/team-z/',
  'LetterLT.dc.html': '/letter-lt/',
  'Warfighter.dc.html': '/warfighter/',
  'Peacemaker.dc.html': '/peacemaker/',
  'CrucibleProtocol.dc.html': '/crucible-protocol/',
  'BoxBreathing.dc.html': '/box-breathing/',
  'InductionRelaxation.dc.html': '/induction-relaxation/',
  'ScreeningRoomBuild.dc.html': '/screening-room-build/',
  'ExtractionAwaken.dc.html': '/extraction-awaken/',
  'GripStrength.dc.html': '/grip-strength/',
  'Partners.dc.html': '/partners/',
  'ReadAndWatch.dc.html': '/read-watch/',
  'FAQ.dc.html': '/faq/',
  'Links.dc.html': '/links/'
};

// blob id -> WP media path (same files as the static site, just under wp-content/uploads)
const blobMap = {
  '/_blob/716a2de9553dd66c0404a180968c1fcd': '/wp-content/uploads/odarkhour/images/cruc-man-final.png',
  '/_blob/ced25d36eb14f84076050ae66baba265': '/wp-content/uploads/odarkhour/images/lt-intro-card.jpg',
  '/_blob/9f35f39bee9fa88b1014a6b25102405d': '/wp-content/uploads/odarkhour/images/everyone-has-an-angel.png',
  '/_blob/a3032b6b983b755ab58e418f5ee8bed8': '/wp-content/uploads/odarkhour/images/no-armor-nor-sword.png',
  '/_blob/eeef73dda44590e0974491994eb58f1a': '/wp-content/uploads/odarkhour/images/gold.jpg',
  '/_blob/b81d04c28e4d54fe8cb985a276f44eff': '/wp-content/uploads/odarkhour/images/parents-and-breathing.png',
  '/_blob/cbe58bd0b23fe4b25beb9ead94af37fd': '/wp-content/uploads/odarkhour/images/drjw-card.jpg',
  '/_blob/20b59d9cf846e1584a03bfbd6d7b612b': '/wp-content/uploads/odarkhour/images/td-card.jpg',
  '/_blob/db9f6a15df56b8f6fdcdda1e1fb8dbc6': '/wp-content/uploads/odarkhour/images/pk-card.jpg',
  '/_blob/b22b53d1e7b26a409297cbff1e97cde0': '/wp-content/uploads/odarkhour/images/shanks-card.jpg',
  '/_blob/27344382251b2f822d0ed259896cb474': '/wp-content/uploads/odarkhour/images/b-card.jpg',
  '/_blob/35b986c24ef7a2672a55fe8399c39d26': '/wp-content/uploads/odarkhour/images/z-card.jpg',
  '/_blob/8cf42734691666b24e93b4427e0e59e': '/wp-content/uploads/odarkhour/images/lt-letter-hero.jpg',
  '/_blob/0af0d88ce82ff3f358512993ef10d40f': '/wp-content/uploads/odarkhour/video/odh-knight.mp4',
  '/_blob/848f75022f0a9fa74cc85463a8e805da': '/wp-content/uploads/odarkhour/images/woman-relaxation.png',
  '/_blob/b6f3e3c7f02cd63cf16b78a04f1bc92e': '/wp-content/uploads/odarkhour/video/woman-relaxation.mp4',
  '/_blob/a70f099bc6ab220fab3c9db4e5bc6004': '/wp-content/uploads/odarkhour/images/screening-room.png',
  '/_blob/37c434596edf67ae266c3c75b13b0a93': '/wp-content/uploads/odarkhour/images/forest-path-vault.png',
  '/_blob/d07ba908878e4d5ba07d31552beb6565': '/wp-content/uploads/odarkhour/video/screening-room.mp4',
  '/_blob/be79e9cd4ef246fac04067742999e385': '/wp-content/uploads/odarkhour/images/fist-energy.png',
  '/_blob/037f678e7508a2c4fde641371d6605fd': '/wp-content/uploads/odarkhour/video/fist-energy.mp4',
  '/_blob/a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4': '/wp-content/uploads/odarkhour/audio/stage-a-c-induction-relaxation.mp3',
  '/_blob/b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5': '/wp-content/uploads/odarkhour/audio/grip-strength-stage-d-g.mp3',
  '/_blob/c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6': '/wp-content/uploads/odarkhour/audio/grip-strength-stage-h-j.mp3',
  '/_blob/607a87e66fe410fd0a76d042b1058f54': '/wp-content/uploads/odarkhour/audio/induction-relaxation-stage-a-c-v2.mp3',
  '/_blob/02c6e4ec58915561b6fa4ce01b0c096b': '/wp-content/uploads/odarkhour/audio/grip-strength-stage-d-g-v2.mp3',
  '/_blob/e91894973aa41fb8975c6b5b8cd3078c': '/wp-content/uploads/odarkhour/audio/grip-strength-stage-h-j-v2.mp3'
};

const manifest = [];

for (const { file, slug } of pages) {
  const srcPath = path.join(SRC, file);
  let data = fs.readFileSync(srcPath, 'utf-8');

  const titleMatch = data.match(/<title>([\s\S]*?)<\/title>/);
  const title = titleMatch ? titleMatch[1] : "O'Dark Hour";

  const helmetMatch = data.match(/<helmet>([\s\S]*?)<\/helmet>/);
  const helmetContent = helmetMatch ? helmetMatch[1] : '';

  const bodyMatch = data.match(/<\/helmet>([\s\S]*?)<\/x-dc>/);
  let bodyContent = bodyMatch ? bodyMatch[1] : '';

  let fragment = helmetContent + '\n' + bodyContent;

  // internal page links
  for (const [from, to] of Object.entries(linkMap)) {
    fragment = fragment.split(from).join(to);
  }

  // asset blobs
  for (const [blob, local] of Object.entries(blobMap)) {
    fragment = fragment.split(blob).join(local);
  }

  fragment = '<!-- wp:html -->\n' + fragment.trim() + '\n<!-- /wp:html -->\n';

  const outName = (slug || 'home') + '.html';
  fs.writeFileSync(path.join(OUT, outName), fragment, 'utf-8');
  manifest.push({ slug, title, file: outName });
  console.log('wrote', outName, '(' + title + ')');
}

fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('manifest.json written');
