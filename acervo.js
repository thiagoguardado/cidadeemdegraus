// Cada entrada reúne as publicações da mesma escadaria. Coordenadas por cidade.
const commons='https://commons.wikimedia.org/wiki/File:Porto_Alegre_Av_Borges_de_Medeiros_'
const arquivo={
 morro:['A propriedade na Rua Santo Inácio, em 1928','Revista do Município, ano II, nº 16, p. 18 · autoria desconhecida',''],
 obras:['As arcadas durante a construção do viaduto, década de 1920','Museu Joaquim Felizardo · reprodução de Tetraktys, Wikimedia Commons','https://viadutootaviorocha.com.br/historia/'],
 dia:['A escadaria e as galerias à luz do dia, década de 1940','Autoria desconhecida · Wikimedia Commons · domínio público',commons+'e_Viaduto_Ot%C3%A1vio_Rocha_d%C3%A9c1940.jpg'],
 noite:['A Borges de Medeiros iluminada, década de 1940','Autoria desconhecida · Wikimedia Commons · domínio público',commons+'Noturna_d%C3%A9c1940.jpg']
}
const towns={
 'Nova Petrópolis':[-51.114,-29.376],
 'Porto Alegre':[-51.23,-30.03],
 'Santa Tereza':[-51.72,-29.17],
 'Bento Gonçalves':[-51.52,-29.17],
 'Novo Hamburgo':[-51.13,-29.69]
}
const cartografia=['Prefeitura de Porto Alegre • Aerolevantamentos históricos','https://gis-smamus.portoalegre.rs.gov.br/server/rest/services/01_PUBLICACOES/aerolevantamento_historico/MapServer']
const festugato=['Taísa Festugato • A arquitetura de Christiano de la Paix Gelbert em Porto Alegre, PROPAR/UFRGS, 2012','https://lume.ufrgs.br/handle/10183/67061']
const livro=['Luciana de Mello • As escadarias da 24 de maio, em Rapsódias urbanas em Porto Alegre, ABA, 2025','https://portal.abant.org.br/publicacoes/publicacao/813901']
const relatorio=['DW Engenharia e Prefeitura de Porto Alegre • Relatório do Morro Ricaldone, 2022, pp. 5–6','https://prefeitura.poa.br/sites/default/files/usu_doc/secretarias/smap/DLC/Projeto%202%20TP%2013_2023.pdf#page=5']
const banco='https://bancodeimagens.portoalegre.rs.gov.br/imagem/'
// Cada foto externa tem um registro independente. A fonte define os termos de reprodução.
const fotos={
 'historia/viaduto-arcadas':['Alex Rocha',174560,'Viaduto Otávio Rocha visto da Avenida Borges de Medeiros, 16 de dezembro de 2026',2480,1653],
 'historia/casa':['Maria Ana Krack',20220,'Casa da Estrela vista do jardim, 30 de novembro de 2018',1800,1200],
 'historia/maio':['Luciano Lanes',54033,'Manutenção na Rua 24 de Maio, 4 de fevereiro de 2021',1800,1200],
 'historia/amor':['Maria Ana Krack',21616,'Degraus coloridos na Rua João Manoel, 10 de janeiro de 2019',1800,1013],
 'historia/sol':['Pedro Piegas',92041,'A pintura da Escadaria Pôr do Sol, 8 de julho de 2022',1600,1132],
 'historia/sol-assinatura':['Pedro Piegas',92043,'Assinaturas do projeto nos degraus, 8 de julho de 2022',1600,1134]
}
const stairs=[
 {
  id:'camerino',name:'Escadaria da Rua Camerino',city:'Porto Alegre',district:'Petrópolis',
  photo:'camerino',articlePhoto:'acervo/camerino3',youtube:'DHbe864_qxA',
  heading:'A pedra, a paineira e a estrela',
  story:'No fim da Rua Camerino, os carros precisam dar a volta. Quem vai a pé pode seguir pelos degraus de pedra até a Rua Guararapes. Na descida, o muro acompanha a curva do terreno junto ao jardim da Casa da Estrela.\n\nA data de construção da escada continua em aberto. Para entender o que mudou ao redor dela, vale olhar os desenhos da casa e as fotografias que a arquiteta Inês Martina Lersch reuniu em seu estudo sobre o conjunto.',
  timeline:[
   ['1946','O projeto da casa','O desenho da Casa da Estrela prevê arcos e um torreão. A torre ainda serve de referência para quem sobe pela Guararapes.',[0]],
   ['1999–2004','A paisagem ganha proteção','O levantamento da Prefeitura e do Ritter identifica a escada como elemento importante da paisagem de Petrópolis. Em 2004, o município declara a paineira junto aos degraus imune ao corte.',[0,1]],
   ['2008','A vista de quem sobe','Na vista 9 da figura 7 do artigo de Lersch, a paineira fica à esquerda dos degraus. Acima do muro, aparece a torre da casa.',[0]],
   ['2013','No inventário da cidade','A casa e a escadaria entram no inventário cultural de Porto Alegre.',[2]],
   ['2018–2019','Da residência ao ateliê','Maria Ana Krack registra a casa em 2018. No ano seguinte, o município permite o uso do imóvel pela Associação dos Escultores do Estado do Rio Grande do Sul.',[3,4],'historia/casa']
  ],
  refs:[
   ['Inês Martina Lersch • A Casa da Estrela e o seu entorno, ENANPUR, 2011','https://anpur.org.br/site/anais/ena14/ARQUIVOS/GT2-607-671-20110106162837.pdf'],
   ['Decreto 14.686/2004 • Proteção da paineira','https://lproweb.procempa.com.br/pmpa/prefpoa/dopa/usu_doc/29outubro04.pdf#page=4'],
   ['Diário Oficial • Inventário, 24 de maio de 2013, p. 23','https://dopaonlineupload.procempa.com.br/dopaonlineupload/834_ce_20130524_executivo.pdf#page=23'],
   ['Maria Ana Krack / PMPA • Casa da Estrela, 2018',banco+20220],
   ['Decreto 20.346/2019 • Uso da Casa da Estrela','https://dopaonlineupload.procempa.com.br/dopaonlineupload/3021_ce_20190904_executivo.pdf#page=1']
  ]
 },
 {
  id:'24-de-maio',name:'Escadaria 24 de Maio',city:'Porto Alegre',district:'Centro Histórico',
  photo:'maio',articlePhoto:'historia/maio',youtube:'OkilJLkydnU',
  heading:'Uma rua para ler na subida',
  story:'Quem sobe da Avenida Desembargador André da Rocha em direção à Rua Duque de Caxias vê as cores primeiro. Chegando perto, dá para ler frases de moradores e trechos de poemas escritos nos azulejos. Na descida, as palavras somem de vista.\n\nO caminho já era usado por quem ia buscar água numa fonte pública no fim do século XVIII. Ficou conhecido como Beco da Fonte e, mais tarde, Beco do Jacques.',
  timeline:[
   ['1937','Antes da escadaria atual','Um terraço com balaustrada e alguns degraus marca o belvedere do antigo Beco do Jacques. O registro do Arquivo Adriana Bednarz, do BIEV/UFRGS, aparece nas páginas 152 e 153 de Rapsódias urbanas em Porto Alegre.',[0]],
   ['1941–1942','O nome veio primeiro','A prancha X-25-D de 1941 já identifica a Rua 24 de Maio. As fontes situam a construção da escadaria por volta de 1942, na gestão de José Loureiro da Silva. A data exata da inauguração ainda é desconhecida.',[0,1]],
   ['1998–2007','Os vizinhos se organizam','Os moradores fundam a Associação dos Amigos da Vinte e Quatro de Maio e Adjacências. Depois de anos de mobilização, a restauração dos degraus e corrimãos é inaugurada em 2007.',[0,2,5]],
   ['Dezembro de 2011','O mosaico que ficou','Clarissa Motta Nunes e sete pedreiros assentam cerca de 3.300 azulejos no projeto Artemosfera. A instalação seria temporária. A artista e a vizinhança se mobilizam para manter a obra.',[3]]
  ],
  refs:[livro,cartografia,
   ['Diário Oficial • Restauração, 13 de abril de 2007, p. 40','https://lproweb.procempa.com.br/pmpa/prefpoa/dopa/usu_doc/13abril07.pdf#page=40'],
   ['Clarissa Motta Nunes • Projeto da escadaria','https://clarissamn.art.br/escadaria'],
   ['Luciano Lanes / PMPA • Rua 24 de Maio, 2021',banco+54033],['Luciana de Mello e Ana Luiza Carvalho da Rocha • Iluminuras, 2005','https://doi.org/10.22456/1984-1191.9206']
  ]
 },
 {
  id:'ricaldone',name:'Escadaria do Ricaldone',city:'Porto Alegre',district:'Floresta e Moinhos de Vento',
  photo:'ricaldone-subida',tiktok:'7698113295106051346',articlePhoto:'acervo/ricaldone3',youtube:'WcRvYnyRO1A',
  heading:'Dois caminhos no morro',
  story:'Entre a Rua Marquês do Pombal e a Rua Santo Inácio, uma escadaria art déco vence a encosta do Morro Ricaldone. As árvores hoje escondem parte da vista que se abria para a cidade.\n\nHá outra escada no morro. Ela ficou atrás do cercamento da área verde. A passagem entre os bairros Floresta e Moinhos de Vento é a que percorremos na caminhada.',
  timeline:[
   ['1928','Antes da escadaria','Na Rua Santo Inácio, a casa do médico José Ricaldone já se destacava na paisagem. Uma fotografia publicada em outubro registra a torre e a varanda da propriedade que deu nome ao morro.',[4],'morro'],
   ['1941–1943','Os primeiros lances','A planta de 1941 desenha dois pequenos lances no sopé do morro, na prancha XI-17-B. Estudos atribuem a Christiano de La Paix Gelbert o projeto art déco de 1943. A data da inauguração permanece em aberto.',[0,1,2]],
   ['Década de 1940','O desenho da escada à vista','Uma fotografia reproduzida na página 5 do relatório da DW Engenharia mostra os patamares e as muretas claras na encosta aberta. A legenda atribui a imagem à época da inauguração.',[3]],
   ['2013','Um levantamento do morro','O trabalho de Alfredo Rossoni Luvison na UFRGS documenta a escada principal, a pequena praça do topo e a segunda escada na encosta.',[2]]
  ],
  refs:[cartografia,festugato,['Alfredo Rossoni Luvison • Ocupando o Morro Ricaldone, Faculdade de Arquitetura da UFRGS, 2013','https://lume.ufrgs.br/handle/10183/95592'],relatorio,['Revista do Município de Porto Alegre • Ano II, nº 16, outubro de 1928, p. 18','']]
 },
 {
  id:'amor',name:'Escadaria do Amor',city:'Porto Alegre',district:'Centro Histórico',
  photo:'historia/amor',youtube:'bvvmemXZ0F8',
  heading:'A escada que escapou de um túnel',
  story:'Vista da Rua Coronel Fernando Machado, a escadaria da Rua General João Manoel se abre em dois braços de pedra. Acima deles, o arco do belvedere emoldura o alto da ladeira.\n\nUm túnel previsto no Plano Diretor de 1959 teria demolido a escadaria. A obra ficou no papel. Quase um século depois da construção, ainda é possível comparar a mesma vista da base em fotografias de épocas diferentes.',
  timeline:[
   ['1928–1929','Do desenho à obra','Christiano de la Paix Gelbert assina o projeto. A construtora de Theodor Wiederspahn executa a obra entre agosto de 1928 e fevereiro de 1929, com parte dos custos paga pela família Chaves Barcellos. Veja a vista de 1929 na figura 22, página 43, da dissertação de Festugato.',[0,1]],
   ['1959','Um projeto sob a ladeira','A abertura de um túnel alteraria a ligação entre as ruas. A passagem de pedestres sobreviveu ao plano.',[0,1]],
   ['Janeiro de 2019','Degraus em arco-íris','Na fotografia de Maria Ana Krack, as cores já acompanham os lances da escada. A data e a autoria da pintura permanecem em aberto.',[2]]
  ],
  refs:[festugato,
   ['EPAHC e Secretaria Municipal da Cultura • Casario da Coronel Fernando Machado e escadaria da João Manoel','http://lproweb.procempa.com.br/pmpa/prefpoa/smc/usu_doc/historicocasariofernando_machado_e_escadaria_joao_manoel_1.pdf'],
   ['Maria Ana Krack / PMPA • Rua João Manoel, 2019',banco+21616],livro]
 },
 {
  id:'por-do-sol',name:'Escadaria Pôr do Sol',city:'Porto Alegre',district:'Orla do Guaíba',
  photo:'historia/sol',heading:'As cores entre a orla e o morro',
  story:'Da Avenida Padre Cacique, ao lado da Fundação Iberê Camargo, uma passagem estreita sobe até a Avenida Pinheiro Borda. Quem começa junto à orla do Guaíba encontra ondas e bicicletas desenhadas nos degraus. Mais acima, a paisagem muda de cor.\n\nO verde e o turquesa dão lugar a lances de amarelo, laranja, vermelho e roxo. A pintura é bem mais recente do que o caminho.',
  timeline:[
   ['1º de julho de 2022','Os primeiros pincéis','Começa a pintura perto da Fundação Iberê Camargo. A data marca o início da intervenção artística. O ano de construção da passagem ainda não foi confirmado.',[2]],
   ['8 e 9 de julho de 2022','Um pôr do sol pintado à mão','A artista Márcia Spies idealiza a pintura da passagem. Pedro Piegas fotografa o trabalho no dia 8. No sábado, dia 9, os artistas terminam a sequência de cores. Nos primeiros degraus, é possível ler as assinaturas do projeto.',[0,1,2],'historia/sol-assinatura']
  ],
  refs:[['Pedro Piegas / PMPA • Vista da escadaria, 2022',banco+92041],['Pedro Piegas / PMPA • Detalhe dos degraus, 2022',banco+92043],['GZH • A pintura perto da Fundação Iberê Camargo, 2022','https://gauchazh.clicrbs.com.br/porto-alegre/noticia/2022/07/arte-nos-degraus-pintura-de-escadaria-proxima-a-fundacao-ibere-camargo-e-finalizada-cl5eio8j6004m0168b2mewdso.html']]
 },
 {id:'esperanca',name:'Escadaria da Esperança',city:'Nova Petrópolis',
  photo:"esperanca",
  articlePhoto:"esperanca-caminhada",
  youtube:"3gOPHbwqces",
  district:"Pousada da Neve",
  heading:"Uma escada feita em mutirão",
  story:"Entre as ruas Berlim e Dois Irmãos, os degraus de pedra ganharam cor e pequenas mensagens. O nome Esperança nasceu durante a pandemia, quando os moradores começaram a recuperar a passagem.\n\nNa subida dá para parar e ler as placas. Na volta, a perspectiva muda e o que chama a atenção é o verde que cerca o caminho.",
  timeline:[["Década de 1990", "O atalho do bairro", "A escada de pedra liga duas ruas do Pousada da Neve. A passagem ainda não tinha nome oficial.", [0]], ["2021", "O primeiro mutirão", "Em maio, os vizinhos começam a limpeza da escada. Em dezembro, a Lei nº 5.078 autoriza a reforma em mutirão e o recebimento de doações.", [0]], ["2022", "Uma escolha da comunidade", "O nome Escadaria da Esperança torna-se oficial pela Lei nº 5.132. Em 11 de dezembro, os moradores celebram a entrega da passagem revitalizada.", [1, 0]]],
  refs:[["Secretaria de Turismo de Nova Petrópolis • Escadaria da Esperança", "https://turismo.novapetropolis.rs.gov.br/locais/escadaria-da-esperanca"], ["Prefeitura de Nova Petrópolis • Nome oficial da escadaria", "https://www.novapetropolis.rs.gov.br/noticias/escadaria-da-esperanca-tem-nome-oficializado-em-lei-municipal"]]
 },
 {id:'kalfelz',name:'Escadaria João Alfredo Kalfelz',city:'Novo Hamburgo',tiktok:'7716674328296819986',
  photo:"kalfelz",
  articlePhoto:"kalfelz-caminhada",
  youtube:"qut3w6GVS64",
  district:"Centro",
  heading:"A escada com dois nomes",
  story:"Quem procura a Escadaria Silveira Martins e quem pergunta pela João Alfredo Kalfelz chega à mesma subida. Os dois nomes contam uma parte da história dessa ligação entre a Rua Joaquim Nabuco e a Rua Heller.\n\nNa filmagem, contamos 165 degraus. Os patamares abrem espaço para descansar e olhar o Centro de Novo Hamburgo lá embaixo.",
  timeline:[["Década de 1960", "Um caminho pela encosta", "A passagem acompanha a urbanização do centro e fica conhecida pelo nome da rua que segue a subida, a Silveira Martins.", [0]], ["27 de outubro de 2003", "Um nome oficial", "A Lei Municipal nº 975 dá à escadaria o nome de João Alfredo Kalfelz. O nome antigo continuou em circulação.", [1]], ["Outubro de 2014", "Uma nova distribuição dos lances", "O projeto de Rafael Spindler reorganiza os desníveis. A intervenção inclui bancos, dois espelhos de água, iluminação e novas árvores.", [0]]],
  refs:[["Viver Bem Agora • Revitalização da Escadaria Silveira Martins e da Casa Alles Fischer", "https://viverbemagora.com.br/prefeitura-prestigia-inauguracao-de-escadaria-silveira-martins-e-casa-alles-fischer-totalmente-revitalizados/"], ["Câmara de Novo Hamburgo • Lei nº 975/2003", "https://sapl.camaranh.rs.gov.br/norma/5387"]]
 },
 {id:'ponte',name:'Escadaria da Ponte Metálica',city:'Santa Tereza',tiktok:'7711172021769538834',
  photo:"ponte",
  articlePhoto:"ponte-caminhada",
  youtube:"3MA70ayx_sc",
  district:"Arroio Marrecão",
  heading:"Quatro lances até a travessia",
  story:"Antes de atravessar o Arroio Marrecão, a gente sobe por dentro da estrutura metálica. São quatro lances de nove degraus na torre filmada. A cada mudança de direção, a paisagem reaparece entre as vigas.\n\nA passarela leva os pedestres da região da Avenida Itália para o lado do Parque de Eventos. A ponte pênsil, também sobre o Marrecão, fica em outro ponto do arroio.",
  timeline:[["2017", "A ponte nos documentos da cidade", "Os editais de lavagem e pintura identificam a estrutura entre a Avenida Itália e a Rua Olympio Valduga. A data de construção ainda é incerta.", [0]], ["2019", "No roteiro de Santa Tereza", "O Plano Municipal de Turismo inclui a Ponte Metálica entre os pontos de interesse da cidade.", [1]], ["2024", "O cuidado com o metal", "A Prefeitura abre licitação para revitalizar a travessia. O edital especifica a lavagem sob pressão e a pintura da estrutura.", [2]]],
  refs:[["Prefeitura de Santa Tereza • Carta Convite, 2017", "https://santatereza.rs.gov.br/uploads/edital/301/EfN2WjF_lkbWc9-uBTp5ycIcdVqvjz57.pdf"], ["Câmara de Santa Tereza • Plano Municipal de Turismo 2019–2029", "https://www.camarasantatereza.com.br/uploads/projeto/1204/CUw0VfXLfdbAgGVavLv38LCBUJNjOMJn.pdf"], ["Prefeitura de Santa Tereza • Pregão nº 028/2024", "https://www.santatereza.rs.gov.br/uploads/edital/9531/QqqNxclJjhok87NqyQ0Ubllgztk2PHQ1.pdf"]]
 },
 {id:'miolo',name:'Escadas da Vinícola Miolo',city:'Bento Gonçalves',tiktok:'7711167211666181382',
  photo:"miolo",
  articlePhoto:"miolo-caminhada",
  youtube:"hzlUg8B2vP0",
  district:"Vale dos Vinhedos",
  heading:"Por dentro do jardim do Lote 43",
  story:"Na parte baixa do jardim da Vinícola Miolo, a pedra dos muros se confunde com a dos degraus. A cada patamar, o caminho muda um pouco de direção. Lá em cima, a sombra das árvores toma conta da trilha.\n\nA história da propriedade começa com um lote de terra. Já a data em que os degraus foram assentados continua sem registro conhecido.",
  timeline:[["1897", "O terreno da família", "Giuseppe Miolo chega ao Brasil e se estabelece no Lote 43, no Vale dos Vinhedos. A família passa a cultivar uvas para fornecer a outras vinícolas.", [0]], ["1989", "Da uva ao vinho", "Os irmãos Darcy, Antônio e Paulo Miolo constituem a vinícola para produzir seus próprios vinhos. O jardim onde fica a escada faz parte dessa propriedade.", [0]]],
  refs:[["ANPAD • Inovação no setor vinícola, o caso da Vinícola Miolo Wine Group", "https://arquivo.anpad.org.br/diversos/down_zips/58/EPQ1796.pdf"]]
 },
 {id:'centenario',name:'Escadas da Praça Centenário',city:'Bento Gonçalves',tiktok:'7711166641798728968',
  photo:"centenario",
  articlePhoto:"centenario-caminhada",
  youtube:"4C0aqUWruaA",
  district:"Centro e Cidade Alta",
  heading:"O caminho que virou caderno",
  story:"Uma das escadas da Praça Centenário convida a ler enquanto se sobe. Os alunos escreveram e desenharam nas faces verticais dos degraus. Na volta, as palavras desaparecem.\n\nHá mais de um caminho pela praça. A contagem de 38 degraus da nossa filmagem vale para a escadaria pintada. A descida entre as árvores é outra passagem.",
  timeline:[["1975", "O centenário que dá nome à praça", "O Decreto nº 608 registra o nome Centenário no ano em que se celebravam cem anos da imigração italiana na região.", [0]], ["2022", "Um mutirão na praça", "A Prefeitura reúne equipes de diferentes secretarias para limpar, podar árvores e recuperar as calçadas da praça.", [1]], ["8 de dezembro de 2025", "Uma aula nos degraus", "Mais de 60 alunos do quinto ano do Colégio Sagrado Coração de Jesus pintam frases e desenhos na escada.", [2]]],
  refs:[["Câmara de Bento Gonçalves • Denominação das praças", "https://camarabento.rs.gov.br/portal/leis/vias-e-logradouros/pracas"], ["Prefeitura de Bento Gonçalves • Mutirão na Praça Centenário", "https://www.bentogoncalves.rs.gov.br/prefeitura-realiza-mutirao-de-revitalizacao-na-praca-centenario/"], ["Prefeitura de Bento Gonçalves • Ação artística do quinto ano", "https://www.bentogoncalves.rs.gov.br/escadaria-da-praca-centenario-recebe-acao-artistica-de-alunos-do-5o-ano-do-colegio-sagrado-coracao-de-jesus/"]]
 },
 {id:'getulio',name:'Escadaria Getúlio Vargas',city:'Bento Gonçalves',tiktok:'7711156041882422536',
  photo:"getulio",
  articlePhoto:"getulio-caminhada",
  youtube:"5QDjwuQ_pL4",
  district:"Centro e Cidade Alta",
  heading:"O atalho para a estação",
  story:"Para chegar à estação ferroviária pelo caminho mais curto, os pedestres de Bento Gonçalves tinham de vencer um desnível que impedia a abertura de uma rua. A solução foi uma escada de pedra.\n\nNo alto do primeiro lance, uma pintura de Dalcir Marcon transforma o muro de arrimo na entrada de uma adega. A perspectiva das pipas de vinho prolonga o caminho por alguns metros imaginários.",
  timeline:[["1919", "O trem chega à parte alta", "A estação ferroviária abre em agosto. O estudo de Vagner Caliari Boni descreve uma escada de 110 degraus construída para ligar a vila à estação. Essa é a contagem histórica.", [0]], ["12 de fevereiro de 1940", "O nome Getúlio Vargas", "O Decreto nº 3 oficializa o nome da escadaria junto aos de outras vias da parte alta da cidade.", [0]], ["2011", "Uma adega a céu aberto", "Carolina Abelin registra o mural do artista Dalcir Marcon no muro da escada. A obra ocupa cerca de 24 metros quadrados.", [1, 2]]],
  refs:[["Vagner Caliari Boni • Bairro Cidade Alta, Arquivo Histórico de Bento Gonçalves, 2024, p. 9", "https://www.bentogoncalves.rs.gov.br/wp-content/uploads/2026/08/AHBG-Bairro-Cidade-Alta.pdf"], ["Carolina Abelin • Escadarias de Bento Gonçalves, Bunker da Cultura, 2011", "https://bunkerdacultura.blogspot.com/2011/07/escadarias-de-bento-goncalvesrs.html"], ["Prefeitura de Bento Gonçalves • Artista Dalcir Marcon", "https://www.bentogoncalves.rs.gov.br/casa-das-artes-recebe-a-nova-exposicao-do-escultor-dalcir-marcon/"]]
 },
 {id:'viaduto',name:'Viaduto Otávio Rocha',city:'Porto Alegre',tiktok:'7708934705101409544',
  photo:"historia/viaduto-arcadas",
  articlePhoto:"viaduto-caminhada",
  youtube:"vtSQDHyg5t4",
  district:"Centro Histórico",
  heading:"Quatro estações sobre a avenida",
  story:"Da Rua Duque de Caxias, a cidade parece seguir em linha reta. Basta descer alguns degraus para encontrar outra rua inteira passando por baixo, a Avenida Borges de Medeiros.\n\nOs passeios do viaduto têm nomes de estações do ano. A caminhada começa pelo Inverno, passa pelo Teatro de Arena e sobe pela Primavera. Perto do fim, aparece também o Passeio Verão.",
  timeline:[["1926–1928", "Um corte no morro", "A abertura da avenida interrompe o caminho da Duque de Caxias. O projeto de Manoel Barbosa Assumpção Itaqui e Duilio Bernardi restabelece a ligação pelo alto.", [0],"obras"], ["1932", "A cidade em dois níveis", "O viaduto é entregue à população. As escadas permitem passar a pé de uma rua à outra, enquanto a avenida segue pelo vão central.", [0, 1]], ["Década de 1940","A avenida de dia e à noite","Duas fotografias tomadas do alto do viaduto mostram a Borges de Medeiros em direção ao Guaíba. De dia, procure a escadaria à direita. À noite, as fileiras de luzes desenham o caminho da avenida.",[4,5],["dia","noite"]], ["1988", "Patrimônio municipal", "Porto Alegre tomba o viaduto em 31 de outubro. Um registro no acervo do BIEV mostra a vista de quem olha a cidade do alto da estrutura.", [0, 2]], ["Dezembro de 2026", "Depois da filmagem", "Em 15 de dezembro, depois da nossa caminhada, a Prefeitura anunciou a reabertura das quatro escadarias internas. No dia seguinte, Alex Rocha fotografou o vão central e as galerias a partir da Avenida Borges de Medeiros.", [3],"historia/viaduto-arcadas"]],
  refs:[["Viaduto Otávio Rocha • História da construção", "https://viadutootaviorocha.com.br/historia/"], ["Prefeitura de Porto Alegre • Mapas digitais e plantas históricas", "https://prefeitura.poa.br/smamus/planejamento-urbano/mapas-digitais"], ["BIEV/UFRGS • Vista do alto do Viaduto Otávio Rocha", "https://www.acervosbiev.com/colecoes-fotograficas/vista-do-alto-do-viaduto-otavio-rocha/"], ["Prefeitura de Porto Alegre • Reabertura das escadarias internas", "https://www.prefeitura.poa.br/smpg/noticias/escadarias-internas-do-viaduto-otavio-rocha-sao-reabertas-para-o-publico"], ...[arquivo.dia,arquivo.noite].map(([caption,credit,url])=>[caption+" • "+credit,url])]
 }
].map(s=>({...s,uf:'RS',xy:towns[s.city]}))

// Uma publicação por formato. ID nulo mantém o acesso ao canal identificado como tal.
// Somente itens já públicos na lista de vídeos e na grade do perfil.
const publications={
 'camerino':{duration:'5:16',storyTikTok:'7719989622742338834'},
 '24-de-maio':{duration:'6:09',storyTikTok:'7720284407369633042'},
 'amor':{duration:'5:29',storyTikTok:'7714797227708894516'},
 'ricaldone':{duration:'5:02',storyTikTok:'7717373396861963541'},
 'por-do-sol':{duration:'6:55'},
 'esperanca':{duration:'4:50'},
 'miolo':{duration:'2:17'},
 'viaduto':{duration:'7:53'},
 'centenario':{duration:'12:28'},
 'ponte':{duration:'2:57'},
 'getulio':{duration:'5:38'},
 'kalfelz':{duration:'5:36'}
}

const caminhadas = {
 "miolo": [
  [
   "acervo/miolo5",
   "O trecho de pedra sob as árvores"
  ],
  [
   "acervo/miolo11",
   "Os degraus entre os muros baixos"
  ],
  [
   "acervo/miolo18",
   "O jardim além da subida"
  ]
 ],
 "kalfelz": [
  [
   "acervo/kalfelz6",
   "Os lances entre os muros claros"
  ],
  [
   "acervo/kalfelz14",
   "A chegada à rua no alto da escada"
  ],
  [
   "acervo/kalfelz25",
   "O corrimão acompanha a descida"
  ]
 ],
 "esperanca": [
  [
   "acervo/esperanca1",
   "As palavras pintadas nos degraus"
  ],
  [
   "acervo/esperanca6",
   "A pedra entre a vegetação"
  ],
  [
   "acervo/esperanca10",
   "A descida em direção à rua"
  ]
 ],
 "viaduto": [
  [
   "acervo/viaduto6",
   "O mural junto à passagem"
  ],
  [
   "acervo/viaduto11",
   "Os arcos vistos da avenida"
  ],
  [
   "acervo/viaduto24",
   "O piso junto às lojas da galeria"
  ]
 ],
 "centenario": [
  [
   "acervo/centenario3",
   "O caminho sob as árvores"
  ],
  [
   "acervo/centenario21",
   "O corrimão no centro do lance"
  ],
  [
   "acervo/centenario27",
   "A calçada junto à praça"
  ]
 ],
 "getulio": [
  [
   "acervo/getulio5",
   "O corrimão divide a escada"
  ],
  [
   "acervo/getulio17",
   "A calçada junto à escadaria"
  ],
  [
   "acervo/getulio26",
   "O caminho arborizado entre os lances"
  ]
 ],
 "ponte": [
  [
   "acervo/ponte10",
   "Os degraus de metal vistos de baixo"
  ],
  [
   "acervo/ponte13",
   "A passarela entre as treliças"
  ],
  [
   "acervo/ponte14",
   "A ponte vista da margem"
  ]
 ],
 "camerino": [
  [
   "acervo/camerino3",
   "A passagem de pedra entre os dois muros"
  ],
  [
   "acervo/camerino2",
   "A rua junto à passagem"
  ]
 ],
 "24-de-maio": [
  [
   "acervo/24-de-maio2",
   "As fachadas acompanham o desnível da rua"
  ],
  [
   "acervo/24-de-maio3",
   "Um gato no patamar"
  ]
 ],
 "ricaldone": [
  [
   "acervo/ricaldone1",
   "O lance de entrada à sombra das árvores"
  ],
  [
   "acervo/ricaldone3",
   "O caminho de volta à calçada"
  ],
  [
   "acervo/ricaldone2",
   "A copa das árvores sobre a passagem"
  ]
 ],
 "amor": [
  [
   "acervo/amor1",
   "O arco azul na base da escadaria"
  ],
  [
   "acervo/amor2",
   "O lance central visto de baixo"
  ],
  [
   "acervo/amor3",
   "As cores da balaustrada na curva da escada"
  ]
 ],
 "por-do-sol": [
  [
   "acervo/por-do-sol2",
   "A passagem estreita entre os muros"
  ],
  [
   "acervo/por-do-sol3",
   "A orla do Guaíba ao fim da descida"
  ]
 ]
}
