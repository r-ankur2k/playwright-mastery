/* =========================================================
   data/_schema.js
   Documentation of the topic shape used across all section files.
   This file is NOT loaded at runtime - it's a reference.
   =========================================================

   Each topic object:
   {
     id:       "s1-1",                // unique id, section-prefixed
     section:  "Fundamentals",         // top-level group
     subtopic: "1.1 Introduction",    // sub-group
     title:    "What is Playwright?", // short headline
     level:    "basic"|"inter"|"adv"|"expert",

     // Concept (the most important part - plain English)
     summary:  "One-line elevator pitch.",

     // Structured detail blocks (rendered as labeled cards)
     detail: {
       what:     "📖 Full conceptual explanation...",
       when:     "🎯 When should you reach for this?",
       how:      "🛠️  How does it actually work under the hood?",
       why:      "💡 Why does it matter / what problem it solves",
       gotcha:   "⚠️ Common pitfalls and how to avoid them",
       tip:      "✨ Pro tips from production usage",
       related:  "🔗 Related topics and APIs (comma separated ids)"
     },

     // Code snippet
     snippet: { lang: "ts", code: "..." }
   }

   Sections (loaded in order via data/index.js):
     1. Fundamentals
     2. Interactions
     3. Test Runner
     4. Architecture
     5. Network & API
     6. Visual & A11y
     7. Mobile
     8. Authentication
     9. Debugging
     10. Advanced
     11. Test Types
     12. Integrations
     13. Expert
     14. Interview Prep
     15. Reference
*/
window.SCHEMA = { version: 1, sections: 15 };
