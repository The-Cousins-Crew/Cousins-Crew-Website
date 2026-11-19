import { Testimonial } from '../types/content';
import { images } from './images';

export const heroHighlights = [
{ title: 'Five specialisms, one crew', text: 'UI/UX, websites, branding, e-commerce and content — planned together.', to: '/services' },
{ title: 'Designed and built in\u2011house', text: 'The people who design your project also help build it.', to: '/process' },
{ title: 'A clear five-stage process', text: 'Discover, define, design, develop and deliver — no guesswork.', to: '/process' }];


export const heroCards = [
{ id: 'portrait', image: images.cardPortrait, alt: 'Moody studio portrait of a designer', label: 'Product', caption: 'Interfaces for teams that ship.', size: 'portrait', speed: 70 },
{ id: 'color', image: images.cardColor, alt: 'Motion-blurred field of colourful flowers', label: 'Brand', caption: 'Identity & campaigns', size: 'square', speed: 150 },
{ id: 'media', image: images.cardMedia, alt: 'Soft abstract yellow fluid shapes', label: 'Content', caption: 'Creative Team', size: 'square', speed: 110 }];


export const trustItems = [
{ label: 'UI/UX Design', to: '/services/ui-ux-product-design' },
{ label: 'Product Strategy', to: '/services/ui-ux-product-design' },
{ label: 'Web Development', to: '/services/website-design-development' },
{ label: 'Landing Pages', to: '/services/website-design-development' },
{ label: 'Brand Identity', to: '/services/branding-visual-identity' },
{ label: 'Brand Guidelines', to: '/services/branding-visual-identity' },
{ label: 'E-commerce', to: '/services/ecommerce-solutions' },
{ label: 'Checkout Design', to: '/services/ecommerce-solutions' },
{ label: 'Campaign Creative', to: '/services/digital-content-creative' },
{ label: 'Social Content', to: '/services/digital-content-creative' }];


export const studioStats = [
{ value: 5, label: 'Core specialisms', text: 'Product, web, brand, commerce and content.' },
{ value: 5, label: 'Stage process', text: 'From discovery to delivery, every time.' },
{ value: 3, label: 'Disciplines, one table', text: 'Design, development and creative thinking.' },
{ value: 1, label: 'Shared spark', text: 'One crew accountable for the whole result.' }];


export const philosophyPoints = [
{ title: 'Collaboration first', text: 'Different minds bring different angles. We work as one crew, so strategy, design and code inform each other from day one.' },
{ title: 'Design meets development', text: 'Designers and developers sit at the same table. What gets designed is what gets built — with nothing lost in translation.' },
{ title: 'Understand before we create', text: 'We take time to understand requirements, users and constraints before proposing a solution. Better questions lead to better work.' }];


/** Placeholder testimonials — clearly marked samples, awaiting verified client feedback. */
export const testimonials: Testimonial[] = [
{ id: 't1', quote: 'This space is reserved for genuine client feedback. Verified quotes will be published here with permission.', name: 'Client name pending', company: 'Sample company', project: 'Sample project' },
{ id: 't2', quote: 'We only publish testimonials that clients have approved. Until then, this sample shows how feedback will appear.', name: 'Client name pending', company: 'Sample company', project: 'Sample project' },
{ id: 't3', quote: 'Real words from real collaborators will replace these placeholders as projects are completed and approved.', name: 'Client name pending', company: 'Sample company', project: 'Sample project' }];