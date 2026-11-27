import { CrewMember } from '../types/content';
import { images } from './images';

export const crew: CrewMember[] = [
{
  id: 'gowtham',
  name: 'Gowtham',
  role: 'Business Executive',
  nickname: 'Master Mind',
  bio: 'Business executive for the crew. Sets the direction and keeps every project tied to the goal.',
  skills: ['Strategy', 'Business direction', 'Partnerships', 'Planning'],
  responsibilities: ['Sets the crew’s direction', 'Leads business conversations', 'Keeps the work tied to the goal'],
  image: images.crew1
},
{
  id: 'vishal',
  name: 'Vishal',
  role: 'Project Lead',
  nickname: 'Engal Chinnaiyaa',
  bio: 'Project lead. Holds the plan, the people, and the pace so the work ships together.',
  skills: ['Project planning', 'Coordination', 'Delivery', 'Client communication'],
  responsibilities: ['Leads the project plan', 'Keeps the crew in sync', 'Owns delivery'],
  image: images.crew2
},
{
  id: 'sudharsan',
  name: 'Sudharsan',
  role: 'UI/UX & Front-end Developer',
  nickname: 'Crafter',
  bio: 'Designs the interface and builds it, from the first flow to the front-end on screen.',
  skills: ['UI/UX', 'Interface design', 'Front-end development', 'Prototyping'],
  responsibilities: ['Shapes the user experience', 'Designs the interface', 'Builds the front-end'],
  image: images.crew3
},
{
  id: 'tamil',
  name: 'Tamil',
  role: 'Backend Developer',
  nickname: 'Logical Thinker',
  bio: 'Backend developer. Builds the logic and systems the product runs on.',
  skills: ['Backend development', 'APIs', 'System logic', 'Data'],
  responsibilities: ['Builds the backend', 'Designs the system logic', 'Keeps the product running'],
  image: images.crew4
},
{
  id: 'nivedha',
  name: 'Nivedha',
  role: 'Content & SEO',
  nickname: 'Story Weaver',
  bio: 'Shapes on-brand copy and helps sites earn visibility — clear messaging, structured pages and search that matches how people look.',
  skills: ['Content strategy', 'SEO', 'On-page optimization', 'Editorial'],
  responsibilities: ['Writes and structures site content', 'Optimizes pages for search', 'Keeps tone consistent across channels'],
  image: images.crew5
},
{
  id: 'pravallika',
  name: 'Pravallika',
  role: 'Content & SEO',
  nickname: 'Visibility Lead',
  bio: 'Partners on content planning and technical SEO so launches ship with copy, metadata and structure search engines can read.',
  skills: ['SEO audits', 'Keyword research', 'Content planning', 'Analytics'],
  responsibilities: ['Plans content calendars with the crew', 'Improves search performance', 'Tracks content and SEO metrics'],
  image: images.crew6
}];