
// Homework

// Helpers
const $ = (sel) => document.querySelector(sel);
const byId = (id) => document.getElementById(id);
const el = (tag, cls) => { const n = document.createElement(tag); if (cls) n.className = cls; return n; };

// Step 1: Accept skills and add to existing grid
byId('skillForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = byId('skillInput');
  const val = input.value.trim();
  if (!val) return;
  const grid = document.querySelector('#skills .grid-container');
  if (!grid) return;
  const item = el('div', 'grid-item');
  item.textContent = val;
  grid.appendChild(item);
  input.value = '';
});

// Step 2: Projects arrays (title, description, deadline)
const projectTitles = ['Timely App', 'Virtual Pet Web App', 'Data Storytelling'];
const projectDescriptions = [
  'A scheduling web app that lets students import calendars, connect with classmates, and create shared schedules for collaboration.',
  'Built with React.js (frontend), Express.js (backend), and PostgreSQL (database). Users can adopt and care for virtual pets.',
  'Translated complex datasets (unemployment, housing, pricing trends) into insights, visuals, and presentations for a company project.'
];
// Use realistic dummy/future/past dates
const projectDeadlines = ['2026-02-15', '2025-09-01', '2025-12-15'];

// Step 3: Comparator-based status
function projectStatus(deadlineISO) {
  const now = new Date();
  const d = new Date(deadlineISO);
  return d > now ? 'Ongoing' : 'Completed'; // comparators: > <
}

// Render projects dynamically into #projectsList
(function renderProjects() {
  const hook = byId('projectsList');
  if (!hook) return;
  hook.innerHTML = '';
  for (let i = 0; i < projectTitles.length; i++) { // for-loop as required
    const card = el('div', 'grid-item');
    const h3 = el('h3'); h3.textContent = projectTitles[i];
    const p = el('p'); p.textContent = projectDescriptions[i];
    const dl = el('p'); dl.innerHTML = '<strong>Deadline:</strong> ' + projectDeadlines[i];
    const status = el('p'); status.innerHTML = '<strong>Status:</strong> ' + projectStatus(projectDeadlines[i]);
    card.appendChild(h3); card.appendChild(p); card.appendChild(dl); card.appendChild(status);
    hook.appendChild(card);
  }
})();

// Step 4: Resume Download Tracker
const COUNT_KEY = 'resumeDownloadCount';
function getCount() { return parseInt(localStorage.getItem(COUNT_KEY) || '0', 10); }
function setCount(n) { localStorage.setItem(COUNT_KEY, String(n)); }
function updateCountUI() {
  const dc = byId('downloadCount');
  if (dc) dc.textContent = '(Downloads: ' + getCount() + ')';
}
document.querySelector('.resume-btn')?.addEventListener('click', () => {
  setCount(getCount() + 1);
  updateCountUI();
});
updateCountUI();

// Step 5: Dynamic tables for Education & Experience
const educationData = [
  { institution: 'Northern Arizona University', degree: 'B.S. Data Science & Software Engineering, Minor in Advertising', start: '2022', end: '2027' }
];
const experienceData = [
  { organization: 'Data Science Club', position: 'President', start: '2024', end: 'Present' },
  { organization: 'CHAARG', position: 'Vice President of Media', start: '2024', end: '2025' },
  { organization: 'Internship', position: 'Data Analytics / Business Intelligence / Marketing', start: 'Summer 2024', end: '2025' }
];
function buildTable(headers, rows, hookId) {
  const hook = byId(hookId);
  if (!hook) return;
  const table = el('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';
  const thead = el('thead');
  const trh = el('tr');
  headers.forEach(h => {
    const th = el('th');
    th.textContent = h;
    th.style.padding = '10px'; th.style.textAlign = 'left'; th.style.borderBottom = '1px solid #ddd';
    trh.appendChild(th);
  });
  thead.appendChild(trh);
  table.appendChild(thead);
  const tbody = el('tbody');
  rows.forEach(r => {
    const tr = el('tr');
    headers.forEach(h => {
      const key = h.toLowerCase(); // keys must be lowercase names of headers
      const td = el('td');
      td.textContent = r[key] ?? '';
      td.style.padding = '10px'; td.style.textAlign = 'left'; td.style.borderBottom = '1px solid #ddd';
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  hook.innerHTML = '';
  hook.appendChild(table);
}
buildTable(['Institution', 'Degree', 'Start', 'End'], educationData.map(e => ({
  institution: e.institution, degree: e.degree, start: e.start, end: e.end
})), 'eduTableHook');
buildTable(['Organization', 'Position', 'Start', 'End'], experienceData.map(e => ({
  organization: e.organization, position: e.position, start: e.start, end: e.end
})), 'expTableHook');

// Step 6: Testing - Use a Live Server to verify functions and DOM updates

// Step 7: Deployment - Script tag uses "homework8/app.js" path per assignment guidance

// Bonus: Theme toggle + customization
const themeToggle = byId('themeToggle');
const fontSize = byId('fontSize');
const fontSizeValue = byId('fontSizeValue');
const bgColor = byId('bgColor');

// Apply saved preferences on load
window.addEventListener('load', () => {
  const theme = localStorage.getItem('theme') || 'light';
  document.body.classList.remove('light-theme', 'dark-theme');
  document.body.classList.add(theme + '-theme');
  const fs = localStorage.getItem('fontSize');
  if (fs) {
    document.body.style.fontSize = fs + 'px';
    if (fontSize) fontSize.value = fs;
    if (fontSizeValue) fontSizeValue.textContent = fs + 'px';
  }
  const bg = localStorage.getItem('bgColor');
  if (bg) {
    document.body.style.backgroundColor = bg;
    if (bgColor) bgColor.value = bg;
  }
});

themeToggle?.addEventListener('click', () => {
  const isDark = document.body.classList.contains('dark-theme');
  document.body.classList.toggle('dark-theme', !isDark);
  document.body.classList.toggle('light-theme', isDark);
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

fontSize?.addEventListener('input', (e) => {
  const size = e.target.value;
  document.body.style.fontSize = size + 'px';
  if (fontSizeValue) fontSizeValue.textContent = size + 'px';
  localStorage.setItem('fontSize', size);
});

bgColor?.addEventListener('input', (e) => {
  const color = e.target.value;
  document.body.style.backgroundColor = color;
  localStorage.setItem('bgColor', color);
});
