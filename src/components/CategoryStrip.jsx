const categories=[['Microcontrôleurs','⌘'],['Capteurs','◉'],['Composants','⠿'],['Outils','⌁'],['Kits','▦']];
export default function CategoryStrip({ onSelect }) {
  return <section className="category-strip" aria-label="Catégories">{categories.map(([name,icon])=><a href="#catalogue" key={name} onClick={()=>onSelect(name)}><span>{icon}</span><b>{name==='Outils'?'Outils & soudure':name==='Kits'?'Kits créatifs':name}</b><i>↗</i></a>)}</section>;
}
