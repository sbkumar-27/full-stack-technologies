# Full Stack Web Development Lab Repository

* **Register Number:** 2025503082
* **Workspace:** `D:\Full Stack\2025503082\Lab`
* **Tech Stack:** MERN & MEAN (Node.js, Express.js, React.js, Angular, MongoDB)

## Repository Index

| Exp. No | Date | Title | Focus Area |
| :--- | :--- | :--- | :--- |
| Ex No: 1 | 07/12/2026 | Foundation on Full Stack Development - Tools and Techniques | Core concepts of Frontend, Backend, Database & Dev Tools |
| Exp No: 2a | 14/12/2026 | Study of Full Stack Web Development Technologies | MERN & MEAN stack architecture, Virtual DOM, BSON vs JSON |
| Exp No: 2b | 14/12/2026 | Installation and Configuration of Full Stack Tools | Local environment setup, server verification & troubleshooting |

---

## Today's Lab Log — December 14, 2026

### Experiment 2a: Study of Full Stack Web Development Technologies

Studied the architecture, core features, and interaction flow across the MERN and MEAN stacks:
* **Node.js:** Chrome V8-powered JavaScript runtime using an event-driven, non-blocking I/O model along with npm.
* **Express.js:** Minimalist Node.js web framework handling URL routing, HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), and middleware pipelines.
* **React.js:** Component-based UI library utilizing JSX, Virtual DOM diffing, and one-way data binding.
* **Angular:** Full-featured TypeScript framework providing built-in routing, dependency injection, and two-way data binding.
* **MongoDB:** Schema-less NoSQL document database storing data as binary-encoded BSON documents, managed visually via MongoDB Compass.

### Experiment 2b: Installation and Configuration of Full Stack Tools

#### 1. Environment & Verification Summary
* **Node.js & npm:** Installed LTS Windows installer and verified via `node -v` and `npm -v`.
* **Express.js:** Initialized `express-demo`, installed `express`, and verified a local server on `http://localhost:3000`.
* **React.js (Vite):** Scaffolded `react-demo` using `npm create vite@latest` with ESLint and verified the dev server on `http://localhost:5173`.
* **Angular:** Installed `@angular/cli` globally, created `angular-demo` (CSS), and verified compilation on `http://localhost:4200`.
* **MongoDB:** Installed MongoDB Community Server & MongoDB Compass and verified active connectivity on `mongodb://localhost:27017`.

#### 2. Troubleshooting & Resolutions
1. **Chocolatey Rate-Limit (HTTP 429: Too Many Requests):** Node's optional native build-tools script failed due to a Chocolatey download limit. Safely closed the script after confirming `node` and `npm` were already operational.
2. **Vite Sub-Shell Error (`spawnSync cmd.exe ENOENT`):** `create-vite` failed during auto-install because `C:\Windows\System32` was missing from the user PATH. Resolved by navigating into `react-demo` and running `npm install` and `npm run dev` manually.
3. **Interrupted Terminal Session:** Accidentally closed Command Prompt after React setup; reopened terminal, navigated back to `D:\Full Stack\2025503082\Lab`, and resumed Angular CLI installation without data loss.
4. **Service Query Error (`'sc' is not recognized`):** Bypassed missing System32 PATH lookup for `sc query MongoDB` by verifying the database connection directly through MongoDB Compass (and referencing `C:\Windows\System32\sc.exe`).

---

## Previous Lab Log — December 7, 2026

### Ex No: 1 — Foundation on Full Stack Development - Tools and Techniques

* Studied the three core layers of web application development: Frontend (HTML, CSS, JavaScript, React, Angular), Backend (Node.js, Express.js, REST services), and Database Management (MongoDB vs. SQL).
* Documented the primary roles of core developer tools including Visual Studio Code and Web Browsers for building and testing web applications.
