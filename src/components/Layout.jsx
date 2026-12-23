import {useEffect,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {Menu,X,MessageCircle} from 'lucide-react';
import {config,wa} from '../data/config';
import logo from '../assets/logo.svg';
const nav=[['/','Home'],['/about','About'],['/services','Services'],['/projects','Projects'],['/contact','Contact']];
export default function Layout({children}){
  const [open,setOpen]=useState(false);const {pathname}=useLocation();
  useEffect(()=>{setOpen(false);window.scrollTo({top:0,behavior:'instant'})},[pathname]);
  const links=nav.map(([to,l])=><NavLink key={to} to={to} className={({isActive})=>`py-2 border-b ${isActive?'border-gold':'border-transparent'}`}>{l}</NavLink>);
  return <>
    <header className="fixed inset-x-0 top-0 z-50 bg-ivory/95 border-b border-beige">
      <div className="wrap flex h-20 items-center justify-between">
        <Link to="/" aria-label="Diamond Hues home"><img src={logo} alt="Diamond Hues" className="h-9"/></Link>
        <nav aria-label="Main" className="hidden gap-10 text-sm md:flex">{links}</nav>
        <button className="p-2 md:hidden" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Menu">{open?<X/>:<Menu/>}</button>
      </div>
      {open&&<nav aria-label="Mobile" className="wrap flex flex-col pb-6 md:hidden">{links}</nav>}
    </header>
    <main>{children}</main>
    <footer className="wrap grid gap-10 py-16 text-sm md:grid-cols-3">
      <div><p className="font-serif text-2xl">DIAMOND HUES</p><p>Transforming Spaces Into Experiences.</p></div>
      <nav aria-label="Footer" className="flex flex-col items-start">{links}</nav>
      <address className="not-italic">{config.address}<br/>{config.phone?<a href={`tel:${config.phone}`}>{config.phone}</a>:'[Add phone number]'}<br/>{config.email?<a href={`mailto:${config.email}`}>{config.email}</a>:'[Add email]'}</address>
      <p className="text-ink/60">© {new Date().getFullYear()} Diamond Hues</p>
    </footer>
    <a href={wa()} {...(config.whatsapp&&{target:'_blank',rel:'noreferrer'})} aria-label="WhatsApp enquiry" className="fixed bottom-5 right-5 z-40 rounded-full bg-ink p-4 text-white"><MessageCircle/></a>
  </>;
}
