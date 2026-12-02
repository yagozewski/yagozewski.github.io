// Pre-render TeX in content.js postBody to native MathML so pages need no math library at runtime.
const fs = require('fs'), katex = require('katex');
const src = process.argv[2];
global.window = {}; eval(fs.readFileSync(src, 'utf8'));
const S = window.SITE; let out = fs.readFileSync(src, 'utf8');
for (const [slug, html] of Object.entries(S.postBody)) {
  const rendered = html.replace(/<(span|div) class="tex">([\s\S]*?)<\/\1>/g, (_, tag, tex) =>
    `<${tag} class="tex">` + katex.renderToString(tex, { output: 'mathml', displayMode: tag === 'div', throwOnError: true }) + `</${tag}>`);
  S.postBody[slug] = rendered;
}
out = out.replace(/\/\* The one finished sample post[\s\S]*$/, '/* Sample post body. Math pre-rendered to MathML by prerender.js (KaTeX 0.16.9). */\nwindow.SITE.postBody = ' + JSON.stringify(S.postBody, null, 0) + ';\n');
fs.writeFileSync(process.argv[3], out);
