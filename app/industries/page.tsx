import { StandardPage } from '@/components/page-sections';import { industries } from '@/lib/data';
export const metadata={title:'Industries'};export default function Page(){return <StandardPage eyebrow="Industries" title="Sector-focused engineering support." copy="EBS adapts equipment selection and technical support to the requirements of each industry." items={industries.map(i=>i.title)}/>}
