const fs = require('fs');
let code = fs.readFileSync('app.js', 'utf8');

const oldFnStart = code.indexOf('function tokenize(code) {');
const oldFnEnd = code.indexOf('function highlight(code) {');

const newFn = unction tokenize(code) {
    const tokens = [];
    const T = (cls, text) => { const t = { cls, text, i: tokens.length }; tokens.push(t); return t; };

    // Use a multi-char unique marker that regex won't match as a number or word boundary
    const placeholder = (idx) => '___TK_' + idx + '___';

    // 1) Comments
    let out = code.replace(/(\\/\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/|^\\s*#[^\\n]*)/gm, m => {
      const t = T("com", m); return placeholder(t.i);
    });
    // 2) Strings
    out = out.replace(/(\[^\\\\\]*(?:\\\\.[^\\\\\]*)*\|'[^'\\\\\\n]*(?:\\\\.[^'\\\\\\n]*)*'|"[^"\\\\\\n]*(?:\\\\.[^"\\\\\\n]*)*")/g, m => {
      const t = T("str", m); return placeholder(t.i);
    });
    // 3) Numbers - since placeholders use ___TK_X___, the number regex \\b\\d+\\b will NOT match inside ___TK_X___ because _ is a word char, so \\b is not met inside _!
    out = out.replace(/\\b(\\d+(?:\\.\\d+)?)\\b/g, m => {
      const t = T("num", m); return placeholder(t.i);
    });
    // 4) Keywords
    const keys = ["import","export","from","const","let","var","function","return","async","await","if","else","for","while","switch","case","break","new","class","extends","implements","interface","type","public","private","protected","static","void","null","undefined","true","false","throw","try","catch","finally","in","of","typeof","instanceof","this","super","do","yield","as","default","require","module"];
    out = out.replace(new RegExp("\\\\b(" + keys.join("|") + ")\\\\b", "g"), m => {
      const t = T("key", m); return placeholder(t.i);
    });
    // 5) Method calls
    out = out.replace(/\\.(test|expect|locator|click|fill|waitFor|getBy|press|toBe|toHave|toContain|toMatch|request|describe|beforeAll|afterAll|beforeEach|afterEach|run|tag|slow|skip|fixme|setTimeout|setViewportSize|emulateMedia|grantPermissions|setGeolocation|addCookies|clearCookies|route|fulfill|continue|abort|fetch|send|bringToFront|on|swipe|tap|hover|dblclick|dispatchEvent|dragTo|focus|blur|check|uncheck|setChecked|selectOption|setInputFiles|clear|pressSequentially|screenshot|scrollIntoViewIfNeeded|innerText|inputValue|allTextContents|evaluate|isVisible|isHidden|elementHandle)\\b/g, m => {
      const t = T("fn", m); return placeholder(t.i);
    });

    // Replace all placeholders with the SEP delimiters
    for (let i = 0; i < tokens.length; i++) {
      out = out.replace(placeholder(i), SEP + i + SEP);
    }

    return { code: out, tokens };
  }
  ;

code = code.substring(0, oldFnStart) + newFn + code.substring(oldFnEnd);
fs.writeFileSync('app.js', code);
console.log('Successfully updated tokenize function in app.js!');
