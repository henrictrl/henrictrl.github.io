/* Retratos da janela Photo Booth da home (assets/v2/photobooth.js).
   fx/fy = centro do rosto (fração da largura/altura da foto) · fw = largura do rosto (fração da largura).
   Opcionais: cy = altura do rosto na moldura (padrão 0.45) · mf = tamanho mínimo do rosto no visor (padrão 0.14) · by = até onde o recorte pode descer (fração da altura da foto).
   O script recorta cada moldura (visor em pé, visor deitado e miniaturas) com o rosto no centro,
   usando o maior recorte possível; só aproxima o necessário para centralizar. */
window.RETRATOS = [
  { src:'/assets/img/retratos/parque-2026.webp', thumb:'/assets/img/retratos/parque-2026-p.webp', w:2364, h:1330,
    fx:0.51, fy:0.286, fw:0.123, cy:0.34, by:0.9, // menos zoom; recorte acaba acima dos antebraços
    alt:{ pt:'Henrique sorrindo num parque arborizado, de camisa verde-oliva', en:'Henrique smiling in a leafy park, wearing an olive shirt', es:'Henrique sonriendo en un parque arbolado, con camisa verde oliva' } },
  { src:'/assets/img/retratos/curitiba-2026.webp', thumb:'/assets/img/retratos/curitiba-2026-p.webp', w:768, h:1024,
    fx:0.536, fy:0.539, fw:0.07, mf:0.085, // pouco zoom: arquivo de baixa resolução
    alt:{ pt:'Henrique diante do Museu Oscar Niemeyer, em Curitiba', en:'Henrique in front of the Oscar Niemeyer Museum in Curitiba', es:'Henrique frente al Museo Oscar Niemeyer, en Curitiba' } },
  { src:'/assets/img/retratos/formatura.webp', thumb:'/assets/img/retratos/formatura-p.webp', w:1000, h:1500,
    fx:0.447, fy:0.45, fw:0.17,
    alt:{ pt:'Henrique de beca e capelo, segurando o canudo, diante de bandeiras', en:'Henrique in cap and gown holding his diploma, in front of flags', es:'Henrique con toga y birrete, sosteniendo el diploma, frente a banderas' } }
];
