/*
  MoneyTap GRC Portal — Front-end demonstration prototype.
  IMPORTANT: This static version simulates authentication and RBAC in the browser.
  Production deployment must authenticate server-side and enforce authorization via an API.
*/

const USERS = {
  'ceo@moneytap.demo': { name: 'Mona Hassan', role: 'CEO / Executive Sponsor', shortRole: 'CEO', initials: 'MH' },
  'cto@moneytap.demo': { name: 'Ahmed Qabeel', role: 'Chief Technology Officer', shortRole: 'CTO', initials: 'AQ' },
  'ciso@moneytap.demo': { name: 'Karim Haitham', role: 'Chief Information Security Officer', shortRole: 'CISO', initials: 'KH' },
  'compliance@moneytap.demo': { name: 'Christine Osama', role: 'Chief Compliance Officer', shortRole: 'CCO', initials: 'CO' },
  'risk@moneytap.demo': { name: 'Raneen Ahmed', role: 'Chief Risk Officer', shortRole: 'CRO', initials: 'RA' },
  'cfo@moneytap.demo': { name: 'Nour Adel', role: 'Chief Financial Officer', shortRole: 'CFO', initials: 'NA' },
  'coo@moneytap.demo': { name: 'Omar Nabil', role: 'Chief Operating Officer', shortRole: 'COO', initials: 'ON' },
  'dpo@moneytap.demo': { name: 'Lily Elderby', role: 'Data Protection Officer', shortRole: 'DPO', initials: 'LE' },
  'auditor@moneytap.demo': { name: 'Youssef Salem', role: 'Internal Auditor', shortRole: 'IA', initials: 'YS' },
  'soc@moneytap.demo': { name: 'Hala Mostafa', role: 'SOC Manager', shortRole: 'SOC', initials: 'HM' },
  'assetowner@moneytap.demo': { name: 'Sara Tarek', role: 'Asset Owner — Payments', shortRole: 'Asset Owner', initials: 'ST' },
  'admin@moneytap.demo': { name: 'Daniel Amin', role: 'System Administrator', shortRole: 'Admin', initials: 'DA' }
};

const MODULES = [
  { id: 'overview', label: 'Executive Overview', icon: '◫' },
  { id: 'risk', label: 'Risk Management', icon: '◒' },
  { id: 'pci', label: 'PCI DSS Compliance', icon: '▣' },
  { id: 'isms', label: 'ISO 27001 ISMS', icon: '◈' },
  { id: 'audit', label: 'Audit & Findings', icon: '✓' },
  { id: 'assets', label: 'Asset Inventory', icon: '▤' },
  { id: 'vendors', label: 'Third-Party Risk', icon: '◌' },
  { id: 'security', label: 'Security Operations', icon: '◉' },
  { id: 'privacy', label: 'Privacy & PDPL', icon: '◍' },
  { id: 'policies', label: 'Policies & Procedures', icon: '▧' },
  { id: 'users', label: 'User & Role Management', icon: '⚙' }
];

const ROLE_PERMISSIONS = {
  CEO: ['overview', 'risk', 'pci', 'isms', 'audit', 'vendors'],
  CTO: ['overview', 'risk', 'pci', 'isms', 'assets', 'security', 'policies'],
  CISO: ['overview', 'risk', 'pci', 'isms', 'audit', 'assets', 'vendors', 'security', 'privacy', 'policies'],
  CCO: ['overview', 'pci', 'isms', 'audit', 'vendors', 'privacy', 'policies'],
  CRO: ['overview', 'risk', 'audit', 'vendors', 'pci'],
  CFO: ['overview', 'risk', 'audit', 'vendors'],
  COO: ['overview', 'risk', 'isms', 'audit', 'assets', 'security', 'policies'],
  DPO: ['overview', 'privacy', 'vendors', 'audit', 'policies', 'isms'],
  IA: ['overview', 'risk', 'pci', 'isms', 'audit', 'assets', 'vendors', 'privacy', 'policies'],
  SOC: ['overview', 'security', 'isms', 'assets'],
  'Asset Owner': ['assets', 'risk'],
  Admin: ['overview', 'users']
};

const EDIT_ROLES = {
  risk: ['CISO', 'CRO'],
  pci: ['CISO', 'CCO'],
  isms: ['CISO', 'CCO'],
  audit: ['CISO', 'CCO'],
  assets: ['CISO', 'CTO', 'Asset Owner'],
  vendors: ['CISO', 'CCO', 'CRO', 'DPO'],
  security: ['CISO', 'CTO', 'SOC'],
  privacy: ['DPO', 'CCO', 'CISO'],
  policies: ['CISO', 'CCO', 'DPO'],
  users: ['Admin']
};

let state = {
  user: null,
  module: 'overview'
};

const app = document.getElementById('app');

function esc(text) {
  return String(text).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[c]));
}

function getPermissions() { return ROLE_PERMISSIONS[state.user?.shortRole] || []; }
function canAccess(module) { return getPermissions().includes(module); }
function canEdit(module) { return (EDIT_ROLES[module] || []).includes(state.user?.shortRole); }

function renderLogin() {
  app.innerHTML = `
    <section class="login-shell">
      <div class="login-hero">
        <div class="hero-content">
          <div class="brand"><span class="logo-mark">M</span><span>MoneyTap</span></div>
          <h1>Governance with a clear view.</h1>
          <p>One secure portal for compliance, risk, audit, and security visibility across MoneyTap's payment environment.</p>
          <div class="hero-pills">
            <span class="hero-pill">PCI DSS v4.0.1</span>
            <span class="hero-pill">ISO/IEC 27001:2022</span>
            <span class="hero-pill">PDPL</span>
            <span class="hero-pill">FRA</span>
          </div>
        </div>
      </div>
      <div class="login-card-wrap">
        <div class="login-card">
          <h2>Welcome back</h2>
          <p>Sign in with your MoneyTap corporate account to continue.</p>
          <div id="loginError" class="error-box" role="alert"></div>
          <form id="loginForm" novalidate>
            <div class="field">
              <label for="email">Corporate email</label>
              <input id="email" type="email" autocomplete="username" placeholder="name@moneytap.demo" required />
            </div>
            <div class="field">
              <label for="password">Password</label>
              <div class="password-row">
                <input id="password" type="password" autocomplete="current-password" placeholder="Enter your password" required />
                <button type="button" class="text-button" id="togglePassword">Show</button>
              </div>
            </div>
            <div class="login-meta">
              <label class="check-label"><input type="checkbox" /> Remember this device</label>
              <a class="forgot-link" href="#" id="forgotPassword">Forgot password?</a>
            </div>
            <button class="primary-btn" type="submit">Sign in securely</button>
          </form>
          <div class="login-note">
            Use your authorized MoneyTap corporate account to access the GRC Portal.
          </div>
        </div>
      </div>
    </section>
  `;
  document.getElementById('togglePassword').addEventListener('click', () => {
    const input = document.getElementById('password');
    const showing = input.type === 'text';
    input.type = showing ? 'password' : 'text';
    document.getElementById('togglePassword').textContent = showing ? 'Show' : 'Hide';
  });
  document.getElementById('forgotPassword').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Demo only: Password recovery would be handled by the corporate identity provider.');
  });
  document.getElementById('loginForm').addEventListener('submit', login);
}

function login(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const error = document.getElementById('loginError');
  if (!USERS[email] || password !== 'MoneyTap@2026') {
    error.textContent = 'Invalid email or password. Please contact the system administrator if you need access.';
    error.classList.add('show');
    return;
  }
  state.user = { email, ...USERS[email] };
  state.module = getPermissions()[0] || 'overview';
  renderApp();
}

function renderApp() {
  const allowed = MODULES.filter(m => canAccess(m.id));
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="side-brand"><span class="logo-mark">M</span><span class="side-brand-text"><strong>MoneyTap</strong><span>GRC Portal</span></span></div>
        <div class="profile-card">
          <div class="profile-top"><span class="avatar">${esc(state.user.initials)}</span><span class="profile-meta"><strong>${esc(state.user.name)}</strong><span>${esc(state.user.email)}</span></span></div>
          <span class="role-badge">${esc(state.user.role)}</span>
        </div>
        <span class="side-section-label">Workspace</span>
        <nav aria-label="Dashboard navigation"><ul class="nav-list" id="navList">
          ${allowed.map(m => `<li><button class="nav-item ${state.module === m.id ? 'active' : ''}" data-module="${m.id}"><span class="nav-icon">${m.icon}</span><span>${m.label}</span></button></li>`).join('')}
        </ul></nav>
        <div class="side-bottom"><button class="logout-btn" id="logoutBtn">↩ Sign out</button></div>
      </aside>
      <section class="main">
        <header class="topbar">
          <div class="crumbs"><span>MoneyTap GRC Portal</span><span>›</span><b id="crumbCurrent"></b></div>
          <div class="top-actions"><span class="top-chip">June 2026</span><button class="outline-btn" id="exportBtn">⇩ Export view</button></div>
        </header>
        <main class="page" id="pageContent"></main>
      </section>
    </div>
  `;
  document.getElementById('navList').addEventListener('click', e => {
    const button = e.target.closest('[data-module]');
    if (!button) return;
    navigate(button.dataset.module);
  });
  document.getElementById('logoutBtn').addEventListener('click', () => { state.user = null; state.module = 'overview'; renderLogin(); });
  document.getElementById('exportBtn').addEventListener('click', exportView);
  renderPage();
}

function navigate(module) {
  if (!canAccess(module)) { renderDenied(module); return; }
  state.module = module;
  document.querySelectorAll('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.module === module));
  renderPage();
}

function moduleLabel(id) { return MODULES.find(m => m.id === id)?.label || 'Dashboard'; }
function pageHead(title, subtitle, refresh = 'Updated 27 June 2026 · 10:30 AM EET') {
  return `<div class="page-head"><div><h1>${title}</h1><p>${subtitle}</p></div><span class="refresh-text">${refresh}</span></div>`;
}
function kpi(label, value, foot, status='good', accent='#2f6fed') {
  return `<article class="kpi-card" style="--accent:${accent}"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-foot ${status}">${foot}</div></article>`;
}
function status(label, type) { return `<span class="status ${type}">${label}</span>`; }
function progress(value, color='#2f6fed') { return `<div class="progress-track"><div class="progress-bar" style="width:${value}%;--bar:${color}"></div></div>`; }

function renderPage() {
  document.getElementById('crumbCurrent').textContent = moduleLabel(state.module);
  const page = document.getElementById('pageContent');
  if (!canAccess(state.module)) { renderDenied(state.module); return; }
  const renderers = { overview: renderOverview, risk: renderRisk, pci: renderPCI, isms: renderISMS, audit: renderAudit, assets: renderAssets, vendors: renderVendors, security: renderSecurity, privacy: renderPrivacy, policies: renderPolicies, users: renderUsers };
  page.innerHTML = renderers[state.module] ? renderers[state.module]() : `<div class="access-denied"><div><div class="denied-icon">⚠</div><h2>Module unavailable</h2><p>This dashboard module has not been configured yet.</p></div></div>`;
  attachPageHandlers();
}

function renderOverview() {
  return `
    ${pageHead('Executive Overview', 'A consolidated view of MoneyTap’s security, compliance, risk, and operational posture.')}
    <div class="alert-strip"><span>⚠</span><div><strong>Management attention:</strong> 5 findings remain open. Priority actions include privileged-path MFA, formal Secure SDLC controls, and annual penetration testing.</div></div>
    <section class="kpi-grid">
      ${kpi('Overall compliance', '91%', '↑ 3% since last review', 'good', '#2f6fed')}
      ${kpi('PCI DSS readiness', '88%', '5 gaps in remediation', 'warn', '#d58a00')}
      ${kpi('ISO 27001 implementation', '93%', 'SoA in active review', 'good', '#16845b')}
      ${kpi('Open high / critical risks', '5', '2 critical · 3 high', 'bad', '#c53b3b')}
    </section>
    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-head"><div><h2 class="panel-title">Compliance posture by framework</h2><p class="panel-subtitle">Current implementation status across core obligations</p></div><button class="linkish" data-go="pci">View PCI details →</button></div>
        <div class="chart-wrap">${complianceChart()}</div>
        <div class="compliance-legend"><span><i class="legend-dot" style="background:#2f6fed"></i>Implemented</span><span><i class="legend-dot" style="background:#f6a14d"></i>In remediation</span><span><i class="legend-dot" style="background:#e6eaf1"></i>Not applicable / planned</span></div>
      </article>
      <article class="panel">
        <div class="panel-head"><div><h2 class="panel-title">Enterprise risk heat map</h2><p class="panel-subtitle">Open risks by likelihood and impact</p></div><button class="linkish" data-go="risk">Open register →</button></div>
        <div class="panel-body">
          ${riskHeatmap()}
          <div class="mini-stats"><div class="mini-stat"><b>17</b><span>Open risks</span></div><div class="mini-stat"><b>5</b><span>High / Critical</span></div><div class="mini-stat"><b>8</b><span>In treatment</span></div></div>
        </div>
      </article>
    </section>
    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-head"><div><h2 class="panel-title">Priority remediation actions</h2><p class="panel-subtitle">Actions driving the current PCI DSS and ISMS posture</p></div><button class="linkish" data-go="audit">All findings →</button></div>
        <div class="table-wrap"><table><thead><tr><th>Action</th><th>Owner</th><th>Due</th><th>Status</th></tr></thead><tbody>
          <tr><td><strong>Enforce MFA on all privileged paths</strong><br><span class="chip">PCI DSS 8.3</span></td><td>IAM Lead</td><td>12 Jul</td><td>${status('In progress','warn')}</td></tr>
          <tr><td><strong>Formalize Secure SDLC and code review standard</strong><br><span class="chip">PCI DSS 6.2–6.5</span></td><td>CTO / DevSecOps</td><td>18 Jul</td><td>${status('In progress','warn')}</td></tr>
          <tr><td><strong>Complete independent penetration testing</strong><br><span class="chip">PCI DSS 11</span></td><td>CISO</td><td>30 Jul</td><td>${status('Planned','info')}</td></tr>
          <tr><td><strong>Approve daily security log-review procedure</strong><br><span class="chip">PCI DSS 10</span></td><td>SOC Manager</td><td>08 Jul</td><td>${status('Open','bad')}</td></tr>
        </tbody></table></div>
      </article>
      <article class="panel">
        <div class="panel-head"><div><h2 class="panel-title">Key operational metrics</h2><p class="panel-subtitle">ISMS objectives monitored monthly</p></div><button class="linkish" data-go="isms">Objectives →</button></div>
        <div class="panel-body">
          <div class="metric-row"><span class="metric-name">Payment service availability</span>${progress(99.95,'#16845b')}<span class="metric-val">99.95%</span><span class="metric-goal">≥ 99.9%</span></div>
          <div class="metric-row"><span class="metric-name">Critical vulnerabilities remediated within SLA</span>${progress(96,'#2f6fed')}<span class="metric-val">96%</span><span class="metric-goal">≥ 95%</span></div>
          <div class="metric-row"><span class="metric-name">High-severity MTTD</span>${progress(80,'#2f6fed')}<span class="metric-val">24 min</span><span class="metric-goal">≤ 30 min</span></div>
          <div class="metric-row"><span class="metric-name">Tier 1 supplier assurance coverage</span>${progress(80,'#d58a00')}<span class="metric-val">80%</span><span class="metric-goal">100%</span></div>
          <div class="metric-row"><span class="metric-name">Privileged MFA coverage</span>${progress(96,'#d58a00')}<span class="metric-val">96%</span><span class="metric-goal">100%</span></div>
        </div>
      </article>
    </section>
  `;
}

function complianceChart() {
  const bars = [
    ['PCI DSS',88,'#2f6fed'], ['ISO 27001',93,'#16845b'], ['PDPL',90,'#3e80d2'], ['FRA',95,'#2f6fed'], ['Supplier',80,'#f6a14d']
  ];
  let svg = `<svg viewBox="0 0 640 255" role="img" aria-label="Compliance scores by framework"><line class="chart-grid" x1="44" y1="26" x2="620" y2="26"/><line class="chart-grid" x1="44" y1="80" x2="620" y2="80"/><line class="chart-grid" x1="44" y1="134" x2="620" y2="134"/><line class="chart-grid" x1="44" y1="188" x2="620" y2="188"/><line class="chart-grid" x1="44" y1="220" x2="620" y2="220"/>`;
  [100,75,50,25,0].forEach((n,i) => { svg += `<text class="chart-axis" x="14" y="${30+i*54}">${n}%</text>`; });
  bars.forEach((bar, i) => {
    const x = 83 + i * 108, h = bar[1]*1.94, y = 220-h;
    svg += `<rect x="${x}" y="${y}" width="48" height="${h}" rx="7" fill="${bar[2]}" opacity=".92"/><text class="chart-value" x="${x+24}" y="${y-8}" text-anchor="middle">${bar[1]}%</text><text class="chart-label" x="${x+24}" y="241" text-anchor="middle">${bar[0]}</text>`;
  });
  svg += `</svg>`;
  return svg;
}

function riskHeatmap() {
  const values = [[0,0,0,1,1],[0,0,1,1,1],[0,1,2,1,0],[1,1,1,0,0],[1,1,0,0,0]];
  const classes = [['c1','c1','c1','c2','c2'],['c1','c1','c2','c3','c3'],['c1','c2','c3','c4','c4'],['c2','c3','c4','c4','c5'],['c3','c4','c5','c5','c5']];
  return `<div class="heatmap-layout"><div class="heatmap-y"><span>5 High</span><span>4</span><span>3</span><span>2</span><span>1 Low</span></div><div class="heatmap">${values.flatMap((v,row)=>v.map((n,col)=>`<span class="cell ${classes[row][col]}">${n || ''}</span>`)).join('')}</div></div><div class="heatmap-x"><span>1 Low</span><span>Likelihood</span><span>5 High</span></div>`;
}

function renderRisk() {
  const edit = canEdit('risk');
  return `
    ${pageHead('Risk Management', 'Track enterprise, technology, privacy, and payment-security risks through their full treatment lifecycle.')}
    <div class="filter-bar"><span class="filter-label">Risk register</span><select><option>All categories</option><option>Payment security</option><option>Third-party risk</option><option>Operational resilience</option><option>Privacy</option></select><select><option>All statuses</option><option>Open</option><option>In treatment</option><option>Accepted</option></select><button class="action-btn" ${edit ? '' : 'disabled'}>${edit ? '+ Create risk' : 'View-only role'}</button></div>
    <section class="kpi-grid">${kpi('Open risks','17','8 are actively treated','warn','#d58a00')}${kpi('Critical risks','2','Require executive escalation','bad','#c53b3b')}${kpi('High risks','3','Treatment plan due this quarter','bad','#c53b3b')}${kpi('Risk treatment progress','71%','12 of 17 have active owners','good','#16845b')}</section>
    <section class="dashboard-grid"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Open risk register</h2><p class="panel-subtitle">Highest current residual risks</p></div></div><div class="table-wrap"><table><thead><tr><th>ID</th><th>Risk</th><th>Owner</th><th>Inherent</th><th>Residual</th><th>Treatment</th><th></th></tr></thead><tbody>
      <tr><td><strong>RSK-001</strong></td><td><strong>Account takeover through phishing and weak recovery controls</strong><br><span class="chip">IAM / Fraud</span></td><td>IAM Lead</td><td>${status('Critical','bad')}</td><td>${status('High','bad')}</td><td>${status('In treatment','warn')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
      <tr><td><strong>RSK-004</strong></td><td><strong>Third-party payment gateway outage affects transaction availability</strong><br><span class="chip">Supplier risk</span></td><td>Vendor Manager</td><td>${status('High','bad')}</td><td>${status('High','bad')}</td><td>${status('In treatment','warn')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
      <tr><td><strong>RSK-007</strong></td><td><strong>Privileged access compromise through incomplete MFA enforcement</strong><br><span class="chip">PCI DSS 8.3</span></td><td>IAM Lead</td><td>${status('High','bad')}</td><td>${status('Medium','warn')}</td><td>${status('In treatment','warn')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
      <tr><td><strong>RSK-011</strong></td><td><strong>Cloud misconfiguration exposes payment integration service</strong><br><span class="chip">AWS / API</span></td><td>Cloud Security Lead</td><td>${status('High','bad')}</td><td>${status('Medium','warn')}</td><td>${status('Mitigated','good')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
      <tr><td><strong>RSK-013</strong></td><td><strong>Delayed DSAR response breaches privacy obligations</strong><br><span class="chip">PDPL</span></td><td>DPO</td><td>${status('Medium','warn')}</td><td>${status('Low','good')}</td><td>${status('Monitored','info')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
    </tbody></table></div></article>
    <article class="panel"><div class="panel-head"><div><h2 class="panel-title">Risk distribution</h2><p class="panel-subtitle">By category</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Technology & cloud</span>${progress(35,'#2f6fed')}<span class="metric-val">6</span></div><div class="metric-row"><span class="metric-name">Payment security</span>${progress(24,'#f6a14d')}<span class="metric-val">4</span></div><div class="metric-row"><span class="metric-name">Third party & supplier</span>${progress(18,'#8265dc')}<span class="metric-val">3</span></div><div class="metric-row"><span class="metric-name">Privacy & regulatory</span>${progress(12,'#16845b')}<span class="metric-val">2</span></div><div class="metric-row"><span class="metric-name">Operational resilience</span>${progress(12,'#c53b3b')}<span class="metric-val">2</span></div><div class="notice" style="margin-top:14px"><strong>Risk appetite:</strong> MoneyTap has no tolerance for untreated Critical risks or risks that could expose cardholder data, bypass security segmentation, or cause material regulatory non-compliance.</div></div></article></section>`;
}

function renderPCI() {
  const edit = canEdit('pci');
  const reqs = [
    ['1','Network security controls','Implemented','good','Firewall and segmentation controls documented.'],
    ['2','Secure configurations','Implemented','good','Baseline configuration standards maintained.'],
    ['3','Protect stored account data','Not Applicable','neutral','MoneyTap does not retain CHD or PAN.'],
    ['4','Encrypt transmission over open networks','Implemented','good','HTTPS/TLS protects Paymob integration.'],
    ['5','Protect systems from malware','Implemented','good','Anti-malware controls managed and updated.'],
    ['6','Develop and maintain secure systems','Partial','warn','Secure SDLC, secure coding, and code-review evidence require formalization.'],
    ['7','Restrict access by business need','Implemented','good','RBAC and least privilege implemented.'],
    ['8','Identify users and authenticate access','Partial','warn','MFA requires complete enforcement on all privileged paths.'],
    ['9','Restrict physical access','Implemented','good','Corporate facilities controlled; AWS physical controls inherited.'],
    ['10','Log and monitor access','Partial','warn','Formal daily log-review procedure is pending.'],
    ['11','Test security systems and networks','Partial','warn','Annual penetration testing evidence is outstanding.'],
    ['12','Support information security with policies','Partial','warn','Governance documentation needs final approval and evidence.']
  ];
  return `${pageHead('PCI DSS Compliance', 'PCI DSS v4.0.1 applicability, evidence, and remediation status for the MoneyTap payment integration environment.')}
  <section class="kpi-grid">${kpi('Applicable requirements','10 of 12','Requirement 3 is not applicable','info','#2f6fed')}${kpi('Implemented','6','Operating effectively','good','#16845b')}${kpi('Partially compliant','5','Evidence / maturity gaps','warn','#d58a00')}${kpi('Evidence collection','82%','Target: 100% before audit','warn','#d58a00')}</section>
  <section class="section-stack" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">PCI DSS v4.0.1 applicability matrix</h2><p class="panel-subtitle">Scope: Payment Integration API, AWS-hosted infrastructure, IAM, SIEM, management network, and privileged access paths.</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? 'Update evidence' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>Req.</th><th>Control domain</th><th>Status</th><th>Rationale / next action</th><th></th></tr></thead><tbody>${reqs.map(([id,name,s,t,note])=>`<tr><td><strong>${id}</strong></td><td><strong>${name}</strong></td><td>${status(s,t)}</td><td>${note}</td><td><button class="action-btn" ${edit?'':'disabled'}>Details</button></td></tr>`).join('')}</tbody></table></div></article>
  <section class="two-col"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">PCI scope validation</h2><p class="panel-subtitle">Current assessment boundary</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#16845b"></i><div><b>In scope</b><span>Payment Integration API, Payment Gateway Integration Zone, AWS payment services, firewall, IAM, SIEM, jump server, admin workstations, and secure credential repository.</span></div></li><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>Connected-to providers</b><span>Paymob, CIB, Visa, Mastercard, and issuer banks. These process cardholder data outside MoneyTap operational control.</span></div></li><li class="list-item"><i class="dot" style="--dot:#9aa7b7"></i><div><b>Out of scope when segmentation is effective</b><span>Corporate email, HR, marketing systems, file servers, printers, collaboration tools, and general workstations.</span></div></li></ul></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Evidence coverage by requirement</h2><p class="panel-subtitle">Representative supporting artifacts</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Network segmentation & firewall rules</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div><div class="metric-row"><span class="metric-name">Secure configuration baselines</span>${progress(95,'#16845b')}<span class="metric-val">95%</span></div><div class="metric-row"><span class="metric-name">Secure SDLC evidence</span>${progress(58,'#d58a00')}<span class="metric-val">58%</span></div><div class="metric-row"><span class="metric-name">MFA enforcement evidence</span>${progress(81,'#d58a00')}<span class="metric-val">81%</span></div><div class="metric-row"><span class="metric-name">Log review & retention evidence</span>${progress(72,'#d58a00')}<span class="metric-val">72%</span></div><div class="metric-row"><span class="metric-name">Penetration test evidence</span>${progress(40,'#c53b3b')}<span class="metric-val">40%</span></div></div></article></section></section>`;
}

function renderISMS() {
  const edit = canEdit('isms');
  const objectives = [
    ['Reduce account takeover impact','0.4 per 10,000','≤ 0.5','Monthly','IAM Lead','good'],
    ['Improve patch hygiene','96%','≥ 95%','Monthly','IT Operations Lead','good'],
    ['Improve detection capability','24 minutes','≤ 30 min','Monthly','SOC Manager','good'],
    ['Resilience for payments','99.95%','≥ 99.9%','Monthly','CTO / SRE Lead','good'],
    ['Supplier assurance coverage','80%','100%','Annual','Vendor Risk Manager','warn'],
    ['Security awareness completion','92%','100%','Annual','CISO / HR','warn'],
    ['PDPL compliance','100%','100%','Ongoing','DPO / CCO','good']
  ];
  return `${pageHead('ISO 27001 ISMS', 'Monitor ISMS governance, objectives, asset accountability, and continuous-improvement activities aligned to ISO/IEC 27001:2022.')}
  <section class="kpi-grid">${kpi('ISMS implementation','93%','Control roadmap on track','good','#16845b')}${kpi('Open corrective actions','8','3 due in July','warn','#d58a00')}${kpi('Policies in review','4','2 awaiting approval','warn','#d58a00')}${kpi('Internal audit coverage','100%','Q2 audit completed','good','#2f6fed')}</section>
  <section class="dashboard-grid"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">ISMS objectives and performance</h2><p class="panel-subtitle">Defined management objectives and current performance</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? 'Update metric' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>Objective</th><th>Current</th><th>Target</th><th>Frequency</th><th>Owner</th><th>Status</th></tr></thead><tbody>${objectives.map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${status(r[5]==='good'?'On target':'Attention',r[5])}</td></tr>`).join('')}</tbody></table></div></article>
  <article class="panel"><div class="panel-head"><div><h2 class="panel-title">PDCA cycle</h2><p class="panel-subtitle">ISMS continual improvement</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>Plan</b><span>Review context, interested parties, risks, objectives, and compliance obligations.</span></div><span class="list-meta">Complete</span></li><li class="list-item"><i class="dot" style="--dot:#16845b"></i><div><b>Do</b><span>Operate controls, awareness, supplier oversight, and secure payment processes.</span></div><span class="list-meta">Active</span></li><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>Check</b><span>Monitor KPIs, audit controls, review logs, and assess compliance evidence.</span></div><span class="list-meta">Reviewing</span></li><li class="list-item"><i class="dot" style="--dot:#8265dc"></i><div><b>Act</b><span>Track corrective actions and improve controls based on audit and incident lessons.</span></div><span class="list-meta">8 actions</span></li></ul><div class="notice" style="margin-top:14px"><strong>Management review:</strong> next quarterly ISMS review is scheduled for 10 July 2026.</div></div></article></section>
  <section class="two-col" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Annex A implementation by theme</h2><p class="panel-subtitle">High-level implementation progress</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Organizational controls</span>${progress(95,'#16845b')}<span class="metric-val">95%</span></div><div class="metric-row"><span class="metric-name">People controls</span>${progress(89,'#2f6fed')}<span class="metric-val">89%</span></div><div class="metric-row"><span class="metric-name">Physical controls</span>${progress(92,'#2f6fed')}<span class="metric-val">92%</span></div><div class="metric-row"><span class="metric-name">Technological controls</span>${progress(94,'#16845b')}<span class="metric-val">94%</span></div></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Upcoming ISMS activities</h2><p class="panel-subtitle">Next 30 days</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>Approve updated information security policy</b><span>Owner: CISO · Due: 05 Jul</span></div></li><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>Run supplier assurance review for Paymob and AWS</b><span>Owner: Vendor Risk Manager · Due: 12 Jul</span></div></li><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>Conduct Q3 access review for privileged accounts</b><span>Owner: IAM Lead · Due: 20 Jul</span></div></li><li class="list-item"><i class="dot" style="--dot:#16845b"></i><div><b>Perform management review</b><span>Owner: Executive Sponsor · Due: 10 Jul</span></div></li></ul></div></article></section>`;
}

function renderAudit() {
  const edit = canEdit('audit');
  return `${pageHead('Audit & Gap Assessment', 'Manage audit plans, evidence collection, findings, observations, and corrective-action verification.')}
  <section class="kpi-grid">${kpi('Open findings','8','5 PCI / 3 ISMS','warn','#d58a00')}${kpi('High findings','2','Executive tracking required','bad','#c53b3b')}${kpi('Evidence complete','82%','Target before audit: 100%','warn','#d58a00')}${kpi('Corrective actions closed','15','75% closure rate','good','#16845b')}</section>
  <section class="section-stack" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Current findings register</h2><p class="panel-subtitle">Assessment: PCI DSS v4.0.1 Applicability & Gap Assessment · June 2026</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? '+ Record finding' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>ID</th><th>Finding</th><th>Source</th><th>Severity</th><th>Owner</th><th>Due</th><th>Status</th><th></th></tr></thead><tbody>
    <tr><td><strong>F-001</strong></td><td><strong>MFA is not enforced on every privileged access path.</strong></td><td>PCI DSS 8.3</td><td>${status('High','bad')}</td><td>IAM Lead</td><td>12 Jul</td><td>${status('In remediation','warn')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Evidence</button></td></tr>
    <tr><td><strong>F-002</strong></td><td><strong>Secure SDLC requirements are not formally integrated.</strong></td><td>PCI DSS 6.2–6.5</td><td>${status('High','bad')}</td><td>CTO / DevSecOps</td><td>18 Jul</td><td>${status('In remediation','warn')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Evidence</button></td></tr>
    <tr><td><strong>F-003</strong></td><td><strong>Formal daily log-review procedure is not approved.</strong></td><td>PCI DSS 10</td><td>${status('Medium','warn')}</td><td>SOC Manager</td><td>08 Jul</td><td>${status('Open','bad')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Evidence</button></td></tr>
    <tr><td><strong>F-004</strong></td><td><strong>Penetration testing programme requires current independent evidence.</strong></td><td>PCI DSS 11</td><td>${status('Medium','warn')}</td><td>CISO</td><td>30 Jul</td><td>${status('Planned','info')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Evidence</button></td></tr>
    <tr><td><strong>F-005</strong></td><td><strong>Some governance documents remain in draft or need approval evidence.</strong></td><td>PCI DSS 12 / ISO</td><td>${status('Low','good')}</td><td>CCO</td><td>15 Jul</td><td>${status('In review','info')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Evidence</button></td></tr>
  </tbody></table></div></article>
  <section class="two-col"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Audit plan timeline</h2><p class="panel-subtitle">Q2–Q3 2026 schedule</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#16845b"></i><div><b>PCI DSS applicability & gap assessment</b><span>Completed · June 2026</span></div><span class="list-meta">Closed</span></li><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>ISMS internal audit</b><span>Evidence validation and corrective actions</span></div><span class="list-meta">Jul 2026</span></li><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>Third-party security assessment</b><span>Paymob, CIB, Jumio, Twilio, AWS</span></div><span class="list-meta">Jul 2026</span></li><li class="list-item"><i class="dot" style="--dot:#8265dc"></i><div><b>Re-audit and certification readiness review</b><span>Closed-finding verification</span></div><span class="list-meta">Aug 2026</span></li></ul></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Corrective-action progress</h2><p class="panel-subtitle">By lifecycle stage</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Action plans approved</span>${progress(100,'#16845b')}<span class="metric-val">8/8</span></div><div class="metric-row"><span class="metric-name">Actions in remediation</span>${progress(75,'#2f6fed')}<span class="metric-val">6/8</span></div><div class="metric-row"><span class="metric-name">Evidence submitted</span>${progress(62,'#d58a00')}<span class="metric-val">5/8</span></div><div class="metric-row"><span class="metric-name">Verified closed</span>${progress(38,'#d58a00')}<span class="metric-val">3/8</span></div></div></article></section></section>`;
}

function renderAssets() {
  const edit = canEdit('assets');
  const ownerAssets = state.user?.shortRole === 'Asset Owner';
  return `${pageHead('Asset Inventory', ownerAssets ? 'Your assigned information assets, classification, owners, and associated control responsibilities.' : 'Information asset inventory and classification supporting MoneyTap’s payment, wallet, and ISMS environment.')}
  <section class="kpi-grid">${kpi('Total tracked assets','24','PCI scope inventory maintained','info','#2f6fed')}${kpi('Restricted assets','8','Highest sensitivity class','bad','#c53b3b')}${kpi('Conditionally in scope','3','Admin and support dependencies','warn','#d58a00')}${kpi('Assets with action due','5','Lifecycle / support actions','warn','#d58a00')}</section>
  <section class="section-stack" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">${ownerAssets ? 'Assigned assets' : 'Asset register'}</h2><p class="panel-subtitle">Classification: Restricted, Confidential, Internal · CIA impact defined for each asset.</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? '+ Add asset' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>Asset ID</th><th>Asset</th><th>Type</th><th>Owner</th><th>Class.</th><th>CIA</th><th>Scope / note</th><th></th></tr></thead><tbody>
  ${assetRows(ownerAssets, edit)}
  </tbody></table></div></article>
  <section class="two-col"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Asset classification distribution</h2><p class="panel-subtitle">Current asset-inventory profile</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Restricted</span>${progress(33,'#c53b3b')}<span class="metric-val">8</span></div><div class="metric-row"><span class="metric-name">Confidential</span>${progress(46,'#2f6fed')}<span class="metric-val">11</span></div><div class="metric-row"><span class="metric-name">Internal</span>${progress(21,'#9aa7b7')}<span class="metric-val">5</span></div></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Lifecycle & support watchlist</h2><p class="panel-subtitle">Assets needing attention</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>Active Directory / Directory Services</b><span>Mainstream support ends Oct 2026. Migration or extended support decision required.</span></div></li><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>DNS, Patch Management, and File Servers</b><span>Support lifecycle review due before October 2026.</span></div></li><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>Management Network</b><span>Remain conditionally in scope while privileged paths to payment systems are enabled.</span></div></li></ul></div></article></section></section>`;
}
function assetRows(ownerAssets, edit) {
  const assets = [
    ['FIN-AST-001','Payment Integration Service / API','Software / Application','Head of Payments Ops','Restricted','C:H I:H A:H','PCI in scope · no CHD stored'],
    ['FIN-AST-002','Secure Credentials & Configuration','Information Asset','Cloud Security / IAM Lead','Restricted','C:H I:H A:H','API keys and certificates'],
    ['FIN-AST-003','Internal Firewall','Network Device','Network Security Lead','Restricted','C:H I:H A:H','Segments payment integration zone'],
    ['FIN-AST-004','Payment Gateway Integration Zone','Network / Logical Zone','Network Security Lead','Restricted','C:H I:H A:H','PCI in-scope zone'],
    ['FIN-AST-005','Paymob / CIB Connection','Third-Party Service','Vendor Manager','Restricted','C:H I:H A:H','Connected-to CHD processor'],
    ['FIN-AST-015','Logging / SIEM / Monitoring','Security System','SOC Manager','Confidential','C:H I:H A:H','Audit trails and incident detection'],
    ['FIN-AST-022','Management Network','Network / Logical Zone','Network Security Lead','Restricted','C:H I:H A:H','Conditional PCI scope'],
    ['FIN-AST-023','Jump Server / Bastion Host','Security System','IAM Lead','Restricted','C:H I:H A:H','Privileged access path']
  ];
  const visible = ownerAssets ? assets.slice(0,3) : assets;
  return visible.map(a=>`<tr><td><strong>${a[0]}</strong></td><td><strong>${a[1]}</strong></td><td>${a[2]}</td><td>${a[3]}</td><td>${a[4]==='Restricted'?status('Restricted','bad'):status('Confidential','info')}</td><td>${a[5]}</td><td>${a[6]}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>`).join('');
}

function renderVendors() {
  const edit = canEdit('vendors');
  return `${pageHead('Third-Party Risk', 'Monitor supplier assurance, security obligations, data processing, risk posture, and contract controls for critical service providers.')}
  <section class="kpi-grid">${kpi('Tier 1 suppliers','5','Paymob, CIB, AWS, Jumio, Twilio','info','#2f6fed')}${kpi('Current assessments','4 of 5','Target is 100% annually','warn','#d58a00')}${kpi('Open supplier actions','3','2 tied to assurance evidence','warn','#d58a00')}${kpi('Critical supplier issues','0','No unresolved critical issues','good','#16845b')}</section>
  <section class="section-stack" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Supplier assurance register</h2><p class="panel-subtitle">Tier 1 third parties with security, privacy, and continuity dependencies.</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? '+ Add assessment' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>Supplier</th><th>Service</th><th>Risk tier</th><th>Data / dependency</th><th>Assurance</th><th>Next review</th><th>Status</th></tr></thead><tbody>
  <tr><td><strong>Paymob</strong></td><td>Payment gateway</td><td>${status('Tier 1','bad')}</td><td>Payment transaction processing; card data handled externally</td><td>AOC, contract, incident SLA</td><td>12 Jul 2026</td><td>${status('Review due','warn')}</td></tr>
  <tr><td><strong>CIB</strong></td><td>Acquiring bank</td><td>${status('Tier 1','bad')}</td><td>Transaction authorization and settlement</td><td>Contractual assurance</td><td>12 Jul 2026</td><td>${status('Review due','warn')}</td></tr>
  <tr><td><strong>AWS</strong></td><td>Cloud infrastructure</td><td>${status('Tier 1','bad')}</td><td>Hosting payment and wallet workloads</td><td>ISO / SOC reports</td><td>20 Aug 2026</td><td>${status('Current','good')}</td></tr>
  <tr><td><strong>Jumio</strong></td><td>KYC / identity verification</td><td>${status('Tier 1','bad')}</td><td>Customer identity data</td><td>DPA, security assessment</td><td>04 Aug 2026</td><td>${status('Current','good')}</td></tr>
  <tr><td><strong>Twilio</strong></td><td>OTP and messaging</td><td>${status('Tier 1','bad')}</td><td>Authentication messages / metadata</td><td>DPA, assurance evidence</td><td>28 Jun 2026</td><td>${status('Expired','bad')}</td></tr>
  </tbody></table></div></article>
  <section class="two-col"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Required supplier controls</h2><p class="panel-subtitle">Minimum controls for critical vendors</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>Security due diligence</b><span>Risk assessment before onboarding and at least annually for Tier 1 suppliers.</span></div></li><li class="list-item"><i class="dot" style="--dot:#16845b"></i><div><b>Contractual security clauses</b><span>Confidentiality, access controls, incident notification, audit rights, and subcontractor restrictions.</span></div></li><li class="list-item"><i class="dot" style="--dot:#8265dc"></i><div><b>Privacy controls</b><span>Data Processing Agreements and documented data-transfer obligations where PII is processed.</span></div></li><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>Continuity commitments</b><span>Service level agreement, recovery expectations, and customer-impact escalation paths.</span></div></li></ul></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Supplier risk indicators</h2><p class="panel-subtitle">Current monitoring</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Current assurance artifacts</span>${progress(80,'#d58a00')}<span class="metric-val">80%</span></div><div class="metric-row"><span class="metric-name">Contracts with incident SLA</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div><div class="metric-row"><span class="metric-name">Current DPAs where required</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div><div class="metric-row"><span class="metric-name">Business continuity evidence</span>${progress(60,'#d58a00')}<span class="metric-val">60%</span></div></div></article></section></section>`;
}

function renderSecurity() {
  const edit = canEdit('security');
  return `${pageHead('Security Operations', 'Security monitoring, incident activity, detection effectiveness, vulnerability posture, and operational control health.')}
  <section class="kpi-grid">${kpi('Open security incidents','3','None currently critical','warn','#d58a00')}${kpi('High-severity MTTD','24 min','Target ≤ 30 minutes','good','#16845b')}${kpi('Critical vulnerabilities','2','Both have active remediation','bad','#c53b3b')}${kpi('Security log review','94%','6 days complete of last 7','warn','#d58a00')}</section>
  <section class="dashboard-grid"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Security-event queue</h2><p class="panel-subtitle">Representative events from SIEM and monitoring use cases</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? 'Create incident' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>Time</th><th>Event</th><th>Source</th><th>Severity</th><th>Assigned</th><th>Status</th></tr></thead><tbody>
  <tr><td>10:12</td><td><strong>Repeated failed privileged login attempts</strong></td><td>Jump Server</td><td>${status('High','bad')}</td><td>SOC L2</td><td>${status('Investigating','warn')}</td></tr>
  <tr><td>09:34</td><td><strong>Unusual API request volume from a customer account</strong></td><td>Payment API</td><td>${status('Medium','warn')}</td><td>Fraud Ops</td><td>${status('Contained','info')}</td></tr>
  <tr><td>08:48</td><td><strong>Certificate expiry in 21 days</strong></td><td>TLS management</td><td>${status('Medium','warn')}</td><td>Cloud Security</td><td>${status('Assigned','info')}</td></tr>
  <tr><td>07:10</td><td><strong>Critical patch deployed to payment API host</strong></td><td>Patch Management</td><td>${status('Low','good')}</td><td>IT Operations</td><td>${status('Closed','good')}</td></tr>
  </tbody></table></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Control health</h2><p class="panel-subtitle">Security operations indicators</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">SIEM log-source coverage</span>${progress(98,'#16845b')}<span class="metric-val">98%</span></div><div class="metric-row"><span class="metric-name">Endpoint protection coverage</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div><div class="metric-row"><span class="metric-name">Vulnerability remediation within SLA</span>${progress(96,'#2f6fed')}<span class="metric-val">96%</span></div><div class="metric-row"><span class="metric-name">Privileged MFA coverage</span>${progress(96,'#d58a00')}<span class="metric-val">96%</span></div><div class="metric-row"><span class="metric-name">Daily log review completion</span>${progress(94,'#d58a00')}<span class="metric-val">94%</span></div></div></article></section>
  <section class="two-col" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Vulnerability summary</h2><p class="panel-subtitle">Payment-related and supporting systems</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#c53b3b"></i><div><b>2 Critical vulnerabilities</b><span>Payment API host and supporting library. Owner: IT Operations. SLA deadline: 03 Jul.</span></div></li><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>7 High vulnerabilities</b><span>5 patched; 2 under change approval. No evidence of active exploitation.</span></div></li><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>19 Medium vulnerabilities</b><span>Tracked through standard monthly patch cycle.</span></div></li></ul></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Incident-response readiness</h2><p class="panel-subtitle">Operational capability</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Playbooks reviewed</span>${progress(100,'#16845b')}<span class="metric-val">8/8</span></div><div class="metric-row"><span class="metric-name">Quarterly tabletop exercises</span>${progress(75,'#d58a00')}<span class="metric-val">3/4</span></div><div class="metric-row"><span class="metric-name">Post-incident reviews completed</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div></div></article></section>`;
}

function renderPrivacy() {
  const edit = canEdit('privacy');
  return `${pageHead('Privacy & PDPL', 'Manage personal-data protection obligations, processing activities, DSARs, DPIAs, privacy incidents, and supplier privacy controls.')}
  <section class="kpi-grid">${kpi('DSARs within deadline','100%','Current statutory compliance','good','#16845b')}${kpi('Active DPIAs','3','All high-risk processing covered','info','#2f6fed')}${kpi('Privacy incidents','0','No open incidents','good','#16845b')}${kpi('Processing activities','14','Register reviewed quarterly','info','#2f6fed')}</section>
  <section class="dashboard-grid"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Privacy compliance register</h2><p class="panel-subtitle">Key PDPL programme activities</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? '+ Add record' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>Record</th><th>Owner</th><th>Review frequency</th><th>Last review</th><th>Status</th><th></th></tr></thead><tbody>
  <tr><td><strong>Record of Processing Activities (ROPA)</strong></td><td>DPO</td><td>Quarterly</td><td>21 Jun 2026</td><td>${status('Current','good')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
  <tr><td><strong>Mobile-app identity-verification DPIA</strong></td><td>DPO / Product</td><td>Annual / change-driven</td><td>18 Jun 2026</td><td>${status('Current','good')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
  <tr><td><strong>Fraud-monitoring DPIA</strong></td><td>DPO / Fraud</td><td>Annual / change-driven</td><td>02 May 2026</td><td>${status('Review due','warn')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
  <tr><td><strong>Supplier privacy / DPA register</strong></td><td>DPO / Vendor Risk</td><td>Annual</td><td>20 Jun 2026</td><td>${status('Current','good')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
  <tr><td><strong>Data-subject request register</strong></td><td>DPO</td><td>Ongoing</td><td>27 Jun 2026</td><td>${status('Current','good')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>
  </tbody></table></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Privacy control health</h2><p class="panel-subtitle">Programme metrics</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Processing activity coverage</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div><div class="metric-row"><span class="metric-name">DPIAs reviewed on schedule</span>${progress(86,'#d58a00')}<span class="metric-val">86%</span></div><div class="metric-row"><span class="metric-name">Supplier DPAs in place</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div><div class="metric-row"><span class="metric-name">Privacy training completion</span>${progress(91,'#d58a00')}<span class="metric-val">91%</span></div></div></article></section>
  <article class="panel" style="margin-top:15px"><div class="panel-head"><div><h2 class="panel-title">Privacy-by-design checkpoints</h2><p class="panel-subtitle">Required before launch or material processing change</p></div></div><div class="panel-body"><div class="objective-grid"><div class="objective-card"><b>Purpose & legal basis</b><span>Document intended processing, data categories, and lawful basis before collection.</span><div class="objective-data"><span>Owner</span><strong>Product / DPO</strong></div></div><div class="objective-card"><b>Data minimization</b><span>Collect only personal data needed for wallet, payments, fraud prevention, or regulatory obligations.</span><div class="objective-data"><span>Owner</span><strong>Product / Engineering</strong></div></div><div class="objective-card"><b>Security controls</b><span>Apply access control, encryption, logging, and supplier security clauses for new processing.</span><div class="objective-data"><span>Owner</span><strong>CISO / DPO</strong></div></div><div class="objective-card"><b>DPIA trigger assessment</b><span>Evaluate high-risk processing, profiling, biometrics, and third-party transfers before release.</span><div class="objective-data"><span>Owner</span><strong>DPO</strong></div></div></div></div></article>`;
}

function renderPolicies() {
  const edit = canEdit('policies');
  const docs = [
    ['Information Security Policy','ISMS-POL-001','CISO','Annual','05 Jul 2026','In approval','warn'],
    ['Access Control Policy','ISMS-POL-004','CISO / IAM','Annual','20 Jun 2026','Current','good'],
    ['Secure SDLC Standard','ISMS-STD-008','CTO / DevSecOps','Annual','18 Jul 2026','Draft','warn'],
    ['Vendor Risk Management Policy','ISMS-POL-009','CRO / CCO','Annual','22 Jun 2026','Current','good'],
    ['Incident Response Plan','ISMS-PLN-003','CISO / SOC','Annual','15 Jun 2026','Current','good'],
    ['Privacy & Data Protection Policy','PRIV-POL-001','DPO / CCO','Annual','10 Jul 2026','In review','info'],
    ['Business Continuity Plan','BCM-PLN-001','COO','Annual','03 Aug 2026','Review due','warn']
  ];
  return `${pageHead('Policies & Procedures', 'Policy lifecycle management, approvals, review dates, ownership, and links to related controls.')}
  <section class="kpi-grid">${kpi('Controlled documents','31','Policies, standards, procedures, plans','info','#2f6fed')}${kpi('Current documents','25','81% currently approved','good','#16845b')}${kpi('In review / approval','4','Require owner follow-up','warn','#d58a00')}${kpi('Overdue reviews','2','Escalate to CISO / CCO','bad','#c53b3b')}</section>
  <article class="panel" style="margin-top:15px"><div class="panel-head"><div><h2 class="panel-title">Policy and procedure register</h2><p class="panel-subtitle">Key governance documentation supporting ISMS, PCI DSS, PDPL, and operational resilience.</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? '+ Create document' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>Document</th><th>ID</th><th>Owner</th><th>Frequency</th><th>Next review</th><th>Status</th><th></th></tr></thead><tbody>${docs.map(d=>`<tr><td><strong>${d[0]}</strong></td><td>${d[1]}</td><td>${d[2]}</td><td>${d[3]}</td><td>${d[4]}</td><td>${status(d[5],d[6])}</td><td><button class="action-btn" ${edit?'':'disabled'}>Open</button></td></tr>`).join('')}</tbody></table></div></article>
  <section class="two-col" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Document lifecycle</h2><p class="panel-subtitle">Controlled-document stages</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Approved and current</span>${progress(81,'#16845b')}<span class="metric-val">25</span></div><div class="metric-row"><span class="metric-name">Draft / in review</span>${progress(13,'#2f6fed')}<span class="metric-val">4</span></div><div class="metric-row"><span class="metric-name">Overdue review</span>${progress(6,'#c53b3b')}<span class="metric-val">2</span></div></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Policy acknowledgements</h2><p class="panel-subtitle">Employee acknowledgement coverage</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Information Security Policy</span>${progress(98,'#16845b')}<span class="metric-val">98%</span></div><div class="metric-row"><span class="metric-name">Acceptable Use Policy</span>${progress(96,'#16845b')}<span class="metric-val">96%</span></div><div class="metric-row"><span class="metric-name">Data Protection Policy</span>${progress(91,'#d58a00')}<span class="metric-val">91%</span></div><div class="metric-row"><span class="metric-name">Secure Development Standard</span>${progress(73,'#d58a00')}<span class="metric-val">73%</span></div></div></article></section>`;
}

function renderUsers() {
  const edit = canEdit('users');
  const entries = Object.entries(USERS).slice(0,10).map(([email,u],i)=>[u.name,email,u.role, i===2?'MFA required':'MFA enrolled', i===5?'Review due':'Current']);
  return `${pageHead('User & Role Management', 'Administer user accounts, approved role assignments, access reviews, and privileged access governance.')}
  <div class="notice"><strong>Demo safeguard:</strong> this prototype visually demonstrates RBAC. A production implementation must validate session tokens and enforce permissions on the server and API—not only in the browser.</div>
  <section class="kpi-grid" style="margin-top:15px">${kpi('Active users','186','9 added this month','info','#2f6fed')}${kpi('Privileged users','18','Quarterly review due 20 Jul','warn','#d58a00')}${kpi('MFA enrolled','96%','3 users pending enrolment','warn','#d58a00')}${kpi('Role changes this month','7','All approval evidence present','good','#16845b')}</section>
  <article class="panel" style="margin-top:15px"><div class="panel-head"><div><h2 class="panel-title">User access register</h2><p class="panel-subtitle">Role assignment reflects approved HR and access-request records.</p></div><button class="action-btn" ${edit?'':'disabled'}>${edit ? '+ Create user' : 'View-only role'}</button></div><div class="table-wrap"><table><thead><tr><th>User</th><th>Email</th><th>Role</th><th>Authentication</th><th>Access review</th><th></th></tr></thead><tbody>${entries.map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]==='MFA required'?status(r[3],'bad'):status(r[3],'good')}</td><td>${r[4]==='Review due'?status(r[4],'warn'):status(r[4],'good')}</td><td><button class="action-btn" ${edit?'':'disabled'}>Manage</button></td></tr>`).join('')}</tbody></table></div></article>
  <section class="two-col" style="margin-top:15px"><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Segregation of duties</h2><p class="panel-subtitle">Key RBAC restrictions</p></div></div><div class="panel-body"><ul class="list"><li class="list-item"><i class="dot" style="--dot:#c53b3b"></i><div><b>Internal Auditor</b><span>May view evidence and findings but cannot alter operational control evidence, risk ratings, or remediation status.</span></div></li><li class="list-item"><i class="dot" style="--dot:#f6a14d"></i><div><b>Risk owner</b><span>Can update treatment plans but cannot approve their own risk acceptance.</span></div></li><li class="list-item"><i class="dot" style="--dot:#2f6fed"></i><div><b>System Administrator</b><span>Can administer accounts, but cannot approve access requests or compliance evidence.</span></div></li><li class="list-item"><i class="dot" style="--dot:#16845b"></i><div><b>Asset Owner</b><span>Can maintain assigned assets but cannot independently change PCI scope classification.</span></div></li></ul></div></article><article class="panel"><div class="panel-head"><div><h2 class="panel-title">Privileged access review</h2><p class="panel-subtitle">Current approval health</p></div></div><div class="panel-body"><div class="metric-row"><span class="metric-name">Privileged accounts with MFA</span>${progress(96,'#d58a00')}<span class="metric-val">96%</span></div><div class="metric-row"><span class="metric-name">Accounts reviewed this quarter</span>${progress(83,'#d58a00')}<span class="metric-val">15/18</span></div><div class="metric-row"><span class="metric-name">Break-glass accounts tested</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div><div class="metric-row"><span class="metric-name">Role-change audit records</span>${progress(100,'#16845b')}<span class="metric-val">100%</span></div></div></article></section>`;
}

function renderDenied(module) {
  const page = document.getElementById('pageContent');
  page.innerHTML = `<div class="access-denied"><div><div class="denied-icon">🔒</div><h2>Access restricted</h2><p>Your role, <strong>${esc(state.user.role)}</strong>, is not authorized to access ${esc(moduleLabel(module))}. Request access through the approved MoneyTap access-management process.</p></div></div>`;
}

function attachPageHandlers() {
  document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => {
    const target = button.dataset.go;
    if (canAccess(target)) navigate(target); else alert(`Your ${state.user.shortRole} role does not have access to ${moduleLabel(target)}.`);
  }));
  document.querySelectorAll('.action-btn:not([disabled])').forEach(btn => btn.addEventListener('click', () => {
    if (btn.textContent.trim() !== 'Open' && btn.textContent.trim() !== 'Details' && btn.textContent.trim() !== 'Evidence' && btn.textContent.trim() !== 'Manage') {
      alert('Prototype action: this control would open a secure form or workflow in the production implementation.');
    }
  }));
}

function exportView() {
  const payload = {
    portal: 'MoneyTap GRC Portal',
    module: moduleLabel(state.module),
    generatedAt: new Date().toISOString(),
    loggedInRole: state.user.role,
    note: 'Demo export. Production implementation should export only data authorized for the requesting role.'
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `MoneyTap-${state.module}-dashboard-export.json`; a.click();
  URL.revokeObjectURL(url);
}

renderLogin();
