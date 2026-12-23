import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Mail,MessageCircle,Phone} from 'lucide-react';
import {PageHead,useMeta} from '../components/ui';
import {config,wa} from '../data/config';
const fields=[['name','Name','text','name'],['phone','Phone number','tel','tel'],['email','Email','email','email'],['location','Location','text','address-level2']];
const selects=[['property','Property type',['Apartment','Villa','Independent house','Other']],['budget','Budget',['Under ₹5 lakh','₹5–10 lakh','₹10–20 lakh','Above ₹20 lakh','Not sure yet']]];
export default function Contact(){
  useMeta('Contact Us','Book an interior design consultation with Diamond Hues in Hyderabad.');
  const [q]=useSearchParams();const s=q.get('service');
  const [d,setD]=useState({requirements:s?`I am interested in ${s}. `:''});const [err,setErr]=useState({});const [status,setStatus]=useState('');
  const change=e=>setD({...d,[e.target.name]:e.target.value});
  async function submit(e){e.preventDefault();
    const x={};[...fields,...selects,['requirements','Project requirements']].forEach(([k,l])=>{if(!d[k]?.trim())x[k]=`Enter ${l.toLowerCase()}`});
    if(d.phone&&!/^(\+91)?[6-9]\d{9}$/.test(d.phone.replace(/[\s-]/g,'')))x.phone='Enter a 10-digit Indian mobile number';
    if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email))x.email='Enter a valid email';
    setErr(x);setStatus('');if(Object.keys(x).length)return;
    const msg=Object.entries(d).map(([k,v])=>`${k}: ${v}`).join('\n');
    if(config.formEndpoint){try{const r=await fetch(config.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});if(!r.ok)throw 0;setStatus('Enquiry sent.')}catch{setStatus('Could not send. Please try again or call us.')}}
    else if(config.whatsapp){window.location.href=wa(msg);setStatus('Press send in WhatsApp to complete your enquiry.')}
    else if(config.email){window.location.href=`mailto:${config.email}?subject=Interior enquiry&body=${encodeURIComponent(msg)}`;setStatus('Press send in your email app to complete your enquiry.')}
    else setStatus('Not sent: the business has not connected this form yet.');
  }
  const wrap=(k,l,el)=><label key={k} className="block text-sm">{l}{el}{err[k]&&<span role="alert" className="text-red-700">{err[k]}</span>}</label>;
  const props=k=>({name:k,value:d[k]||'',onChange:change,'aria-invalid':!!err[k],className:'field'});
  const row='flex items-center gap-3 border-b border-beige py-4';
  return <><PageHead title="Book a consultation">Share a few details about your home.</PageHead>
  <div className="sec grid gap-16 md:grid-cols-5">
    <form noValidate onSubmit={submit} className="grid gap-6 sm:grid-cols-2 md:col-span-3">
      {fields.map(([k,l,type,ac])=>wrap(k,l,<input type={type} autoComplete={ac} {...props(k)}/>))}
      {selects.map(([k,l,o])=>wrap(k,l,<select {...props(k)}><option value="">Select</option>{o.map(v=><option key={v}>{v}</option>)}</select>))}
      <div className="sm:col-span-2">{wrap('requirements','Project requirements',<textarea rows="4" {...props('requirements')}/>)}</div>
      <button className="bg-ink px-8 py-4 text-white">Send enquiry</button><p role="status" className="sm:col-span-2">{status}</p>
    </form>
    <aside className="md:col-span-2">
      <a className={row} href={wa()}><MessageCircle/>{config.whatsapp?'WhatsApp us':'[Add WhatsApp number]'}</a>
      <a className={row} href={config.phone?`tel:${config.phone}`:undefined}><Phone/>{config.phone||'[Add phone number]'}</a>
      <a className={row} href={config.email?`mailto:${config.email}`:undefined}><Mail/>{config.email||'[Add email]'}</a>
      <iframe title="Map" loading="lazy" className="mt-8 h-80 w-full border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(config.address)}&output=embed`}/>
    </aside>
  </div></>;
}
