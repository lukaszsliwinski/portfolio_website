# Professional Experience in IT

Łukasz has been working professionally as a programmer since July 2022.

## Frontend Developer | Ecco Rail
*July 2022 – present*

### The Company and Łukasz's Role
- Ecco Rail is a rail freight operator working in Poland and other European countries.
- The company has two internal systems: a main ERP system and an app for train drivers.
- Łukasz is the only frontend developer in a four-person IT team, alongside a backend developer, a project manager and a DevOps engineer. He is responsible for the frontend of both systems.
- He designs the frontend architecture and leads the frontend of new modules from concept through implementation to production.
- He maintains and develops both systems on an ongoing basis: he fixes bugs and adds new features based on user reports. He worked on some of the projects described below in parallel.
- Developing the ERP system means gradually digitalizing more of the company's processes, which used to be run in Excel spreadsheets or on paper. As a result, data from different departments is in one place, which makes it quick to access and allows analysis across the whole company, not just a single department. Each module is built together with the employees of the department concerned: from discussing how they have worked so far, through testing on real data, to adjustments based on their feedback.
- He also handles simple backend tasks (adding functions, exposing APIs) and database queries (PHP / MySQL).

### Internal ERP System
- **What it is:** a system used by employees and management to run processes across the whole company. Among other things, it covers: carrying out freight transport ordered by clients, the dispatcher's log, planning and settling train drivers' work, rolling stock maintenance, railway workshops, HR and occupational health and safety, and a warehouse for workwear and train driver equipment.
- **Technologies:**
  - frontend: newer parts of the system in TypeScript and React, older parts in JavaScript, jQuery and Bootstrap,
  - backend: PHP, Laravel, MySQL.
- The modules described below are ones Łukasz worked on from the very beginning.

#### Project: Rolling Stock Maintenance Module
- **In short:** he built the entire frontend of the module to which the rolling stock maintenance department moved its daily work from Excel spreadsheets and paper: technical documentation, inspections, defects, wagon and locomotive records, and the preparation of reports for annual external audits.
- **Duration:** over two years.
- **What he did:** he was responsible for the entire frontend of the module. The key elements:
  - he prepared dashboards and dozens of tables replicating the previous Excel spreadsheets, with forms for entering data,
  - he built defect handling, locomotive mileage tracking, and the planning and recording of periodic inspections,
  - he created the wagon record card: a separate mini-module with the full documentation, specification and history of a wagon,
  - he built wagon status management (assignment to service, inspection or repair), wagon location tracking, and assignment to a train and locomotive,
  - he built the locomotive documentation, in which each locomotive works like a small warehouse of mechanical, electrical and pneumatic components, and each component has its own documentation and history, including where it has been located,
  - he prepared generators of PDF documents created from system data, e.g. technical documentation after a wagon or locomotive repair.
- **Challenges:** the scale and complexity of the module: dozens of interconnected views and an extensive data model, such as locomotives with components and the history of each of them. At that scale it was hard to foresee everything at the requirements stage: new requirements kept arriving over the following months, which forced a change of concept several times.
- **What he learned:** it was his first and also his largest project in his first job as a programmer. It taught him what working on software projects involves at every stage: from architecture, through development, to testing and deployment.

#### Project: Management Reporting Module
- **In short:** he built the frontend of the reporting module, which collects data from all modules of the ERP system and presents it to management in predefined tables, charts and heatmaps, with filters for narrowing down the data and the date range.
- **Duration:** about half a year.
- **What he did:**
  - he designed predefined report views and filters for showing and hiding parts of the data and narrowing the date range,
  - he prepared the data presentation: tables, heatmaps, summaries and charts, for which he made extensive use of the Chart.js library,
  - he supported the backend developer with the calculations: he provided the calculations and formulas needed to extract the information management needed from the data.
- **Challenges:** the most work went into thinking through the views and filters so that management could get any data breakdown they needed at a given moment.
- **What he learned:** this module taught him how to work with data: how to analyze and present it.

#### Project: HR Module
- **In short:** he built the frontend of the HR module, with an employee database (personal data, positions, training, qualifications) and a notification system for upcoming deadlines, such as training validity, contract end dates or periodic medical examinations.
- **Duration:** about half a year.
- **What he did:**
  - he prepared the presentation of employee data in tables,
  - he built the notification system for upcoming deadlines: training expiry, contract end dates, periodic medical examinations, etc.
- **Challenges:** recreating, as faithfully as possible, the existing way of working in Excel that users were used to.

#### Project: Warehouse Module (Workwear and Train Driver Equipment)
- **In short:** he built the frontend of the warehouse module, integrated with the train driver app (confirming receipt of equipment) and with the InPost API (delivering equipment to a chosen parcel locker).
- **Duration:** about a year.
- **What he did:** he was responsible for the frontend of the module:
  - he prepared the typical warehouse features: records of workwear and equipment, stock levels, issuing items to employees and receiving deliveries,
  - he implemented the two integrations that set this module apart:
    - integration between the company's two systems: issuing equipment is recorded in the ERP system, and the train driver confirms receipt in the PWA app. Both systems use a shared database,
    - integration with the InPost API: an employee can choose the parcel locker to which their equipment will be delivered.

### PWA App for Train Drivers
- **What it is:** a mobile app for train drivers (React PWA), which Łukasz develops and maintains. Train drivers use it in their daily work to:
  - download timetables and receive en-route notices,
  - report defects found in wagons and locomotives, which go to the rolling stock maintenance module in the ERP system,
  - confirm receipt of workwear and equipment issued in the warehouse module of the ERP system,
  - view their work schedule and submit leave requests.
- **Technologies:**
  - frontend: TypeScript, React 18, Tailwind CSS 4,
  - backend: PHP, Laravel.

#### Project: Migration from jQuery to React
- **In short:** he migrated the train driver app from a jQuery/PHP monolith to an architecture in which a React frontend communicates with the backend through a REST API.
- **Duration:** about a year and a half.
- **Migration goal:** modernizing the app, improving performance and separating the frontend from the backend.
- **What he did:** he rewrote the app's frontend in React. The REST API was designed by the backend developer, who assigned part of the endpoints to Łukasz. After the migration, the backend only handles the connection to the database and to the modules shared with the ERP system.
- **Challenges:** working with undocumented legacy code.
- **What he learned:** how to carry out the whole process of migrating an application to newer technologies.

#### Project: PKP PLK API Integration
- **In short:** he built the frontend of the train driver app's integration with the external PKP PLK API: receiving timetables and en-route notices, and sending confirmations of their receipt back to PKP PLK.
- **Duration:** about half a year.
- **Challenges:** preparing the app for errors returned by an external API that the team has no control over.
- **What he learned:** the biggest lesson from this project was working with an external API.

# Experience Before IT

Before moving into IT, Łukasz spent over 7 years working in machine manufacturing and design.

## Documentation Specialist | Biuro Badawczo-Wdrożeniowe sp. z o.o. (Nikelman Group)
*February 2020 – June 2022*
- In practice, he carried out design orders: he designed mechanical assemblies and machine parts and created their technical documentation.
- He caught design errors on the production floor and introduced corrections.
- He managed the flow of project documentation in the production process and checked its quality.

## Process Engineer | 3DGence
*December 2017 – December 2019*
- He developed the production process for 3D printers and supervised it.
- He analyzed and optimized the production process in terms of time, quality, productivity, safety and costs.
- He created production documentation: instructions, assembly drawings and process sheets.
- He introduced new projects into production.
- He trained assembly workers.

## Assembly Team Leader | 3DGence
*October 2014 – November 2017*
- He coordinated the work of the assembly team.
- He assembled mechanical and electronic subassemblies of 3D printers.
- He trained assembly workers.

## What He Brings from It to IT
- **Engineering approach to problems:** his technical education and work in machine manufacturing and design taught him an analytical approach to problems and how to stay calm in difficult situations too.
- **Understanding the technical department's perspective:** when the IT team discusses requirements and processes with the technical department, Łukasz understands not only the programmer's point of view but also the department's, because he worked as an engineer himself for years. This makes it easier for both sides to communicate, and the system better meets the department's real needs.
- **Statistics from university:** his knowledge of statistics from university made his work on the management reporting module easier, where he provided calculations and formulas for data analysis.
- **Teamwork:** as an assembly team leader, he coordinated the team's work and trained new employees. This taught him teamwork, which is key in IT.
