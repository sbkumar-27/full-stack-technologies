# Full Stack Web Development Lab Repository

* **Register Number:** 2025503082
* **Workspace:** `D:\Full Stack\2025503082\Lab`
* **Tech Stack:** HTML5, CSS3, Vanilla JavaScript, MERN & MEAN (Node.js, Express.js, React.js, Angular, MongoDB)

## Repository Index

| Exp. No | Date | Title | Focus Area |
| :--- | :--- | :--- | :--- |
| Ex No: 1 | 07/12/2026 | Foundation on Full Stack Development - Tools and Techniques | Core concepts of Frontend, Backend, Database & Dev Tools |
| Ex No: 2a | 14/12/2026 | Study of Full Stack Web Development Technologies | MERN & MEAN stack architecture, Virtual DOM, BSON vs JSON |
| Ex No: 2b | 14/12/2026 | Installation and Configuration of Full Stack Tools | Local environment setup, server verification & troubleshooting |
| Ex No: 3 | 21/12/2026 | Student Record Explorer (JavaScript Experiment Lab) | JS functions, arrays, strings, objects, JSON File API & GitHub Pages |

---

## Today's Lab Log — December 21, 2026

### Experiment 3: Student Record Explorer (Browser-Based JavaScript Application)

Designed, implemented, and deployed a client-side web application (`javascript-experiment-lab`) for managing student records without external libraries or a backend server:

#### 1. Core JavaScript Concepts Implemented
* **Functions:** Built reusable functions for grade evaluation (`getGrade()`), table rendering (`refresh()`), record creation (`addStudent()`), deletion (`deleteStudent()`), and file operations.
* **Arrays:** Stored student records in an array and manipulated entries dynamically using `.push()`, `.forEach()`, `.filter()`, `.reduce()`, and `.map()`.
* **Strings:** Implemented case-insensitive live search across student names and subjects using `.trim()`, `.toLowerCase()`, and `.includes()`.
* **Objects:** Structured each student record as a JavaScript object with `id`, `name`, `subject`, and `mark` key-value pairs.
* **JSON & Browser File API:** Serialized records to downloadable `.json` files using `JSON.stringify()` and `Blob`, and imported/validated external `.json` files via `file.text()` and `JSON.parse()`.

#### 2. Verification & Deployment Summary
* **Local Verification:** Tested `index.html` in the browser—verified adding records, real-time filtering, summary calculations (total count, average mark, highest mark), JSON export/import, invalid file error handling, and data reset.
* **GitHub Pages Deployment:** Uploaded `index.html`, `style.css`, `script.js`, and `README.md` to the `javascript-experiment-lab` repository and enabled static hosting from the `main` branch root.

---

## Previous Lab Logs

### December 14, 2026 — Experiment 2a & 2b
* **Exp 2a (Study of Full Stack Web Development Technologies):** Covered MERN and MEAN stack architectures, Node.js V8 event loop, Express routing/middleware, React Virtual DOM, Angular two-way binding, and MongoDB BSON storage.
* **Exp 2b (Installation and Configuration of Full Stack Tools):** Installed and verified Node.js/npm, Express (`localhost:3000`), React via Vite (`localhost:5173`), Angular CLI (`localhost:4200`), and MongoDB Compass (`mongodb://localhost:27017`), resolving Chocolatey 429 and `System32` PATH issues.

### December 7, 2026 — Experiment 1
* **Ex No: 1 (Foundation on Full Stack Development - Tools and Techniques):** Studied the three core application layers (Frontend, Backend, Database) and core developer tools (VS Code, Web Browsers).
