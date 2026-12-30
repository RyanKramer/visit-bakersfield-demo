import { ATTRACTIONS, EVENTS, VENUES_AND_HOTELS, ITINERARY_PRESETS, I18N } from './data.js';

const state = {
  lang: 'en',
  activeCat: 'all',
  search: '',
  activeEventCat: 'all',
  activeSeason: 'all',
  activeVenueType: 'all',
  itinerary: [...ITINERARY_PRESETS.basque.items.map(i => ({ ...i }))],
  activePreset: 'basque'
};

const announcer = document.getElementById('live-announcer');
function announce(msg) {
  if (!announcer) return;
  announcer.textContent = '';
  requestAnimationFrame(() => { announcer.textContent = msg; });
}

function isInItinerary(id) {
  return state.itinerary.some(item => item.id === id);
}

function updateNavCount() {
  const el = document.getElementById('nav-itin-count');
  if (el) el.textContent = String(state.itinerary.length);
}

/* 1. Render Attractions */
function renderAttractions() {
  const grid = document.getElementById('attractions-grid');
  const countBadge = document.getElementById('explore-count');
  const q = state.search.trim().toLowerCase();

  const filtered = ATTRACTIONS.filter(item => {
    const catOk = state.activeCat === 'all' || item.category === state.activeCat;
    const text = (item.name + ' ' + item.categoryLabel + ' ' + item.neighborhood + ' ' + item.summary + ' ' + item.highlights.join(' ')).toLowerCase();
    const searchOk = !q || text.includes(q);
    return catOk && searchOk;
  });

  countBadge.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'experience' : 'experiences'}`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-muted);">No Bakersfield experiences matched "${q}". Try clearing the search or choosing another category.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const added = isInItinerary(item.id);
    return `
      <article class="card">
        <div class="card-top">
          <span class="tag">${item.categoryLabel}</span>
          <span class="price-badge">${item.price} · ${item.duration}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="card-meta">${item.neighborhood} · ${item.hours}</p>
        <p class="card-desc">${item.summary}</p>
        <ul class="pill-list" aria-label="Highlights">
          ${item.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
        <p class="a11y-note"><strong>Accessibility:</strong> ${item.accessibility}</p>
        <div class="card-actions">
          <button type="button" class="add-btn" data-toggle-itin="${item.id}" aria-pressed="${added}">
            ${added ? 'Added to Weekend Itinerary (Remove)' : '+ Add to Weekend Itinerary'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-toggle-itin]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-toggle-itin');
      const attr = ATTRACTIONS.find(a => a.id === id);
      if (!attr) return;
      if (isInItinerary(id)) {
        state.itinerary = state.itinerary.filter(x => x.id !== id);
        announce(`Removed ${attr.name} from your weekend itinerary.`);
      } else {
        state.itinerary.push({ id: attr.id, day: attr.defaultDay });
        announce(`Added ${attr.name} to ${attr.defaultDay} of your weekend itinerary.`);
      }
      state.activePreset = '';
      syncPresetButtons();
      renderAttractions();
      renderItinerary();
    });
  });
}

/* 2. Render Itinerary Builder */
function renderItinerary() {
  updateNavCount();
  const days = ['Day 1', 'Day 2', 'Day 3'];
  days.forEach((day, idx) => {
    const listEl = document.getElementById(`list-day${idx + 1}`);
    const countEl = document.getElementById(`count-day${idx + 1}`);
    const dayItems = state.itinerary.filter(x => x.day === day);
    countEl.textContent = `${dayItems.length} ${dayItems.length === 1 ? 'stop' : 'stops'}`;

    if (dayItems.length === 0) {
      listEl.innerHTML = `<li class="empty-day">No stops planned for ${day} yet. Add experiences above or load a curated weekend.</li>`;
      return;
    }

    listEl.innerHTML = dayItems.map(entry => {
      const attr = ATTRACTIONS.find(a => a.id === entry.id);
      if (!attr) return '';
      return `
        <li class="itin-item">
          <div class="itin-item-head">
            <div>
              <strong>${attr.name}</strong>
              <div style="font-size:0.8rem;color:var(--ink-muted);">${attr.categoryLabel} · ${attr.duration}</div>
            </div>
          </div>
          <div class="itin-item-controls">
            <label for="move-${attr.id}" class="sr-only">Move ${attr.name} to another day</label>
            <select id="move-${attr.id}" class="itin-day-select" data-move-id="${attr.id}">
              ${days.map(d => `<option value="${d}" ${d === entry.day ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
            <button type="button" class="remove-btn" data-remove-id="${attr.id}" aria-label="Remove ${attr.name} from itinerary">Remove</button>
          </div>
        </li>
      `;
    }).join('');
  });

  document.querySelectorAll('[data-move-id]').forEach(sel => {
    sel.addEventListener('change', () => {
      const id = sel.getAttribute('data-move-id');
      const item = state.itinerary.find(x => x.id === id);
      if (item) {
        item.day = sel.value;
        const attr = ATTRACTIONS.find(a => a.id === id);
        announce(`Moved ${attr ? attr.name : 'stop'} to ${sel.value}.`);
        renderItinerary();
      }
    });
  });

  document.querySelectorAll('[data-remove-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove-id');
      const attr = ATTRACTIONS.find(a => a.id === id);
      state.itinerary = state.itinerary.filter(x => x.id !== id);
      announce(`Removed ${attr ? attr.name : 'stop'} from your itinerary.`);
      renderAttractions();
      renderItinerary();
    });
  });
}

function syncPresetButtons() {
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('data-preset') === state.activePreset));
  });
}

/* 3. Render Events */
function renderEvents() {
  const grid = document.getElementById('events-grid');
  const countEl = document.getElementById('events-count');
  const filtered = EVENTS.filter(ev => {
    const catOk = state.activeEventCat === 'all' || ev.category === state.activeEventCat;
    const seasonOk = state.activeSeason === 'all' || ev.season === state.activeSeason;
    return catOk && seasonOk;
  });

  countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'event' : 'events'}`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--ink-muted);">No events match those filters. Try selecting All 2027 Seasons or All Events.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(ev => `
    <article class="event-card">
      <div class="event-date-box">
        <strong>${ev.date}</strong>
        <span>${ev.time}</span>
      </div>
      <div class="event-body">
        <span class="tag">${ev.categoryLabel}</span>
        <h3>${ev.title}</h3>
        <p class="card-meta">${ev.venue} · ${ev.price}</p>
        <p>${ev.summary}</p>
      </div>
    </article>
  `).join('');
}

/* 4. Render Venues & Hotels */
function renderVenues() {
  const grid = document.getElementById('venues-grid');
  const filtered = VENUES_AND_HOTELS.filter(v => state.activeVenueType === 'all' || v.type === state.activeVenueType);

  grid.innerHTML = filtered.map(v => `
    <article class="card">
      <div class="card-top">
        <span class="tag tag-indigo">${v.typeLabel}</span>
      </div>
      <h3>${v.name}</h3>
      <p class="card-meta"><strong>${v.capacity}</strong><br>${v.location}</p>
      <p class="card-desc">${v.summary}</p>
      <ul class="pill-list" aria-label="Venue features">
        ${v.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </article>
  `).join('');
}

/* 5. Language & Accessibility Controls */
function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!dict[key]) return;
    if (key === 'heroTitle') {
      const parts = dict[key].match(/[^.!?]+[.!?]?/g) || [dict[key]];
      el.innerHTML = parts.map(p => `<span class="h1-line">${p.trim()}</span>`).join(' ');
    } else {
      el.textContent = dict[key];
    }
  });
  const btn = document.getElementById('btn-lang');
  btn.textContent = lang === 'en' ? 'Español' : 'English';
  btn.setAttribute('aria-pressed', String(lang === 'es'));
  announce(lang === 'es' ? 'Idioma cambiado a Español.' : 'Language switched to English.');
}

document.getElementById('btn-lang').addEventListener('click', () => {
  applyLanguage(state.lang === 'en' ? 'es' : 'en');
});

document.getElementById('btn-contrast').addEventListener('click', (e) => {
  const active = document.documentElement.classList.toggle('high-contrast');
  e.currentTarget.setAttribute('aria-pressed', String(active));
  announce(active ? 'High contrast mode enabled.' : 'High contrast mode disabled.');
});

document.getElementById('btn-textsize').addEventListener('click', (e) => {
  const active = document.documentElement.classList.toggle('large-text');
  e.currentTarget.setAttribute('aria-pressed', String(active));
  announce(active ? 'Larger text size enabled.' : 'Standard text size restored.');
});

/* Move display & language controls into the mobile drawer */
const a11yControls = document.querySelector('.a11y-controls');
const utilityInner = document.querySelector('.utility-inner');
const drawerTools = document.getElementById('drawer-tools');
const mobileHeaderMq = window.matchMedia('(max-width: 767px)');
function placeA11yControls() {
  if (!a11yControls || !utilityInner || !drawerTools) return;
  if (mobileHeaderMq.matches) {
    if (a11yControls.parentElement !== drawerTools) drawerTools.appendChild(a11yControls);
  } else if (a11yControls.parentElement !== utilityInner) {
    utilityInner.appendChild(a11yControls);
  }
}
placeA11yControls();
mobileHeaderMq.addEventListener('change', placeA11yControls);

/* Mobile menu */
const menuBtn = document.getElementById('mobile-menu-btn');
const mainNav = document.getElementById('main-nav');
function setMenu(open) {
  mainNav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  const label = menuBtn.querySelector('.menu-label');
  if (label) label.textContent = open ? 'Close' : 'Menu';
  menuBtn.classList.toggle('is-open', open);
}
menuBtn.addEventListener('click', () => {
  setMenu(!mainNav.classList.contains('open'));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mainNav.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    setMenu(false);
  });
});

/* Category filter wiring */
document.querySelectorAll('#category-filters .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    state.activeCat = btn.getAttribute('data-cat');
    document.querySelectorAll('#category-filters .chip').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    renderAttractions();
    announce(`Filtered experiences to ${btn.textContent}.`);
  });
});

document.getElementById('explore-search').addEventListener('input', (e) => {
  state.search = e.target.value;
  renderAttractions();
});

/* Preset & Itinerary controls */
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-preset');
    const preset = ITINERARY_PRESETS[key];
    if (!preset) return;
    state.activePreset = key;
    state.itinerary = preset.items.map(i => ({ ...i }));
    syncPresetButtons();
    renderAttractions();
    renderItinerary();
    announce(`Loaded curated weekend itinerary: ${preset.label}.`);
  });
});

document.getElementById('btn-clear-itin').addEventListener('click', () => {
  state.itinerary = [];
  state.activePreset = '';
  syncPresetButtons();
  renderAttractions();
  renderItinerary();
  announce('Cleared all stops from your weekend itinerary.');
});

document.getElementById('btn-print-itin').addEventListener('click', () => {
  window.print();
});

/* Event filters */
document.querySelectorAll('#event-cat-filters .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    state.activeEventCat = btn.getAttribute('data-ecat');
    document.querySelectorAll('#event-cat-filters .chip').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    renderEvents();
    announce(`Filtered events to ${btn.textContent}.`);
  });
});

document.getElementById('event-season-select').addEventListener('change', (e) => {
  state.activeSeason = e.target.value;
  renderEvents();
});

/* Venue filters */
document.querySelectorAll('#venue-filters .chip').forEach(btn => {
  btn.addEventListener('click', () => {
    state.activeVenueType = btn.getAttribute('data-vtype');
    document.querySelectorAll('#venue-filters .chip').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    renderVenues();
    announce(`Filtered venues to ${btn.textContent}.`);
  });
});

/* CVB RFP Inquiry Demo Form */
document.getElementById('cvb-rfp-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const org = document.getElementById('rfp-org').value.trim();
  const type = document.getElementById('rfp-type').value;
  const rooms = document.getElementById('rfp-rooms').value;
  const email = document.getElementById('rfp-email').value.trim();
  const statusEl = document.getElementById('rfp-form-status');

  statusEl.hidden = false;
  if (!org || !email || !email.includes('@')) {
    statusEl.className = 'form-status err';
    statusEl.textContent = 'Please enter an organization name and a valid planner email address.';
    return;
  }

  statusEl.className = 'form-status ok';
  statusEl.textContent = `Prototype confirmation: "${org}" (${type}, ${rooms} peak room nights) would route directly to Visit Bakersfield Group Sales and send a confirmation copy to ${email}.`;
  announce('Prototype group inquiry validated.');
});

/* Initial render */
renderAttractions();
renderItinerary();
renderEvents();
renderVenues();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
