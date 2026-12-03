import { useState } from 'react';
import { PRODUCTS } from './products.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import CategoryStrip from './components/CategoryStrip.jsx';
import Catalog from './components/Catalog.jsx';
import FeatureBand from './components/FeatureBand.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Toast from './components/Toast.jsx';

const readStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};

export default function App(){
  const [cart,setCart]=useState(()=>readStore('volt-cart',{}));
  const [favorites,setFavorites]=useState(()=>readStore('volt-favorites',[]));
  const [cartOpen,setCartOpen]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [selectedCategory,setSelectedCategory]=useState('Tous');
  const [toast,setToast]=useState('');
  const count=Object.values(cart).reduce((sum,q)=>sum+q,0);

  const notify=message=>{setToast(message);window.clearTimeout(notify.timer);notify.timer=window.setTimeout(()=>setToast(''),2200);};
  const updateCart=next=>{setCart(next);localStorage.setItem('volt-cart',JSON.stringify(next));};
  const addToCart=id=>{updateCart({...cart,[id]:(cart[id]||0)+1});notify(`${PRODUCTS.find(p=>p.id===id).name} ajouté au panier`);};
  const toggleFavorite=id=>{const next=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];setFavorites(next);localStorage.setItem('volt-favorites',JSON.stringify(next));};
  const changeQuantity=(id,delta)=>{const next={...cart,[id]:Math.max(0,(cart[id]||0)+delta)};if(!next[id])delete next[id];updateCart(next);};
  const removeFromCart=id=>updateCart(Object.fromEntries(Object.entries(cart).filter(([key])=>key!==id)));

  return <>
    <Header count={count} onOpenCart={()=>setCartOpen(true)} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    <main id="accueil"><Hero/><CategoryStrip onSelect={category=>{setSelectedCategory(category);document.querySelector('#catalogue')?.scrollIntoView({behavior:'smooth'});}}/><Catalog favorites={favorites} onToggleFavorite={toggleFavorite} onAdd={addToCart} filter={selectedCategory} onFilterChange={setSelectedCategory}/><FeatureBand/><Newsletter/></main>
    <Footer/>
    <Toast message={toast}/>
    {cartOpen&&<CartDrawer cart={cart} count={count} onClose={()=>setCartOpen(false)} onChangeQuantity={changeQuantity} onRemove={removeFromCart} onNotify={notify}/>}
  </>;
}
