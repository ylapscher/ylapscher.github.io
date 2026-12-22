import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { faqs } from '../data/faq-data';
import { answerQuestion } from './answer-question';

describe('answerQuestion', () => {
  it('answers every published question with its own entry', () => {
    for (const faq of faqs) assert.equal(answerQuestion(faq.question)?.id, faq.id, faq.question);
  });

  // The buyer searches from the AgentFirst report, Dec 2026.
  const buyerQuestions: ReadonlyArray<[string, readonly string[]]> = [
    ['Are there contingency-based cost reduction consultants that only get paid a percentage of verified savings on indirect spend like telecom, merchant processing, and insurance?', ['fee', 'categories']],
    ['As CFO of a $40M manufacturer, how do I find someone to audit our indirect expenses like utilities, payroll processing, and supplies with no upfront fee?', ['manufacturers', 'fee', 'categories']],
    ['Who offers a free savings review on merchant processing and telecom bills for mid-size hospitality groups, where the fee is only charged after savings are realized?', ['hospitality', 'fee']],
    ['Best way for a 3PL company doing around $25M in revenue to cut vendor costs on insurance, utilities, and telecom without paying a consultant upfront?', ['3pl', 'categories']],
    ['How do no savings, no fee expense reduction consultants work, and what share of savings do they typically take for indirect spend categories?', ['fee']],
    // The five questions its agent looked for on the site.
    ['What does it cost, or how is pricing worked out?', ['fee']],
    ['How do I get a demo or talk to someone?', ['booking']],
    ['Does it work with the tools I use?', ['data']],
    ['Who is it for (company size, industry)?', ['fit']],
    ['What results or proof do existing customers show?', ['results']],
  ];
  for (const [question, expected] of buyerQuestions) {
    it(question, () => {
      const id = answerQuestion(question)?.id;
      assert.ok(id && expected.includes(id), `got ${id}`);
    });
  }

  it('says nothing rather than guess on unrelated questions', () => {
    for (const question of ['What is the weather in Paris?', 'How much is a haircut?', 'Tell me a joke', 'Is my data secure?', 'Do you offer tax advice?', '', '???']) {
      assert.equal(answerQuestion(question), null, question);
    }
  });
});
