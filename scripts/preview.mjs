import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function markdownToHtml(md, theme) {
  const isDark = theme === 'dark';
  const bg = isDark ? '#0D1117' : '#FFFFFF';
  const text = isDark ? '#E6EDF3' : '#1F2328';
  const link = isDark ? '#5EEAD4' : '#0F9D8A';
  const border = isDark ? '#30363D' : '#D0D7DE';
  const codeBg = isDark ? '#161B22' : '#F6F8FA';

  let html = md.replace(/<picture>[\s\S]*?<\/picture>/g, (match) => {
    const srcMatch = match.match(new RegExp(`srcset="([^"]*${theme}\\.svg)"`));
    const altMatch = match.match(/alt="([^"]*)"/);
    const src = srcMatch ? srcMatch[1] : (match.match(/src="([^"]+)"/)?.[1] || '');
    const alt = altMatch ? altMatch[1] : '';
    return `<img src="${src}" alt="${alt}" style="max-width:100%;width:100%;height:auto;display:block;margin:0 auto;" />`;
  });

  html = html.replace(/^### (.*$)/gim, `<h3 style="margin:18px 0 8px;color:${text};">$1</h3>`);
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/`([^`]+)`/g, `<code style="background:${codeBg};padding:2px 6px;border-radius:4px;font-family:ui-monospace,monospace;font-size:85%;border:1px solid ${border};">$1</code>`);
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, `<a href="$2" style="color:${link};text-decoration:none;">$1</a>`);
  html = html.replace(/---/g, `<hr style="border:0;border-top:1px solid ${border};margin:24px 0;">`);

  return `<!DOCTYPE html>
<html lang="en" data-theme="${theme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Satvik-4web Profile Preview (${theme})</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px 16px;
      background-color: ${bg};
      color: ${text};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", ui-sans-serif, sans-serif;
      font-size: 14px;
      line-height: 1.5;
    }
    .container { max-width: 896px; margin: 0 auto; }
    a { color: ${link}; text-decoration: none; }
    details { border: 1px solid ${border}; border-radius: 8px; padding: 14px 18px; background: ${codeBg}; margin-top: 20px; }
    summary { cursor: pointer; font-weight: 600; color: ${link}; }
    sub { font-size: 12px; color: ${isDark ? '#8B949E' : '#656D76'}; }
  </style>
</head>
<body>
  <div class="container">${html}</div>
</body>
</html>`;
}

const md = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf8');
const previewDarkPath = path.join(rootDir, 'preview-dark.html');
const previewLightPath = path.join(rootDir, 'preview-light.html');

fs.writeFileSync(previewDarkPath, markdownToHtml(md, 'dark'), 'utf8');
fs.writeFileSync(previewLightPath, markdownToHtml(md, 'light'), 'utf8');
console.log('✓ Generated preview-dark.html and preview-light.html');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
if (fs.existsSync(chromePath)) {
  const tempProfile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', 'chrome-profile-preview-v2');
  const viewports = [
    { width: 960, height: 3900, label: '900' }
  ];
  for (const vp of viewports) {
    for (const theme of ['dark', 'light']) {
      const htmlPath = theme === 'dark' ? previewDarkPath : previewLightPath;
      const outPath = path.join(rootDir, `screenshot-${theme}-${vp.label}.png`);
      const cmd = `"${chromePath}" --headless=new --disable-gpu --user-data-dir="${tempProfile}" --virtual-time-budget=2500 --hide-scrollbars --window-size=${vp.width},${vp.height} --screenshot="${outPath}" "file:///${htmlPath.replace(/\\/g, '/')}"`;
      try {
        execSync(cmd, { stdio: 'ignore' });
        console.log(`✓ Screenshot captured: screenshot-${theme}-${vp.label}.png`);
      } catch (e) {
        console.warn(`Failed screenshot ${theme} ${vp.label}:`, e.message);
      }
    }
  }
}
