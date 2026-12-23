import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {motion} from 'framer-motion';
export function useMeta(title,desc){useEffect(()=>{document.title=`${title} | Diamond Hues`;document.querySelector('meta[name=description]').content=desc},[title,desc])}
export const Button=({to,light,children})=><Link to={to} className={`inline-block px-8 py-4 text-sm border transition-colors duration-500 ${light?'border-white text-white hover:bg-white hover:text-ink':'border-ink hover:bg-ink hover:text-white'}`}>{children}</Link>;
export const Reveal=({children})=><motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.8}}>{children}</motion.div>;
export const Photo=({src,alt,className=''})=><div className={`overflow-hidden bg-beige ${className}`}><img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"/></div>;
export const ProjectCard=({p})=><Link to={`/projects/${p.id}`} className="group block"><Photo src={p.image} alt={p.title} className="aspect-[4/5]"/><h3 className="mt-4 text-2xl">{p.title}</h3><p className="text-sm text-ink/60">Placeholder, not a completed project</p></Link>;
export const ServiceCard=({s,flip})=><article className="group grid items-center gap-8 md:grid-cols-2 md:gap-20"><Photo src={s.image} alt={s.title} className={`aspect-[4/3] ${flip?'md:order-2':''}`}/><div><h2 className="text-3xl md:text-4xl">{s.title}</h2><p className="my-6 max-w-md">{s.text}</p><Button to={`/contact?service=${encodeURIComponent(s.title)}`}>Enquire about this</Button></div></article>;
export const PageHead=({title,children})=><header className="wrap pt-40 pb-4"><h1 className="text-5xl md:text-8xl">{title}</h1><p className="mt-6 max-w-xl text-lg">{children}</p></header>;
export const CTA=()=><section className="bg-ink text-ivory"><div className="sec text-center"><h2 className="h2">Let’s plan your home</h2><p className="mx-auto mb-10 max-w-lg">Tell us about your space, your budget and how you live in it.</p><Button to="/contact" light>Book a consultation</Button></div></section>;
