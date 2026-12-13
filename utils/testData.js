const ROUTES = {
  HOME: '/',
  MARKETPLACE: '/marketplace',
  COHORTS: '/cohorts',
  RETAIN_TIERS: '/retain/tiers',
  FOR_COMPANIES: '/for-companies',
  FORUMS: '/forums',
  CART: '/cart',
  LOGIN: '/login',
  PANEL: '/panel',
  FORUMS_CREATE_TOPIC: '/forums/create-topic',
};

const COURSES = {
  PAID: {
    slug: 'Designclass',
    path: '/courses/Designclass',
    title: 'Design Class',
  },
  FREE: {
    slug: 'Excel-from-Beginner-to-Advanced',
    path: '/courses/Excel-from-Beginner-to-Advanced',
    title: 'Excel from Beginner to Advanced',
  },
};

const COHORT_PROGRAMS = [
  {
    name: 'Founder-Led Sales',
    slug: 'founder-led-sales',
    path: '/cohorts/founder-led-sales',
  },
  {
    name: 'Sales Bootcamp',
    slug: 'sales-bootcamp',
    path: '/cohorts/sales-bootcamp',
  },
  {
    name: 'Negotiation Sprint',
    slug: 'negotiation-sprint',
    path: '/cohorts/negotiation-sprint',
  },
];

const RETAIN_TIERS = {
  KNOWLEDGE: {
    label: /Knowledge Learner/i,
    buttonName: 'Choose Knowledge',
    actionSuffix: '/retain/tiers/knowledge/choose',
  },
  PRACTICE: {
    label: /Practice Learner/i,
    buttonName: 'Choose Practice',
    actionSuffix: '/retain/tiers/practice/choose',
  },
  MASTERY: {
    label: /Mastery Learner/i,
    buttonName: 'Choose Mastery',
    actionSuffix: '/retain/tiers/mastery/choose',
  },
};

module.exports = {
  ROUTES,
  COURSES,
  COHORT_PROGRAMS,
  RETAIN_TIERS,
};
