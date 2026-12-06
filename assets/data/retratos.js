/* Retratos da janela Photo Booth da home (assets/v2/photobooth.js).
   x/y/z = foco e aproximação no visor em pé (4:5) · lx/ly/lz = visor deitado (4:3, celular na horizontal) · tx/ty = miniatura.
   z = 1 é sem corte extra; manter aproximações discretas. */
window.RETRATOS = [
  { src:'/assets/img/retratos/parque.webp', thumb:'/assets/img/retratos/parque-p.webp', w:1000, h:1500,
    x:'50%', y:'38%', z:1.14, lx:'50%', ly:'22%', lz:1, tx:'50%', ty:'14%',
    alt:{ pt:'Henrique em pé numa alameda arborizada, de camisa verde-oliva', en:'Henrique standing on a tree-lined path, wearing an olive shirt', es:'Henrique de pie en un paseo arbolado, con camisa verde oliva' } },
  { src:'/assets/img/retratos/curitiba.webp', thumb:'/assets/img/retratos/curitiba-p.webp', w:768, h:1024,
    x:'57%', y:'72%', z:1.32, lx:'56%', ly:'58%', lz:1.12, tx:'56%', ty:'56%',
    alt:{ pt:'Henrique diante do Museu Oscar Niemeyer, em Curitiba', en:'Henrique in front of the Oscar Niemeyer Museum in Curitiba', es:'Henrique frente al Museo Oscar Niemeyer, en Curitiba' } },
  { src:'/assets/img/retratos/tcc.webp', thumb:'/assets/img/retratos/tcc-p.webp', w:768, h:1024,
    x:'50%', y:'55%', z:1, lx:'50%', ly:'42%', lz:1, tx:'56%', ty:'44%',
    alt:{ pt:'Henrique segurando a ata da defesa do TCC na Unesp, com a apresentação projetada ao fundo', en:'Henrique holding his thesis defense record at Unesp, with the presentation projected behind him', es:'Henrique con el acta de defensa de su trabajo de grado en la Unesp, con la presentación proyectada detrás' } },
  { src:'/assets/img/retratos/formatura.webp', thumb:'/assets/img/retratos/formatura-p.webp', w:1000, h:1500,
    x:'50%', y:'44%', z:1.08, lx:'50%', ly:'36%', lz:1, tx:'51%', ty:'30%',
    alt:{ pt:'Henrique de beca e capelo, segurando o canudo, diante de bandeiras', en:'Henrique in cap and gown holding his diploma, in front of flags', es:'Henrique con toga y birrete, sosteniendo el diploma, frente a banderas' } }
];
