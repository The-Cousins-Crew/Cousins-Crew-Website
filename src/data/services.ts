import { FAQ, Service } from '../types/content';
import { images } from './images';

export const services: Service[] = [
{
  slug: 'ui-ux-product-design',
  number: '01',
  title: 'UI/UX & Product Design',
  shortTitle: 'UI/UX & Product',
  tagline: 'Interfaces people understand on the first try.',
  description:
  'We research how people actually work, then shape flows, wireframes and polished interfaces for web and mobile products — from first prototype to a scalable design system.',
  image: images.dashboard,
  deliverables: ['User research', 'Information architecture', 'User flows', 'Wireframes', 'Prototypes', 'Web & mobile product interfaces', 'Dashboards & design systems'],
  capabilities: [
  { title: 'Research & discovery', text: 'Interviews, audits and competitor reviews that turn assumptions into clear product requirements.' },
  { title: 'Flows & architecture', text: 'Information architecture and user flows that make complex products feel simple.' },
  { title: 'Interface & systems', text: 'High-fidelity UI, interactive prototypes and design systems developers can build from.' }],

  scope: ['New product MVPs', 'Redesigns of existing apps', 'SaaS dashboards', 'Mobile app interfaces', 'Design system creation', 'UX audits'],
  faqs: [
  { q: 'Do you work with existing products?', a: 'Yes. We often start with a UX audit of what exists, then prioritise improvements that can ship incrementally.' },
  { q: 'What tools do you design in?', a: 'We design and prototype in Figma and hand over organised files, components and documentation.' },
  { q: 'Can you also build what you design?', a: 'Yes — our development side can implement the interfaces, which keeps design intent intact.' }]

},
{
  slug: 'website-design-development',
  number: '02',
  title: 'Website Design & Development',
  shortTitle: 'Websites',
  tagline: 'Websites that look sharp and work hard.',
  description:
  'From business and corporate sites to campaign landing pages, we design responsive websites and build them with clean, maintainable code that performs on every screen.',
  image: images.code,
  deliverables: ['Business websites', 'Corporate websites', 'Landing pages', 'Responsive implementation', 'Website redesign', 'Functional development'],
  capabilities: [
  { title: 'Design that converts', text: 'Clear page structures, persuasive content hierarchy and calls to action that guide visitors.' },
  { title: 'Responsive build', text: 'Pixel-careful implementation that adapts gracefully from wide desktops to small phones.' },
  { title: 'Functional development', text: 'Forms, integrations, CMS setup and interactive features that make the site useful.' }],

  scope: ['Company websites', 'Campaign landing pages', 'Portfolio sites', 'Website redesigns', 'CMS-driven sites', 'Interactive microsites'],
  faqs: [
  { q: 'Will I be able to edit my website?', a: 'Where it fits the project we set up a CMS so your team can update content without code.' },
  { q: 'Do you redesign existing websites?', a: 'Yes. We review what works, keep what earns its place and rebuild the rest with a clear plan.' },
  { q: 'Are your websites responsive?', a: 'Always. Every layout is designed and tested for desktop, tablet and mobile.' }]

},
{
  slug: 'branding-visual-identity',
  number: '03',
  title: 'Branding & Visual Identity',
  shortTitle: 'Branding',
  tagline: 'Identities with a point of view.',
  description:
  'We uncover what makes a brand worth noticing and turn it into a logo, visual language and guidelines that stay consistent across every touchpoint.',
  image: images.brand,
  deliverables: ['Brand discovery', 'Logo design', 'Visual identity', 'Brand guidelines', 'Marketing assets'],
  capabilities: [
  { title: 'Discovery', text: 'Workshops and research to define personality, positioning and the audience you need to reach.' },
  { title: 'Identity design', text: 'Logo, typography, colour and graphic language built as a flexible system.' },
  { title: 'Guidelines & rollout', text: 'Practical brand guidelines and launch assets so the identity is used consistently.' }],

  scope: ['New brand identities', 'Rebrands & refreshes', 'Logo design', 'Brand guidelines', 'Packaging & print', 'Launch assets'],
  faqs: [
  { q: 'How many logo concepts do we see?', a: 'We present a focused set of distinct directions, then refine the chosen one together.' },
  { q: 'Do you provide brand guidelines?', a: 'Yes, every identity project includes guidelines covering logo use, colour, type and examples.' },
  { q: 'Can you refresh rather than replace?', a: 'Absolutely. A considered refresh often keeps recognition while fixing what holds the brand back.' }]

},
{
  slug: 'ecommerce-solutions',
  number: '04',
  title: 'E-commerce Solutions',
  shortTitle: 'E-commerce',
  tagline: 'Storefronts that make buying effortless.',
  description:
  'We design and develop online stores around the shopper — clear product pages, frictionless checkout and account flows that bring customers back.',
  image: images.store,
  deliverables: ['Product listing & detail pages', 'Cart & checkout', 'Customer account flows', 'Storefront development', 'E-commerce optimization'],
  capabilities: [
  { title: 'Shopping experience', text: 'Product discovery, filtering and detail pages that answer questions before they are asked.' },
  { title: 'Checkout & accounts', text: 'Simplified cart, checkout and account flows that reduce abandonment.' },
  { title: 'Storefront build', text: 'Robust storefront development with the integrations your operations depend on.' }],

  scope: ['New online stores', 'Storefront redesigns', 'Checkout optimisation', 'Product page systems', 'Account & order flows', 'Promotional landing pages'],
  faqs: [
  { q: 'Which platforms do you work with?', a: 'We recommend a platform based on your catalogue, team and budget during discovery.' },
  { q: 'Can you improve an existing store?', a: 'Yes. We audit the journey from landing to checkout and prioritise fixes with the biggest impact.' },
  { q: 'Do you design product photography layouts?', a: 'We design the templates and art direction guidance; photography can be sourced separately.' }]

},
{
  slug: 'digital-content-creative',
  number: '05',
  title: 'Digital Content & Creative Design',
  shortTitle: 'Content & Creative',
  tagline: 'Creative that earns the scroll-stop.',
  description:
  'Campaign creatives, social assets, ads and presentations designed to feel unmistakably on-brand and built for the channels where your audience spends time.',
  image: images.athlete,
  deliverables: ['Campaign creatives', 'Social media assets', 'Digital advertisements', 'Promotional content', 'Presentation design'],
  capabilities: [
  { title: 'Campaign concepts', text: 'Ideas with a clear message, adapted across formats without losing their edge.' },
  { title: 'Social & ads', text: 'Platform-native assets and ad sets designed for attention and clarity.' },
  { title: 'Presentations', text: 'Pitch decks and presentations that make complex stories easy to follow.' }],

  scope: ['Campaign key visuals', 'Social media templates', 'Paid ad creatives', 'Pitch & sales decks', 'Event & promo content', 'Content calendars'],
  faqs: [
  { q: 'Do you offer ongoing content support?', a: 'Yes, we can work on a recurring basis to keep your channels consistent.' },
  { q: 'Will we get editable templates?', a: 'Where useful we provide editable templates so your team can produce on-brand content quickly.' },
  { q: 'Do you write copy too?', a: 'We shape headlines and short-form copy alongside the design; long-form copy can be scoped separately.' }]

}];


export const generalFaqs: FAQ[] = [
{ q: 'How does a project with TCC start?', a: 'Every project starts with a conversation and a discovery phase so we understand your goals, audience and constraints before proposing a solution.' },
{ q: 'Can you combine several services in one project?', a: 'Yes — that is where we work best. Brand, design and development can be delivered as one connected engagement.' },
{ q: 'How do you price projects?', a: 'We scope each project individually and share a clear proposal with phases, deliverables and timeline before work begins.' },
{ q: 'How involved will my team be?', a: 'You will have regular check-ins at each stage, shared files and clear decision points so nothing surprises you.' }];