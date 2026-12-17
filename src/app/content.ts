export type Language = 'pt' | 'en' | 'es';
export interface Entry {
  title: string;
  label: string;
  description: string;
}

export const content = {
  pt: {
    nav: ['Sobre', 'Experiência', 'Competências', 'Power Platform', 'Projetos', 'Contato'],
    role: 'Engenharia Química · Excelência Operacional · Digitalização',
    intro: 'Sou graduando em Engenharia Química na USP. Minha experiência vai da pesquisa em bioprocessos à digitalização na indústria química. Gosto de entender como os processos funcionam e de usar dados para melhorá-los.',
    explore: 'Explorar projetos', contact: 'Entrar em contato', resume: 'Currículo',
    location: 'Vale do Paraíba, SP · Brasil',
    aboutTitle: 'Sobre mim',
    about: [
      'Atualmente, estou quase me formando em <strong>Engenharia Química</strong> na Escola de Engenharia de Lorena da Universidade de São Paulo (USP). Também tenho o diploma de <strong>técnico em Química</strong> pelo Colégio Técnico de Lorena (COTEL), da mesma universidade.',
      'Minha paixão por <strong>tecnologia</strong> e por entender como as coisas funcionam me levou a explorar uma variedade de hobbies. Tenho um profundo amor por música e instrumentos musicais, e gosto de restaurar equipamentos de som vintage. Esses interesses me fizeram ser um <strong>autodidata</strong> em áreas como Linux, Python, cervejaria artesanal, eletrônica básica e até um pouco de mecânica automotiva.',
      'O que mais me anima é <strong>criar</strong>, seja no campo técnico ou no artístico. E estou sempre disposto a <strong>aprender</strong> o que vier pela frente!'
    ],
    resumeAbout: 'Sou técnico em Química pelo COTEL-USP e estudante da Escola de Engenharia de Lorena. Comecei na produção química, passei pela pesquisa em bioprocessos e pela equipe acadêmica de drones. Na indústria, encontrei espaço para combinar a engenharia de processos com a digitalização e a melhoria contínua.',
    expTitle: 'Experiência',
    experience: [
      { id: 'basf', title: 'BASF · Estágio em Engenharia, Excelência Operacional e Digitalização', label: 'Indústria química', description: 'Comecei na Engenharia de Projetos da BASF, onde organizei dados e participei do meu próprio projeto CAPEX, no qual fiz a reforma e readequação de um escritório para oito pessoas. Depois, em Excelência Operacional e Digitalização, participei da reestruturação do programa de melhoria contínua da BASF Agro na América Latina.' },
      { id: 'research', title: 'USP · Pesquisa em bioprocessos', label: 'Iniciação científica', description: 'Na USP, estudei o aproveitamento de biomassa lignocelulósica, com foco na hidrólise enzimática de sabugo de milho. Planejei e acompanhei ensaios em biorreator, organizei dados experimentais e analisei resultados.' },
      { id: 'drones', title: 'Sky Mammoths · Presidente', label: 'Equipe acadêmica · USP', description: 'Sou apaixonado por tecnologia e gosto de entender como ela funciona. Na Sky Mammoths, equipe de drones da USP, acompanhei a ligação entre projeto, montagem e voo. Comecei na mecânica, assumi a coordenação da área e depois a presidência, ampliando minha experiência com engenharia e liderança.' },
      { id: 'oxiteno', title: 'Oxiteno · Estágio técnico em Produção', label: 'Indústria química', description: 'De janeiro a junho de 2021, estagiei na produção da Oxiteno. Acompanhei a operação da estação de tratamento de efluentes, realizei análises de efluentes industriais e participei de auditorias de boas práticas e 5S. Essa experiência me aproximou da rotina industrial e reforçou a importância da segurança e da organização no trabalho.' }
    ],
    projectTitle: 'Projetos em destaque',
    projects: [
      { title: 'Consulta digital de segurança', label: 'Digitalização industrial', description: 'No meu projeto de estágio, desenvolvi a consulta digital de fichas de segurança de campo por um terminal industrial. Considerei o acesso à documentação, a localização do terminal e a ergonomia.' },
      { title: 'Melhoria contínua na América Latina', label: 'BASF Agro LATAM', description: 'Ajudei a redesenhar o programa regional de melhoria contínua. Para entender como outras empresas organizam suas iniciativas, participei de visitas de benchmarking à Embraer e à Bracell.' },
      { title: 'Biomassa e bioprocessos', label: 'Pesquisa aplicada', description: 'Estudei biomassa lignocelulósica por meio de caracterização, planejamento de experimentos e análise de resultados laboratoriais.' }
    ],
    skills: [
      { title: 'Engenharia', description: 'Tenho experiência com processos químicos, pesquisa experimental e segurança industrial.' },
      { title: 'Dados e ferramentas', description: 'Trabalho com Excel, Power BI, Power Platform, Python e VBA.' },
      { title: 'Gestão e colaboração', description: 'Atuo na gestão de iniciativas de melhoria contínua na América Latina e tenho experiência em trabalho em equipe e gestão de projetos.' }
    ],
    education: 'Engenharia Química · USP / EEL', educationDetail: 'Graduação em andamento',
    technical: 'Técnico em Química · COTEL-USP', technicalDetail: '2017 - 2019',
    languages: 'Idiomas', languagesDetail: 'Português nativo · Inglês avançado · Espanhol intermediário',
    contactTitle: 'Vamos conversar?', contactText: 'Estou aberto a oportunidades em engenharia, operações e tecnologia. Você pode falar comigo pelos canais abaixo.',
    footer: 'Portfólio profissional'
  },
  en: {
    nav: ['About', 'Experience', 'Skills', 'Power Platform', 'Projects', 'Contact'],
    role: 'Chemical Engineering · Operational Excellence · Digitalization',
    intro: 'I am an undergraduate student in Chemical Engineering at USP. My experience ranges from bioprocess research to digitalization in the chemical industry. I enjoy understanding how processes work and using data to improve them.',
    explore: 'Explore projects', contact: 'Get in touch', resume: 'Résumé', location: 'Vale do Paraíba, São Paulo · Brazil',
    aboutTitle: 'About me',
    about: [
      'I am almost finished with my <strong>Chemical Engineering</strong> degree at the Lorena School of Engineering of the University of São Paulo (USP). I also hold a <strong>technical diploma in Chemistry</strong> from the Colégio Técnico de Lorena (COTEL), the university’s technical college.',
      'My passion for <strong>technology</strong> and understanding how things work has led me to explore a variety of hobbies. I have a deep love for music and musical instruments, and I enjoy restoring vintage audio equipment. These interests have made me <strong>self-taught</strong> in areas such as Linux, Python, homebrewing, basic electronics, and even a little automotive mechanics.',
      'What excites me most is <strong>creating</strong>, whether it is in the technical or artistic field. I am always willing to <strong>learn</strong> whatever comes next!'
    ],
    resumeAbout: 'I am a Chemistry technician from COTEL-USP and a student at the Lorena School of Engineering. I started in chemical production, moved into bioprocess research and worked with an academic drone team. In industry, I found a way to combine process engineering with digitalization and continuous improvement.',
    expTitle: 'Experience',
    experience: [
      { id: 'basf', title: 'BASF · Engineering, Operational Excellence and Digitalization Intern', label: 'Chemical industry', description: 'I started in Project Engineering at BASF, where I organized data and took part in my own CAPEX project, renovating and adapting an office for eight people. I then joined Operational Excellence and Digitalization and helped redesign the continuous improvement program for BASF Agricultural Solutions in Latin America.' },
      { id: 'research', title: 'USP · Bioprocess research', label: 'Undergraduate research', description: 'At USP, I studied the use of lignocellulosic biomass, with a focus on the enzymatic hydrolysis of corn cob. I planned and monitored bioreactor experiments, organized experimental data and analyzed the results.' },
      { id: 'drones', title: 'Sky Mammoths · President', label: 'Academic team · USP', description: 'I am passionate about technology and enjoy understanding how it works. At Sky Mammoths, the USP drone team, I observed the connection between design, assembly and flight. I started in mechanics, took on coordination of the area and later became president, expanding my experience in engineering and leadership.' },
      { id: 'oxiteno', title: 'Oxiteno · Technical Production Intern', label: 'Chemical industry', description: 'From January to June 2021, I interned in production at Oxiteno. I followed the operation of the wastewater treatment station, performed industrial effluent analyses and took part in audits of good practices and 5S. This experience brought me closer to the industrial routine and reinforced the importance of safety and organization at work.' }
    ],
    projectTitle: 'Featured projects',
    projects: [
      { title: 'Digital safety document access', label: 'Industrial digitalization', description: 'For my internship project, I developed digital access to field safety data sheets through an industrial terminal. I considered document access, terminal location and ergonomics.' },
      { title: 'Continuous improvement in Latin America', label: 'BASF Agro LATAM', description: 'I helped redesign the regional continuous improvement program. To understand how other companies organize their initiatives, I took part in benchmarking visits to Embraer and Bracell.' },
      { title: 'Biomass and bioprocesses', label: 'Applied research', description: 'I studied lignocellulosic biomass through characterization, experiment planning and analysis of laboratory results.' }
    ],
    skills: [
      { title: 'Engineering', description: 'I have experience with chemical processes, experimental research and industrial safety.' },
      { title: 'Data and tools', description: 'I work with Excel, Power BI, Power Platform, Python and VBA.' },
      { title: 'Management and collaboration', description: 'I help manage continuous improvement initiatives across Latin America and have experience in teamwork and project management.' }
    ],
    education: 'Chemical Engineering · USP / EEL', educationDetail: 'Undergraduate degree in progress',
    technical: 'Technical diploma in Chemistry · COTEL-USP', technicalDetail: '2017 - 2019',
    languages: 'Languages', languagesDetail: 'Native Portuguese · Advanced English · Intermediate Spanish',
    contactTitle: "Let's talk?", contactText: 'I am open to opportunities in engineering, operations and technology. You can contact me through the channels below.',
    footer: 'Professional portfolio'
  },
  es: {
    nav: ['Sobre mí', 'Experiencia', 'Competencias', 'Power Platform', 'Proyectos', 'Contacto'],
    role: 'Ingeniería Química · Excelencia Operacional · Digitalización',
    intro: 'Soy estudiante de Ingeniería Química en la USP. Mi experiencia abarca desde la investigación en bioprocesos hasta la digitalización en la industria química. Me gusta entender cómo funcionan los procesos y usar datos para mejorarlos.',
    explore: 'Explorar proyectos', contact: 'Contactar', resume: 'Currículum', location: 'Vale do Paraíba, SP · Brasil',
    aboutTitle: 'Sobre mí',
    about: [
      'Actualmente estoy casi terminando la carrera de <strong>Ingeniería Química</strong> en la Escuela de Ingeniería de Lorena de la Universidad de São Paulo (USP). También tengo el diploma de <strong>técnico en Química</strong> del Colégio Técnico de Lorena (COTEL), de la misma universidad.',
      'Mi pasión por la <strong>tecnología</strong> y por entender cómo funcionan las cosas me llevó a explorar una gran variedad de aficiones. Tengo un profundo amor por la música y los instrumentos musicales, y disfruto restaurando equipos de sonido vintage. Estos intereses me hicieron <strong>autodidacta</strong> en áreas como Linux, Python, elaboración de cerveza artesanal, electrónica básica y hasta un poco de mecánica automotriz.',
      'Lo que más me emociona es <strong>crear</strong>, ya sea en el ámbito técnico o en el artístico. ¡Siempre estoy dispuesto a <strong>aprender</strong> lo que venga!'
    ],
    resumeAbout: 'Soy técnico en Química por COTEL-USP y estudiante de la Escuela de Ingeniería de Lorena. Comencé en la producción química, pasé por la investigación en bioprocesos y formé parte del equipo académico de drones. En la industria encontré espacio para combinar la ingeniería de procesos con la digitalización y la mejora continua.',
    expTitle: 'Experiencia',
    experience: [
      { id: 'basf', title: 'BASF · Prácticas en Ingeniería, Excelencia Operacional y Digitalización', label: 'Industria química', description: 'Empecé en Ingeniería de Proyectos en BASF, donde organicé datos y participé en mi propio proyecto CAPEX, en el que reformé y adecué una oficina para ocho personas. Después, en Excelencia Operacional y Digitalización, participé en la reestructuración del programa de mejora continua de BASF Agro en América Latina.' },
      { id: 'research', title: 'USP · Investigación en bioprocesos', label: 'Iniciación científica', description: 'En la USP estudié el aprovechamiento de biomasa lignocelulósica, con enfoque en la hidrólisis enzimática del olote de maíz. Planifiqué y supervisé ensayos en biorreactor, organicé datos experimentales y analicé los resultados.' },
      { id: 'drones', title: 'Sky Mammoths · Presidente', label: 'Equipo académico · USP', description: 'Me apasiona la tecnología y me gusta entender cómo funciona. En Sky Mammoths, el equipo de drones de la USP, conocí la relación entre el diseño, el montaje y el vuelo. Empecé en mecánica, asumí la coordinación del área y luego la presidencia, ampliando mi experiencia en ingeniería y liderazgo.' },
      { id: 'oxiteno', title: 'Oxiteno · Prácticas técnicas en Producción', label: 'Industria química', description: 'De enero a junio de 2021 hice prácticas en producción en Oxiteno. Seguía la operación de la estación de tratamiento de efluentes, realizaba análisis de efluentes industriales y participaba en auditorías de buenas prácticas y 5S. Esta experiencia me acercó a la rutina industrial y reforzó la importancia de la seguridad y la organización en el trabajo.' }
    ],
    projectTitle: 'Proyectos destacados',
    projects: [
      { title: 'Consulta digital de seguridad', label: 'Digitalización industrial', description: 'En mi proyecto de prácticas desarrollé la consulta digital de fichas de seguridad de campo mediante una terminal industrial. Consideré el acceso a la documentación, la ubicación de la terminal y la ergonomía.' },
      { title: 'Mejora continua en América Latina', label: 'BASF Agro LATAM', description: 'Colaboré en el rediseño del programa regional de mejora continua. Para entender cómo otras empresas organizan sus iniciativas, participé en visitas de benchmarking a Embraer y Bracell.' },
      { title: 'Biomasa y bioprocesos', label: 'Investigación aplicada', description: 'Estudié biomasa lignocelulósica mediante caracterización, planificación de experimentos y análisis de resultados de laboratorio.' }
    ],
    skills: [
      { title: 'Ingeniería', description: 'Tengo experiencia en procesos químicos, investigación experimental y seguridad industrial.' },
      { title: 'Datos y herramientas', description: 'Trabajo con Excel, Power BI, Power Platform, Python y VBA.' },
      { title: 'Gestión y colaboración', description: 'Participo en la gestión de iniciativas de mejora continua en América Latina y tengo experiencia en trabajo en equipo y gestión de proyectos.' }
    ],
    education: 'Ingeniería Química · USP / EEL', educationDetail: 'Grado en curso',
    technical: 'Técnico en Química · COTEL-USP', technicalDetail: '2017 - 2019',
    languages: 'Idiomas', languagesDetail: 'Portugués nativo · Inglés avanzado · Español intermedio',
    contactTitle: '¿Hablamos?', contactText: 'Estoy abierto a oportunidades en ingeniería, operaciones y tecnología. Puedes hablar conmigo a través de los canales siguientes.',
    footer: 'Portafolio profesional'
  }
};
