# Script: Scaffold New Feature

Creates the standard folder structure for a new feature.

---

## Usage

```bash
# Replace "users" with your feature name (lowercase, kebab-case)
node scripts/new-feature.js users
```

---

## What it creates

```
features/users/
├── components/.gitkeep
├── hooks/.gitkeep
├── schemas/user.schema.ts
├── actions/.gitkeep
└── types.ts
```

---

## Script: `scripts/new-feature.js`

```js
const fs = require("fs");
const path = require("path");

const feature = process.argv[2];
if (!feature) {
  console.error("Usage: node scripts/new-feature.js <feature-name>");
  process.exit(1);
}

const base = path.join("features", feature);
const dirs = ["components", "hooks", "schemas", "actions"];

for (const dir of dirs) {
  fs.mkdirSync(path.join(base, dir), { recursive: true });
}

const schemaName = feature.replace(/-./g, c => c[1].toUpperCase());
const Schema = schemaName.charAt(0).toUpperCase() + schemaName.slice(1);

fs.writeFileSync(
  path.join(base, "schemas", `${feature}.schema.ts`),
  `import { z } from "zod";\n\nexport const ${schemaName}Schema = z.object({\n  id: z.string().uuid(),\n});\n\nexport type ${Schema} = z.infer<typeof ${schemaName}Schema>;\n`
);

fs.writeFileSync(
  path.join(base, "types.ts"),
  `export type { ${Schema} } from "./schemas/${feature}.schema";\n`
);

console.log(`Feature scaffolded: features/${feature}/`);
```
