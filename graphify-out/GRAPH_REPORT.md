# Graph Report - chiimbti  (2026-12-08)

The graph combines JavaScript structural extraction with source-verified relationships for the HTML, stylesheet, script dependencies and type-to-character mappings. References use the current source paths and line numbers. Where two nodes have multiple relationships, the graph keeps one, with explicit calls taking precedence.

## Corpus Check
- Corpus is ~6,369 words - fits in a single context window. You may not need a graph.

## Summary
- 127 nodes · 263 edges · 8 communities
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.95)
- Semantic extraction token cost unavailable

## Community Hubs (Navigation)
- Type and Character Mappings
- Page Rendering and Navigation
- Quiz Flow and Persistence
- Localization and Result Sharing
- Site Entry and Data Modules
- MBTI Preferences and Scoring
- MBTI Guide and Styling
- Character Portraits and Fallbacks

## God Nodes (most connected - your core abstractions)
1. `TYPES` - 20 edges
2. `Chiikawa × MBTI Personality Test` - 14 edges
3. `CHARS` - 12 edges
4. `renderResult()` - 12 edges
5. `Responsive Single-Column Shell` - 10 edges
6. `badge()` - 9 edges
7. `renderQuestion()` - 8 edges
8. `localize()` - 7 edges
9. `renderCharacters()` - 7 edges
10. `Usagi` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Page and Open Graph Metadata` --references--> `applyLanguage()`  [EXTRACTED]
  index.html → scripts/i18n.js
- `English and Japanese Controls` --references--> `setLanguage()`  [EXTRACTED]
  index.html → scripts/i18n.js
- `Character Result Screen` --references--> `renderResult()`  [EXTRACTED]
  index.html → scripts/views.js
- `Known-Type Picker` --references--> `renderPicker()`  [EXTRACTED]
  index.html → scripts/views.js
- `Previous Result Card` --references--> `renderLast()`  [EXTRACTED]
  index.html → scripts/views.js

## Import Cycles
- None detected.

## Communities (8 total, 0 thin omitted)

### Community 0 - "Type and Character Mappings"
Cohesion: 0.17
Nodes (30): Analysts · NT, CHARS, Chiikawa, Diplomats · NF, ENFJ · Protagonist, ENFP · Campaigner, ENTJ · Commander, ENTP · Debater (+22 more)

### Community 1 - "Page Rendering and Navigation"
Cohesion: 0.19
Nodes (20): Previous Result Card, Character Result Screen, Test Start Screen, Section Tabs, Responsive Single-Column Shell, Known-Type Picker, Character Directory, All 16 Types (+12 more)

### Community 2 - "Quiz Flow and Persistence"
Cohesion: 0.24
Nodes (14): Quiz Keyboard Shortcuts, Question Number and Progress, Question Screen, back(), choose(), finish(), loadLast(), Browser Local Storage (+6 more)

### Community 3 - "Localization and Result Sharing"
Cohesion: 0.17
Nodes (14): English and Japanese Controls, Page and Open Graph Metadata, applyLanguage(), formatResult(), i18n, jaName(), localString(), metaOriginal (+6 more)

### Community 4 - "Site Entry and Data Modules"
Cohesion: 0.14
Nodes (10): Fan Interpretation and Image Credits, Google Fonts, Google Tag Manager, Chiikawa × MBTI Personality Test, characterData, CONF_LABEL, GROUPS, HARD (+2 more)

### Community 5 - "MBTI Preferences and Scoring"
Cohesion: 0.20
Nodes (10): Decisions · T/F, Energy · E/I, Information · S/N, Lifestyle · J/P, Four MBTI Preference Pairs, AXES, AXIS_LABEL, POLE_NAME (+2 more)

### Community 6 - "MBTI Guide and Styling"
Cohesion: 0.18
Nodes (10): Quiz Use and Interpretation, Understanding MBTI, Five Questions per Preference Pair, Four MBTI Role Groups, Character Badge Colors, Light and Dark Themes, Keyboard Focus Indicator, MBTI Role Colors (+2 more)

### Community 7 - "Character Portraits and Fallbacks"
Cohesion: 0.27
Nodes (8): badge(), escapeAttr(), Fandom Page Images API, fandomImages, loadFandomPortraits(), Official Anime Portrait Fallback, portraits, Portrait Badge with Kana Fallback

## Knowledge Gaps
- **16 isolated node(s):** `Quiz Keyboard Shortcuts`, `Energy · E/I`, `Information · S/N`, `Decisions · T/F`, `Lifestyle · J/P` (+11 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 31 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Chiikawa × MBTI Personality Test` connect `Site Entry and Data Modules` to `Page Rendering and Navigation`, `Quiz Flow and Persistence`, `Localization and Result Sharing`, `MBTI Preferences and Scoring`, `MBTI Guide and Styling`, `Character Portraits and Fallbacks`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **What connects `Quiz Keyboard Shortcuts`, `Energy · E/I`, `Information · S/N` to the rest of the system?**
  _16 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Site Entry and Data Modules` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `TYPES` connect `Type and Character Mappings` to `Page Rendering and Navigation`, `Site Entry and Data Modules`?**
  _High betweenness centrality (0.221) - this node is a cross-community bridge._
- **Why does `CHARS` connect `Type and Character Mappings` to `Page Rendering and Navigation`, `Site Entry and Data Modules`, `Character Portraits and Fallbacks`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
