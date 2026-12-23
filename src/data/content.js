const u=(id,w=1200)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
// Stock photography: replace with your own (put files in /public and use '/name.jpg').
export const img={
  hero:u('1600210492486-724fe5c67fb0',2000),living:u('1618221195710-dd6b41faaea6'),
  kitchen:u('1556911220-bff31c812dba'),bedroom:u('1616594039964-ae9021a400a0'),
  home:u('1600607687939-ce8a6c25118c'),villa:u('1600585154340-be6161a56a0c'),
  apartment:u('1522708323590-d24dbb6b0267'),wardrobe:u('1595428774223-ef52624120d2'),
  ceiling:u('1600566753086-00f18fb6b3ea'),tv:u('1618219908412-a29a1bb7b86e'),
  plan:u('1503387762-592deb58ef4e'),reno:u('1484154218962-a197022b5858'),
};
export const services=[
['Complete Home Interiors','home','One design language across every room, from first layout to final handover.'],
['Modular Kitchen Design','kitchen','Kitchens planned around Indian cooking: deep storage, easy-clean finishes and a sensible work triangle.'],
['Living Room Interiors','living','Seating, lighting and materials arranged for both family evenings and guests.'],
['Bedroom Interiors','bedroom','Calm, layered rooms with soft light and storage that stays out of sight.'],
['Wardrobe Design','wardrobe','Sliding or hinged wardrobes fitted to your wall and the way you dress.'],
['False Ceiling Design','ceiling','Clean ceiling lines that conceal wiring and shape the lighting.'],
['TV Unit Design','tv','Media walls with concealed cables, display space and closed storage.'],
['2D Floor Plans','plan','Measured layouts showing furniture, circulation and electrical points before work begins.'],
['3D Interior Visualization','apartment','See colours, materials and proportions before you commit to them.'],
['Interior Renovation','reno','Refresh or rework an existing home, planned to limit disruption.'],
].map(([title,key,text])=>({title,image:img[key],text}));
export const categories=['Modern apartments','Luxury villas','Modular kitchens','Living rooms','Bedrooms','Complete home interiors'];
// Placeholders, NOT completed work. Replace with real projects.
export const projects=['apartment','villa','kitchen','living','bedroom','home'].map((k,i)=>({
  id:k,category:categories[i],title:`${categories[i]} concept`,image:img[k],
  gallery:[img[k],img[['living','home','reno','tv','wardrobe','ceiling'][i]]],
}));
