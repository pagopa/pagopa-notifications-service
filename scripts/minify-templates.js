// Minifies the HTML email templates copied into dist, so sources stay readable.
const fs = require("fs");
const path = require("path");
const { minify } = require("html-minifier-terser");

const TEMPLATES_DIR = path.join(__dirname, "..", "dist", "src", "templates");

const options = {
  collapseWhitespace: true,
  conservativeCollapse: true,
  // Leave Handlebars expressions untouched
  ignoreCustomFragments: [/\{\{[\s\S]*?\}\}/],
  // minified CSS breaks the dark mode styles in Outlook
  minifyCSS: false
  // Comments are kept: Outlook relies on <!--[if mso]> conditional comments
};

const main = async () => {
  for (const templateId of fs.readdirSync(TEMPLATES_DIR)) {
    const file = path.join(
      TEMPLATES_DIR,
      templateId,
      `${templateId}.template.html`
    );
    if (!fs.existsSync(file)) {
      continue;
    }
    const source = fs.readFileSync(file, "utf8");
    const minified = await minify(source, options);
    fs.writeFileSync(file, minified);
    console.log(
      `minified ${templateId}: ${source.length} -> ${minified.length} bytes`
    );
  }
};

main().catch(e => {
  console.error(e);
  process.exit(1);
});
