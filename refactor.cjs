const fs = require('fs');
const path = require('path');

const appPath = path.join(__dirname, 'src', 'App.tsx');
const homePath = path.join(__dirname, 'src', 'pages', 'Home.tsx');

let content = fs.readFileSync(appPath, 'utf8');
const lines = content.split('\n');

// Find boundaries
const heroIdx = lines.findIndex(l => l.includes('{/* Hero Section */}'));
const footerIdx = lines.findIndex(l => l.includes('{/* Footer */}'));

if (heroIdx === -1 || footerIdx === -1) {
    console.error('Could not find boundaries');
    process.exit(1);
}

// 1. Create App.tsx
const appImports = [
    `import { Routes, Route } from "react-router-dom";`,
    `import Home from "./pages/Home";`,
    `import WorkDetail from "./pages/WorkDetail";`,
    `import ServiceDetail from "./pages/ServiceDetail";`,
    `import Ethos from "./pages/Ethos";`,
    `import Insights from "./pages/Insights";`,
    `import Initiate from "./pages/Initiate";`
];

let appLines = [...lines];
// Insert imports at the top
appLines.splice(2, 0, ...appImports);

// Recalculate indices after adding imports
const appHeroIdx = appLines.findIndex(l => l.includes('{/* Hero Section */}'));
const appFooterIdx = appLines.findIndex(l => l.includes('{/* Footer */}'));

const routesContent = [
    `      <div className="pt-20">`,
    `        <Routes>`,
    `          <Route path="/" element={<Home />} />`,
    `          <Route path="/work/:id" element={<WorkDetail />} />`,
    `          <Route path="/services/:slug" element={<ServiceDetail />} />`,
    `          <Route path="/ethos" element={<Ethos />} />`,
    `          <Route path="/insights" element={<Insights />} />`,
    `          <Route path="/initiate" element={<Initiate />} />`,
    `        </Routes>`,
    `      </div>`
];

appLines.splice(appHeroIdx, appFooterIdx - appHeroIdx, ...routesContent);

fs.writeFileSync(appPath, appLines.join('\n'));

// 2. Create Home.tsx
let homeLines = [...lines];
// Replace App with Home
const functionIdx = homeLines.findIndex(l => l.includes('export default function App() {'));
if (functionIdx !== -1) {
    homeLines[functionIdx] = 'export default function Home() {';
}

// Keep only hero to just before footer
// Wait, we still need the imports and constants for Home.tsx.
// But we don't need the Navbar or Footer inside Home's return statement.
const navStartIdx = homeLines.findIndex(l => l.includes('{/* TopNavBar */}'));
const heroStartIdx = homeLines.findIndex(l => l.includes('{/* Hero Section */}'));

// remove everything from TopNavBar to Hero Section
homeLines.splice(navStartIdx, heroStartIdx - navStartIdx);

// Recalculate
const newFooterIdx = homeLines.findIndex(l => l.includes('{/* Footer */}'));
// remove everything from Footer to the end except the closing div and bracket
const endOfReturnIdx = homeLines.findIndex((l, idx) => idx > newFooterIdx && l.includes(');'));

homeLines.splice(newFooterIdx, endOfReturnIdx - newFooterIdx);

fs.writeFileSync(homePath, homeLines.join('\n'));
console.log('Refactoring complete');
