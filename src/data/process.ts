import { ProcessStage } from '../types/content';
import { images } from './images';

export const processStages: ProcessStage[] = [
{
  number: '01',
  title: 'Discover',
  summary: 'Understand the people, the problem and the goal.',
  description: 'We start by listening. Workshops, stakeholder conversations and research reveal what success looks like and what stands in the way.',
  activities: ['Kick-off workshop', 'Stakeholder interviews', 'Audience & competitor research', 'Content and UX audit'],
  deliverables: ['Discovery summary', 'Project goals', 'Key insights'],
  collaboration: 'You share context, access and ambitions; we ask a lot of questions.',
  image: images.process
},
{
  number: '02',
  title: 'Define',
  summary: 'Turn insight into a clear, agreed direction.',
  description: 'We translate findings into requirements, structure and priorities so everyone agrees on what we are building and why.',
  activities: ['Requirements mapping', 'Information architecture', 'User flows', 'Scope & roadmap'],
  deliverables: ['Project brief', 'Sitemap or flow maps', 'Timeline'],
  collaboration: 'Together we confirm scope and decision-makers before design begins.',
  image: images.wireframes
},
{
  number: '03',
  title: 'Design',
  summary: 'Shape the idea into something you can see and test.',
  description: 'From wireframes to high-fidelity screens and identity systems, we explore, prototype and refine with your feedback at every step.',
  activities: ['Wireframes', 'Visual direction', 'High-fidelity design', 'Interactive prototypes'],
  deliverables: ['Design files', 'Prototype', 'Design system or brand kit'],
  collaboration: 'Structured review rounds keep feedback focused and progress visible.',
  image: images.swatches
},
{
  number: '04',
  title: 'Develop',
  summary: 'Build it properly, with the design intact.',
  description: 'Designers and developers work side by side so the build stays faithful to the design while performing reliably.',
  activities: ['Front-end development', 'CMS & integrations', 'Responsive testing', 'Accessibility checks'],
  deliverables: ['Staging build', 'QA report', 'Content setup'],
  collaboration: 'You test on staging and see work in progress, not just the finale.',
  image: images.code
},
{
  number: '05',
  title: 'Deliver',
  summary: 'Launch with confidence and keep improving.',
  description: 'We launch, hand over everything your team needs and stay close to refine what real users tell us.',
  activities: ['Launch planning', 'Handover & training', 'Post-launch review', 'Iteration plan'],
  deliverables: ['Live product', 'Documentation', 'Next-step recommendations'],
  collaboration: 'We remain available for support and the next phase of improvements.',
  image: images.dashboard
}];