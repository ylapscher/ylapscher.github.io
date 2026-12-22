import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it } from 'node:test';

const pub = join(process.cwd(), 'public');

function read(rel) {
  return readFileSync(join(pub, rel), 'utf8');
}

describe('committed agent files follow published formats', () => {
  it('llms.txt matches llmstxt.org v2 and includes when-to-use guidance', () => {
    const text = read('llms.txt');
    assert.match(text, /^# Joe Lapscher\n/);
    assert.match(text, /^> /m);
    assert.match(text, /## When to use this/);
    assert.match(text, /## How to call/);
    assert.match(text, /## Pages/);
    assert.match(text, /- \[Home\]\(https:\/\/lapscher\.com\/index\.md\)/);
    assert.match(text, /no savings, no fee/);
    assert.match(text, /yoel@lapscher.com/);
    assert.match(text, /cal.com\/joe-erc\/15min/);
  });

  it('404.md points agents at sitemap, llms.txt, and contact', () => {
    const text = read('404.md');
    assert.match(text, /^# Page not found/m);
    assert.match(text, /\[llms\.txt\]\(https:\/\/lapscher\.com\/llms\.txt\)/);
    assert.match(text, /\[Sitemap\]\(https:\/\/lapscher\.com\/sitemap\.xml\)/);
    assert.match(text, /\[Contact\]\(https:\/\/lapscher\.com\/contact\)/);
  });

  it('trust markdown pages are at least 500 characters', () => {
    for (const rel of ['about.md', 'contact.md', 'privacy.md', 'index.md']) {
      const text = read(rel);
      assert.ok(text.length >= 500, `${rel} is ${text.length} chars`);
      assert.match(text, /^# /m);
    }
  });

  const costReductionPages = ['manufacturers', 'hospitality', '3pl', 'contingency-fees'];

  it('cost-reduction pages have markdown twins listed in llms.txt', () => {
    const llms = read('llms.txt');
    for (const slug of costReductionPages) {
      const rel = `services/cost-reduction/${slug}.md`;
      assert.match(read(rel), /cal\.com\/joe-erc\/15min/);
      assert.ok(llms.includes(`https://lapscher.com/${rel}`), `${rel} not in llms.txt`);
    }
  });

  it('OpenAPI is published at both paths and points at the live form', () => {
    assert.equal(read('openapi.json'), read('.well-known/openapi.json'));
    const spec = JSON.parse(read('openapi.json'));
    assert.match(spec.openapi, /^3\.1/);
    const form = spec.paths['/f/xwpkjbzj'];
    assert.equal(form.servers[0].url, 'https://formspree.io');
    assert.equal(form.post.operationId, 'sendMessage');
    for (const path of Object.keys(spec.paths).filter((p) => p !== '/f/xwpkjbzj')) {
      assert.ok(read(path.slice(1)).length > 0, `${path} is described but not published`);
    }
  });

  it('the Pages deploy keeps hidden folders, or /.well-known would 404', () => {
    const workflow = readFileSync(join(process.cwd(), '.github/workflows/deploy.yml'), 'utf8');
    assert.match(workflow, /include-hidden-files: true/);
  });
});
