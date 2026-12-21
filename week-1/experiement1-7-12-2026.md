# Ex No: 1
**Date:** 7/12/2026  
**Register No:** 2025503082  

## FOUNDATION ON FULL STACK DEVELOPMENT - TOOLS AND TECHNIQUES

### Aim :-
To study the fundamental concepts of Full Stack development and understand the various tools, technologies and techniques used in developing Web Applications.

### Software Requirements :-
* Visual Studio Code
* Node.js
* Express.js
* React.js
* Angular
* MongoDB
* Web Browser

### Theory :-
Full Stack development is the process of developing both the frontend and backend of a Web Application along with database management. It involves three major components:

#### 1) Frontend Development:
Frontend development is used to create the user interface of a website. It includes:
* **HTML** - Defines the structure of Web pages
* **CSS** - provides styling and layout
* **JavaScript** - Adds interactivity and dynamic functionality
* **React.js and Angular** - Frameworks used to develop interactive user interface.

#### 2) Backend Development :-
Backend development handles server-side operations, business logic and communication between the frontend and database.
* **Node.js** - JavaScript runtime Environment
* **Express.js** - Framework used to develop Web servers and APIs.
* **Backend Services** - process client requests and return responses.

#### 3) Database Management:
A database is used to store, organise and manage application data.
* **MongoDB** - NoSQL database that stores data in document format.
* **SQL databases** - store data in structured tables.

### Tools and Techniques :-
* **Visual Studio Code:** -> Used to write and edit program code
* **Node.js :** -> Used to execute Javascript outside the browser
* **Express.js :** -> Used to create server-side Applications
* **React.js :** -> Used to build reusable UI components
* **Angular :** -> Used to develop dynamic Web Applications
* **MongoDB :** -> Used to store and retrieve Application data
* **Web Browser:** -> Used to access and test Web Applications

### Result :-
Thus, the fundamental concepts, tools and techniques of the Full Stack Development were studied and understood.

---

# Experiment No: 2a
**Date:** 14/12/2026  
**Register Number:** 2025503082  

## Study of Full Stack Web Development Technologies

### Aim
To study the architecture, features, and role of modern full-stack web development technologies: Node.js, Express.js, React.js, Angular, and MongoDB (MERN and MEAN stacks).

### Software / System Requirements
* **Operating System:** Windows 10/11 (64-bit)
* **Web Browser:** Google Chrome / Microsoft Edge
* **Code Editor:** Visual Studio Code

### Theory / Study
Modern JavaScript-based full-stack development primarily uses two technology stacks: MERN (MongoDB, Express.js, React.js, Node.js) and MEAN (MongoDB, Express.js, Angular, Node.js). Both enable end-to-end development using a single programming language (JavaScript/TypeScript) across the frontend, backend, and database layers.

#### 1. Node.js (Backend Runtime Environment)
* **Overview:** Node.js is an open-source, cross-platform JavaScript runtime environment built on Google Chrome’s V8 JavaScript engine that executes JavaScript code outside a web browser.
* **Key Features:**
  * Uses an event-driven, non-blocking (asynchronous) I/O model, making it lightweight and scalable for data-intensive real-time applications.
  * Comes bundled with npm (Node Package Manager), the largest ecosystem of open-source libraries.

#### 2. Express.js (Backend Web Framework)
* **Overview:** Express.js is a minimal and flexible web application framework built on top of Node.js.
* **Key Features:**
  * Simplifies server creation, RESTful API development, and HTTP request/response handling.
  * Supports Routing (mapping URLs and HTTP methods like GET, POST, PUT, DELETE to handler functions) and Middleware (functions that execute during the request-response cycle for tasks like authentication, logging, and JSON parsing).

#### 3. React.js (Frontend UI Library)
* **Overview:** Developed and maintained by Meta, React.js is a declarative, component-based JavaScript library used for building dynamic user interfaces.
* **Key Features:**
  * Uses a Virtual DOM to efficiently update and render only the components whose state has changed.
  * Uses JSX (JavaScript XML) syntax and follows one-way data binding for predictable data flow.

#### 4. Angular (Frontend Web Framework)
* **Overview:** Maintained by Google, Angular is a full-fledged, TypeScript-based frontend web application framework.
* **Key Features:**
  * Follows a structured component/MVC-style architecture with built-in routing, HTTP client, form validation, and dependency injection.
  * Supports two-way data binding, automatically synchronizing data between the model and the view.

#### 5. MongoDB (NoSQL Database)
* **Overview:** MongoDB is a cross-platform, document-oriented NoSQL database designed for high scalability and flexibility.
* **Key Features:**
  * Stores data in flexible, schema-less JSON-like documents called BSON (Binary JSON) instead of traditional relational tables and rows.
  * Supports rich queries, indexing, and horizontal scaling, with MongoDB Compass providing a graphical user interface (GUI) for database management.

### Result
Thus, the architecture, core features, and roles of Node.js, Express.js, React.js, Angular, and MongoDB in full-stack web development were studied and understood.

---

# Experiment No: 2b
**Date:** 14/12/2026  
**Register Number:** 2025503082  

## Installation and Configuration of Full Stack Tools

### Aim
To install, configure, and verify the development environment for Node.js, Express.js, React.js, Angular, and MongoDB on a local machine.

### System Requirements
* **Operating System:** Windows (64-bit)
* **Workspace Directory:** `D:\Full Stack\2025503082\Lab`
* **Tools Installed:** Node.js (with npm), Express.js, Vite (React), Angular CLI (`@angular/cli`), MongoDB Community Server & MongoDB Compass.

### Procedure

#### Step 1: Installation of Node.js and npm
Downloaded the Windows Installer (.msi LTS version) from the official Node.js website (nodejs.org).  
Executed the installer using default configuration settings to install Node.js and npm.  
Opened Command Prompt (cmd) and verified the installation using:
```bash
node -v
npm -v
```

#### Step 2: Setup and Installation of Express.js
Created a project directory `express-demo` inside the lab workspace and initialized a `package.json` file:
```bash
mkdir express-demo
cd express-demo
npm init -y
```
Installed the Express framework locally:
```bash
npm install express
```
Created `index.js` with a basic HTTP server listening on port 3000 and verified output at `http://localhost:3000`.

#### Step 3: Setup and Installation of React.js
Navigated back to the main Lab folder and scaffolded a React project using Vite:
```bash
npm create vite@latest react-demo -- --template react
```
Selected ESLint as the linter, navigated into `react-demo`, installed dependencies, and started the development server:
```bash
cd react-demo
npm install
npm run dev
```
Verified the React application running in the browser at `http://localhost:5173`.

#### Step 4: Installation of Angular CLI and Project Creation
Installed the Angular Command Line Interface globally via npm:
```bash
npm install -g @angular/cli
```
Created a new Angular workspace (`angular-demo`), selecting CSS for stylesheets:
```bash
ng new angular-demo
```
Navigated into `angular-demo` and launched the local development server:
```bash
cd angular-demo
ng serve
```
Verified the Angular application running in the browser at `http://localhost:4200`.

#### Step 5: Installation and Verification of MongoDB
Installed MongoDB Community Server along with MongoDB Compass (GUI).  
Launched MongoDB Compass and established a connection to the local MongoDB service at `mongodb://localhost:27017`.  
Verified active database connectivity via the green connection indicator in MongoDB Compass.

### Troubleshooting & Issues Resolved

#### Issue 1: Chocolatey Package Download Failure (HTTP 429: Too Many Requests)
* **Problem & Cause:**  
  During the Node.js installation, selecting the optional "Automatically install the necessary tools" checkbox triggered a PowerShell script using Chocolatey to download Python and Visual Studio Build Tools. The download failed with an HTTP 429 (Too Many Requests) rate-limit error from the Chocolatey server.
* **Resolution:**  
  Since Chocolatey and native C++ build tools are not required for standard JavaScript/MERN/MEAN development, the PowerShell script window was safely closed. Opening a fresh Command Prompt and running `node -v` and `npm -v` confirmed that core Node.js and npm were already installed and functioning properly.

#### Issue 2: Vite Scaffolding Auto-Install Error (`Error: spawnSync cmd.exe ENOENT`)
* **Problem & Cause:**  
  While creating the React project using `npm create vite@latest react-demo -- --template react`, Vite generated the project structure (`package.json`) but crashed during the automatic dependency installation step with `Error: spawnSync cmd.exe ENOENT`. This occurred because `C:\Windows\System32` was missing from the user PATH environment variable, preventing Vite from spawning a `cmd.exe` sub-shell.
* **Resolution:**  
  Bypassed Vite's automatic installer by manually navigating into the newly created `react-demo` folder (`cd react-demo`) and executing `npm install` and `npm run dev` directly in the active Command Prompt, which installed all dependencies cleanly and launched the development server on `http://localhost:5173`.

