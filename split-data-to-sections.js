const fs = require('fs');
const path = require('path');

global.window = {};
eval(fs.readFileSync('data.js', 'utf8'));
const topics = window.TOPICS || [];

const sectionFileMap = {
  "s1": "s1-fundamentals.js",
  "s2": "s2-interactions.js",
  "s3": "s3-test-runner.js",
  "s4": "s4-architecture.js",
  "s5": "s5-network-api.js",
  "s6": "s6-visual-a11y.js",
  "s7": "s7-mobile.js",
  "s8": "s8-authentication.js",
  "s9": "s9-debugging.js",
  "s10": "s10-advanced.js",
  "s11": "s11-test-types.js",
  "s12": "s12-integrations.js",
  "s13": "s13-expert.js",
  "s14": "s14-interview-prep.js",
  "s15": "s15-reference.js"
};

const grouped = {};
for (const key of Object.keys(sectionFileMap)) {
  grouped[key] = [];
}

topics.forEach(t => {
  const prefix = t.id.split('-')[0]; // e.g. "s1"
  if (grouped[prefix]) {
    grouped[prefix].push(t);
  } else {
    console.warn(`Unknown prefix for topic ${t.id}`);
  }
});

for (const [prefix, fileName] of Object.entries(sectionFileMap)) {
  const items = grouped[prefix] || [];
  const content = `window.SECTION = ${JSON.stringify(items, null, 2)};\n`;
  const filePath = path.join(__dirname, 'data', fileName);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Wrote ${items.length} items to data/${fileName}`);
}
