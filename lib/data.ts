import { Cog, Droplets, Factory, Flame, Globe2, Hammer, Leaf, Network, ShieldCheck, Wrench, Zap, Mountain } from 'lucide-react';

export const productCategories = [
  { slug: 'industrial-valves', title: 'Industrial Valves', image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80', description: 'Engineered valve packages for isolation, control, safety, and severe service applications.', features: ['Gate, globe, ball, butterfly and check valves', 'API, ANSI, DIN and project-specific standards', 'Materials selected for corrosion, pressure and media'] },
  { slug: 'pumps', title: 'Pumps', image: 'https://images.unsplash.com/photo-1581092335878-9d2c0f905e3f?auto=format&fit=crop&w=1200&q=80', description: 'Pump solutions evaluated around duty points, fluid properties, reliability, and lifecycle support.', features: ['Centrifugal, submersible, dosing and transfer pumps', 'Hydraulic selection and application review', 'Packages for water, process, energy and utility systems'] },
  { slug: 'rotating-equipment', title: 'Rotating Equipment', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80', description: 'Critical rotating assets and auxiliaries supported from specification through commissioning.', features: ['Motors, compressors, blowers and drives', 'Alignment with operating envelope and plant duty', 'Spares, vendor coordination and technical review'] },
  { slug: 'process-solutions', title: 'Process Solutions', image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80', description: 'Integrated process equipment and engineered systems for demanding industrial operations.', features: ['Filtration, instrumentation and packaged systems', 'Application-led solution design', 'Documentation and technical compliance support'] },
];

export const services = ['Engineering Consultation','Equipment Selection','Engineering Studies','Technical Evaluation','Business Development','International Sourcing','Vendor Registration','Tender Support','Project Support','Commissioning Support','Spare Parts','After Sales Service'].map((title) => ({ slug: title.toLowerCase().replaceAll(' ', '-'), title, description: `${title} delivered with disciplined engineering review, vendor coordination, and project-focused documentation.` }));

export const industries = [
  ['oil-gas','Oil & Gas',Flame],['water','Water',Droplets],['power','Power',Zap],['manufacturing','Manufacturing',Factory],['mining','Mining',Mountain],['chemical','Chemical',ShieldCheck],['renewables','Renewables',Leaf],['infrastructure','Infrastructure',Network],['petrochemical','Petrochemical',Cog],['food-beverage','Food & Beverage',Wrench]
].map(([slug,title,Icon])=>({slug: slug as string,title: title as string,Icon: Icon as typeof Cog, description: `Engineering-led equipment supply and technical support for ${String(title).toLowerCase()} projects.`}));

export const process = ['Consultation','Engineering Review','Equipment Selection','Technical Proposal','Supply & Delivery','Commissioning','After-Sales Support'];
export const why = ['Engineering Expertise','Reliable Solutions','Technical Support','Global Network','Competitive Value','Long-Term Partnership'];
