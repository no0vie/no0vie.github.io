import type { Achievement, Content, Localized } from './schema';
import { careerSkills } from './skills';

const localized = (ru: string, en: string): Localized => ({ ru, en });
const achievement = (id: string, ru: string, en: string): Achievement => ({
  id,
  text: localized(ru, en),
  evidence: 'confirmed',
  publishable: true,
});

export const mtsArchitectureAchievement = localized(
  'Спроектировал расширяемую архитектуру мастера каскадных кампаний с единым контрактом каналов и изоляцией их форм и бизнес-логики. Добавление нового канала или замена редактора стали занимать 1–2 рабочих дня, включая исправления после тестирования, вместо примерно двухнедельного спринта в прежнем механизме сопоставимой функциональности.',
  'Designed an extensible cascade campaign wizard with a shared channel contract and isolated channel-specific forms and business logic. Adding a channel or replacing an editor took 1–2 working days, including fixes after testing, versus approximately a two-week sprint in the previous implementation of comparable functionality.',
);

export const mtsOutcome = localized(
  'По оценке руководства, мастер каскадных кампаний был реализован в согласованные сроки, оправдал ожидания заказчика и показал положительный коммерческий результат.',
  "According to management, the cascade campaign wizard was delivered on schedule, met the customer's expectations, and achieved a positive commercial outcome.",
);

export const mtsExtensibilityHighlight = {
  id: 'extensible-architecture',
  heading: localized(
    'Архитектура, рассчитанная на развитие',
    'Architecture designed for extensibility',
  ),
  text: localized(
    'Спроектировал расширяемую архитектуру мастера каскадных кампаний, изолировав логику отдельных каналов и их формы от общего сценария. Благодаря этому добавление нового канала или замена редактора стали занимать 1–2 рабочих дня, включая исправления после тестирования, вместо примерно двухнедельного спринта в существовавшем механизме с аналогичной функциональностью.',
    'Designed an extensible cascade campaign wizard architecture, separating channel-specific logic and forms from the shared workflow. This reduced the effort required to add a new channel or replace an editor to 1–2 working days, including post-testing fixes, compared with approximately a two-week sprint in the existing implementation of similar functionality.',
  ),
} as const;

// Source: SPEC.md §7–8 and the repository's pre-existing public index.html.
// Remaining editorial TODOs (not public claims): address experiment outcome and
// AI-assisted testing status. Contacts, English self-assessment and project statuses are owner-approved.
export const seedContent = {
  profile: {
    name: localized('Евгений Новиков', 'Eugene Novikov'),
    role: localized(
      'Старший разработчик ПО (фокус на фронтенде)',
      'Senior Software Engineer (Frontend-focused)',
    ),
    about: localized(
      'Разрабатываю программные продукты с 2015 года — от ПО для информационных табло до крупных веб-платформ. Проектирую расширяемую архитектуру, развиваю продуктовые сценарии и участвую в обеспечении надёжности production-систем. Провожу код-ревью и помогаю коллегам развиваться. Применяю AI-first Engineering и Spec-Driven Development в коммерческой разработке и собственных проектах: формализую требования и архитектурные решения, использую AI-агентов для реализации, анализа изменений и подготовки тестов, сохраняя инженерный контроль над результатом.',
      'I have been building software products since 2015, from information display systems to large-scale web platforms. I design extensible architectures, improve product workflows, and contribute to production reliability. I review code and mentor fellow engineers. I apply AI-first engineering and Spec-Driven Development in commercial and personal projects, using specifications to clarify requirements and architectural decisions and AI agents to support implementation, change analysis, and testing while retaining engineering ownership of the result.',
    ),
    education: localized(
      'Ярославский государственный университет им. П. Г. Демидова. Бакалавр по направлению «Прикладная математика и информатика», 2018. Английский — B1 (самооценка): читаю техническую документацию и уверенно общаюсь по рабочим вопросам.',
      'P. G. Demidov Yaroslavl State University. Bachelor’s degree in Applied Mathematics and Informatics, 2018. English — B1 (self-assessed): I read technical documentation and communicate comfortably on work topics.',
    ),
    github: 'https://github.com/no0vie',
    contacts: {
      emails: ['eugene.malin765@gmail.com', 'evgeniys-nov@yandex.ru'],
      telegram: 'https://t.me/no_0vie',
      whatsapp: 'https://wa.me/qr/XFZZQSNXJCSBL1',
    },
    updated: '2026-11-30',
  },
  availability: {
    status: 'available',
    label: localized('Рассматриваю предложения', 'Open to opportunities'),
    updatedAt: '2026-10-22',
    source: 'manual',
  },
  careerMilestones: [
    {
      id: 'tensor-scholarship',
      afterExperienceId: 'fruct',
      beforeExperienceId: 'tensor',
      title: localized('Переход в Тензор', 'Transition to Tensor'),
      text: localized(
        'В Тензор попал через студенческую стипендиальную программу. К заключительному техническому собеседованию подготовил собственный проект «Крестики-нолики» — один из ранних проектов, сохранившихся на GitHub.',
        'Joined Tensor through its student scholarship programme. Built a Tic-Tac-Toe project for the final technical interview; the early project is still available on GitHub.',
      ),
      githubUrl: 'https://github.com/no0vie/tic-tac-toe',
    },
  ],
  highlights: [
    mtsExtensibilityHighlight,
    {
      id: 'address-cache',
      heading: localized('Снижение нагрузки на адресный сервис', 'Reduced address-service load'),
      text: localized(
        'Участвовал в оптимизации кеширования адресных данных в Memcached, снизившей нагрузку на адресный сервис.',
        'Contributed to Memcached address-data caching improvements that reduced load on the address service.',
      ),
    },
    {
      id: 'public-service-reliability',
      heading: localized('Надёжность публичных сервисов', 'Public-facing service reliability'),
      text: localized(
        'Повысил надёжность существующего публичного веб-сервиса: улучшил изоляцию тестовых сред и надёжность интеграций, усилил серверную валидацию и внедрил дополнительную защиту API. Обеспечил оперативный выпуск исправления в production во взаимодействии с бизнес-подразделением.',
        'Improved the reliability of an existing public-facing web service by strengthening test-environment isolation, integration reliability, server-side validation, and API protection. Delivered a timely production fix in collaboration with business stakeholders.',
      ),
    },
  ],
  skills: careerSkills,
  experience: [
    {
      id: 'mts-web-services',
      employer: localized('МТС Веб Сервисы', 'MTS Web Services'),
      role: localized('Ведущий разработчик', 'Senior Developer'),
      start: '2024-05',
      datePrecision: 'exact',
      overview: localized(
        'Разработка продуктов OMNI и ORP: интерфейсы управления коммуникациями и кампаниями, архитектура фронтенда и инженерные инструменты.',
        'Developing OMNI and ORP: campaign and communications management interfaces, frontend architecture, and engineering tools.',
      ),
      outcome: mtsOutcome,
      links: [
        { label: 'OMNI', url: 'https://omnichannel.mts.ru/' },
        { label: 'ORP', url: 'https://orp.mts.ru/' },
        { label: 'CRM Trends', url: 'https://omnichannel.mts.ru/crmtrends' },
      ],
      achievements: [
        achievement(
          'campaign-wizard',
          mtsArchitectureAchievement.ru,
          mtsArchitectureAchievement.en,
        ),
        achievement(
          'template-editors',
          'Перевёл SMS и MMS на новые редакторы шаблонов без существенной переработки общего сценария мастера.',
          "Migrated SMS and MMS to new template editors without major changes to the wizard's shared workflow.",
        ),
        achievement(
          'validation-feedback',
          'Реализовал ограничения пользовательских сценариев, клиентскую валидацию и преобразование ошибок публичного API в понятные сообщения.',
          'Implemented user-flow constraints, client-side validation, and clear messages for public API errors.',
        ),
        achievement(
          'data-tooling',
          'Использовал Node.js и NestJS для подготовки и преобразования данных; работал над инженерными скриптами и переносимостью развёртывания в Linux.',
          'Used Node.js and NestJS for data preparation and transformation; worked on engineering scripts and Linux deployment portability.',
        ),
        achievement(
          'public-service-reliability',
          'Повысил надёжность существующего публичного веб-сервиса: улучшил изоляцию тестовых сред и надёжность интеграций, усилил серверную валидацию и внедрил дополнительную защиту API. Обеспечил оперативный выпуск исправления в production во взаимодействии с бизнес-подразделением.',
          'Improved the reliability of an existing public-facing web service by strengthening test-environment isolation, integration reliability, server-side validation, and API protection. Delivered a timely production fix in collaboration with business stakeholders.',
        ),
        achievement(
          'regulatory-compliance',
          'В рамках комплексного развития публичных лендингов адаптировал общие технические решения к требованиям законодательства о персональных данных (152-ФЗ) с целью снижения правовых и финансовых рисков компании.',
          'Adapted shared technical solutions across public-facing landing pages to support applicable personal data protection requirements and mitigate regulatory and financial risks.',
        ),
        achievement(
          'crm-trends-landing',
          'Разработал новый лендинг для отраслевого мероприятия за один вечер с использованием AI-инструментов.',
          'Delivered a new event landing page in a single evening using AI-assisted development tools.',
        ),
        achievement(
          'ai-first-sdd',
          'Применяю AI-first Engineering и Spec-Driven Development в коммерческой разработке: формализую требования и архитектурные решения, использую AI-агентов для реализации, анализа изменений, подготовки тестов и проверки результатов, сохраняя инженерный контроль.',
          'Apply AI-first engineering and Spec-Driven Development in commercial software delivery: formalize requirements and architectural decisions, and use AI agents to support implementation, change analysis, test preparation, and result verification while retaining engineering ownership.',
        ),
      ],
      technologies: [
        'React',
        'TypeScript',
        'MobX',
        'NestJS',
        'Next.js',
        'Jest',
        'Playwright',
        'Webpack',
        'Ant Design',
      ],
      skills: [
        { skillId: 'react' },
        { skillId: 'typescript' },
        { skillId: 'modular-frontend', achievementId: 'campaign-wizard' },
        { skillId: 'cascade-editor', achievementId: 'campaign-wizard' },
        { skillId: 'api-design', achievementId: 'validation-feedback' },
        { skillId: 'ux-validation', achievementId: 'validation-feedback' },
        { skillId: 'nestjs-bff', achievementId: 'data-tooling' },
        { skillId: 'architecture-tradeoffs', achievementId: 'campaign-wizard' },
        { skillId: 'production-reliability', achievementId: 'public-service-reliability' },
        { skillId: 'api-security', achievementId: 'public-service-reliability' },
        { skillId: 'regulatory-compliance', achievementId: 'regulatory-compliance' },
        { skillId: 'mentoring', graphVisible: false },
      ],
      caseStudySlugs: ['campaign-wizard', 'public-service-reliability'],
    },
    {
      id: 'yandex-market',
      employer: localized('Яндекс Маркет', 'Yandex Market'),
      role: localized('Разработчик интерфейсов', 'Interface Developer'),
      start: '2021-03',
      end: '2024-05',
      datePrecision: 'exact',
      overview: localized(
        'Продуктовая разработка корзины, оформления заказа и управления адресами, включая эксплуатацию сервисов и развитие фронтенд-архитектуры.',
        'Product development for cart, checkout, and address management, alongside production operations and frontend architecture work.',
      ),
      achievements: [
        achievement(
          'checkout-addresses',
          'Разрабатывал интерфейсы корзины, оформления заказа и панели управления адресами пользователей.',
          'Developed cart and checkout interfaces and user address management panels.',
        ),
        achievement(
          'production-on-call',
          'Во время дежурств отслеживал состояние сервисов в Grafana, расследовал инциденты и аномальный трафик, взаимодействовал с командой безопасности; применял ограничение запросов и масштабирование инстансов, когда это требовалось.',
          'Monitored service health in Grafana during production on-call shifts, investigated incidents and anomalous traffic, and coordinated with security; applied throttling and instance scaling where appropriate.',
        ),
        achievement(
          'microfrontends',
          'Участвовал в становлении и развитии микрофронтенд-архитектуры.',
          'Contributed to the introduction and evolution of microfrontend architecture.',
        ),
        achievement(
          'address-cache',
          'Участвовал в оптимизации кеширования адресных данных в Memcached: нагрузка на адресный сервис снизилась, влияние на метрики рендеринга страниц было положительным, но умеренным.',
          'Contributed to Memcached address-data caching improvements that reduced address service load, with a positive but modest effect on frontend page-render metrics.',
        ),
        achievement(
          'map-preloading',
          'Работал над предварительной загрузкой карты на фронтенде для повышения отзывчивости сценариев работы с адресами.',
          'Worked on frontend map preloading to improve responsiveness in address flows.',
        ),
        achievement(
          'ab-experiments',
          'Участвовал в продуктовых A/B-экспериментах.',
          'Participated in product A/B experiments.',
        ),
        achievement(
          'reviews-mentoring',
          'Регулярно проводил ревью кода, участвовал в релизах, наставничестве и адаптации новых коллег.',
          'Regularly reviewed code and contributed to releases, mentoring, and onboarding.',
        ),
      ],
      links: [],
      technologies: [
        'React',
        'TypeScript',
        'Redux',
        'Redux-Observable',
        'Memcached',
        'Jest',
        'Testament',
        'Webpack',
        'Grafana',
        'Apiary',
      ],
      skills: [
        { skillId: 'react' },
        { skillId: 'typescript' },
        { skillId: 'microfrontends', achievementId: 'microfrontends' },
        { skillId: 'frontend-performance', achievementId: 'map-preloading' },
        { skillId: 'caching', achievementId: 'address-cache' },
        { skillId: 'monitoring', achievementId: 'production-on-call' },
        { skillId: 'ab-testing', achievementId: 'ab-experiments' },
        { skillId: 'mentoring', achievementId: 'reviews-mentoring' },
      ],
      caseStudySlugs: [],
    },
    {
      id: 'tensor',
      employer: localized('Тензор', 'Tensor'),
      role: localized('Инженер-программист', 'Software Engineer'),
      start: '2017-01',
      end: '2021-03',
      datePrecision: 'exact',
      overview: localized(
        'Разработка и сопровождение корпоративных веб-приложений для автоматизации бизнес- и кадровых процессов.',
        'Developed and maintained enterprise web applications supporting business and HR processes.',
      ),
      achievements: [
        achievement(
          'business-interfaces',
          'Разрабатывал и развивал интерфейсы корпоративных бизнес-приложений на JavaScript/TypeScript и WaSaby.',
          'Built and evolved enterprise application interfaces with JavaScript/TypeScript and WaSaby.',
        ),
        achievement(
          'sql-optimization',
          'Оптимизировал SQL-запросы к PostgreSQL: перерабатывал сложные запросы и подзапросы, создавал индекс для повышения производительности.',
          'Optimized PostgreSQL queries by rewriting complex SQL queries and subqueries and adding an index to improve performance.',
        ),
        achievement(
          'maintenance',
          'Сопровождал существующие приложения, исправлял ошибки и развивал функциональность.',
          'Maintained existing applications, fixed bugs, and delivered new functionality.',
        ),
        achievement(
          'tensor-mentoring',
          'Был одним из кураторов Tensor Hack: помогал начинающим разработчикам с техническими решениями и реализацией проектов.',
          'Served as one of the mentors at Tensor Hack, helping junior developers with technical decisions and project implementation.',
        ),
      ],
      links: [],
      technologies: ['JavaScript', 'TypeScript', 'WaSaby', 'Less', 'Python', 'PostgreSQL', 'SQL'],
      skills: [
        { skillId: 'web-ui', achievementId: 'business-interfaces' },
        { skillId: 'typescript', achievementId: 'business-interfaces' },
        { skillId: 'postgresql', achievementId: 'sql-optimization' },
        { skillId: 'sql-optimization', achievementId: 'sql-optimization' },
        { skillId: 'mentoring', achievementId: 'tensor-mentoring' },
      ],
      caseStudySlugs: [],
    },
    {
      id: 'fruct',
      employer: localized(
        'Лаборатория FRUCT, Ярославский государственный университет им. П. Г. Демидова',
        'FRUCT Laboratory, P. G. Demidov Yaroslavl State University',
      ),
      role: localized(
        'Разработчик ПО (внештатная почасовая работа)',
        'Software Developer (part-time, hourly paid contractor)',
      ),
      start: '2015-10',
      end: '2016-12',
      datePrecision: 'exact',
      overview: localized(
        'Разработка систем управления светодиодными информационными табло и несложных веб-интерфейсов для их настройки.',
        'Developed LED information-display control systems and simple web interfaces for configuring them.',
      ),
      achievements: [
        achievement(
          'glass-factory-display',
          'Самостоятельно разработал конкретное программное обеспечение для управления информационными табло стекольного завода в Гусь-Хрустальном.',
          'Independently developed the specific software used to control information displays for a glass factory in Gus-Khrustalny.',
        ),
        achievement(
          'fuel-sports-displays',
          'Участвовал в разработке решений для информационных табло АЗС и спортивных объектов.',
          'Contributed to information-display solutions for fuel stations and sports venues.',
        ),
        achievement(
          'display-web-interface',
          'Разрабатывал серверную часть на Java и Spring Boot и адаптивные веб-интерфейсы с использованием Foundation.',
          'Developed Java/Spring Boot backend functionality and responsive web interfaces using Foundation.',
        ),
        achievement(
          'aurora-hackathon',
          'Участвовал в хакатоне по созданию приложения для мобильной ОС «Аврора» на C++ и QML.',
          'Participated in a hackathon developing an application for the Aurora mobile operating system using C++ and QML.',
        ),
      ],
      links: [],
      technologies: ['Java', 'Kotlin', 'Spring Boot', 'Foundation'],
      skills: [
        { skillId: 'qml-cpp', achievementId: 'aurora-hackathon' },
        { skillId: 'web-ui', achievementId: 'display-web-interface' },
        { skillId: 'spring-boot', achievementId: 'display-web-interface' },
      ],
      caseStudySlugs: [],
    },
  ],
  projects: [
    {
      slug: 'pantry',
      title: localized('Pantry', 'Pantry'),
      category: 'application',
      summary: localized(
        'Приложение для ведения рецептов и списков покупок. Оно объединяет совместимые количества одинаковых продуктов, поддерживает пользовательские единицы измерения и хранит данные локально в браузере.',
        'An application for managing recipes and shopping lists. It combines compatible quantities of the same product, supports custom units, and stores data locally in the browser.',
      ),
      stage: 'released',
      tech: ['React', 'TypeScript', 'Vite', 'MobX', 'Ant Design', 'Playwright'],
      githubUrl: 'https://github.com/no0vie/pantry',
      public: true,
    },
    {
      slug: 'magic-ball',
      title: localized('Magic Ball', 'Magic Ball'),
      category: 'game',
      summary: localized(
        'Шуточная браузерная игра-предсказатель: пользователь задаёт вопрос и получает случайный ответ с учётом его веса. Наборы ответов можно настраивать, импортировать и экспортировать, а история и настройки сохраняются в браузере.',
        'A playful browser fortune-telling game: ask a question and receive a weighted random answer. Answer sets can be customized, imported, and exported, while history and settings stay in the browser.',
      ),
      stage: 'in-progress',
      tech: ['Vue 3', 'JavaScript', 'Vuex', 'Vue Router', 'Vite', 'Playwright'],
      githubUrl: 'https://github.com/no0vie/magic-ball',
      public: true,
    },
    {
      slug: 'brnchly',
      title: localized('brnchly', 'brnchly'),
      category: 'engineering-tool',
      summary: localized(
        'Инженерный инструментарий для моделирования, компоновки, отображения и редактирования графов развития. Независимое TypeScript-ядро и React-рендерер используются в разделе Evolution этого портфолио для графа из данных резюме с масштабированием, выбором узлов и воспроизведением развития.',
        'An engineering toolkit for modelling, laying out, rendering, and editing evolution graphs. Its framework-independent TypeScript core and React renderer power this portfolio’s Evolution view, including zoom, node selection, and progression playback over résumé data.',
      ),
      status: localized('Кандидат на выпуск v1.0', 'v1.0 release candidate'),
      stage: 'in-progress',
      tech: ['TypeScript', 'React'],
      githubUrl: 'https://github.com/no0vie/brnchly',
      public: true,
    },
    {
      slug: 'riply',
      title: localized('Riply', 'Riply'),
      category: 'game',
      summary: localized(
        'Концепция игровой механики о рыбалке для Telegram-бота. Идея сохранена в каталоге отдельно от реализованных приложений.',
        'A fishing game concept designed for a Telegram bot. The idea remains in the catalogue separately from implemented applications.',
      ),
      stage: 'concept',
      tech: [],
      public: true,
    },
    {
      slug: 'cave-escaper',
      title: localized('Cave Escaper', 'Cave Escaper'),
      category: 'game',
      summary: localized(
        'Концепция приключенческой игры для Telegram-бота, построенной вокруг побега из пещеры. Идея сохранена в каталоге отдельно от реализованных приложений.',
        'An adventure game concept for a Telegram bot, centred on escaping a cave. The idea remains in the catalogue separately from implemented applications.',
      ),
      stage: 'concept',
      tech: [],
      public: true,
    },
  ],
} satisfies Content;
