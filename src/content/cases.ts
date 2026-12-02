import { z } from 'zod';
import { localizedSchema } from './schema';
import { mtsArchitectureAchievement, mtsOutcome } from './seed';

const campaignWizardSectionsSchema = z
  .object({
    problem: localizedSchema,
    constraints: localizedSchema,
    approach: localizedSchema,
    tradeoffs: localizedSchema,
    results: localizedSchema,
    lessons: localizedSchema,
  })
  .strict();

const reliabilitySectionsSchema = z
  .object({
    context: localizedSchema,
    constraints: localizedSchema,
    approach: localizedSchema,
    environmentIsolation: localizedSchema,
    serverValidation: localizedSchema,
    apiProtection: localizedSchema,
    broaderContext: localizedSchema,
    results: localizedSchema,
    lessons: localizedSchema,
  })
  .strict();

export const caseSchema = z.union([
  z
    .object({
      slug: z.literal('campaign-wizard'),
      title: localizedSchema,
      summary: localizedSchema,
      evidence: z.literal('confirmed'),
      publishable: z.literal(true),
      sections: campaignWizardSectionsSchema,
    })
    .strict(),
  z
    .object({
      slug: z.literal('public-service-reliability'),
      title: localizedSchema,
      summary: localizedSchema,
      evidence: z.literal('confirmed'),
      publishable: z.literal(true),
      sections: reliabilitySectionsSchema,
    })
    .strict(),
]);

export const cases = caseSchema.array().parse([
  {
    slug: 'campaign-wizard',
    title: { ru: 'Расширяемый мастер кампаний', en: 'An extensible campaign wizard' },
    summary: {
      ru: 'МТС Web Services: общий контракт каналов и независимые формы в мастере каскадных кампаний.',
      en: 'MTS Web Services: a shared channel contract and independent forms in a cascade campaign wizard.',
    },
    evidence: 'confirmed',
    publishable: true,
    sections: {
      problem: {
        ru: 'Мастер каскадных кампаний объединял работу с SMS, MMS и электронной почтой. Я отвечал за значительную часть архитектуры и реализации его фронтенда.',
        en: 'The cascade campaign wizard brought together SMS, MMS, and email. I owned a substantial part of its frontend architecture and implementation.',
      },
      constraints: {
        ru: 'У каждого канала были свои формы, состояние и бизнес-правила. Интерфейс также учитывал ограничения сценариев, клиентскую валидацию и ошибки публичного API.',
        en: 'Each channel had its own forms, state, and business rules. The interface also addressed interaction constraints, client-side validation, and public API errors.',
      },
      approach: {
        ru: 'Я выделил общий контракт каналов, сохранив состояние, формы и правила изолированными для каждого канала. Ошибки публичного API преобразовывались в понятные пользователю сообщения.',
        en: 'I established a shared channel contract while isolating each channel’s state, forms, and rules. Public API errors were mapped to human-readable feedback.',
      },
      tradeoffs: {
        ru: 'Общими оставались договорённости между мастером и каналами, а не все детали форм. Это разграничение позволяло сохранять особенности каждого канала.',
        en: 'The shared abstraction covered the contract between the wizard and its channels, rather than every form detail. This boundary preserved channel-specific behavior.',
      },
      results: {
        ru: `${mtsArchitectureAchievement.ru} SMS и MMS были переведены на новые редакторы шаблонов без существенной переработки общего сценария мастера. ${mtsOutcome.ru}`,
        en: `${mtsArchitectureAchievement.en} SMS and MMS were migrated to new template editors without major changes to the wizard's shared workflow. ${mtsOutcome.en}`,
      },
      lessons: {
        ru: 'Этот пример иллюстрирует разделение общего контракта и изменяемых деталей: редакторы шаблонов можно заменять, сохраняя архитектуру мастера.',
        en: 'This example illustrates separating a shared contract from changing details: template editors can be replaced while preserving the wizard architecture.',
      },
    },
  },
  {
    slug: 'public-service-reliability',
    title: {
      ru: 'Развитие и повышение надёжности публичного сервиса',
      en: 'Improving the Reliability of an Existing Public-Facing Service',
    },
    summary: {
      ru: 'МТС Web Services: повышение надёжности интеграций, качества данных и защиты существующего публичного веб-сервиса.',
      en: 'MTS Web Services: improving integration reliability, data quality, and protection for an existing public-facing web service.',
    },
    evidence: 'confirmed',
    publishable: true,
    sections: {
      context: {
        ru: 'В рамках развития существующих публичных веб-сервисов работал над повышением надёжности интеграций, качества обрабатываемых данных и совершенствованием общих технических решений.',
        en: 'As part of the ongoing development of existing public-facing web services, I worked on improving integration reliability, data quality, and shared technical solutions.',
      },
      constraints: {
        ru: 'Изменения должны были сохранить штатную production-функциональность, обработку корректных заявок и возможность интеграционного тестирования.',
        en: 'The changes had to preserve normal production behavior, valid submission processing, and integration testing capabilities.',
      },
      approach: {
        ru: 'Работа охватывала изоляцию тестовых сред, серверный контроль корректности данных, надёжность интеграций и дополнительную защиту публичного API. Оперативный выпуск production-исправления выполнялся во взаимодействии с бизнес-подразделением.',
        en: 'The work covered test-environment isolation, server-side data validation, integration reliability, and additional protection for the public API. The production fix was delivered in collaboration with business stakeholders.',
      },
      environmentIsolation: {
        ru: 'Повысил изоляцию тестовых сред, сохранив возможность интеграционного тестирования.',
        en: 'Improved test-environment isolation while preserving integration testing capabilities.',
      },
      serverValidation: {
        ru: 'Усилил серверный контроль корректности пользовательских данных и надёжность их передачи в смежные системы.',
        en: 'Strengthened server-side data validation and the reliability of downstream integrations.',
      },
      apiProtection: {
        ru: 'Внедрил дополнительную защиту публичного API с ограничением частоты запросов.',
        en: 'Introduced request rate limiting as an additional safeguard for the public API.',
      },
      broaderContext: {
        ru: 'В рамках комплексного развития линейки публичных лендингов адаптировал общие технические решения к требованиям законодательства о персональных данных (152-ФЗ) с целью снижения правовых и финансовых рисков компании.',
        en: 'As part of the broader development of a public-facing landing-page product line, I adapted shared technical solutions to support applicable personal data protection requirements and mitigate regulatory and financial risks.',
      },
      results: {
        ru: 'Повысил надёжность интеграций и качество обрабатываемых данных, снизив риск избыточной операционной нагрузки на бизнес-подразделения.\n\nПо результатам наблюдения после выпуска изменений бизнес-подразделение отметило отсутствие ранее регулярно поступавших некорректных заявок. Штатная обработка корректных заявок сохранена, работоспособность сервиса дополнительно подтверждена контрольным тестированием.',
        en: 'Improved integration reliability and data quality while reducing the risk of unnecessary operational workload for business teams.\n\nFollowing the production release, business stakeholders reported that previously recurring invalid submissions were no longer being observed. Valid submissions continued to be processed successfully, and service functionality was additionally verified through follow-up testing.',
      },
      lessons: {
        ru: 'Развитие публичного веб-приложения требует комплексного подхода к надёжности интеграций, целостности данных и влиянию технических решений на бизнес-процессы. Важной частью инженерной работы является проверка результата после выпуска изменений во взаимодействии с бизнес-подразделениями.',
        en: 'Maintaining public-facing applications requires a comprehensive approach to integration reliability, data integrity, and the impact of engineering decisions on business processes. Post-release verification and collaboration with business stakeholders are essential parts of engineering ownership.',
      },
    },
  },
]);
