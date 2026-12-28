/* Bônus do produto principal. "arte": [imagem, quadrante 0 a 3] */
window.RECEITAS = [
  { id: 'hibisco', tipo: 'cha', nome: 'Chá de hibisco com canela', quando: 'Meio da manhã', min: 10, arte: ['receitas1', 0], ing: ['1 colher (sopa) de hibisco seco', '1 pedaço de canela em pau', '500 ml de água'], modo: ['Ferva a água com a canela por 3 minutos.', 'Desligue e junte o hibisco.', 'Tampe por 5 minutos e coe.'], obs: 'Evite se tem pressão baixa, toma remédio para pressão ou está grávida.' },
  { id: 'gengibre', tipo: 'cha', nome: 'Chá de gengibre e limão', quando: 'Depois do almoço', min: 10, arte: ['receitas1', 1], ing: ['4 fatias finas de gengibre', 'Meio limão', '400 ml de água'], modo: ['Ferva o gengibre na água por 5 minutos.', 'Desligue e espere amornar.', 'Coe e esprema o limão na hora de beber.'], obs: 'Evite com gastrite ativa ou se usa anticoagulante.' },
  { id: 'camomila', tipo: 'cha', nome: 'Chá de camomila com erva-doce', quando: 'À noite', min: 8, arte: ['receitas1', 2], ing: ['1 colher (sopa) de camomila', '1 colher (chá) de erva-doce', '300 ml de água'], modo: ['Aqueça a água até quase ferver.', 'Junte as ervas e tampe por 5 minutos.', 'Coe e beba morno.'], obs: 'Evite se tem alergia a margaridas ou usa anticoagulante.' },
  { id: 'hortela', tipo: 'cha', nome: 'Chá de hortelã fresca', quando: 'Depois das refeições', min: 7, arte: ['receitas1', 3], ing: ['10 folhas de hortelã', '300 ml de água'], modo: ['Amasse as folhas de leve com a mão.', 'Cubra com água quente e tampe por 5 minutos.', 'Coe e beba sem açúcar.'], obs: 'Pode piorar refluxo em algumas pessoas.' },
  { id: 'capim', tipo: 'cha', nome: 'Chá de capim-limão com maçã', quando: 'Fim da tarde', min: 12, arte: ['receitas2', 0], ing: ['5 folhas de capim-limão', 'Meia maçã em cubos', '500 ml de água'], modo: ['Ferva a maçã na água por 5 minutos.', 'Desligue, junte o capim-limão e tampe por 5 minutos.', 'Coe. Fica bom gelado também.'], obs: 'Pode dar sono. Prefira tomar em casa.' },
  { id: 'agua-pepino', tipo: 'suco', nome: 'Água de pepino e hortelã', quando: 'O dia todo', min: 5, arte: ['receitas2', 1], ing: ['Meio pepino em rodelas', '8 folhas de hortelã', '1 litro de água gelada'], modo: ['Junte tudo em uma jarra.', 'Deixe 1 hora na geladeira.', 'Beba ao longo do dia e troque as rodelas no dia seguinte.'], obs: 'Conta para a sua água do dia.' },
  { id: 'suco-verde', tipo: 'suco', nome: 'Suco verde de abacaxi', quando: 'Café da manhã', min: 5, arte: ['receitas2', 2], ing: ['1 fatia de abacaxi', '1 folha de couve sem talo', '5 folhas de hortelã', '200 ml de água'], modo: ['Bata tudo no liquidificador.', 'Beba sem coar, para manter as fibras.'], obs: 'Se usa anticoagulante, fale com seu médico antes de aumentar a couve.' },
  { id: 'suco-melancia', tipo: 'suco', nome: 'Suco de melancia com gengibre', quando: 'Tarde quente', min: 5, arte: ['receitas2', 3], ing: ['2 fatias de melancia', '1 lasca de gengibre', 'Suco de meio limão'], modo: ['Bata a melancia com o gengibre.', 'Finalize com o limão e beba na hora.'], obs: 'Se tem diabetes, prefira a fruta em pedaços.' },
  { id: 'agua-citrica', tipo: 'suco', nome: 'Água de laranja e alecrim', quando: 'O dia todo', min: 5, arte: ['receitas3', 0], ing: ['Meia laranja em rodelas', '1 ramo de alecrim', '1 litro de água gelada'], modo: ['Junte tudo em uma jarra.', 'Deixe 1 hora na geladeira.', 'Beba no mesmo dia.'], obs: 'Uma troca simples para o refrigerante.' },
  { id: 'vitamina', tipo: 'suco', nome: 'Vitamina de mamão e aveia', quando: 'Café da manhã', min: 5, arte: ['receitas3', 1], ing: ['1 fatia de mamão', '2 colheres (sopa) de aveia', '1 colher (chá) de linhaça', '200 ml de leite ou bebida vegetal'], modo: ['Bata tudo por 1 minuto.', 'Beba logo depois, com um copo de água mais tarde.'], obs: 'Rica em fibras. Se não está acostumada, comece com 1 colher de aveia.' },
  { id: 'omelete', tipo: 'refeicao', nome: 'Omelete de espinafre e tomate', quando: 'Café ou jantar', min: 12, arte: ['receitas3', 2], ing: ['2 ovos', '1 xícara de espinafre', '4 tomates-cereja', 'Azeite e orégano'], modo: ['Murche o espinafre no azeite.', 'Junte os ovos batidos e os tomates.', 'Tampe em fogo baixo até firmar.'], obs: 'Proteína no café ajuda a segurar a fome até o almoço.' },
  { id: 'sopa-abobora', tipo: 'refeicao', nome: 'Creme de abóbora com gengibre', quando: 'Jantar', min: 30, arte: ['receitas3', 3], ing: ['500 g de abóbora em cubos', '1 cebola pequena', '1 lasca de gengibre', '1 colher (sopa) de azeite'], modo: ['Refogue a cebola no azeite.', 'Junte a abóbora, o gengibre e água até cobrir.', 'Cozinhe 20 minutos e bata.'], obs: 'Congele em porções para os dias corridos.' },
  { id: 'salmao', tipo: 'refeicao', nome: 'Peixe com limão e brócolis', quando: 'Almoço ou jantar', min: 25, arte: ['receitas4', 0], ing: ['1 filé de tilápia ou sardinha', '1 xícara de brócolis', '1 limão', 'Azeite e alho'], modo: ['Tempere o peixe com limão e alho.', 'Asse com o brócolis por 18 minutos a 200 °C.', 'Finalize com azeite.'], obs: 'A sardinha é a opção mais barata e tem ômega 3.' },
  { id: 'salada-grao', tipo: 'refeicao', nome: 'Salada de grão-de-bico', quando: 'Almoço', min: 15, arte: ['receitas4', 1], ing: ['1 xícara de grão-de-bico cozido', 'Pepino e tomate picados', 'Salsinha', 'Limão e azeite'], modo: ['Escorra e lave bem o grão-de-bico.', 'Misture tudo e tempere na hora.'], obs: 'Se grãos dão gases, comece com meia porção.' },
  { id: 'iogurte', tipo: 'refeicao', nome: 'Iogurte com frutas e chia', quando: 'Lanche', min: 5, arte: ['receitas4', 2], ing: ['1 pote de iogurte natural', 'Meia xícara de frutas vermelhas ou manga', '1 colher (sopa) de chia'], modo: ['Misture a chia no iogurte.', 'Espere 5 minutos e cubra com a fruta.'], obs: 'Se lactose incomoda, use a versão sem lactose.' },
  { id: 'frango', tipo: 'refeicao', nome: 'Frango com legumes na panela', quando: 'Almoço', min: 30, arte: ['receitas4', 3], ing: ['1 filé de peito de frango em tiras', 'Abobrinha e cenoura em fatias', 'Alho, cúrcuma e azeite'], modo: ['Doure o frango com alho e cúrcuma.', 'Junte os legumes e meia xícara de água.', 'Tampe por 10 minutos.'], obs: 'Rende marmita para dois dias.' }
];
window.TIPOS = { cha: 'Chás', suco: 'Sucos e águas', refeicao: 'Refeições' };
window.SONO = {
  lista: [
    ['luz', 'Baixei as luzes da casa', '1 hora antes de deitar'],
    ['tela', 'Guardei o celular longe da cama', '30 minutos antes'],
    ['cafe', 'Fiquei sem café desde as 14h', 'Vale para chá preto e refrigerante de cola'],
    ['cha', 'Tomei algo morno, sem açúcar', 'Camomila com erva-doce está nas receitas'],
    ['quarto', 'Deixei o quarto fresco e escuro', 'Uma toalha úmida na janela ajuda no calor'],
    ['anotar', 'Anotei o que ficou para amanhã', 'No papel, para sair da cabeça'],
    ['respirar', 'Fiz a respiração 4 por 6', 'Dois minutos já bastam']
  ],
  noites: [
    ['Noite 1', 'Escolha sua hora de deitar', 'Defina um horário possível e repita por 7 noites. O corpo gosta de previsão.'],
    ['Noite 2', 'Luz baixa', 'Troque a luz do teto por um abajur depois do jantar.'],
    ['Noite 3', 'Jantar mais cedo', 'Tente comer pelo menos 2 horas antes de deitar.'],
    ['Noite 4', 'Banho morno', 'Tome 1 hora antes de dormir. O corpo esfria depois e o sono chega.'],
    ['Noite 5', 'Papel e caneta', 'Escreva 3 tarefas de amanhã e feche o caderno.'],
    ['Noite 6', 'Alongar na cadeira', 'Faça o Express "Desacelerar", de 5 minutos.'],
    ['Noite 7', 'Seu ritual', 'Junte os 3 passos que mais funcionaram. Esse é o seu ritual.']
  ]
};
