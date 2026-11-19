import { Article } from '../types/content';
import { images } from './images';

export const articleCategories = ['All', 'UI/UX', 'Branding', 'Development', 'E-commerce'];

export const articles: Article[] = [
{
  slug: 'designing-for-clarity',
  title: 'Designing for clarity before designing for delight',
  category: 'UI/UX',
  excerpt: 'Why the most memorable products start by being understandable — and how we test clarity early.',
  date: '2026-09-18',
  readTime: '6 min read',
  image: images.wireframes,
  author: 'TCC Editorial',
  body: [
  { paragraphs: ['Delight gets the screenshots, but clarity earns the second visit. Before we add motion or personality to an interface, we make sure someone new can understand what it does and what to do next.'] },
  { heading: 'Start with the question, not the screen', paragraphs: ['Every screen should answer one primary question for the person using it. Writing that question down first keeps layouts honest and stops features from competing for attention.', 'When a screen needs to answer several questions, we sequence them rather than stacking them.'] },
  { heading: 'Test with low fidelity', paragraphs: ['Rough wireframes invite honest feedback. People comment on structure instead of colour, which is exactly what we need early on.'] },
  { heading: 'Then add delight', paragraphs: ['Once the structure holds, motion and visual flair reinforce meaning instead of decorating confusion. That is when delight genuinely lands.'] }]

},
{
  slug: 'brand-systems-that-scale',
  title: 'Brand systems that scale beyond the logo',
  category: 'Branding',
  excerpt: 'A logo is a starting point. Here is how we build identities that stay consistent across hundreds of touchpoints.',
  date: '2026-08-27',
  readTime: '5 min read',
  image: images.swatches,
  author: 'TCC Editorial',
  body: [
  { paragraphs: ['A brand rarely fails at the logo. It fails on the hundredth social post, the rushed slide deck or the packaging made by a different supplier.'] },
  { heading: 'Design the parts, not just the whole', paragraphs: ['We break identities into reusable parts — type scale, colour roles, graphic devices, image style — so new assets can be assembled confidently.'] },
  { heading: 'Guidelines people actually use', paragraphs: ['Short, visual guidelines with real examples outperform long rulebooks. We favour do-and-don’t pairs and ready-made templates.'] }]

},
{
  slug: 'design-to-development-handoff',
  title: 'Closing the gap between design and development',
  category: 'Development',
  excerpt: 'When designers and developers share one process, fewer details get lost. Our approach to working as one crew.',
  date: '2026-07-30',
  readTime: '7 min read',
  image: images.code,
  author: 'TCC Editorial',
  body: [
  { paragraphs: ['The traditional handoff — designers finish, developers start — is where good ideas quietly lose their edge. We prefer overlap.'] },
  { heading: 'Involve development from discovery', paragraphs: ['Developers in early workshops spot constraints and opportunities before they become expensive surprises.'] },
  { heading: 'Shared components', paragraphs: ['Design components map to code components. Naming, states and spacing are agreed once and reused everywhere.'] },
  { heading: 'Review in the browser', paragraphs: ['Design reviews happen on staging, not only in static files, so motion, responsiveness and content are judged in context.'] }]

},
{
  slug: 'reducing-checkout-friction',
  title: 'Five places checkout friction hides',
  category: 'E-commerce',
  excerpt: 'Small details in cart and checkout flows quietly cost sales. These are the first places we look.',
  date: '2026-06-12',
  readTime: '4 min read',
  image: images.store,
  author: 'TCC Editorial',
  body: [
  { paragraphs: ['Checkout problems are rarely dramatic. They are small moments of doubt that add up.'] },
  { heading: 'Surprise costs', paragraphs: ['Show shipping and taxes as early as possible. Unexpected totals are a common reason shoppers leave.'] },
  { heading: 'Forced accounts', paragraphs: ['Offer guest checkout and invite account creation after purchase, when trust is higher.'] },
  { heading: 'Unclear errors', paragraphs: ['Validate fields inline with specific, friendly messages. Never clear a form because one field was wrong.'] }]

}];