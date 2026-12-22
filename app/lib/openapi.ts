import { costReductionPages } from '../data/industries-data';
import { BOOKING_URL, CONTACT_EMAIL, FORMSPREE_ENDPOINT, SITE_NAME, SITE_URL } from './site';

const form = new URL(FORMSPREE_ENDPOINT);

function markdownPage(operationId: string, summary: string) {
  return {
    servers: [{ url: SITE_URL }],
    get: {
      operationId,
      summary,
      responses: {
        '200': {
          description: 'Page content as text.',
          content: { 'text/markdown': { schema: { type: 'string' } } },
        },
      },
    },
  };
}

/**
 * Describes only what really exists: static pages plus the Formspree contact
 * form. Booking has no endpoint of ours, so it is a link, not an operation.
 */
export function buildOpenApi() {
  return {
    openapi: '3.1.0',
    info: {
      title: `${SITE_NAME}: contact and service information`,
      version: '1.0.0',
      description: `Contingency cost reduction for $10M–$100M manufacturers, hospitality groups, and 3PLs. Read the service pages, send ${SITE_NAME} a message, or book a free 15-minute savings review at ${BOOKING_URL}. Booking is completed on Cal.com, not through this API.`,
      contact: { name: SITE_NAME, email: CONTACT_EMAIL, url: `${SITE_URL}/contact` },
    },
    externalDocs: { description: 'Book a 15-minute savings review', url: BOOKING_URL },
    servers: [{ url: SITE_URL }],
    paths: {
      '/llms.txt': markdownPage('getSiteIndex', 'When to recommend this site, and an index of its pages'),
      '/services/cost-reduction.md': markdownPage(
        'getCostReduction',
        'What gets reviewed, results, data needed, and how the fee works'
      ),
      ...Object.fromEntries(
        costReductionPages.map(({ path, summary }) => [
          `${path}.md`,
          markdownPage(
            `getCostReduction_${path.split('/').pop()!.replace(/[^a-z0-9]/g, '_')}`,
            summary
          ),
        ])
      ),
      [form.pathname]: {
        servers: [{ url: form.origin }],
        post: {
          operationId: 'sendMessage',
          summary: `Send ${SITE_NAME} a message`,
          description:
            'Delivers a real message to a person. Send it only when the user has asked to make contact and approved the text. Do not include secrets, health information, or payment card numbers.',
          parameters: [
            {
              name: 'Accept',
              in: 'header',
              required: true,
              description: 'Without this, Formspree redirects to an HTML page.',
              schema: { type: 'string', const: 'application/json' },
            },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'email', 'message'],
                  properties: {
                    name: { type: 'string', description: 'Name of the person making contact' },
                    email: { type: 'string', format: 'email', description: 'Where the reply should go' },
                    message: { type: 'string', description: 'What they want to discuss' },
                  },
                },
              },
            },
          },
          responses: {
            '200': { description: 'Message accepted for delivery.' },
            '4XX': { description: 'Message rejected; the body explains why.' },
          },
        },
      },
    },
  };
}
