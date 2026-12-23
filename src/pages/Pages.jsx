import {useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {Button,CTA,PageHead,Photo,ProjectCard,ServiceCard,useMeta} from '../components/ui';
import {categories,img,projects,services} from '../data/content';
export function About(){useMeta('About Us','The vision and design philosophy of Diamond Hues, Hyderabad.');
  return <><PageHead title="About Diamond Hues">We are a home interior design and execution business in Hyderabad, shaping spaces that feel personal, calm and built for daily life.</PageHead>
  <div className="sec"><Photo src={img.home} alt="Contemporary home interior" className="mb-20 aspect-[21/9]"/>
  <div className="grid gap-12 md:grid-cols-2">{[['Our vision','To make thoughtful design a natural part of every home we work on.'],['Our mission','To listen closely, design honestly and execute with care.'],['Design philosophy','Proportion, light and tactile materials first. Decoration follows function.'],['Our commitment','Quality in the details, creativity in the response and clear communication so you are satisfied with the result.']].map(([t,d])=><section key={t} className="border-t border-gold pt-6"><h2 className="mb-4 text-3xl">{t}</h2><p>{d}</p></section>)}</div></div><CTA/></>}
export function Services(){useMeta('Interior Design Services','Modular kitchens, wardrobes, 3D visualisation and complete home interiors in Hyderabad.');
  return <><PageHead title="Services">From a single TV wall to your whole home.</PageHead><div className="sec space-y-24">{services.map((s,i)=><ServiceCard key={s.title} s={s} flip={i%2}/>)}</div><CTA/></>}
export function Projects(){useMeta('Our Projects','Interior design portfolio: apartments, villas, kitchens, living rooms and bedrooms.');
  const [cat,set]=useState('All');
  return <><PageHead title="Our projects">Sample concepts shown until real project photography is added.</PageHead><div className="sec"><div className="mb-12 flex flex-wrap gap-3">{['All',...categories].map(c=><button key={c} aria-pressed={cat===c} onClick={()=>set(c)} className={`border px-4 py-2 text-sm ${cat===c?'bg-ink text-white':'border-beige'}`}>{c}</button>)}</div>
  <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">{projects.filter(p=>cat==='All'||p.category===cat).map(p=><ProjectCard key={p.id} p={p}/>)}</div></div><CTA/></>}
export function Detail(){const p=projects.find(x=>x.id===useParams().id);useMeta(p?p.title:'Project not found',p?`${p.category} design by Diamond Hues.`:'Project not found.');
  if(!p)return <><PageHead title="Project not found"/><div className="sec"><Button to="/projects">See all projects</Button></div></>;
  return <><PageHead title={p.title}>{p.category}. Placeholder page, not a completed project.</PageHead><div className="sec"><dl className="mb-12 grid gap-6 sm:grid-cols-3">{['Location','Scope of work','Materials'].map(t=><div key={t}><dt className="font-serif text-xl">{t}</dt><dd>[Add {t.toLowerCase()}]</dd></div>)}</dl>
  <div className="space-y-6">{p.gallery.map((g,i)=><Photo key={i} src={g} alt={`${p.title}, view ${i+1}`} className="aspect-video"/>)}</div><p className="mt-10"><Link to="/projects" className="underline">Back to all projects</Link></p></div><CTA/></>}
