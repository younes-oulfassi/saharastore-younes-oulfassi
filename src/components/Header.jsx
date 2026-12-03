export default function Header({ count, onOpenCart, menuOpen, setMenuOpen }) {
  return <>
    <div className="announcement"><span>Livraison offerte dès 75 €</span><span className="announcement-dot">✦</span><span>Des composants pour vos idées</span></div>
    <header className="site-header">
      <a className="brand" href="#accueil"><span className="brand-mark">S<span>✳</span></span><span>SaharaStore</span></a>
      <nav className={`main-nav ${menuOpen?'mobile-open':''}`}>
        <a href="#catalogue" onClick={()=>setMenuOpen(false)}>Composants</a><a href="#avantages" onClick={()=>setMenuOpen(false)}>Nos engagements</a><a href="#newsletter" onClick={()=>setMenuOpen(false)}>Le journal SaharaStore</a>
      </nav>
      <div className="header-actions"><button className="icon-button search-toggle" aria-label="Rechercher" onClick={()=>document.querySelector('#catalogue').scrollIntoView({behavior:'smooth'})}>⌕</button><button className="icon-button cart-toggle" onClick={onOpenCart}>Panier <span className="cart-count">{count}</span></button><button className="menu-toggle" aria-label="Ouvrir le menu" onClick={()=>setMenuOpen(!menuOpen)}>☰</button></div>
    </header>
  </>;
}
