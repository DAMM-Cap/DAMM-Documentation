#!/usr/bin/env node
/**
 * Counsel copy gate for docs.dammcap.finance.
 * Issue DAMM-Cap/DAMM-Documentation#22.
 *
 * Scans client-visible source (docs, src/pages, sidebars, docusaurus config,
 * theme components) for fund-manager framing, old URLs, and old image filenames.
 * Lagoon field names inside fenced code samples are allowed. The footer
 * disclaimer is allowed to say what DAMM does not do. Redirect `from` paths
 * are required, and are the only place old /funds URLs may appear.
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DISCLAIMER =
  "DAMM Capital provides software and technology services only. It does not hold client assets, provide investment advice or manage investments on behalf of third parties. Use of the software is at the client's sole discretion and risk.";

const VAULT_ADDRESSES = [
  '0xe5d6eb448ac5a762c1ebe8cd1692b9cd08025176',
  '0x3c63f3ce75dc83735745cf4e86b63414d95ee355',
  '0x7ededf832b5c9d8afa8f7365936100581a6db756',
];

const LAGOON_FIELDS = ['pricePerShare', 'totalAssets', 'managementFee', 'performanceFee'];

const OLD_IMAGE_FILES = [
  'static/img/dammeth-fund.png',
  'static/img/funds-arch-mother-child.png',
  'static/img/funds-arch-fund-to-fund.png',
];

const FORBIDDEN = [
  {id: 'asset-manager', re: /asset managers?/i},
  {id: 'asset-management', re: /asset management/i},
  {id: 'quantitative-digital-asset', re: /quantitative digital asset/i},
  {id: 'money-management', re: /money management/i},
  {id: 'operates-funds', re: /operat(?:e|es|ing) funds/i},
  {id: 'damm-operates', re: /DAMM operates/},
  {id: 'damm-runs', re: /DAMM runs/},
  {id: 'manage-assets', re: /manag(?:e|es|ing) (?:client )?assets/i},
  {id: 'manage-investments', re: /manag(?:e|es|ing) investments/i},
  {id: 'manages-capital', re: /manages capital/i},
  {id: 'hold-client-assets', re: /hold(?:s|ing)? client assets/i},
  {id: 'we-manage', re: /\bwe manage\b/i},
  {id: 'you-custody-damm-manages', re: /DAMM manages/},
  {id: 'fund-manager', re: /fund managers?/i},
  {id: 'tokenized-funds', re: /tokenized funds?/i},
  {id: 'financial-vehicles', re: /financial vehicles/i},
  {id: 'investment-vehicle', re: /investment vehicles?/i},
  {id: 'old-funds-path', re: /(?:^|[^a-z])\/funds(?:\/|["'`)\s]|$)/m},
  {id: 'funds-architecture', re: /funds-architecture/},
  {id: 'sidebar-funds', re: /label:\s*['"]Funds/},
  {id: 'dammeth-fund-png', re: /dammeth-fund\.png/},
  {id: 'funds-arch-png', re: /funds-arch-[^\s"'`)]*fund[^\s"'`)]*\.png/},
  {id: 'funds-arch-mother', re: /funds-arch-mother-child\.png/},
  {id: 'invest-label', re: /['"]Invest['"]/},
  {id: 'invest-word', re: /\binvest(?:able|ors?)?\b/i},
  {id: 't-plus-1', re: /T\+1/},
  {id: 'management-fee', re: /management fees?/i},
  {id: 'performance-fee', re: /performance fees?/i},
  {id: 'share-price', re: /share price/i},
  {id: 'factsheet', re: /factsheets?/i},
  {id: 'aum', re: /\bAUM\b|assets under management/i},
  {id: 'inception-marketing', re: /\bInception\b/},
  {id: 'generate-alpha', re: /generate alpha/i},
  {id: 'chief-investment', re: /Chief Investment|\bCIO\b/},
];

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name === 'node_modules' || entry.name === 'build' || entry.name === '.docusaurus') {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function stripFences(text) {
  return text.replace(/```[\s\S]*?```/g, '');
}

const PRODUCT_FUND_WORD = /\bfunds?\b/i;

function isClientCopy(file) {
  const relative = path.relative(root, file);
  return (
    relative.startsWith(`docs${path.sep}`) ||
    relative.startsWith(path.join('src', 'pages') + path.sep) ||
    relative === 'sidebars.ts' ||
    relative === 'docusaurus.config.ts'
  );
}

function stripDisclaimer(text) {
  return text.split(DISCLAIMER).join('');
}

function stripRedirectFromPaths(text) {
  return text.replace(/from:\s*['"][^'"]+['"]/g, 'from: ""');
}
function stripExternalUrls(text) {
  return text.replace(/https?:\/\/(?!(?:www\.)?dammcap\.finance|docs\.dammcap\.finance)[^\s)]+/g, '');
}

// Citation titles on third-party links may contain "fund" (Chainalysis,
// "Stolen Funds"). Drop those titles only for the product-fund-word check.
// Forbidden phrases such as "DAMM operates funds" and "asset manager" are
// still matched against the full visible text, including citation titles.
function stripThirdPartyCitationTitles(text) {
  return text.replace(
    /\[([^\]]*)\]\((https?:\/\/(?!(?:www\.)?dammcap\.finance|docs\.dammcap\.finance)[^)\s]*)\)/g,
    '[]($2)',
  );
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

const failures = [];

function fail(message) {
  failures.push(message);
}

const scanFiles = [
  ...walk(path.join(root, 'docs')),
  path.join(root, 'sidebars.ts'),
  path.join(root, 'docusaurus.config.ts'),
  ...walk(path.join(root, 'src', 'components')).filter((file) => file.endsWith('.tsx')),
  ...walk(path.join(root, 'src', 'pages')).filter((file) => /\.(md|mdx|tsx)$/.test(file)),
].filter((file) => fs.existsSync(file));

for (const file of scanFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const visible = stripExternalUrls(stripRedirectFromPaths(stripDisclaimer(stripFences(raw))));
  for (const rule of FORBIDDEN) {
    const match = rule.re.exec(visible);
    if (!match) continue;
    fail(
      `${path.relative(root, file)}:${lineOf(visible, match.index)} [${rule.id}] ${match[0].replace(/\s+/g, ' ')}`,
    );
  }
  if (isClientCopy(file)) {
    const fundVisible = stripExternalUrls(
      stripRedirectFromPaths(
        stripDisclaimer(stripFences(stripThirdPartyCitationTitles(raw))),
      ),
    );
    const fundWord = PRODUCT_FUND_WORD.exec(fundVisible);
    if (fundWord) {
      fail(
        `${path.relative(root, file)}:${lineOf(fundVisible, fundWord.index)} [product-fund-word] ${fundWord[0]}`,
      );
    }
  }

}

const configPath = path.join(root, 'docusaurus.config.ts');
const config = fs.readFileSync(configPath, 'utf8');
if (!config.includes(DISCLAIMER)) {
  fail('docusaurus.config.ts is missing the exact footer disclaimer');
}
if (!config.includes('@docusaurus/plugin-client-redirects')) {
  fail('docusaurus.config.ts does not reference @docusaurus/plugin-client-redirects');
}
for (const fromPath of ['/funds', '/funds-architecture', '/funds/dammeth', '/funds/dammbtc', '/funds/dammstable-arbitrum']) {
  if (!config.includes(`from: '${fromPath}'`) && !config.includes(`from: "${fromPath}"`)) {
    fail(`docusaurus.config.ts is missing client redirect from ${fromPath}`);
  }
}
if (!config.includes("to: '/strategies'") && !config.includes('to: "/strategies"')) {
  fail('docusaurus.config.ts navbar/footer does not link to /strategies');
}

const sidebar = fs.readFileSync(path.join(root, 'sidebars.ts'), 'utf8');
if (!sidebar.includes('strategies/strategies')) {
  fail('sidebars.ts does not use the strategies doc id');
}
if (!sidebar.includes('strategy-vault-software/strategy-vault-software')) {
  fail('sidebars.ts does not use the strategy-vault-software doc id');
}
if (!/label:\s*['"]Strategies['"]/.test(sidebar)) {
  fail('sidebars.ts is missing the Strategies label');
}

const docsText = walk(path.join(root, 'docs'))
  .filter((file) => /\.(md|mdx)$/.test(file))
  .map((file) => fs.readFileSync(file, 'utf8'))
  .join('\n');

if (!docsText.includes('ERC-7540')) {
  fail('docs no longer mention ERC-7540');
}
for (const address of VAULT_ADDRESSES) {
  if (!docsText.includes(address)) {
    fail(`docs no longer include vault address ${address}`);
  }
}

const fenced = [...docsText.matchAll(/```[\s\S]*?```/g)].map((match) => match[0]).join('\n');
for (const field of LAGOON_FIELDS) {
  if (!fenced.includes(field)) {
    fail(`Lagoon field ${field} is missing from a fenced code sample`);
  }
}

for (const relative of OLD_IMAGE_FILES) {
  if (fs.existsSync(path.join(root, relative))) {
    fail(`old image file still present: ${relative}`);
  }
}

const imgDir = path.join(root, 'static', 'img');
if (fs.existsSync(imgDir)) {
  for (const name of fs.readdirSync(imgDir)) {
    if (/fund/i.test(name) && name.endsWith('.png')) {
      fail(`static/img still has a fund png the browser can request: ${name}`);
    }
  }
}

if (failures.length > 0) {
  console.error(`counsel copy check failed (${failures.length}):`);
  for (const item of failures) console.error(`  - ${item}`);
  process.exit(1);
}

console.log('counsel copy check passed');
