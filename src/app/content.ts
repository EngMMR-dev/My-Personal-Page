export type Language = 'pt' | 'en' | 'es';
export interface Entry {
  title: string;
  label: string;
  description: string;
}

export const content = {
  pt: {
    nav: ['Sobre', 'Experiência', 'Competências', 'Projetos', 'Contato'],
    role: 'Engenharia Química · Excelência Operacional · Digitalização',
    intro: 'Sou graduando em Engenharia Química na USP. Minha experiência vai da pesquisa em bioprocessos à digitalização na indústria química. Gosto de entender como os processos funcionam e de usar dados para melhorá-los.',
    explore: 'Explorar projetos', contact: 'Entrar em contato', resume: 'Currículo',
    location: 'Vale do Paraíba, SP · Brasil',
    aboutTitle: 'Sobre mim',
    about: [
      'Atualmente, curso <strong>Engenharia Química</strong> na Escola de Engenharia de Lorena da Universidade de São Paulo (USP). Também tenho o diploma de <strong>técnico em Química</strong> pelo Colégio Técnico de Lorena (COTEL), da mesma universidade.',
      'Minha paixão por <strong>tecnologia</strong> e por entender como as coisas funcionam me levou a explorar uma variedade de hobbies. Tenho um profundo amor por música, especialmente discos de vinil e instrumentos musicais, e gosto de restaurar equipamentos de som vintage. Esses interesses me fizeram ser um <strong>autodidata</strong> em áreas como Linux, Python, cervejaria artesanal, eletrônica básica e até um pouco de mecânica automotiva.',
      'O que mais me anima é <strong>criar</strong>, seja no campo técnico ou no artístico. E estou sempre disposto a aprender o que vier pela frente!'
    ],
    resumeAbout: 'Sou técnico em Química pelo COTEL-USP e estudante da Escola de Engenharia de Lorena. Comecei na produção química, passei pela pesquisa em bioprocessos e pela equipe acadêmica de drones. Na indústria, encontrei espaço para combinar a engenharia de processos com a digitalização e a melhoria contínua.',
    expTitle: 'Experiência',
    experience: [
      { id: 'basf', title: 'BASF · Estágio em Engenharia, Excelência Operacional e Digitalização', label: 'Indústria química', description: 'Na BASF, comecei em Engenharia de Projetos, acompanhando a rotina de projetos industriais. Depois, passei a atuar em Excelência Operacional e Digitalização na BASF Agricultural Solutions. Essa mudança ampliou minha visão sobre como a melhoria contínua se conecta ao dia a dia da operação, tanto na gestão quanto na execução.' },
      { id: 'research', title: 'USP · Pesquisa em bioprocessos', label: 'Iniciação científica', description: 'Na USP, estudei o aproveitamento de biomassa lignocelulósica, com foco na hidrólise enzimática de sabugo de milho. Planejei e acompanhei ensaios em biorreator, organizei dados experimentais e analisei resultados.' },
      { id: 'drones', title: 'Sky Mammoths · Presidente', label: 'Equipe acadêmica · USP', description: 'Sou apaixonado por tecnologia e gosto de entender como ela funciona. Na Sky Mammoths, equipe de drones da USP, acompanhei a ligação entre projeto, montagem e voo. Comecei na mecânica, assumi a coordenação da área e depois a presidência, ampliando minha experiência com engenharia e liderança.' },
      { id: 'oxiteno', title: 'Oxiteno · Estágio técnico em Produção', label: 'Indústria química', description: 'De janeiro a junho de 2021, estagiei na produção da Oxiteno. Acompanhei a operação da estação de tratamento de efluentes, realizei análises de efluentes industriais e participei de auditorias de boas práticas e 5S. Essa experiência me aproximou da rotina industrial e reforçou a importância da segurança e da organização no trabalho.' }
    ],
    projectTitle: 'Projetos em destaque',
    projects: [
      { title: 'Consulta digital de segurança', label: 'Digitalização industrial', description: 'No meu projeto de estágio, propus a consulta digital de fichas de segurança de campo por um terminal industrial. Considerei o acesso à documentação, a localização do terminal e a ergonomia.' },
      { title: 'Análise de dados operacionais', label: 'Excelência operacional', description: 'Organizei e visualizei informações de processo com Excel e Power BI para apoiar o acompanhamento de atividades e a tomada de decisão.' },
      { title: 'Biomassa e bioprocessos', label: 'Pesquisa aplicada', description: 'Estudei biomassa lignocelulósica por meio de caracterização, planejamento de experimentos e análise de resultados laboratoriais.' }
    ],
    skills: [
      { title: 'Engenharia', description: 'Tenho experiência com processos químicos, pesquisa experimental e segurança industrial.' },
      { title: 'Dados e ferramentas', description: 'Trabalho com Excel, Power BI, Power Platform, Python e VBA.' },
      { title: 'Gestão', description: 'Desenvolvi habilidades de gestão de projetos, liderança de equipes e melhoria contínua.' }
    ],
    education: 'Engenharia Química · USP / EEL', educationDetail: 'Graduação em andamento',
    technical: 'Técnico em Química · COTEL-USP', technicalDetail: '2017 - 2019',
    languages: 'Idiomas', languagesDetail: 'Português nativo · Inglês avançado · Espanhol intermediário',
    contactTitle: 'Vamos conversar?', contactText: 'Estou aberto a oportunidades em engenharia, operações e tecnologia. Você pode falar comigo pelos canais abaixo.',
    footer: 'Portfólio profissional'
  },
  en: {
    nav: ['About', 'Experience', 'Skills', 'Projects', 'Contact'],
    role: 'Chemical Engineering · Operational Excellence · Digitalization',
    intro: 'I study Chemical Engineering at USP. My experience ranges from bioprocess research to digitalization in the chemical industry. I enjoy figuring out how processes work and using data to improve them.',
    explore: 'Explore projects', contact: 'Get in touch', resume: 'Résumé', location: 'Vale do Paraíba, São Paulo · Brazil',
    aboutTitle: 'About me',
    about: [
      'I’m studying <strong>Chemical Engineering</strong> at the Lorena School of Engineering, part of the University of São Paulo (USP). I also hold a <strong>technical diploma in Chemistry</strong> from USP’s Colégio Técnico de Lorena (COTEL).',
      'My passion for <strong>technology</strong> and for understanding how things work has led me to explore a variety of hobbies. I have a deep love of music, especially vinyl records and musical instruments, and I enjoy restoring vintage audio equipment. These interests inspired me to <strong>teach myself</strong> Linux, Python, homebrewing, basic electronics and even a bit of automotive mechanics.',
      'What excites me most is <strong>creating</strong>, whether I’m working on something technical or artistic. I’m always up for learning whatever comes next!'
    ],
    resumeAbout: 'I hold a technical qualification in Chemistry from COTEL-USP and study at the Lorena School of Engineering. I started in chemical production, moved into bioprocess research and joined an academic drone team. In industry, I found opportunities to combine process engineering with digitalization and continuous improvement.',
    expTitle: 'Experience',
    experience: [
      { id: 'basf', title: 'BASF · Engineering, Operational Excellence and Digitalization Intern', label: 'Chemical industry', description: 'At BASF, I started in Project Engineering, following the day-to-day work of industrial projects. I then moved into Operational Excellence and Digitalization at BASF Agricultural Solutions. This shift broadened my understanding of how continuous improvement connects with daily operations, from management to execution.' },
      { id: 'research', title: 'USP · Bioprocess Research', label: 'Undergraduate research', description: 'At USP, I studied the use of lignocellulosic biomass, focusing on the enzymatic hydrolysis of corn cob. I planned and monitored bioreactor experiments, organized experimental data and analyzed the results.' },
      { id: 'drones', title: 'Sky Mammoths · President', label: 'Academic team · USP', description: 'I am passionate about technology and enjoy understanding how it works. On Sky Mammoths, the USP drone team, I saw how design, assembly and flight connect. I started in mechanics, went on to coordinate the area and later became president, developing my experience in engineering and leadership.' },
      { id: 'oxiteno', title: 'Oxiteno · Production Intern', label: 'Chemical industry', description: 'From January to June 2021, I interned in production at Oxiteno. I followed wastewater treatment operations, performed industrial effluent analyses and took part in good practice and 5S audits. The experience introduced me to industrial routines and reinforced the importance of safety and organization at work.' }
    ],
    projectTitle: 'Selected projects',
    projects: [
      { title: 'Digital safety document access', label: 'Industrial digitalization', description: 'For my internship project, I proposed digital access to field safety sheets through an industrial terminal. I considered documentation access, terminal placement and ergonomics.' },
      { title: 'Operational data analysis', label: 'Operational excellence', description: 'I organized and visualized process information with Excel and Power BI to support activity tracking and decision-making.' },
      { title: 'Biomass and bioprocesses', label: 'Applied research', description: 'I studied lignocellulosic biomass through characterization, experimental planning and analysis of laboratory results.' }
    ],
    skills: [
      { title: 'Engineering', description: 'I have experience with chemical processes, experimental research and industrial safety.' },
      { title: 'Data and tools', description: 'I work with Excel, Power BI, Power Platform, Python and VBA.' },
      { title: 'Management', description: 'I developed skills in project management, team leadership and continuous improvement.' }
    ],
    education: 'Chemical Engineering · USP / EEL', educationDetail: 'Undergraduate degree in progress',
    technical: 'Technical qualification in Chemistry · COTEL-USP', technicalDetail: '2017 - 2019',
    languages: 'Languages', languagesDetail: 'Native Portuguese · Advanced English · Intermediate Spanish',
    contactTitle: "Let's talk", contactText: 'I am open to opportunities in engineering, operations and technology. You can reach me through the links below.',
    footer: 'Professional portfolio'
  },
  es: {
    nav: ['Sobre mí', 'Experiencia', 'Competencias', 'Proyectos', 'Contacto'],
    role: 'Ingeniería Química · Excelencia Operacional · Digitalización',
    intro: 'Estudio Ingeniería Química en la USP. Mi experiencia abarca desde la investigación en bioprocesos hasta la digitalización en la industria química. Me gusta entender cómo funcionan los procesos y usar datos para mejorarlos.',
    explore: 'Explorar proyectos', contact: 'Contactar', resume: 'Currículum', location: 'Vale do Paraíba, SP · Brasil',
    aboutTitle: 'Sobre mí',
    about: [
      'Actualmente estudio <strong>Ingeniería Química</strong> en la Escuela de Ingeniería de Lorena de la Universidad de São Paulo (USP). También tengo el título de <strong>técnico en Química</strong> del Colégio Técnico de Lorena (COTEL), de la misma universidad.',
      'Mi pasión por la <strong>tecnología</strong> y por entender cómo funcionan las cosas me ha llevado a explorar una gran variedad de aficiones. Siento un profundo amor por la música, en especial por los discos de vinilo y los instrumentos musicales, y disfruto restaurando equipos de sonido vintage. Estos intereses me han llevado a ser <strong>autodidacta</strong> en áreas como Linux, Python, la elaboración de cerveza artesanal, la electrónica básica y hasta un poco de mecánica automotriz.',
      'Lo que más me entusiasma es <strong>crear</strong>, tanto en el ámbito técnico como en el artístico. ¡Siempre estoy dispuesto a aprender lo que venga!'
    ],
    resumeAbout: 'Soy técnico en Química por COTEL-USP y estudio en la Escuela de Ingeniería de Lorena. Empecé en la producción química, pasé por la investigación en bioprocesos y formé parte de un equipo académico de drones. En la industria encontré oportunidades para combinar ingeniería de procesos, digitalización y mejora continua.',
    expTitle: 'Experiencia',
    experience: [
      { id: 'basf', title: 'BASF · Prácticas en Ingeniería, Excelencia Operacional y Digitalización', label: 'Industria química', description: 'En BASF empecé en Ingeniería de Proyectos, siguiendo el trabajo diario de proyectos industriales. Después pasé a Excelencia Operacional y Digitalización en BASF Agricultural Solutions. Ese cambio amplió mi visión de cómo la mejora continua se conecta con la operación diaria, tanto en la gestión como en la ejecución.' },
      { id: 'research', title: 'USP · Investigación en bioprocesos', label: 'Iniciación científica', description: 'En la USP estudié el aprovechamiento de biomasa lignocelulósica, con enfoque en la hidrólisis enzimática del olote de maíz. Planifiqué y supervisé ensayos en biorreactor, organicé datos experimentales y analicé los resultados.' },
      { id: 'drones', title: 'Sky Mammoths · Presidente', label: 'Equipo académico · USP', description: 'Me apasiona la tecnología y me gusta entender cómo funciona. En Sky Mammoths, el equipo de drones de la USP, conocí de cerca la relación entre diseño, montaje y vuelo. Empecé en mecánica, después coordiné el área y más tarde asumí la presidencia, ampliando mi experiencia en ingeniería y liderazgo.' },
      { id: 'oxiteno', title: 'Oxiteno · Prácticas técnicas en Producción', label: 'Industria química', description: 'De enero a junio de 2021 hice prácticas en producción en Oxiteno. Seguí la operación de la planta de tratamiento de efluentes, realicé análisis de efluentes industriales y participé en auditorías de buenas prácticas y 5S. Esta experiencia me acercó a la rutina industrial y reforzó la importancia de la seguridad y la organización en el trabajo.' }
    ],
    projectTitle: 'Proyectos destacados',
    projects: [
      { title: 'Consulta digital de seguridad', label: 'Digitalización industrial', description: 'En mi proyecto de prácticas propuse el acceso digital a fichas de seguridad de campo mediante una terminal industrial. Consideré el acceso a la documentación, la ubicación y la ergonomía.' },
      { title: 'Análisis de datos operativos', label: 'Excelencia operacional', description: 'Organicé y visualicé información de procesos con Excel y Power BI para apoyar el seguimiento de actividades y la toma de decisiones.' },
      { title: 'Biomasa y bioprocesos', label: 'Investigación aplicada', description: 'Estudié biomasa lignocelulósica mediante caracterización, planificación de experimentos y análisis de resultados de laboratorio.' }
    ],
    skills: [
      { title: 'Ingeniería', description: 'Tengo experiencia en procesos químicos, investigación experimental y seguridad industrial.' },
      { title: 'Datos y herramientas', description: 'Trabajo con Excel, Power BI, Power Platform, Python y VBA.' },
      { title: 'Gestión', description: 'Desarrollé habilidades de gestión de proyectos, liderazgo y mejora continua.' }
    ],
    education: 'Ingeniería Química · USP / EEL', educationDetail: 'Grado en curso',
    technical: 'Técnico en Química · COTEL-USP', technicalDetail: '2017 - 2019',
    languages: 'Idiomas', languagesDetail: 'Portugués nativo · Inglés avanzado · Español intermedio',
    contactTitle: '¿Hablamos?', contactText: 'Estoy abierto a oportunidades en ingeniería, operaciones y tecnología. Puedes contactarme a través de los siguientes canales.',
    footer: 'Portafolio profesional'
  }
};
