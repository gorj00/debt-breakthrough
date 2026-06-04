import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(__dirname, "../src/pages/TermsOfService.tsx"), "utf8");

function cleanHtml(s) {
  return s
    .replace(/<[^>]+>/g, "")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

const sections = [];
const sectionRe = /<section>[\s\S]*?<h2[^>]*>[\s\S]*?(\d+\.[^<]+)<\/h2>([\s\S]*?)<\/section>/g;
let m;
while ((m = sectionRe.exec(src))) {
  const title = m[1].trim();
  const body = m[2];
  const paragraphs = [...body.matchAll(/<p className="text-sm[^"]*"[^>]*>([\s\S]*?)<\/p>/g)]
    .map((x) => cleanHtml(x[1]))
    .filter(Boolean);
  const subsections = [...body.matchAll(/<h3[^>]*>([^<]+)<\/h3>\s*<p className="text-sm[^"]*"[^>]*>([\s\S]*?)<\/p>/g)].map(
    (x) => ({ heading: x[1].trim(), text: cleanHtml(x[2]) }),
  );
  const lists = [...body.matchAll(/<ul className="list-disc[\s\S]*?>([\s\S]*?)<\/ul>/g)].map((x) =>
    [...x[1].matchAll(/<li>([\s\S]*?)<\/li>/g)].map((li) => cleanHtml(li[1])),
  );
  sections.push({ title, paragraphs, subsections, lists });
}

const ackMatch = src.match(
  /<div className="mt-12[\s\S]*?<p className="text-foreground font-medium">\s*([\s\S]*?)\s*<\/p>/,
);
const acknowledgment = ackMatch ? cleanHtml(ackMatch[1]) : "";

const out = {
  meta: {
    badge: "Legal Document",
    title: "Terms of Service",
    lastUpdated: "Last updated:",
  },
  acknowledgment,
  sections,
};

fs.writeFileSync(path.join(__dirname, "../src/locales/en/terms.json"), JSON.stringify(out, null, 2));
console.log("Extracted", sections.length, "sections");
