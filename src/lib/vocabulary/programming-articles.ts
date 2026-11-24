import type { ProgrammingTermId } from './programming';

type ArticleTermId = Exclude<ProgrammingTermId, 'static-website'>;

export type ProgrammingArticle = {
  code: { language: string; source: string };
  steps: readonly string[];
  points: readonly string[];
  rows: readonly string[];
  uses: readonly string[];
  misconceptions: readonly string[];
  links: readonly { id: string; href: string }[];
};

const gitBook = 'https://git-scm.com/book/en/v2';
const nodeDocs = 'https://nodejs.org/docs/latest/api/';
const reactDocs = 'https://react.dev';
const nextDocs = 'https://nextjs.org/docs';
const tsDocs = 'https://www.typescriptlang.org/docs/';
const vercelDocs = 'https://vercel.com/docs';
const supabaseDocs = 'https://supabase.com/docs';
const cloudflareDocs = 'https://developers.cloudflare.com/';
const mitLicenseText = [
  'MIT License',
  '',
  'Copyright (c) 2026 Alex Chen',
  '',
  'Permission is hereby granted, free of charge, to any person obtaining a copy',
  'of this software and associated documentation files (the "Software"), to deal',
  'in the Software without restriction, including without limitation the rights',
  'to use, copy, modify, merge, publish, distribute, sublicense, and/or sell',
  'copies of the Software, and to permit persons to whom the Software is',
  'furnished to do so, subject to the following conditions:',
  '',
  'The above copyright notice and this permission notice shall be included in all',
  'copies or substantial portions of the Software.',
  '',
  'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR',
  'IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,',
  'FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE',
  'AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER',
  'LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,',
  'OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE',
  'SOFTWARE.',
].join('\n');
const apacheLicenseText = [
  'Copyright 2026 Alex Chen',
  '',
  'Licensed under the Apache License, Version 2.0 (the "License");',
  'you may not use this file except in compliance with the License.',
  'You may obtain a copy of the License at',
  '',
  '    http://www.apache.org/licenses/LICENSE-2.0',
  '',
  'Unless required by applicable law or agreed to in writing, software',
  'distributed under the License is distributed on an "AS IS" BASIS,',
  'WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.',
].join('\n');
const bsdLicenseText = [
  'BSD 3-Clause License',
  '',
  'Copyright (c) 2026, Alex Chen',
  '',
  'Redistribution and use in source and binary forms, with or without',
  'modification, are permitted provided that the following conditions are met:',
  '',
  '1. Redistributions of source code must retain the above copyright notice,',
  '   this list of conditions and the following disclaimer.',
  '2. Redistributions in binary form must reproduce the above copyright notice,',
  '   this list of conditions and the following disclaimer in the documentation.',
  '3. Neither the name of the copyright holder nor the names of its contributors',
  '   may be used to endorse or promote products derived from this software',
  '   without specific prior written permission.',
].join('\n');
const iscLicenseText = [
  'ISC License',
  '',
  'Copyright (c) 2026 Alex Chen',
  '',
  'Permission to use, copy, modify, and/or distribute this software for any',
  'purpose with or without fee is hereby granted, provided that the above',
  'copyright notice and this permission notice appear in all copies.',
  '',
  'THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES',
  'WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF',
  'MERCHANTABILITY AND FITNESS.',
].join('\n');
const gplLicenseText = [
  'Copyright (C) 2026 Alex Chen',
  '',
  'This program is free software: you can redistribute it and/or modify',
  'it under the terms of the GNU General Public License as published by',
  'the Free Software Foundation, either version 3 of the License, or',
  '(at your option) any later version.',
  '',
  'This program is distributed in the hope that it will be useful,',
  'but WITHOUT ANY WARRANTY; without even the implied warranty of',
  'MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.',
].join('\n');
const agplLicenseText = [
  'Copyright (C) 2026 Alex Chen',
  '',
  'This program is free software: you can redistribute it and/or modify',
  'it under the terms of the GNU Affero General Public License as published',
  'by the Free Software Foundation, either version 3 of the License.',
  '',
  'Section 13 (Remote Network Interaction): if you modify this program and',
  'let users interact with it over a network, you must offer them access to',
  'the Corresponding Source of the modified version.',
].join('\n');
const ccByNcText = [
  'This work by Alex Chen is licensed under CC BY-NC 4.0.',
  '',
  '- BY (Attribution): You must give appropriate credit, provide a link',
  '  to the license, and indicate if changes were made.',
  '- NC (NonCommercial): You may not use the material for commercial purposes.',
  '',
  'License text: https://creativecommons.org/licenses/by-nc/4.0/',
].join('\n');
const bslLicenseText = [
  'Business Source License 1.1',
  '',
  'Licensor: Example Labs Inc.',
  'Licensed Work: ExampleDB 2.0',
  'Additional Use Grant: Free for internal production use; competing',
  '  hosted or managed database services are not permitted.',
  'Change Date: 2030-01-01',
  'Change License: Apache License, Version 2.0',
].join('\n');
const polyformLicenseText = [
  'PolyForm Noncommercial License 1.0.0',
  'https://polyformproject.org/licenses/noncommercial/1.0.0',
  '',
  'Copyright (c) 2026 Alex Chen',
  '',
  'Permitted Purpose: You may use the software for any noncommercial purpose',
  '(such as personal study, hobbies, or non-profit work).',
  'Commercial use requires a separate paid license from the licensor.',
].join('\n');

export const programmingArticles: Record<ArticleTermId, ProgrammingArticle> = {
  typescript: {
    code: {
      language: 'typescript',
      source: "function greet(name: string, stars: number) {\n  return `${name} earned ${stars} stars!`;\n}\n\ngreet('Mia', 5);",
    },
    steps: ['label', 'check', 'compile', 'run'],
    points: ['types', 'catch', 'output'],
    rows: ['timing', 'hints', 'running'],
    uses: ['projects', 'ai', 'teams'],
    misconceptions: ['browser-native', 'totally-new', 'no-bugs'],
    links: [
      { id: 'docs', href: tsDocs },
      { id: 'five-minutes', href: `${tsDocs}handbook/typescript-in-5-minutes.html` },
      { id: 'handbook', href: `${tsDocs}handbook/intro.html` },
      { id: 'playground', href: 'https://www.typescriptlang.org/play' },
    ],
  },
  git: {
    code: {
      language: 'bash',
      source: 'git init\ngit add index.html\ngit commit -m "Add homepage"',
    },
    steps: ['init', 'stage', 'commit', 'branch'],
    points: ['repo', 'snapshot', 'history'],
    rows: ['stores', 'restore', 'team'],
    uses: ['personal', 'team', 'open-source'],
    misconceptions: ['github', 'upload', 'branch-weight'],
    links: [
      { id: 'book', href: `${gitBook}/Getting-Started-What-is-Git%3F` },
      { id: 'docs', href: 'https://git-scm.com/docs' },
      { id: 'github', href: 'https://docs.github.com/en/get-started/start-your-journey/about-github-and-git' },
      { id: 'branching', href: `${gitBook}/Git-Branching-Branches-in-a-Nutshell` },
    ],
  },
  'node-js': {
    code: {
      language: 'javascript',
      source: "import { createServer } from 'node:http';\n\nconst server = createServer((request, response) => {\n  response.end('Hello from Node.js');\n});\n\nserver.listen(3000);",
    },
    steps: ['write', 'run', 'capabilities', 'serve'],
    points: ['file', 'run', 'result'],
    rows: ['where', 'can', 'cannot'],
    uses: ['backend', 'cli', 'tooling'],
    misconceptions: ['language', 'browser', 'framework'],
    links: [
      { id: 'intro', href: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs' },
      { id: 'about', href: 'https://nodejs.org/en/about' },
      { id: 'docs', href: nodeDocs },
      { id: 'http', href: 'https://nodejs.org/api/http.html' },
    ],
  },
  react: {
    code: {
      language: 'tsx',
      source: "import { useState } from 'react';\n\nexport function LikeButton() {\n  const [likes, setLikes] = useState(0);\n\n  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      Likes: {likes}\n    </button>\n  );\n}",
    },
    steps: ['split', 'compose', 'state', 'update'],
    points: ['component', 'state', 'update'],
    rows: ['reuse', 'update', 'scale'],
    uses: ['interactive', 'reusable', 'ecosystem'],
    misconceptions: ['language', 'whole-site', 'web-only'],
    links: [
      { id: 'learn', href: `${reactDocs}/learn` },
      { id: 'describing', href: `${reactDocs}/learn/describing-the-ui` },
      { id: 'state', href: `${reactDocs}/learn/state-a-components-memory` },
      { id: 'reference', href: `${reactDocs}/reference/react` },
    ],
  },
  'next-js': {
    code: {
      language: 'tsx',
      source: '// app/page.tsx\nexport default function HomePage() {\n  return <h1>Hello, Next.js!</h1>;\n}',
    },
    steps: ['create', 'page', 'render', 'build'],
    points: ['file', 'route', 'result'],
    rows: ['routing', 'rendering', 'build'],
    uses: ['content', 'seo', 'fullstack'],
    misconceptions: ['react-replacement', 'always-fast', 'vercel-only'],
    links: [
      { id: 'docs', href: nextDocs },
      { id: 'learn', href: 'https://nextjs.org/learn' },
      { id: 'rendering', href: 'https://nextjs.org/docs/app/getting-started/server-and-client-components' },
      { id: 'react', href: 'https://react.dev/learn' },
    ],
  },
  vercel: {
    code: {
      language: 'bash',
      source: 'npm install -g vercel\nvercel\nvercel --prod',
    },
    steps: ['connect', 'push', 'build', 'serve'],
    points: ['install', 'preview', 'production'],
    rows: ['deploy', 'ops', 'control'],
    uses: ['nextjs', 'preview', 'static'],
    misconceptions: ['next-only', 'git-host', 'secrets'],
    links: [
      { id: 'docs', href: vercelDocs },
      { id: 'deployments', href: 'https://vercel.com/docs/deployments' },
      { id: 'nextjs', href: 'https://vercel.com/docs/frameworks/full-stack/nextjs' },
      { id: 'env', href: 'https://vercel.com/docs/environment-variables' },
    ],
  },
  cloudflare: {
    code: {
      language: 'bash',
      source: 'curl -I https://example.com\n\n# Check the response headers:\n# server: cloudflare\n# cf-cache-status: HIT',
    },
    steps: ['nameserver', 'edge', 'cache', 'protect'],
    points: ['dns', 'headers', 'cache'],
    rows: ['distance', 'protection', 'cache'],
    uses: ['cdn', 'dns', 'protection'],
    misconceptions: ['hosting', 'always-fast', 'replace-server'],
    links: [
      { id: 'how', href: `${cloudflareDocs}fundamentals/concepts/how-cloudflare-works/` },
      { id: 'dns', href: `${cloudflareDocs}dns/` },
      { id: 'cache', href: `${cloudflareDocs}cache/` },
      { id: 'workers', href: `${cloudflareDocs}workers/` },
    ],
  },
  supabase: {
    code: {
      language: 'typescript',
      source: "import { createClient } from '@supabase/supabase-js';\n\nconst supabase = createClient(projectUrl, publishableKey);\n\nconst { data, error } = await supabase\n  .from('notes')\n  .select('*');",
    },
    steps: ['project', 'schema', 'query', 'auth'],
    points: ['client', 'query', 'result'],
    rows: ['database', 'auth', 'ops'],
    uses: ['prototype', 'team', 'realtime'],
    misconceptions: ['just-database', 'anon-key', 'small-only'],
    links: [
      { id: 'docs', href: supabaseDocs },
      { id: 'database', href: 'https://supabase.com/docs/guides/database/overview' },
      { id: 'auth', href: 'https://supabase.com/docs/guides/auth' },
      { id: 'rls', href: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
    ],
  },
  'mit-license': {
    code: {
      language: 'LICENSE',
      source: mitLicenseText,
    },
    steps: ['add-file', 'use-freely', 'keep-notice', 'no-warranty'],
    points: ['header', 'condition', 'disclaimer'],
    rows: ['closed-source', 'obligation', 'length'],
    uses: ['libraries', 'templates', 'learning'],
    misconceptions: ['no-license', 'no-attribution', 'commercial-ban'],
    links: [
      { id: 'osi', href: 'https://opensource.org/license/mit' },
      { id: 'spdx', href: 'https://spdx.org/licenses/MIT.html' },
      { id: 'choosealicense', href: 'https://choosealicense.com/licenses/mit/' },
      { id: 'github', href: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository' },
    ],
  },
  'apache-2-0': {
    code: {
      language: 'LICENSE',
      source: apacheLicenseText,
    },
    steps: ['add-license', 'patent-grant', 'keep-notice', 'mark-changes'],
    points: ['copyright', 'license-url', 'disclaimer'],
    rows: ['patent', 'changes', 'trademark'],
    uses: ['enterprise', 'infrastructure', 'sdk'],
    misconceptions: ['trademark', 'must-open-source', 'ignore-notice'],
    links: [
      { id: 'apache', href: 'https://www.apache.org/licenses/LICENSE-2.0' },
      { id: 'osi', href: 'https://opensource.org/license/apache-2-0' },
      { id: 'spdx', href: 'https://spdx.org/licenses/Apache-2.0.html' },
      { id: 'choosealicense', href: 'https://choosealicense.com/licenses/apache-2.0/' },
    ],
  },
  'bsd-license': {
    code: {
      language: 'LICENSE',
      source: bsdLicenseText,
    },
    steps: ['pick-variant', 'keep-source', 'keep-binary', 'no-endorsement'],
    points: ['source-rule', 'binary-rule', 'endorse-rule'],
    rows: ['endorsement', 'variants', 'length'],
    uses: ['systems', 'academic', 'libraries'],
    misconceptions: ['one-license', 'no-commercial', 'name-promotion'],
    links: [
      { id: 'osi-3', href: 'https://opensource.org/license/bsd-3-clause' },
      { id: 'osi-2', href: 'https://opensource.org/license/bsd-2-clause' },
      { id: 'spdx', href: 'https://spdx.org/licenses/BSD-3-Clause.html' },
      { id: 'choosealicense', href: 'https://choosealicense.com/licenses/bsd-3-clause/' },
    ],
  },
  'isc-license': {
    code: {
      language: 'LICENSE',
      source: iscLicenseText,
    },
    steps: ['add-file', 'use-freely', 'keep-notice', 'no-warranty'],
    points: ['copyright', 'permission', 'disclaimer'],
    rows: ['permissions', 'wording', 'ecosystem'],
    uses: ['npm-packages', 'utilities', 'networking'],
    misconceptions: ['not-open-source', 'less-safe-than-mit', 'npm-default-trap'],
    links: [
      { id: 'osi', href: 'https://opensource.org/license/isc-license-txt' },
      { id: 'spdx', href: 'https://spdx.org/licenses/ISC.html' },
      { id: 'choosealicense', href: 'https://choosealicense.com/licenses/isc/' },
      { id: 'isc', href: 'https://www.isc.org/licenses/' },
    ],
  },
  gpl: {
    code: {
      language: 'LICENSE',
      source: gplLicenseText,
    },
    steps: ['adopt-gpl', 'modify', 'distribute', 'share-source'],
    points: ['freedom', 'version', 'no-warranty'],
    rows: ['derivative', 'internal-use', 'goal'],
    uses: ['os-tools', 'desktop-apps', 'community'],
    misconceptions: ['no-commercial', 'private-must-share', 'closed-bundle'],
    links: [
      { id: 'gnu', href: 'https://www.gnu.org/licenses/gpl-3.0.html' },
      { id: 'osi', href: 'https://opensource.org/license/gpl-3-0' },
      { id: 'spdx', href: 'https://spdx.org/licenses/GPL-3.0-only.html' },
      { id: 'choosealicense', href: 'https://choosealicense.com/licenses/gpl-3.0/' },
    ],
  },
  agpl: {
    code: {
      language: 'LICENSE',
      source: agplLicenseText,
    },
    steps: ['take-agpl', 'modify-backend', 'host-service', 'offer-source'],
    points: ['affero-name', 'network-rule', 'no-warranty'],
    rows: ['web-service', 'distribution', 'dual-license'],
    uses: ['saas-projects', 'dual-licensing', 'web-apps'],
    misconceptions: ['server-safe', 'no-commercial', 'unmodified-check'],
    links: [
      { id: 'gnu', href: 'https://www.gnu.org/licenses/agpl-3.0.html' },
      { id: 'osi', href: 'https://opensource.org/license/agpl-3-0' },
      { id: 'spdx', href: 'https://spdx.org/licenses/AGPL-3.0-only.html' },
      { id: 'choosealicense', href: 'https://choosealicense.com/licenses/agpl-3.0/' },
    ],
  },
  'cc-by-nc': {
    code: {
      language: 'LICENSE',
      source: ccByNcText,
    },
    steps: ['check-scope', 'non-commercial', 'give-credit', 'ask-for-commercial'],
    points: ['by-tag', 'nc-tag', 'link'],
    rows: ['target', 'commercial', 'open-source'],
    uses: ['tutorials', 'assets', 'research'],
    misconceptions: ['free-means-nc', 'good-for-code', 'skip-credit'],
    links: [
      { id: 'cc-deed', href: 'https://creativecommons.org/licenses/by-nc/4.0/' },
      { id: 'cc-faq', href: 'https://creativecommons.org/faq/' },
      { id: 'cc-software', href: 'https://creativecommons.org/faq/#can-i-apply-a-creative-commons-license-to-software' },
      { id: 'spdx', href: 'https://spdx.org/licenses/CC-BY-NC-4.0.html' },
    ],
  },
  bsl: {
    code: {
      language: 'LICENSE',
      source: bslLicenseText,
    },
    steps: ['read-grant', 'check-use', 'wait-change-date', 'auto-convert'],
    points: ['use-grant', 'change-date', 'change-license'],
    rows: ['open-source', 'competing-saas', 'future-change'],
    uses: ['cloud-infra', 'databases', 'dev-tools'],
    misconceptions: ['is-open-source', 'cannot-use-free', 'same-rules'],
    links: [
      { id: 'mariadb', href: 'https://mariadb.com/bsl11/' },
      { id: 'mariadb-faq', href: 'https://mariadb.com/bsl-faq-adopting/' },
      { id: 'spdx', href: 'https://spdx.org/licenses/BUSL-1.1.html' },
      { id: 'osi-osd', href: 'https://opensource.org/osd' },
    ],
  },
  polyform: {
    code: {
      language: 'LICENSE',
      source: polyformLicenseText,
    },
    steps: ['pick-variant', 'add-license', 'check-purpose', 'buy-commercial'],
    points: ['variant-name', 'purpose-rule', 'license-link'],
    rows: ['commercial', 'open-source', 'audience'],
    uses: ['indie-tools', 'anti-competitor', 'small-biz'],
    misconceptions: ['single-license', 'is-open-source', 'same-as-cc-nc'],
    links: [
      { id: 'polyform', href: 'https://polyformproject.org/licenses/' },
      { id: 'noncommercial', href: 'https://polyformproject.org/licenses/noncommercial/1.0.0/' },
      { id: 'shield', href: 'https://polyformproject.org/licenses/shield/1.0.0/' },
      { id: 'spdx', href: 'https://spdx.org/licenses/PolyForm-Noncommercial-1.0.0.html' },
    ],
  },
};

export function programmingArticle(id: string) {
  return id in programmingArticles ? programmingArticles[id as ArticleTermId] : undefined;
}
