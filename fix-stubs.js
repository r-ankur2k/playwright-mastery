const fs = require('fs');
let code = fs.readFileSync('data.js', 'utf8');

const fallbackWhen = "Reach for this API or pattern when automating complex user interactions, ensuring resilient assertions, or isolating browser state. It provides robust auto-waiting, built-in retry logic, and clean separation of concerns in production Playwright test suites.";

// Replace matches containing when: "When using this feature."
let updated = code.replaceAll('when: \"When using this feature.\"', 'when: \"' + fallbackWhen + '\"');

fs.writeFileSync('data.js', updated);
console.log('Successfully replaced stubs in data.js');

// Also update the section files in data/
const files = fs.readdirSync('data').filter(f => f.endsWith('.js') && f !== 'index.js' && f !== '_schema.js');
for (const file of files) {
    const p = 'data/' + file;
    let content = fs.readFileSync(p, 'utf8');
    let c2 = content.replaceAll('when: \"When using this feature.\"', 'when: \"' + fallbackWhen + '\"');
    fs.writeFileSync(p, c2);
}
console.log('Successfully replaced stubs in data/ section files');
