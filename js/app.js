// ============================================================
// EXPERT.24 - JavaScript Principal
// ============================================================

// ─── État global ──────────────────────────────────────────
const App = {
  currentUser: null,
  userRole: null, // 'client', 'partner', 'admin'
  cart: null,
  operators: [
    { id: 'orange', name: 'Orange', short: 'OR', color: '#FF6B00', gradient: 'op-orange' },
    { id: 'mtn',    name: 'MTN',    short: 'MT', color: '#FFC107', gradient: 'op-mtn'    },
    { id: 'moov',   name: 'Moov',   short: 'MV', color: '#0066CC', gradient: 'op-moov'   },
    { id: 'wave',   name: 'Wave',   short: 'WV', color: '#00B0FF', gradient: 'op-wave'   }
  ],
  productFamilies: {
    internet: { label: 'Internet', icon: 'fa-wifi' },
    appel:    { label: 'Appel',    icon: 'fa-phone' },
    sms:      { label: 'SMS',      icon: 'fa-comment' },
    momo:     { label: 'Mobile Money', icon: 'fa-mobile' },
    transfert:{ label: 'Transfert',    icon: 'fa-exchange-alt' }
  },
  products: [
    { id: 'p1',  opId: 'orange', family: 'internet', name: 'Pass 500 Mo',     price: 500,   commission: 25,  desc: 'Valable 24h' },
    { id: 'p2',  opId: 'orange', family: 'internet', name: 'Pass 1 Go',       price: 1000,  commission: 50,  desc: 'Valable 3 jours' },
    { id: 'p3',  opId: 'orange', family: 'internet', name: 'Pass 3 Go',       price: 2000,  commission: 100, desc: 'Valable 7 jours' },
    { id: 'p4',  opId: 'orange', family: 'internet', name: 'Pass 5 Go',       price: 3000,  commission: 150, desc: 'Valable 30 jours' },
    { id: 'p5',  opId: 'orange', family: 'appel',    name: 'Crédit 500 F',    price: 500,   commission: 20,  desc: 'Unités d\'appel' },
    { id: 'p6',  opId: 'orange', family: 'appel',    name: 'Crédit 1 000 F',  price: 1000,  commission: 40,  desc: 'Unités d\'appel' },
    { id: 'p7',  opId: 'orange', family: 'appel',    name: 'Crédit 5 000 F',  price: 5000,  commission: 200, desc: 'Unités d\'appel' },
    { id: 'p8',  opId: 'orange', family: 'sms',      name: 'Pack 20 SMS',     price: 200,   commission: 10,  desc: '20 messages' },
    { id: 'p9',  opId: 'mtn',    family: 'internet', name: 'Pass 1 Go',       price: 1000,  commission: 50,  desc: 'Valable 3 jours' },
    { id: 'p10', opId: 'mtn',    family: 'internet', name: 'Pass 2 Go',       price: 1500,  commission: 75,  desc: 'Valable 7 jours' },
    { id: 'p11', opId: 'mtn',    family: 'internet', name: 'Pass 5 Go',       price: 3000,  commission: 150, desc: 'Valable 30 jours' },
    { id: 'p12', opId: 'mtn',    family: 'appel',    name: 'Crédit 1 000 F',  price: 1000,  commission: 40,  desc: 'Unités d\'appel' },
    { id: 'p13', opId: 'mtn',    family: 'appel',    name: 'Crédit 2 000 F',  price: 2000,  commission: 80,  desc: 'Unités d\'appel' },
    { id: 'p14', opId: 'moov',   family: 'internet', name: 'Pass 1 Go',       price: 1000,  commission: 50,  desc: 'Valable 3 jours' },
    { id: 'p15', opId: 'moov',   family: 'internet', name: 'Pass 3 Go',       price: 2500,  commission: 125, desc: 'Valable 7 jours' },
    { id: 'p16', opId: 'moov',   family: 'appel',    name: 'Crédit 500 F',    price: 500,   commission: 20,  desc: 'Unités d\'appel' },
    { id: 'p17', opId: 'wave',   family: 'transfert',name: 'Transfert Wave',  price: 0,     commission: 30,  desc: 'Frais variables' }
  ],
  transfertRoutes: [
    { from: 'orange', to: 'mtn',  feesPct: 3 },
    { from: 'orange', to: 'moov', feesPct: 3 },
    { from: 'mtn',    to: 'orange',feesPct: 3 },
    { from: 'mtn',    to: 'moov', feesPct: 3 },
    { from: 'moov',   to: 'orange',feesPct: 3 },
    { from: 'moov',   to: 'mtn',  feesPct: 3 },
    { from: 'wave',   to: 'orange',feesPct: 2 },
    { from: 'wave',   to: 'mtn',  feesPct: 2 },
    { from: 'wave',   to: 'moov', feesPct: 2 }
  ],
  paymentNumbers: {
    orange: { number: '+225 07 00 00 00 01', label: 'Orange Money' },
    mtn:    { number: '+225 05 00 00 00 02', label: 'MTN Money' },
    moov:   { number: '+225 01 00 00 00 03', label: 'Moov Money' }
  },
  orderStatuses: [
    { key: 'draft',      label: 'Brouillon',            color: 'dark'    },
    { key: 'pending',    label: 'En attente paiement',  color: 'warning' },
    { key: 'paid',       label: 'Paiement reçu',        color: 'info'    },
    { key: 'assigned',   label: 'Affectée',             color: 'orange'  },
    { key: 'processing', label: 'En traitement',        color: 'info'    },
    { key: 'validating', label: 'En attente validation',color: 'warning' },
    { key: 'done',       label: 'Terminée',             color: 'success' },
    { key: 'rejected',   label: 'Rejetée',              color: 'danger'  },
    { key: 'cancelled',  label: 'Annulée',              color: 'danger'  }
  ]
};

// ─── Données de démonstration ──────────────────────────────
const DemoData = {
  clients: [
    { id: 'c1', nom: 'Koné', prenom: 'Ibrahim', tel: '0701020304', email: 'ibrahim@email.com', password: 'demo123', role: 'client', status: 'actif', createdAt: '2024-01-15' },
    { id: 'c2', nom: 'Traoré', prenom: 'Aïssatou', tel: '0601020304', email: 'aissatou@email.com', password: 'demo123', role: 'client', status: 'actif', createdAt: '2024-02-20' }
  ],
  partners: [
    { id: 'p1', nom: 'Diallo', prenom: 'Mamadou', tel: '0501020304', email: 'mamadou@partner.com', password: 'partner123', role: 'partner', type: 'Agent Mobile Money', ville: 'Abidjan', solde: 45200, soldeEnAttente: 12000, status: 'actif' },
    { id: 'p2', nom: 'Ouédraogo', prenom: 'Fatima', tel: '0701050607', email: 'fatima@partner.com', password: 'partner123', role: 'partner', type: 'Revendeur Internet', ville: 'Bouaké', solde: 28500, soldeEnAttente: 5000, status: 'actif' }
  ],
  admins: [
    { id: 'a1', nom: 'Admin', prenom: 'Expert24', tel: '0000000000', email: 'admin@expert24.ci', password: 'admin2024!', role: 'admin', status: 'actif' }
  ],
  orders: [
    { id: 'CMD001', clientId: 'c1', operateur: 'orange', famille: 'internet', produit: 'Pass 1 Go', beneficiaire: '0701020304', montant: 1000, frais: 30, total: 1030, status: 'done', partenaireId: 'p1', createdAt: '2024-03-10T09:00:00', updatedAt: '2024-03-10T10:30:00' },
    { id: 'CMD002', clientId: 'c1', operateur: 'mtn', famille: 'appel', produit: 'Crédit 2 000 F', beneficiaire: '0501020304', montant: 2000, frais: 60, total: 2060, status: 'processing', partenaireId: 'p2', createdAt: '2024-03-11T14:00:00', updatedAt: '2024-03-11T14:30:00' },
    { id: 'CMD003', clientId: 'c2', operateur: 'orange', famille: 'appel', produit: 'Crédit 5 000 F', beneficiaire: '0601020304', montant: 5000, frais: 150, total: 5150, status: 'paid', partenaireId: null, createdAt: '2024-03-12T08:00:00', updatedAt: '2024-03-12T08:00:00' },
    { id: 'CMD004', clientId: 'c1', operateur: 'wave', famille: 'transfert', produit: 'Transfert Wave→MTN', beneficiaire: '0502030405', montant: 10000, frais: 300, total: 10300, status: 'assigned', partenaireId: 'p1', createdAt: '2024-03-12T10:00:00', updatedAt: '2024-03-12T10:15:00' },
    { id: 'CMD005', clientId: 'c2', operateur: 'moov', famille: 'internet', produit: 'Pass 3 Go', beneficiaire: '0101020304', montant: 2500, frais: 75, total: 2575, status: 'pending', partenaireId: null, createdAt: '2024-03-13T11:00:00', updatedAt: '2024-03-13T11:00:00' }
  ],
  tickets: [
    { id: 'TKT001', clientId: 'c1', orderId: 'CMD001', categorie: 'Retard', sujet: 'Ma commande tarde', description: 'Pas encore reçu mon pass internet.', status: 'resolu', createdAt: '2024-03-10T12:00:00' },
    { id: 'TKT002', clientId: 'c2', orderId: 'CMD005', categorie: 'Produit non reçu', sujet: 'Je n\'ai pas reçu', description: 'Ma commande est en attente depuis 2h.', status: 'ouvert', createdAt: '2024-03-13T13:00:00' }
  ],
  notifications: [
    { id: 'n1', userId: 'c1', msg: 'Votre commande CMD001 est terminée.', read: true, time: '2024-03-10T10:30:00' },
    { id: 'n2', userId: 'c1', msg: 'Nouveau paiement validé pour CMD002.', read: false, time: '2024-03-11T14:30:00' },
    { id: 'n3', userId: 'p1', msg: 'Nouvelle commande CMD004 vous a été affectée.', read: false, time: '2024-03-12T10:15:00' }
  ]
};

// ─── Utilitaires ───────────────────────────────────────────
const Utils = {
  formatCurrency(amount) {
    return new Intl.NumberFormat('fr-CI').format(amount) + ' F CFA';
  },
  formatDate(dateStr) {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' });
  },
  formatDateShort(dateStr) {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric' });
  },
  generateId(prefix = 'ID') {
    return prefix + Date.now().toString(36).toUpperCase();
  },
  calcFees(amount, pct = 3) {
    return Math.ceil(amount * pct / 100);
  },
  getStatusBadge(statusKey) {
    const s = App.orderStatuses.find(x => x.key === statusKey) || { label: statusKey, color: 'dark' };
    return `<span class="badge badge-${s.color}">${s.label}</span>`;
  },
  getOperator(id) {
    return App.operators.find(o => o.id === id) || { name: id, short: '?', gradient: '' };
  },
  getOperatorBadge(id) {
    const op = Utils.getOperator(id);
    return `<span class="badge badge-orange">${op.name}</span>`;
  },
  debounce(fn, delay) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
  }
};

// ─── Auth Manager ──────────────────────────────────────────
const Auth = {
  init() {
    const saved = localStorage.getItem('expert24_user');
    if (saved) {
      App.currentUser = JSON.parse(saved);
      App.userRole = App.currentUser.role;
    }
  },
  login(emailOrTel, password) {
    const allUsers = [...DemoData.clients, ...DemoData.partners, ...DemoData.admins];
    const user = allUsers.find(u =>
      (u.email === emailOrTel || u.tel === emailOrTel) && u.password === password
    );
    if (user) {
      App.currentUser = user;
      App.userRole = user.role;
      localStorage.setItem('expert24_user', JSON.stringify(user));
      return { success: true, user };
    }
    return { success: false, message: 'Identifiants incorrects' };
  },
  register(data) {
    const exists = DemoData.clients.find(u => u.email === data.email || u.tel === data.tel);
    if (exists) return { success: false, message: 'Email ou téléphone déjà utilisé' };
    const newUser = { ...data, id: Utils.generateId('C'), role: 'client', status: 'actif', createdAt: new Date().toISOString() };
    DemoData.clients.push(newUser);
    App.currentUser = newUser;
    App.userRole = 'client';
    localStorage.setItem('expert24_user', JSON.stringify(newUser));
    return { success: true, user: newUser };
  },
  logout() {
    App.currentUser = null;
    App.userRole = null;
    localStorage.removeItem('expert24_user');
    window.location.href = 'index.html';
  },
  isLoggedIn() { return !!App.currentUser; },
  requireAuth(role = null) {
    if (!this.isLoggedIn()) { window.location.href = 'login.html'; return false; }
    if (role && App.userRole !== role) {
      Toast.show('Accès non autorisé', 'error');
      return false;
    }
    return true;
  }
};

// ─── Toast Notifications ───────────────────────────────────
const Toast = {
  container: null,
  init() {
    this.container = document.getElementById('toast-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      this.container.id = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  show(message, type = 'info', duration = 4000) {
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
    const colors = { success: 'success', error: 'error', warning: 'warning', info: '' };
    const toast = document.createElement('div');
    toast.className = `toast ${colors[type] || ''}`;
    toast.innerHTML = `
      <i class="fas ${icons[type] || icons.info}" style="color:var(--orange);font-size:1.2rem;flex-shrink:0"></i>
      <span style="flex:1;font-size:0.9rem;font-weight:500">${message}</span>
      <button onclick="this.parentElement.remove()" style="color:var(--gray);font-size:1rem;background:none;border:none;cursor:pointer"><i class="fas fa-times"></i></button>
    `;
    this.container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
};

// ─── Modal Manager ─────────────────────────────────────────
const Modal = {
  open(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('active'); document.body.style.overflow = 'hidden'; }
  },
  close(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('active'); document.body.style.overflow = ''; }
  },
  closeAll() {
    document.querySelectorAll('.modal-overlay.active').forEach(el => {
      el.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
};

// ─── Navigation Header ─────────────────────────────────────
const Nav = {
  init() {
    const header = document.querySelector('.header');
    const toggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    // Scroll effect
    if (header) {
      window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 10);
      });
    }

    // Mobile toggle
    if (toggle && mobileMenu) {
      toggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        const spans = toggle.querySelectorAll('span');
        if (mobileMenu.classList.contains('open')) {
          spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
          spans[1].style.opacity = '0';
          spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
          spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
      });
    }

    // Update auth UI
    this.updateAuthUI();
  },
  updateAuthUI() {
    const btnLogin = document.getElementById('btn-nav-login');
    const btnRegister = document.getElementById('btn-nav-register');
    const navUser = document.getElementById('nav-user');
    if (Auth.isLoggedIn()) {
      if (btnLogin) btnLogin.style.display = 'none';
      if (btnRegister) btnRegister.style.display = 'none';
      if (navUser) {
        navUser.style.display = 'flex';
        const u = App.currentUser;
        navUser.querySelector('.nav-user-name').textContent = u.prenom + ' ' + u.nom;
        navUser.querySelector('.avatar').textContent = (u.prenom[0] + u.nom[0]).toUpperCase();
      }
    } else {
      if (navUser) navUser.style.display = 'none';
    }
  }
};

// ─── Sidebar Dashboard ─────────────────────────────────────
const Sidebar = {
  collapsed: false,
  init() {
    const toggleBtn = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener('click', () => {
        this.collapsed = !this.collapsed;
        sidebar.classList.toggle('sidebar-collapsed', this.collapsed);
        const main = document.getElementById('dashboard-main');
        if (main) main.classList.toggle('expanded', this.collapsed);
      });
    }
    // Active link
    const links = document.querySelectorAll('.sidebar-link');
    links.forEach(link => {
      link.addEventListener('click', () => {
        links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const target = link.dataset.target;
        if (target) Panels.show(target);
      });
    });
    // Sidebar user info
    if (Auth.isLoggedIn()) {
      const u = App.currentUser;
      const sName = document.getElementById('sidebar-user-name');
      const sRole = document.getElementById('sidebar-user-role');
      const sAvatar = document.getElementById('sidebar-avatar');
      if (sName) sName.textContent = u.prenom + ' ' + u.nom;
      if (sRole) sRole.textContent = { client: 'Client', partner: 'Partenaire', admin: 'Administrateur' }[u.role] || u.role;
      if (sAvatar) sAvatar.textContent = (u.prenom[0] + u.nom[0]).toUpperCase();
    }
  }
};

// ─── Panels (sections du dashboard) ───────────────────────
const Panels = {
  show(id) {
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById('panel-' + id);
    if (panel) panel.classList.add('active');
    // Breadcrumb
    const bc = document.getElementById('breadcrumb-current');
    if (bc) bc.textContent = panel ? (panel.dataset.title || id) : id;
  }
};

// ─── Tabs ──────────────────────────────────────────────────
function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabGroup => {
    tabGroup.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const parent = tab.closest('.tab-container') || document;
        const target = tab.dataset.tab;
        tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        parent.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        const panel = parent.querySelector('#tab-' + target);
        if (panel) panel.classList.add('active');
      });
    });
  });
}

// ─── Module Commande ───────────────────────────────────────
const OrderModule = {
  currentStep: 1,
  selection: { type: 'product', opId: null, family: null, product: null, beneficiaire: '', montant: null },

  init() {
    this.renderOperatorSelector();
    this.renderFamilySelector();
  },

  renderOperatorSelector(containerId = 'op-selector') {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = App.operators.map(op => `
      <button class="op-btn" data-op="${op.id}" onclick="OrderModule.selectOperator('${op.id}', '${containerId}')">
        <div class="op-btn-logo ${op.gradient}" style="${op.id === 'mtn' ? 'color:#1a1a1a' : ''}">${op.short}</div>
        <span class="op-btn-name">${op.name}</span>
      </button>
    `).join('');
  },

  selectOperator(opId, containerId = 'op-selector') {
    this.selection.opId = opId;
    this.selection.family = null;
    this.selection.product = null;
    document.querySelectorAll(`#${containerId} .op-btn`).forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.op === opId);
    });
    this.renderProductsByOp(opId);
    this.updateSummary();
  },

  renderProductsByOp(opId) {
    // Familles disponibles pour cet opérateur
    const families = [...new Set(App.products.filter(p => p.opId === opId).map(p => p.family))];
    const familyContainer = document.getElementById('family-selector');
    if (familyContainer) {
      familyContainer.innerHTML = families.map(f => {
        const fm = App.productFamilies[f];
        return `<button class="op-btn" data-fam="${f}" onclick="OrderModule.selectFamily('${f}')">
          <i class="fas ${fm.icon}" style="font-size:1.4rem;color:var(--orange)"></i>
          <span class="op-btn-name">${fm.label}</span>
        </button>`;
      }).join('');
      document.getElementById('step-family')?.classList.remove('d-none');
    }
    const productContainer = document.getElementById('product-grid');
    if (productContainer) productContainer.innerHTML = '';
  },

  renderFamilySelector(containerId = 'family-selector') {},

  selectFamily(family) {
    this.selection.family = family;
    document.querySelectorAll('#family-selector .op-btn').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.fam === family);
    });
    const products = App.products.filter(p => p.opId === this.selection.opId && p.family === family);
    const container = document.getElementById('product-grid');
    if (!container) return;
    container.innerHTML = products.map(p => `
      <button class="product-btn" data-pid="${p.id}" onclick="OrderModule.selectProduct('${p.id}')">
        <div class="product-btn-name">${p.name}</div>
        <div class="product-btn-price">${Utils.formatCurrency(p.price)}</div>
        <div class="product-btn-desc">${p.desc}</div>
      </button>
    `).join('');
    document.getElementById('step-products')?.classList.remove('d-none');
  },

  selectProduct(pid) {
    const product = App.products.find(p => p.id === pid);
    if (!product) return;
    this.selection.product = product;
    document.querySelectorAll('#product-grid .product-btn').forEach(btn => {
      btn.classList.toggle('selected', btn.dataset.pid === pid);
    });
    document.getElementById('step-beneficiaire')?.classList.remove('d-none');
    this.updateSummary();
  },

  updateSummary() {
    const s = this.selection;
    const op = s.opId ? Utils.getOperator(s.opId) : null;
    const summaryEl = document.getElementById('order-summary');
    if (!summaryEl) return;
    if (!s.product) { summaryEl.innerHTML = '<p style="color:var(--gray);text-align:center;padding:12px">Sélectionnez un produit</p>'; return; }
    const fees = Utils.calcFees(s.product.price, 3);
    const total = s.product.price + fees;
    summaryEl.innerHTML = `
      <div class="order-summary-row"><span>Opérateur</span><span>${op?.name || '-'}</span></div>
      <div class="order-summary-row"><span>Produit</span><span>${s.product.name}</span></div>
      <div class="order-summary-row"><span>Prix</span><span>${Utils.formatCurrency(s.product.price)}</span></div>
      <div class="order-summary-row"><span>Frais (3%)</span><span>+ ${Utils.formatCurrency(fees)}</span></div>
      <div class="order-summary-row"><span>Total à payer</span><span>${Utils.formatCurrency(total)}</span></div>
    `;
  },

  submitOrder() {
    if (!Auth.isLoggedIn()) { window.location.href = 'login.html'; return; }
    const s = this.selection;
    const benef = document.getElementById('input-beneficiaire')?.value;
    if (!s.opId || !s.product || !benef) {
      Toast.show('Veuillez compléter tous les champs', 'warning');
      return;
    }
    const fees = Utils.calcFees(s.product.price, 3);
    const total = s.product.price + fees;
    const newOrder = {
      id: 'CMD' + Date.now().toString().slice(-6),
      clientId: App.currentUser.id,
      operateur: s.opId,
      famille: s.product.family,
      produit: s.product.name,
      beneficiaire: benef,
      montant: s.product.price,
      frais: fees,
      total,
      status: 'pending',
      partenaireId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    DemoData.orders.push(newOrder);
    App.cart = newOrder;
    // Afficher modal paiement
    this.showPaymentModal(newOrder);
  },

  showPaymentModal(order) {
    const op = Utils.getOperator(order.operateur);
    const modalBody = document.getElementById('payment-modal-body');
    if (!modalBody) { window.location.href = `client.html#order=${order.id}`; return; }
    let paymentContent = '';
    if (order.operateur === 'wave') {
      const waveUrl = `https://pay.wave.com/m/M_ci_ad84GArpQgZm/c/ci/?amount=${order.total}`;
      paymentContent = `
        <div class="alert alert-info"><i class="fas fa-info-circle"></i> Cliquez sur le bouton pour payer via Wave.</div>
        <a href="${waveUrl}" target="_blank" class="btn btn-primary btn-block btn-lg">
          <i class="fas fa-external-link-alt"></i> Payer ${Utils.formatCurrency(order.total)} avec Wave
        </a>`;
    } else {
      const pn = App.paymentNumbers[order.operateur];
      paymentContent = `
        <div class="alert alert-info"><i class="fas fa-info-circle"></i> Envoyez le paiement au numéro ci-dessous.</div>
        <div style="text-align:center;padding:20px;background:var(--orange-bg);border-radius:12px;margin:16px 0">
          <div style="font-size:0.85rem;color:var(--gray);margin-bottom:6px">${pn?.label || 'Numéro de paiement'}</div>
          <div style="font-size:2rem;font-weight:900;color:var(--orange)">${pn?.number || '-'}</div>
          <div style="font-size:1.2rem;font-weight:700;margin-top:8px">Montant : ${Utils.formatCurrency(order.total)}</div>
        </div>`;
    }
    modalBody.innerHTML = `
      <div style="text-align:center;margin-bottom:20px">
        <div style="font-size:0.85rem;color:var(--gray)">Commande</div>
        <div style="font-size:1.5rem;font-weight:900;color:var(--orange)">${order.id}</div>
      </div>
      ${paymentContent}
      <hr style="margin:20px 0">
      <div class="form-group">
        <label class="form-label">Référence de transaction</label>
        <input class="form-control" id="payment-ref" placeholder="Ex: TXN12345678">
      </div>
      <div class="form-group">
        <label class="form-label">Capture d'écran (JPG, PNG, PDF)</label>
        <input type="file" class="form-control" id="payment-screenshot" accept=".jpg,.png,.pdf">
      </div>
      <button class="btn btn-primary btn-block" onclick="OrderModule.confirmPayment('${order.id}')">
        <i class="fas fa-check-circle"></i> Confirmer le paiement
      </button>
    `;
    Modal.open('payment-modal');
  },

  confirmPayment(orderId) {
    const ref = document.getElementById('payment-ref')?.value;
    const order = DemoData.orders.find(o => o.id === orderId);
    if (order) {
      order.paymentRef = ref;
      order.status = 'paid';
      order.updatedAt = new Date().toISOString();
    }
    Modal.close('payment-modal');
    Toast.show('Paiement soumis ! Votre commande est en cours de traitement.', 'success', 5000);
  }
};

// ─── Module Transfert ──────────────────────────────────────
const TransfertModule = {
  fromOp: null,
  toOp: null,

  init() {
    this.renderFromSelector();
  },
  renderFromSelector() {
    const c = document.getElementById('transfert-from');
    if (!c) return;
    c.innerHTML = App.operators.map(op => `
      <button class="op-btn" data-op="${op.id}" onclick="TransfertModule.selectFrom('${op.id}')">
        <div class="op-btn-logo ${op.gradient}" style="${op.id==='mtn'?'color:#1a1a1a':''}">${op.short}</div>
        <span class="op-btn-name">${op.name}</span>
      </button>
    `).join('');
  },
  selectFrom(opId) {
    this.fromOp = opId;
    document.querySelectorAll('#transfert-from .op-btn').forEach(b => b.classList.toggle('selected', b.dataset.op === opId));
    const routes = App.transfertRoutes.filter(r => r.from === opId);
    const toIds = routes.map(r => r.to);
    const c = document.getElementById('transfert-to');
    if (!c) return;
    c.innerHTML = App.operators.filter(op => toIds.includes(op.id)).map(op => `
      <button class="op-btn" data-op="${op.id}" onclick="TransfertModule.selectTo('${op.id}')">
        <div class="op-btn-logo ${op.gradient}" style="${op.id==='mtn'?'color:#1a1a1a':''}">${op.short}</div>
        <span class="op-btn-name">${op.name}</span>
      </button>
    `).join('');
    document.getElementById('step-transfert-to')?.classList.remove('d-none');
    this.updateTransfertSummary();
  },
  selectTo(opId) {
    this.toOp = opId;
    document.querySelectorAll('#transfert-to .op-btn').forEach(b => b.classList.toggle('selected', b.dataset.op === opId));
    document.getElementById('step-transfert-details')?.classList.remove('d-none');
    this.updateTransfertSummary();
  },
  updateTransfertSummary() {
    const amountInput = document.getElementById('transfert-montant');
    const amount = amountInput ? parseInt(amountInput.value) || 0 : 0;
    const route = this.fromOp && this.toOp ? App.transfertRoutes.find(r => r.from === this.fromOp && r.to === this.toOp) : null;
    const fees = route ? Utils.calcFees(amount, route.feesPct) : Utils.calcFees(amount, 3);
    const total = amount + fees;
    const el = document.getElementById('transfert-summary');
    if (!el) return;
    const fromOp = Utils.getOperator(this.fromOp);
    const toOp = Utils.getOperator(this.toOp);
    el.innerHTML = `
      <div class="order-summary-row"><span>De</span><span>${fromOp.name}</span></div>
      <div class="order-summary-row"><span>Vers</span><span>${toOp.name}</span></div>
      <div class="order-summary-row"><span>Montant</span><span>${Utils.formatCurrency(amount)}</span></div>
      <div class="order-summary-row"><span>Frais (${route?.feesPct || 3}%)</span><span>+ ${Utils.formatCurrency(fees)}</span></div>
      <div class="order-summary-row"><span>Total</span><span>${Utils.formatCurrency(total)}</span></div>
    `;
  },
  submit() {
    if (!Auth.isLoggedIn()) { window.location.href = 'login.html'; return; }
    const benef = document.getElementById('transfert-beneficiaire')?.value;
    const montant = parseInt(document.getElementById('transfert-montant')?.value);
    if (!this.fromOp || !this.toOp || !benef || !montant) {
      Toast.show('Veuillez compléter tous les champs', 'warning'); return;
    }
    const route = App.transfertRoutes.find(r => r.from === this.fromOp && r.to === this.toOp);
    const fees = Utils.calcFees(montant, route?.feesPct || 3);
    const total = montant + fees;
    const order = {
      id: 'TRF' + Date.now().toString().slice(-6),
      clientId: App.currentUser.id,
      operateur: this.fromOp,
      famille: 'transfert',
      produit: `Transfert ${Utils.getOperator(this.fromOp).name} → ${Utils.getOperator(this.toOp).name}`,
      beneficiaire: benef,
      montant, frais: fees, total,
      status: 'pending',
      partenaireId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    DemoData.orders.push(order);
    App.cart = order;
    OrderModule.showPaymentModal(order);
  }
};

// ─── Counter animation ─────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString('fr-FR'); clearInterval(timer); }
    else el.textContent = Math.floor(start).toLocaleString('fr-FR');
  }, 16);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.dataset.counter));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => observer.observe(el));
}

// ─── Smooth scroll pour les ancres ─────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
}

// ─── Init Global ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Auth.init();
  Toast.init();
  Nav.init();
  initTabs();
  initSmoothScroll();
  initCounters();

  // Fermer modals au clic extérieur
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) Modal.closeAll();
    });
  });

  // Initialiser les modules si présents
  if (document.getElementById('op-selector')) OrderModule.init();
  if (document.getElementById('transfert-from')) TransfertModule.init();
  if (document.getElementById('sidebar')) Sidebar.init();
});
