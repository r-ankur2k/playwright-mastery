/* Auto-generated — loads all section files into window.TOPICS */
(function() {
  const ALL = [];
  const files = [
    './s1-fundamentals.js',
    './s4-architecture.js',
    './s2-interactions.js',
    './s3-test-runner.js',
    './s5-network-api.js',
    './s6-visual-a11y.js',
    './s7-mobile.js',
    './s8-authentication.js',
    './s9-debugging.js',
    './s10-advanced.js',
    './s11-test-types.js',
    './s12-integrations.js',
    './s13-expert.js',
    './s14-interview-prep.js',
    './s15-reference.js',
  ];
  Promise.all(files.map(fn =>
    fetch(fn).then(r => r.text()).then(txt => {
      const script = document.createElement("script");
      script.textContent = txt;
      document.head.appendChild(script);
      if (window.SECTION) ALL.push(...window.SECTION);
    }).catch(e => console.warn("Failed:", fn, e))
  )).then(() => {
    window.TOPICS = ALL;
    console.log("Topics loaded:", ALL.length);
    if (typeof onTopicsLoaded === "function") onTopicsLoaded();
  });
})();