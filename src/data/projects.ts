import { Project } from '../types/content';
import { images } from './images';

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
  prevSlug: 'brown-fening-tea',
  nextSlug: 'brown-fening-tea',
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
  nextSlug: 'nutriments',
  prevCategory: 'E-commerce',
  nextCategory: 'E-commerce',
  inquiry: "Have a brand that deserves a better digital experience? Let's create something memorable, meaningful, and built to connect with people."
}];