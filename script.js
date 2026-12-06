const STORAGE_KEYS = {
  REPORTS: 'laporin_reports_v1',
  SEEDED: 'laporin_seeded_v1',
  PROFILE: 'laporin_profile_v1',
  ADMIN_SESSION: 'laporin_admin_session_v1',
  THEME: 'laporin_theme_v1',
};

const CATEGORIES = [
  'Jalan Rusak',
  'Lampu Jalan Mati',
  'Sampah Menumpuk',
  'Drainase Tersumbat',
  'Fasilitas Umum Rusak',
  'Lainnya',
];

const STATUSES = ['Menunggu', 'Diverifikasi', 'Sedang Diproses', 'Selesai'];

const ROUTE_TITLES = {
  dashboard: 'Dashboard',
  'buat-laporan': 'Buat Laporan',
  'daftar-laporan': 'Daftar Laporan',
  'detail-laporan': 'Detail Laporan',
  statistik: 'Statistik',
  admin: 'Panel Admin',
  pengaturan: 'Pengaturan',
};

const DEMO_ADMIN_CRED = {
  username: 'admin',
  password: 'admin123',
};

const DEFAULT_PROFILE = {
  name: 'Warga Peduli',
  email: 'warga@contoh.id',
  neighborhood: 'Kel. Sukamaju',
  isLoggedIn: true,
};

const DEMO_REPORTS = [
  {
    id: 'LPR-2026-0001',
    title: 'Jalan berlubang di area permukiman',
    category: 'Jalan Rusak',
    description:
      'Lubang berdiameter sekitar 70 cm dengan kedalaman 15 cm di tengah ruas jalan utama perumahan. Saat hujan tergenang air sehingga membahayakan pengendara sepeda motor.',
    location: 'Jl. Melati Raya No. 18, RT 04/RW 02, Kel. Sukamaju',
    photo: './src/assets/images/demo_jalan_berlubang_1796565460965.jpg',
    createdAt: '2026-12-02T08:30:00.000Z',
    status: 'Sedang Diproses',
    reporterName: 'Budi Santoso',
    adminNote: 'Tim survei telah menandai titik kerusakan dan penambalan aspal dijadwalkan minggu ini.',
    history: [
      {
        status: 'Menunggu',
        timestamp: '2026-12-02T08:30:00.000Z',
        actor: 'Pelapor',
        note: 'Laporan dibuat dan tersimpan di sistem simulasi.',
      },
      {
        status: 'Diverifikasi',
        timestamp: '2026-12-03T10:15:00.000Z',
        actor: 'Admin Pengelola',
        note: 'Lokasi dan foto bukti telah diverifikasi.',
      },
      {
        status: 'Sedang Diproses',
        timestamp: '2026-12-04T14:20:00.000Z',
        actor: 'Admin Pengelola',
        note: 'Tim survei telah menandai titik kerusakan dan penambalan aspal dijadwalkan minggu ini.',
      },
    ],
  },
  {
    id: 'LPR-2026-0002',
    title: 'Lampu jalan tidak menyala',
    category: 'Lampu Jalan Mati',
    description:
      'Tiga tiang penerangan jalan umum di sepanjang tikungan taman lingkungan mati total sejak tiga malam terakhir sehingga area menjadi sangat gelap.',
    location: 'Jl. Kenanga Barat dekat Taman RW 05',
    photo: './src/assets/images/demo_lampu_jalan_1796565461599.jpg',
    createdAt: '2026-12-03T19:10:00.000Z',
    status: 'Diverifikasi',
    reporterName: 'Siti Rahma',
    adminNote: 'Laporan diterima dan masuk daftar pemeriksaan panel jaringan penerangan.',
    history: [
      {
        status: 'Menunggu',
        timestamp: '2026-12-03T19:10:00.000Z',
        actor: 'Pelapor',
        note: 'Laporan dibuat dan tersimpan di sistem simulasi.',
      },
      {
        status: 'Diverifikasi',
        timestamp: '2026-12-04T09:05:00.000Z',
        actor: 'Admin Pengelola',
        note: 'Laporan diterima dan masuk daftar pemeriksaan panel jaringan penerangan.',
      },
    ],
  },
  {
    id: 'LPR-2026-0003',
    title: 'Sampah menumpuk di pinggir jalan',
    category: 'Sampah Menumpuk',
    description:
      'Tumpukan kantong sampah rumah tangga meluber dari tempat sampah beton di tepi trotoar dan menimbulkan bau tidak sedap bagi pejalan kaki.',
    location: 'Sudut Jl. Cempaka III, dekat Halte Pasar Pagi',
    photo: './src/assets/images/demo_sampah_menumpuk_1796565460559.jpg',
    createdAt: '2026-12-05T07:45:00.000Z',
    status: 'Menunggu',
    reporterName: 'Andi Wijaya',
    adminNote: '',
    history: [
      {
        status: 'Menunggu',
        timestamp: '2026-12-05T07:45:00.000Z',
        actor: 'Pelapor',
        note: 'Laporan dibuat dan tersimpan di sistem simulasi.',
      },
    ],
  },
  {
    id: 'LPR-2026-0004',
    title: 'Saluran drainase tersumbat',
    category: 'Drainase Tersumbat',
    description:
      'Selokan beton di sisi jalan dipenuhi daun kering, endapan lumpur, dan sampah plastik sehingga air meluap ke badan jalan saat hujan deras.',
    location: 'Jl. Anggrek Utama Blok B, depan Ruko Harmoni',
    photo: './src/assets/images/demo_drainase_tersumbat_1796565461203.jpg',
    createdAt: '2026-11-28T11:20:00.000Z',
    status: 'Selesai',
    reporterName: 'Rina Kusuma',
    adminNote: 'Pembersihan sedimentasi dan pengangkatan sampah saluran telah diselesaikan.',
    history: [
      {
        status: 'Menunggu',
        timestamp: '2026-11-28T11:20:00.000Z',
        actor: 'Pelapor',
        note: 'Laporan dibuat dan tersimpan di sistem simulasi.',
      },
      {
        status: 'Diverifikasi',
        timestamp: '2026-11-29T08:40:00.000Z',
        actor: 'Admin Pengelola',
        note: 'Kondisi penyumbatan dikonfirmasi di lokasi.',
      },
      {
        status: 'Sedang Diproses',
        timestamp: '2026-11-30T09:30:00.000Z',
        actor: 'Admin Pengelola',
        note: 'Pengerukan saluran sedang berlangsung oleh petugas kebersihan.',
      },
      {
        status: 'Selesai',
        timestamp: '2026-12-01T15:50:00.000Z',
        actor: 'Admin Pengelola',
        note: 'Pembersihan sedimentasi dan pengangkatan sampah saluran telah diselesaikan.',
      },
    ],
  },
];

const state = {
  currentRoute: 'dashboard',
  previousRoute: 'daftar-laporan',
  selectedReportId: null,
  reports: [],
  profile: { ...DEFAULT_PROFILE },
  adminSession: { authenticated: false, username: '', loginAt: '' },
  filters: {
    search: '',
    category: 'all',
    status: 'all',
    sort: 'newest',
    viewMode: 'table',
  },
  adminFilters: {
    search: '',
    status: 'all',
  },
  uploadedPhotoBase64: '',
  pendingDeleteId: null,
  theme: 'light',
};

function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeImageSrc(src) {
  if (!src || typeof src !== 'string') return false;
  return (
    src.startsWith('data:image/') ||
    src.startsWith('./src/assets/images/') ||
    src.startsWith('/src/assets/images/')
  );
}

function formatDate(isoString, withTime = false) {
  if (!isoString) return '-';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '-';
  const options = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  };
  if (withTime) {
    options.hour = '2-digit';
    options.minute = '2-digit';
  }
  return new Intl.DateTimeFormat('id-ID', options).format(date);
}

function getInitials(name) {
  const clean = (name || 'Tamu').trim();
  if (!clean) return 'TM';
  const parts = clean.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getStatusClass(status) {
  switch (status) {
    case 'Menunggu':
      return 'status-menunggu';
    case 'Diverifikasi':
      return 'status-diverifikasi';
    case 'Sedang Diproses':
      return 'status-diproses';
    case 'Selesai':
      return 'status-selesai';
    default:
      return 'status-menunggu';
  }
}

function renderStatusBadge(status) {
  const cls = getStatusClass(status);
  let iconSvg = '';
  if (status === 'Menunggu') {
    iconSvg =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
  } else if (status === 'Diverifikasi') {
    iconSvg =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
  } else if (status === 'Sedang Diproses') {
    iconSvg =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>';
  } else {
    iconSvg =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  }
  return `<span class="status-badge ${cls}">${iconSvg}<span>${escapeHtml(status)}</span></span>`;
}

function renderPhotoOrFallback(photoSrc, altText, clickable = false) {
  if (!isSafeImageSrc(photoSrc)) {
    return `
      <div class="media-fallback">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        <span>Tidak ada foto bukti</span>
      </div>
    `;
  }
  const safeSrc = escapeHtml(photoSrc);
  const safeAlt = escapeHtml(altText);
  return `
    <img
      src="${safeSrc}"
      alt="${safeAlt}"
      referrerpolicy="no-referrer"
      ${clickable ? `data-lightbox-src="${safeSrc}" data-lightbox-caption="${safeAlt}"` : ''}
      onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
    />
    <div class="media-fallback hidden">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span>Gambar tidak dapat dimuat</span>
    </div>
  `;
}

function loadStorage() {
  const alreadySeeded = localStorage.getItem(STORAGE_KEYS.SEEDED) === 'true';

  if (!alreadySeeded) {
    state.reports = DEMO_REPORTS.map((item) => ({
      ...item,
      history: item.history.map((h) => ({ ...h })),
    }));
    saveReports();
    localStorage.setItem(STORAGE_KEYS.SEEDED, 'true');
  } else {
    try {
      const rawReports = localStorage.getItem(STORAGE_KEYS.REPORTS);
      const parsed = rawReports ? JSON.parse(rawReports) : [];
      state.reports = Array.isArray(parsed) ? parsed : [];
    } catch {
      state.reports = [];
    }
  }

  try {
    const rawProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (rawProfile) {
      state.profile = { ...DEFAULT_PROFILE, ...JSON.parse(rawProfile) };
    } else {
      state.profile = { ...DEFAULT_PROFILE };
      saveProfile();
    }
  } catch {
    state.profile = { ...DEFAULT_PROFILE };
  }

  try {
    const rawAdmin = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    if (rawAdmin) {
      state.adminSession = { authenticated: false, username: '', loginAt: '', ...JSON.parse(rawAdmin) };
    }
  } catch {
    state.adminSession = { authenticated: false, username: '', loginAt: '' };
  }

  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
  state.theme = savedTheme === 'dark' ? 'dark' : 'light';
}

function saveReports() {
  try {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(state.reports));
    return true;
  } catch (err) {
    if (err && err.name === 'QuotaExceededError') {
      showToast(
        'Penyimpanan Penuh',
        'Kapasitas LocalStorage browser penuh. Gunakan foto dengan ukuran lebih kecil atau hapus laporan lama.',
        'error'
      );
    } else {
      showToast('Gagal Menyimpan', 'Terjadi kesalahan saat menyimpan data ke LocalStorage.', 'error');
    }
    return false;
  }
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(state.profile));
}

function saveAdminSession() {
  localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(state.adminSession));
}

function applyTheme(theme) {
  const nextTheme = theme === 'dark' ? 'dark' : 'light';
  state.theme = nextTheme;
  document.documentElement.setAttribute('data-theme', nextTheme);

  const moonIcon = document.getElementById('theme-icon-moon');
  const sunIcon = document.getElementById('theme-icon-sun');
  const toggleBtn = document.getElementById('theme-toggle-btn');

  moonIcon?.classList.toggle('hidden', nextTheme === 'dark');
  sunIcon?.classList.toggle('hidden', nextTheme !== 'dark');

  if (toggleBtn) {
    const label = nextTheme === 'dark' ? 'Ubah ke mode terang' : 'Ubah ke mode gelap';
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.setAttribute('title', label);
  }

  document.getElementById('theme-light-btn')?.classList.toggle('active', nextTheme === 'light');
  document.getElementById('theme-dark-btn')?.classList.toggle('active', nextTheme === 'dark');
}

function setTheme(theme) {
  applyTheme(theme);
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
}

function toggleTheme() {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
}

function generateReportId() {
  const year = new Date().getFullYear();
  let maxSeq = 0;
  state.reports.forEach((rep) => {
    const match = String(rep.id).match(/LPR-\d{4}-(\d+)/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxSeq) maxSeq = num;
    }
  });
  const nextSeq = String(maxSeq + 1).padStart(4, '0');
  return `LPR-${year}-${nextSeq}`;
}

function showToast(title, message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'status');

  let icon =
    '<svg class="toast-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  if (type === 'success') {
    icon =
      '<svg class="toast-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
  } else if (type === 'error') {
    icon =
      '<svg class="toast-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
  }

  toast.innerHTML = `
    ${icon}
    <div class="toast-content">
      <span class="toast-title">${escapeHtml(title)}</span>
      <span class="toast-msg">${escapeHtml(message)}</span>
    </div>
    <button type="button" class="toast-close" aria-label="Tutup notifikasi">&times;</button>
  `;

  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    toast.remove();
  });

  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) {
      toast.remove();
    }
  }, 4200);
}

function navigateTo(route, reportId = null) {
  if (!ROUTE_TITLES[route]) route = 'dashboard';

  if (route === 'detail-laporan' && reportId) {
    if (state.currentRoute !== 'detail-laporan') {
      state.previousRoute = state.currentRoute;
    }
    state.selectedReportId = reportId;
  }

  state.currentRoute = route;

  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.classList.remove('active');
  });
  const targetSection = document.getElementById(`view-${route}`);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  const navHighlight = route === 'detail-laporan' ? state.previousRoute : route;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.route === navHighlight);
  });

  const topbarTitle = document.getElementById('topbar-page-title');
  if (topbarTitle) {
    topbarTitle.textContent = ROUTE_TITLES[route] || 'Dashboard';
  }

  closeMobileSidebar();

  renderActiveView();

  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderActiveView() {
  renderHeaderProfile();

  switch (state.currentRoute) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'buat-laporan':
      updateCreateDateDisplay();
      break;
    case 'daftar-laporan':
      renderReportsList();
      break;
    case 'detail-laporan':
      renderReportDetail();
      break;
    case 'statistik':
      renderStatistics();
      break;
    case 'admin':
      renderAdminPanel();
      break;
    case 'pengaturan':
      renderSettings();
      break;
    default:
      renderDashboard();
  }
}

function openMobileSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('sidebar-backdrop')?.classList.add('open');
}

function closeMobileSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebar-backdrop')?.classList.remove('open');
}

function renderHeaderProfile() {
  const avatarEl = document.getElementById('header-avatar');
  const nameEl = document.getElementById('header-user-name');
  const roleEl = document.getElementById('header-user-role');

  const displayName = state.profile.isLoggedIn ? state.profile.name : 'Tamu (Keluar)';
  if (avatarEl) avatarEl.textContent = getInitials(displayName);
  if (nameEl) nameEl.textContent = displayName;
  if (roleEl) {
    if (state.adminSession.authenticated) {
      roleEl.textContent = 'Admin Demo Aktif';
    } else if (state.profile.isLoggedIn) {
      roleEl.textContent = state.profile.neighborhood || 'Pengguna Demo';
    } else {
      roleEl.textContent = 'Sesi Demo Keluar';
    }
  }
}

function renderDashboard() {
  const total = state.reports.length;
  const newCount = state.reports.filter((r) => r.status === 'Menunggu').length;
  const processCount = state.reports.filter(
    (r) => r.status === 'Diverifikasi' || r.status === 'Sedang Diproses'
  ).length;
  const doneCount = state.reports.filter((r) => r.status === 'Selesai').length;

  document.getElementById('kpi-total').textContent = String(total);
  document.getElementById('kpi-new').textContent = String(newCount);
  document.getElementById('kpi-process').textContent = String(processCount);
  document.getElementById('kpi-done').textContent = String(doneCount);

  renderCategoryBars(document.getElementById('dashboard-chart-container'));
  renderStatusBreakdownBars(document.getElementById('dashboard-status-chart'));
  renderRecentReports();
}

function renderCategoryBars(container) {
  if (!container) return;
  const counts = CATEGORIES.map((cat) => ({
    label: cat,
    count: state.reports.filter((r) => r.category === cat).length,
  }));
  const maxCount = Math.max(...counts.map((c) => c.count), 1);
  const total = state.reports.length;

  if (total === 0) {
    container.innerHTML = '<p class="panel-subtitle">Belum ada data laporan untuk ditampilkan.</p>';
    return;
  }

  container.innerHTML = `
    <div class="bar-chart-list">
      ${counts
        .map((item) => {
          const widthPct = Math.round((item.count / maxCount) * 100);
          const sharePct = total > 0 ? Math.round((item.count / total) * 100) : 0;
          return `
            <div class="bar-row">
              <div class="bar-row-meta">
                <span class="bar-row-label">${escapeHtml(item.label)}</span>
                <span class="bar-row-value">${item.count} (${sharePct}%)</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width: ${widthPct}%"></div>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderStatusBreakdownBars(container) {
  if (!container) return;
  const total = state.reports.length;
  if (total === 0) {
    container.innerHTML = '<p class="panel-subtitle">Belum ada data status laporan.</p>';
    return;
  }

  const statusMeta = [
    { label: 'Menunggu', fillClass: 'bar-fill-warning' },
    { label: 'Diverifikasi', fillClass: '' },
    { label: 'Sedang Diproses', fillClass: 'bar-fill-process' },
    { label: 'Selesai', fillClass: 'bar-fill-success' },
  ];

  container.innerHTML = `
    <div class="bar-chart-list">
      ${statusMeta
        .map((s) => {
          const count = state.reports.filter((r) => r.status === s.label).length;
          const pct = Math.round((count / total) * 100);
          return `
            <div class="bar-row">
              <div class="bar-row-meta">
                <span class="bar-row-label">${escapeHtml(s.label)}</span>
                <span class="bar-row-value">${count} laporan (${pct}%)</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill ${s.fillClass}" style="width: ${pct}%"></div>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function renderRecentReports() {
  const container = document.getElementById('dashboard-recent-container');
  if (!container) return;

  const sorted = [...state.reports]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (sorted.length === 0) {
    container.innerHTML = renderEmptyReportsHtml(
      'Belum ada laporan terbaru',
      'Buat laporan pertama untuk mulai memantau perbaikan fasilitas umum.'
    );
    return;
  }

  container.innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Judul Laporan</th>
            <th>Kategori</th>
            <th>Lokasi</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${sorted
            .map(
              (rep) => `
                <tr class="table-row-clickable" data-open-detail="${escapeHtml(rep.id)}" tabindex="0">
                  <td class="report-id-cell">${escapeHtml(rep.id)}</td>
                  <td class="report-title-cell">${escapeHtml(rep.title)}</td>
                  <td>${escapeHtml(rep.category)}</td>
                  <td class="report-location-cell">${escapeHtml(rep.location)}</td>
                  <td class="report-date-cell">${formatDate(rep.createdAt)}</td>
                  <td>${renderStatusBadge(rep.status)}</td>
                </tr>
              `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function updateCreateDateDisplay() {
  const el = document.getElementById('report-date-display');
  if (el) {
    el.value = formatDate(new Date().toISOString(), true);
  }
}

function clearFormErrors() {
  ['title', 'category', 'location', 'description', 'photo'].forEach((field) => {
    const errEl = document.getElementById(`error-${field}`);
    if (errEl) errEl.textContent = '';
    const inputEl = document.getElementById(`report-${field}`);
    if (inputEl) inputEl.classList.remove('is-invalid');
  });
}

function setFieldError(field, message) {
  const errEl = document.getElementById(`error-${field}`);
  if (errEl) errEl.textContent = message;
  const inputEl = document.getElementById(`report-${field}`);
  if (inputEl) inputEl.classList.add('is-invalid');
}

function compressImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid atau rusak.'));
      img.onload = () => {
        const maxWidth = 960;
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.78);
        resolve(compressed);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handlePhotoFileSelect(file) {
  const errorEl = document.getElementById('error-photo');
  if (errorEl) errorEl.textContent = '';

  if (!file) return;

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    setFieldError('photo', 'Format file harus JPG, PNG, atau WEBP.');
    return;
  }

  const maxBytes = 2 * 1024 * 1024;
  if (file.size > maxBytes) {
    setFieldError('photo', 'Ukuran file maksimal 2 MB.');
    return;
  }

  try {
    const dataUrl = await compressImageToDataUrl(file);
    state.uploadedPhotoBase64 = dataUrl;
    const previewImg = document.getElementById('upload-preview-img');
    const previewWrap = document.getElementById('upload-preview-wrap');
    const placeholder = document.getElementById('upload-placeholder');
    const fileMeta = document.getElementById('upload-file-meta');

    if (previewImg) previewImg.src = dataUrl;
    if (fileMeta) {
      const kb = Math.round((dataUrl.length * 3) / 4 / 1024);
      fileMeta.textContent = `${file.name} (~${kb} KB tersimpan)`;
    }
    placeholder?.classList.add('hidden');
    previewWrap?.classList.remove('hidden');
  } catch (err) {
    setFieldError('photo', err.message || 'Gagal memproses gambar.');
  }
}

function clearUploadedPhoto() {
  state.uploadedPhotoBase64 = '';
  const input = document.getElementById('report-photo');
  if (input) input.value = '';
  const previewImg = document.getElementById('upload-preview-img');
  if (previewImg) previewImg.src = '';
  document.getElementById('upload-preview-wrap')?.classList.add('hidden');
  document.getElementById('upload-placeholder')?.classList.remove('hidden');
  const errEl = document.getElementById('error-photo');
  if (errEl) errEl.textContent = '';
}

function handleCreateReportSubmit(event) {
  event.preventDefault();
  clearFormErrors();

  const title = document.getElementById('report-title').value.trim();
  const category = document.getElementById('report-category').value;
  const location = document.getElementById('report-location').value.trim();
  const description = document.getElementById('report-description').value.trim();

  let hasError = false;

  if (title.length < 5) {
    setFieldError('title', 'Judul laporan minimal 5 karakter.');
    hasError = true;
  }
  if (!CATEGORIES.includes(category)) {
    setFieldError('category', 'Silakan pilih kategori masalah.');
    hasError = true;
  }
  if (location.length < 4) {
    setFieldError('location', 'Lokasi kejadian wajib diisi minimal 4 karakter.');
    hasError = true;
  }
  if (description.length < 15) {
    setFieldError('description', 'Deskripsi masalah minimal 15 karakter.');
    hasError = true;
  }

  if (hasError) {
    showToast('Periksa Formulir', 'Lengkapi data yang wajib diisi dengan benar.', 'error');
    return;
  }

  const nowIso = new Date().toISOString();
  const reporterName = state.profile.isLoggedIn ? state.profile.name : 'Tamu';
  const newId = generateReportId();

  const newReport = {
    id: newId,
    title,
    category,
    description,
    location,
    photo: state.uploadedPhotoBase64 || '',
    createdAt: nowIso,
    status: 'Menunggu',
    reporterName,
    adminNote: '',
    history: [
      {
        status: 'Menunggu',
        timestamp: nowIso,
        actor: reporterName,
        note: 'Laporan dibuat dan tersimpan di penyimpanan lokal (simulasi).',
      },
    ],
  };

  state.reports.unshift(newReport);
  const saved = saveReports();
  if (!saved) {
    state.reports.shift();
    return;
  }

  event.target.reset();
  clearUploadedPhoto();
  document.getElementById('desc-char-count').textContent = '0 / 1000 karakter';
  updateCreateDateDisplay();

  showToast('Laporan Dibuat', `Laporan ${newId} berhasil disimpan secara lokal.`, 'success');
  navigateTo('detail-laporan', newId);
}

function getFilteredReports() {
  const query = state.filters.search.trim().toLowerCase();
  const cat = state.filters.category;
  const status = state.filters.status;
  const sort = state.filters.sort;

  const filtered = state.reports.filter((rep) => {
    const matchesQuery =
      !query ||
      rep.id.toLowerCase().includes(query) ||
      rep.title.toLowerCase().includes(query) ||
      rep.location.toLowerCase().includes(query) ||
      rep.description.toLowerCase().includes(query);
    const matchesCat = cat === 'all' || rep.category === cat;
    const matchesStatus = status === 'all' || rep.status === status;
    return matchesQuery && matchesCat && matchesStatus;
  });

  filtered.sort((a, b) => {
    const diff = new Date(b.createdAt) - new Date(a.createdAt);
    return sort === 'oldest' ? -diff : diff;
  });

  return filtered;
}

function renderReportsList() {
  const container = document.getElementById('reports-list-container');
  const countEl = document.getElementById('list-result-count');
  const clearBtn = document.getElementById('clear-filters-btn');
  if (!container) return;

  const hasActiveFilter =
    state.filters.search.trim() !== '' ||
    state.filters.category !== 'all' ||
    state.filters.status !== 'all';
  clearBtn?.classList.toggle('hidden', !hasActiveFilter);

  const items = getFilteredReports();
  if (countEl) {
    countEl.textContent = `Menampilkan ${items.length} dari ${state.reports.length} laporan`;
  }

  if (state.reports.length === 0) {
    container.innerHTML = renderEmptyReportsHtml(
      'Belum ada laporan tersimpan',
      'Saat ini belum ada laporan di penyimpanan lokal. Buat laporan baru untuk memulai simulasi.'
    );
    return;
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <h3 class="empty-state-title">Tidak ada laporan yang cocok</h3>
        <p class="empty-state-desc">Ubah kata kunci pencarian atau atur ulang filter kategori dan status.</p>
        <button type="button" class="btn btn-secondary" id="empty-reset-filter-btn">Reset Filter</button>
      </div>
    `;
    return;
  }

  if (state.filters.viewMode === 'cards') {
    container.innerHTML = `
      <div class="cards-grid">
        ${items
          .map(
            (rep) => `
              <article class="report-card" data-open-detail="${escapeHtml(rep.id)}" tabindex="0">
                <div class="report-card-media">
                  ${renderPhotoOrFallback(rep.photo, rep.title)}
                </div>
                <div class="report-card-body">
                  <div class="report-card-meta">
                    <span class="report-id-cell">${escapeHtml(rep.id)}</span>
                    <span aria-hidden="true">·</span>
                    <span>${escapeHtml(rep.category)}</span>
                  </div>
                  <h3 class="report-card-title">${escapeHtml(rep.title)}</h3>
                  <p class="report-card-location">${escapeHtml(rep.location)}</p>
                  <div class="report-card-footer">
                    <span class="report-date-cell">${formatDate(rep.createdAt)}</span>
                    ${renderStatusBadge(rep.status)}
                  </div>
                </div>
              </article>
            `
          )
          .join('')}
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>ID Laporan</th>
            <th>Judul Laporan</th>
            <th>Kategori</th>
            <th>Lokasi Kejadian</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${items
            .map(
              (rep) => `
                <tr class="table-row-clickable" data-open-detail="${escapeHtml(rep.id)}" tabindex="0">
                  <td class="report-id-cell">${escapeHtml(rep.id)}</td>
                  <td class="report-title-cell">${escapeHtml(rep.title)}</td>
                  <td>${escapeHtml(rep.category)}</td>
                  <td class="report-location-cell">${escapeHtml(rep.location)}</td>
                  <td class="report-date-cell">${formatDate(rep.createdAt)}</td>
                  <td>${renderStatusBadge(rep.status)}</td>
                </tr>
              `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderEmptyReportsHtml(title, description) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      </div>
      <h3 class="empty-state-title">${escapeHtml(title)}</h3>
      <p class="empty-state-desc">${escapeHtml(description)}</p>
      <button type="button" class="btn btn-primary" data-nav="buat-laporan">Buat Laporan Baru</button>
    </div>
  `;
}

function renderReportDetail() {
  const container = document.getElementById('detail-report-container');
  if (!container) return;

  const report = state.reports.find((r) => r.id === state.selectedReportId);
  if (!report) {
    container.innerHTML = `
      <div class="empty-state">
        <h3 class="empty-state-title">Laporan tidak ditemukan</h3>
        <p class="empty-state-desc">Laporan ini mungkin telah dihapus dari penyimpanan lokal.</p>
        <button type="button" class="btn btn-primary" data-nav="daftar-laporan">Kembali ke Daftar Laporan</button>
      </div>
    `;
    return;
  }

  const historyItems = Array.isArray(report.history) ? report.history : [];

  container.innerHTML = `
    <div class="detail-grid">
      <article class="panel-card">
        <div class="detail-header-row">
          <div>
            <div class="detail-meta-line">
              <span class="report-id-cell">${escapeHtml(report.id)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(report.category)}</span>
              <span aria-hidden="true">·</span>
              <span class="tabular-nums">${formatDate(report.createdAt, true)}</span>
            </div>
            <h2 id="detail-title" class="page-title">${escapeHtml(report.title)}</h2>
          </div>
          <div>${renderStatusBadge(report.status)}</div>
        </div>

        <div class="detail-photo-frame">
          ${renderPhotoOrFallback(report.photo, report.title, true)}
        </div>

        <h3 class="panel-title">Deskripsi Masalah</h3>
        <p class="detail-description">${escapeHtml(report.description)}</p>

        <div class="detail-info-list">
          <div class="detail-info-row">
            <span class="detail-info-label">Lokasi Kejadian</span>
            <span class="detail-info-val">${escapeHtml(report.location)}</span>
          </div>
          <div class="detail-info-row">
            <span class="detail-info-label">Pelapor</span>
            <span class="detail-info-val">${escapeHtml(report.reporterName || 'Warga')}</span>
          </div>
          <div class="detail-info-row">
            <span class="detail-info-label">Tanggal Dibuat</span>
            <span class="detail-info-val tabular-nums">${formatDate(report.createdAt, true)}</span>
          </div>
        </div>

        <div class="admin-note-box">
          <h4 class="admin-note-title">Catatan Tindak Lanjut Admin</h4>
          <p class="admin-note-body">
            ${
              report.adminNote
                ? escapeHtml(report.adminNote)
                : 'Belum ada catatan tindak lanjut dari pengelola.'
            }
          </p>
        </div>
      </article>

      <aside class="panel-card" aria-label="Riwayat Status Laporan">
        <h3 class="panel-title">Riwayat Perubahan Status</h3>
        <p class="panel-subtitle">Jejak pembaruan penanganan laporan</p>

        <div class="history-timeline">
          ${
            historyItems.length > 0
              ? [...historyItems]
                  .reverse()
                  .map(
                    (entry) => `
                      <div class="history-item">
                        <div class="history-head">
                          ${renderStatusBadge(entry.status)}
                          <span class="history-date">${formatDate(entry.timestamp, true)}</span>
                        </div>
                        <p class="history-note">
                          <strong>${escapeHtml(entry.actor || 'Sistem')}:</strong>
                          ${escapeHtml(entry.note || 'Status diperbarui.')}
                        </p>
                      </div>
                    `
                  )
                  .join('')
              : '<p class="panel-subtitle">Belum ada riwayat perubahan status.</p>'
          }
        </div>
      </aside>
    </div>
  `;
}

function renderStatistics() {
  const total = state.reports.length;
  const done = state.reports.filter((r) => r.status === 'Selesai').length;
  const active = state.reports.filter((r) => r.status !== 'Selesai').length;
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;

  let topCategory = '-';
  if (total > 0) {
    const catCounts = CATEGORIES.map((c) => ({
      name: c,
      count: state.reports.filter((r) => r.category === c).length,
    })).sort((a, b) => b.count - a.count);
    if (catCounts[0] && catCounts[0].count > 0) {
      topCategory = catCounts[0].name;
    }
  }

  const summaryGrid = document.getElementById('stats-summary-grid');
  if (summaryGrid) {
    summaryGrid.innerHTML = `
      <article class="kpi-card">
        <div class="kpi-label">Total Laporan</div>
        <div class="kpi-value tabular-nums">${total}</div>
        <div class="kpi-hint">Akumulasi seluruh laporan</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Tingkat Penyelesaian</div>
        <div class="kpi-value kpi-success tabular-nums">${completionRate}%</div>
        <div class="kpi-hint">${done} dari ${total} laporan selesai</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Laporan Aktif</div>
        <div class="kpi-value kpi-primary tabular-nums">${active}</div>
        <div class="kpi-hint">Menunggu atau dalam penanganan</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Kategori Terbanyak</div>
        <div class="kpi-value" style="font-size: 20px; padding-top: 6px;">${escapeHtml(topCategory)}</div>
        <div class="kpi-hint">Isu fasilitas paling dominan</div>
      </article>
    `;
  }

  renderCategoryBars(document.getElementById('stats-category-chart'));
  renderStatusDonut(document.getElementById('stats-status-donut'));
  renderTimelineChart(document.getElementById('stats-timeline-chart'));
  renderLocationsBreakdown(document.getElementById('stats-locations-list'));
}

function renderStatusDonut(container) {
  if (!container) return;
  const total = state.reports.length;
  if (total === 0) {
    container.innerHTML = '<p class="panel-subtitle">Belum ada data untuk grafik status.</p>';
    return;
  }

  const series = [
    { label: 'Menunggu', color: '#F59E0B', count: state.reports.filter((r) => r.status === 'Menunggu').length },
    { label: 'Diverifikasi', color: '#2563EB', count: state.reports.filter((r) => r.status === 'Diverifikasi').length },
    { label: 'Sedang Diproses', color: '#4F46E5', count: state.reports.filter((r) => r.status === 'Sedang Diproses').length },
    { label: 'Selesai', color: '#16A34A', count: state.reports.filter((r) => r.status === 'Selesai').length },
  ];

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  const circles = series
    .map((item) => {
      if (item.count === 0) return '';
      const segmentLen = (item.count / total) * circumference;
      const dashArray = `${segmentLen} ${circumference - segmentLen}`;
      const dashOffset = -cumulativeOffset;
      cumulativeOffset += segmentLen;
      return `
        <circle
          cx="84"
          cy="84"
          r="${radius}"
          fill="transparent"
          stroke="${item.color}"
          stroke-width="22"
          stroke-dasharray="${dashArray}"
          stroke-dashoffset="${dashOffset}"
          transform="rotate(-90 84 84)"
        />
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="donut-layout">
      <div class="donut-svg-wrap">
        <svg width="168" height="168" viewBox="0 0 168 168" role="img" aria-label="Grafik donat distribusi status laporan">
          <circle cx="84" cy="84" r="${radius}" fill="transparent" stroke="var(--color-surface-subtle)" stroke-width="22" />
          ${circles}
        </svg>
        <div class="donut-center">
          <span class="donut-center-num tabular-nums">${total}</span>
          <span class="donut-center-label">Laporan</span>
        </div>
      </div>
      <div class="donut-legend">
        ${series
          .map((item) => {
            const pct = Math.round((item.count / total) * 100);
            return `
              <div class="legend-item">
                <span class="legend-left">
                  <span class="legend-swatch" style="background-color: ${item.color};"></span>
                  <span>${escapeHtml(item.label)}</span>
                </span>
                <span class="legend-count">${item.count} (${pct}%)</span>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderTimelineChart(container) {
  if (!container) return;
  if (state.reports.length === 0) {
    container.innerHTML = '<p class="panel-subtitle">Belum ada data laporan untuk tren harian.</p>';
    return;
  }

  const grouped = new Map();
  [...state.reports]
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
    .forEach((rep) => {
      const dateKey = new Date(rep.createdAt).toISOString().slice(0, 10);
      grouped.set(dateKey, (grouped.get(dateKey) || 0) + 1);
    });

  const entries = Array.from(grouped.entries()).slice(-7);
  const maxVal = Math.max(...entries.map((e) => e[1]), 1);

  container.innerHTML = `
    <div class="timeline-bars">
      ${entries
        .map(([, count]) => {
          const heightPct = Math.max(Math.round((count / maxVal) * 100), 10);
          return `
            <div class="timeline-col">
              <span class="timeline-col-count">${count}</span>
              <div class="timeline-col-bar" style="height: ${heightPct}%;"></div>
            </div>
          `;
        })
        .join('')}
    </div>
    <div class="timeline-labels">
      ${entries
        .map(([dateKey]) => {
          const d = new Date(`${dateKey}T00:00:00`);
          const label = new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short' }).format(d);
          return `<span class="timeline-label">${escapeHtml(label)}</span>`;
        })
        .join('')}
    </div>
  `;
}

function renderLocationsBreakdown(container) {
  if (!container) return;
  if (state.reports.length === 0) {
    container.innerHTML = '<p class="panel-subtitle">Belum ada lokasi yang tercatat.</p>';
    return;
  }

  const recent = [...state.reports]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  container.innerHTML = `
    <div class="locations-list">
      ${recent
        .map(
          (rep) => `
            <div class="location-row">
              <div>
                <div class="location-row-name">${escapeHtml(rep.location)}</div>
                <div class="panel-subtitle">${escapeHtml(rep.title)}</div>
              </div>
              <div class="location-row-count">${renderStatusBadge(rep.status)}</div>
            </div>
          `
        )
        .join('')}
    </div>
  `;
}

function renderAdminPanel() {
  const loginScreen = document.getElementById('admin-login-screen');
  const workspace = document.getElementById('admin-workspace');
  if (!loginScreen || !workspace) return;

  if (!state.adminSession.authenticated) {
    loginScreen.classList.remove('hidden');
    workspace.classList.add('hidden');
    return;
  }

  loginScreen.classList.add('hidden');
  workspace.classList.remove('hidden');

  const container = document.getElementById('admin-reports-container');
  if (!container) return;

  const query = state.adminFilters.search.trim().toLowerCase();
  const statusFilter = state.adminFilters.status;

  const items = state.reports
    .filter((rep) => {
      const matchQuery =
        !query ||
        rep.id.toLowerCase().includes(query) ||
        rep.title.toLowerCase().includes(query) ||
        rep.location.toLowerCase().includes(query);
      const matchStatus = statusFilter === 'all' || rep.status === statusFilter;
      return matchQuery && matchStatus;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (state.reports.length === 0) {
    container.innerHTML = renderEmptyReportsHtml(
      'Tidak ada laporan untuk dikelola',
      'Belum ada laporan masuk di penyimpanan lokal.'
    );
    return;
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3 class="empty-state-title">Tidak ditemukan laporan yang sesuai</h3>
        <p class="empty-state-desc">Coba ubah kata kunci pencarian atau pilih status lain.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Laporan</th>
            <th>Tanggal &amp; Status</th>
            <th>Ubah Status &amp; Catatan Tindak Lanjut</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${items
            .map(
              (rep) => `
                <tr data-admin-row="${escapeHtml(rep.id)}">
                  <td>
                    <div class="report-id-cell">${escapeHtml(rep.id)} · ${escapeHtml(rep.category)}</div>
                    <div class="report-title-cell">${escapeHtml(rep.title)}</div>
                    <div class="panel-subtitle">${escapeHtml(rep.location)}</div>
                  </td>
                  <td>
                    <div class="report-date-cell" style="margin-bottom: 6px;">${formatDate(rep.createdAt)}</div>
                    ${renderStatusBadge(rep.status)}
                  </td>
                  <td>
                    <div class="admin-action-stack">
                      <select class="form-select admin-status-select" data-admin-status="${escapeHtml(rep.id)}" aria-label="Status laporan ${escapeHtml(rep.id)}">
                        ${STATUSES.map(
                          (st) =>
                            `<option value="${escapeHtml(st)}" ${rep.status === st ? 'selected' : ''}>${escapeHtml(st)}</option>`
                        ).join('')}
                      </select>
                      <input
                        type="text"
                        class="form-input admin-note-input"
                        data-admin-note="${escapeHtml(rep.id)}"
                        value="${escapeHtml(rep.adminNote || '')}"
                        placeholder="Catatan tindak lanjut admin..."
                        aria-label="Catatan tindak lanjut untuk ${escapeHtml(rep.id)}"
                      />
                    </div>
                  </td>
                  <td>
                    <div class="admin-row-buttons">
                      <button type="button" class="btn btn-primary btn-sm" data-admin-save="${escapeHtml(rep.id)}">
                        Simpan
                      </button>
                      <button type="button" class="btn btn-secondary btn-sm" data-open-detail="${escapeHtml(rep.id)}">
                        Detail
                      </button>
                      <button type="button" class="btn btn-danger-outline btn-sm" data-admin-delete="${escapeHtml(rep.id)}">
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function handleAdminLogin(event) {
  event.preventDefault();
  const username = document.getElementById('admin-username').value.trim();
  const password = document.getElementById('admin-password').value;
  const errorEl = document.getElementById('admin-login-error');

  if (!username || !password) {
    errorEl.textContent = 'Username dan kata sandi wajib diisi.';
    return;
  }

  if (username !== DEMO_ADMIN_CRED.username || password !== DEMO_ADMIN_CRED.password) {
    errorEl.textContent = 'Username atau kata sandi demo tidak sesuai.';
    return;
  }

  errorEl.textContent = '';
  state.adminSession = {
    authenticated: true,
    username,
    loginAt: new Date().toISOString(),
  };
  saveAdminSession();
  renderHeaderProfile();
  renderAdminPanel();
  showToast('Login Admin Berhasil', 'Anda sekarang masuk ke Panel Admin Demo.', 'success');
}

function handleAdminLogout() {
  state.adminSession = { authenticated: false, username: '', loginAt: '' };
  saveAdminSession();
  renderHeaderProfile();
  renderAdminPanel();
  showToast('Sesi Admin Berakhir', 'Anda telah keluar dari Panel Admin.', 'info');
}

function handleAdminSaveRow(reportId) {
  const report = state.reports.find((r) => r.id === reportId);
  if (!report) return;

  const statusSelect = document.querySelector(`[data-admin-status="${CSS.escape(reportId)}"]`);
  const noteInput = document.querySelector(`[data-admin-note="${CSS.escape(reportId)}"]`);
  if (!statusSelect || !noteInput) return;

  const newStatus = statusSelect.value;
  const newNote = noteInput.value.trim();

  if (!STATUSES.includes(newStatus)) return;

  const statusChanged = report.status !== newStatus;
  const noteChanged = (report.adminNote || '') !== newNote;

  if (!statusChanged && !noteChanged) {
    showToast('Tidak Ada Perubahan', `Data laporan ${reportId} sudah sesuai.`, 'info');
    return;
  }

  report.status = newStatus;
  report.adminNote = newNote;
  if (!Array.isArray(report.history)) report.history = [];

  report.history.push({
    status: newStatus,
    timestamp: new Date().toISOString(),
    actor: 'Admin Pengelola',
    note: newNote || (statusChanged ? `Status diubah menjadi ${newStatus}.` : 'Catatan tindak lanjut diperbarui.'),
  });

  if (saveReports()) {
    renderAdminPanel();
    showToast('Laporan Diperbarui', `Perubahan pada ${reportId} berhasil disimpan.`, 'success');
  }
}

function openDeleteConfirm(reportId) {
  const report = state.reports.find((r) => r.id === reportId);
  if (!report) return;
  state.pendingDeleteId = reportId;
  const msgEl = document.getElementById('confirm-modal-message');
  if (msgEl) {
    msgEl.textContent = `Apakah Anda yakin ingin menghapus laporan "${report.title}" (${report.id})? Tindakan ini tidak dapat dibatalkan.`;
  }
  document.getElementById('confirm-modal')?.classList.remove('hidden');
  document.getElementById('confirm-accept-btn')?.focus();
}

function closeDeleteConfirm() {
  state.pendingDeleteId = null;
  document.getElementById('confirm-modal')?.classList.add('hidden');
}

function confirmDeleteReport() {
  if (!state.pendingDeleteId) return;
  const targetId = state.pendingDeleteId;
  state.reports = state.reports.filter((r) => r.id !== targetId);
  saveReports();
  closeDeleteConfirm();
  renderAdminPanel();
  showToast('Laporan Dihapus', `Laporan ${targetId} telah dihapus secara permanen.`, 'success');
}

function renderSettings() {
  const nameInput = document.getElementById('setting-name');
  const emailInput = document.getElementById('setting-email');
  const neighborhoodInput = document.getElementById('setting-neighborhood');

  if (nameInput) nameInput.value = state.profile.name || '';
  if (emailInput) emailInput.value = state.profile.email || '';
  if (neighborhoodInput) neighborhoodInput.value = state.profile.neighborhood || '';

  const avatarPreview = document.getElementById('settings-avatar-preview');
  const namePreview = document.getElementById('settings-name-preview');
  const metaPreview = document.getElementById('settings-meta-preview');

  const activeName = state.profile.isLoggedIn ? state.profile.name : 'Tamu (Belum Masuk)';
  if (avatarPreview) avatarPreview.textContent = getInitials(activeName);
  if (namePreview) namePreview.textContent = activeName;
  if (metaPreview) {
    const areaText = state.profile.neighborhood || 'Wilayah belum diatur';
    metaPreview.textContent = `${state.profile.isLoggedIn ? 'Pengguna Demo' : 'Mode Tamu'} · ${areaText}`;
  }

  const userStatusEl = document.getElementById('session-user-status');
  const adminStatusEl = document.getElementById('session-admin-status');
  const logoutBtn = document.getElementById('demo-logout-btn');
  const loginAgainBtn = document.getElementById('demo-login-again-btn');

  if (userStatusEl) userStatusEl.textContent = state.profile.isLoggedIn ? 'Aktif' : 'Keluar (Mode Tamu)';
  if (adminStatusEl) adminStatusEl.textContent = state.adminSession.authenticated ? 'Aktif' : 'Tidak Aktif';

  logoutBtn?.classList.toggle('hidden', !state.profile.isLoggedIn && !state.adminSession.authenticated);
  loginAgainBtn?.classList.toggle('hidden', state.profile.isLoggedIn);
}

function handleSettingsSubmit(event) {
  event.preventDefault();
  const nameErr = document.getElementById('error-setting-name');
  const emailErr = document.getElementById('error-setting-email');
  nameErr.textContent = '';
  emailErr.textContent = '';

  const name = document.getElementById('setting-name').value.trim();
  const email = document.getElementById('setting-email').value.trim();
  const neighborhood = document.getElementById('setting-neighborhood').value.trim();

  if (name.length < 2) {
    nameErr.textContent = 'Nama pengguna minimal 2 karakter.';
    return;
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailErr.textContent = 'Format email tidak valid.';
    return;
  }

  state.profile = {
    name,
    email,
    neighborhood,
    isLoggedIn: true,
  };
  saveProfile();
  renderHeaderProfile();
  renderSettings();
  showToast('Pengaturan Disimpan', 'Profil pengguna berhasil diperbarui.', 'success');
}

function handleDemoLogout() {
  state.profile.isLoggedIn = false;
  state.adminSession = { authenticated: false, username: '', loginAt: '' };
  saveProfile();
  saveAdminSession();
  renderHeaderProfile();
  renderSettings();
  showToast('Logout Demo Berhasil', 'Sesi pengguna dan admin demo telah diakhiri.', 'info');
}

function handleDemoLoginAgain() {
  state.profile.isLoggedIn = true;
  if (!state.profile.name) state.profile.name = DEFAULT_PROFILE.name;
  saveProfile();
  renderHeaderProfile();
  renderSettings();
  showToast('Sesi Demo Aktif', `Selamat datang kembali, ${state.profile.name}.`, 'success');
}

function openLightbox(src, caption) {
  if (!isSafeImageSrc(src)) return;
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  if (img) img.src = src;
  if (cap) cap.textContent = caption || '';
  document.getElementById('lightbox-modal')?.classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightbox-modal')?.classList.add('hidden');
  const img = document.getElementById('lightbox-img');
  if (img) img.src = '';
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const navBtn = event.target.closest('[data-route], [data-nav]');
    if (navBtn) {
      event.preventDefault();
      const targetRoute = navBtn.dataset.route || navBtn.dataset.nav;
      navigateTo(targetRoute);
      return;
    }

    const detailTrigger = event.target.closest('[data-open-detail]');
    if (detailTrigger) {
      const reportId = detailTrigger.dataset.openDetail;
      navigateTo('detail-laporan', reportId);
      return;
    }

    const lightboxTrigger = event.target.closest('[data-lightbox-src]');
    if (lightboxTrigger) {
      openLightbox(lightboxTrigger.dataset.lightboxSrc, lightboxTrigger.dataset.lightboxCaption);
      return;
    }

    const adminSaveBtn = event.target.closest('[data-admin-save]');
    if (adminSaveBtn) {
      handleAdminSaveRow(adminSaveBtn.dataset.adminSave);
      return;
    }

    const adminDeleteBtn = event.target.closest('[data-admin-delete]');
    if (adminDeleteBtn) {
      openDeleteConfirm(adminDeleteBtn.dataset.adminDelete);
      return;
    }

    if (event.target.id === 'empty-reset-filter-btn') {
      resetListFilters();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      const detailTrigger = event.target.closest('[data-open-detail]');
      if (detailTrigger && !event.target.closest('button')) {
        event.preventDefault();
        navigateTo('detail-laporan', detailTrigger.dataset.openDetail);
      }
    }

    if (event.key === 'Escape') {
      closeDeleteConfirm();
      closeLightbox();
      closeMobileSidebar();
    }
  });

  document.getElementById('sidebar-toggle-btn')?.addEventListener('click', openMobileSidebar);
  document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);

  document.getElementById('header-create-btn')?.addEventListener('click', () => navigateTo('buat-laporan'));
  document.getElementById('header-profile-btn')?.addEventListener('click', () => navigateTo('pengaturan'));

  document.getElementById('detail-back-btn')?.addEventListener('click', () => {
    navigateTo(state.previousRoute || 'daftar-laporan');
  });

  const createForm = document.getElementById('create-report-form');
  createForm?.addEventListener('submit', handleCreateReportSubmit);

  document.getElementById('reset-form-btn')?.addEventListener('click', () => {
    createForm?.reset();
    clearFormErrors();
    clearUploadedPhoto();
    document.getElementById('desc-char-count').textContent = '0 / 1000 karakter';
    updateCreateDateDisplay();
  });

  const descTextarea = document.getElementById('report-description');
  descTextarea?.addEventListener('input', () => {
    const countEl = document.getElementById('desc-char-count');
    if (countEl) {
      countEl.textContent = `${descTextarea.value.length} / 1000 karakter`;
    }
  });

  const photoInput = document.getElementById('report-photo');
  const dropzone = document.getElementById('photo-dropzone');

  photoInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) handlePhotoFileSelect(file);
  });

  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone?.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
  });

  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    const file = e.dataTransfer?.files?.[0];
    if (file) handlePhotoFileSelect(file);
  });

  document.getElementById('remove-photo-btn')?.addEventListener('click', clearUploadedPhoto);

  document.getElementById('filter-search')?.addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    renderReportsList();
  });

  document.getElementById('filter-category')?.addEventListener('change', (e) => {
    state.filters.category = e.target.value;
    renderReportsList();
  });

  document.getElementById('filter-status')?.addEventListener('change', (e) => {
    state.filters.status = e.target.value;
    renderReportsList();
  });

  document.getElementById('filter-sort')?.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    renderReportsList();
  });

  document.getElementById('clear-filters-btn')?.addEventListener('click', resetListFilters);

  document.getElementById('view-mode-table')?.addEventListener('click', () => setListViewMode('table'));
  document.getElementById('view-mode-cards')?.addEventListener('click', () => setListViewMode('cards'));

  document.getElementById('fill-demo-admin-btn')?.addEventListener('click', () => {
    document.getElementById('admin-username').value = DEMO_ADMIN_CRED.username;
    document.getElementById('admin-password').value = DEMO_ADMIN_CRED.password;
    document.getElementById('admin-login-error').textContent = '';
  });

  document.getElementById('admin-login-form')?.addEventListener('submit', handleAdminLogin);
  document.getElementById('admin-logout-btn')?.addEventListener('click', handleAdminLogout);

  document.getElementById('admin-search')?.addEventListener('input', (e) => {
    state.adminFilters.search = e.target.value;
    renderAdminPanel();
  });

  document.getElementById('admin-filter-status')?.addEventListener('change', (e) => {
    state.adminFilters.status = e.target.value;
    renderAdminPanel();
  });

  document.getElementById('settings-form')?.addEventListener('submit', handleSettingsSubmit);
  document.getElementById('demo-logout-btn')?.addEventListener('click', handleDemoLogout);
  document.getElementById('demo-login-again-btn')?.addEventListener('click', handleDemoLoginAgain);

  document.getElementById('theme-toggle-btn')?.addEventListener('click', toggleTheme);
  document.getElementById('theme-light-btn')?.addEventListener('click', () => setTheme('light'));
  document.getElementById('theme-dark-btn')?.addEventListener('click', () => setTheme('dark'));

  document.getElementById('confirm-cancel-btn')?.addEventListener('click', closeDeleteConfirm);
  document.getElementById('confirm-accept-btn')?.addEventListener('click', confirmDeleteReport);
  document.getElementById('confirm-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'confirm-modal') closeDeleteConfirm();
  });

  document.getElementById('lightbox-close-btn')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox-modal') closeLightbox();
  });
}

function resetListFilters() {
  state.filters.search = '';
  state.filters.category = 'all';
  state.filters.status = 'all';
  state.filters.sort = 'newest';

  const searchEl = document.getElementById('filter-search');
  const catEl = document.getElementById('filter-category');
  const statusEl = document.getElementById('filter-status');
  const sortEl = document.getElementById('filter-sort');

  if (searchEl) searchEl.value = '';
  if (catEl) catEl.value = 'all';
  if (statusEl) statusEl.value = 'all';
  if (sortEl) sortEl.value = 'newest';

  renderReportsList();
}

function setListViewMode(mode) {
  state.filters.viewMode = mode;
  document.getElementById('view-mode-table')?.classList.toggle('active', mode === 'table');
  document.getElementById('view-mode-cards')?.classList.toggle('active', mode === 'cards');
  renderReportsList();
}

function initApp() {
  loadStorage();
  applyTheme(state.theme);
  bindEvents();
  updateCreateDateDisplay();
  navigateTo('dashboard');
}

document.addEventListener('DOMContentLoaded', initApp);
