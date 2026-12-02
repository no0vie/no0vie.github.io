import { describe, expect, it } from 'vitest';
import { cases } from '../src/content/cases';
import {
  achievementSchema,
  availability,
  availabilitySchema,
  careerMilestones,
  contentSchema,
  experience,
  experienceSchema,
  highlights,
  localizedSchema,
  locales,
  monthSchema,
  profile,
  profileSchema,
  projectSchema,
  projects,
  skillGroupSchema,
  skillGroups,
  skills,
  sortExperience,
  validateContent,
} from '../src/content';

const bilingual = { ru: 'Текст', en: 'Text' };

describe('approved bilingual content', () => {
  it('validates the complete seed content', () => {
    expect(locales).toEqual(['ru', 'en']);
    expect(
      validateContent({
        profile,
        availability,
        careerMilestones,
        experience,
        skills,
        highlights,
        projects,
      }),
    ).toEqual({
      profile,
      availability,
      careerMilestones,
      experience,
      skills,
      highlights,
      projects,
    });
    expect(experience.map(({ id }) => id)).toEqual([
      'mts-web-services',
      'yandex-market',
      'tensor',
      'fruct',
    ]);
    expect(projects.map(({ slug }) => slug)).toEqual([
      'pantry',
      'magic-ball',
      'brnchly',
      'riply',
      'cave-escaper',
    ]);
    expect(experience.find(({ id }) => id === 'mts-web-services')?.caseStudySlugs).toEqual([
      'campaign-wizard',
      'public-service-reliability',
    ]);
    expect(cases.map(({ slug }) => slug)).toEqual([
      'campaign-wizard',
      'public-service-reliability',
    ]);
    expect(experience.find(({ id }) => id === 'mts-web-services')?.links).toEqual([
      { label: 'OMNI', url: 'https://omnichannel.mts.ru/' },
      { label: 'ORP', url: 'https://orp.mts.ru/' },
      { label: 'CRM Trends', url: 'https://omnichannel.mts.ru/crmtrends' },
    ]);
  });

  it.each([{ ru: 'Текст' }, { ru: ' ', en: 'Text' }, { ...bilingual, de: 'Text' }])(
    'rejects incomplete or extra translations: %j',
    (value) => {
      expect(localizedSchema.safeParse(value).success).toBe(false);
    },
  );

  it.each(['unverified', 'estimated', 'reported', 'observed'])(
    'rejects %s evidence',
    (evidence) => {
      expect(
        achievementSchema.safeParse({ id: 'example', text: bilingual, evidence, publishable: true })
          .success,
      ).toBe(false);
    },
  );

  it('rejects private achievements and undeclared metrics', () => {
    const achievement = {
      id: 'example',
      text: bilingual,
      evidence: 'confirmed',
      publishable: true,
    };
    expect(achievementSchema.safeParse({ ...achievement, publishable: false }).success).toBe(false);
    expect(achievementSchema.safeParse({ ...achievement, metric: '10%' }).success).toBe(false);
    expect(
      contentSchema.safeParse({
        profile,
        availability,
        careerMilestones,
        experience,
        highlights,
        projects,
        privateNotes: 'not public',
      }).success,
    ).toBe(false);
  });

  it('allows only explicitly approved public contacts and profile links', () => {
    expect(profile.contacts).toEqual({
      emails: ['eugene.malin765@gmail.com', 'evgeniys-nov@yandex.ru'],
      telegram: 'https://t.me/no_0vie',
      whatsapp: 'https://wa.me/qr/XFZZQSNXJCSBL1',
    });

    expect(availability).toEqual({
      status: 'available',
      label: { ru: 'Рассматриваю предложения', en: 'Open to opportunities' },
      updatedAt: '2026-10-22',
      source: 'manual',
    });
    expect(availabilitySchema.safeParse(availability).success).toBe(true);
    expect(profileSchema.safeParse({ ...profile, phone: '+123456789' }).success).toBe(false);
    expect(
      profileSchema.safeParse({
        ...profile,
        contacts: { ...profile.contacts, emails: ['private@example.com'] },
      }).success,
    ).toBe(false);
    expect(
      profileSchema.safeParse({
        ...profile,
        contacts: { ...profile.contacts, whatsapp: 'https://wa.me/no_0vie' },
      }).success,
    ).toBe(false);
    expect(
      profileSchema.safeParse({ ...profile, github: 'https://github.com/unknown' }).success,
    ).toBe(false);
  });

  it('requires real update dates', () => {
    expect(profileSchema.safeParse({ ...profile, updated: '2026-02-30' }).success).toBe(false);
    expect(profileSchema.safeParse({ ...profile, updated: '2024-02-29' }).success).toBe(true);
  });

  it.each(['2024-00', '2024-13', '2024-1', '24-01', '0000-01', '2024-01-01'])(
    'rejects invalid career month %s',
    (date) => {
      expect(monthSchema.safeParse(date).success).toBe(false);
    },
  );

  it('rejects reversed ranges and unavailable case references', () => {
    const item = experience[0];
    expect(experienceSchema.safeParse({ ...item, start: '2024-05', end: '2024-04' }).success).toBe(
      false,
    );
    expect(
      experienceSchema.safeParse({ ...item, caseStudySlugs: ['unverified-case'] }).success,
    ).toBe(false);
    expect(
      experienceSchema.safeParse({
        ...item,
        caseStudySlugs: ['campaign-wizard', 'public-service-reliability'],
      }).success,
    ).toBe(true);
  });

  it('sorts newest starts first without mutating input', () => {
    const items = [
      { start: '2017-01', id: 'old' },
      { start: '2024-05', id: 'new' },
      { start: '2021-03', id: 'middle' },
    ];
    expect(sortExperience(items).map(({ id }) => id)).toEqual(['new', 'middle', 'old']);
    expect(items.map(({ id }) => id)).toEqual(['old', 'new', 'middle']);
    expect(() => sortExperience([{ start: '2024-13' }])).toThrow();
  });

  it('rejects duplicate experience and achievement IDs', () => {
    expect(() =>
      validateContent({
        profile,
        availability,
        careerMilestones,
        experience: [...experience, experience[0]],
        highlights,
        projects,
      }),
    ).toThrow();
    const item = experience[0];
    expect(
      experienceSchema.safeParse({
        ...item,
        achievements: [...item.achievements, item.achievements[0]],
      }).success,
    ).toBe(false);
  });

  it('publishes audited repositories and keeps concept projects link-free', () => {
    expect(projects).toEqual([
      expect.objectContaining({
        slug: 'pantry',
        category: 'application',
        stage: 'released',
        tech: ['React', 'TypeScript', 'Vite', 'MobX', 'Ant Design', 'Playwright'],
        githubUrl: 'https://github.com/no0vie/pantry',
      }),
      expect.objectContaining({
        slug: 'magic-ball',
        category: 'game',
        stage: 'in-progress',
        tech: ['Vue 3', 'JavaScript', 'Vuex', 'Vue Router', 'Vite', 'Playwright'],
        githubUrl: 'https://github.com/no0vie/magic-ball',
      }),
      expect.objectContaining({
        slug: 'brnchly',
        category: 'engineering-tool',
        stage: 'in-progress',
        tech: ['TypeScript', 'React'],
        githubUrl: 'https://github.com/no0vie/brnchly',
      }),
      expect.objectContaining({
        slug: 'riply',
        category: 'game',
        stage: 'concept',
        tech: [],
      }),
      expect.objectContaining({
        slug: 'cave-escaper',
        category: 'game',
        stage: 'concept',
        tech: [],
      }),
    ]);
    expect(projects[0]?.summary.ru).toMatch(/рецепт.*спис.*покуп/i);
    expect(projects[0]?.summary.en).toMatch(/recipe.*shopping list/i);
    const brnchly = projects.find(({ slug }) => slug === 'brnchly');
    expect(brnchly?.summary.ru).toMatch(/Evolution.*портфолио/);
    expect(brnchly?.summary.en).toMatch(/portfolio.*Evolution/);
    expect(JSON.stringify(projects)).not.toMatch(
      /при[её]мка не завершена|публикация npm не подтверждена|разработка ещ[её] не начата|acceptance is not yet complete|npm publication is not yet confirmed|implementation has not started/i,
    );
    expect(brnchly).not.toHaveProperty('demoUrl');
    const concepts = projects.filter(({ stage }) => stage === 'concept');
    expect(concepts.every((project) => !('githubUrl' in project))).toBe(true);
    expect(JSON.stringify(concepts)).toMatch(/Telegram|Телеграм/);

    const project = projects[0];
    for (const extra of [
      { public: false },
      { stage: 'shipped' },
      { githubUrl: 'https://github.com/no0vie/example' },
      { demoUrl: 'javascript:alert(1)' },
    ]) {
      expect(projectSchema.safeParse({ ...project, ...extra }).success).toBe(false);
    }
  });

  it('uses approved recruiter-focused editorial facts and ordering', () => {
    expect(profile.name).toEqual({ ru: 'Евгений Новиков', en: 'Eugene Novikov' });
    expect(profile.role).toEqual({
      ru: 'Старший разработчик ПО (фокус на фронтенде)',
      en: 'Senior Software Engineer (Frontend-focused)',
    });
    expect(profile.about.ru).toMatch(/2015|архитектур|продукт|production|код-ревью/i);
    expect(profile.about.en).toMatch(/2015|architect|product|production|review code/i);
    expect(profile.about.ru).toMatch(/AI-first.*Spec-Driven Development.*AI-агент/i);
    expect(profile.about.en).toMatch(/AI-first.*Spec-Driven Development.*AI agents/i);
    expect(profile.about.ru).toMatch(/инженерн.*контрол/i);
    expect(profile.about.en).toMatch(/engineering ownership/i);
    expect(profile.education.ru).toMatch(/B1.*самооцен/i);
    expect(profile.education.en).toMatch(/B1.*self-assessed/i);
    expect(profile.education.en).toMatch(/technical documentation.*communicat/i);

    const mts = experience.find(({ id }) => id === 'mts-web-services');
    const mtsSurfaces = JSON.stringify([highlights[0], mts]);
    expect(mts?.employer).toEqual({ ru: 'МТС Веб Сервисы', en: 'MTS Web Services' });
    expect(mts?.role).toEqual({ ru: 'Ведущий разработчик', en: 'Senior Developer' });
    expect(mts?.achievements).toHaveLength(8);
    expect(mts?.achievements.map(({ id }) => id).slice(4, 7)).toEqual([
      'public-service-reliability',
      'regulatory-compliance',
      'crm-trends-landing',
    ]);
    expect(mts?.achievements.find(({ id }) => id === 'public-service-reliability')?.text).toEqual({
      ru: 'Повысил надёжность существующего публичного веб-сервиса: улучшил изоляцию тестовых сред и надёжность интеграций, усилил серверную валидацию и внедрил дополнительную защиту API. Обеспечил оперативный выпуск исправления в production во взаимодействии с бизнес-подразделением.',
      en: 'Improved the reliability of an existing public-facing web service by strengthening test-environment isolation, integration reliability, server-side validation, and API protection. Delivered a timely production fix in collaboration with business stakeholders.',
    });
    expect(mts?.achievements.find(({ id }) => id === 'regulatory-compliance')?.text).toEqual({
      ru: 'В рамках комплексного развития публичных лендингов адаптировал общие технические решения к требованиям законодательства о персональных данных (152-ФЗ) с целью снижения правовых и финансовых рисков компании.',
      en: 'Adapted shared technical solutions across public-facing landing pages to support applicable personal data protection requirements and mitigate regulatory and financial risks.',
    });
    expect(mts?.achievements.find(({ id }) => id === 'crm-trends-landing')?.text).toEqual({
      ru: 'Разработал новый лендинг для отраслевого мероприятия за один вечер с использованием AI-инструментов.',
      en: 'Delivered a new event landing page in a single evening using AI-assisted development tools.',
    });
    expect(mts?.achievements.find(({ id }) => id === 'ai-first-sdd')?.text).toEqual({
      ru: 'Применяю AI-first Engineering и Spec-Driven Development в коммерческой разработке: формализую требования и архитектурные решения, использую AI-агентов для реализации, анализа изменений, подготовки тестов и проверки результатов, сохраняя инженерный контроль.',
      en: 'Apply AI-first engineering and Spec-Driven Development in commercial software delivery: formalize requirements and architectural decisions, and use AI agents to support implementation, change analysis, test preparation, and result verification while retaining engineering ownership.',
    });
    expect(new Set(mts?.achievements.map(({ text }) => text.ru))).toHaveLength(
      mts?.achievements.length ?? 0,
    );
    expect(JSON.stringify(mts)).not.toMatch(/company-wide|team-wide|автономн|сократил.*срок/i);
    expect(mts?.outcome).toEqual({
      ru: 'По оценке руководства, мастер каскадных кампаний был реализован в согласованные сроки, оправдал ожидания заказчика и показал положительный коммерческий результат.',
      en: "According to management, the cascade campaign wizard was delivered on schedule, met the customer's expectations, and achieved a positive commercial outcome.",
    });
    expect(highlights[0]?.heading).toEqual({
      ru: 'Архитектура, рассчитанная на развитие',
      en: 'Architecture designed for extensibility',
    });
    expect(mtsSurfaces).toMatch(/1–2 (рабоч|working) (дн|day)/i);
    expect(mtsSurfaces).toMatch(/двухнедельного спринта|two-week sprint/i);
    expect(mtsSurfaces).toMatch(/прежнем механизме|previous implementation/i);
    expect(highlights[0]?.text).toEqual({
      ru: 'Спроектировал расширяемую архитектуру мастера каскадных кампаний, изолировав логику отдельных каналов и их формы от общего сценария. Благодаря этому добавление нового канала или замена редактора стали занимать 1–2 рабочих дня, включая исправления после тестирования, вместо примерно двухнедельного спринта в существовавшем механизме с аналогичной функциональностью.',
      en: 'Designed an extensible cascade campaign wizard architecture, separating channel-specific logic and forms from the shared workflow. This reduced the effort required to add a new channel or replace an editor to 1–2 working days, including post-testing fixes, compared with approximately a two-week sprint in the existing implementation of similar functionality.',
    });
    expect(highlights[2]).toEqual({
      id: 'public-service-reliability',
      heading: {
        ru: 'Надёжность публичных сервисов',
        en: 'Public-facing service reliability',
      },
      text: {
        ru: 'Повысил надёжность существующего публичного веб-сервиса: улучшил изоляцию тестовых сред и надёжность интеграций, усилил серверную валидацию и внедрил дополнительную защиту API. Обеспечил оперативный выпуск исправления в production во взаимодействии с бизнес-подразделением.',
        en: 'Improved the reliability of an existing public-facing web service by strengthening test-environment isolation, integration reliability, server-side validation, and API protection. Delivered a timely production fix in collaboration with business stakeholders.',
      },
    });

    const reliabilityCase = cases.find(({ slug }) => slug === 'public-service-reliability');
    if (reliabilityCase?.slug !== 'public-service-reliability') {
      throw new Error('Expected the public service reliability case');
    }
    expect(reliabilityCase.title).toEqual({
      ru: 'Развитие и повышение надёжности публичного сервиса',
      en: 'Improving the Reliability of an Existing Public-Facing Service',
    });
    expect(Object.keys(reliabilityCase.sections)).toEqual([
      'context',
      'constraints',
      'approach',
      'environmentIsolation',
      'serverValidation',
      'apiProtection',
      'broaderContext',
      'results',
      'lessons',
    ]);
    expect(reliabilityCase.sections.context).toEqual({
      ru: 'В рамках развития существующих публичных веб-сервисов работал над повышением надёжности интеграций, качества обрабатываемых данных и совершенствованием общих технических решений.',
      en: 'As part of the ongoing development of existing public-facing web services, I worked on improving integration reliability, data quality, and shared technical solutions.',
    });
    expect(reliabilityCase.sections.broaderContext).toEqual({
      ru: 'В рамках комплексного развития линейки публичных лендингов адаптировал общие технические решения к требованиям законодательства о персональных данных (152-ФЗ) с целью снижения правовых и финансовых рисков компании.',
      en: 'As part of the broader development of a public-facing landing-page product line, I adapted shared technical solutions to support applicable personal data protection requirements and mitigate regulatory and financial risks.',
    });
    expect(reliabilityCase.sections.environmentIsolation).toEqual({
      ru: 'Повысил изоляцию тестовых сред, сохранив возможность интеграционного тестирования.',
      en: 'Improved test-environment isolation while preserving integration testing capabilities.',
    });
    expect(reliabilityCase.sections.apiProtection).toEqual({
      ru: 'Внедрил дополнительную защиту публичного API с ограничением частоты запросов.',
      en: 'Introduced request rate limiting as an additional safeguard for the public API.',
    });
    expect(reliabilityCase.sections.results).toEqual({
      ru: 'Повысил надёжность интеграций и качество обрабатываемых данных, снизив риск избыточной операционной нагрузки на бизнес-подразделения.\n\nПо результатам наблюдения после выпуска изменений бизнес-подразделение отметило отсутствие ранее регулярно поступавших некорректных заявок. Штатная обработка корректных заявок сохранена, работоспособность сервиса дополнительно подтверждена контрольным тестированием.',
      en: 'Improved integration reliability and data quality while reducing the risk of unnecessary operational workload for business teams.\n\nFollowing the production release, business stakeholders reported that previously recurring invalid submissions were no longer being observed. Valid submissions continued to be processed successfully, and service functionality was additionally verified through follow-up testing.',
    });
    expect(JSON.stringify(reliabilityCase)).not.toMatch(
      /процент|percent|порог|threshold|\/api\/|user id|идентификатор пользователя|до нуля|to zero/i,
    );

    const tensor = experience.find(({ id }) => id === 'tensor');
    expect(JSON.stringify(tensor)).toMatch(
      /сложные запросы и подзапросы|complex SQL queries and subqueries/i,
    );
    expect(JSON.stringify(tensor)).toMatch(/индекс|index/i);
    expect(JSON.stringify(tensor)).toMatch(/одним из кураторов|one of the mentors/i);

    const fruct = experience.find(({ id }) => id === 'fruct');
    expect(fruct).toMatchObject({
      start: '2015-10',
      end: '2016-12',
      datePrecision: 'exact',
    });
    expect(fruct?.role.ru).toMatch(/внештатная почасовая работа/i);
    expect(fruct?.role.en).toMatch(/hourly paid contractor/i);
    expect(fruct?.achievements.find(({ id }) => id === 'glass-factory-display')?.text).toEqual({
      ru: 'Самостоятельно разработал конкретное программное обеспечение для управления информационными табло стекольного завода в Гусь-Хрустальном.',
      en: 'Independently developed the specific software used to control information displays for a glass factory in Gus-Khrustalny.',
    });
    expect(JSON.stringify(fruct)).toMatch(
      /Java|Kotlin|Spring Boot|Foundation|Aurora|Аврора|C\+\+|QML/,
    );
    expect(JSON.stringify(fruct)).not.toMatch(/Mattermost|task tracker|систем.*уч[её]та задач/i);

    expect(careerMilestones).toHaveLength(1);
    expect(careerMilestones[0]).toMatchObject({
      id: 'tensor-scholarship',
      afterExperienceId: 'fruct',
      beforeExperienceId: 'tensor',
      githubUrl: 'https://github.com/no0vie/tic-tac-toe',
    });
    const yandexIds = experience
      .find(({ id }) => id === 'yandex-market')
      ?.achievements.map(({ id }) => id);
    expect(yandexIds).toEqual([
      'checkout-addresses',
      'production-on-call',
      'microfrontends',
      'address-cache',
      'map-preloading',
      'ab-experiments',
      'reviews-mentoring',
    ]);
    expect(yandexIds).not.toContain('address-experiment');
  });

  it('exports localized categorized skill groups from verified technologies', () => {
    expect(skillGroups.map(({ id }) => id)).toEqual([
      'core-current',
      'architecture-state',
      'testing-tooling',
      'backend-data',
      'prior-specialized',
      'engineering-practices',
    ]);
    expect(skillGroups.every((group) => skillGroupSchema.safeParse(group).success)).toBe(true);
    expect(skillGroups.flatMap(({ skills }) => skills)).toEqual(
      expect.arrayContaining([
        'React',
        'TypeScript',
        'MobX',
        'Microfrontends',
        'Playwright',
        'NestJS',
        'PostgreSQL',
        'WaSaby',
        'AI-assisted Engineering',
        'Spec-Driven Development',
        'AI Agents / Agentic Workflows',
        'Code Review',
        'Automated Testing',
        'Production Reliability',
        'API Security',
        'Regulatory Compliance',
      ]),
    );
    const practices = skillGroups.find(({ id }) => id === 'engineering-practices');
    expect(practices?.label).toEqual({
      ru: 'Инженерные практики',
      en: 'Engineering Practices',
    });
    expect(JSON.stringify(practices)).not.toMatch(/RAG|MCP|LangChain|Vector Databases/i);
  });

  it('keeps confidential and unsupported performance claims out of editorial copy', () => {
    const copy = JSON.stringify({
      profile,
      availability,
      careerMilestones,
      highlights,
      experience,
      projects,
    });
    expect(copy).not.toMatch(/ROI|payback|окупаемость|10x|10–15%/i);
  });
});
