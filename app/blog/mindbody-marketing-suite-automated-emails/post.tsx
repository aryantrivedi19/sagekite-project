import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyMarketingSuiteAutomatedEmailsArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-marketing-suite-automated-emails',
  title:
    'Mindbody Marketing Suite and Automated Emails: What Each Plan Includes',
  seoTitle:
    'Mindbody Marketing Suite and Automated Emails: What Each Plan Includes',
  excerpt:
    'Which Mindbody system sends each email, what Starter, Accelerate and Ultimate include, and when Marketing Suite, Attentive or an external email tool is the right choice.',
  category: 'Marketing',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-28',
  updatedAt: '2026-12-28',
  readingTime: '26 min read',
  featuredImage:
    '/images/blog/mindbody-marketing-suite-automated-emails.png',
  imageAlt:
    'Diagram comparing Mindbody Notifications, Marketing Suite and Attentive SMS and Email',
  tags: [
    'Mindbody',
    'Marketing Suite',
    'Email marketing',
    'Automation',
    'Studio software',
  ],
  focusKeyword: 'mindbody marketing suite',
  secondaryKeywords: [
    'mindbody automated emails',
    'mindbody email marketing',
    'mindbody attentive',
    'mindbody notifications',
    'mindbody campaigns',
    'mindbody automations',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  guide: [
    { id: 'which-system-sends-the-email', title: 'Which Mindbody system sends the email?' },
    { id: 'what-is-marketing-suite', title: 'What Is Mindbody Marketing Suite?' },
    {
      id: 'notifications-vs-marketing-suite-vs-attentive',
      title: 'Mindbody Notifications vs Marketing Suite vs Attentive',
    },
    {
      id: 'why-some-new-accounts-have-attentive',
      title: 'Why Some New Mindbody Accounts Have Attentive Instead',
    },
    {
      id: 'does-mindbody-include-email-marketing',
      title: 'Does Mindbody Include Email Marketing in Its Plans?',
    },
    { id: 'which-version', title: 'Check Which Version of Mindbody You Have' },
    {
      id: 'what-automated-emails-can-send',
      title: 'What Automated Emails Can Mindbody Send?',
    },
    {
      id: 'what-mindbody-does-not-send',
      title: 'What Mindbody Does Not Send Automatically',
    },
    {
      id: 'campaigns-vs-automations',
      title: 'Campaigns and Automations: What Is the Difference?',
    },
    { id: 'who-can-you-target', title: 'Who Can You Target?' },
    { id: 'personalize-and-measure', title: 'What Can You Personalize and Measure?' },
    {
      id: 'leads-and-win-back',
      title: 'Can Mindbody Follow Up With Leads and Win Back Inactive Clients?',
    },
    { id: 'win-back-automation', title: 'How a win-back automation starts and stops' },
    {
      id: 'which-plan-do-you-need',
      title: 'Which Mindbody Plan Do You Need for Email Automation?',
    },
    {
      id: 'questions-before-upgrade',
      title: 'Questions to Ask Mindbody Before You Upgrade',
    },
    {
      id: 'marketing-suite-vs-attentive-vs-external',
      title: 'Marketing Suite, Attentive or an External Email Tool?',
    },
    { id: 'mailchimp-integration', title: 'Does Mindbody Integrate With Mailchimp?' },
  ],
  content: () => <MindbodyMarketingSuiteAutomatedEmailsArticle />,
};

export default post;