/* Biblioteca de movimentos. "ini" é a imagem da posição inicial; a imagem do movimento tem o mesmo nome do id. */
window.MOVS = {
  respira: {
    nome: 'Respiração nas costelas', foco: 'Abdômen profundo', ini: 'sentada',
    passos: ['Sente com os pés no chão e a coluna longe do encosto.', 'Apoie as mãos nas laterais das costelas.', 'Puxe o ar pelo nariz e sinta as costelas abrirem nas mãos.', 'Solte pela boca, como quem embaça um vidro, e leve o umbigo para dentro.'],
    respira: 'Inspire em 4 tempos e solte em 6.', postura: 'Ombros longe das orelhas e queixo solto.', ritmo: '6 respirações por minuto',
    joelho: '', lombar: 'Se cansar, encoste as costas no encosto com uma almofada na lombar.', ombro: 'Se incomodar, deixe as mãos no colo.', troca: 'relaxa'
  },
  marcha: {
    nome: 'Marcha sentada', foco: 'Abdômen e quadril', ini: 'sentada',
    passos: ['Segure de leve nas laterais do assento.', 'Solte o ar e suba um joelho, só alguns centímetros.', 'Desça devagar, sem bater o pé.', 'Troque de lado e mantenha o tronco parado.'],
    respira: 'Solte o ar quando o joelho sobe.', postura: 'Cresça pelo topo da cabeça. O tronco não balança.', ritmo: '8 a 10 subidas de cada lado',
    joelho: 'Suba só até onde for confortável. Tirar o calcanhar do chão já conta.', lombar: 'Encoste as costas e suba um pé por vez, bem baixo.', ombro: 'Não aperte o assento. Mãos apoiadas nas coxas.', troca: 'calcanhar'
  },
  extensao: {
    nome: 'Estica a perna', foco: 'Coxas', ini: 'sentada',
    passos: ['Sente bem no fundo do assento.', 'Solte o ar e estique uma perna à frente, com a ponta do pé para cima.', 'Segure 2 segundos com a coxa firme.', 'Volte devagar e troque de perna.'],
    respira: 'Solte ao esticar, puxe o ar ao voltar.', postura: 'As duas nádegas pesam igual no assento.', ritmo: '6 a 8 vezes de cada lado',
    joelho: 'Estique só até a metade e sem travar o joelho. Se doer, troque o movimento.', lombar: 'Mantenha as costas no encosto e a perna mais baixa.', ombro: '', troca: 'almofada'
  },
  torcao: {
    nome: 'Torção da cintura', foco: 'Cintura', ini: 'sentada',
    passos: ['Cruze os braços na frente do peito.', 'Puxe o ar e cresça a coluna.', 'Solte o ar e gire o tronco para um lado, sem mexer o quadril.', 'Volte ao centro e gire para o outro lado.'],
    respira: 'Cresça ao inspirar, gire ao soltar.', postura: 'Joelhos apontados para a frente o tempo todo.', ritmo: '5 a 6 giros de cada lado',
    joelho: '', lombar: 'Gire só um palmo, bem devagar. Nada de impulso.', ombro: 'Em vez de cruzar os braços, apoie as mãos nas coxas.', troca: 'respira'
  },
  lateral: {
    nome: 'Inclinação lateral', foco: 'Laterais do tronco', ini: 'sentada',
    passos: ['Segure o assento com uma mão.', 'Suba o outro braço ao lado da cabeça.', 'Solte o ar e incline o tronco para o lado da mão apoiada.', 'Volte pelo centro e troque o braço.'],
    respira: 'Inspire no centro, solte ao inclinar.', postura: 'As duas nádegas ficam no assento.', ritmo: '4 a 5 vezes de cada lado',
    joelho: '', lombar: 'Incline pouco e use a mão no assento como apoio.', ombro: 'Deixe a mão no ombro ou na cintura, sem subir o braço.', troca: 'torcao'
  },
  gato: {
    nome: 'Gato na cadeira', foco: 'Coluna', ini: 'vaca',
    passos: ['Apoie as mãos nos joelhos.', 'Puxe o ar, abra o peito e olhe para a frente.', 'Solte o ar, arredonde as costas e leve o umbigo para dentro.', 'Alterne as duas posições sem pressa.'],
    respira: 'Peito abre ao inspirar, costas arredondam ao soltar.', postura: 'O movimento começa no quadril, não no pescoço.', ritmo: '6 a 8 idas e voltas',
    joelho: '', lombar: 'Faça pequeno. O limite é onde ainda é gostoso.', ombro: 'Deixe os cotovelos dobrados e o pescoço solto.', troca: 'respira'
  },
  enrolar: {
    nome: 'Enrola a coluna', foco: 'Costas e abdômen', ini: 'sentada',
    passos: ['Afaste os pés na largura do quadril.', 'Solte o ar, leve o queixo ao peito e desça vértebra por vértebra.', 'Deixe as mãos escorregarem pelas pernas.', 'Puxe o ar embaixo e volte empilhando a coluna.'],
    respira: 'Solte ao descer, solte de novo ao subir.', postura: 'A cabeça é a última a chegar em cima.', ritmo: '4 a 5 vezes, bem lento',
    joelho: '', lombar: 'Desça só até as mãos chegarem aos joelhos e suba apoiando nas coxas.', ombro: 'Deixe os braços soltos, sem puxar.', troca: 'gato'
  },
  recuo: {
    nome: 'Recuo com abdômen firme', foco: 'Abdômen', ini: 'sentada',
    passos: ['Sente na metade da frente do assento.', 'Estique os braços à frente, na altura do peito.', 'Solte o ar e incline o tronco reto para trás, só alguns graus.', 'Segure 2 segundos e volte.'],
    respira: 'Solte ao recuar, inspire ao voltar.', postura: 'Costas longas e umbigo para dentro.', ritmo: '6 a 8 vezes',
    joelho: '', lombar: 'Recue até encostar no encosto e volte com ajuda das mãos.', ombro: 'Cruze as mãos no peito em vez de esticar os braços.', troca: 'respira'
  },
  abraco: {
    nome: 'Joelho ao peito', foco: 'Quadril e lombar', ini: 'sentada',
    passos: ['Encoste as costas no encosto.', 'Suba um joelho e segure por trás da coxa.', 'Solte o ar e aproxime o joelho do peito.', 'Desça com controle e troque o lado.'],
    respira: 'Solte ao aproximar o joelho.', postura: 'O tronco não desce até o joelho. É o joelho que sobe.', ritmo: '4 a 5 vezes de cada lado',
    joelho: 'Segure sempre por trás da coxa, nunca em cima do joelho.', lombar: 'Fique com as costas inteiras apoiadas.', ombro: 'Use as duas mãos e deixe os cotovelos perto do corpo.', troca: 'marcha'
  },
  almofada: {
    nome: 'Aperto da almofada', foco: 'Parte interna das coxas', ini: 'sentada',
    passos: ['Coloque uma almofada ou toalha dobrada entre os joelhos.', 'Solte o ar e aperte a almofada.', 'Segure 4 segundos com o abdômen firme.', 'Solte devagar, sem deixar cair.'],
    respira: 'Solte o ar durante o aperto.', postura: 'Pés paralelos, do mesmo tamanho do quadril.', ritmo: '7 a 8 apertos',
    joelho: 'Use metade da força e uma almofada mais macia.', lombar: 'Mantenha as costas apoiadas.', ombro: '', troca: 'abre'
  },
  abre: {
    nome: 'Abre e fecha os joelhos', foco: 'Quadril', ini: 'sentada',
    passos: ['Junte os pés e os joelhos.', 'Solte o ar e abra os joelhos, levando os pés junto.', 'Pause 1 segundo com os glúteos firmes.', 'Feche com controle.'],
    respira: 'Solte ao abrir, inspire ao fechar.', postura: 'Joelhos na mesma direção dos dedos dos pés.', ritmo: '10 a 12 vezes',
    joelho: 'Abra um lado por vez e em amplitude pequena.', lombar: 'Fique com o tronco parado e apoiado.', ombro: '', troca: 'almofada'
  },
  calcanhar: {
    nome: 'Sobe os calcanhares', foco: 'Panturrilhas', ini: 'sentada',
    passos: ['Deixe os joelhos acima dos tornozelos.', 'Empurre a ponta dos pés no chão e suba os calcanhares.', 'Segure 1 segundo em cima.', 'Desça sem deixar cair.'],
    respira: 'Solte ao subir.', postura: 'Peso no dedão, sem abrir os tornozelos.', ritmo: '15 a 20 vezes',
    joelho: 'Afaste um pouco os pés, para o joelho ficar menos dobrado.', lombar: '', ombro: '', troca: 'marcha'
  },
  levanta: {
    nome: 'Senta e levanta', foco: 'Pernas e glúteos', ini: 'sentada',
    passos: ['Sente na frente do assento, com os pés um pouco para trás.', 'Incline o tronco à frente.', 'Solte o ar e levante, empurrando o chão.', 'Volte devagar até tocar o assento.'],
    respira: 'Solte ao levantar, inspire ao sentar.', postura: 'Joelhos na linha dos pés, sem cair para dentro.', ritmo: '6 a 8 vezes',
    joelho: 'Apoie as mãos nas coxas ou só tire o quadril do assento. Se doer, troque o movimento.', lombar: 'Suba com as mãos nas coxas e as costas longas.', ombro: 'Deixe os braços soltos ao lado do corpo.', troca: 'extensao'
  },
  agacha: {
    nome: 'Mini agachamento com apoio', foco: 'Coxas e glúteos', ini: 'empe',
    passos: ['Fique atrás da cadeira, com as mãos no encosto.', 'Afaste os pés na largura do quadril.', 'Inspire e desça um palmo, com o quadril para trás.', 'Solte o ar e suba apertando os glúteos.'],
    respira: 'Inspire ao descer, solte ao subir.', postura: 'Peito aberto e calcanhares no chão.', ritmo: '8 a 10 vezes',
    joelho: 'Desça só alguns centímetros. Se doer, troque o movimento.', lombar: 'Desça menos e mantenha o abdômen firme.', ombro: 'Mãos leves no encosto, cotovelos dobrados.', troca: 'almofada'
  },
  coice: {
    nome: 'Perna para trás', foco: 'Glúteos', ini: 'empe',
    passos: ['Fique atrás da cadeira, com as mãos no encosto.', 'Passe o peso para uma perna.', 'Solte o ar e leve a outra perna para trás, com o joelho quase reto.', 'Volte tocando a ponta do pé no chão.'],
    respira: 'Solte ao levar a perna.', postura: 'O tronco não cai para a frente. Quem trabalha é o glúteo.', ritmo: '8 a 10 vezes de cada lado',
    joelho: 'Deixe o joelho de apoio levemente dobrado.', lombar: 'Leve a perna bem pouco para trás, sem arquear as costas.', ombro: 'Apoie as mãos sem apertar.', troca: 'abre'
  },
  lado: {
    nome: 'Perna para o lado', foco: 'Lateral do quadril', ini: 'empe',
    passos: ['Fique atrás da cadeira, com as mãos no encosto.', 'Aponte os dois pés para a frente.', 'Solte o ar e abra uma perna para o lado.', 'Volte devagar, sem encostar com peso.'],
    respira: 'Solte ao abrir.', postura: 'Quadris nivelados, sem tombar o tronco.', ritmo: '8 a 10 vezes de cada lado',
    joelho: 'Abra menos e deixe o joelho de apoio macio.', lombar: 'Suba a perna só um palmo.', ombro: 'Mãos leves no encosto.', troca: 'abre'
  },
  cem: {
    nome: 'Cem sentado', foco: 'Abdômen e braços', ini: 'sentada',
    passos: ['Sente longe do encosto e estique os braços ao lado do corpo.', 'Tire um pé do chão, com o abdômen firme.', 'Balance os braços em movimentos curtos, para cima e para baixo.', 'Troque o pé na metade do tempo.'],
    respira: 'Puxe o ar em 5 balanços e solte em 5.', postura: 'Pescoço longo e palmas para baixo.', ritmo: 'Balanços curtos, sem parar',
    joelho: 'Deixe os dois pés no chão.', lombar: 'Deixe os pés no chão e encoste as costas.', ombro: 'Balance só as mãos, com os cotovelos dobrados.', troca: 'marcha'
  },
  asas: {
    nome: 'Abre o peito', foco: 'Postura e costas', ini: 'sentada',
    passos: ['Dobre os cotovelos ao lado do corpo, com as palmas para a frente.', 'Solte o ar e leve os cotovelos para trás.', 'Junte as escápulas por 3 segundos.', 'Volte sem subir os ombros.'],
    respira: 'Solte ao abrir o peito.', postura: 'Costelas quietas, sem arquear a lombar.', ritmo: '8 a 10 vezes',
    joelho: '', lombar: 'Abdômen firme para a lombar não arquear.', ombro: 'Deixe os cotovelos mais baixos, perto da cintura.', troca: 'respira'
  },
  circulos: {
    nome: 'Círculos com os braços', foco: 'Braços e ombros', ini: 'sentada',
    passos: ['Abra os braços na altura dos ombros.', 'Desenhe círculos pequenos no ar.', 'Na metade do tempo, mude o sentido.', 'Mantenha o abdômen firme.'],
    respira: 'Respire contínuo, sem prender o ar.', postura: 'Mãos longe e ombros baixos.', ritmo: 'Círculos do tamanho de um prato',
    joelho: '', lombar: 'Encoste as costas, se precisar.', ombro: 'Faça com as mãos apoiadas nos ombros, girando só os cotovelos.', troca: 'asas'
  },
  triceps: {
    nome: 'Braços para trás', foco: 'Parte de trás dos braços', ini: 'sentada',
    passos: ['Incline o tronco um pouco à frente, com as costas retas.', 'Dobre os cotovelos junto do corpo.', 'Solte o ar e estique os braços para trás.', 'Dobre de novo sem baixar os cotovelos.'],
    respira: 'Solte ao esticar.', postura: 'Olhar para o chão, à frente dos pés.', ritmo: '10 a 12 vezes',
    joelho: '', lombar: 'Fique com o tronco reto em vez de inclinar.', ombro: 'Estique menos e mantenha os cotovelos baixos.', troca: 'asas'
  },
  quadril: {
    nome: 'Alonga o quadril', foco: 'Quadril e glúteos', ini: 'sentada',
    passos: ['Cruze um tornozelo sobre a coxa da outra perna.', 'Cresça a coluna.', 'Solte o ar e incline o tronco à frente, com as costas longas.', 'Troque de lado na metade do tempo.'],
    respira: 'A cada soltada, relaxe um pouco mais.', postura: 'Incline a partir do quadril, sem arredondar.', ritmo: 'Metade do tempo de cada lado',
    joelho: 'Se incomodar, cruze só os tornozelos no chão.', lombar: 'Fique com o tronco reto, sem inclinar.', ombro: '', troca: 'abraco'
  },
  posterior: {
    nome: 'Alonga atrás da perna', foco: 'Coxas e panturrilhas', ini: 'sentada',
    passos: ['Sente na frente do assento.', 'Estique uma perna com o calcanhar no chão e a ponta do pé para cima.', 'Solte o ar e incline o tronco à frente.', 'Troque de perna na metade do tempo.'],
    respira: 'Respire lento e solte mais longo.', postura: 'Peito aberto, sem forçar as costas.', ritmo: 'Metade do tempo de cada lado',
    joelho: 'Deixe o joelho da frente levemente dobrado.', lombar: 'Incline pouco e apoie as mãos na coxa dobrada.', ombro: '', troca: 'abraco'
  },
  pescoco: {
    nome: 'Alonga o pescoço', foco: 'Pescoço e ombros', ini: 'sentada',
    passos: ['Deixe os braços soltos.', 'Leve uma orelha na direção do ombro.', 'Apoie a mão de leve na cabeça, sem puxar.', 'Troque de lado na metade do tempo.'],
    respira: 'Solte o ar e deixe o ombro cair.', postura: 'O ombro oposto fica pesado.', ritmo: 'Metade do tempo de cada lado',
    joelho: '', lombar: '', ombro: 'Não use a mão na cabeça. O peso dela já basta.', troca: 'relaxa'
  },
  relaxa: {
    nome: 'Descanso guiado', foco: 'Relaxamento', ini: 'sentada',
    passos: ['Encoste as costas e feche os olhos.', 'Apoie as mãos na barriga.', 'Puxe o ar e sinta a barriga crescer.', 'Solte bem devagar e amoleça o rosto.'],
    respira: 'Inspire em 4 tempos e solte em 6.', postura: 'Nada para fazer além de respirar.', ritmo: 'Até o tempo acabar',
    joelho: '', lombar: 'Coloque uma almofada atrás da lombar.', ombro: 'Apoie os braços em uma almofada no colo.', troca: 'respira'
  }
};
