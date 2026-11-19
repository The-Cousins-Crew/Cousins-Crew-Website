import { Project } from '../types/content';
import { images } from './images';

const sampleCredits = [
{ role: 'Design', name: 'TCC Design Crew' },
{ role: 'Development', name: 'TCC Development Crew' },
{ role: 'Client', name: 'Sample client — not a real engagement' }];


export const projects: Project[] = [
{
  slug: 'nutriments',
  title: 'Nutriments',
  titleLines: ['Nutriments', 'Digital commerce experience'],
  category: 'ecommerce-solutions',
  categoryLabel: 'E-commerce',
  sector: 'Nutrition & Wellness',
  client: 'Nutriments',
  year: '2026',
  services: ['E-commerce Design', 'UX Strategy', 'UI/UX Design & Development'],
  summary: 'A connected e-commerce experience for discovering, comparing and buying nutrition and wellness products.',
  image: images.store,
  gallery: [images.store, images.cardMedia, images.leaves],
  galleryAlts: [
    'Temporary placeholder: still life of bottles and jars, not a Nutriments screenshot',
    'Temporary placeholder: abstract cream-toned photograph, not a Nutriments screenshot',
    'Temporary placeholder: portrait among leaves, not a Nutriments screenshot'
  ],
  overview: 'Nutriments is a dynamic e-commerce platform designed to simplify how customers discover, compare, and purchase nutrition and wellness products.\n\nThe platform brings product discovery, personalized offers, seamless shopping, and order management together in one connected digital ecosystem.',
  challenge: 'Creating a unified shopping experience across multiple user types while keeping product discovery, influencer promotions, checkout, and backend management intuitive and scalable.',
  objectives: [
    'Simplify product discovery and navigation.',
    'Create a seamless end-to-end shopping experience.',
    'Support personalized offers for different user types.',
    'Build a flexible platform with centralized admin management.'
  ],
  research: 'We explored the existing shopping experience, product discovery patterns, and customer expectations to identify opportunities for a more intuitive nutrition e-commerce platform.\n\nThe focus was on understanding how customers navigate product categories, evaluate products, discover offers, and complete purchases.',
  strategy: '',
  designDev: 'A scalable e-commerce experience was designed around reusable components, structured product layouts, and streamlined shopping workflows.\n\nThe platform supports different user experiences while maintaining a consistent visual language across the storefront and administration system.',
  narrative: [
    {
      label: 'Research & Discovery',
      text: 'We explored the existing shopping experience, product discovery patterns, and customer expectations to identify opportunities for a more intuitive nutrition e-commerce platform.\n\nThe focus was on understanding how customers navigate product categories, evaluate products, discover offers, and complete purchases.'
    },
    {
      label: 'Design & Development',
      text: 'A scalable e-commerce experience was designed around reusable components, structured product layouts, and streamlined shopping workflows.\n\nThe platform supports different user experiences while maintaining a consistent visual language across the storefront and administration system.'
    }
  ],
  features: [
    'Dynamic Homepage Management',
    'Product Discovery & Filtering',
    'Detailed Product Pages',
    'Smart Cart & Checkout',
    'Influencer Discount Codes',
    'Wishlist & Product Comparison',
    'Order Tracking & Returns',
    'Role-based Admin Management'
  ],
  outcomesNote: 'A unified digital commerce experience designed to reduce shopping friction, improve product discoverability, and simplify platform management.',
  outcomes: [
    'Consistent shopping experience across devices.',
    'Structured product discovery and navigation.',
    'Flexible promotional and discount management.',
    'Centralized content and order administration.'
  ],
  credits: [
    { role: 'Design', name: 'TCC Design Crew' },
    { role: 'Development', name: 'TCC Development Crew' },
    { role: 'Client', name: 'Nutriments' }
  ],
  sample: false,
  prevSlug: 'hallmark-healthcare',
  nextSlug: 'crocs',
  inquiry: "Let's create something that makes a difference. From complex digital platforms to intuitive shopping experiences, we're ready to bring your next big idea to life."
},
{
  slug: 'brown-fening-tea',
  title: 'Brown Fening Tea',
  titleLines: ['Brown Fening Tea', 'Digital brand experience'],
  category: 'branding-visual-identity',
  categoryLabel: 'Branding & Website',
  breadcrumbLabel: 'Branding & Web',
  sector: 'Food & Beverage',
  client: 'Brown Fening Tea',
  year: '2026',
  services: ['Brand Experience', 'UI/UX Design', 'Web Design & Development'],
  summary: 'A digital brand experience for a tea-first brand, bringing story, signature drinks, franchise enquiries and outlet discovery together.',
  image: '/projects/brown-fening/hero-laptop.jpg',
  gallery: [
    '/projects/brown-fening/story.jpg',
    '/projects/brown-fening/milk-tea.jpg',
    '/projects/brown-fening/cafe.jpg'
  ],
  galleryAlts: [
    'Brown Fening Tea chai being pulled at a tea stall',
    'A glass mug of Brown Fening Tea milk tea',
    'Guests at a Brown Fening Tea counter'
  ],
  overview: "Brown Fening Tea is a tea-first brand built around authentic flavours, everyday connections, and memorable tea experiences.\n\nThe digital experience brings together the brand's story, signature beverages, franchise opportunities, customer experiences, and growing outlet network through one engaging online platform.",
  challenge: "Creating a digital presence that communicates the brand's identity while serving multiple audiences — customers exploring the menu, visitors searching for nearby outlets, and entrepreneurs interested in franchise opportunities.",
  objectives: [
    'Establish a memorable digital brand experience.',
    'Showcase signature beverages and product offerings.',
    'Make outlet discovery simple and accessible.',
    'Create a clear franchise enquiry journey.'
  ],
  research: '',
  strategy: '',
  designDev: '',
  narrative: [
    {
      label: 'Research & Brand Discovery',
      text: "We explored the brand's identity, customer expectations, product offerings, and franchise business model to understand how the digital experience could communicate both its tea culture and business opportunities.\n\nThe research focused on creating a clear journey for different audiences while maintaining a consistent and welcoming brand experience."
    },
    {
      label: 'Design & Development',
      text: 'We developed a visually engaging website experience that brings together brand storytelling, product discovery, franchise information, and location-based store discovery.\n\nThe design combines expressive imagery, structured content sections, and interactive elements to make the brand experience intuitive, engaging, and accessible across devices.'
    }
  ],
  features: [
    'Brand Storytelling & Timeline',
    'Dynamic Tea Menu Showcase',
    'Franchise Enquiry Experience',
    'Interactive Store Locator',
    'Customer Testimonials',
    'YouTube Video Showcase',
    'Instagram Video Gallery',
    'Responsive Website Experience'
  ],
  outcomesNote: 'A unified digital brand experience that connects product discovery, customer engagement, franchise opportunities, and physical store discovery.',
  outcomes: [
    'Consistent brand storytelling across the website.',
    'Structured menu and product presentation.',
    'Accessible franchise enquiry journey.',
    'Simplified outlet discovery experience.'
  ],
  credits: [
    { role: 'Design', name: 'TCC Design Crew' },
    { role: 'Development', name: 'TCC Development Crew' },
    { role: 'Client', name: 'Brown Fening Tea' }
  ],
  sample: false,
  prevSlug: 'nutriments',
  nextSlug: 'hallmark-healthcare',
  prevCategory: 'E-commerce Experience',
  nextCategory: 'Workforce Management System',
  inquiry: "Have a brand that deserves a better digital experience? Let's create something memorable, meaningful, and built to connect with people."
},
{
  slug: 'openair-product-app',
  title: 'Openair Product App',
  category: 'ui-ux-product-design',
  categoryLabel: 'UI/UX & Product',
  client: 'Sample client',
  year: '2025',
  services: ['User research', 'Product design', 'Prototyping'],
  summary: 'A sample mobile product concept helping people plan outdoor time around their schedule and the weather.',
  image: images.sky,
  gallery: [images.dashboard, images.wireframes, images.leaves],
  overview: 'Openair is a sample app concept that blends calendar, weather and location data into simple outdoor suggestions.',
  challenge: 'Combining three data sources risked an overwhelming interface. The product had to feel light and immediate.',
  objectives: ['Surface one clear suggestion at a time', 'Make planning take under a minute', 'Design a scalable component library'],
  research: 'Concept interviews and quick prototype tests showed people wanted decisions, not dashboards.',
  strategy: 'A suggestion-first home screen with progressive detail, backed by a small set of reusable components.',
  designDev: 'Wireframes moved to high-fidelity prototypes tested in short loops, then documented as a design system for development.',
  features: ['Suggestion-first home', 'One-tap scheduling', 'Weather-aware reminders', 'Documented design system'],
  credits: sampleCredits
},
{
  slug: 'iris-optics-campaign',
  title: 'Iris Optics Campaign',
  category: 'digital-content-creative',
  categoryLabel: 'Content & Creative',
  client: 'Sample client',
  year: '2025',
  services: ['Campaign concept', 'Social assets', 'Digital ads'],
  summary: 'A sample launch campaign built around extreme close-up imagery and a single, memorable line.',
  image: images.eye,
  gallery: [images.cardMedia, images.cardColor, images.cardPortrait],
  overview: 'Iris Optics is a sample eyewear launch exploring how one striking visual idea can carry an entire campaign.',
  challenge: 'Launch budgets were tight, so every asset needed to work across social, display and print.',
  objectives: ['Create one ownable visual idea', 'Adapt it across ten formats', 'Keep the message legible at small sizes'],
  research: 'We reviewed competitor launches and found most relied on lifestyle shots — leaving room for something more intimate.',
  strategy: 'Macro imagery of the eye, warm tones and short copy that invites a closer look.',
  designDev: 'A master key visual cascaded into templated social posts, stories and display ads with consistent typography.',
  features: ['Campaign key visual', 'Social post & story set', 'Display ad suite', 'Launch presentation'],
  credits: sampleCredits
},
{
  slug: 'pulse-analytics-dashboard',
  title: 'Pulse Analytics Dashboard',
  category: 'ui-ux-product-design',
  categoryLabel: 'UI/UX & Product',
  client: 'Sample client',
  year: '2026',
  services: ['Information architecture', 'Dashboard design', 'Design system'],
  summary: 'A sample analytics dashboard concept that turns dense data into decisions teams can act on.',
  image: images.dashboard,
  gallery: [images.code, images.wireframes, images.process],
  overview: 'Pulse is a sample SaaS dashboard exploring how operations teams can monitor performance without drowning in charts.',
  challenge: 'Dozens of metrics competed for attention. The interface needed a hierarchy that matched how teams make decisions.',
  objectives: ['Prioritise metrics by decision', 'Support dark and light working modes', 'Create a reusable chart system'],
  research: 'Task analysis identified the five questions users ask most often each morning.',
  strategy: 'A question-led layout: each module answers one question, with drill-down only when needed.',
  designDev: 'We designed the dashboard and a component library of charts, tables and filters ready for development.',
  features: ['Question-led modules', 'Dark & light modes', 'Chart component library', 'Saved views'],
  credits: sampleCredits
},
{
  slug: 'forma-studio-identity',
  title: 'Forma Studio Identity',
  category: 'branding-visual-identity',
  categoryLabel: 'Branding',
  client: 'Sample client',
  year: '2025',
  services: ['Logo design', 'Visual identity', 'Brand guidelines'],
  summary: 'A sample geometric identity for an architecture studio, built as a modular system of shapes.',
  image: images.brand,
  gallery: [images.swatches, images.leaves, images.cardMedia],
  overview: 'Forma is a sample identity for an architecture practice that wanted its brand to feel constructed and precise.',
  challenge: 'The identity had to stay recognisable across stationery, signage and digital without a rigid single lockup.',
  objectives: ['Build a modular mark', 'Define a warm, confident palette', 'Document usage clearly'],
  research: 'Studying the studio’s drawings revealed recurring arcs and grids that became the identity’s DNA.',
  strategy: 'A kit of geometric parts that recombine into patterns, monograms and layouts.',
  designDev: 'Logo system, palette, typography and stationery were finalised in a concise guideline document.',
  features: ['Modular geometric mark', 'Stationery suite', 'Pattern library', 'Brand guidelines'],
  credits: sampleCredits
},
{
  slug: 'terra-botanics-shop',
  title: 'Terra Botanics Shop',
  category: 'ecommerce-solutions',
  categoryLabel: 'E-commerce & D2C',
  client: 'Sample client',
  year: '2026',
  services: ['Product pages', 'Checkout design', 'Storefront build'],
  summary: 'A sample skincare storefront that lets products breathe while keeping ingredients and routines easy to compare.',
  image: images.store,
  gallery: [images.leaves, images.brand, images.athlete],
  overview: 'Terra Botanics is a sample storefront concept for a small-batch skincare maker.',
  challenge: 'Shoppers needed ingredient detail and routine guidance without cluttering a minimal aesthetic.',
  objectives: ['Clarify routines and ingredients', 'Streamline subscriptions', 'Keep the brand calm and tactile'],
  research: 'Journey mapping showed most hesitation happened when comparing similar products.',
  strategy: 'Routine-based navigation, comparison drawers and a quiet, sculptural visual language.',
  designDev: 'Product templates, routine builder and checkout were designed and developed as a responsive storefront.',
  features: ['Routine builder', 'Ingredient comparison', 'Subscription checkout', 'Customer accounts'],
  credits: sampleCredits
},
{
  slug: 'northline-corporate-website',
  title: 'Northline Corporate Website',
  category: 'website-design-development',
  categoryLabel: 'Websites',
  client: 'Sample client',
  year: '2025',
  services: ['Website design', 'Development', 'CMS setup'],
  summary: 'A sample corporate website concept that makes a technical company feel approachable and clear.',
  image: images.code,
  gallery: [images.dashboard, images.process, images.wireframes],
  overview: 'Northline is a sample engineering consultancy website designed to explain complex services in plain language.',
  challenge: 'Technical depth had to coexist with fast, scannable pages for first-time visitors.',
  objectives: ['Explain services in plain language', 'Make enquiries easy from every page', 'Let the team update content'],
  research: 'Content audits revealed overlapping pages and jargon that slowed visitors down.',
  strategy: 'A simplified sitemap, service pages structured around client problems and persistent contact paths.',
  designDev: 'Responsive templates were built with a CMS so the internal team can publish case studies and news.',
  features: ['Problem-led service pages', 'CMS-powered insights', 'Persistent enquiry paths', 'Accessible components'],
  credits: sampleCredits
},
{
  slug: 'hallmark-healthcare',
  title: 'Hallmark Healthcare',
  category: 'ui-ux-product-design',
  categoryLabel: 'Workforce Management System',
  client: 'Hallmark Healthcare',
  year: '2026',
  services: ['Product design', 'UX strategy'],
  summary: 'A workforce management system for healthcare teams.',
  image: images.dashboard,
  gallery: [images.wireframes, images.code, images.process],
  overview: 'Hallmark Healthcare is a workforce management system. A full case study will be published as the engagement is documented.',
  challenge: 'Coordinating people, shifts and care settings without adding complexity for the teams using it every day.',
  objectives: ['Make staffing decisions easier to see', 'Keep the daily workflow short', 'Support the people running the system'],
  research: 'Discovery for this case study is being written up with the client.',
  strategy: 'The product is organised around the decisions workforce teams make each day.',
  designDev: 'Interface and system design are documented as the work is completed.',
  features: ['Staff overview', 'Scheduling', 'Role-based access'],
  credits: sampleCredits,
  listed: false
},
{
  slug: 'crocs',
  title: 'Crocs',
  category: 'ecommerce-solutions',
  categoryLabel: 'E-commerce Experience',
  client: 'Crocs',
  year: '2026',
  services: ['E-commerce design', 'Storefront experience'],
  summary: 'An e-commerce experience for browsing and buying Crocs.',
  image: images.brand,
  gallery: [images.store, images.cardColor, images.cardMedia],
  overview: 'Crocs is an e-commerce experience. A full case study will be published as the engagement is documented.',
  challenge: 'Making a large product range easy to browse without losing the character of the brand.',
  objectives: ['Clarify product discovery', 'Keep the path to purchase short', 'Hold the brand voice through the shop'],
  research: 'Discovery for this case study is being written up with the client.',
  strategy: 'The shop is organised so people can find a product and move through checkout without detours.',
  designDev: 'Storefront design is documented as the work is completed.',
  features: ['Product discovery', 'Product pages', 'Checkout'],
  credits: sampleCredits,
  listed: false
}];