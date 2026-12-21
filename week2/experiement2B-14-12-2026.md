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

