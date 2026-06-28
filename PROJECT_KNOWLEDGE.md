# PROJECT KNOWLEDGE

> المرجع الأساسي لأي شخص أو AI Agent بيتعامل مع المشروع لأول مرة.
> اقرأه كامل قبل أي تعديل.
> آخر تحديث: 2026-06-28 — بعد refactor كامل للـ v1.0.0

---

## 1. ما هو هذا المشروع؟

**AI Workspace** هو build pipeline يجمع Markdown guidelines ("brain files") ويوزعها كحزم جاهزة لعدة AI Coding Assistants.

```
brain/ (source of truth)
    ↓  npm run all
generators/ (build pipeline)
    ↓
dist/ (generated — gitignored)
    ↓
install/ (deployment scripts)
    ↓
~/.kiro/steering/           ← Kiro AI
~/.agents/brain/            ← Antigravity AI
.github/copilot-instructions.md  ← GitHub Copilot
```

---

## 2. Structure Map

```
package/
├── brain/                  ← Source of Truth
│   ├── core/               ← 4 files: brain, identity, quality, workflow
│   ├── frontend/           ← 10 files: react, nextjs, typescript, zod...
│   ├── backend/            ← Future section (فاضي — planned v1.1)
│   ├── json/               ← 3 files: json-expert, openapi, schema
│   ├── review/             ← 3 files: architecture, refactor, review
│   └── thinking/           ← 3 files: planning, ponytail, reasoning
│
├── generators/             ← Build Pipeline
│   ├── config.cjs          ← paths (root, brainRoot, distRoot) + sections[]
│   ├── utils.cjs           ← ensureDir, walk, read, write, copyDir, getBrainFiles
│   ├── build-clean.cjs     ← rmSync(distRoot)
│   ├── build-brain.cjs     ← merge all → dist/brain.md
│   ├── build-manifest.cjs  ← index → dist/manifest.json
│   ├── build-kiro.cjs      ← section copy → dist/kiro/
│   ├── build-antigravity.cjs ← full mirror → dist/antigravity/
│   ├── build-copilot.cjs   ← merge → dist/copilot/.github/copilot-instructions.md
│   ├── build-installers.cjs ← copy .bat → dist/install/
│   ├── build-readme.cjs    ← dynamic README → dist/README.md
│   └── build-release.cjs   ← execSync each step with error handling
│
├── install/
│   ├── install.bat         ← Smart installer (auto-detect + backup + log)
│   ├── install-kiro.bat    ← xcopy brain → ~/.kiro/steering/
│   ├── install-antigravity.bat ← xcopy brain → ~/.agents/brain/
│   ├── sync.bat            ← call both installers (uses %~dp0)
│   ├── update.bat          ← git pull then sync
│   ├── backup.bat          ← backup existing installs with timestamp
│   ├── backup/             ← backup destination
│   └── logs/               ← install log files
│
├── tests/
│   └── build.test.cjs      ← 14 tests validating all dist output
│
├── dist/                   ← Generated (gitignored — never commit)
│
├── .vscode/
│   ├── settings.json       ← Copilot instructions path, formatter, excludes
│   ├── extensions.json     ← Prettier, Copilot, markdownlint
│   └── tasks.json          ← Build All, Clean, Test, Release tasks
│
├── .github/
│   └── workflows/
│       └── build.yml       ← CI: build + test on push/PR
│
├── .nvmrc                  ← Node 18
├── package.json            ← scripts + engines (node >=18)
└── README.md               ← Full documentation
```

---

## 3. Generator Contracts

كل generator لازم:

```
✅ يستورد config.cjs لكل الـ paths
✅ يستورد utils.cjs لكل الـ file operations
✅ يلف الـ logic في try/catch مع process.exit(1) عند الفشل
✅ يطبع output path + file count عند النجاح
✅ لا يستخدم path.resolve("dist") أو hardcoded section names
```

---

## 4. Build Pipeline — الترتيب الكامل

```
npm run all
│
├─ clean        → fs.rmSync(distRoot)
├─ brain        → getBrainFiles() → merge → dist/brain.md (23 files)
├─ manifest     → getBrainFiles() → index → dist/manifest.json (23 entries)
├─ kiro         → copyDir(brain/section, dist/kiro/section) per section
├─ antigravity  → copyDir(brainRoot, dist/antigravity) — full mirror
├─ copilot      → getBrainFiles() → merge → dist/copilot/.github/copilot-instructions.md
├─ installers   → copyFileSync(install/*.bat → dist/install/) — skips empty files
└─ readme       → dynamic README from manifest + package.json → dist/README.md
```

---

## 5. utils.cjs — الـ API الكامل

```js
ensureDir(dir)                     // mkdirSync recursive
walk(dir)                          // recursive file list — returns [] if dir missing
read(file)                         // readFileSync utf8
write(file, content)               // ensureDir + writeFileSync
copyDir(src, dest)                 // walk(src) + copyFileSync each file
getBrainFiles(root, sections)      // sections-ordered, alphabetically sorted file list
```

---

## 6. كيف تضيف Brain Section جديدة؟

```
1. أنشئ folder: brain/testing/
2. أضف ملفات: brain/testing/vitest.md  brain/testing/testing-library.md
3. في config.cjs أضف "testing" لـ sections[]
4. npm run all && npm test
```

كل الحزم (brain.md, manifest, kiro, antigravity, copilot) تتحدث تلقائياً.

---

## 7. كيف تضيف AI Assistant جديد؟

```
1. أنشئ generators/build-{target}.cjs  (استخدم config + utils)
2. في package.json أضف: "mytarget": "node generators/build-mytarget.cjs"
3. في build-release.cjs أضف "npm run mytarget" للـ commands array
4. في package.json أضف للـ all script
5. أنشئ install/install-{target}.bat
6. في build-installers.cjs أضف الـ .bat للـ installers array
7. في tests/build.test.cjs أضف assertion للـ output الجديد
```

---

## 8. Git State (بعد الـ Refactor)

```
Tracked files (git ls-files):
  .gitignore
  README.md
  brain/**/*.md     ← 23 source files
  generators/**     ← 11 scripts (build-brain-old.cjs محذوف)
  install/*.bat
  package.json

NOT tracked (local only):
  dist/             ← gitignored ✅
  .vscode/          ← gitignored ✅
  node_modules/     ← gitignored ✅

Ghost files removed from git:
  cd, tree, node, npm, ai-workspace@1.0.0
```

---

## 9. VS Code + GitHub Copilot

```
settings.json → github.copilot.chat.codeGeneration.instructions
             → file: dist/copilot/.github/copilot-instructions.md

الـ copilot-instructions.md يُولَّد من:
  npm run copilot  (أو npm run all)

يحتوي على كل brain files مدمجة بـ ## section/filename headers
```

---

## 10. Tests

```bash
npm run all   # build أولاً
npm test      # 14 tests

Tests cover:
  Source integrity (2 tests)
  dist/brain.md (2 tests)
  dist/manifest.json (4 tests)
  dist/kiro/ (2 tests)
  dist/antigravity/ (2 tests)
  dist/copilot/ (2 tests)
```

---

## 11. CI/CD

```
.github/workflows/build.yml
  Triggers: push to main/develop, PR to main
  Steps:
    1. checkout
    2. node setup (from .nvmrc = 18)
    3. npm run all
    4. npm test
    5. verify dist/brain.md non-empty
    6. verify manifest entry count
    7. upload dist/ as artifact (7 days retention)
```

---

## 12. للـ AI Agent — قواعد التعامل مع المشروع

```
قبل أي تعديل:
  1. اقرأ هذا الملف.
  2. اقرأ config.cjs لفهم البنية.
  3. اقرأ utils.cjs قبل أي fs operation — الـ API موجود.
  4. كل generator يستخدم config + utils.
  5. لا تعدّل brain/ بدون npm run all + npm test بعدين.
  6. لا تضيف dist/ لـ git.
  7. لا تضيف ghost files للـ root.
```
