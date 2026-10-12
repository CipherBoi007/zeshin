import fs from "fs";
import path from "path";

const appDir = path.resolve(".next/server/app");

function findHtmlFiles(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(findHtmlFiles(fullPath));
    } else if (entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }
  return files;
}

function validateNode(value, pathStr, errors) {
  if (value === null || value === undefined) {
    errors.push(`Null/undefined found at ${pathStr}`);
    return;
  }
  if (typeof value === "string") {
    if (value.trim() === "") {
      errors.push(`Empty string found at ${pathStr}`);
    } else if (value.trim() === "#") {
      errors.push(`Bare '#' found at ${pathStr}`);
    } else if (/placeholder/i.test(value)) {
      errors.push(`Placeholder found at ${pathStr}: "${value}"`);
    } else if (/TODO/i.test(value)) {
      errors.push(`TODO found at ${pathStr}: "${value}"`);
    }
  } else if (Array.isArray(value)) {
    if (value.length === 0) {
      // Empty array in JSON-LD can be suspicious depending on field
    }
    value.forEach((item, idx) => validateNode(item, `${pathStr}[${idx}]`, errors));
  } else if (typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      validateNode(v, `${pathStr}.${k}`, errors);
    }
  }
}

const htmlFiles = findHtmlFiles(appDir);
let totalScripts = 0;
const allErrors = [];

const jsonLdRegex = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, "utf8");
  let match;
  while ((match = jsonLdRegex.exec(content)) !== null) {
    totalScripts++;
    const jsonStr = match[1];
    try {
      const data = JSON.parse(jsonStr);
      const errors = [];
      validateNode(data, path.relative(process.cwd(), file), errors);
      if (errors.length > 0) {
        allErrors.push(...errors);
      }
    } catch (err) {
      allErrors.push(`Failed to parse JSON-LD in ${file}: ${err.message}`);
    }
  }
}

console.log(`Verified ${totalScripts} JSON-LD blocks across ${htmlFiles.length} HTML files.`);

if (allErrors.length > 0) {
  console.error("JSON-LD validation failed with errors:");
  for (const err of allErrors) {
    console.error(` - ${err}`);
  }
  process.exit(1);
} else {
  console.log("All JSON-LD blocks passed verification! Zero nulls, empty strings, placeholders, or bare '#' found.");
}
