document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('sidebar-container');
  if (!container) return;

  const path = window.location.pathname;
  const root = window.ROOT_PATH || '';

  // Helpers to determine active pages/paths in deep directory structures
  const isHome = path.endsWith('/index.html') && !path.includes('/apps/') || path.endsWith('/') && !path.includes('/apps/');
  const isCrmOverview = path.includes('/apps/crm/index.html') || path.endsWith('/apps/crm/');
  const isLeadsLa = path.includes('/leads/lead-assignment.html');
  const isLeadsFax = path.includes('/leads/fax-triggers.html');
  const isContactsSp = path.includes('/contacts/student-portal-sync.html');
  const isInvoicesSp = path.includes('/invoices/invoice-sync.html');
  const isComingSoon = path.includes('coming_soon.html');
  const appParam = getQueryParam('app');
  const isChatrace = path.includes('/apps/chatrace/');
  const isTataTele = path.includes('/apps/tata-tele/');
  const isSopsReferral = path.includes('/apps/sops/referral-program.html');
  const isSopsWalkin = path.includes('/apps/sops/walk-in-sheet.html');
  const isSopsDaily = isComingSoon && appParam === 'SOPs';
  const isSops = isSopsReferral || isSopsWalkin || isSopsDaily;
  const isAdmissions = isComingSoon && appParam === 'Admissions';
  const isPlacements = isComingSoon && appParam === 'Placements';
  const isBooks = isComingSoon && appParam === 'Zoho Books';
  const isMail = isComingSoon && appParam === 'Zoho Mail';

  const svgHome = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`;
  const svgLeads = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`;
  const svgContacts = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`;
  const svgInvoices = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z"></path><path d="M16 8H8"></path><path d="M16 12H8"></path><path d="M13 16H8"></path></svg>`;
  const svgVoice = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`;
  const svgChatrace = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`;
  const svgAdmissions = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`;
  const svgPlacements = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`;
  const svgSops = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>`;
  const svgBooks = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`;
  const svgMail = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-icon-svg"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;
  const svgOverview = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-subicon-svg"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="9" x2="15" y2="9"></line><line x1="9" y1="13" x2="15" y2="13"></line><line x1="9" y1="17" x2="11" y2="17"></line></svg>`;
  const svgZap = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-subicon-svg"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;
  const svgKey = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-subicon-svg"><circle cx="7.5" cy="15.5" r="5.5"></circle><path d="m21 2-9.6 9.6"></path><path d="m15.5 7.5 3 3"></path><path d="m14 8.6 2 2"></path></svg>`;
  const svgGear = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-subicon-svg"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`;
  const svgPlug = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="sb-subicon-svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`;

  // Injects sidebar HTML
  container.className = 'sidebar';
  container.innerHTML = `
    <div class="sb-top">
      <div class="sb-logo">
        <img src="${root}Logo%20Transparent.png" alt="Codegnan"/>
        <span class="sb-logo-sub">Sales Knowledge Base</span>
      </div>
      <div class="sb-version">v1.0  ·  Internal Knowledge Base</div>
    </div>

    <div class="sb-search">
      <div class="sb-search-wrapper">
        <span class="sb-search-icon">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </span>
        <input type="text" placeholder="Search docs…" oninput="filterNav(this.value)"/>
        <kbd class="sb-search-kbd">/</kbd>
      </div>
    </div>

    <div class="sb-nav" id="sbnav">
      <div class="nav-group">
        <div class="nav-group-label">Navigation</div>
        <a href="${root}index.html" class="nav-link ${isHome ? 'active' : ''}">
          ${svgHome}Knowledge Base Home
        </a>
      </div>

      <!-- ── ZOHO CRM ── -->
      <div class="app-group ${(isCrmOverview || isLeadsLa || isLeadsFax || isContactsSp || isInvoicesSp) ? 'open' : ''}" id="ag-crm">
        <div class="app-header" onclick="toggleApp('ag-crm')">
          <div class="app-icon-wrapper">
            <img src="${root}assets/logos/zoho-crm.svg" style="width:14px;height:14px;object-fit:contain;" alt="CRM"/>
          </div>
          <span class="app-name">Zoho CRM</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children">
          
          <!-- Leads module -->
          <div class="mod-group ${(isLeadsLa || isLeadsFax) ? 'open' : ''}" id="mg-leads">
            <div class="mod-hdr ${(isLeadsLa || isLeadsFax) ? 'active' : ''}" onclick="toggleMod('mg-leads')">
              <span class="sb-mod-label">${svgLeads}Leads</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}apps/crm/modules/leads/lead-assignment.html" class="wf-item ${isLeadsLa ? 'active' : ''}">
                Lead Assignment
              </a>
              
              ${isLeadsLa ? `
              <div class="wf-sub-nav" id="sub-crm-leads-la" style="display: block;">
                <button class="wf-sub-item active" onclick="scrollToSec('overview')">${svgOverview}Overview</button>
                <button class="wf-sub-item" onclick="scrollToSec('conditions')">${svgZap}Conditions (8)</button>
                <button class="wf-sub-item" onclick="scrollToSec('webhooks')">
                  <span class="nav-badge nb-post" style="font-size: 8px; padding: 1px 4px; margin-right: 4px; line-height: 1;">POST</span> /api/chatrace/users
                </button>
              </div>
              ` : ''}

              <!-- Fax Triggers link -->
              <a href="${root}apps/crm/modules/leads/fax-triggers.html" class="wf-item ${isLeadsFax ? 'active' : ''}">
                Fax Field Triggers
              </a>
              
              ${isLeadsFax ? `
              <div class="wf-sub-nav" id="sub-crm-leads-fax" style="display: block;">
                <button class="wf-sub-item active" onclick="scrollToSec('fax-overview')">${svgOverview}Overview</button>
                <button class="wf-sub-item" onclick="scrollToSec('fax-values')">${svgKey}Value Mappings</button>
                <button class="wf-sub-item" onclick="scrollToSec('fax-workflows')">${svgGear}Actions &amp; Workflows</button>
              </div>
              ` : ''}
            </div>
          </div>

          <!-- Converted Leads module -->
          <div class="mod-group ${isContactsSp ? 'open' : ''}" id="mg-contacts">
            <div class="mod-hdr ${isContactsSp ? 'active' : ''}" onclick="toggleMod('mg-contacts')">
              <span class="sb-mod-label">${svgContacts}Converted Leads</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}apps/crm/modules/contacts/student-portal-sync.html" class="wf-item ${isContactsSp ? 'active' : ''}">
                Student Portal Sync
              </a>
              
              ${isContactsSp ? `
              <div class="wf-sub-nav" id="sub-crm-contacts-sp" style="display: block;">
                <button class="wf-sub-item active" onclick="scrollToSec('sp-overview')">${svgOverview}Overview</button>
                <button class="wf-sub-item" onclick="scrollToSec('sp-webhooks-list')">${svgPlug}Webhooks (5)</button>
              </div>
              ` : ''}
            </div>
          </div>

          <!-- Invoices module -->
          <div class="mod-group ${isInvoicesSp ? 'open' : ''}" id="mg-invoices">
            <div class="mod-hdr ${isInvoicesSp ? 'active' : ''}" onclick="toggleMod('mg-invoices')">
              <span class="sb-mod-label">${svgInvoices}Invoices</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}apps/crm/modules/invoices/invoice-sync.html" class="wf-item ${isInvoicesSp ? 'active' : ''}">
                Invoice Sync
              </a>
              
              ${isInvoicesSp ? `
              <div class="wf-sub-nav" id="sub-crm-invoices-sp" style="display: block;">
                <button class="wf-sub-item active" onclick="scrollToSec('inv-overview')">${svgOverview}Overview</button>
                <button class="wf-sub-item" onclick="scrollToSec('inv-webhooks-list')">${svgPlug}Webhooks (1)</button>
              </div>
              ` : ''}
            </div>
          </div>

        </div>
      </div>

      <!-- ── ZOHO BOOKS ── -->
      <div class="app-group ${isBooks ? 'open' : ''}" id="ag-zoho-books">
        <div class="app-header" onclick="toggleApp('ag-zoho-books')">
          <div class="app-icon-wrapper">
            <img src="${root}assets/logos/zoho-books.svg" style="width:14px;height:14px;object-fit:contain;" alt="Zoho Books"/>
          </div>
          <span class="app-name">Zoho Books</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children">
          <div class="mod-group ${isBooks ? 'open' : ''}" id="mg-books-finance">
            <div class="mod-hdr ${isBooks ? 'active' : ''}" onclick="toggleMod('mg-books-finance')">
              <span class="sb-mod-label">${svgBooks}Finance</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}coming_soon.html?app=Zoho%20Books&module=Finance&workflow=Invoicing%20&%20Expenses" class="wf-item ${isBooks ? 'active' : ''}">Invoicing & Expenses</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── ZOHO MAIL ── -->
      <div class="app-group ${isMail ? 'open' : ''}" id="ag-zoho-mail">
        <div class="app-header" onclick="toggleApp('ag-zoho-mail')">
          <div class="app-icon-wrapper">
            <img src="${root}assets/logos/zoho-mail.svg" style="width:14px;height:14px;object-fit:contain;" alt="Zoho Mail"/>
          </div>
          <span class="app-name">Zoho Mail</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children">
          <div class="mod-group ${isMail ? 'open' : ''}" id="mg-mail-comms">
            <div class="mod-hdr ${isMail ? 'active' : ''}" onclick="toggleMod('mg-mail-comms')">
              <span class="sb-mod-label">${svgMail}Communications</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}coming_soon.html?app=Zoho%20Mail&module=Communications&workflow=Unified%20Mail%20Flow" class="wf-item ${isMail ? 'active' : ''}">Unified Mail Flow</a>
            </div>
          </div>
        </div>
      </div>
<!-- ── CHATRACE ── -->
      <div class="app-group ${isChatrace ? 'open' : ''}" id="ag-chatrace">
        <div class="app-header" onclick="toggleApp('ag-chatrace')">
          <div class="app-icon-wrapper">
            <img src="${root}apps/chatrace/whatsapp-icon-logo-svgrepo-com.svg" style="width:14px;height:14px;object-fit:contain;" alt="Chatrace"/>
          </div>
          <span class="app-name">Chatrace</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children" style="margin-left: 36px; padding-left: 12px; border-left: 1px solid rgba(255, 255, 255, 0.1);">
          <a href="${root}apps/chatrace/index.html" class="wf-item ${isChatrace ? 'active' : ''}">How to Login</a>
        </div>
      </div>

      <!-- ── TATA TELE ── -->
      <div class="app-group ${isTataTele ? 'open' : ''}" id="ag-tata-tele">
        <div class="app-header" onclick="toggleApp('ag-tata-tele')">
          <div class="app-icon-wrapper">
            <img src="${root}apps/tata-tele/650X650Smartflowp.png" style="width:14px;height:14px;object-fit:contain;" alt="Tata Tele"/>
          </div>
          <span class="app-name">Tata Tele</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children">
          <div class="mod-group ${isTataTele ? 'open' : ''}" id="mg-tata-tele-ops">
            <div class="mod-hdr ${isTataTele ? 'active' : ''}" onclick="toggleMod('mg-tata-tele-ops')">
              <span class="sb-mod-label">${svgVoice}Operations</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}apps/tata-tele/index.html" class="wf-item ${isTataTele ? 'active' : ''}">Calling Flows</a>
            </div>
          </div>
        </div>
      </div>


      <!-- ── ADMISSIONS ── -->
      <div class="app-group ${isAdmissions ? 'open' : ''}" id="ag-admissions">
        <div class="app-header" onclick="toggleApp('ag-admissions')">
          <div class="app-icon-wrapper">
            <img src="${root}assets/logos/codegnan-square.png" style="width:16px;height:16px;object-fit:contain;" alt="Admissions"/>
          </div>
          <span class="app-name">Admissions</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children">
          <div class="mod-group ${isAdmissions ? 'open' : ''}" id="mg-admissions-ops">
            <div class="mod-hdr ${isAdmissions ? 'active' : ''}" onclick="toggleMod('mg-admissions-ops')">
              <span class="sb-mod-label">${svgAdmissions}Operations</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}coming_soon.html?app=Admissions&module=Operations&workflow=Student%20Admissions%20Flow" class="wf-item ${isAdmissions ? 'active' : ''}">Admissions Flow</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── PLACEMENTS ── -->
      <div class="app-group ${isPlacements ? 'open' : ''}" id="ag-placements">
        <div class="app-header" onclick="toggleApp('ag-placements')">
          <div class="app-icon-wrapper">
            <img src="${root}assets/logos/codegnan-square.png" style="width:16px;height:16px;object-fit:contain;" alt="Placements"/>
          </div>
          <span class="app-name">Placements</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children">
          <div class="mod-group ${isPlacements ? 'open' : ''}" id="mg-placements-tracker">
            <div class="mod-hdr ${isPlacements ? 'active' : ''}" onclick="toggleMod('mg-placements-tracker')">
              <span class="sb-mod-label">${svgPlacements}Placements</span>
              <span class="mod-arrow">
                <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </span>
            </div>
            <div class="mod-children">
              <a href="${root}coming_soon.html?app=Placements&module=Placements&workflow=Placement%20Tracking%20Flow" class="wf-item ${isPlacements ? 'active' : ''}">Placement Tracker</a>
            </div>
          </div>
        </div>
      </div>

      <!-- ── SOPS ── -->
      <div class="app-group ${isSops ? 'open' : ''}" id="ag-sops">
        <div class="app-header" onclick="toggleApp('ag-sops')">
          <div class="app-icon-wrapper">
            <img src="${root}assets/logos/codegnan-square.png" style="width:16px;height:16px;object-fit:contain;" alt="SOPs"/>
          </div>
          <span class="app-name">SOPs</span>
          <span class="app-arrow">
            <svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </div>
        <div class="app-children" style="margin-left: 36px; padding-left: 12px; border-left: 1px solid rgba(255, 255, 255, 0.1);">
          <a href="${root}apps/sops/referral-program.html" class="wf-item ${isSopsReferral ? 'active' : ''}">Referral Program SOP</a>
          <a href="${root}apps/sops/walk-in-sheet.html" class="wf-item ${isSopsWalkin ? 'active' : ''}">Walk-in Sheet SOP</a>
          <a href="${root}coming_soon.html?app=SOPs&module=SOPs&workflow=Daily%20Operations%20SOP" class="wf-item ${isSopsDaily ? 'active' : ''}">Daily Operations SOP</a>
        </div>
      </div>

      
    </div>
  `;

  // Create or configure the fixed topbar
  let pgHdr = document.querySelector('.pg-hdr');
  if (!pgHdr) {
    pgHdr = document.createElement('div');
    pgHdr.className = 'pg-hdr';
    
    if (isChatrace) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <span>Chatrace</span>
          <span class="pg-sep">/</span>
          <span>How to Login</span>
        </div>
        <div class="pg-badge nav-badge nb-post" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}apps/chatrace/whatsapp-icon-logo-svgrepo-com.svg" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>Chatrace &nbsp;·&nbsp; How to Login
        </div>
      `;
    } else if (isTataTele) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <span>Tata Tele</span>
          <span class="pg-sep">/</span>
          <span>Operations</span>
          <span class="pg-sep">/</span>
          <span>Calling Flows</span>
        </div>
        <div class="pg-badge nav-badge nb-done" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}apps/tata-tele/650X650Smartflowp.png" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>Tata Tele &nbsp;·&nbsp; Operations
        </div>
      `;
    } else if (isSopsReferral) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <span>SOPs</span>
          <span class="pg-sep">/</span>
          <span>Referral Program</span>
        </div>
        <div class="pg-badge nav-badge nb-done" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}assets/logos/codegnan-square.png" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>SOPs &nbsp;·&nbsp; Referral Program
        </div>
      `;
    } else if (isSopsWalkin) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <span>SOPs</span>
          <span class="pg-sep">/</span>
          <span>Walk-in Sheet</span>
        </div>
        <div class="pg-badge nav-badge nb-done" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}assets/logos/codegnan-square.png" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>SOPs &nbsp;·&nbsp; Walk-in Sheet
        </div>
      `;
    } else if (isLeadsLa) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <a class="bc-link" href="${root}apps/crm/index.html">Zoho CRM</a>
          <span class="pg-sep">/</span>
          <span>Leads</span>
          <span class="pg-sep">/</span>
          <span>Lead Assignment</span>
        </div>
        <div class="pg-badge nav-badge nb-done" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}Zoho%20Branding%20Kit/Product%20Icons%20-%20SVG/crm.svg" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>Zoho CRM &nbsp;·&nbsp; Leads Module
        </div>
      `;
    } else if (isLeadsFax) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <a class="bc-link" href="${root}apps/crm/index.html">Zoho CRM</a>
          <span class="pg-sep">/</span>
          <span>Leads</span>
          <span class="pg-sep">/</span>
          <span>Fax Triggers</span>
        </div>
        <div class="pg-badge nav-badge nb-done" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}Zoho%20Branding%20Kit/Product%20Icons%20-%20SVG/crm.svg" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>Zoho CRM &nbsp;·&nbsp; Leads Module
        </div>
      `;
    } else if (isContactsSp) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <a class="bc-link" href="${root}apps/crm/index.html">Zoho CRM</a>
          <span class="pg-sep">/</span>
          <span>Contacts</span>
          <span class="pg-sep">/</span>
          <span>Student Portal Sync</span>
        </div>
        <div class="pg-badge nav-badge nb-done" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}Zoho%20Branding%20Kit/Product%20Icons%20-%20SVG/crm.svg" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>Zoho CRM &nbsp;·&nbsp; Contacts Module
        </div>
      `;
    } else if (isInvoicesSp) {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <a class="bc-link" href="${root}index.html">Home</a>
          <span class="pg-sep">/</span>
          <a class="bc-link" href="${root}apps/crm/index.html">Zoho CRM</a>
          <span class="pg-sep">/</span>
          <span>Invoices</span>
          <span class="pg-sep">/</span>
          <span>Invoice Sync</span>
        </div>
        <div class="pg-badge nav-badge nb-done" style="font-size:11px;padding:4px 12px;border-radius:99px">
          <img src="${root}Zoho%20Branding%20Kit/Product%20Icons%20-%20SVG/crm.svg" style="width:12px;height:12px;object-fit:contain;margin-right:6px;vertical-align:middle;" alt=""/>Zoho CRM &nbsp;·&nbsp; Invoices Module
        </div>
      `;
    } else {
      pgHdr.innerHTML = `
        <div class="pg-bc">
          <span style="font-weight: 700; color: var(--navy); font-size: 13px;">Codegnan Sales Knowledge Base</span>
        </div>
      `;
    }
    const mainEl = document.querySelector('.main');
    if (mainEl) {
      mainEl.insertBefore(pgHdr, mainEl.firstChild);
    }
  }

  // Prepend the mobile toggle button inside the topbar
  if (!pgHdr.querySelector('.mobile-toggle-btn')) {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'mobile-toggle-btn';
    toggleBtn.setAttribute('aria-label', 'Toggle Sidebar');
    toggleBtn.setAttribute('onclick', 'window.toggleMobileSidebar()');
    toggleBtn.innerHTML = '☰';
    pgHdr.insertBefore(toggleBtn, pgHdr.firstChild);
  }

  // Create Overlay dynamically
  if (!document.querySelector('.sidebar-overlay')) {
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.onclick = window.toggleMobileSidebar;
    document.body.appendChild(overlay);
  }

  // Classify endpoint cards by HTTP method for color coding
  document.querySelectorAll('.endpoint-card').forEach(card => {
    const pill = card.querySelector('.method-pill');
    if (pill) {
      const text = pill.textContent.trim().toUpperCase();
      if (text === 'POST') {
        card.classList.add('post-method');
      } else if (text === 'PUT') {
        card.classList.add('put-method');
      } else if (text === 'GET') {
        card.classList.add('get-method');
      } else if (text === 'DELETE') {
        card.classList.add('delete-method');
      }
    }
  });

  // Classify overview cards by HTTP method for color coding
  document.querySelectorAll('.overview-card').forEach(card => {
    if (path.includes('lead-assignment.html')) {
      card.classList.add('post-method');
    } else if (path.includes('student-portal-sync.html')) {
      card.classList.add('post-method');
    } else if (path.includes('invoice-sync.html')) {
      card.classList.add('put-method');
    }
  });

  // Set active scroll spy highlighting
  initScrollSpy(isLeadsLa, isContactsSp, isInvoicesSp, isLeadsFax);

  // Focus search input when pressing "/" key
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== document.querySelector('.sb-search input')) {
      e.preventDefault();
      document.querySelector('.sb-search input')?.focus();
    }
  });
});

// Helper functions for sidebar
window.toggleMobileSidebar = function() {
  document.body.classList.toggle('sb-mobile-open');
};

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name) || '';
}

function toggleApp(id) {
  const g = document.getElementById(id);
  if (g) g.classList.toggle('open');
}

function toggleMod(id) {
  const g = document.getElementById(id);
  if (g) g.classList.toggle('open');
}

function filterNav(query) {
  query = query.toLowerCase().trim();
  if (!query) {
    document.querySelectorAll('.app-group, .mod-group').forEach(el => {
      el.style.display = '';
      el.classList.remove('open');
    });
    // Restore default open states based on active page
    const path = window.location.pathname;
    if (path.includes('/apps/crm/')) {
      document.getElementById('ag-crm')?.classList.add('open');
    }
    if (path.includes('/apps/chatrace/')) {
      document.getElementById('ag-chatrace')?.classList.add('open');
    }
    if (path.includes('/apps/tata-tele/')) {
      document.getElementById('ag-tata-tele')?.classList.add('open');
    }
    if (path.includes('/apps/sops/')) {
      document.getElementById('ag-sops')?.classList.add('open');
    }
    const appParam = getQueryParam('app');
    if (appParam) {
      if (appParam === 'Tata Tele') document.getElementById('ag-tata-tele')?.classList.add('open');
      if (appParam === 'Admissions') document.getElementById('ag-admissions')?.classList.add('open');
      if (appParam === 'Placements') document.getElementById('ag-placements')?.classList.add('open');
      if (appParam === 'SOPs') document.getElementById('ag-sops')?.classList.add('open');
      if (appParam === 'Zoho Books') document.getElementById('ag-zoho-books')?.classList.add('open');
      if (appParam === 'Zoho Mail') document.getElementById('ag-zoho-mail')?.classList.add('open');
    }
    if (path.includes('/leads/')) document.getElementById('mg-leads')?.classList.add('open');
    if (path.includes('/contacts/')) document.getElementById('mg-contacts')?.classList.add('open');
    if (path.includes('/invoices/')) document.getElementById('mg-invoices')?.classList.add('open');
    if (path.includes('/apps/tata-tele/')) document.getElementById('mg-tata-tele-ops')?.classList.add('open');
    if (path.includes('/apps/sops/')) document.getElementById('ag-sops')?.classList.add('open');
    
    document.querySelectorAll('.wf-item').forEach(el => el.style.display = '');
    return;
  }

  // Filter workflows
  document.querySelectorAll('.wf-item').forEach(wf => {
    const text = wf.textContent.toLowerCase();
    wf.style.display = text.includes(query) ? '' : 'none';
  });

  // Filter modules
  document.querySelectorAll('.mod-group').forEach(mg => {
    const visibleWfs = Array.from(mg.querySelectorAll('.wf-item')).some(wf => wf.style.display !== 'none');
    const hdrText = mg.querySelector('.mod-hdr').textContent.toLowerCase();
    const matchHdr = hdrText.includes(query);
    if (matchHdr || visibleWfs) {
      mg.style.display = '';
      mg.classList.add('open');
      if (matchHdr) {
        mg.querySelectorAll('.wf-item').forEach(wf => wf.style.display = '');
      }
    } else {
      mg.style.display = 'none';
    }
  });

  // Filter apps
  document.querySelectorAll('.app-group').forEach(ag => {
    const visibleMods = Array.from(ag.querySelectorAll('.mod-group')).some(mg => mg.style.display !== 'none');
    const hdrText = ag.querySelector('.app-header').textContent.toLowerCase();
    const matchHdr = hdrText.includes(query);
    if (matchHdr || visibleMods) {
      ag.style.display = '';
      ag.classList.add('open');
      if (matchHdr) {
        ag.querySelectorAll('.mod-group').forEach(mg => {
          mg.style.display = '';
          mg.classList.add('open');
          mg.querySelectorAll('.wf-item').forEach(wf => wf.style.display = '');
        });
      }
    } else {
      ag.style.display = 'none';
    }
  });
}

function initScrollSpy(isLeadsLa, isContactsSp, isInvoicesSp, isLeadsFax) {
  window.addEventListener('scroll', () => {
    if (isLeadsLa) {
      const sections = ['overview', 'conditions', 'webhooks'];
      let currentSection = '';
      const scrollPos = window.scrollY || document.documentElement.scrollTop;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 120;
          if (scrollPos >= top) currentSection = section;
        }
      }
      if (currentSection) {
        document.querySelectorAll('#sub-crm-leads-la .wf-sub-item').forEach(item => {
          const clickAttr = item.getAttribute('onclick');
          if (clickAttr) {
            const isTarget = clickAttr.includes("'" + currentSection + "'");
            item.classList.toggle('active', isTarget);
          }
        });
      }
    } else if (isContactsSp) {
      const sections = ['sp-overview', 'sp-webhooks-list'];
      let currentSection = '';
      const scrollPos = window.scrollY || document.documentElement.scrollTop;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 120;
          if (scrollPos >= top) currentSection = section;
        }
      }
      if (currentSection) {
        document.querySelectorAll('#sub-crm-contacts-sp .wf-sub-item').forEach(item => {
          const clickAttr = item.getAttribute('onclick');
          if (clickAttr) {
            const isTarget = clickAttr.includes("'" + currentSection + "'");
            item.classList.toggle('active', isTarget);
          }
        });
      }
    } else if (isInvoicesSp) {
      const sections = ['inv-overview', 'inv-webhooks-list'];
      let currentSection = '';
      const scrollPos = window.scrollY || document.documentElement.scrollTop;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 120;
          if (scrollPos >= top) currentSection = section;
        }
      }
      if (currentSection) {
        document.querySelectorAll('#sub-crm-invoices-sp .wf-sub-item').forEach(item => {
          const clickAttr = item.getAttribute('onclick');
          if (clickAttr) {
            const isTarget = clickAttr.includes("'" + currentSection + "'");
            item.classList.toggle('active', isTarget);
          }
        });
      }
    } else if (isLeadsFax) {
      const sections = ['fax-overview', 'fax-values', 'fax-workflows'];
      let currentSection = '';
      const scrollPos = window.scrollY || document.documentElement.scrollTop;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 120;
          if (scrollPos >= top) currentSection = section;
        }
      }
      if (currentSection) {
        document.querySelectorAll('#sub-crm-leads-fax .wf-sub-item').forEach(item => {
          const clickAttr = item.getAttribute('onclick');
          if (clickAttr) {
            const isTarget = clickAttr.includes("'" + currentSection + "'");
            item.classList.toggle('active', isTarget);
          }
        });
      }
    }
  });
}

function scrollToSec(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = el.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  }
}
