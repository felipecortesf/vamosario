/* ════════════════════════════════════════════════════════
   VAMOSARIO PRO — app.js
   i18n · Conversión de moneda · Datos de tours · UI
   ════════════════════════════════════════════════════════ */

/* ─── DATOS DE TOURS ─── */
const TOURS = [
  {
    slug: 'cristo-city',
    folder: 'cristo-city',
    priceBRL: 260,
    oldPriceBRL: null,
    badge: 'popular',
    images: [
      'caption.jpg',
      'DJI_0660_IG-Instagram_new-4_23fed42f-ea30-4af3-a156-d70b43f2445f.webp',
      'Escalera_Seleron.jpeg',
      'images.jpeg',
      'images (1).jpeg',
      'passeio-ao-cristo-redentor-catedral-interior.jpg'
    ],
    es: {
      name: 'Cristo Redentor + City Tour',
      duration: '4 horas',
      category: 'Ciudad',
      shortDesc: 'Ingreso incluido. Sin filas, sin tren. Guía bilingüe + Maracaná, Sambódromo y Catedral.',
      fullDesc: 'Vive la mañana más icónica de Río. Subimos al Corcovado en transfer ejecutivo — sin tren, sin colas — directamente a los pies del Cristo Redentor. Disfruta 45-60 minutos en la cima con tiempo libre para fotos y contemplar las vistas 360° de la ciudad maravillosa. Luego recorremos los puntos más emblemáticos de Río: el exterior del Estadio Maracaná, el Sambódromo (cuna del Carnaval) y la espectacular Catedral Metropolitana por dentro y por fuera. El guía bilingüe estará siempre disponible para contarte la historia de cada lugar y ayudarte a capturar las mejores fotos.',
      includes: ['Ingreso al Cristo Redentor', 'Transfer ejecutivo (sin tren)', 'Guía bilingüe especializado', 'City tour: Maracaná, Sambódromo, Catedral', 'Recogida en hotel (Copacabana/Ipanema/Leme)'],
      waMsg: 'Cristo Redentor + City Tour'
    },
    pt: {
      name: 'Cristo Redentor + City Tour',
      duration: '4 horas',
      category: 'Cidade',
      shortDesc: 'Entrada incluída. Sem filas, sem trem. Guia bilíngue + Maracanã, Sambódromo e Catedral.',
      fullDesc: 'Viva a manhã mais icônica do Rio. Subimos ao Corcovado em transfer executivo — sem trem, sem filas — direto aos pés do Cristo Redentor. Aproveite 45-60 minutos no alto para fotos e contemplar a vista 360° da cidade maravilhosa. Depois percorremos os pontos mais emblemáticos do Rio: o exterior do Maracanã, o Sambódromo e a espetacular Catedral Metropolitana.',
      includes: ['Ingresso ao Cristo Redentor', 'Transfer executivo (sem trem)', 'Guia bilíngue especializado', 'City tour: Maracanã, Sambódromo, Catedral', 'Busca no hotel'],
      waMsg: 'Cristo Redentor + City Tour'
    },
    en: {
      name: 'Christ the Redeemer + City Tour',
      duration: '4 hours',
      category: 'City',
      shortDesc: 'Entrance included. No lines, no train. Bilingual guide + Maracanã, Sambódromo & Cathedral.',
      fullDesc: 'Live the most iconic morning in Rio. We drive up to Corcovado in an executive transfer — no train, no lines — straight to the feet of Christ the Redeemer. Enjoy 45-60 minutes at the summit with free time for photos and 360° views of the Marvelous City. Then we tour Rio\'s most emblematic landmarks: Maracanã Stadium exterior, the Sambódromo (birthplace of Carnival) and the spectacular Metropolitan Cathedral.',
      includes: ['Christ the Redeemer entrance', 'Executive transfer (no train)', 'Specialized bilingual guide', 'City tour: Maracanã, Sambódromo, Cathedral', 'Hotel pickup (Copacabana/Ipanema/Leme)'],
      waMsg: 'Christ the Redeemer + City Tour'
    }
  },
  {
    slug: 'acuario',
    folder: 'aquario',
    priceBRL: 240,
    oldPriceBRL: null,
    badge: null,
    images: ['casal-no-tunel-do-aquario.jpg', 'tunel-aquario.jpg', 'grande-tanque.jpg', 'raia.jpg', 'tubarao-mangona-aquario.jpg', 'images.jpeg'],
    es: {
      name: 'Acuario + Boulevard Olímpico',
      duration: '4 horas',
      category: 'Cultural',
      shortDesc: 'El acuario más grande de Sudamérica: 10.000 animales, túneles submarinos y tiburones.',
      fullDesc: 'Visita el AquaRio, el acuario marino más grande de Sudamérica, con más de 10.000 animales de más de 360 especies. Camina por impresionantes túneles submarinos rodeado de tiburones, rayas y peces gigantes — una experiencia inmersiva para todas las edades. Después, exploramos el Boulevard Olímpico: el espejo de agua del Museo del Mañana, la Praça Mauá y el renovado Puerto Maravilla, donde historia y modernidad se encuentran en el corazón de Río.',
      includes: ['Transporte ida y vuelta', 'Entrada al AquaRio incluida', 'Guía bilingüe acompañante', 'Visita al Boulevard Olímpico', 'Espejo de Agua / Praça Mauá'],
      waMsg: 'Acuario + Boulevard Olímpico'
    },
    pt: {
      name: 'Aquário + Boulevard Olímpico',
      duration: '4 horas',
      category: 'Cultural',
      shortDesc: 'O maior aquário da América do Sul: 10.000 animais, túneis submarinos e tubarões.',
      fullDesc: 'Visite o AquaRio, o maior aquário marinho da América do Sul, com mais de 10.000 animais de mais de 360 espécies. Caminhe por impressionantes túneis submarinos cercado de tubarões, raias e peixes gigantes. Depois, exploramos o Boulevard Olímpico: o espelho d\'água do Museu do Amanhã, a Praça Mauá e o renovado Porto Maravilha.',
      includes: ['Transporte ida e volta', 'Entrada ao AquaRio incluída', 'Guia bilíngue', 'Visita ao Boulevard Olímpico', 'Espelho d\'água / Praça Mauá'],
      waMsg: 'Aquário + Boulevard Olímpico'
    },
    en: {
      name: 'Aquarium + Olympic Boulevard',
      duration: '4 hours',
      category: 'Cultural',
      shortDesc: 'South America\'s largest aquarium: 10,000 animals, underwater tunnels and sharks.',
      fullDesc: 'Visit AquaRio, South America\'s largest marine aquarium, with over 10,000 animals from more than 360 species. Walk through impressive underwater tunnels surrounded by sharks, rays and giant fish — an immersive experience for all ages. Then we explore the Olympic Boulevard: the water mirror of the Museum of Tomorrow, Praça Mauá and the renovated Porto Maravilha.',
      includes: ['Round-trip transport', 'AquaRio entrance included', 'Bilingual guide', 'Olympic Boulevard visit', 'Museum of Tomorrow water mirror'],
      waMsg: 'Aquarium + Olympic Boulevard'
    }
  },
  {
    slug: 'petropolis',
    folder: 'petropolis',
    priceBRL: 210,
    oldPriceBRL: null,
    badge: null,
    images: ['excursion-petropolis-rio-de-janeiro-05.jpg', 'Catedral_de_Petropolis.jpg', 'palacio-quitandinha.jpg', 'centro-historico-de-petropolis.jpg'],
    es: {
      name: 'Petrópolis — La Ciudad Imperial',
      duration: '9 horas',
      category: 'Excursión',
      shortDesc: 'Palacios imperiales, jardines europeos y almuerzo buffet incluido en la sierra de Río.',
      fullDesc: 'Escápate por un día del calor de Río y descubre Petrópolis, el refugio de verano de la familia imperial brasileña. A solo 68 km de Río, esta ciudad encantadora te invita a viajar en el tiempo entre palacios, jardines y calles llenas de historia. Visitamos el Palacio Quitandinha, la majestuosa Catedral Imperial, el centro histórico europeo y los miradores de la sierra. Incluye almuerzo buffet en restaurante local (bebidas y postres no incluidos). Uno de los tours más completos y espectaculares.',
      includes: ['Transporte ida y vuelta', 'Guía bilingüe todo el día', 'Almuerzo buffet incluido', 'Palacio Quitandinha', 'Catedral Imperial de Petrópolis', 'Centro histórico / miradores'],
      waMsg: 'Petrópolis - La Ciudad Imperial'
    },
    pt: {
      name: 'Petrópolis — A Cidade Imperial',
      duration: '9 horas',
      category: 'Excursão',
      shortDesc: 'Palácios imperiais, jardins europeus e almoço buffet incluído na serra fluminense.',
      fullDesc: 'Fuja por um dia do calor do Rio e descubra Petrópolis, o refúgio de verão da família imperial brasileira. A apenas 68 km do Rio, essa cidade encantadora te convida a viajar no tempo entre palácios, jardins e ruas cheias de história. Visitamos o Palácio Quitandinha, a majestosa Catedral Imperial, o centro histórico e os mirantes da serra. Inclui almoço buffet.',
      includes: ['Transporte ida e volta', 'Guia bilíngue o dia todo', 'Almoço buffet incluído', 'Palácio Quitandinha', 'Catedral Imperial de Petrópolis', 'Centro histórico / mirantes'],
      waMsg: 'Petrópolis - A Cidade Imperial'
    },
    en: {
      name: 'Petrópolis — The Imperial City',
      duration: '9 hours',
      category: 'Excursion',
      shortDesc: 'Imperial palaces, European gardens and buffet lunch included in Rio\'s mountains.',
      fullDesc: 'Escape the Rio heat for a day and discover Petrópolis, the summer retreat of the Brazilian imperial family. Just 68 km from Rio, this enchanting city invites you to travel back in time through palaces, gardens and history-filled streets. We visit Quitandinha Palace, the majestic Imperial Cathedral and the European-style historic center. Includes buffet lunch at a local restaurant.',
      includes: ['Round-trip transport', 'Full-day bilingual guide', 'Buffet lunch included', 'Quitandinha Palace', 'Imperial Cathedral of Petrópolis', 'Historic center & viewpoints'],
      waMsg: 'Petropolis - The Imperial City'
    }
  },
  {
    slug: 'buzios-catamaran',
    folder: 'buzios-catamaran',
    priceBRL: 260,
    oldPriceBRL: null,
    badge: null,
    images: ['1.jpg', '2.jpg', '3.jpg', '4.jpg'],
    es: {
      name: 'Búzios en Catamarán Premium',
      duration: 'Día completo',
      category: 'Náutico',
      shortDesc: 'Party boat con DJ y música navegando por las playas paradisíacas de Búzios.',
      fullDesc: 'El paseo más divertido y exclusivo de Búzios: un catamarán premium tipo party boat equipado con DJ, música en vivo y ambiente de fiesta, navegando por las playas más hermosas del litoral fluminense. Sale todos los días con transporte incluido desde Río de Janeiro. La embarcación recorre diferentes playas y calas de aguas turquesas, perfectas para nadar y disfrutar. Una combinación única de naturaleza, diversión y mar que no olvidarás.',
      includes: ['Transporte desde Río (ida y vuelta)', 'Paseo en catamarán premium', 'DJ y música a bordo', 'Paradas en playas para nadar', 'Guía acompañante'],
      waMsg: 'Búzios en Catamarán Premium'
    },
    pt: {
      name: 'Búzios de Catamarã Premium',
      duration: 'Dia completo',
      category: 'Náutico',
      shortDesc: 'Party boat com DJ e música navegando pelas praias paradisíacas de Búzios.',
      fullDesc: 'O passeio mais animado e exclusivo de Búzios: um catamarã premium tipo party boat com DJ, música ao vivo e clima de festa, navegando pelas praias mais bonitas do litoral fluminense. Sai todos os dias com transporte incluído desde o Rio de Janeiro. Paradas em praias de águas turquesas para nadar e aproveitar.',
      includes: ['Transporte desde o Rio (ida e volta)', 'Passeio de catamarã premium', 'DJ e música a bordo', 'Paradas em praias para nadar', 'Guia acompanhante'],
      waMsg: 'Búzios de Catamarã Premium'
    },
    en: {
      name: 'Búzios Premium Catamaran',
      duration: 'Full day',
      category: 'Nautical',
      shortDesc: 'Premium party boat with DJ and music sailing through Búzios\' paradise beaches.',
      fullDesc: 'The most fun and exclusive experience in Búzios: a premium party catamaran with DJ, live music and party vibes, sailing through the most beautiful beaches on the coast. Runs daily with transport included from Rio de Janeiro. Stops at crystal-clear beaches for swimming and enjoying the stunning scenery.',
      includes: ['Round-trip transport from Rio', 'Premium catamaran ride', 'DJ & music on board', 'Beach stops for swimming', 'Accompanying guide'],
      waMsg: 'Buzios Premium Catamaran'
    }
  },
  {
    slug: 'ala-delta',
    folder: 'ala-delta',
    priceBRL: 1000,
    oldPriceBRL: null,
    badge: 'extreme',
    images: ['aladelta1.jpg', 'aladelta2.webp'],
    es: {
      name: 'Ala Delta / Parapente',
      duration: '2 horas aprox.',
      category: 'Aventura extrema',
      shortDesc: 'Vuela sobre Río de Janeiro. 20-25 min de vuelo desde Pedra Bonita. Instructor certificado.',
      fullDesc: 'Prepárate para la experiencia más emocionante de Río: un vuelo en ala delta o parapente desde la famosa rampa de Pedra Bonita, con vistas impresionantes de la selva atlántica, las playas y el océano. Comienzas con una clase previa, luego el despegue desde la cima — y 20-25 minutos de vuelo puro con tu instructor certificado, uno de los mejores de Brasil. Aterrizas directamente en la Playa de São Conrado. Peso máximo para ala delta: 75 kg (si superas ese peso, el vuelo se realiza en parapente — igual de increíble). Opcional: video 360° en 4K del vuelo.',
      includes: ['Instructor certificado', 'Equipo completo (casco, arnés)', '20-25 minutos de vuelo', 'Clase previa al vuelo', 'Video 360° 4K (opcional)'],
      waMsg: 'Ala Delta / Parapente'
    },
    pt: {
      name: 'Asa-Delta / Parapente',
      duration: '2 horas aprox.',
      category: 'Aventura extrema',
      shortDesc: 'Voe sobre o Rio de Janeiro. 20-25 min de voo desde a Pedra Bonita. Instrutor certificado.',
      fullDesc: 'Prepare-se para a experiência mais emocionante do Rio: um voo de asa-delta ou parapente desde a famosa rampa da Pedra Bonita, com vistas impressionantes da Mata Atlântica, praias e oceano. Começa com uma aula prévia, depois a decolagem do cume — e 20-25 minutos de voo puro com seu instrutor certificado. Pousa direto na Praia de São Conrado. Peso máximo asa-delta: 75 kg.',
      includes: ['Instrutor certificado', 'Equipamento completo', '20-25 minutos de voo', 'Aula antes do voo', 'Vídeo 360° 4K (opcional)'],
      waMsg: 'Asa-Delta / Parapente'
    },
    en: {
      name: 'Hang Gliding / Paragliding',
      duration: '~2 hours',
      category: 'Extreme adventure',
      shortDesc: 'Fly over Rio de Janeiro. 20-25 min flight from Pedra Bonita. Certified instructor.',
      fullDesc: 'Get ready for the most thrilling experience in Rio: a hang gliding or paragliding flight from the famous Pedra Bonita ramp, with breathtaking views of the Atlantic rainforest, beaches and ocean. Starts with a pre-flight class, then takeoff from the summit — and 20-25 minutes of pure flight with your certified instructor, one of the best in Brazil. You land directly on São Conrado Beach. Max weight for hang gliding: 75 kg (over that, it\'s paragliding — equally amazing). Optional: 4K 360° video.',
      includes: ['Certified instructor', 'Full equipment (helmet, harness)', '20-25 minute flight', 'Pre-flight class', '4K 360° video (optional)'],
      waMsg: 'Hang Gliding / Paragliding'
    }
  },
  {
    slug: 'pedra-telegrafo',
    folder: 'pedra-telegrafo',
    priceBRL: 210,
    oldPriceBRL: 230,
    badge: 'promo',
    images: ['pedra.jpg', 'pedra2.jpg', 'pedra3.jpeg', 'pedra4.jpg'],
    es: {
      name: 'Pedra do Telégrafo',
      duration: '3 horas',
      category: 'Trekking',
      shortDesc: 'La foto más épica de Río: mirador natural con vistas a Grumari, Prainha y Barra da Tijuca.',
      fullDesc: 'La Pedra do Telégrafo se ha vuelto mundialmente famosa por sus fotos únicas en el mirador con vista al mar — y por la belleza inigualable de su paisaje. Un trekking de 1.500 metros (ida) hasta un mirador espectacular desde donde se ven las playas más salvajes de Río: Grumari, Prainha, Recreio dos Bandeirantes, Barra da Tijuca y São Conrado. Incluye transporte ejecutivo con aire acondicionado y guía bilingüe especializado. Recomendamos llevar agua, protector solar, repelente y calzado deportivo.',
      includes: ['Transporte ejecutivo A/C', 'Guía bilingüe especializado', 'Trekking 1.500 m a la cima', 'Vistas a Grumari, Prainha, Barra', 'Fotos épicas garantizadas'],
      waMsg: 'Pedra do Telégrafo'
    },
    pt: {
      name: 'Pedra do Telégrafo',
      duration: '3 horas',
      category: 'Trilha',
      shortDesc: 'A foto mais épica do Rio: mirante natural com vistas para Grumari, Prainha e Barra da Tijuca.',
      fullDesc: 'A Pedra do Telégrafo ficou mundialmente famosa pelas fotos únicas no mirante com vista para o mar. Uma trilha de 1.500 metros até um mirante espetacular com vistas para as praias mais selvagens do Rio: Grumari, Prainha, Recreio dos Bandeirantes, Barra da Tijuca e São Conrado. Inclui transporte executivo com ar condicionado e guia bilíngue.',
      includes: ['Transporte executivo A/C', 'Guia bilíngue', 'Trilha 1.500 m até o cume', 'Vistas para Grumari, Prainha, Barra', 'Fotos épicas garantidas'],
      waMsg: 'Pedra do Telégrafo'
    },
    en: {
      name: 'Pedra do Telégrafo',
      duration: '3 hours',
      category: 'Trekking',
      shortDesc: 'Rio\'s most epic photo spot: natural viewpoint with views of Grumari, Prainha and Barra.',
      fullDesc: 'Pedra do Telégrafo has become world-famous for its unique viewpoint photos overlooking the sea. A 1,500-meter trek to a spectacular viewpoint with views of Rio\'s wildest beaches: Grumari, Prainha, Recreio dos Bandeirantes, Barra da Tijuca and São Conrado. Includes air-conditioned executive transport and specialized bilingual guide. Bring water, sunscreen, repellent and sports shoes.',
      includes: ['A/C executive transport', 'Specialized bilingual guide', '1,500m trek to summit', 'Views of Grumari, Prainha, Barra', 'Epic photos guaranteed'],
      waMsg: 'Pedra do Telegrafó'
    }
  },
  {
    slug: 'favela-tavares-bastos',
    folder: 'favela-tavares-bastos',
    priceBRL: 400,
    oldPriceBRL: 450,
    badge: 'promo',
    images: ['tavares.jpeg', 'tavares2.jpg', 'tavares3.jpg'],
    es: {
      name: 'Favela Tavares Bastos',
      duration: '3 horas',
      category: 'Cultural / Fútbol',
      shortDesc: 'Juega en el Campo Pelé, explora murales únicos y vistas a la Bahía de Botafogo.',
      fullDesc: 'Descubre una de las favelas más tranquilas, auténticas y sorprendentes de la Zona Sur. Nos encontramos en el histórico Parque do Catete y subimos a la comunidad de Tavares Bastos — conocida por su ambiente pacífico, presencia policial permanente y gran tradición artística. La primera parada es el Campo Pelé: una cancha de pasto sintético con vista única a la comunidad, donde puedes patear tiros libres y disfrutar del ambiente. Después recorremos callejones con murales que reflejan la identidad local, y visitamos miradores naturales con vistas únicas a la Bahía de Botafogo y el Pan de Azúcar.',
      includes: ['Guía bilingüe + guías locales', 'Subida en moto/vehículo', 'Campo Pelé (fútbol, balón incluido)', 'Recorrido por murales', 'Miradores: Bahía de Botafogo y Pão de Açúcar'],
      waMsg: 'Tour Favela Tavares Bastos'
    },
    pt: {
      name: 'Favela Tavares Bastos',
      duration: '3 horas',
      category: 'Cultural / Futebol',
      shortDesc: 'Jogue no Campo Pelé, explore murais únicos e vistas para a Baía de Botafogo.',
      fullDesc: 'Descubra uma das favelas mais tranquilas, autênticas e surpreendentes da Zona Sul. Nos encontramos no histórico Parque do Catete e subimos à comunidade de Tavares Bastos. A primeira parada é o Campo Pelé, com vista única para a comunidade. Depois percorremos vielas com murais e visitamos mirantes com vistas para a Baía de Botafogo e o Pão de Açúcar.',
      includes: ['Guia bilíngue + guias locais', 'Subida de moto/veículo', 'Campo Pelé (futebol, bola incluída)', 'Percurso pelos murais', 'Mirantes: Baía de Botafogo e Pão de Açúcar'],
      waMsg: 'Tour Favela Tavares Bastos'
    },
    en: {
      name: 'Favela Tavares Bastos',
      duration: '3 hours',
      category: 'Cultural / Football',
      shortDesc: 'Play at Campo Pelé, explore unique murals and views of Botafogo Bay.',
      fullDesc: 'Discover one of Rio\'s most peaceful and authentic favelas in the South Zone. We meet at the historic Parque do Catete and ride up to Tavares Bastos community — known for its peaceful atmosphere, permanent police presence and strong artistic tradition. First stop: Campo Pelé, a synthetic grass pitch with unique views of the community. Then we explore alleys filled with murals and visit natural viewpoints with stunning views of Botafogo Bay and Sugarloaf Mountain.',
      includes: ['Bilingual + local guides', 'Motorbike/vehicle ride up', 'Campo Pelé (football, ball included)', 'Mural street tour', 'Viewpoints: Botafogo Bay & Sugarloaf'],
      waMsg: 'Tour Favela Tavares Bastos'
    }
  },
  {
    slug: 'ensayos-escuela-de-samba',
    folder: 'ensayos-escuela-de-samba',
    priceBRL: 160,
    oldPriceBRL: 200,
    badge: 'promo',
    images: ['ensaio-tecnico-riotur1-1.jpg', 'ensaio-tecnico-riotur1-14.jpg', 'ensaio-tecnico-riotur1-13.webp', 'ensaio-tecnico-riotur12.webp'],
    es: {
      name: 'Ensayo Escuela de Samba',
      duration: 'Noche',
      category: 'Carnaval',
      shortDesc: 'Los ensayos oficiales del Carnaval de Río: batería en vivo, samba-enredo y baile auténtico.',
      fullDesc: 'Vive el Carnaval de Río de verdad — no el show turístico, sino los ensayos oficiales de las escuelas de samba donde locales y visitantes se reúnen para cantar, bailar y sentir la energía real del samba. Batería en vivo, samba-enredo, alegría y ambiente 100% local. Transportamos hasta las sedes de escuelas históricas como Estácio de Sá y Paraíso do Tuiuti. La noche de lunes ofrece dos escuelas en una misma noche. Las bebidas, comidas y mesas no están incluidas pero están disponibles en el local.',
      includes: ['Transporte ida y vuelta', 'Guía bilingüe', 'Asistencia y orientación en el lugar', 'Batería en vivo', 'Ambiente local y auténtico'],
      waMsg: 'Ensayo Escuela de Samba'
    },
    pt: {
      name: 'Ensaio da Escola de Samba',
      duration: 'Noite',
      category: 'Carnaval',
      shortDesc: 'Os ensaios oficiais do Carnaval do Rio: bateria ao vivo, samba-enredo e dança autêntica.',
      fullDesc: 'Viva o Carnaval do Rio de verdade — os ensaios oficiais das escolas de samba onde locais e visitantes se reúnem para cantar, dançar e sentir a energia real do samba. Bateria ao vivo, samba-enredo e alegria 100% local. Transporte até sedes de escolas históricas como Estácio de Sá e Paraíso do Tuiuti.',
      includes: ['Transporte ida e volta', 'Guia bilíngue', 'Assistência e orientação no local', 'Bateria ao vivo', 'Ambiente local e autêntico'],
      waMsg: 'Ensaio da Escola de Samba'
    },
    en: {
      name: 'Samba School Rehearsal',
      duration: 'Evening',
      category: 'Carnival',
      shortDesc: 'Rio Carnival official rehearsals: live drums, samba-enredo and authentic dancing.',
      fullDesc: 'Experience Rio\'s Carnival for real — not the tourist show, but the official samba school rehearsals where locals and visitors gather to sing, dance and feel the real energy of samba. Live drums, samba-enredo and 100% local atmosphere. We transport you to legendary schools like Estácio de Sá and Paraíso do Tuiuti.',
      includes: ['Round-trip transport', 'Bilingual guide', 'On-site assistance', 'Live drums & samba', 'Authentic local atmosphere'],
      waMsg: 'Samba School Rehearsal'
    }
  },
  {
    slug: 'stand-up-paddle',
    folder: 'stand-up-paddle',
    priceBRL: 200,
    oldPriceBRL: 280,
    badge: 'promo',
    images: ['stand.jpg', 'stand2.jpg', 'stand3.webp', 'stand4.png'],
    es: {
      name: 'Stand Up Paddle — Amanecer',
      duration: '1.5 horas',
      category: 'Deporte acuático',
      shortDesc: 'Rema al amanecer en Copacabana. Máximo 15 personas, instructor con 10+ años de experiencia.',
      fullDesc: 'Sal a remar al amanecer en la playa más famosa del mundo: Copacabana. Con más de 10 años de experiencia, nuestra escuela trabaja con grupos de máximo 15 personas para garantizar atención personalizada, seguridad y las mejores fotos y videos de tu experiencia. El instructor da una clase antes de entrar al agua y te acompaña durante toda la actividad. Chaleco salvavidas incluido para quien no sepa nadar. Punto de encuentro: estatua de Carlos Drummond de Andrade, puesto 6 de Copacabana, entre las 4:00 y 4:15 AM. Hay lugar seguro en la playa para dejar tus pertenencias.',
      includes: ['Instructor con +10 años experiencia', 'Grupos máximo 15 personas', 'Chaleco salvavidas incluido', 'Fotos y videos durante la actividad', 'Lugar seguro para pertenencias'],
      waMsg: 'Stand Up Paddle - Amanecer'
    },
    pt: {
      name: 'Stand Up Paddle — Amanhecer',
      duration: '1,5 horas',
      category: 'Esporte aquático',
      shortDesc: 'Pague de SUP ao amanhecer em Copacabana. Máximo 15 pessoas, instrutor com +10 anos.',
      fullDesc: 'Saia para remar ao amanhecer na praia mais famosa do mundo: Copacabana. Com mais de 10 anos de experiência, trabalhamos com grupos de no máximo 15 pessoas para garantir atenção personalizada e segurança. O instrutor dá uma aula antes de entrar na água. Colete salva-vidas incluído. Ponto de encontro: estátua de Carlos Drummond de Andrade, posto 6 de Copacabana, entre 4:00 e 4:15h.',
      includes: ['Instrutor com +10 anos experiência', 'Grupos máximo 15 pessoas', 'Colete salva-vidas incluído', 'Fotos e vídeos durante a atividade', 'Local seguro para pertences'],
      waMsg: 'Stand Up Paddle - Amanhecer'
    },
    en: {
      name: 'Stand Up Paddle — Sunrise',
      duration: '1.5 hours',
      category: 'Water sport',
      shortDesc: 'Paddle at sunrise in Copacabana. Max 15 people, instructor with 10+ years experience.',
      fullDesc: 'Paddle at sunrise on the world\'s most famous beach: Copacabana. With over 10 years of experience, we work in groups of maximum 15 people for personalized attention, safety and the best photos and videos. The instructor gives a class before entering the water. Life jacket included for non-swimmers. Meeting point: Carlos Drummond de Andrade statue, post 6 Copacabana, between 4:00-4:15 AM.',
      includes: ['Instructor with 10+ years experience', 'Max 15 people per group', 'Life jacket included', 'Photos & videos during activity', 'Secure storage for belongings'],
      waMsg: 'Stand Up Paddle - Sunrise'
    }
  },
  {
    slug: 'dia-en-rio',
    folder: 'dia-en-rio',
    priceBRL: 440,
    oldPriceBRL: 460,
    badge: 'popular',
    images: ['caption.jpg', 'pandeazucarc.jpg', 'pandeazucarc2.jpg', 'passeio-ao-cristo-redentor-catedral-interior.jpg', 'DJI_0660_IG-Instagram_new-4_23fed42f-ea30-4af3-a156-d70b43f2445f.webp', 'Escalera_Seleron.jpeg'],
    es: {
      name: 'Día en Río — Tour Completo',
      duration: 'Día completo',
      category: 'Tour integral',
      shortDesc: 'El tour más completo de Río: Cristo, Pão de Açúcar, playas, Maracaná y los barrios más icónicos.',
      fullDesc: 'El tour más completo de Río de Janeiro en un solo día: comenzamos recogiendo en tu hotel desde las 8:00 AM y recorremos los principales atractivos de la ciudad con comodidad, organización y sin perder tiempo en filas. Visitamos el Cristo Redentor, el Pan de Azúcar (subida en teleférico), las playas de Copacabana e Ipanema, el Maracaná, el Sambódromo, la Catedral Metropolitana, el barrio bohemio de Santa Teresa y la Escadaria Selarón. Un día que cubre todo lo que Río tiene para ofrecer.',
      includes: ['Recogida en hotel (Copacabana/Ipanema/Leme)', 'Transporte ejecutivo A/C todo el día', 'Guía bilingüe especializado', 'Cristo Redentor + Pão de Açúcar', 'Playas, Maracaná, Sambódromo, Catedral', 'Escadaria Selarón / Santa Teresa'],
      waMsg: 'Día en Río - Tour Completo'
    },
    pt: {
      name: 'Dia no Rio — Tour Completo',
      duration: 'Dia completo',
      category: 'Tour completo',
      shortDesc: 'O tour mais completo do Rio: Cristo, Pão de Açúcar, praias, Maracanã e bairros icônicos.',
      fullDesc: 'O tour mais completo do Rio de Janeiro em um único dia. Buscamos no hotel a partir das 8:00h e percorremos os principais atrativos: Cristo Redentor, Pão de Açúcar (subida de bondinho), praias de Copacabana e Ipanema, Maracanã, Sambódromo, Catedral Metropolitana, Santa Teresa e a Escadaria Selarón.',
      includes: ['Busca no hotel', 'Transporte executivo A/C o dia todo', 'Guia bilíngue especializado', 'Cristo Redentor + Pão de Açúcar', 'Praias, Maracanã, Sambódromo, Catedral', 'Escadaria Selarón / Santa Teresa'],
      waMsg: 'Dia no Rio - Tour Completo'
    },
    en: {
      name: 'Day in Rio — Full Tour',
      duration: 'Full day',
      category: 'Complete tour',
      shortDesc: 'Rio\'s most complete tour: Christ, Sugarloaf, beaches, Maracanã and the most iconic neighborhoods.',
      fullDesc: 'Rio de Janeiro\'s most complete tour in a single day. We pick you up at your hotel from 8:00 AM and cover all major attractions: Christ the Redeemer, Sugarloaf Mountain (cable car), Copacabana and Ipanema beaches, Maracanã, Sambódromo, Metropolitan Cathedral, bohemian Santa Teresa and the Selarón Stairway.',
      includes: ['Hotel pickup (Copacabana/Ipanema/Leme)', 'A/C executive transport all day', 'Specialized bilingual guide', 'Christ the Redeemer + Sugarloaf', 'Beaches, Maracanã, Sambódromo, Cathedral', 'Selarón Stairway / Santa Teresa'],
      waMsg: 'Day in Rio - Full Tour'
    }
  },
  {
    slug: 'arraial-do-cabo',
    folder: 'arraial-do-cabo',
    priceBRL: 230,
    oldPriceBRL: 260,
    badge: 'promo',
    images: ['arraial1.jpg', 'arraial2.jpg', 'arraial3.jpg', 'arraial4.jpg'],
    es: {
      name: 'Arraial do Cabo',
      duration: 'Día completo',
      category: 'Playa / Excursión',
      shortDesc: 'Las playas más cristalinas de Brasil. Aguas turquesas, arena blanca y paseo en barco.',
      fullDesc: 'Arraial do Cabo es reconocido por tener algunas de las aguas más transparentes de Brasil, con tonos que van del azul claro al turquesa intenso. Un destino ideal para quienes buscan playas limpias, naturaleza protegida y una experiencia de mar inolvidable. Salimos desde Copacabana, Ipanema, Leblon o Leme con transporte cómodo y air conditioning. Incluye paseo en barco por las calas y playas más espectaculares. Te dejamos en el mismo punto de recogida al regresar.',
      includes: ['Transporte A/C desde Copacabana/Ipanema', 'Paseo en barco incluido', 'Guía acompañante', 'Paradas en playas para nadar', 'Regreso al punto de recogida'],
      waMsg: 'Arraial do Cabo'
    },
    pt: {
      name: 'Arraial do Cabo',
      duration: 'Dia completo',
      category: 'Praia / Excursão',
      shortDesc: 'As praias mais cristalinas do Brasil. Águas turquesas, areia branca e passeio de barco.',
      fullDesc: 'Arraial do Cabo é reconhecido por ter algumas das águas mais transparentes do Brasil, com tons que vão do azul claro ao turquesa intenso. Saímos desde Copacabana, Ipanema, Leblon ou Leme com transporte confortável. Inclui passeio de barco pelas enseadas e praias mais espetaculares.',
      includes: ['Transporte A/C desde Copacabana/Ipanema', 'Passeio de barco incluído', 'Guia acompanhante', 'Paradas em praias para nadar', 'Retorno ao ponto de encontro'],
      waMsg: 'Arraial do Cabo'
    },
    en: {
      name: 'Arraial do Cabo',
      duration: 'Full day',
      category: 'Beach / Excursion',
      shortDesc: 'Brazil\'s most crystal-clear beaches. Turquoise waters, white sand and a boat ride.',
      fullDesc: 'Arraial do Cabo is known for having some of Brazil\'s most transparent waters, with shades ranging from light blue to intense turquoise. A perfect destination for those seeking clean beaches, protected nature and an unforgettable sea experience. We depart from Copacabana, Ipanema, Leblon or Leme. Includes a boat tour around the most spectacular coves and beaches.',
      includes: ['A/C transport from Copacabana/Ipanema', 'Boat tour included', 'Accompanying guide', 'Beach stops for swimming', 'Return to pickup point'],
      waMsg: 'Arraial do Cabo'
    }
  },
  {
    slug: 'favela-rocinha',
    folder: 'favela-rocinha',
    priceBRL: 160,
    oldPriceBRL: 180,
    badge: 'promo',
    images: ['rocinha1.jpg', 'rocinha2.jpeg', 'rocinha14.jpg'],
    es: {
      name: 'Tour Favela Rocinha',
      duration: '3 horas',
      category: 'Cultural',
      shortDesc: 'La favela más grande de América Latina: moto + caminata, capoeira en vivo y miradores épicos.',
      fullDesc: 'Tour por la favela más grande de América Latina: una experiencia auténtica, cultural y segura en el corazón de Río. Te recogemos en tu hotel (Copacabana, Ipanema o Leme) o el punto de encuentro del Centro. Un guía trilingüe te lleva hasta la comunidad de Rocinha, donde nos encontramos con guías locales. El tour combina: 30% paseo en moto + 70% caminata por callejones y murales artísticos. Incluye show de capoeira en vivo, tocata de samba y visita a los miradores más impresionantes con vistas únicas a la Zona Sur de Río.',
      includes: ['Recogida en hotel', 'Guía trilingüe + guías locales', '30% moto + 70% caminata', 'Show de capoeira en vivo', 'Samba en vivo', 'Miradores Zona Sur de Río'],
      waMsg: 'Tour Favela Rocinha'
    },
    pt: {
      name: 'Tour Favela Rocinha',
      duration: '3 horas',
      category: 'Cultural',
      shortDesc: 'A maior favela da América Latina: moto + caminhada, capoeira ao vivo e mirantes épicos.',
      fullDesc: 'Tour pela maior favela da América Latina: uma experiência autêntica, cultural e segura no coração do Rio. Um guia trilíngue leva até a comunidade de Rocinha, onde nos encontramos com guias locais. 30% passeio de moto + 70% caminhada por vielas e murais artísticos. Inclui show de capoeira ao vivo, tocata de samba e mirantes com vistas para a Zona Sul do Rio.',
      includes: ['Busca no hotel', 'Guia trilíngue + guias locais', '30% moto + 70% caminhada', 'Show de capoeira ao vivo', 'Samba ao vivo', 'Mirantes Zona Sul do Rio'],
      waMsg: 'Tour Favela Rocinha'
    },
    en: {
      name: 'Favela Rocinha Tour',
      duration: '3 hours',
      category: 'Cultural',
      shortDesc: 'Latin America\'s largest favela: motorbike + walk, live capoeira and epic viewpoints.',
      fullDesc: 'Tour through Latin America\'s largest favela: an authentic, cultural and safe experience in the heart of Rio. A trilingual guide takes you to Rocinha community, where we meet local guides. The tour combines 30% motorbike ride + 70% walking tour through alleys and murals. Includes live capoeira show, live samba and viewpoints with unique views over Rio\'s South Zone.',
      includes: ['Hotel pickup', 'Trilingual + local guides', '30% motorbike + 70% walking', 'Live capoeira show', 'Live samba', 'South Zone viewpoints'],
      waMsg: 'Favela Rocinha Tour'
    }
  },
  {
    slug: 'angra-dos-reis',
    folder: 'angra-dos-reis',
    priceBRL: 230,
    oldPriceBRL: 260,
    badge: 'promo',
    images: ['angra1.jpg', 'angra2.jpg', 'angra3.webp', 'angra4.jpg'],
    es: {
      name: 'Angra dos Reis & Ilha Grande',
      duration: 'Día completo',
      category: 'Playa / Islas',
      shortDesc: '365 islas, aguas cristalinas y paisajes de postal. Paseo en barco por la Costa Verde.',
      fullDesc: 'Angra dos Reis — un paraíso natural con 365 islas, aguas cristalinas y paisajes de postal. Vive uno de los paseos más lindos de Brasil. Salimos entre 7:00 y 8:00 AM desde Copacabana, Ipanema, Leblon o Leme (recogida directa en tu hotel). El tour incluye transfer ejecutivo o bus semicama con aire acondicionado, y un magnífico paseo en barco por las islas, calas y aguas turquesas de la Costa Verde. Regresamos por la tarde al punto de recogida.',
      includes: ['Transfer ejecutivo/bus A/C desde Río', 'Paseo en barco incluido', 'Visita a islas y playas', 'Guía acompañante', 'Recogida directa en hotel'],
      waMsg: 'Angra dos Reis & Ilha Grande'
    },
    pt: {
      name: 'Angra dos Reis & Ilha Grande',
      duration: 'Dia completo',
      category: 'Praia / Ilhas',
      shortDesc: '365 ilhas, águas cristalinas e paisagens de postal. Passeio de barco pela Costa Verde.',
      fullDesc: 'Angra dos Reis — um paraíso natural com 365 ilhas, águas cristalinas e paisagens de postal. Saímos entre 7:00 e 8:00h de Copacabana, Ipanema, Leblon ou Leme (busca no hotel). Inclui transfer executivo com A/C e um lindo passeio de barco pelas ilhas e praias da Costa Verde.',
      includes: ['Transfer executivo/ônibus A/C desde o Rio', 'Passeio de barco incluído', 'Visita a ilhas e praias', 'Guia acompanhante', 'Busca no hotel'],
      waMsg: 'Angra dos Reis & Ilha Grande'
    },
    en: {
      name: 'Angra dos Reis & Ilha Grande',
      duration: 'Full day',
      category: 'Beach / Islands',
      shortDesc: '365 islands, crystal-clear waters and postcard scenery. Boat trip along the Green Coast.',
      fullDesc: 'Angra dos Reis — a natural paradise with 365 islands, crystal-clear waters and postcard scenery. One of Brazil\'s most beautiful day trips. Departures between 7:00-8:00 AM from Copacabana, Ipanema, Leblon or Leme (direct hotel pickup). Includes A/C executive transport and a magnificent boat trip through the islands and turquoise waters of the Green Coast.',
      includes: ['A/C executive transport from Rio', 'Boat trip included', 'Island & beach visits', 'Accompanying guide', 'Direct hotel pickup'],
      waMsg: 'Angra dos Reis & Ilha Grande'
    }
  },
  {
    slug: 'futbol-maracana',
    folder: 'futbol-maracana',
    priceBRL: null,
    oldPriceBRL: null,
    badge: 'nuevo',
    images: ['36.jpg', '4f.jpg', 'mapa-maracana-2.jpg', 'fanaticos-del-flamengo-de-maracana-rio-janeiro-brazil-octubre-estadio-maracana-lleno-antes-partido-vs-corinthians-para-la-final-259492944.webp'],
    es: {
      name: 'Fútbol en Brasil — Maracaná',
      duration: 'Según partido',
      category: 'Fútbol',
      shortDesc: 'Vive la pasión del fútbol brasileño en el estadio más famoso del mundo. Precios según partido.',
      fullDesc: '¡Vive la pasión del fútbol brasileño en el estadio más famoso del mundo! Te llevamos al Estadio Maracaná para presenciar los mejores encuentros del Brasileirão 2026, Copa Libertadores y clásicos regionales. Cobertura de todos los partidos de local de Flamengo y Fluminense. Los precios varían según la importancia del encuentro (clásicos, eliminatorias o liga) y el sector elegido dentro del estadio. Traslado en vehículo ejecutivo, recogida en la puerta de tu hotel.',
      includes: ['Transfer ejecutivo ida y vuelta', 'Recogida en hotel', 'Asientos en sector seleccionado', 'Guía acompañante', 'Consultar precio por partido'],
      waMsg: 'Fútbol en el Maracaná'
    },
    pt: {
      name: 'Futebol no Maracanã',
      duration: 'Conforme o jogo',
      category: 'Futebol',
      shortDesc: 'Viva a paixão do futebol brasileiro no estádio mais famoso do mundo. Preços conforme o jogo.',
      fullDesc: 'Viva a paixão do futebol brasileiro no estádio mais famoso do mundo! Levamos você ao Maracanã para os melhores jogos do Brasileirão 2026, Copa Libertadores e clássicos regionais. Cobertura de todos os jogos em casa do Flamengo e Fluminense. Preços variam conforme a importância da partida e o setor escolhido.',
      includes: ['Transfer executivo ida e volta', 'Busca no hotel', 'Assentos em setor selecionado', 'Guia acompanhante', 'Consultar preço por jogo'],
      waMsg: 'Futebol no Maracanã'
    },
    en: {
      name: 'Football at Maracanã',
      duration: 'Match duration',
      category: 'Football',
      shortDesc: 'Experience Brazilian football passion at the world\'s most famous stadium. Price varies by match.',
      fullDesc: 'Experience the passion of Brazilian football at the world\'s most famous stadium! We take you to Maracanã for the best matches of Brasileirão 2026, Copa Libertadores and regional derbies. Coverage of all Flamengo and Fluminense home matches. Prices vary by match importance and stadium sector.',
      includes: ['Round-trip executive transfer', 'Hotel pickup', 'Seats in selected sector', 'Accompanying guide', 'Price varies by match — ask via WhatsApp'],
      waMsg: 'Football at Maracana'
    }
  }
];

/* ─── STRINGS DE INTERFAZ ─── */
const STRINGS = {
  es: {
    navTours: 'Tours',
    navAbout: 'Nosotros',
    navTestimonials: 'Opiniones',
    navContact: 'Contacto',
    navBlog: 'Blog',
    navBook: 'Reservar',
    heroBadge: '🇧🇷 Guías en español · Río de Janeiro',
    heroTitle: 'Vive Río<br><em>al máximo</em>',
    heroSub: 'Tours exclusivos con guías latinoamericanos en Río de Janeiro. Experiencias únicas, seguras y en tu idioma.',
    heroCta1: 'Ver todos los tours',
    heroCta2: 'WhatsApp',
    heroStat1: 'Viajeros felices',
    heroStat2: 'Tours disponibles',
    heroStat3: 'Calificación',
    toursTag: 'Nuestros tours',
    toursTitle: 'Tours &amp; Paseos<br><em>en Río de Janeiro</em>',
    toursSub: 'Cada experiencia está diseñada para que descubras Río de forma auténtica, segura y en tu idioma.',
    toursViewAll: 'Consultar disponibilidad',
    perPerson: 'por persona',
    bookBtn: 'Reservar',
    viewMore: 'Ver tour',
    priceFrom: 'Desde',
    oldPrice: 'Antes',
    savings: 'ahorras',
    consultWA: 'Consultar por WhatsApp',
    badgeLabels: { popular: 'Más popular', promo: 'Oferta', nuevo: 'Novedad', extreme: 'Adrenalina' },
    whyTag: 'Por qué elegirnos',
    whyTitle: 'La experiencia<br><em>Vamosario</em>',
    whyItems: [
      { icon: '🗣️', title: 'Guías en español', desc: 'Latinoamericanos viviendo en Río. Sin barreras de idioma, con toda la pasión carioca.' },
      { icon: '🛡️', title: 'Seguridad garantizada', desc: 'Conocemos cada rincón de la ciudad. Solo lugares verificados y rutas seguras.' },
      { icon: '📸', title: 'Fotos increíbles', desc: 'Te llevamos a los mejores encuadres que no encuentras en ninguna guía turística.' },
      { icon: '✨', title: 'Grupos pequeños', desc: 'Atención personalizada. Tours privados disponibles para vivir Río a tu ritmo.' }
    ],
    testiTag: 'Testimonios',
    testiTitle: 'Lo que dicen nuestros<br><em>viajeros</em>',
    ctaTitle: '¿Listo para vivir Río?',
    ctaSub: 'Escríbenos ahora y armamos el tour perfecto para ti.',
    ctaBtn1: 'Escribir al WhatsApp',
    ctaBtn2: 'Ver todos los tours',
    footerDesc: 'Tours exclusivos en Río de Janeiro con guías en español. Vivimos la ciudad para que vos la disfrutes al máximo.',
    footerTours: 'Tours',
    footerCompany: 'Compañía',
    footerLegal: 'Legal',
    footerAbout: 'Sobre nosotros',
    footerTestimonials: 'Opiniones',
    footerContact: 'Contacto',
    footerPrivacy: 'Política de privacidad',
    footerDataDel: 'Eliminación de datos',
    footerCopy: '© 2025 Vamosario — Vamos a Río. Todos los derechos reservados.',
    // Tour page strings
    tourIncludes: 'Incluye',
    tourDescription: 'Descripción del tour',
    tourGallery: 'Galería de fotos',
    tourBookNow: 'Reservar por WhatsApp',
    tourAskWA: 'Consultar por WhatsApp',
    tourBackHome: '← Volver a todos los tours',
    perPersonLabel: 'por persona',
    marqueeTexts: [
      '🌴 Tours en Río de Janeiro',
      '🗣️ Guías en Español',
      '🏖️ Cristo Redentor',
      '⛰️ Pão de Açúcar',
      '🪂 Ala Delta',
      '🎭 Samba & Carnaval',
      '🚤 Búzios en Catamarán',
      '🏟️ Maracaná',
      '🌊 Arraial do Cabo',
      '🌿 Favela Rocinha',
      '🏄 Stand Up Paddle',
      '🏰 Petrópolis',
      '⚽ Fútbol Brasileño',
    ],
  },
  pt: {
    navTours: 'Passeios',
    navAbout: 'Sobre nós',
    navTestimonials: 'Opiniões',
    navContact: 'Contato',
    navBlog: 'Blog',
    navBook: 'Reservar',
    heroBadge: '🇧🇷 Guias em espanhol · Rio de Janeiro',
    heroTitle: 'Viva o Rio<br><em>ao máximo</em>',
    heroSub: 'Passeios exclusivos com guias latino-americanos no Rio de Janeiro. Experiências únicas, seguras e no seu idioma.',
    heroCta1: 'Ver todos os passeios',
    heroCta2: 'WhatsApp',
    heroStat1: 'Viajantes felizes',
    heroStat2: 'Passeios disponíveis',
    heroStat3: 'Avaliação',
    toursTag: 'Nossos passeios',
    toursTitle: 'Passeios &amp; Tours<br><em>no Rio de Janeiro</em>',
    toursSub: 'Cada experiência foi pensada para você descobrir o Rio de forma autêntica, segura e no seu idioma.',
    toursViewAll: 'Consultar disponibilidade',
    perPerson: 'por pessoa',
    bookBtn: 'Reservar',
    viewMore: 'Ver passeio',
    priceFrom: 'A partir de',
    oldPrice: 'Antes',
    savings: 'economize',
    consultWA: 'Consultar pelo WhatsApp',
    badgeLabels: { popular: 'Mais popular', promo: 'Promoção', novo: 'Novidade', extreme: 'Adrenalina' },
    whyTag: 'Por que nos escolher',
    whyTitle: 'A experiência<br><em>Vamosario</em>',
    whyItems: [
      { icon: '🗣️', title: 'Guias em espanhol', desc: 'Latino-americanos morando no Rio. Sem barreiras de idioma, com toda a paixão carioca.' },
      { icon: '🛡️', title: 'Segurança garantida', desc: 'Conhecemos cada canto da cidade. Apenas locais verificados e rotas seguras.' },
      { icon: '📸', title: 'Fotos incríveis', desc: 'Levamos você aos melhores ângulos que você não encontra em nenhum guia turístico.' },
      { icon: '✨', title: 'Grupos pequenos', desc: 'Atendimento personalizado. Passeios privados disponíveis para curtir o Rio no seu ritmo.' }
    ],
    testiTag: 'Depoimentos',
    testiTitle: 'O que dizem nossos<br><em>viajantes</em>',
    ctaTitle: 'Pronto para viver o Rio?',
    ctaSub: 'Escreva para nós agora e montamos o passeio perfeito para você.',
    ctaBtn1: 'Escrever no WhatsApp',
    ctaBtn2: 'Ver todos os passeios',
    footerDesc: 'Passeios exclusivos no Rio de Janeiro com guias em espanhol. Vivemos a cidade para que você a aproveite ao máximo.',
    footerTours: 'Passeios',
    footerCompany: 'Empresa',
    footerLegal: 'Legal',
    footerAbout: 'Sobre nós',
    footerTestimonials: 'Depoimentos',
    footerContact: 'Contato',
    footerPrivacy: 'Política de privacidade',
    footerDataDel: 'Exclusão de dados',
    footerCopy: '© 2025 Vamosario — Vamos ao Rio. Todos os direitos reservados.',
    tourIncludes: 'Inclui',
    tourDescription: 'Descrição do passeio',
    tourGallery: 'Galeria de fotos',
    tourBookNow: 'Reservar pelo WhatsApp',
    tourAskWA: 'Consultar pelo WhatsApp',
    tourBackHome: '← Voltar para todos os passeios',
    perPersonLabel: 'por pessoa',
    marqueeTexts: [
      '🌴 Passeios no Rio de Janeiro',
      '🗣️ Guias em Espanhol',
      '🏖️ Cristo Redentor',
      '⛰️ Pão de Açúcar',
      '🪂 Asa-Delta',
      '🎭 Samba & Carnaval',
      '🚤 Búzios de Catamarã',
      '🏟️ Maracanã',
      '🌊 Arraial do Cabo',
      '🌿 Favela Rocinha',
      '🏄 Stand Up Paddle',
      '🏰 Petrópolis',
      '⚽ Futebol Brasileiro',
    ],
  },
  en: {
    navTours: 'Tours',
    navAbout: 'About',
    navTestimonials: 'Reviews',
    navContact: 'Contact',
    navBlog: 'Blog',
    navBook: 'Book now',
    heroBadge: '🇧🇷 Spanish-speaking guides · Rio de Janeiro',
    heroTitle: 'Experience Rio<br><em>like never before</em>',
    heroSub: 'Exclusive tours with Latin American guides in Rio de Janeiro. Unique, safe experiences in your language.',
    heroCta1: 'View all tours',
    heroCta2: 'WhatsApp',
    heroStat1: 'Happy travelers',
    heroStat2: 'Tours available',
    heroStat3: 'Rating',
    toursTag: 'Our tours',
    toursTitle: 'Tours &amp; Experiences<br><em>in Rio de Janeiro</em>',
    toursSub: 'Each experience is designed to let you discover Rio authentically, safely and in your language.',
    toursViewAll: 'Check availability',
    perPerson: 'per person',
    bookBtn: 'Book',
    viewMore: 'View tour',
    priceFrom: 'From',
    oldPrice: 'Was',
    savings: 'you save',
    consultWA: 'Ask on WhatsApp',
    badgeLabels: { popular: 'Most popular', promo: 'Offer', nuevo: 'New', extreme: 'Adrenaline' },
    whyTag: 'Why choose us',
    whyTitle: 'The Vamosario<br><em>experience</em>',
    whyItems: [
      { icon: '🗣️', title: 'Spanish-speaking guides', desc: 'Latin Americans living in Rio. No language barriers, with all the carioca passion.' },
      { icon: '🛡️', title: 'Safety guaranteed', desc: 'We know every corner of the city. Only verified venues and safe routes.' },
      { icon: '📸', title: 'Amazing photos', desc: 'We take you to the best spots you won\'t find in any travel guide.' },
      { icon: '✨', title: 'Small groups', desc: 'Personalized attention. Private tours available to experience Rio at your own pace.' }
    ],
    testiTag: 'Testimonials',
    testiTitle: 'What our travelers<br><em>say</em>',
    ctaTitle: 'Ready to experience Rio?',
    ctaSub: 'Write to us now and we\'ll put together the perfect tour for you.',
    ctaBtn1: 'Message on WhatsApp',
    ctaBtn2: 'View all tours',
    footerDesc: 'Exclusive tours in Rio de Janeiro with Spanish-speaking guides. We live the city so you can enjoy it to the fullest.',
    footerTours: 'Tours',
    footerCompany: 'Company',
    footerLegal: 'Legal',
    footerAbout: 'About us',
    footerTestimonials: 'Reviews',
    footerContact: 'Contact',
    footerPrivacy: 'Privacy policy',
    footerDataDel: 'Data deletion',
    footerCopy: '© 2025 Vamosario — Vamos a Río. All rights reserved.',
    tourIncludes: 'Includes',
    tourDescription: 'Tour description',
    tourGallery: 'Photo gallery',
    tourBookNow: 'Book via WhatsApp',
    tourAskWA: 'Ask on WhatsApp',
    tourBackHome: '← Back to all tours',
    perPersonLabel: 'per person',
    marqueeTexts: [
      '🌴 Tours in Rio de Janeiro',
      '🗣️ Spanish-speaking guides',
      '🏖️ Christ the Redeemer',
      '⛰️ Sugarloaf Mountain',
      '🪂 Hang Gliding',
      '🎭 Samba & Carnival',
      '🚤 Búzios Catamaran',
      '🏟️ Maracanã',
      '🌊 Arraial do Cabo',
      '🌿 Favela Rocinha',
      '🏄 Stand Up Paddle',
      '🏰 Petrópolis',
      '⚽ Brazilian Football',
    ],
  }
};

/* ─── TESTIMONIOS ─── */
const TESTIMONIALS = [
  { name: 'Sofía M.', origin: 'Buenos Aires, Argentina', avatar: 'https://i.pravatar.cc/100?img=47', rating: 5, text: { es: '"El tour del Cristo Redentor fue increíble. El guía nos contó historias que no habríamos encontrado en ninguna guía. 100% recomendado para cualquier hispanohablante en Río."', pt: '"O passeio ao Cristo Redentor foi incrível. O guia nos contou histórias que não encontraríamos em nenhum guia. 100% recomendado!"', en: '"The Christ the Redeemer tour was incredible. Our guide shared stories you wouldn\'t find in any guidebook. 100% recommended!"' } },
  { name: 'Andrés R.', origin: 'Santiago, Chile', avatar: 'https://i.pravatar.cc/100?img=12', rating: 5, text: { es: '"La noche de samba fue lo mejor de todo el viaje. Fuimos con la familia y todos quedaron encantados. El guía fue paciente, divertido y muy profesional."', pt: '"A noite de samba foi o melhor de toda a viagem. Fomos com a família e todos adoraram. O guia foi paciente, divertido e muito profissional."', en: '"The samba night was the best part of the entire trip. We went as a family and everyone was thrilled. The guide was patient, fun and very professional."' } },
  { name: 'Camila V.', origin: 'Ciudad de México, México', avatar: 'https://i.pravatar.cc/100?img=32', rating: 5, text: { es: '"Nunca habría podido hacer el tour por Vidigal sin Vamosario. Una experiencia que cambió mi visión de Río. Muy seguro, muy organizado y genuinamente emocionante."', pt: '"Nunca teria feito o tour por Rocinha sem a Vamosario. Uma experiência que mudou minha visão do Rio. Muito seguro, organizado e genuinamente emocionante."', en: '"I never could have done the favela tour without Vamosario. An experience that changed my view of Rio. Very safe, very organized and genuinely exciting."' } }
];

/* ═══════════════════════════════════════════════════════
   LÓGICA DE APLICACIÓN
   ═══════════════════════════════════════════════════════ */

const WA_NUMBER = '56971092149';
const EXCHANGE_API = `https://v6.exchangerate-api.com/v6/29099926b2a804bd889fa50f/latest/BRL`;
const CACHE_KEY  = 'vamosario_rates';
const CACHE_TTL  = 60 * 60 * 1000; // 1 hora

/* ─── ESTADO ─── */
let state = {
  lang: localStorage.getItem('vam_lang') || 'es',
  currency: localStorage.getItem('vam_currency') || 'BRL',
  rates: { BRL: 1, USD: null, CLP: null },
  ratesLoaded: false
};

/* ─── MAPEO IDIOMA → MONEDA ─── */
const DEFAULT_CURRENCY = { es: 'CLP', pt: 'BRL', en: 'USD' };
const CURRENCY_SYMBOLS = { BRL: 'R$', USD: 'US$', CLP: 'CLP$' };
const CURRENCY_FORMATS = {
  BRL: { locale: 'pt-BR', currency: 'BRL' },
  USD: { locale: 'en-US', currency: 'USD' },
  CLP: { locale: 'es-CL', currency: 'CLP' }
};

/* ─── INICIALIZAR ─── */
async function init() {
  await loadRates();
  if (!localStorage.getItem('vam_currency')) {
    state.currency = DEFAULT_CURRENCY[state.lang];
  }
  renderPage();
}

/* ─── CARGAR TASAS DE CAMBIO ─── */
async function loadRates() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached && (Date.now() - cached.ts < CACHE_TTL)) {
      state.rates = cached.rates;
      state.ratesLoaded = true;
      return;
    }
    const res = await fetch(EXCHANGE_API);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    state.rates = {
      BRL: 1,
      USD: data.conversion_rates.USD,
      CLP: data.conversion_rates.CLP
    };
    state.ratesLoaded = true;
    localStorage.setItem(CACHE_KEY, JSON.stringify({ rates: state.rates, ts: Date.now() }));
  } catch (e) {
    // Tasas de respaldo si falla la API
    state.rates = { BRL: 1, USD: 0.18, CLP: 160 };
    state.ratesLoaded = true;
  }
}

/* ─── FORMATEAR PRECIO ─── */
function formatPrice(brl, currency) {
  if (brl === null) return null;
  const amount = brl * (state.rates[currency] || 1);
  const sym = CURRENCY_SYMBOLS[currency];
  if (currency === 'CLP') {
    return `${sym} ${Math.round(amount).toLocaleString('es-CL')}`;
  }
  if (currency === 'BRL') {
    return `${sym} ${amount.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  }
  return `${sym} ${amount.toFixed(0)}`;
}

/* ─── GENERAR LINK WHATSAPP ─── */
function waLink(tourName) {
  const lang = state.lang;
  let msg;
  if (lang === 'pt') {
    msg = `Olá! 👋 Quero reservar o passeio *${tourName}*\n📅 Data: \n👥 Pessoas: \n📝 Consulta:`;
  } else if (lang === 'en') {
    msg = `Hello! 👋 I want to book the tour *${tourName}*\n📅 Date: \n👥 People: \n📝 Query:`;
  } else {
    msg = `Hola! 👋 Quiero reservar el tour *${tourName}*\n📅 Fecha: \n👥 Personas: \n📝 Consulta:`;
  }
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function waGeneral() {
  const s = STRINGS[state.lang];
  let msg;
  if (state.lang === 'pt') msg = 'Olá! Quero saber mais sobre os passeios em Vamosario 🌴';
  else if (state.lang === 'en') msg = 'Hello! I want to know more about the Vamosario tours 🌴';
  else msg = 'Hola! 👋 Quiero saber más sobre los tours de Vamosario 🌴';
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

/* ─── CAMBIAR IDIOMA ─── */
function setLang(lang) {
  state.lang = lang;
  localStorage.setItem('vam_lang', lang);
  renderPage();
  document.querySelectorAll('.lang-currency.open').forEach(el => el.classList.remove('open'));
}

/* ─── CAMBIAR MONEDA ─── */
function setCurrency(cur) {
  state.currency = cur;
  localStorage.setItem('vam_currency', cur);
  updatePricesInDOM();
  document.querySelectorAll('.lang-currency.open').forEach(el => el.classList.remove('open'));
}

/* ─── ACTUALIZAR PRECIOS EN DOM ─── */
function updatePricesInDOM() {
  document.querySelectorAll('[data-price-brl]').forEach(el => {
    const brl = parseFloat(el.dataset.priceBrl);
    el.textContent = isNaN(brl) ? '' : formatPrice(brl, state.currency);
  });
  document.querySelectorAll('[data-oldprice-brl]').forEach(el => {
    const brl = parseFloat(el.dataset.oldpriceBrl);
    el.textContent = isNaN(brl) ? '' : formatPrice(brl, state.currency);
  });
  // Update lang-currency button label
  updateLangCurrencyBtn();
}

function updateLangCurrencyBtn() {
  const flagMap = { es: '🇨🇱', pt: '🇧🇷', en: '🇺🇸' };
  document.querySelectorAll('.lc-current').forEach(el => {
    el.textContent = `${flagMap[state.lang]} ${CURRENCY_SYMBOLS[state.currency]}`;
  });
  document.querySelectorAll('.lang-option').forEach(opt => {
    const l = opt.dataset.lang;
    const c = opt.dataset.currency;
    opt.classList.toggle('active', l === state.lang && c === state.currency);
  });
}

/* ─── RENDER ─── */
function renderPage() {
  const s = STRINGS[state.lang];
  const page = window.PAGE || 'home';

  if (page === 'home') {
    renderHome(s);
  } else if (page === 'tour') {
    renderTourPage(s);
  } else if (page === 'blog-index' || page === 'blog-article' || page === 'privacy' || page === 'data-deletion') {
    renderNav(s);
    renderFooter(s);
  }

  updatePricesInDOM();
  initScrollReveal();
}

/* ─── RENDER HOME ─── */
function renderHome(s) {
  renderNav(s);
  renderMarquee(s);
  renderHero(s);
  renderTourCards(s);
  renderWhyUs(s);
  renderTestimonials(s);
  renderCTA(s);
  renderFooter(s);
  initHeroSlider();
}

/* ─── MARQUEE ─── */
function renderMarquee(s) {
  const track = document.getElementById('marquee-track');
  if (!track) return;
  // Duplicate for infinite scroll
  const items = [...s.marqueeTexts, ...s.marqueeTexts];
  track.innerHTML = items.map(t => `<span>${t}</span>`).join('');
}

/* ─── NAV ─── */
function renderNav(s) {
  const el = document.getElementById('nav-links');
  if (el) {
    el.innerHTML = `
      <a href="${toRoot()}#tours">${s.navTours}</a>
      <a href="${toRoot()}#why">${s.navAbout}</a>
      <a href="${toRoot()}#testimonials">${s.navTestimonials}</a>
      <a href="${toRoot()}blog/">${s.navBlog}</a>
      <a href="${toRoot()}#contact">${s.navContact}</a>
    `;
  }
  const mob = document.getElementById('mobile-nav-links');
  if (mob) {
    mob.innerHTML = `
      <a href="${toRoot()}#tours" onclick="closeMobileNav()">${s.navTours}</a>
      <a href="${toRoot()}#why" onclick="closeMobileNav()">${s.navAbout}</a>
      <a href="${toRoot()}#testimonials" onclick="closeMobileNav()">${s.navTestimonials}</a>
      <a href="${toRoot()}blog/" onclick="closeMobileNav()">${s.navBlog}</a>
      <a href="${toRoot()}#contact" onclick="closeMobileNav()">${s.navContact}</a>
    `;
  }
  const navBook = document.getElementById('nav-book-btn');
  if (navBook) {
    navBook.textContent = s.navBook;
    navBook.href = waGeneral();
  }
  updateLangCurrencyBtn();
}

function toRoot() {
  if (window.PAGE === 'tour')          return '../';
  if (window.PAGE === 'blog-index')    return '../';
  if (window.PAGE === 'blog-article')  return '../../';
  if (window.PAGE === 'privacy')       return '../';
  if (window.PAGE === 'data-deletion') return '../';
  return '';
}

/* ─── HERO ─── */
const HERO_SLIDES = [
  { img: 'paquetes-turisticos/cristo-city/caption.jpg', label: 'Cristo Redentor' },
  { img: 'paquetes-turisticos/buzios-catamaran/1.jpg', label: 'Búzios' },
  { img: 'paquetes-turisticos/arraial-do-cabo/arraial1.jpg', label: 'Arraial do Cabo' },
  { img: 'paquetes-turisticos/ala-delta/aladelta1.jpg', label: 'Ala Delta' },
  { img: 'paquetes-turisticos/stand-up-paddle/stand.jpg', label: 'Stand Up Paddle' },
];
let heroSlide = 0, heroTimer = null;

function renderHero(s) {
  const hero = document.getElementById('hero-content');
  if (!hero) return;
  hero.innerHTML = `
    <div class="hero-pill">${s.heroBadge}</div>
    <h1 class="hero-title">${s.heroTitle}</h1>
    <p class="hero-sub">${s.heroSub}</p>
    <div class="hero-actions">
      <a href="#tours" class="btn btn-verde btn-lg">${s.heroCta1} →</a>
      <a href="${waGeneral()}" target="_blank" rel="noopener" class="btn btn-ghost btn-lg">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        ${s.heroCta2}
      </a>
    </div>
    <div class="hero-stats">
      <div class="hstat"><div class="hstat-num">500+</div><div class="hstat-label">${s.heroStat1}</div></div>
      <div class="hstat"><div class="hstat-num">14</div><div class="hstat-label">${s.heroStat2}</div></div>
      <div class="hstat"><div class="hstat-num">4.9★</div><div class="hstat-label">${s.heroStat3}</div></div>
    </div>
  `;
}

function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  const dots   = document.getElementById('hero-dots');
  if (!slider) return;

  slider.innerHTML = HERO_SLIDES.map((slide, i) =>
    `<div class="hero-slide${i === 0 ? ' active' : ''}" style="background-image:url('${slide.img}')"></div>`
  ).join('');

  if (dots) {
    dots.innerHTML = HERO_SLIDES.map((_, i) =>
      `<div class="hero-dot${i === 0 ? ' active' : ''}" onclick="goSlide(${i})"></div>`
    ).join('');
  }

  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(() => goSlide((heroSlide + 1) % HERO_SLIDES.length), 5000);
}

function goSlide(n) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  slides[heroSlide]?.classList.remove('active');
  dots[heroSlide]?.classList.remove('active');
  heroSlide = n;
  slides[heroSlide]?.classList.add('active');
  dots[heroSlide]?.classList.add('active');
}

window.prevSlide = () => goSlide((heroSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
window.nextSlide = () => goSlide((heroSlide + 1) % HERO_SLIDES.length);

/* ─── TOUR CARDS ─── */
function renderTourCards(s) {
  const grid = document.getElementById('tours-grid');
  if (!grid) return;

  // Title + subtitle
  const header = document.getElementById('tours-header');
  if (header) {
    header.querySelector('.section-title').innerHTML = s.toursTitle;
    header.querySelector('.section-sub').textContent = s.toursSub;
    header.querySelector('.badge-tag').textContent = s.toursTag;
    const viewBtn = header.querySelector('.tours-view-btn');
    if (viewBtn) { viewBtn.textContent = s.toursViewAll; viewBtn.href = waGeneral(); }
  }

  grid.innerHTML = TOURS.map((tour, i) => {
    const t = tour[state.lang] || tour.es;
    const imgPath = `paquetes-turisticos/${tour.folder}/${tour.images[0]}`;
    const priceStr = tour.priceBRL ? formatPrice(tour.priceBRL, state.currency) : null;
    const oldStr   = tour.oldPriceBRL ? formatPrice(tour.oldPriceBRL, state.currency) : null;
    const disc     = tour.oldPriceBRL ? Math.round((1 - tour.priceBRL / tour.oldPriceBRL) * 100) : null;
    const badgeLbl = tour.badge ? (s.badgeLabels[tour.badge] || tour.badge) : null;
    const badgeCls = { popular: 'badge-popular', promo: 'badge-promo', nuevo: 'badge-nuevo', extreme: 'badge-extreme' }[tour.badge] || '';

    const priceBlock = tour.priceBRL === null
      ? `<div class="tour-consult">${s.consultWA}</div>`
      : `<div class="tour-price-wrap">
           ${oldStr ? `<span class="tour-old-price" data-oldprice-brl="${tour.oldPriceBRL}">${oldStr}</span>` : ''}
           <span class="tour-price" data-price-brl="${tour.priceBRL}">${priceStr}</span>
           ${disc ? `<span class="tour-discount">-${disc}%</span>` : ''}
         </div>`;

    const btnHref = tour.priceBRL === null ? waLink(t.waMsg) : `/${tour.slug}/`;
    const btnLabel = tour.priceBRL === null ? s.consultWA : s.bookBtn;

    return `
    <article class="tour-card" style="transition-delay:${i * 0.06}s">
      <a href="/${tour.slug}/" target="_blank" style="display:block;text-decoration:none;color:inherit;">
        <div class="tour-img">
          <img src="${imgPath}" alt="${t.name}" loading="lazy" />
          ${badgeLbl ? `<span class="tour-card-badge ${badgeCls}">${badgeLbl}</span>` : ''}
        </div>
        <div class="tour-card-body">
          <div class="tour-card-meta">
            <span>🕐 ${t.duration}</span>
            <span>📍 ${t.category}</span>
          </div>
          <h3 class="tour-card-name">${t.name}</h3>
          <p class="tour-card-desc">${t.shortDesc}</p>
          <div class="tour-card-footer">
            ${priceBlock}
            <span class="btn btn-verde btn-sm tour-card-btn">${btnLabel}</span>
          </div>
        </div>
      </a>
    </article>`;
  }).join('');

  // Trigger reveal animations
  setTimeout(() => {
    document.querySelectorAll('.tour-card').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }, 100);
}

/* ─── WHY US ─── */
function renderWhyUs(s) {
  const sec = document.getElementById('why-section');
  if (!sec) return;
  sec.querySelector('.badge-tag').textContent = s.whyTag;
  sec.querySelector('.section-title').innerHTML = s.whyTitle;
  const grid = sec.querySelector('.why-grid');
  if (grid) {
    grid.innerHTML = s.whyItems.map(item => `
      <div class="why-card reveal">
        <span class="why-icon">${item.icon}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>`).join('');
  }
}

/* ─── TESTIMONIALS ─── */
function renderTestimonials(s) {
  const sec = document.getElementById('testi-section');
  if (!sec) return;
  sec.querySelector('.badge-tag').textContent = s.testiTag;
  sec.querySelector('.section-title').innerHTML = s.testiTitle;
  const grid = sec.querySelector('.testi-grid');
  if (grid) {
    grid.innerHTML = TESTIMONIALS.map(t => `
      <div class="testi-card reveal">
        <div class="testi-quote">"</div>
        <div class="stars">${'★'.repeat(t.rating)}</div>
        <p class="testi-text">${t.text[state.lang] || t.text.es}</p>
        <div class="testi-author">
          <img src="${t.avatar}" alt="${t.name}" class="testi-avatar" />
          <div><div class="testi-name">${t.name}</div><div class="testi-origin">${t.origin}</div></div>
        </div>
      </div>`).join('');
  }
}

/* ─── CTA ─── */
function renderCTA(s) {
  const el = document.getElementById('cta-section');
  if (!el) return;
  el.querySelector('h2').textContent = s.ctaTitle;
  el.querySelector('p').textContent = s.ctaSub;
  const btns = el.querySelector('.cta-btns');
  if (btns) {
    btns.innerHTML = `
      <a href="${waGeneral()}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-lg">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        ${s.ctaBtn1}
      </a>
      <a href="#tours" class="btn btn-ghost btn-lg">${s.ctaBtn2}</a>
    `;
  }
}

/* ─── FOOTER ─── */
function renderFooter(s) {
  const foot = document.getElementById('footer-content');
  if (!foot) return;
  const tourLinks = TOURS.slice(0, 7).map(t => `<li><a href="/${t.slug}/">${(t[state.lang] || t.es).name}</a></li>`).join('');
  foot.innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="${toRoot()}" class="logo">
          <div class="logo-icon">🌴</div>
          <div class="logo-text">
            <span class="logo-name">Vamosario</span>
            <span class="logo-sub">Vamos a Río · Tours &amp; Paseos</span>
          </div>
        </a>
        <p>${s.footerDesc}</p>
        <div class="social-row">
          <a href="https://instagram.com/vamosario" target="_blank" rel="noopener" class="social-btn" title="Instagram">📸</a>
          <a href="${waGeneral()}" target="_blank" rel="noopener" class="social-btn" title="WhatsApp">💬</a>
          <a href="mailto:felipe2896@gmail.com" class="social-btn" title="Email">✉️</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>${s.footerTours}</h4>
        <ul>${tourLinks}</ul>
      </div>
      <div class="footer-col">
        <h4>${s.footerCompany}</h4>
        <ul>
          <li><a href="${toRoot()}#why">${s.footerAbout}</a></li>
          <li><a href="${toRoot()}#testimonials">${s.footerTestimonials}</a></li>
          <li><a href="${waGeneral()}" target="_blank" rel="noopener">${s.footerContact}</a></li>
          <li><a href="https://instagram.com/vamosario" target="_blank" rel="noopener">Instagram</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>${s.footerLegal}</h4>
        <ul>
          <li><a href="${toRoot()}privacy/">${s.footerPrivacy}</a></li>
          <li><a href="${toRoot()}data-deletion/">${s.footerDataDel}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>${s.footerCopy}</p>
      <div class="footer-legal">
        <a href="${toRoot()}privacy/">${s.footerPrivacy}</a>
        <a href="${toRoot()}data-deletion/">${s.footerDataDel}</a>
      </div>
    </div>
  `;
}

/* ─── TOUR DETAIL PAGE ─── */
function renderTourPage(s) {
  const slug = window.TOUR_SLUG;
  const tour = TOURS.find(t => t.slug === slug);
  if (!tour) { document.body.innerHTML = '<p style="color:red;padding:40px">Tour not found</p>'; return; }

  const t = tour[state.lang] || tour.es;
  const imgBase = `../paquetes-turisticos/${tour.folder}/`;
  const priceStr = tour.priceBRL ? formatPrice(tour.priceBRL, state.currency) : null;
  const oldStr   = tour.oldPriceBRL ? formatPrice(tour.oldPriceBRL, state.currency) : null;
  const disc     = tour.oldPriceBRL ? Math.round((1 - tour.priceBRL / tour.oldPriceBRL) * 100) : null;

  // Set page title
  document.title = `${t.name} | Vamosario`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.shortDesc);

  renderNav(s);

  // Hero
  const heroEl = document.getElementById('tour-hero');
  if (heroEl) {
    heroEl.style.backgroundImage = `url(${imgBase}${tour.images[0]})`;
  }
  const heroContent = document.getElementById('tour-hero-content');
  if (heroContent) {
    heroContent.innerHTML = `
      <span class="badge-tag">${t.category}</span>
      <h1>${t.name}</h1>
      <div class="tour-hero-meta">
        <span>🕐 ${t.duration}</span>
        <span>📍 Río de Janeiro, Brasil</span>
        ${tour.priceBRL ? `<span>💰 ${priceStr} ${s.perPersonLabel}</span>` : ''}
      </div>
    `;
  }

  // Content
  const contentEl = document.getElementById('tour-main-content');
  if (contentEl) {
    const galleryImgs = tour.images.map((img, i) =>
      `<img src="${imgBase}${img}" alt="${t.name} ${i+1}" loading="lazy" onclick="openLightbox('${imgBase}${img}')" />`
    ).join('');

    const includesList = (t.includes || []).map(inc =>
      `<li>${inc}</li>`
    ).join('');

    const pricePanel = tour.priceBRL === null ? `
      <div class="booking-price-block">
        <div class="tour-consult" style="font-size:18px;font-weight:700;color:var(--verde)">${s.consultWA}</div>
      </div>
      <div class="booking-panel-btns">
        <a href="${waLink(t.waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp">${s.tourAskWA}</a>
      </div>
    ` : `
      <div class="booking-price-block">
        ${oldStr ? `<div class="booking-old-price">${s.oldPrice}: <span data-oldprice-brl="${tour.oldPriceBRL}">${oldStr}</span></div>` : ''}
        <div class="booking-price"><span data-price-brl="${tour.priceBRL}">${priceStr}</span></div>
        <div class="booking-per-person">${s.perPersonLabel}</div>
        ${disc ? `<div class="booking-discount-chip">-${disc}% OFF · ${s.savings} ${formatPrice(tour.oldPriceBRL - tour.priceBRL, state.currency)}</div>` : ''}
      </div>
      <div class="booking-includes">
        ${(t.includes || []).map(inc => `<div class="booking-include-item"><span>✓</span><span>${inc}</span></div>`).join('')}
      </div>
      <div class="booking-panel-btns">
        <a href="${waLink(t.waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp">${s.tourBookNow}</a>
        <a href="${waGeneral()}" target="_blank" rel="noopener" class="btn btn-ghost">${s.tourAskWA}</a>
      </div>
    `;

    contentEl.innerHTML = `
      <div class="tour-layout">
        <div class="tour-desc-section">
          <div class="tour-section-block">
            <h2><span>📖</span> ${s.tourDescription}</h2>
            <p>${t.fullDesc}</p>
          </div>
          ${includesList ? `
          <div class="tour-section-block">
            <h2><span>✅</span> ${s.tourIncludes}</h2>
            <ul>${includesList}</ul>
          </div>` : ''}
          <div class="tour-section-block">
            <h2><span>📸</span> ${s.tourGallery}</h2>
            <div class="tour-gallery">${galleryImgs}</div>
          </div>
        </div>
        <div>
          <div class="tour-booking-panel">${pricePanel}</div>
          <div style="margin-top:20px;text-align:center;">
            <a href="../" class="btn btn-ghost btn-sm" style="width:100%;justify-content:center;">${s.tourBackHome}</a>
          </div>
        </div>
      </div>
    `;
  }

  renderFooter(s);
}

/* ─── LIGHTBOX ─── */
window.openLightbox = function(src) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.querySelector('img').src = src;
  lb.classList.add('open');
};
window.closeLightbox = function() {
  document.getElementById('lightbox')?.classList.remove('open');
};

/* ─── SCROLL REVEAL ─── */
function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal, .why-card, .testi-card').forEach(el => obs.observe(el));
}

/* ─── NAVBAR SCROLL ─── */
function initNavbar() {
  const nav = document.getElementById('main-navbar');
  if (!nav) return;
  const handler = () => nav.classList.toggle('solid', window.scrollY > 60);
  window.addEventListener('scroll', handler, { passive: true });
  handler();
}

/* ─── MOBILE NAV ─── */
window.toggleMobileNav = function() { document.getElementById('mobile-nav')?.classList.toggle('open'); };
window.closeMobileNav  = function() { document.getElementById('mobile-nav')?.classList.remove('open'); };

/* ─── LANG/CURRENCY DROPDOWN ─── */
window.toggleLangDrop = function(e) {
  e.stopPropagation();
  const lc = e.currentTarget.closest('.lang-currency');
  lc.classList.toggle('open');
};
document.addEventListener('click', () => {
  document.querySelectorAll('.lang-currency.open').forEach(el => el.classList.remove('open'));
});

/* ─── BOOT ─── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  init();
});
