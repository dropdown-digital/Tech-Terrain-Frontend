import type {Metadata} from 'next';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';
import './editorial.css';
import {Header,Footer} from '@/components/layout';
import {SpringMotion} from '@/components/spring-motion';
export const metadata:Metadata={title:{default:'Tech Terrain IT | Connected Intelligence',template:'%s | Tech Terrain IT'},description:'An unofficial frontend concept exploring enterprise software, ERP and healthcare technology for Tech Terrain IT.',robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SpringMotion/><a className="skip" href="#main">Skip to content</a><Header/>{children}<Footer/></body></html>}
