import type { BlogPost } from '@/content/blog/types';
import { AUTHOR, AUTHOR_IMAGE } from '@/content/blog/authors';
import MindbodyIntroOffersLeadFollowUpArticle from './article';

const post: BlogPost = {
  slug: 'mindbody-intro-offers-lead-follow-up',
  title:
    'Mindbody Intro Offers and New-Lead Follow-Up: How Studios Turn New Leads into Paying Clients',
  seoTitle: 'Mindbody Intro Offers and Lead Follow-Up: A Studio Guide',
  excerpt:
    'Set up Mindbody intro offers, follow up with new leads and see who becomes a member. What each plan includes, what stays manual and what to test.',
  category: 'CRM',
  author: AUTHOR,
  authorImage: AUTHOR_IMAGE,
  publishedAt: '2026-12-29',
  updatedAt: '2026-12-29',
  readingTime: '28 min read',
  featuredImage:
    '/images/blog/mindbody-intro-offers-lead-follow-up.png',
  imageAlt:
    'Flowchart showing Mindbody intro offer and lead follow-up stages from new lead to membership',
  tags: [
    'Mindbody',
    'Intro offers',
    'Lead management',
    'Sales pipeline',
    'Studio software',
  ],
  focusKeyword: 'mindbody intro offer',
  secondaryKeywords: [
    'mindbody intro offers',
    'mindbody lead management',
    'mindbody sales pipeline',
    'mindbody prospect widget',
    'mindbody new client offer',
    'mindbody follow up leads',
  ],
  featured: false,
  relatedPlatform: 'mindbody',
  guide: [
    { id: 'from-new-lead-to-membership', title: 'From new lead to membership in Mindbody' },
    { id: 'what-is-an-intro-offer', title: 'What Is a Mindbody Intro Offer?' },
    { id: 'which-type-fits', title: 'Which Type of Intro Offer Fits Your Studio?' },
    { id: 'how-to-create-an-intro-offer', title: 'How to Create an Intro Offer in Mindbody' },
    { id: 'who-can-buy-new-client-offer', title: 'Who Can Buy a New-Client Offer?' },
    { id: 'can-client-buy-more-than-once', title: 'Can a Client Buy a Mindbody Intro Offer More Than Once?' },
    { id: 'do-free-classes-affect-eligibility', title: 'Do Free Classes Affect New-Client Eligibility?' },
    { id: 'promoted-intro-offers', title: 'Promoted Intro Offers in the Mindbody App' },
    { id: 'how-new-leads-get-into-mindbody', title: 'How New Leads Get Into Mindbody' },
    { id: 'what-information-to-capture', title: 'What Information Should a Studio Capture?' },
    { id: 'prospect-client-member', title: 'Prospect, Client or Paying Member? Understanding Mindbody Lead Status' },
    { id: 'prospect-management-every-plan', title: 'Prospect Management on Every Plan' },
    { id: 'lead-management-sales-pipeline', title: 'Mindbody Lead Management and the Sales Pipeline' },
    { id: 'default-pipeline-stages', title: 'Default Mindbody sales pipeline stages' },
    { id: 'how-to-follow-up', title: 'How to Follow Up With New Mindbody Leads' },
    { id: 'before-first-booking', title: 'Before the First Booking' },
    { id: 'purchase-to-first-visit', title: 'Between Intro Offer Purchase and First Visit' },
    { id: 'after-first-visit', title: 'After the First Visit' },
    { id: 'before-offer-ends', title: 'Before the Intro Offer Ends' },
    { id: 'follow-up-timeline', title: 'Example follow-up timeline for a 30-day intro offer' },
    { id: 'if-client-stops-returning', title: 'What If the Intro Client Stops Returning?' },
    { id: 'stage-owner-and-exit', title: 'Give Each Stage an Owner and an Exit' },
    { id: 'automatic-vs-another-tool', title: 'What Mindbody Handles Automatically and What Needs Another Tool' },
  ],
  content: () => <MindbodyIntroOffersLeadFollowUpArticle />,
};

export default post;