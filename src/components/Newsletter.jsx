import { useState } from 'react';
const readStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export default function Newsletter(){
  const [email,setEmail]=useState('');
  const [message,setMessage]=useState('');
  const subscribe=e=>{e.preventDefault();const list=readStore('volt-newsletter',[]);if(!list.includes(email))localStorage.setItem('volt-newsletter',JSON.stringify([...list,email]));setMessage('Merci ! Votre inscription est enregistrée.');setEmail('');};
  return <section className="newsletter" id="newsletter"><div><span className="eyebrow">UN COURANT D’INSPIRATION</span><h2>Le prochain projet<br/>commence ici.</h2><p>Des idées, des nouveautés et quelques astuces directement dans votre boîte mail.</p></div><form onSubmit={subscribe}><label htmlFor="newsletter-email">Votre adresse e-mail</label><div className="email-entry"><input id="newsletter-email" type="email" placeholder="vous@exemple.fr" required value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="S'inscrire à la newsletter">↗</button></div><small>Une lettre de temps en temps. Désinscription en un clic.</small><span className="newsletter-message" aria-live="polite">{message}</span></form><span className="newsletter-spark">✳</span></section>;
}
