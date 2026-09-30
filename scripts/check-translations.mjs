import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MESSAGES_DIR = path.resolve(__dirname, "../src/messages");

const LOCALES = ["en", "es", "de", "pt-BR", "fr", "it"];
const BASE_LOCALE = "en";

function flattenKeys(obj, prefix = "") {
  let keys = {};
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(keys, flattenKeys(value, fullKey));
    } else {
      keys[fullKey] = typeof value === "string" ? value : String(value);
    }
  }
  return keys;
}

function extractPlaceholders(text) {
  const matches = text.match(/\{([a-zA-Z0-9_]+)\}/g);
  if (!matches) return [];
  return matches.map((m) => m.slice(1, -1)).sort();
}

console.log("🔍 [i18n QA] Running Translation Completeness Check across all locales...\n");

let hasErrors = false;

// 1. Load base locale
const basePath = path.join(MESSAGES_DIR, `${BASE_LOCALE}.json`);
if (!fs.existsSync(basePath)) {
  console.error(`❌ Base locale file not found: ${basePath}`);
  process.exit(1);
}

let baseData;
try {
  baseData = JSON.parse(fs.readFileSync(basePath, "utf-8"));
} catch (err) {
  console.error(`❌ Invalid JSON in base locale ${BASE_LOCALE}.json:`, err.message);
  process.exit(1);
}

const baseFlat = flattenKeys(baseData);
const baseKeys = Object.keys(baseFlat).sort();
console.log(`✅ Base locale (${BASE_LOCALE}) loaded: ${baseKeys.length} total keys.\n`);

// 2. Compare all target locales
for (const locale of LOCALES) {
  if (locale === BASE_LOCALE) continue;

  const targetPath = path.join(MESSAGES_DIR, `${locale}.json`);
  if (!fs.existsSync(targetPath)) {
    console.error(`❌ Locale file missing: ${locale}.json`);
    hasErrors = true;
    continue;
  }

  let targetData;
  try {
    targetData = JSON.parse(fs.readFileSync(targetPath, "utf-8"));
  } catch (err) {
    console.error(`❌ Invalid JSON in ${locale}.json:`, err.message);
    hasErrors = true;
    continue;
  }

  const targetFlat = flattenKeys(targetData);
  const targetKeys = Object.keys(targetFlat).sort();

  const missingKeys = baseKeys.filter((k) => !(k in targetFlat));
  const extraKeys = targetKeys.filter((k) => !(k in baseFlat));
  const emptyKeys = targetKeys.filter((k) => targetFlat[k].trim() === "");

  const placeholderMismatches = [];
  for (const k of baseKeys) {
    if (k in targetFlat) {
      const basePlaceholders = extractPlaceholders(baseFlat[k]);
      const targetPlaceholders = extractPlaceholders(targetFlat[k]);
      if (basePlaceholders.join(",") !== targetPlaceholders.join(",")) {
        placeholderMismatches.push({
          key: k,
          expected: basePlaceholders,
          actual: targetPlaceholders,
        });
      }
    }
  }

  console.log(`📋 Locale: [${locale}]`);
  console.log(`   - Keys count: ${targetKeys.length}/${baseKeys.length}`);

  if (missingKeys.length > 0) {
    console.error(`   ❌ Missing keys (${missingKeys.length}):`);
    missingKeys.slice(0, 10).forEach((k) => console.error(`      • ${k}`));
    if (missingKeys.length > 10) console.error(`      ... and ${missingKeys.length - 10} more`);
    hasErrors = true;
  }

  if (extraKeys.length > 0) {
    console.warn(`   ⚠️ Extra keys (${extraKeys.length}):`);
    extraKeys.slice(0, 5).forEach((k) => console.warn(`      • ${k}`));
  }

  if (emptyKeys.length > 0) {
    console.error(`   ❌ Empty translations (${emptyKeys.length}):`);
    emptyKeys.forEach((k) => console.error(`      • ${k}`));
    hasErrors = true;
  }

  if (placeholderMismatches.length > 0) {
    console.error(`   ❌ Placeholder mismatches (${placeholderMismatches.length}):`);
    placeholderMismatches.forEach(({ key, expected, actual }) => {
      console.error(`      • ${key}: expected {${expected.join(", ")}}, got {${actual.join(", ")}}`);
    });
    hasErrors = true;
  }

  if (missingKeys.length === 0 && emptyKeys.length === 0 && placeholderMismatches.length === 0) {
    console.log(`   ✅ 100% Complete & Matching!`);
  }
  console.log("");
}

if (hasErrors) {
  console.error("❌ Translation check failed with errors.");
  process.exit(1);
} else {
  console.log("🎉 All 6 locales verified! 100% translation completeness with zero missing keys or placeholder mismatches.");
  process.exit(0);
}
