import { Language } from './content';

export type SkillId = 'excel' | 'python' | 'powerbi' | 'powerplatform' | 'linux' | 'fusion' | 'office' | 'adobe' | 'greenbelt';
export interface SkillDetail {
  id: SkillId;
  name: string;
  paragraphs: string[];
}

export const overviewContent = {
  pt: {
    heading: 'Competências',
    intro: 'Estas são as áreas em que concentro meus conhecimentos e minha experiência.',
    highlights: [
      { id: 'renovation', title: 'Gestão de projetos', description: 'Na Engenharia de Projetos da BASF, trabalhei na reforma desta sala. Aprendi a conciliar o planejamento da obra com as necessidades de quem usa o espaço.' },
      { id: 'data', title: 'Dados e ferramentas', description: 'Uso Excel, Power BI e Power Platform para organizar dados e automatizar tarefas. Também programo em Python e VBA.' },
      { id: 'team', title: 'Trabalho em equipe', description: 'Na Sky Mammoths, trabalhei com as outras áreas na preparação para as competições, primeiro como membro da mecânica, depois como diretor de Mecânica e presidente.' },
      { id: 'improvement', title: 'Melhoria contínua', description: 'Na BASF Agro LATAM, ajudei a redesenhar o programa de melhoria contínua e participo da gestão das iniciativas e do reconhecimento dos projetos de destaque na região.' }
    ],
    skillsIntro: 'Como aplico meus conhecimentos de engenharia, dados e gestão e quais ferramentas uso no dia a dia.',
    projectsIntro: 'Conheça meus projetos de digitalização industrial, melhoria contínua na América Latina e pesquisa em bioprocessos.',
    projectLinks: ['Como uso a Power Platform', 'Minha experiência na BASF', 'Conheça a pesquisa na USP'],
    educationHeading: 'Formação e idiomas',
    title: 'Habilidades e softwares',
    subtitle: 'Escolha uma habilidade para conhecer minha experiência com ela.',
    course: 'Curso no LinkedIn Learning',
    back: 'Voltar à página inicial',
    codeTitle: 'Modelagem de diagramas de fases',
    codeNote: 'Trecho do meu projeto de modelagem de diagramas de fases de misturas. O programa lê dados em YAML, calcula o equilíbrio e gera gráficos com NumPy, SciPy e Matplotlib.',
    fullCodeLabel: 'Ver código completo'
  },
  en: {
    heading: 'Skills',
    intro: 'These are the areas where I focus my knowledge and experience.',
    highlights: [
      { id: 'renovation', title: 'Project management', description: 'As a Project Engineering intern at BASF, I worked on the renovation of this office. I learned to balance project planning with the needs of the people who use the space.' },
      { id: 'data', title: 'Data and tools', description: 'I use Excel, Power BI and Power Platform to organize data and automate tasks. I also write code in Python and VBA.' },
      { id: 'team', title: 'Teamwork', description: 'At Sky Mammoths, I worked with other teams to prepare for competitions, first as a mechanical team member, then as mechanical director and president.' },
      { id: 'improvement', title: 'Continuous improvement', description: 'At BASF Agro LATAM, I helped redesign the continuous improvement program. I also help manage initiatives and recognize outstanding projects across Latin America.' }
    ],
    skillsIntro: 'My background in engineering, data analysis and management, along with the tools I use every day.',
    projectsIntro: 'Explore my work in industrial digitalization, continuous improvement across Latin America and bioprocess research.',
    projectLinks: ['How I use Power Platform', 'My experience at BASF', 'Explore my research at USP'],
    educationHeading: 'Education and languages',
    title: 'Skills and software',
    subtitle: 'Choose a skill to learn how I use it.',
    course: 'LinkedIn Learning course',
    back: 'Back to home',
    codeTitle: 'Phase diagram modeling',
    codeNote: 'An excerpt from my mixture phase diagram project. The program reads YAML data, calculates equilibrium and plots results with NumPy, SciPy and Matplotlib.',
    fullCodeLabel: 'View full code'
  },
  es: {
    heading: 'Competencias',
    intro: 'Estas son las áreas en las que concentro mis conocimientos y experiencia.',
    highlights: [
      { id: 'renovation', title: 'Gestión de proyectos', description: 'Durante mis prácticas en Ingeniería de Proyectos en BASF, trabajé en la reforma de esta oficina. Aprendí a conciliar la planificación de la obra con las necesidades de quienes usan el espacio.' },
      { id: 'data', title: 'Datos y herramientas', description: 'Uso Excel, Power BI y Power Platform para organizar datos y automatizar tareas. También programo en Python y VBA.' },
      { id: 'team', title: 'Trabajo en equipo', description: 'En Sky Mammoths colaboré con las demás áreas para preparar las competiciones, primero como miembro del equipo de mecánica, luego como director de Mecánica y presidente.' },
      { id: 'improvement', title: 'Mejora continua', description: 'En BASF Agro LATAM participé en el rediseño del programa de mejora continua. También colaboro en la gestión de iniciativas y el reconocimiento de proyectos destacados en la región.' }
    ],
    skillsIntro: 'Mi experiencia en ingeniería, análisis de datos y gestión, junto con las herramientas que uso a diario.',
    projectsIntro: 'Conoce mis proyectos de digitalización industrial, mejora continua en América Latina e investigación en bioprocesos.',
    projectLinks: ['Cómo uso Power Platform', 'Mi experiencia en BASF', 'Mi investigación en la USP'],
    educationHeading: 'Formación e idiomas',
    title: 'Habilidades y software',
    subtitle: 'Elige una habilidad para conocer mi experiencia con ella.',
    course: 'Curso de LinkedIn Learning',
    back: 'Volver al inicio',
    codeTitle: 'Modelado de diagramas de fases',
    codeNote: 'Fragmento de mi proyecto de diagramas de fases de mezclas. El programa lee datos YAML, calcula el equilibrio y genera gráficos con NumPy, SciPy y Matplotlib.',
    fullCodeLabel: 'Ver código completo'
  }
};

const names: Record<SkillId, string> = {
  excel: 'Excel & VBA', python: 'Python', powerbi: 'Power BI', powerplatform: 'Power Platform',
  linux: 'GNU/Linux', fusion: 'Autodesk Fusion 360', office: 'Microsoft Office', adobe: 'Adobe', greenbelt: 'Green Belt'
};
const order: SkillId[] = ['excel', 'powerbi', 'powerplatform', 'linux', 'fusion', 'office', 'adobe', 'greenbelt', 'python'];

const stories: Record<Language, Record<SkillId, string[]>> = {
  pt: {
    excel: [
      'Aprendi a trabalhar com Excel de forma autodidata e fui aprofundando meu conhecimento à medida que precisei organizar volumes maiores de dados. Hoje uso fórmulas, tabelas dinâmicas e recursos de análise para estruturar planilhas e facilitar a leitura das informações.',
      'Também desenvolvo macros em VBA para automatizar tarefas repetitivas. Gosto de entender a sequência de operações antes de escrever uma macro, pensando em como a planilha será usada por outras pessoas.'
    ],
    greenbelt: [
      'No curso Green Belt do LinkedIn Learning, meu foco é entender como definir um problema, investigar suas causas e avaliar se uma mudança trouxe a melhoria esperada.'
    ],
    python: [
      'Comecei a estudar Python pelo interesse em programação e cálculos numéricos. Na graduação, passei a usar a linguagem para analisar dados de processos e acompanhar os resultados dos meus estudos de engenharia.',
      'Tenho familiaridade com NumPy, SciPy e Matplotlib. Gosto especialmente de combinar o cálculo numérico com gráficos que me ajudem a interpretar o comportamento de um sistema.'
    ],
    powerbi: [
      'Comecei a explorar Power BI e ampliei meu uso da ferramenta durante o estágio na BASF. Trabalhei com a organização de dados e a visualização de informações para apoiar o acompanhamento de atividades operacionais.',
      'Ao montar um relatório, procuro entender quais perguntas a equipe precisa responder e como os dados se relacionam. Essa etapa orienta minha escolha dos indicadores e da forma de apresentá-los.'
    ],
    powerplatform: [
      'Durante meu estágio na BASF, explorei a Power Platform no contexto de digitalização de processos. Tenho interesse em como ferramentas low-code podem aproximar as necessidades de quem opera um processo das soluções digitais disponíveis.',
      'No meu projeto de consulta digital de fichas de segurança de campo, considerei a Power Platform como parte da solução proposta. Ainda estou aprofundando essa experiência e pretendo detalhar aqui o desenvolvimento do projeto.'
    ],
    linux: [
      'Linux se tornou um dos meus hobbies. Uso o terminal com familiaridade, já instalei Arch Linux e explorei a instalação de software a partir do código-fonte.',
      'Também usei Wine para executar aplicações Windows e mantive um servidor Samba para compartilhar arquivos na minha rede local. Gosto de aprender como o sistema funciona por baixo da interface.'
    ],
    fusion: [
      'Conheci o Fusion 360 durante minha participação na Sky Mammoths. Modelei conceitos e protótipos para a equipe de drones e acompanhei a preparação de peças para fabricação.',
      'Aprendi também a usar ferramentas de fatiamento para impressão 3D. Essa experiência me ajudou a pensar nas limitações de fabricação enquanto desenvolvia os modelos.'
    ],
    office: [
      'Uso Word para organizar relatórios e documentos acadêmicos, com atenção à estrutura, às tabelas e à clareza da apresentação.',
      'No PowerPoint, preparo apresentações para comunicar resultados e organizar a sequência das ideias. Costumo ajustar o nível de detalhe ao público e ao tempo disponível.'
    ],
    adobe: [
      'Já utilizei ferramentas da Adobe para criar e editar imagens, áudio e vídeo. Meu interesse por música e produção visual também me levou a explorar esses recursos por conta própria.',
      'Gosto de trabalhar a composição dos materiais e de escolher como apresentar uma ideia visualmente.'
    ]
  },
  en: {
    excel: [
      'I taught myself Excel and deepened my knowledge as I began organizing larger amounts of data. I use formulas, pivot tables and analysis features to structure spreadsheets and make information easier to read.',
      'I also develop VBA macros to automate repetitive tasks. Before writing a macro, I like to understand the sequence of operations and how other people will use the workbook.'
    ],
    greenbelt: [
      'In the LinkedIn Learning Green Belt course, I focus on how to define a problem, investigate its causes and assess whether a change led to the expected improvement.'
    ],
    python: [
      'I started learning Python out of an interest in programming and numerical calculations. During my degree, I began using it to analyze process data and explore engineering results.',
      'I am familiar with NumPy, SciPy and Matplotlib. I particularly enjoy combining numerical calculations with plots that help me interpret a system.'
    ],
    powerbi: [
      'I started exploring Power BI and expanded my use of it during my BASF internship. I worked on organizing data and visualizing information to support operational tracking.',
      'When building a report, I first consider the questions the team needs to answer and how the data relates. That guides my choice of indicators and presentation.'
    ],
    powerplatform: [
      'During my BASF internship, I explored Power Platform in the context of process digitalization. I am interested in how low-code tools can connect operational needs with digital solutions.',
      'For my proposed digital field safety sheet project, I considered Power Platform as part of the solution. I am still developing this experience and plan to describe the project in more detail here.'
    ],
    linux: [
      'Linux became a hobby of mine. I am comfortable using the terminal, have installed Arch Linux and have explored installing software from source.',
      'I have also used Wine to run Windows applications and maintained a Samba server for file sharing on my local network. I enjoy learning how the system works beneath the interface.'
    ],
    fusion: [
      'I learned Fusion 360 while working with Sky Mammoths. I modeled concepts and prototypes for the drone team and took part in preparing parts for manufacturing.',
      'I also learned to use 3D printing slicers. That experience helped me consider manufacturing limitations while developing models.'
    ],
    office: [
      'I use Word to structure reports and academic documents, paying attention to organization, tables and readability.',
      'In PowerPoint, I prepare presentations to communicate results and arrange ideas in a clear sequence. I adjust the level of detail to the audience and available time.'
    ],
    adobe: [
      'I have used Adobe tools to create and edit images, audio and video. My interest in music and visual production also led me to explore these tools independently.',
      'I enjoy working on composition and deciding how to communicate an idea visually.'
    ]
  },
  es: {
    excel: [
      'Aprendí Excel de forma autodidacta y profundicé mis conocimientos al organizar mayores cantidades de datos. Uso fórmulas, tablas dinámicas y herramientas de análisis para estructurar hojas de cálculo y facilitar la lectura.',
      'También desarrollo macros en VBA para automatizar tareas repetitivas. Antes de escribir una macro, me gusta entender la secuencia de operaciones y cómo otras personas usarán el archivo.'
    ],
    greenbelt: [
      'En el curso Green Belt de LinkedIn Learning, me interesa aprender a definir un problema, investigar sus causas y evaluar si un cambio produjo la mejora esperada.'
    ],
    python: [
      'Empecé a estudiar Python por mi interés en la programación y los cálculos numéricos. Durante la carrera comencé a usarlo para analizar datos de procesos y explorar resultados de ingeniería.',
      'Tengo experiencia con NumPy, SciPy y Matplotlib. Disfruto combinar cálculos numéricos con gráficos que me ayuden a interpretar un sistema.'
    ],
    powerbi: [
      'Empecé a explorar Power BI y amplié su uso durante mis prácticas en BASF. Trabajé en la organización y visualización de datos para apoyar el seguimiento operativo.',
      'Al preparar un informe, primero considero las preguntas que necesita responder el equipo y cómo se relacionan los datos. Eso orienta mi elección de indicadores y su presentación.'
    ],
    powerplatform: [
      'Durante mis prácticas en BASF exploré Power Platform en el contexto de la digitalización de procesos. Me interesa cómo las herramientas low-code pueden conectar necesidades operativas con soluciones digitales.',
      'En mi propuesta de consulta digital de fichas de seguridad de campo, consideré Power Platform como parte de la solución. Sigo desarrollando esta experiencia y planeo ampliar aquí la descripción del proyecto.'
    ],
    linux: [
      'Linux se convirtió en uno de mis pasatiempos. Me manejo con la terminal, he instalado Arch Linux y he explorado la instalación de software desde el código fuente.',
      'También usé Wine para ejecutar aplicaciones de Windows y mantuve un servidor Samba para compartir archivos en mi red local. Me gusta entender cómo funciona el sistema detrás de la interfaz.'
    ],
    fusion: [
      'Conocí Fusion 360 durante mi participación en Sky Mammoths. Modelé conceptos y prototipos para el equipo de drones y participé en la preparación de piezas para fabricación.',
      'También aprendí a usar herramientas de laminado para impresión 3D. Esa experiencia me ayudó a considerar las limitaciones de fabricación al desarrollar modelos.'
    ],
    office: [
      'Uso Word para organizar informes y documentos académicos, prestando atención a la estructura, las tablas y la claridad.',
      'En PowerPoint preparo presentaciones para comunicar resultados y ordenar las ideas. Ajusto el nivel de detalle al público y al tiempo disponible.'
    ],
    adobe: [
      'He utilizado herramientas de Adobe para crear y editar imágenes, audio y vídeo. Mi interés por la música y la producción visual también me llevó a explorarlas por mi cuenta.',
      'Me gusta trabajar la composición de los materiales y decidir cómo comunicar una idea visualmente.'
    ]
  }
};

export function getSkillDetails(language: Language): SkillDetail[] {
  return order.map(id => ({ id, name: names[id], paragraphs: stories[language][id] }));
}
