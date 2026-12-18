(function initI18n() {
  const TRANSLATIONS = {
    es: {
      meta_title: 'Rider Diaz — Junior Full Stack Developer & DevOps Trainee',
      meta_description:
        'Portafolio de Rider Diaz. Desarrollo Full Stack Junior, entornos Linux/Docker y flujos de trabajo potenciados con IA.',
      nav_projects: 'Proyectos',
      nav_stack: 'Stack & IA',
      nav_journey: 'Trayectoria',
      nav_contact: 'Contacto',
      nav_cv: 'Descargar CV ↓',
      nav_cta: 'Contactar',
      lang_aria: 'Cambiar idioma',

      hero_badge: 'Disponible para oportunidades remotas y proyectos',
      hero_role: 'Junior Full Stack Developer & DevOps Trainee',
      hero_title_html:
        'Construyo aplicaciones web funcionales con <span class="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">criterio técnico</span> y desarrollo asistido por IA.',
      hero_lead_html:
        'Desarrollo interfaces responsivas, lógica de servidor y bases de datos integrando herramientas de inteligencia artificial (<span class="text-ink font-medium">Antigravity, Cursor, Gemini, Copilot y Claude</span>) para prototipar, depurar y desplegar más rápido, respaldado por experiencia real en infraestructura técnica y monitoreo operativo.',
      hero_cta_projects: 'Ver Proyectos',
      hero_meta_location_label: 'Ubicación',
      hero_meta_location_val: 'Aragua, Venezuela',
      hero_meta_focus_label: 'Enfoque',
      hero_meta_focus_val: 'Full Stack & DevOps',
      hero_meta_workflow_label: 'Flujo de Trabajo',
      hero_meta_workflow_val: 'IA + Código Limpio',
      hero_meta_deploy_label: 'Despliegues',
      hero_meta_deploy_val: 'Vercel · GitHub · Linux',

      projects_eyebrow: '01 / Portafolio Técnico',
      projects_title: 'Proyectos Destacados',
      projects_subtitle:
        'Aplicaciones web desarrolladas para resolver necesidades reales de negocios, registros técnicos en campo y gestión comercial.',
      p_demo: 'Demo ↗',

      p1_badge: 'Menú Digital & Pedidos QR',
      p1_loc: 'San Mateo, Aragua',
      p1_title: 'PanaBurger · Desarrollador Web',
      p1_desc:
        'Catálogo interactivo y flujo de pedidos por código QR para negocio gastronómico. Interfaz en modo oscuro pensada para carga ágil desde el teléfono en mesa, filtrado por categorías (Hamburguesas, Perros Calientes, Almuerzos, Heladería, Bebidas), tarjetas con precios, calificaciones y descripciones, indicador de disponibilidad del local y flujo de pedidos/notificaciones.',
      p1_tag_qr: 'Flujo QR',
      p1_foot: 'Modo oscuro · Móvil',

      p2_badge: 'Registro y Diagnóstico Técnico',
      p2_loc: 'Desplegado en Vercel',
      p2_title: 'Multiservicios Eduin Díaz · Desarrollador Web',
      p2_desc:
        'Aplicación web para servicios de refrigeración y climatización. Estructura un formulario claro para datos del cliente y mediciones en campo (voltaje, amperaje, refrigerante, presión PSI, capacitor, sensores de temperatura y protecciones térmicas), optimizada para uso operativo en distintos dispositivos.',
      p2_tag_diag: 'Diagnóstico Técnico',
      p2_foot: 'Web App · Campo',

      p3_badge: 'E-Commerce Ferretería',
      p3_loc: 'Full Stack',
      p3_title: 'MAX TOOLS · Desarrollador Full Stack',
      p3_desc:
        'Plataforma e-commerce en modo oscuro orientada a la venta de herramientas eléctricas y equipos de ferretería. Implementación de interfaz responsiva para consulta fluida desde móvil y escritorio, junto con lógica de servidor y base de datos para consultas de productos e inventario.',
      p3_foot: 'Full Stack · Catálogo',

      p4_badge: 'Gestión Farmacéutica',
      p4_loc: 'Proyecto Grupal',
      p4_title: 'PharmaDev · Desarrollador Frontend',
      p4_desc:
        'Plataforma web colaborativa desarrollada bajo flujos de trabajo con Git y Pull Requests. Responsable de la arquitectura visual y el desarrollo responsivo de las vistas de inicio de sesión, gestión de perfil de usuario y módulos de soporte conectados con los servicios del backend.',
      p4_tag_api: 'Integración API',
      p4_foot: 'Proyecto Grupal',

      p5_badge: 'Comandas & Bot Telegram',
      p5_loc: 'Desplegado en Vercel',
      p5_title: 'PanaBurger · Sistema de Órdenes y Notificación',
      p5_desc:
        'Aplicación web en desarrollo para toma de pedidos en salón y mesa, catálogo visual con categorías (hamburguesas, perros calientes, almuerzos, heladería y bebidas), selección de mesa y envío de la orden con toda la descripción del cliente hacia un bot de Telegram.',
      p5_tag_status: 'En ajuste',
      p5_foot: 'Comandas · En evolución',

      p6_badge: 'Landing Page Institucional',
      p6_loc: 'Desplegado en Vercel',
      p6_title: 'Landing Page Instituto Educativo · Desarrollador Web',
      p6_desc:
        'Sitio informativo y de captación diseñado para presentar oferta académica, propuesta institucional y canales de contacto directo con estructura clara y adaptable a móviles y escritorio.',
      p6_tag_resp: 'Diseño Responsivo',
      p6_foot: 'Web Institucional · Online',

      stack_eyebrow: '02 / Capacidades Técnicas',
      stack_title: 'Stack Tecnológico & Flujo con IA',
      stack_subtitle:
        'Base técnica en desarrollo web, bases de datos y entornos Linux, potenciada por herramientas modernas de inteligencia artificial.',
      s1_kicker: '01 · Frontend',
      s1_title: 'Interfaces Web & Diseño Responsivo',
      s2_kicker: '02 · Backend & Datos',
      s2_title: 'Lógica de Servidor y Persistencia',
      s3_kicker: '03 · DevOps & Sistemas',
      s3_title: 'Entornos, Contenedores y Control de Versiones',
      s4_kicker: '04 · Flujo de Ingeniería Asistido por IA',
      s4_title: 'Productividad real combinando criterio técnico + IA',
      s4_desc:
        'Uso entornos y modelos de inteligencia artificial en el ciclo diario de desarrollo para estructurar componentes, acelerar el prototipado, analizar errores y automatizar tareas repetitivas, manteniendo siempre revisión manual, pruebas funcionales y control sobre la arquitectura final.',

      journey_eyebrow: '03 / Recorrido',
      journey_title: 'Experiencia Operativa & Formación',
      exp_heading: 'Experiencia Laboral',
      exp1_title: 'Operador de Cámaras de Seguridad (CECOM)',
      exp1_dur: '2 meses',
      exp1_desc:
        'Monitoreo continuo de sistemas CCTV en central de operaciones, detección temprana de incidencias, coordinación con personal en piso, respaldo de grabaciones y reportes operativos diarios.',
      exp2_title: 'Instalador de Cámaras de Seguridad (CCTV)',
      exp2_dur: '1 año',
      exp2_org: 'Independiente / Multiservicios Eduin Díaz',
      exp2_desc:
        'Instalación y cableado estructurado de cámaras analógicas e IP, configuración de grabadores DVR/NVR, acceso remoto desde dispositivos móviles y diagnóstico técnico en sitio.',

      cert_heading: 'Cursos y Certificaciones',
      cert1_title: 'Fullstack Developer (Básico, Intermedio y Avanzado)',
      cert1_desc: 'Desarrollo web integral frontend y backend',
      cert2_title: 'Docker & Administración Linux X Debian',
      cert2_desc: 'Contenedores, terminal, servidores y entorno Linux',
      cert3_title: 'Git, Pull Request & HTML5 / CSS3',
      cert3_desc: 'Flujos colaborativos y maquetación web moderna',
      cert4_title: 'Formación en Inglés Técnico y Comunicativo',
      cert4_desc: 'Lectura de documentación y comunicación profesional',
      cert4_org: 'Oplesk · Inst. Nacional',

      contact_eyebrow: '04 / Contacto',
      contact_title: '¿Construimos algo sólido juntos?',
      contact_desc_html:
        'Abierto a incorporarme a equipos de ingeniería como <span class="text-ink font-medium">Junior Full Stack Developer</span> o <span class="text-ink font-medium">DevOps Trainee</span>, así como al desarrollo de aplicaciones web a medida con foco en rendimiento, mantenibilidad y despliegue continuo.',
      contact_channels: 'Canales directos',
      contact_send_email: 'Enviar correo',
      contact_email_subject: 'Contacto Profesional - Portafolio',
      copy_email: 'Copiar correo',
      copy_copied: '¡Copiado! ✓',
      contact_linkedin_desc: 'Perfil profesional y experiencia',
      contact_wa_title: 'WhatsApp Directo',
      contact_cv_title: 'Currículum Vitae (PDF)',
      contact_cv_desc: 'Full Stack & DevOps Trainee',
      footer_home: 'Inicio',
      footer_projects: 'Proyectos',
    },

    en: {
      meta_title: 'Rider Diaz — Junior Full Stack Developer & DevOps Trainee',
      meta_description:
        'Portfolio of Rider Diaz. Junior Full Stack development, Linux/Docker environments, and AI-assisted engineering workflows.',
      nav_projects: 'Projects',
      nav_stack: 'Stack & AI',
      nav_journey: 'Experience',
      nav_contact: 'Contact',
      nav_cv: 'Download CV ↓',
      nav_cta: 'Contact',
      lang_aria: 'Switch language',

      hero_badge: 'Available for remote opportunities and projects',
      hero_role: 'Junior Full Stack Developer & DevOps Trainee',
      hero_title_html:
        'I build functional web applications with <span class="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">engineering judgment</span> and AI-assisted workflows.',
      hero_lead_html:
        'I develop responsive interfaces, server-side logic, and databases by integrating AI engineering tools (<span class="text-ink font-medium">Antigravity, Cursor, Gemini, Copilot, and Claude</span>) to prototype, debug, and deploy faster—backed by hands-on experience in technical infrastructure and operational monitoring.',
      hero_cta_projects: 'View Projects',
      hero_meta_location_label: 'Location',
      hero_meta_location_val: 'Aragua, Venezuela',
      hero_meta_focus_label: 'Focus',
      hero_meta_focus_val: 'Full Stack & DevOps',
      hero_meta_workflow_label: 'Workflow',
      hero_meta_workflow_val: 'AI + Clean Code',
      hero_meta_deploy_label: 'Deployments',
      hero_meta_deploy_val: 'Vercel · GitHub · Linux',

      projects_eyebrow: '01 / Technical Portfolio',
      projects_title: 'Featured Projects',
      projects_subtitle:
        'Web applications built to solve real business needs, field technical reporting, and commercial management.',
      p_demo: 'Live Demo ↗',

      p1_badge: 'Digital Menu & QR Ordering',
      p1_loc: 'San Mateo, Aragua',
      p1_title: 'PanaBurger · Web Developer',
      p1_desc:
        'Interactive catalog and QR ordering flow for a food business. Dark-mode UI designed for fast loading from mobile devices at the table, category filtering (Burgers, Hot Dogs, Lunches, Ice Cream, Drinks), item cards with prices, ratings, and descriptions, store availability status, and order notifications.',
      p1_tag_qr: 'QR Flow',
      p1_foot: 'Dark Mode · Mobile',

      p2_badge: 'Field Reporting & Diagnostics',
      p2_loc: 'Deployed on Vercel',
      p2_title: 'Multiservicios Eduin Díaz · Web Developer',
      p2_desc:
        'Web application for HVAC and refrigeration services. Structures a clear form for client details and field measurements (voltage, amperage, refrigerant, PSI pressure, capacitor, temperature sensors, and thermal protections), optimized for multi-device operational use.',
      p2_tag_diag: 'Tech Diagnostics',
      p2_foot: 'Web App · Field',

      p3_badge: 'Hardware E-Commerce',
      p3_loc: 'Full Stack',
      p3_title: 'MAX TOOLS · Full Stack Developer',
      p3_desc:
        'Dark-mode e-commerce platform for power tools and hardware equipment. Responsive UI built for smooth browsing on mobile and desktop, paired with server-side logic and database integration for product catalog and inventory queries.',
      p3_foot: 'Full Stack · Catalog',

      p4_badge: 'Pharmacy Management',
      p4_loc: 'Team Project',
      p4_title: 'PharmaDev · Frontend Developer',
      p4_desc:
        'Collaborative web platform built using Git and Pull Request workflows. Responsible for visual architecture and responsive implementation of login views, user profile management, and support modules connected to backend services.',
      p4_tag_api: 'API Integration',
      p4_foot: 'Team Project',

      p5_badge: 'Table Orders & Telegram Bot',
      p5_loc: 'Deployed on Vercel',
      p5_title: 'PanaBurger · Order & Notification System',
      p5_desc:
        'Web application in active development for dine-in table ordering, featuring a visual menu by category (burgers, hot dogs, lunches, ice cream, and drinks), table selection, and instant order dispatch with customer notes to a Telegram bot.',
      p5_tag_status: 'In Progress',
      p5_foot: 'Orders · Evolving',

      p6_badge: 'Institutional Landing Page',
      p6_loc: 'Deployed on Vercel',
      p6_title: 'Educational Institute Landing Page · Web Developer',
      p6_desc:
        'Informational and lead-capture website designed to present academic programs, institutional value proposition, and direct contact channels with a clear, responsive layout for mobile and desktop.',
      p6_tag_resp: 'Responsive Design',
      p6_foot: 'Institutional Web · Live',

      stack_eyebrow: '02 / Technical Capabilities',
      stack_title: 'Tech Stack & AI Workflow',
      stack_subtitle:
        'Solid foundation in web development, databases, and Linux environments, enhanced by modern AI engineering tools.',
      s1_kicker: '01 · Frontend',
      s1_title: 'Web Interfaces & Responsive Design',
      s2_kicker: '02 · Backend & Data',
      s2_title: 'Server Logic & Data Persistence',
      s3_kicker: '03 · DevOps & Systems',
      s3_title: 'Environments, Containers & Version Control',
      s4_kicker: '04 · AI-Assisted Engineering Workflow',
      s4_title: 'Real productivity combining engineering judgment + AI',
      s4_desc:
        'I integrate AI environments and models into my daily development cycle to structure components, speed up prototyping, analyze errors, and automate repetitive tasks—always keeping manual code review, functional testing, and architectural control.',

      journey_eyebrow: '03 / Background',
      journey_title: 'Operational Experience & Education',
      exp_heading: 'Work Experience',
      exp1_title: 'Security Camera Operator (CECOM)',
      exp1_dur: '2 months',
      exp1_desc:
        'Continuous CCTV monitoring in a central operations room, early incident detection, coordination with floor staff, footage backups, and daily operational reports.',
      exp2_title: 'Security Camera Installer (CCTV)',
      exp2_dur: '1 year',
      exp2_org: 'Freelance / Multiservicios Eduin Díaz',
      exp2_desc:
        'Installation and structured cabling of analog and IP cameras, DVR/NVR configuration, mobile remote access setup, and on-site technical diagnostics.',

      cert_heading: 'Courses & Certifications',
      cert1_title: 'Fullstack Developer (Basic, Intermediate & Advanced)',
      cert1_desc: 'End-to-end frontend and backend web development',
      cert2_title: 'Docker & Linux Debian Administration',
      cert2_desc: 'Containers, CLI, servers, and Linux environments',
      cert3_title: 'Git, Pull Request & HTML5 / CSS3',
      cert3_desc: 'Collaborative workflows and modern web layout',
      cert4_title: 'Technical & Communicative English Training',
      cert4_desc: 'Documentation reading and professional communication',
      cert4_org: 'Oplesk · National Inst.',

      contact_eyebrow: '04 / Contact',
      contact_title: 'Shall we build something solid together?',
      contact_desc_html:
        'Open to joining engineering teams as a <span class="text-ink font-medium">Junior Full Stack Developer</span> or <span class="text-ink font-medium">DevOps Trainee</span>, as well as building custom web applications focused on performance, maintainability, and continuous deployment.',
      contact_channels: 'Direct channels',
      contact_send_email: 'Send email',
      contact_email_subject: 'Professional Inquiry - Portfolio',
      copy_email: 'Copy email',
      copy_copied: 'Copied! ✓',
      contact_linkedin_desc: 'Professional profile & experience',
      contact_wa_title: 'Direct WhatsApp',
      contact_cv_title: 'Resume / CV (PDF)',
      contact_cv_desc: 'Full Stack & DevOps Trainee',
      footer_home: 'Home',
      footer_projects: 'Projects',
    },

    pt: {
      meta_title: 'Rider Diaz — Desenvolvedor Full Stack Júnior & DevOps Trainee',
      meta_description:
        'Portfólio de Rider Diaz. Desenvolvimento Full Stack Júnior, ambientes Linux/Docker e fluxos de engenharia potencializados por IA.',
      nav_projects: 'Projetos',
      nav_stack: 'Stack & IA',
      nav_journey: 'Trajetória',
      nav_contact: 'Contato',
      nav_cv: 'Baixar CV ↓',
      nav_cta: 'Contato',
      lang_aria: 'Mudar idioma',

      hero_badge: 'Disponível para oportunidades remotas e projetos',
      hero_role: 'Junior Full Stack Developer & DevOps Trainee',
      hero_title_html:
        'Construo aplicações web funcionais com <span class="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">critério técnico</span> e desenvolvimento assistido por IA.',
      hero_lead_html:
        'Desenvolvo interfaces responsivas, lógica de servidor e bancos de dados integrando ferramentas de inteligência artificial (<span class="text-ink font-medium">Antigravity, Cursor, Gemini, Copilot e Claude</span>) para prototipar, depurar e implantar mais rápido, com base em experiência real em infraestrutura técnica e monitoramento operacional.',
      hero_cta_projects: 'Ver Projetos',
      hero_meta_location_label: 'Localização',
      hero_meta_location_val: 'Aragua, Venezuela',
      hero_meta_focus_label: 'Foco',
      hero_meta_focus_val: 'Full Stack & DevOps',
      hero_meta_workflow_label: 'Fluxo de Trabalho',
      hero_meta_workflow_val: 'IA + Código Limpo',
      hero_meta_deploy_label: 'Implantações',
      hero_meta_deploy_val: 'Vercel · GitHub · Linux',

      projects_eyebrow: '01 / Portfólio Técnico',
      projects_title: 'Projetos em Destaque',
      projects_subtitle:
        'Aplicações web desenvolvidas para resolver necessidades reais de negócios, registros técnicos em campo e gestão comercial.',
      p_demo: 'Demo ↗',

      p1_badge: 'Cardápio Digital & Pedidos QR',
      p1_loc: 'San Mateo, Aragua',
      p1_title: 'PanaBurger · Desenvolvedor Web',
      p1_desc:
        'Catálogo interativo e fluxo de pedidos por código QR para negócio gastronômico. Interface em modo escuro pensada para carregamento rápido no celular à mesa, filtragem por categorias (Hambúrgueres, Cachorros-Quentes, Almoços, Sorveteria, Bebidas), cards com preços e avaliações, indicador de disponibilidade e notificações de pedidos.',
      p1_tag_qr: 'Fluxo QR',
      p1_foot: 'Modo escuro · Mobile',

      p2_badge: 'Registro e Diagnóstico Técnico',
      p2_loc: 'Implantado na Vercel',
      p2_title: 'Multiservicios Eduin Díaz · Desenvolvedor Web',
      p2_desc:
        'Aplicação web para serviços de refrigeração e climatização. Estrutura um formulário claro para dados do cliente e medições em campo (tensão, corrente, fluido refrigerante, pressão PSI, capacitor, sensores de temperatura e proteções térmicas), otimizada para uso operacional em diversos dispositivos.',
      p2_tag_diag: 'Diagnóstico Técnico',
      p2_foot: 'Web App · Campo',

      p3_badge: 'E-Commerce de Ferramentas',
      p3_loc: 'Full Stack',
      p3_title: 'MAX TOOLS · Desenvolvedor Full Stack',
      p3_desc:
        'Plataforma e-commerce em modo escuro voltada à venda de ferramentas elétricas e equipamentos de ferragem. Interface responsiva para navegação fluida em celular e desktop, integrada à lógica de servidor e banco de dados para consulta de produtos e estoque.',
      p3_foot: 'Full Stack · Catálogo',

      p4_badge: 'Gestão Farmacêutica',
      p4_loc: 'Projeto em Equipe',
      p4_title: 'PharmaDev · Desenvolvedor Frontend',
      p4_desc:
        'Plataforma web colaborativa desenvolvida sob fluxos de trabalho com Git e Pull Requests. Responsável pela arquitetura visual e desenvolvimento responsivo das telas de login, gerenciamento de perfil e módulos de suporte conectados aos serviços de backend.',
      p4_tag_api: 'Integração API',
      p4_foot: 'Projeto em Equipe',

      p5_badge: 'Comandas & Bot Telegram',
      p5_loc: 'Implantado na Vercel',
      p5_title: 'PanaBurger · Sistema de Pedidos e Notificações',
      p5_desc:
        'Aplicação web em desenvolvimento para registro de pedidos em salão e mesa, catálogo visual por categorias (hambúrgueres, cachorros-quentes, almoços, sorveteria e bebidas), seleção de mesa e envio completo do pedido para um bot do Telegram.',
      p5_tag_status: 'Em ajuste',
      p5_foot: 'Comandas · Em evolução',

      p6_badge: 'Landing Page Institucional',
      p6_loc: 'Implantado na Vercel',
      p6_title: 'Landing Page Instituto Educacional · Desenvolvedor Web',
      p6_desc:
        'Site informativo e de captação projetado para apresentar a oferta acadêmica, proposta institucional e canais de contato direto com estrutura clara e responsiva para dispositivos móveis e desktop.',
      p6_tag_resp: 'Design Responsivo',
      p6_foot: 'Web Institucional · Online',

      stack_eyebrow: '02 / Capacidades Técnicas',
      stack_title: 'Stack Tecnológico & Fluxo com IA',
      stack_subtitle:
        'Base técnica em desenvolvimento web, bancos de dados e ambientes Linux, potencializada por ferramentas modernas de inteligência artificial.',
      s1_kicker: '01 · Frontend',
      s1_title: 'Interfaces Web & Design Responsivo',
      s2_kicker: '02 · Backend & Dados',
      s2_title: 'Lógica de Servidor e Persistência',
      s3_kicker: '03 · DevOps & Sistemas',
      s3_title: 'Ambientes, Contêineres e Controle de Versão',
      s4_kicker: '04 · Fluxo de Engenharia Assistido por IA',
      s4_title: 'Produtividade real combinando critério técnico + IA',
      s4_desc:
        'Utilizo ambientes e modelos de inteligência artificial no ciclo diário de desenvolvimento para estruturar componentes, acelerar a prototipagem, analisar erros e automatizar tarefas repetitivas, mantendo sempre revisão manual, testes funcionais e controle da arquitetura final.',

      journey_eyebrow: '03 / Trajetória',
      journey_title: 'Experiência Operacional & Formação',
      exp_heading: 'Experiência Profissional',
      exp1_title: 'Operador de Câmeras de Segurança (CECOM)',
      exp1_dur: '2 meses',
      exp1_desc:
        'Monitoramento contínuo de sistemas CFTV em central de operações, detecção precoce de incidentes, coordenação com equipe em piso, backup de gravações e relatórios operacionais diários.',
      exp2_title: 'Instalador de Câmeras de Segurança (CFTV)',
      exp2_dur: '1 ano',
      exp2_org: 'Autônomo / Multiservicios Eduin Díaz',
      exp2_desc:
        'Instalação e cabeamento estruturado de câmeras analógicas e IP, configuração de gravadores DVR/NVR, acesso remoto em dispositivos móveis e diagnóstico técnico em campo.',

      cert_heading: 'Cursos e Certificações',
      cert1_title: 'Fullstack Developer (Básico, Intermediário e Avançado)',
      cert1_desc: 'Desenvolvimento web completo frontend e backend',
      cert2_title: 'Docker & Administração Linux Debian',
      cert2_desc: 'Contêineres, terminal, servidores e ambiente Linux',
      cert3_title: 'Git, Pull Request & HTML5 / CSS3',
      cert3_desc: 'Fluxos colaborativos e estruturação web moderna',
      cert4_title: 'Formação em Inglês Técnico e Comunicativo',
      cert4_desc: 'Leitura de documentação e comunicação profissional',
      cert4_org: 'Oplesk · Inst. Nacional',

      contact_eyebrow: '04 / Contato',
      contact_title: 'Vamos construir algo sólido juntos?',
      contact_desc_html:
        'Aberto a integrar equipes de engenharia como <span class="text-ink font-medium">Junior Full Stack Developer</span> ou <span class="text-ink font-medium">DevOps Trainee</span>, além do desenvolvimento de aplicações web sob medida com foco em desempenho, manutenibilidade e entrega contínua.',
      contact_channels: 'Canais diretos',
      contact_send_email: 'Enviar e-mail',
      contact_email_subject: 'Contato Profissional - Portfólio',
      copy_email: 'Copiar e-mail',
      copy_copied: 'Copiado! ✓',
      contact_linkedin_desc: 'Perfil profissional e experiência',
      contact_wa_title: 'WhatsApp Direto',
      contact_cv_title: 'Currículo Vitae (PDF)',
      contact_cv_desc: 'Full Stack & DevOps Trainee',
      footer_home: 'Início',
      footer_projects: 'Projetos',
    },

    fr: {
      meta_title: 'Rider Diaz — Développeur Full Stack Junior & DevOps Trainee',
      meta_description:
        'Portfolio de Rider Diaz. Développement Full Stack Junior, environnements Linux/Docker et flux d’ingénierie assistés par IA.',
      nav_projects: 'Projets',
      nav_stack: 'Stack & IA',
      nav_journey: 'Parcours',
      nav_contact: 'Contact',
      nav_cv: 'Télécharger CV ↓',
      nav_cta: 'Contacter',
      lang_aria: 'Changer de langue',

      hero_badge: 'Disponible pour des opportunités à distance et des projets',
      hero_role: 'Junior Full Stack Developer & DevOps Trainee',
      hero_title_html:
        'Je conçois des applications web fonctionnelles avec <span class="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400">rigueur technique</span> et développement assisté par IA.',
      hero_lead_html:
        'Je développe des interfaces responsives, de la logique serveur et des bases de données en intégrant des outils d’IA (<span class="text-ink font-medium">Antigravity, Cursor, Gemini, Copilot et Claude</span>) pour prototyper, déboguer et déployer plus vite, fort d’une expérience concrète en infrastructure technique et supervision opérationnelle.',
      hero_cta_projects: 'Voir les Projets',
      hero_meta_location_label: 'Localisation',
      hero_meta_location_val: 'Aragua, Venezuela',
      hero_meta_focus_label: 'Spécialité',
      hero_meta_focus_val: 'Full Stack & DevOps',
      hero_meta_workflow_label: 'Méthode',
      hero_meta_workflow_val: 'IA + Code Propre',
      hero_meta_deploy_label: 'Déploiements',
      hero_meta_deploy_val: 'Vercel · GitHub · Linux',

      projects_eyebrow: '01 / Portfolio Technique',
      projects_title: 'Projets Sélectionnés',
      projects_subtitle:
        'Applications web développées pour répondre à de vrais besoins métier, relevés techniques sur le terrain et gestion commerciale.',
      p_demo: 'Démo ↗',

      p1_badge: 'Menu Digital & Commandes QR',
      p1_loc: 'San Mateo, Aragua',
      p1_title: 'PanaBurger · Développeur Web',
      p1_desc:
        'Catalogue interactif et parcours de commande par QR code pour un restaurant. Interface en mode sombre optimisée pour mobile à table, filtrage par catégories (Burgers, Hot-dogs, Déjeuners, Glaces, Boissons), fiches produits avec prix et notes, indicateur de disponibilité et notifications de commande.',
      p1_tag_qr: 'Parcours QR',
      p1_foot: 'Mode sombre · Mobile',

      p2_badge: 'Suivi & Diagnostic Technique',
      p2_loc: 'Déployé sur Vercel',
      p2_title: 'Multiservicios Eduin Díaz · Développeur Web',
      p2_desc:
        'Application web pour les services de réfrigération et climatisation. Structure un formulaire clair pour les données client et les mesures sur site (tension, ampérage, réfrigérant, pression PSI, condensateur, capteurs de température et protections thermiques), optimisée pour tout appareil.',
      p2_tag_diag: 'Diagnostic Technique',
      p2_foot: 'Web App · Terrain',

      p3_badge: 'E-Commerce Outillage',
      p3_loc: 'Full Stack',
      p3_title: 'MAX TOOLS · Développeur Full Stack',
      p3_desc:
        'Plateforme e-commerce en mode sombre dédiée à la vente d’outils électriques et de quincaillerie. Interface responsive fluide sur mobile et ordinateur, associée à une logique serveur et base de données pour la gestion des produits et des stocks.',
      p3_foot: 'Full Stack · Catalogue',

      p4_badge: 'Gestion Pharmaceutique',
      p4_loc: 'Projet d’Équipe',
      p4_title: 'PharmaDev · Développeur Frontend',
      p4_desc:
        'Plateforme web collaborative développée avec Git et Pull Requests. Responsable de l’architecture visuelle et de l’intégration responsive des vues de connexion, gestion du profil utilisateur et modules de support connectés aux services backend.',
      p4_tag_api: 'Intégration API',
      p4_foot: 'Projet d’Équipe',

      p5_badge: 'Commandes & Bot Telegram',
      p5_loc: 'Déployé sur Vercel',
      p5_title: 'PanaBurger · Système de Commandes & Notifications',
      p5_desc:
        'Application web en cours d’évolution pour la prise de commandes en salle, catalogue visuel par catégories (burgers, hot-dogs, déjeuners, glaces et boissons), sélection de table et envoi de la commande complète vers un bot Telegram.',
      p5_tag_status: 'En cours',
      p5_foot: 'Commandes · Évolutif',

      p6_badge: 'Landing Page Institutionnelle',
      p6_loc: 'Déployé sur Vercel',
      p6_title: 'Landing Page Institut Éducatif · Développeur Web',
      p6_desc:
        'Site vitrine et d’acquisition conçu pour présenter l’offre académique, la proposition institutionnelle et les canaux de contact direct avec une mise en page claire et responsive.',
      p6_tag_resp: 'Design Responsive',
      p6_foot: 'Site Institutionnel · En ligne',

      stack_eyebrow: '02 / Compétences Techniques',
      stack_title: 'Stack Technique & Flux IA',
      stack_subtitle:
        'Base solide en développement web, bases de données et environnements Linux, renforcée par les outils modernes d’intelligence artificielle.',
      s1_kicker: '01 · Frontend',
      s1_title: 'Interfaces Web & Design Responsive',
      s2_kicker: '02 · Backend & Données',
      s2_title: 'Logique Serveur & Persistance',
      s3_kicker: '03 · DevOps & Systèmes',
      s3_title: 'Environnements, Conteneurs & Versioning',
      s4_kicker: '04 · Ingénierie Assistée par IA',
      s4_title: 'Productivité réelle alliant rigueur technique + IA',
      s4_desc:
        'J’intègre des environnements et modèles d’IA dans mon cycle quotidien de développement pour structurer les composants, accélérer le prototypage, analyser les erreurs et automatiser les tâches répétitives, tout en gardant la revue manuelle, les tests et le contrôle de l’architecture.',

      journey_eyebrow: '03 / Parcours',
      journey_title: 'Expérience Opérationnelle & Formation',
      exp_heading: 'Expérience Professionnelle',
      exp1_title: 'Opérateur de Vidéosurveillance (CECOM)',
      exp1_dur: '2 mois',
      exp1_desc:
        'Surveillance continue des systèmes CCTV en centre opérationnel, détection précoce des incidents, coordination avec le personnel sur site, sauvegarde des enregistrements et rapports quotidiens.',
      exp2_title: 'Installateur de Caméras de Sécurité (CCTV)',
      exp2_dur: '1 an',
      exp2_org: 'Indépendant / Multiservicios Eduin Díaz',
      exp2_desc:
        'Installation et câblage structuré de caméras analogiques et IP, configuration d’enregistreurs DVR/NVR, accès à distance sur mobile et diagnostic technique sur site.',

      cert_heading: 'Cours & Certifications',
      cert1_title: 'Développeur Fullstack (Basique, Intermédiaire & Avancé)',
      cert1_desc: 'Développement web complet frontend et backend',
      cert2_title: 'Docker & Administration Linux Debian',
      cert2_desc: 'Conteneurs, terminal, serveurs et environnement Linux',
      cert3_title: 'Git, Pull Request & HTML5 / CSS3',
      cert3_desc: 'Flux collaboratifs et intégration web moderne',
      cert4_title: 'Formation en Anglais Technique et Professionnel',
      cert4_desc: 'Lecture de documentation et communication professionnelle',
      cert4_org: 'Oplesk · Inst. National',

      contact_eyebrow: '04 / Contact',
      contact_title: 'Construisons quelque chose de solide ensemble ?',
      contact_desc_html:
        'Ouvert à rejoindre des équipes d’ingénierie en tant que <span class="text-ink font-medium">Junior Full Stack Developer</span> ou <span class="text-ink font-medium">DevOps Trainee</span>, ainsi qu’au développement d’applications web sur mesure axées sur la performance, la maintenabilité et le déploiement continu.',
      contact_channels: 'Canaux directs',
      contact_send_email: 'Envoyer un e-mail',
      contact_email_subject: 'Contact Professionnel - Portfolio',
      copy_email: "Copier l'e-mail",
      copy_copied: 'Copié ! ✓',
      contact_linkedin_desc: 'Profil professionnel et expérience',
      contact_wa_title: 'WhatsApp Direct',
      contact_cv_title: 'Curriculum Vitae (PDF)',
      contact_cv_desc: 'Full Stack & DevOps Trainee',
      footer_home: 'Accueil',
      footer_projects: 'Projets',
    },
  };

  const SUPPORTED = Object.keys(TRANSLATIONS);
  let currentLang = 'es';

  function getSavedLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang');
      if (urlLang && SUPPORTED.includes(urlLang.toLowerCase())) {
        return urlLang.toLowerCase();
      }
      const stored = localStorage.getItem('portfolio_lang');
      if (stored && SUPPORTED.includes(stored)) {
        return stored;
      }
    } catch {
      // Ignorar si localStorage no está disponible
    }
    return 'es';
  }

  function applyLanguage(lang) {
    const target = SUPPORTED.includes(lang) ? lang : 'es';
    const dict = TRANSLATIONS[target];
    currentLang = target;

    document.documentElement.lang = target;
    document.title = dict.meta_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta_description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dict.meta_title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.meta_description);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    const mailtoLink = document.getElementById('contact-mailto');
    if (mailtoLink) {
      mailtoLink.setAttribute(
        'href',
        `mailto:rideralbertodiaz1210@gmail.com?subject=${encodeURIComponent(dict.contact_email_subject)}`
      );
    }

    const langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.setAttribute('aria-label', dict.lang_aria);

    const langCurrent = document.getElementById('lang-current');
    if (langCurrent) langCurrent.textContent = target.toUpperCase();

    document.querySelectorAll('.lang-option').forEach((opt) => {
      const isActive = opt.getAttribute('data-lang') === target;
      opt.classList.toggle('bg-emerald-500/10', isActive);
      opt.classList.toggle('text-emerald-300', isActive);
      opt.classList.toggle('text-muted', !isActive);
      opt.setAttribute('aria-selected', String(isActive));
    });

    try {
      localStorage.setItem('portfolio_lang', target);
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  // Exponer traducciones activas para main.js (botón copiar correo)
  window.PORTFOLIO_I18N = {
    getCurrentDict: () => TRANSLATIONS[currentLang] || TRANSLATIONS.es,
    setLanguage: applyLanguage,
  };

  // Control del menú desplegable de idiomas
  const switcher = document.getElementById('lang-switcher');
  const langBtn = document.getElementById('lang-btn');
  const langMenu = document.getElementById('lang-menu');

  if (switcher && langBtn && langMenu) {
    const closeMenu = () => {
      langMenu.classList.add('hidden');
      langBtn.setAttribute('aria-expanded', 'false');
    };

    const toggleMenu = () => {
      const isHidden = langMenu.classList.contains('hidden');
      langMenu.classList.toggle('hidden', !isHidden);
      langBtn.setAttribute('aria-expanded', String(isHidden));
    };

    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    langMenu.querySelectorAll('.lang-option').forEach((option) => {
      option.addEventListener('click', () => {
        const chosen = option.getAttribute('data-lang');
        if (chosen) applyLanguage(chosen);
        closeMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (!switcher.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  applyLanguage(getSavedLang());
})();
