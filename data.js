/* Dados do Atlas: destinos, guias, regiões e estilos. Edite à vontade. */
window.ATLAS = {
 "USD_BRL": 5.5,
 "categoryLabel": {
  "cidade": "Cidade",
  "patrimonio": "Patrimônio histórico",
  "natureza": "Natureza",
  "praia": "Praia e litoral"
 },
 "regions": [
  {
   "id": "europa",
   "label": "Europa"
  },
  {
   "id": "americas",
   "label": "Américas"
  },
  {
   "id": "asia",
   "label": "Ásia"
  },
  {
   "id": "africa",
   "label": "África"
  },
  {
   "id": "oceania",
   "label": "Oceania"
  }
 ],
 "styles": [
  {
   "id": "cultura",
   "label": "Cultura & História"
  },
  {
   "id": "natureza",
   "label": "Natureza"
  },
  {
   "id": "praia",
   "label": "Praia"
  },
  {
   "id": "gastronomia",
   "label": "Gastronomia"
  }
 ],
 "destinations": [
  {
   "id": "rio",
   "name": "Rio de Janeiro",
   "country": "Brasil",
   "continent": "América do Sul",
   "category": "praia",
   "lat": -22.9068,
   "lng": -43.1729,
   "tagline": "Montanhas que descem direto para o mar.",
   "region": "americas",
   "styles": [
    "natureza",
    "praia"
   ]
  },
  {
   "id": "machu-picchu",
   "name": "Machu Picchu",
   "country": "Peru",
   "continent": "América do Sul",
   "category": "patrimonio",
   "lat": -13.1631,
   "lng": -72.545,
   "tagline": "A cidadela inca suspensa entre nuvens.",
   "region": "americas",
   "styles": [
    "cultura",
    "natureza"
   ]
  },
  {
   "id": "nova-york",
   "name": "Nova York",
   "country": "Estados Unidos",
   "continent": "América do Norte",
   "category": "cidade",
   "lat": 40.7128,
   "lng": -74.006,
   "tagline": "Uma metrópole que nunca desliga as luzes.",
   "region": "americas",
   "styles": [
    "cultura"
   ]
  },
  {
   "id": "cidade-do-mexico",
   "name": "Cidade do México",
   "country": "México",
   "continent": "América do Norte",
   "category": "cidade",
   "lat": 19.4326,
   "lng": -99.1332,
   "tagline": "Pirâmides astecas sob uma capital imensa.",
   "region": "americas",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "paris",
   "name": "Paris",
   "country": "França",
   "continent": "Europa",
   "category": "cidade",
   "lat": 48.8566,
   "lng": 2.3522,
   "tagline": "Boulevards, museus e cafés à beira do Sena.",
   "region": "europa",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "roma",
   "name": "Roma",
   "country": "Itália",
   "continent": "Europa",
   "category": "patrimonio",
   "lat": 41.9028,
   "lng": 12.4964,
   "tagline": "Dois mil anos de história a cada esquina.",
   "region": "europa",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "lisboa",
   "name": "Lisboa",
   "country": "Portugal",
   "continent": "Europa",
   "category": "cidade",
   "lat": 38.7223,
   "lng": -9.1393,
   "tagline": "Colinas, azulejos e bondes amarelos.",
   "region": "europa",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "reykjavik",
   "name": "Reykjavik",
   "country": "Islândia",
   "continent": "Europa",
   "category": "natureza",
   "lat": 64.1466,
   "lng": -21.9426,
   "tagline": "Porta de entrada para vulcões e auroras.",
   "region": "europa",
   "styles": [
    "natureza"
   ]
  },
  {
   "id": "toquio",
   "name": "Tóquio",
   "country": "Japão",
   "continent": "Ásia",
   "category": "cidade",
   "lat": 35.6762,
   "lng": 139.6503,
   "tagline": "Tradição e futuro lado a lado.",
   "region": "asia",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "kyoto",
   "name": "Kyoto",
   "country": "Japão",
   "continent": "Ásia",
   "category": "patrimonio",
   "lat": 35.0116,
   "lng": 135.7681,
   "tagline": "Templos, jardins e a antiga capital imperial.",
   "region": "asia",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "bangkok",
   "name": "Bangkok",
   "country": "Tailândia",
   "continent": "Ásia",
   "category": "cidade",
   "lat": 13.7563,
   "lng": 100.5018,
   "tagline": "Templos dourados e mercados flutuantes.",
   "region": "asia",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "cairo",
   "name": "Cairo",
   "country": "Egito",
   "continent": "África",
   "category": "patrimonio",
   "lat": 30.0444,
   "lng": 31.2357,
   "tagline": "A poucos quilômetros das pirâmides de Gizé.",
   "region": "africa",
   "styles": [
    "cultura"
   ]
  },
  {
   "id": "cidade-do-cabo",
   "name": "Cidade do Cabo",
   "country": "África do Sul",
   "continent": "África",
   "category": "natureza",
   "lat": -33.9249,
   "lng": 18.4241,
   "tagline": "Cidade aos pés da Table Mountain.",
   "region": "africa",
   "styles": [
    "natureza",
    "praia"
   ]
  },
  {
   "id": "marrakech",
   "name": "Marrakech",
   "country": "Marrocos",
   "continent": "África",
   "category": "patrimonio",
   "lat": 31.6295,
   "lng": -7.9811,
   "tagline": "Medina, souks e riads cor de terra.",
   "region": "africa",
   "styles": [
    "cultura",
    "gastronomia"
   ]
  },
  {
   "id": "sydney",
   "name": "Sydney",
   "country": "Austrália",
   "continent": "Oceania",
   "category": "praia",
   "lat": -33.8688,
   "lng": 151.2093,
   "tagline": "Ópera, ponte e praias dentro da cidade.",
   "region": "oceania",
   "styles": [
    "praia"
   ]
  },
  {
   "id": "queenstown",
   "name": "Queenstown",
   "country": "Nova Zelândia",
   "continent": "Oceania",
   "category": "natureza",
   "lat": -45.0312,
   "lng": 168.6626,
   "tagline": "Lagos alpinos e capital da aventura.",
   "region": "oceania",
   "styles": [
    "natureza"
   ]
  }
 ],
 "guides": {
  "rio": {
   "photo": "1483729558449-99ef09a8c325",
   "rating": 4.8,
   "description": "Floresta, granito e mar dividem o mesmo cenário. Do Cristo Redentor ao pôr do sol em Ipanema, o Rio mistura praia, samba e trilhas urbanas em poucos quilômetros.",
   "bestTime": "Abril a junho e setembro a outubro",
   "currency": "Real (BRL)",
   "language": "Português",
   "timezone": "UTC−3 (Brasília)",
   "tips": {
    "plug": "Tomada tipo N, 127/220 V (varia por bairro). Leve um adaptador de voltagem se necessário.",
    "transit": "Metrô liga Zona Sul ao Centro. Use apps de transporte à noite.",
    "safety": "Evite exibir celular na rua e praias vazias. Prefira horários e áreas movimentadas."
   },
   "attractions": [
    {
     "name": "Cristo Redentor",
     "type": "História",
     "time": "2–3 h",
     "tip": "Vá logo cedo, antes das nuvens e das filas."
    },
    {
     "name": "Pão de Açúcar",
     "type": "Natureza",
     "time": "3 h",
     "tip": "Chegue perto das 16h para ver o pôr do sol."
    },
    {
     "name": "Escadaria Selarón e Lapa",
     "type": "Cultura",
     "time": "2 h",
     "tip": "Combine com uma noite de samba na Lapa."
    },
    {
     "name": "Parque Nacional da Tijuca",
     "type": "Natureza",
     "time": "4 h",
     "tip": "Leve água e comece a trilha pela manhã."
    }
   ],
   "food": [
    {
     "name": "Feijoada",
     "desc": "Feijão preto cozido com carnes, servido com arroz, couve e laranja."
    },
    {
     "name": "Açaí na tigela",
     "desc": "Polpa gelada de açaí, em geral com banana e granola."
    },
    {
     "name": "Caipirinha",
     "desc": "Cachaça, limão e açúcar: o drinque nacional."
    }
   ],
   "budget": {
    "backpacker": 45,
    "comfort": 120,
    "luxury": 350
   }
  },
  "machu-picchu": {
   "photo": "1526392060635-9d6019884377",
   "rating": 4.9,
   "description": "A cidadela inca fica a 2.430 m, entre picos cobertos de névoa. O acesso é feito a partir de Cusco e do Vale Sagrado, em trem ou trilha.",
   "bestTime": "Maio a setembro (estação seca)",
   "currency": "Sol peruano (PEN)",
   "language": "Espanhol e quéchua",
   "timezone": "UTC−5",
   "tips": {
    "plug": "Tomadas tipo A/C, 220 V, 60 Hz.",
    "transit": "Trem de Ollantaytambo a Aguas Calientes e ônibus até a cidadela. Reserve com antecedência.",
    "safety": "Aclimate-se em Cusco por 1–2 dias por causa da altitude. Ingressos são nominais e com horário."
   },
   "attractions": [
    {
     "name": "Cidadela de Machu Picchu",
     "type": "História",
     "time": "3–4 h",
     "tip": "Escolha o primeiro horário de entrada."
    },
    {
     "name": "Montanha Huayna Picchu",
     "type": "Natureza",
     "time": "2–3 h",
     "tip": "Exige ingresso extra e boa condição física."
    },
    {
     "name": "Vale Sagrado dos Incas",
     "type": "Cultura",
     "time": "1 dia",
     "tip": "Inclua Pisac e Ollantaytambo no roteiro."
    },
    {
     "name": "Centro histórico de Cusco",
     "type": "História",
     "time": "4 h",
     "tip": "Veja o Qorikancha e as muralhas incas."
    }
   ],
   "food": [
    {
     "name": "Ceviche",
     "desc": "Peixe cru marinado em limão, com cebola roxa e milho."
    },
    {
     "name": "Lomo saltado",
     "desc": "Tiras de carne salteadas com cebola, tomate e batata frita."
    },
    {
     "name": "Chicha morada",
     "desc": "Bebida de milho roxo, frutas e especiarias."
    }
   ],
   "budget": {
    "backpacker": 40,
    "comfort": 110,
    "luxury": 300
   }
  },
  "nova-york": {
   "photo": "1496442226666-8d4d0e62e6e9",
   "rating": 4.7,
   "description": "Cinco boroughs, centenas de bairros e museus de nível mundial. Dá para ir de um piquenique no Central Park a um show na Broadway no mesmo dia.",
   "bestTime": "Abril a junho e setembro a novembro",
   "currency": "Dólar (USD)",
   "language": "Inglês",
   "timezone": "UTC−5 (UTC−4 no verão)",
   "tips": {
    "plug": "Tomadas tipo A/B, 120 V.",
    "transit": "Metrô 24 h. Pague com cartão por aproximação (OMNY).",
    "safety": "Cidade segura nas áreas turísticas. Atenção a carteiristas em multidões."
   },
   "attractions": [
    {
     "name": "Central Park",
     "type": "Natureza",
     "time": "3 h",
     "tip": "Alugue bicicleta para cobrir mais área."
    },
    {
     "name": "Museu Metropolitano (MET)",
     "type": "Cultura",
     "time": "3–4 h",
     "tip": "Foque em 2 alas para não se cansar."
    },
    {
     "name": "Estátua da Liberdade e Ellis Island",
     "type": "História",
     "time": "4 h",
     "tip": "Reserve a balsa com antecedência."
    },
    {
     "name": "Brooklyn Bridge",
     "type": "História",
     "time": "1–2 h",
     "tip": "Atravesse a pé ao nascer do sol, sem multidão."
    }
   ],
   "food": [
    {
     "name": "Pizza slice",
     "desc": "Fatia grande e fina, dobrada ao meio, vendida em qualquer esquina."
    },
    {
     "name": "Bagel com cream cheese",
     "desc": "Pão em anel denso, tradicional no café da manhã."
    },
    {
     "name": "Pastrami sandwich",
     "desc": "Carne bovina curada e defumada em pão de centeio."
    }
   ],
   "budget": {
    "backpacker": 120,
    "comfort": 280,
    "luxury": 650
   }
  },
  "cidade-do-mexico": {
   "photo": "1518659526054-190340b32735",
   "rating": 4.7,
   "description": "Construída sobre a antiga Tenochtitlán, a capital une sítios astecas, murais de Diego Rivera e uma das cenas gastronômicas mais vibrantes do mundo.",
   "bestTime": "Março a maio e outubro a novembro",
   "currency": "Peso mexicano (MXN)",
   "language": "Espanhol",
   "timezone": "UTC−6",
   "tips": {
    "plug": "Tomadas tipo A/B, 127 V.",
    "transit": "Metrô barato e extenso. Evite o horário de pico.",
    "safety": "Prefira apps de transporte a táxis de rua. Beba apenas água engarrafada."
   },
   "attractions": [
    {
     "name": "Zócalo e Templo Mayor",
     "type": "História",
     "time": "3 h",
     "tip": "O museu do sítio mostra o centro do império asteca."
    },
    {
     "name": "Teotihuacán",
     "type": "História",
     "time": "Meio dia",
     "tip": "Chegue na abertura para subir a Pirâmide do Sol."
    },
    {
     "name": "Casa Azul (Frida Kahlo)",
     "type": "Cultura",
     "time": "2 h",
     "tip": "Compre ingresso online, a fila é longa."
    },
    {
     "name": "Bosque de Chapultepec",
     "type": "Natureza",
     "time": "3 h",
     "tip": "Inclui o Museu Nacional de Antropologia."
    }
   ],
   "food": [
    {
     "name": "Tacos al pastor",
     "desc": "Carne de porco marinada, assada em espeto com abacaxi."
    },
    {
     "name": "Mole poblano",
     "desc": "Molho escuro de chiles, especiarias e chocolate sobre frango."
    },
    {
     "name": "Mezcal",
     "desc": "Destilado de agave, geralmente defumado, bebido em goles pequenos."
    }
   ],
   "budget": {
    "backpacker": 40,
    "comfort": 110,
    "luxury": 300
   }
  },
  "paris": {
   "photo": "1502602898657-3e91760cbb34",
   "rating": 4.8,
   "description": "Boulevards haussmannianos, pontes sobre o Sena e museus que reúnem séculos de arte. Paris recompensa quem caminha sem pressa e senta nos cafés.",
   "bestTime": "Abril a junho e setembro a outubro",
   "currency": "Euro (EUR)",
   "language": "Francês",
   "timezone": "UTC+1 (UTC+2 no verão)",
   "tips": {
    "plug": "Tomadas tipo C/E, 230 V.",
    "transit": "Metrô e RER cobrem toda a cidade. Passe Navigo Easy economiza.",
    "safety": "Cuidado com batedores de carteira no metrô e na Torre Eiffel."
   },
   "attractions": [
    {
     "name": "Museu do Louvre",
     "type": "Cultura",
     "time": "3–4 h",
     "tip": "Entre pela entrada Carrousel e reserve horário."
    },
    {
     "name": "Torre Eiffel",
     "type": "História",
     "time": "2 h",
     "tip": "Veja do Trocadéro ao pôr do sol."
    },
    {
     "name": "Notre-Dame e Île de la Cité",
     "type": "História",
     "time": "2 h",
     "tip": "Caminhe pelas margens do Sena depois."
    },
    {
     "name": "Montmartre e Sacré-Cœur",
     "type": "Cultura",
     "time": "3 h",
     "tip": "Vá cedo para evitar o excesso de turistas."
    }
   ],
   "food": [
    {
     "name": "Croissant",
     "desc": "Massa folhada amanteigada, ideal no café da manhã."
    },
    {
     "name": "Coq au vin",
     "desc": "Frango cozido lentamente em vinho tinto com cogumelos."
    },
    {
     "name": "Crème brûlée",
     "desc": "Creme de baunilha coberto por açúcar caramelizado."
    }
   ],
   "budget": {
    "backpacker": 90,
    "comfort": 230,
    "luxury": 600
   }
  },
  "roma": {
   "photo": "1552832230-c0197dd311b5",
   "rating": 4.8,
   "description": "Fóruns, igrejas barrocas e fontes se acumulam em ruas estreitas. Roma é um museu a céu aberto onde cada praça guarda uma camada diferente da história.",
   "bestTime": "Abril a junho e setembro a outubro",
   "currency": "Euro (EUR)",
   "language": "Italiano",
   "timezone": "UTC+1 (UTC+2 no verão)",
   "tips": {
    "plug": "Tomadas tipo C/F/L, 230 V.",
    "transit": "O centro se faz a pé. Metrô só para distâncias longas.",
    "safety": "Atenção a carteiristas e a \"gladiadores\" que cobram por fotos no Coliseu."
   },
   "attractions": [
    {
     "name": "Coliseu e Fórum Romano",
     "type": "História",
     "time": "3–4 h",
     "tip": "Compre o ingresso combinado com horário marcado."
    },
    {
     "name": "Museus do Vaticano e Capela Sistina",
     "type": "Cultura",
     "time": "4 h",
     "tip": "Entre cedo para pegar a Sistina mais vazia."
    },
    {
     "name": "Panteão",
     "type": "História",
     "time": "1 h",
     "tip": "Olhe o óculo no teto com o sol alto."
    },
    {
     "name": "Fontana di Trevi e centro histórico",
     "type": "Cultura",
     "time": "2 h",
     "tip": "Vá à noite, quando há menos gente."
    }
   ],
   "food": [
    {
     "name": "Carbonara",
     "desc": "Massa com ovos, queijo pecorino, guanciale e pimenta-do-reino."
    },
    {
     "name": "Cacio e pepe",
     "desc": "Espaguete com queijo pecorino e pimenta preta."
    },
    {
     "name": "Gelato",
     "desc": "Sorvete italiano cremoso, de sabores artesanais."
    }
   ],
   "budget": {
    "backpacker": 80,
    "comfort": 200,
    "luxury": 500
   }
  },
  "lisboa": {
   "photo": "1555881400-74d7acaacd8b",
   "rating": 4.8,
   "description": "Sete colinas, fachadas de azulejo e miradouros sobre o Tejo. Lisboa é compacta, acessível e ótima para quem gosta de comer bem sem gastar muito.",
   "bestTime": "Março a maio e setembro a outubro",
   "currency": "Euro (EUR)",
   "language": "Português",
   "timezone": "UTC+0 (UTC+1 no verão)",
   "tips": {
    "plug": "Tomadas tipo C/F, 230 V.",
    "transit": "Metrô, bondes e o cartão Viva Viagem. Prepare as pernas para as ladeiras.",
    "safety": "Cidade segura. Cuidado com batedores de carteira no bonde 28."
   },
   "attractions": [
    {
     "name": "Torre de Belém e Mosteiro dos Jerónimos",
     "type": "História",
     "time": "3 h",
     "tip": "Prove os pastéis de Belém na fila ao lado."
    },
    {
     "name": "Alfama e Castelo de São Jorge",
     "type": "História",
     "time": "3 h",
     "tip": "Suba pelas vielas e desça de bonde."
    },
    {
     "name": "Miradouros (Graça, Santa Luzia)",
     "type": "Cultura",
     "time": "2 h",
     "tip": "O fim de tarde é o melhor horário."
    },
    {
     "name": "Sintra",
     "type": "Natureza",
     "time": "1 dia",
     "tip": "Vá de trem e reserve o Palácio da Pena."
    }
   ],
   "food": [
    {
     "name": "Pastel de nata",
     "desc": "Tortinha de massa folhada com creme de ovos."
    },
    {
     "name": "Bacalhau à Brás",
     "desc": "Bacalhau desfiado com batata palha, ovos e cebola."
    },
    {
     "name": "Ginjinha",
     "desc": "Licor de ginja (cereja azeda), servido em copinhos."
    }
   ],
   "budget": {
    "backpacker": 65,
    "comfort": 160,
    "luxury": 420
   }
  },
  "reykjavik": {
   "photo": "1504829857797-ddff29c27927",
   "rating": 4.7,
   "description": "A capital mais ao norte do mundo é pequena, colorida e cercada por natureza extrema. É a base ideal para gêiseres, cachoeiras e caça à aurora boreal.",
   "bestTime": "Junho a agosto (sol da meia-noite); setembro a março (aurora)",
   "currency": "Coroa islandesa (ISK)",
   "language": "Islandês (inglês amplamente falado)",
   "timezone": "UTC+0 (sem horário de verão)",
   "tips": {
    "plug": "Tomadas tipo C/F, 230 V.",
    "transit": "Ônibus urbano limitado. Para o Círculo Dourado, alugue carro ou faça tour.",
    "safety": "Clima muda rápido. Consulte safetravel.is e vedit.is antes de dirigir."
   },
   "attractions": [
    {
     "name": "Círculo Dourado",
     "type": "Natureza",
     "time": "1 dia",
     "tip": "Inclui Þingvellir, Geysir e Gullfoss."
    },
    {
     "name": "Blue Lagoon",
     "type": "Natureza",
     "time": "3 h",
     "tip": "Reserve horário com semanas de antecedência."
    },
    {
     "name": "Igreja Hallgrímskirkja",
     "type": "Cultura",
     "time": "1 h",
     "tip": "Suba na torre para ver a cidade colorida."
    },
    {
     "name": "Caça à aurora boreal",
     "type": "Natureza",
     "time": "Noite",
     "tip": "Afaste-se das luzes da cidade e acompanhe a previsão."
    }
   ],
   "food": [
    {
     "name": "Hakarl",
     "desc": "Tubarão fermentado, sabor forte, uma curiosidade local."
    },
    {
     "name": "Sopa de cordeiro (Kjötsúpa)",
     "desc": "Caldo reconfortante com cordeiro e legumes de raiz."
    },
    {
     "name": "Hot dog islandês",
     "desc": "Salsicha de cordeiro com cebola crua e frita e molhos."
    }
   ],
   "budget": {
    "backpacker": 120,
    "comfort": 270,
    "luxury": 600
   }
  },
  "toquio": {
   "photo": "1540959733332-eab4deabeeaf",
   "rating": 4.9,
   "description": "Arranha-céus neon, templos silenciosos e trens pontuais. Tóquio reúne bairros muito diferentes entre si, de Shibuya ao tradicional Asakusa.",
   "bestTime": "Março a maio (cerejeiras) e outubro a novembro",
   "currency": "Iene (JPY)",
   "language": "Japonês",
   "timezone": "UTC+9",
   "tips": {
    "plug": "Tomadas tipo A/B, 100 V. Verifique a voltagem dos seus aparelhos.",
    "transit": "Use um cartão Suica ou Pasmo no metrô e nos trens.",
    "safety": "Uma das grandes cidades mais seguras do mundo. Respeite o silêncio nos trens."
   },
   "attractions": [
    {
     "name": "Templo Senso-ji (Asakusa)",
     "type": "História",
     "time": "2 h",
     "tip": "Vá cedo ou à noite, quando há menos gente."
    },
    {
     "name": "Cruzamento de Shibuya",
     "type": "Cultura",
     "time": "1 h",
     "tip": "Veja de cima, do café na estação."
    },
    {
     "name": "Santuário Meiji",
     "type": "Natureza",
     "time": "2 h",
     "tip": "A floresta urbana é ótima de manhã."
    },
    {
     "name": "Mercado de Tsukiji",
     "type": "Cultura",
     "time": "2 h",
     "tip": "Chegue com fome e prove os frutos do mar."
    }
   ],
   "food": [
    {
     "name": "Sushi",
     "desc": "Arroz temperado com peixe cru ou frutos do mar."
    },
    {
     "name": "Ramen",
     "desc": "Macarrão em caldo intenso, com carne de porco e ovo."
    },
    {
     "name": "Matcha",
     "desc": "Chá verde em pó, tomado quente ou usado em doces."
    }
   ],
   "budget": {
    "backpacker": 70,
    "comfort": 170,
    "luxury": 450
   }
  },
  "kyoto": {
   "photo": "1493976040374-85c8e12f0c0e",
   "rating": 4.9,
   "description": "Antiga capital imperial por mais de mil anos, Kyoto guarda cerca de 1.600 templos budistas, jardins zen e bairros de casas de madeira onde ainda circulam gueixas.",
   "bestTime": "Fim de março a abril e novembro (folhagem vermelha)",
   "currency": "Iene (JPY)",
   "language": "Japonês",
   "timezone": "UTC+9",
   "tips": {
    "plug": "Tomadas tipo A/B, 100 V.",
    "transit": "Ônibus e metrô. Bicicleta é ótima para o centro.",
    "safety": "Respeite as regras em Gion: não persiga gueixas nem fotografe sem permissão."
   },
   "attractions": [
    {
     "name": "Fushimi Inari (portões vermelhos)",
     "type": "Cultura",
     "time": "2–3 h",
     "tip": "Suba além da primeira seção, onde fica vazio."
    },
    {
     "name": "Kinkaku-ji (Pavilhão Dourado)",
     "type": "História",
     "time": "1 h",
     "tip": "Chegue na abertura para evitar grupos."
    },
    {
     "name": "Floresta de bambu de Arashiyama",
     "type": "Natureza",
     "time": "2 h",
     "tip": "Vá ao amanhecer para fotos sem multidão."
    },
    {
     "name": "Bairro de Gion",
     "type": "Cultura",
     "time": "2 h",
     "tip": "O entardecer é o melhor horário para caminhar."
    }
   ],
   "food": [
    {
     "name": "Kaiseki",
     "desc": "Menu degustação tradicional, com pratos sazonais pequenos."
    },
    {
     "name": "Yudofu",
     "desc": "Tofu cozido em caldo leve, prato típico dos templos."
    },
    {
     "name": "Matcha de Uji",
     "desc": "Chá verde de Uji, região vizinha famosa pela qualidade."
    }
   ],
   "budget": {
    "backpacker": 65,
    "comfort": 160,
    "luxury": 420
   }
  },
  "bangkok": {
   "photo": "1508009603885-50cf7c579365",
   "rating": 4.6,
   "description": "Templos dourados, canais, mercados noturnos e comida de rua incrível. Bangkok é intensa, quente e muito barata para o que oferece.",
   "bestTime": "Novembro a fevereiro (mais seco e ameno)",
   "currency": "Baht (THB)",
   "language": "Tailandês",
   "timezone": "UTC+7",
   "tips": {
    "plug": "Tomadas tipo A/B/C/O, 220 V.",
    "transit": "BTS Skytrain e MRT evitam o trânsito. Barcos no rio Chao Phraya também ajudam.",
    "safety": "Desconfie de ofertas de tuk-tuk \"baratas\" que levam a lojas. Vista-se com respeito nos templos."
   },
   "attractions": [
    {
     "name": "Grande Palácio e Wat Phra Kaew",
     "type": "História",
     "time": "3 h",
     "tip": "Cubra ombros e joelhos. Vá na abertura."
    },
    {
     "name": "Wat Pho (Buda reclinado)",
     "type": "História",
     "time": "1–2 h",
     "tip": "Termine com uma massagem tailandesa na escola ao lado."
    },
    {
     "name": "Mercado de Chatuchak",
     "type": "Cultura",
     "time": "3 h",
     "tip": "Só funciona de sexta a domingo."
    },
    {
     "name": "Passeio de barco pelos canais (khlongs)",
     "type": "Natureza",
     "time": "2 h",
     "tip": "Prefira barcos de cauda longa em horário de fim de tarde."
    }
   ],
   "food": [
    {
     "name": "Pad thai",
     "desc": "Macarrão de arroz salteado com ovo, amendoim e camarão."
    },
    {
     "name": "Tom yum goong",
     "desc": "Sopa picante e azeda de camarão com capim-limão."
    },
    {
     "name": "Mango sticky rice",
     "desc": "Manga fatiada com arroz glutinoso e leite de coco."
    }
   ],
   "budget": {
    "backpacker": 30,
    "comfort": 90,
    "luxury": 300
   }
  },
  "cairo": {
   "photo": "1572252009286-268acec5ca0a",
   "rating": 4.5,
   "description": "Uma metrópole de mais de vinte milhões de pessoas ao lado do Nilo e das pirâmides de Gizé, as únicas Maravilhas do Mundo Antigo ainda de pé.",
   "bestTime": "Outubro a abril",
   "currency": "Libra egípcia (EGP)",
   "language": "Árabe",
   "timezone": "UTC+2 (UTC+3 no verão)",
   "tips": {
    "plug": "Tomadas tipo C/F, 220 V.",
    "transit": "Use apps de transporte e metrô. Negocie o preço antes de entrar em táxis comuns.",
    "safety": "Prefira guias credenciados nos sítios. Vista-se de forma conservadora."
   },
   "attractions": [
    {
     "name": "Pirâmides de Gizé e Esfinge",
     "type": "História",
     "time": "3–4 h",
     "tip": "Vá logo na abertura para evitar calor e filas."
    },
    {
     "name": "Grande Museu Egípcio",
     "type": "Cultura",
     "time": "3–4 h",
     "tip": "Reserve o ingresso online com antecedência."
    },
    {
     "name": "Cairo Islâmico e Khan el-Khalili",
     "type": "Cultura",
     "time": "3 h",
     "tip": "Barganhar faz parte da experiência."
    },
    {
     "name": "Passeio de felucca no Nilo",
     "type": "Natureza",
     "time": "1–2 h",
     "tip": "O pôr do sol é o melhor horário."
    }
   ],
   "food": [
    {
     "name": "Koshari",
     "desc": "Mistura de arroz, lentilha, macarrão e molho de tomate, prato nacional."
    },
    {
     "name": "Ful medames",
     "desc": "Pasta de favas cozidas com azeite e limão, típica do café da manhã."
    },
    {
     "name": "Chá de hibisco (karkadé)",
     "desc": "Bebida avermelhada e refrescante, servida quente ou gelada."
    }
   ],
   "budget": {
    "backpacker": 30,
    "comfort": 80,
    "luxury": 250
   }
  },
  "cidade-do-cabo": {
   "photo": "1580060839134-75a5edca2e99",
   "rating": 4.8,
   "description": "Entre a Table Mountain e dois oceanos, a cidade combina trilhas, vinícolas e praias de pinguins. Poucas capitais têm tanta natureza a minutos do centro.",
   "bestTime": "Novembro a março (verão)",
   "currency": "Rand (ZAR)",
   "language": "Inglês, africâner e xhosa",
   "timezone": "UTC+2",
   "tips": {
    "plug": "Tomadas tipo M/N, 230 V. O adaptador é diferente do europeu.",
    "transit": "Apps de transporte são mais seguros e baratos. Ônibus turístico no centro.",
    "safety": "Evite andar a pé à noite e deixar objetos à vista no carro. Siga orientação local."
   },
   "attractions": [
    {
     "name": "Table Mountain",
     "type": "Natureza",
     "time": "3–4 h",
     "tip": "Confira o clima. O teleférico fecha com vento."
    },
    {
     "name": "Cabo da Boa Esperança",
     "type": "Natureza",
     "time": "1 dia",
     "tip": "Combine com a praia dos pinguins em Boulders."
    },
    {
     "name": "Ilha Robben",
     "type": "História",
     "time": "4 h",
     "tip": "Reserve com antecedência. Prisão onde Mandela ficou."
    },
    {
     "name": "Bo-Kaap",
     "type": "Cultura",
     "time": "1–2 h",
     "tip": "As casas coloridas rendem ótimas fotos de manhã."
    }
   ],
   "food": [
    {
     "name": "Braai",
     "desc": "Churrasco sul-africano, com carnes e linguiça boerewors."
    },
    {
     "name": "Bobotie",
     "desc": "Carne moída temperada com especiarias e gratinada com ovo."
    },
    {
     "name": "Vinhos de Stellenbosch",
     "desc": "Região vinícola próxima, famosa pelo Pinotage."
    }
   ],
   "budget": {
    "backpacker": 40,
    "comfort": 110,
    "luxury": 320
   }
  },
  "marrakech": {
   "photo": "1597212618440-806262de4f6b",
   "rating": 4.6,
   "description": "Uma medina murada, souks labirínticos e riads com pátios internos. Marrakech é sensorial: cheiro de especiarias, cor de terra e o chamado à oração.",
   "bestTime": "Março a maio e setembro a novembro",
   "currency": "Dirham marroquino (MAD)",
   "language": "Árabe e berbere (francês amplamente falado)",
   "timezone": "UTC+1 (UTC+0 durante o Ramadã)",
   "tips": {
    "plug": "Tomadas tipo C/E, 220 V.",
    "transit": "A medina é a pé. Petit-taxis fora dela, sempre combinando o preço ou pedindo taxímetro.",
    "safety": "Negocie nos souks e recuse guias não solicitados. Vista-se com respeito."
   },
   "attractions": [
    {
     "name": "Praça Jemaa el-Fnaa",
     "type": "Cultura",
     "time": "2 h",
     "tip": "Vá no fim da tarde, quando a feira de comida abre."
    },
    {
     "name": "Jardim Majorelle",
     "type": "Natureza",
     "time": "1–2 h",
     "tip": "Compre ingresso antecipado para evitar filas."
    },
    {
     "name": "Palácio Bahia",
     "type": "História",
     "time": "1 h",
     "tip": "Vá logo na abertura, antes dos grupos."
    },
    {
     "name": "Souks da medina",
     "type": "Cultura",
     "time": "3 h",
     "tip": "Comece pelo lado norte e explore sem pressa."
    }
   ],
   "food": [
    {
     "name": "Tagine",
     "desc": "Ensopado lento de carne ou frango com legumes e especiarias, em pote de barro."
    },
    {
     "name": "Couscous",
     "desc": "Sêmola de trigo no vapor com legumes e carne, típico das sextas."
    },
    {
     "name": "Chá de menta",
     "desc": "Chá verde com hortelã e açúcar, servido em sinal de hospitalidade."
    }
   ],
   "budget": {
    "backpacker": 35,
    "comfort": 100,
    "luxury": 300
   }
  },
  "sydney": {
   "photo": "1506973035872-a4ec16b8e8d9",
   "rating": 4.8,
   "description": "Um porto natural cercado de enseadas, com a Ópera e a Harbour Bridge no centro. As praias, como Bondi, ficam a menos de uma hora do centro.",
   "bestTime": "Setembro a novembro e março a maio",
   "currency": "Dólar australiano (AUD)",
   "language": "Inglês",
   "timezone": "UTC+10 (UTC+11 no verão)",
   "tips": {
    "plug": "Tomadas tipo I, 230 V.",
    "transit": "Cartão Opal em trens, ônibus e balsas.",
    "safety": "Use protetor solar sempre e nade entre as bandeiras vermelhas e amarelas."
   },
   "attractions": [
    {
     "name": "Opera House",
     "type": "Cultura",
     "time": "1–2 h",
     "tip": "Faça a visita guiada ou assista a um espetáculo."
    },
    {
     "name": "Harbour Bridge Climb",
     "type": "História",
     "time": "3 h",
     "tip": "Prefira o fim de tarde para ver a cidade acender."
    },
    {
     "name": "Praia de Bondi e trilha costeira",
     "type": "Natureza",
     "time": "3 h",
     "tip": "A trilha Bondi–Coogee tem cerca de 6 km."
    },
    {
     "name": "The Rocks",
     "type": "História",
     "time": "2 h",
     "tip": "O bairro mais antigo tem mercado aos fins de semana."
    }
   ],
   "food": [
    {
     "name": "Meat pie",
     "desc": "Torta de carne moída com molho, lanche australiano clássico."
    },
    {
     "name": "Barramundi",
     "desc": "Peixe local grelhado, comum em restaurantes à beira-mar."
    },
    {
     "name": "Flat white",
     "desc": "Café com leite vaporizado, de origem australiana."
    }
   ],
   "budget": {
    "backpacker": 80,
    "comfort": 200,
    "luxury": 500
   }
  },
  "queenstown": {
   "photo": "1507699622108-4be3abd695ad",
   "rating": 4.8,
   "description": "Cercada pelos Remarkables e pelo lago Wakatipu, é a capital da aventura na Nova Zelândia: bungee jump, esqui, caminhadas e vinícolas.",
   "bestTime": "Dezembro a fevereiro (trilhas); junho a agosto (esqui)",
   "currency": "Dólar neozelandês (NZD)",
   "language": "Inglês e maori",
   "timezone": "UTC+12 (UTC+13 no verão)",
   "tips": {
    "plug": "Tomadas tipo I, 230 V.",
    "transit": "Cidade pequena e fácil a pé. Para passeios, alugue carro ou use tours.",
    "safety": "O clima muda depressa na montanha. Leve camadas e registre trilhas longas."
   },
   "attractions": [
    {
     "name": "Milford Sound",
     "type": "Natureza",
     "time": "1 dia",
     "tip": "Reserve o cruzeiro com antecedência."
    },
    {
     "name": "Bungee jump em Kawarau",
     "type": "Cultura",
     "time": "2 h",
     "tip": "É o local do primeiro bungee comercial do mundo."
    },
    {
     "name": "Trilha Ben Lomond",
     "type": "Natureza",
     "time": "6–8 h",
     "tip": "Comece cedo e leve água e casaco."
    },
    {
     "name": "Arrowtown",
     "type": "História",
     "time": "2 h",
     "tip": "Vila da corrida do ouro, linda no outono."
    }
   ],
   "food": [
    {
     "name": "Fergburger",
     "desc": "Hambúrguer artesanal, famoso pela fila na porta."
    },
    {
     "name": "Cordeiro neozelandês",
     "desc": "Carne criada a pasto, servida assada ou grelhada."
    },
    {
     "name": "Pinot noir de Central Otago",
     "desc": "Vinho tinto leve e frutado da região."
    }
   ],
   "budget": {
    "backpacker": 80,
    "comfort": 200,
    "luxury": 500
   }
  }
 }
};
