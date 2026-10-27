import { l } from "./i18n";

// Obvious items (SQL, REST API, HTML, CSS, Git) are intentionally left out.
export const skills = [
  { group: l("Servers and APIs", "Серверная часть"), items: l("Python, Node.js, ASP.NET Core, gRPC, SignalR, CQRS", "Python, Node.js, ASP.NET Core, gRPC, SignalR, CQRS") },
  { group: l("Interfaces", "Интерфейсы"), items: l("React, Vue.js, Nuxt.js, TypeScript, SASS/SCSS", "React, Vue.js, Nuxt.js, TypeScript, SASS/SCSS") },
  { group: l("Data and CRM", "Данные и CRM"), items: l("PostgreSQL, MySQL, Redis, Microsoft Dynamics CRM/365", "PostgreSQL, MySQL, Redis, Microsoft Dynamics CRM/365") },
  {
    group: l("Testing and delivery", "Тестирование и поставка"),
    items: l("Docker, CI/CD, GitHub Actions, Azure DevOps, xUnit, NUnit, Prometheus, Grafana", "Docker, CI/CD, GitHub Actions, Azure DevOps, xUnit, NUnit, Prometheus, Grafana"),
  },
];
