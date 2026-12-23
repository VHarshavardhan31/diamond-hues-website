import {useState} from 'react';
import {Instagram} from 'lucide-react';
import {Button,CTA,Photo,ProjectCard,Reveal,useMeta} from '../components/ui';
import {img,projects,services} from '../data/content';
import {config} from '../data/config';
function Compare(){const [v,set]=useState(50);return <div>
  <div className="relative aspect-video overflow-hidden bg-beige">
    <img src={img.living} alt="After (placeholder)" className="absolute inset-0 h-full w-full object-cover"/>
    <img src={img.living} alt="Before (simulated placeholder)" className="absolute inset-0 h-full w-full object-cover grayscale brightness-75" style={{clipPath:`inset(0 ${100-v}% 0 0)`}}/>
    <div className="absolute inset-y-0 w-px bg-white" style={{left:`${v}%`}}/>
  </div>
  <input type="range" value={v} onChange={e=>set(+e.target.value)} aria-label="Compare before and after" className="mt-4 w-full accent-[#B49A70]"/>
  <p className="text-sm">Placeholder: the “before” is a filtered copy. Add your own project photos.</p></div>}
export default function Home(){
  useMeta('Home Interior Design in Hyderabad','Luxury home interior design and execution in Hyderabad.');
  return <>
    <section className="relative flex min-h-svh items-end bg-ink text-white">
      <img src={img.hero} alt="Luxury living room" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-black/45"/>
      <div className="wrap relative w-full pb-20 pt-32"><h1 className="max-w-4xl text-5xl md:text-8xl">Designing Spaces. Creating Stories.</h1>
        <p className="my-8 max-w-lg text-lg">Diamond Hues designs and executes warm, considered interiors for homes and apartments in Hyderabad.</p>
        <div className="flex flex-wrap gap-4"><Button to="/projects" light>Explore Our Designs</Button><Button to="/contact" light>Book a Consultation</Button></div></div>
    </section>
    <section className="sec"><h2 className="h2">Featured spaces</h2><div className="grid gap-8 md:grid-cols-3">{projects.slice(0,3).map(p=><Reveal key={p.id}><ProjectCard p={p}/></Reveal>)}</div></section>
    <section className="bg-white"><div className="sec"><h2 className="h2">What we do</h2><ul className="mb-10 grid gap-x-16 md:grid-cols-2">{services.map(s=><li key={s.title} className="border-b border-beige py-5 font-serif text-2xl">{s.title}</li>)}</ul><Button to="/services">View all services</Button></div></section>
    <section className="sec"><h2 className="h2">Why choose Diamond Hues</h2><div className="grid gap-10 md:grid-cols-3">{[['Design and execution','One team carries your idea from drawing to finished room.'],['Planned around you','Layouts and materials follow your routine and budget.'],['Seen before built','Plans and 3D views help you decide with confidence.']].map(([t,d])=><div key={t} className="border-t border-gold pt-6"><h3 className="mb-3 text-2xl">{t}</h3><p>{d}</p></div>)}</div></section>
    <section className="sec pt-0"><h2 className="h2">Before and after</h2><Compare/></section>
    <section className="bg-beige/40"><div className="sec"><h2 className="h2">Client words</h2><div className="grid gap-8 md:grid-cols-3">{[1,2,3].map(n=><blockquote key={n} className="border border-dashed border-ink/40 p-8">[Placeholder: genuine review from client {n}]</blockquote>)}</div></div></section>
    <section className="sec"><h2 className="h2">On Instagram</h2><div className="grid grid-cols-2 gap-2 md:grid-cols-4">{['kitchen','bedroom','tv','villa'].map(k=><a key={k} href={config.instagram||'#instagram'} id={k==='kitchen'?'instagram':undefined} className="group relative" aria-label="Instagram post placeholder"><Photo src={img[k]} alt="Interior inspiration" className="aspect-square"/><Instagram className="absolute bottom-3 right-3 text-white"/></a>)}</div></section>
    <CTA/>
  </>;
}
