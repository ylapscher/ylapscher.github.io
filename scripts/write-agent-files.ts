/**
 * Writes public/*.md, public/llms.txt and the OpenAPI files from app/lib.
 * Invoked as `prebuild` via tsx so extensionless TypeScript imports resolve.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { industries } from '../app/data/industries-data';
import { projects } from '../app/data/projects-data';
import {
  buildAboutMarkdown,
  buildContactMarkdown,
  buildContingencyFeesMarkdown,
  buildCostReductionMarkdown,
  buildGuidanceMarkdown,
  buildHobbiesMarkdown,
  buildHomeMarkdown,
  buildIndustryMarkdown,
  buildLlmsTxt,
  buildPortfolioMarkdown,
  buildPrivacyMarkdown,
  buildProjectMarkdown,
  buildServicesMarkdown,
  buildTravelMarkdown,
} from '../app/lib/agent-content';
import { buildOpenApi } from '../app/lib/openapi';
import { notFoundMarkdown } from '../app/lib/structured-data';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');

function write(rel: string, body: string) {
  const path = join(pub, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, body.endsWith('\n') ? body : `${body}\n`);
}

write('llms.txt', buildLlmsTxt());
write('index.md', buildHomeMarkdown());
write('about.md', buildAboutMarkdown());
write('contact.md', buildContactMarkdown());
write('privacy.md', buildPrivacyMarkdown());
write('services.md', buildServicesMarkdown());
write('services/cost-reduction.md', buildCostReductionMarkdown());
write('services/cost-reduction/contingency-fees.md', buildContingencyFeesMarkdown());
for (const { slug } of industries) {
  write(`services/cost-reduction/${slug}.md`, buildIndustryMarkdown(slug));
}
write('services/guidance.md', buildGuidanceMarkdown());
write('portfolio.md', buildPortfolioMarkdown());
write('hobbies.md', buildHobbiesMarkdown());
write('travel.md', buildTravelMarkdown());
write('404.md', notFoundMarkdown);

for (const project of projects) {
  const markdown = buildProjectMarkdown(project.slug);
  if (markdown) write(`portfolio/${project.slug}.md`, markdown);
}

// Served at both paths: tools look in either place.
const openApi = JSON.stringify(buildOpenApi(), null, 2);
write('openapi.json', openApi);
write('.well-known/openapi.json', openApi);
