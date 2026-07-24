/* =============================================
   SarkariSeva — App Logic
   ============================================= */

let allJobs = [];
let filteredJobs = [];
let pendingUrl = '';

// ── INIT ──────────────────────────────────────
async function init() {
  try {
    const res = await fetch('/api/jobs');
    allJobs = await res.json();
    filteredJobs = [...allJobs];
    updateStats();
    renderJobs(filteredJobs);
  } catch (e) {
    console.error('Failed to load jobs:', e);
  }
}

// ── STATS ─────────────────────────────────────
function updateStats() {
  const total = allJobs.reduce((s, j) => s + (j.vacancies || 0), 0);
  document.getElementById('totalVacancies').textContent = total.toLocaleString('en-IN');
  document.getElementById('totalJobs').textContent = allJobs.length;
}

// ── RENDER ────────────────────────────────────
function renderJobs(jobs) {
  const grid = document.getElementById('jobGrid');
  const noResults = document.getElementById('noResults');
  const count = document.getElementById('resultsCount');

  if (jobs.length === 0) {
    grid.innerHTML = '';
    noResults.classList.remove('hidden');
    count.textContent = 'No jobs found';
    return;
  }

  noResults.classList.add('hidden');
  count.textContent = `Showing ${jobs.length} of ${allJobs.length} job${jobs.length !== 1 ? 's' : ''}`;

  grid.innerHTML = jobs.map((job, i) => buildCard(job, i)).join('');

  // Stagger animation
  document.querySelectorAll('.job-card').forEach((c, i) => {
    c.style.animationDelay = `${i * 0.05}s`;
  });
}

function buildCard(job, idx) {
  const sectorClass = {
    'Banking': 'sector-banking',
    'Railways': 'sector-railways',
    'Central Government': 'sector-central',
    'State Government': 'sector-state',
    'Defence': 'sector-defence'
  }[job.sector] || 'sector-central';

  const { startStr, lastStr, lastClass, deadlineTag } = formatDates(job.startDate, job.lastDate);

  return `
    <div class="job-card" style="animation-delay:${idx * 0.05}s">
      <div class="card-top">
        <span class="card-sector ${sectorClass}">${job.sector}</span>
        <span class="card-vacancies">&#9675; ${job.vacancies?.toLocaleString('en-IN') || 'N/A'} Posts</span>
      </div>

      <div>
        <div class="card-title">${job.title}</div>
        <div class="card-org">${job.organization}</div>
      </div>

      <hr class="card-divider"/>

      <div class="card-field">
        <span class="field-label">Eligibility</span>
        <span class="field-value">${job.eligibility}</span>
      </div>

      <div class="card-dates">
        <div class="date-block">
          <span class="field-label">Start Date</span>
          <span class="date-val">${startStr}</span>
        </div>
        <div class="date-block">
          <span class="field-label">Last Date</span>
          <span class="date-val ${lastClass}">${lastStr}</span>
        </div>
      </div>

      <div class="card-actions">
        <button class="btn-apply" onclick="openModal('${job.applyLink}', '${escapeAttr(job.title)}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          Apply on Official Site
        </button>
        ${deadlineTag}
      </div>
    </div>
  `;
}

function formatDates(start, last) {
  const today = new Date();
  today.setHours(0,0,0,0);

  let startStr = 'Check Official Site';
  let lastStr  = 'Check Official Site';
  let lastClass = '';
  let deadlineTag = '';

  if (start) {
    const d = new Date(start);
    startStr = d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
  }

  if (last) {
    const d = new Date(last);
    d.setHours(0,0,0,0);
    lastStr = d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
    const diff = Math.ceil((d - today) / (1000 * 60 * 60 * 24));

    if (diff < 0) {
      lastClass = '';
      deadlineTag = `<div class="deadline-tag deadline-urgent">⚠ Application Closed</div>`;
    } else if (diff <= 5) {
      lastClass = 'urgent';
      deadlineTag = `<div class="deadline-tag deadline-urgent">🔴 Only ${diff} day${diff!==1?'s':''} left!</div>`;
    } else if (diff <= 15) {
      lastClass = 'soon';
      deadlineTag = `<div class="deadline-tag deadline-soon">⏳ ${diff} days remaining</div>`;
    } else {
      deadlineTag = `<div class="deadline-tag deadline-ok">${diff} days remaining</div>`;
    }
  }

  return { startStr, lastStr, lastClass, deadlineTag };
}

function escapeAttr(str) {
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// ── SEARCH & FILTER ───────────────────────────
function applyFilters() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const qual  = document.getElementById('qualFilter').value;
  const sector = document.getElementById('sectorFilter').value;

  filteredJobs = allJobs.filter(job => {
    // Keyword match
    const searchable = [
      job.title, job.organization, job.sector,
      job.qualification, job.eligibility,
      ...(job.tags || [])
    ].join(' ').toLowerCase();

    const keywordOk = !query || searchable.includes(query);

    // Qualification filter
    const qualOk = !qual || job.qualification === qual;

    // Sector filter
    const sectorOk = !sector || job.sector === sector;

    return keywordOk && qualOk && sectorOk;
  });

  renderJobs(filteredJobs);
}

// ── MODAL ─────────────────────────────────────
function openModal(url, title) {
  pendingUrl = url;
  document.getElementById('modalMsg').textContent =
    `You are about to visit the official portal to apply for "${title}". This is a verified government link.`;
  document.getElementById('modalUrl').textContent = url;
  document.getElementById('applyModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('applyModal').classList.add('hidden');
  pendingUrl = '';
}

// ── EVENT LISTENERS ───────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  init();

  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearBtn');

  searchInput.addEventListener('input', () => {
    clearBtn.classList.toggle('visible', searchInput.value.length > 0);
    applyFilters();
  });

  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') applyFilters();
  });

  document.getElementById('searchBtn').addEventListener('click', applyFilters);

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.classList.remove('visible');
    applyFilters();
    searchInput.focus();
  });

  document.getElementById('qualFilter').addEventListener('change', applyFilters);
  document.getElementById('sectorFilter').addEventListener('change', applyFilters);

  document.getElementById('resetBtn').addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.classList.remove('visible');
    document.getElementById('qualFilter').value = '';
    document.getElementById('sectorFilter').value = '';
    filteredJobs = [...allJobs];
    renderJobs(filteredJobs);
  });

  // Quick tags
  document.querySelectorAll('.qtag').forEach(btn => {
    btn.addEventListener('click', () => {
      searchInput.value = btn.dataset.q;
      clearBtn.classList.add('visible');
      applyFilters();
      document.querySelector('.listings-section').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Modal
  document.getElementById('modalCancel').addEventListener('click', closeModal);
  document.getElementById('applyModal').addEventListener('click', e => {
    if (e.target === document.getElementById('applyModal')) closeModal();
  });
  document.getElementById('modalConfirm').addEventListener('click', () => {
    if (pendingUrl) window.open(pendingUrl, '_blank', 'noopener,noreferrer');
    closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
});
