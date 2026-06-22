import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const componentsDir = path.join(__dirname, 'client', 'src', 'components');

const replacements = [
  { regex: /bg-\[#020202\]/g, replacement: "bg-background" },
  { regex: /bg-\[#050505\]/g, replacement: "bg-background" },
  { regex: /bg-\[#000000\]/g, replacement: "bg-background" },
  { regex: /bg-\[#111\]/g, replacement: "bg-card" },
  { regex: /bg-\[#0a0a0a\]/g, replacement: "bg-card" },
  { regex: /bg-[#1a1a19]/g, replacement: "bg-card" },
  { regex: /border-white\/5/g, replacement: "border-border" },
  { regex: /border-white\/10/g, replacement: "border-border" },
  { regex: /border-white\/20/g, replacement: "border-border" },
  { regex: /hover:border-white\/10/g, replacement: "hover:border-border" },
  { regex: /hover:border-white\/20/g, replacement: "hover:border-border" },
  { regex: /bg-white\/5/g, replacement: "bg-secondary" },
  { regex: /bg-white\/10/g, replacement: "bg-secondary/80" },
  { regex: /hover:bg-white\/5/g, replacement: "hover:bg-secondary" },
  { regex: /hover:bg-white\/10/g, replacement: "hover:bg-secondary/80" },
  { regex: /bg-black\/40/g, replacement: "bg-secondary" },
  { regex: /bg-black\/50/g, replacement: "bg-secondary" },
  { regex: /bg-black/g, replacement: "bg-secondary" },
  { regex: /text-white\/60/g, replacement: "text-muted-foreground" },
  { regex: /text-white\/80/g, replacement: "text-muted-foreground" },
  { regex: /text-white/g, replacement: "text-foreground" },
  { regex: /from-black\/90/g, replacement: "from-background/90" },
  { regex: /via-black\/60/g, replacement: "via-background/60" },
  { regex: /via-black\/30/g, replacement: "via-background/30" },
  { regex: /from-black\/80/g, replacement: "from-background/80" },
  // specific to Pricing text-black on primary
  { regex: /text-black/g, replacement: "text-primary-foreground" },
  { regex: /border-border text-foreground hover:bg-primary\/90/g, replacement: "text-primary-foreground hover:bg-primary/90" },
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      processDir(filePath);
    } else if (filePath.endsWith('.tsx')) {
      let content = fs.readFileSync(filePath, 'utf8');
      let newContent = content;
      for (const { regex, replacement } of replacements) {
        newContent = newContent.replace(regex, replacement);
      }
      if (content !== newContent) {
        fs.writeFileSync(filePath, newContent, 'utf8');
        console.log(`Updated ${file}`);
      }
    }
  }
}

processDir(componentsDir);
console.log('Color fixes applied successfully.');
