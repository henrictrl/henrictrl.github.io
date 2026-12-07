/* Retratos da janela Photo Booth da home (assets/v2/photobooth.js).
   fx/fy = centro do rosto (fração da largura/altura da foto) · fw = largura do rosto (fração da largura).
   Opcionais: cy = altura do rosto na moldura (padrão 0.45) · mf = tamanho mínimo do rosto no visor (padrão 0.14) · by = até onde o recorte pode descer (fração da altura da foto).
   O script recorta cada moldura (visor em pé, visor deitado e miniaturas) com o rosto no centro,
   usando o maior recorte possível; só aproxima o necessário para centralizar. */
window.RETRATOS = [
  { src:'/assets/img/retratos/parque.webp', thumb:'/assets/img/retratos/parque-p.webp', w:1000, h:1500,
    fx:0.484, fy:0.254, fw:0.127, cy:0.42, by:0.45, // recorte acaba acima dos antebraços
    alt:{ pt:'Henrique em pé numa alameda arborizada, de camisa verde-oliva', en:'Henrique standing on a tree-lined path, wearing an olive shirt', es:'Henrique de pie en un paseo arbolado, con camisa verde oliva' } },
  { src:'/assets/img/retratos/curitiba.webp', thumb:'/assets/img/retratos/curitiba-p.webp', w:768, h:1024,
    fx:0.536, fy:0.539, fw:0.07, mf:0.085, // pouco zoom: arquivo de baixa resolução
    alt:{ pt:'Henrique diante do Museu Oscar Niemeyer, em Curitiba', en:'Henrique in front of the Oscar Niemeyer Museum in Curitiba', es:'Henrique frente al Museo Oscar Niemeyer, en Curitiba' } },
  { src:'/assets/img/retratos/tcc.webp', thumb:'/assets/img/retratos/tcc-p.webp', w:768, h:1024,
    fx:0.541, fy:0.469, fw:0.176,
    alt:{ pt:'Henrique segurando a ata da defesa do TCC na Unesp, com a apresentação projetada ao fundo', en:'Henrique holding his thesis defense record at Unesp, with the presentation projected behind him', es:'Henrique con el acta de defensa de su trabajo de grado en la Unesp, con la presentación proyectada detrás' } },
  { src:'/assets/img/retratos/formatura.webp', thumb:'/assets/img/retratos/formatura-p.webp', w:1000, h:1500,
    fx:0.447, fy:0.45, fw:0.17,
    alt:{ pt:'Henrique de beca e capelo, segurando o canudo, diante de bandeiras', en:'Henrique in cap and gown holding his diploma, in front of flags', es:'Henrique con toga y birrete, sosteniendo el diploma, frente a banderas' } }
];
