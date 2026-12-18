
export function grafico(metrics:[string,number][]):string{
 const mx=Math.max(1,...metrics.map(m=>m[1]));const h=110+metrics.length*52;
 let s='<svg xmlns="http://www.w3.org/2000/svg" width="760" height="'+h+'" viewBox="0 0 760 '+h+'"><rect width="100%" height="100%" fill="#0b1120"/><text x="30" y="40" fill="#fff" font-size="22" font-family="sans-serif">ARA 1597 - Rights Calendar</text>\n';
 metrics.forEach(([label,v],i)=>{const w=Math.floor(420*v/mx),y=70+i*52;
  s+='<text x="30" y="'+(y+18)+'" fill="#e2e8f0" font-size="15">'+label+'</text><rect x="230" y="'+y+'" width="'+w+'" height="26" rx="13" fill="#4ade80"/><text x="'+(245+w)+'" y="'+(y+18)+'" fill="#fff" font-size="15">'+v+'</text>\n';});
 return s+"</svg>\n";}
