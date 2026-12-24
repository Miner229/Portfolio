import { l, type L } from "./i18n";

export type Screenshot = { src: string; alt: L; width: number; height: number };

/** `own` marks the parts I built or worked on; the rest are systems they connect to. */
export type DiagramNode = { title: L; detail?: L; own: boolean };

export type Diagram = {
  caption: L;
  /** Draws arrowheads: the rows are a sequence, not just connections. */
  directed?: boolean;
  /** Rows from top to bottom. `link` labels the connector above a row. */
  layers: { link?: L; nodes: DiagramNode[] }[];
  steps?: { title: L; items: L<string[]> };
  note?: L;
};

export type Project = {
  slug: string;
  name: L;
  kind: "team" | "freelance";
  badge: L;
  purpose: L;
  /** One line about what the finished system gives its users. */
  result: L;
  contribution: L<string[]>;
  stack: string[];
  diagram: Diagram;
  /** A real screenshot (file in /public) is shown under the diagram when set. */
  screenshot?: Screenshot;
  study: {
    overview: L<string[]>;
    /** Only for decisions that the list of work does not already say. */
    approach?: L<string[]>;
    outcome: L<string[]>;
  };
};

const team = l("Team project, I was a contributor", "Командный проект, я был участником");

export const projects: Project[] = [
  {
    slug: "operator-workspace",
    name: l("Customer-service operator workspace", "Единое рабочее место оператора клиентского сервиса"),
    kind: "team",
    badge: team,
    purpose: l(
      "One workspace where operators handle every communication channel and see the customer’s details.",
      "Одно рабочее место, где оператор работает со всеми каналами связи и видит данные клиента.",
    ),
    result: l(
      "Key endpoints went from 500–700 ms to 150–220 ms, about 3× faster.",
      "Ключевые эндпоинты стали отвечать примерно в 3 раза быстрее: 150–220 мс вместо 500–700 мс.",
    ),
    contribution: l(
      [
        "Developed REST APIs using ASP.NET Core.",
        "Built Vue.js interfaces for request forms, customer cards and process statuses.",
        "Implemented validation on both the client and the server.",
        "Integrated the CRM with payment, telephony and messaging services.",
        "Added retry and circuit-breaker policies for those external services.",
        "Optimised PostgreSQL queries, indexes and partitioning.",
        "Took part in code review.",
      ],
      [
        "Разработал REST API на ASP.NET Core.",
        "Сделал интерфейсы на Vue.js: формы заявок, карточки клиентов и статусы процессов.",
        "Реализовал валидацию и на клиенте, и на сервере.",
        "Интегрировал CRM с платёжными, телефонными и мессенджер-сервисами.",
        "Добавил для этих внешних сервисов политики retry и circuit breaker.",
        "Оптимизировал запросы, индексы и партиционирование PostgreSQL.",
        "Участвовал в code review.",
      ],
    ),
    stack: ["ASP.NET Core", "Vue.js", "PostgreSQL", "Polly"],
    diagram: {
      caption: l("How the parts connect", "Как связаны части системы"),
      layers: [
        {
          nodes: [
            {
              title: l("Operator screens", "Экраны оператора"),
              detail: l("Vue.js: request forms, customer cards, statuses", "Vue.js: формы заявок, карточки клиентов, статусы"),
              own: true,
            },
          ],
        },
        {
          link: l("input validated on both sides", "проверка данных с обеих сторон"),
          nodes: [
            {
              title: l("REST API and database", "REST API и база данных"),
              detail: l(
                "ASP.NET Core and PostgreSQL, with tuned queries, indexes and partitioning",
                "ASP.NET Core и PostgreSQL: оптимизация запросов, индексов и партиций",
              ),
              own: true,
            },
          ],
        },
        {
          link: l("CRM integrations with retry and circuit breaker", "интеграции CRM: retry и circuit breaker"),
          nodes: [
            { title: l("Payments", "Платежи"), own: false },
            { title: l("Telephony", "Телефония"), own: false },
            { title: l("Messaging", "Мессенджеры"), own: false },
          ],
        },
      ],
    },
    study: {
      overview: l(
        ["I worked on this platform as part of a team, on both the backend and the operator interface."],
        ["Я работал над этой платформой в команде: и над бэкендом, и над интерфейсом оператора."],
      ),
      outcome: l(
        ["The response-time figure applies to the key endpoints, not to the whole platform."],
        ["Цифра по времени ответа относится к ключевым эндпоинтам, а не ко всей платформе."],
      ),
    },
  },
  {
    slug: "bonus-approval-system",
    name: l("Employee bonus approval system", "Система согласования бонусов сотрудников"),
    kind: "freelance",
    badge: l("Freelance, for a UK client", "Фриланс, клиент из Великобритании"),
    purpose: l(
      "An internal application where employees submit requests and management approves or rejects them.",
      "Внутреннее приложение, в котором сотрудники подают заявки, а руководство их одобряет или отклоняет.",
    ),
    result: l(
      "Deployed for a UK client, with separate access for four roles.",
      "Развёрнуто для клиента из Великобритании, с отдельным доступом для четырёх ролей.",
    ),
    contribution: l(
      [
        "Built JWT authentication and role-based access.",
        "Implemented separate employee, manager, SEO and admin roles.",
        "Developed approval and rejection workflows.",
        "Made management decisions visible to the employee who made the request.",
        "Designed the backend logic and PostgreSQL data structures.",
        "Added internal notes.",
        "Deployed the application to a VPS.",
      ],
      [
        "Реализовал JWT-аутентификацию и ролевой доступ.",
        "Сделал отдельные роли: сотрудник, руководитель, SEO и администратор.",
        "Разработал процессы одобрения и отклонения заявок.",
        "Сделал решение руководства видимым для сотрудника, подавшего заявку.",
        "Спроектировал бэкенд-логику и структуры данных PostgreSQL.",
        "Добавил внутренние заметки.",
        "Развернул приложение на VPS.",
      ],
    ),
    stack: ["Python", "React", "Node.js", "TypeScript", "PostgreSQL"],
    diagram: {
      caption: l("How a request moves through the application", "Как заявка проходит через приложение"),
      directed: true,
      layers: [
        { nodes: [{ title: l("Employee", "Сотрудник"), detail: l("submits a request", "подаёт заявку"), own: true }] },
        {
          nodes: [
            { title: l("Manager", "Руководитель"), detail: l("approves or rejects it", "одобряет или отклоняет"), own: true },
          ],
        },
        { nodes: [{ title: l("Employee", "Сотрудник"), detail: l("sees the decision", "видит решение"), own: true }] },
      ],
      note: l(
        "Four roles with their own access (employee, manager, SEO, admin) using JWT. Data and internal notes are stored in PostgreSQL.",
        "Четыре роли со своим доступом (сотрудник, руководитель, SEO, администратор) на JWT. Данные и внутренние заметки хранятся в PostgreSQL.",
      ),
    },
    study: {
      overview: l(
        ["A freelance build for a UK client. I covered it from the data structures through to deployment."],
        ["Фриланс-разработка для клиента из Великобритании. Я делал её целиком: от структур данных до развёртывания."],
      ),
      outcome: l(
        ["Each decision reaches the employee who asked, inside the application. No usage or performance figures are published for this project."],
        ["Сотрудник видит решение по своей заявке прямо в приложении. Данные об использовании и производительности по этому проекту не публикуются."],
      ),
    },
  },
  {
    slug: "customer-accounts-crm",
    name: l("Customer accounts and CRM for a subscription service", "Личные кабинеты и CRM для сервиса по подписке"),
    kind: "team",
    badge: team,
    purpose: l(
      "Self-service accounts where customers manage access, subscriptions and settings, backed by a CRM.",
      "Личные кабинеты, где клиенты управляют доступом, подписками и настройками, с CRM за ними.",
    ),
    result: l(
      "The CRM moved to Dynamics 365 in stages, each with a way to roll back.",
      "CRM перенесли на Dynamics 365 этапами, каждый с возможностью отката.",
    ),
    contribution: l(
      [
        "Contributed to customer accounts for service access, subscriptions and settings.",
        "Extended CRM entities, business rules and plugins.",
        "Extended CRM business logic and integrations with internal customer systems.",
        "Supported load, integration and regression testing.",
        "Contributed to the CRM migration to Dynamics 365: prepared the new environment, aligned database content and supported parallel testing.",
        "Wrote forward and rollback SQL scripts for partial migrations and incremental transfers.",
      ],
      [
        "Участвовал в разработке личных кабинетов: доступ к услугам, подписки и настройки.",
        "Расширял сущности, бизнес-правила и плагины CRM.",
        "Расширял бизнес-логику CRM и интеграции с внутренними клиентскими системами.",
        "Поддерживал нагрузочное, интеграционное и регрессионное тестирование.",
        "Участвовал в переносе CRM на Dynamics 365: подготовил новое окружение, сверил содержимое базы данных и поддержал параллельное тестирование.",
        "Написал SQL-скрипты миграции и отката для частичных миграций и инкрементальных переносов.",
      ],
    ),
    stack: ["C#/.NET", "Dynamics 365", "Vue.js"],
    diagram: {
      caption: l("How the parts connect", "Как связаны части системы"),
      layers: [
        {
          nodes: [
            {
              title: l("Customer accounts", "Личные кабинеты"),
              detail: l("access, subscriptions, settings", "доступ, подписки, настройки"),
              own: true,
            },
          ],
        },
        {
          nodes: [
            {
              title: l("CRM on Dynamics 365", "CRM на Dynamics 365"),
              detail: l("entities, business rules, plugins", "сущности, правила, плагины"),
              own: true,
            },
          ],
        },
        {
          link: l("integrations", "интеграции"),
          nodes: [{ title: l("Internal customer systems", "Внутренние клиентские системы"), own: false }],
        },
      ],
      steps: {
        title: l("The team’s move to Dynamics 365", "Перенос на Dynamics 365 командой"),
        items: l(
          ["Prepare the new environment", "Align database content", "Transfer in increments, each with a rollback script", "Test in parallel before cutover"],
          ["Подготовить новое окружение", "Сверить содержимое базы данных", "Переносить частями, каждую со скриптом отката", "Тестировать параллельно перед переключением"],
        ),
      },
    },
    study: {
      overview: l(
        ["I was one contributor in a team. The work below is my part, not the whole programme."],
        ["Я был одним из участников команды. Ниже описана моя часть работы, а не весь проект целиком."],
      ),
      approach: l(
        [
          "Changes to the live system were made in stages, each with a forward and a rollback script, so a step could be reversed.",
          "Parallel testing was supported before cutover.",
        ],
        [
          "Изменения в работающей системе вносились этапами, каждый со скриптом вперёд и скриптом отката, чтобы шаг можно было отменить.",
          "Перед переключением поддерживалось параллельное тестирование.",
        ],
      ),
      outcome: l(
        ["Customers manage their access, subscriptions and settings in their own account. No performance figures or data volumes are published for this project."],
        ["Клиенты управляют доступом, подписками и настройками в личном кабинете. Показатели производительности и объёмы данных по этому проекту не публикуются."],
      ),
    },
  },
];

export const additionalProjects = [
  {
    name: l("Live tournament scoring", "Живой подсчёт очков на турнирах"),
    note: l("Freelance", "Фриланс"),
    description: l(
      "Participant records and referee score entry, with live results showing the current highest score.",
      "Учёт участников и ввод оценок судьями; живые результаты показывают текущий лучший балл.",
    ),
    stack: ["Python", "JavaScript"],
  },
  {
    name: l("Amateur figure skating association portal", "Портал ассоциации любительского фигурного катания"),
    note: l("Team contribution", "Участие в команде"),
    description: l(
      "Contributed to a shared portal for athletes and organisations that supports competition processes and access to amateur figure skating.",
      "Участвовал в разработке общего портала для спортсменов и организаций: соревновательные процессы и доступ к любительскому фигурному катанию.",
    ),
    stack: [] as string[],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
