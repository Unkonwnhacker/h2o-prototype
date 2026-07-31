import type { Metadata } from 'next';
import { Inter, Montserrat, Poppins } from 'next/font/google';
import './globals.css';
import { Footer, Navbar } from '@/components/nav-footer';
const inter=Inter({subsets:['latin'],variable:'--font-inter'}); const montserrat=Montserrat({subsets:['latin'],weight:['700','800','900'],variable:'--font-montserrat'}); const poppins=Poppins({subsets:['latin'],weight:['600'],variable:'--font-poppins'});
export const metadata: Metadata={metadataBase:new URL('https://ebs.example.com'),title:{default:'Empower Business Solutions | Engineering Excellence',template:'%s | EBS'},description:'Engineering solutions, industrial equipment, and technical support for energy, water, petrochemical, and industrial sectors.',openGraph:{title:'Empower Business Solutions',description:'Trusted engineering partner for critical industrial projects.',type:'website'},twitter:{card:'summary_large_image'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${inter.variable} ${montserrat.variable} ${poppins.variable}`}><body className="font-body"><Navbar/>{children}<Footer/></body></html>}
