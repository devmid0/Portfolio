// Interactive App Walkthroughs & Practical Choices (P01 - P03)

import { sound } from './sound.js';

const PRINCIPLES = [
  {
    id: 'P01',
    title: 'Offline-first on mobile',
    summary: 'Apps should feel instant on spotty mobile data. Save and read data locally on the phone first, then sync when the connection is stable.',
    question: 'Why store a 110 MB Quran database inside Mehrab instead of streaming pages?',
    approach: 'Keep the full Mushaf data on the device inside the Android WebView / local cache so page turns, search, and ayah highlights work with zero internet.',
    alternatives: 'Streaming pages on demand keeps the initial download smaller, but stops working on the metro, during travel, or on weak mobile bundles.',
    tradeoff: 'The first download is larger (about 110 MB), which is worth it for reliable instant offline reading.',
    target: 'mehrab',
    linkText: 'Try Mehrab offline reader'
  },
  {
    id: 'P02',
    title: 'Lightweight, fast web apps',
    summary: 'Fewer heavy packages mean faster loads, simpler hosting, and fewer things that can break during updates.',
    question: 'Why build CenterPro and Nabd360 CRM on standard Node.js and SQLite?',
    approach: 'Use built-in Node.js modules (http, sqlite, crypto, fs, test) and Cloudflare Workers SQLite, backed by automated tests on the main workflows.',
    alternatives: 'Large framework stacks help scaffold boilerplate quickly, but add frequent upgrade friction and heavier setup for self-hosted centers.',
    tradeoff: 'Writing small helper functions takes a bit more care upfront, but keeps both apps fast and simple to run.',
    target: 'centerpro',
    linkText: 'Inspect CenterPro & Nabd360'
  },
  {
    id: 'P03',
    title: 'Schedule ahead instead of live posting',
    summary: 'Automated tasks occasionally hit network hiccups. Keeping a buffer of pre-scheduled posts prevents gaps in daily publishing.',
    question: 'What happens if a video render or Meta Graph API call fails?',
    approach: 'Sadqa Bot keeps a rolling 28-day buffer of 112 pre-scheduled posts, refilled each day from a repository archive as earlier slots go live.',
    alternatives: 'Rendering and posting right at publish time leaves no room to recover from API timeouts or rate limits.',
    tradeoff: 'Queue tracking takes a little extra setup, but the Facebook page stays consistent even if a run pauses for days.',
    target: 'sadqa',
    linkText: 'Run Sadqa Bot buffer preview'
  }
];

export function initCaseStudies(showToast, onJumpToLab) {
  const listEl = document.getElementById('flagship-list');
  const principlesEl = document.getElementById('principles-list');
  if (!listEl || !principlesEl) return;

  listEl.innerHTML = `
    <!-- WALKTHROUGH 01: SEPARATE WORKSPACES & STAFF PERMISSIONS -->
    <article class="cs-feature">
      <div class="cs-copy">
        <p class="cs-kicker mono">Node.js · Cloudflare Workers · SQLite · 25+ tests</p>
        <h3 class="cs-title">Separate workspaces and staff permissions in one web app.</h3>
        <p class="cs-sub">CenterPro &amp; Nabd360 CRM</p>
        <p class="cs-summary">Both web apps let multiple businesses run from the same clean codebase. Every change is tied to the active workspace and checked against the signed-in staff role before saving to SQLite.</p>
        <dl class="cs-psr">
          <div>
            <dt>Separate workspaces</dt>
            <dd>Each educational center or company gets its own branded dashboard, private portal, and isolated data without duplicating the codebase.</dd>
          </div>
          <div>
            <dt>Staff role checks</dt>
            <dd>Five staff roles control access to attendance, payments, expenses, and payroll. Unauthorized actions are blocked before saving.</dd>
          </div>
          <div>
            <dt>Automated tests</dt>
            <dd>Main payment, permission, and sync flows are covered by automated Node.js tests.</dd>
          </div>
        </dl>
        <p class="cs-tech mono">Node.js · SQLite · Cloudflare Workers · Staff Roles · Activity Log</p>
        <button type="button" class="cs-link" data-cs-jump="centerpro">Open CenterPro &amp; Nabd360 demos <span aria-hidden="true">→</span></button>
      </div>

      <figure class="cs-board" id="sim-tenant">
        <figcaption class="cs-board-cap mono">Interactive preview · staff roles &amp; actions</figcaption>
        <div class="cs-role-row" role="group" aria-label="Select staff role">
          <span class="mono cs-inline-lbl">Active role:</span>
          <button type="button" class="mini-btn primary" data-t-role="owner">Owner</button>
          <button type="button" class="mini-btn" data-t-role="accountant">Accountant</button>
          <button type="button" class="mini-btn" data-t-role="receptionist">Receptionist</button>
        </div>
        <div class="cs-controls">
          <button type="button" class="mini-btn" data-t-act="qr">QR Check-in</button>
          <button type="button" class="mini-btn" data-t-act="invoice">POS Invoice (+850 EGP)</button>
          <button type="button" class="mini-btn" data-t-act="delete">Delete Payroll</button>
          <button type="button" class="mini-btn emerald" data-t-act="burst">Test 8 Requests</button>
          <button type="button" class="mini-btn" data-t-act="reset">Reset</button>
        </div>
        <ol class="cs-layers" data-t-layers>
          <li data-layer="1"><span class="mono cs-dim">01</span><span>Check active workspace</span><span class="mono cs-dim">Al-Tafawok · isolated SQLite</span></li>
          <li data-layer="2"><span class="mono cs-dim">02</span><span>Verify staff role</span><span class="mono cs-dim">blocks unauthorized actions</span></li>
          <li data-layer="3"><span class="mono cs-dim">03</span><span>Save change &amp; log activity</span><span class="mono cs-dim">SQLite update + activity log</span></li>
        </ol>
        <dl class="cs-stats mono">
          <div><dt>received</dt><dd data-t-stat="received">0</dd></div>
          <div><dt>saved</dt><dd data-t-stat="committed">0</dd></div>
          <div><dt>blocked (403)</dt><dd data-t-stat="blocked">0</dd></div>
          <div><dt>ledger (EGP)</dt><dd data-t-stat="ledger">0</dd></div>
        </dl>
        <ol class="cs-burst" data-t-burst aria-hidden="true"></ol>
        <ol class="cs-log mono" data-t-log aria-live="polite"></ol>
      </figure>
    </article>

    <!-- WALKTHROUGH 02: OFFLINE-FIRST SAVING & CLOUD SYNC -->
    <article class="cs-feature cs-feature-alt">
      <div class="cs-copy">
        <p class="cs-kicker mono">PWA · IndexedDB · Supabase · Android WebView</p>
        <h3 class="cs-title">Save on the device first, then sync when online.</h3>
        <p class="cs-sub">Masroufy, Mehrab &amp; Tarteeb</p>
        <p class="cs-summary">Built for everyday mobile use in Egypt when internet connections drop. Expenses, habits, and bookmarks save right away on the device and sync cleanly with Supabase once back online.</p>
        <dl class="cs-psr">
          <div>
            <dt>Instant local saving</dt>
            <dd>Actions save straight to IndexedDB or local cache so the screen updates immediately without waiting on a spinner.</dd>
          </div>
          <div>
            <dt>Safe daily budget math</dt>
            <dd>Masroufy updates your remaining balance and safe daily spend right away offline, even before cloud sync finishes.</dd>
          </div>
          <div>
            <dt>Per-user cloud sync</dt>
            <dd>When the connection returns, saved items sync to Supabase in order under per-user access rules.</dd>
          </div>
        </dl>
        <p class="cs-tech mono">IndexedDB · Service Worker · Supabase · Local Queue</p>
        <button type="button" class="cs-link" data-cs-jump="masroufy">Open Masroufy &amp; Mehrab demos <span aria-hidden="true">→</span></button>
      </div>

      <figure class="cs-board" id="sim-offline">
        <figcaption class="cs-board-cap mono">Interactive preview · offline saving &amp; cloud sync</figcaption>
        <div class="cs-controls">
          <button type="button" class="mini-btn emerald" data-o-net>Network: Online</button>
          <button type="button" class="mini-btn" data-o-act="expense">+ Wallet Expense (240 EGP)</button>
          <button type="button" class="mini-btn" data-o-act="task">+ Task Check-in</button>
          <button type="button" class="mini-btn primary" data-o-act="flush">Sync Pending Items</button>
          <button type="button" class="mini-btn" data-o-act="reset">Reset</button>
        </div>
        <ol class="cs-layers" data-o-layers>
          <li data-layer="1"><span class="mono cs-dim">01</span><span>Save locally in IndexedDB</span><span class="mono cs-dim">instant · no signal needed</span></li>
          <li data-layer="2"><span class="mono cs-dim">02</span><span>Queue while offline</span><span class="mono cs-dim">waits until back online</span></li>
          <li data-layer="3"><span class="mono cs-dim">03</span><span>Sync to Supabase when online</span><span class="mono cs-dim">uploads saved items in order</span></li>
        </ol>
        <dl class="cs-stats mono">
          <div><dt>local writes</dt><dd data-o-stat="local">0</dd></div>
          <div><dt>queued offline</dt><dd data-o-stat="queued">0</dd></div>
          <div><dt>synced cloud</dt><dd data-o-stat="synced">0</dd></div>
          <div><dt>safe daily (EGP)</dt><dd data-o-stat="daily">262</dd></div>
        </dl>
        <ol class="cs-log mono" data-o-log aria-live="polite"></ol>
      </figure>
    </article>

    <!-- WALKTHROUGH 03: 28-DAY PUBLISHING QUEUE -->
    <article class="cs-feature">
      <div class="cs-copy">
        <p class="cs-kicker mono">GitHub Actions · Video Render · Meta Graph API</p>
        <h3 class="cs-title">A 28-day publishing queue that refills automatically.</h3>
        <p class="cs-sub">Sadqa Bot — Automated Publisher</p>
        <p class="cs-summary">Instead of posting manually or risking missed slots from a live job, Sadqa Bot keeps 112 Quran verse videos scheduled across a rolling 28-day window, alternating two reciters in mushaf order.</p>
        <dl class="cs-psr">
          <div>
            <dt>Problem</dt>
            <dd>Publishing 4 verse videos every day by hand took too much time and was easy to fall behind on.</dd>
          </div>
          <div>
            <dt>How it works</dt>
            <dd>GitHub Actions picks the next verses from a repo archive, renders videos, and schedules them via Meta Graph API into open slots.</dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>Runs automatically with a 112-slot rolling buffer (28 full days queued ahead).</dd>
          </div>
        </dl>
        <p class="cs-tech mono">GitHub Actions · Cron · FFmpeg · Meta Graph API</p>
        <button type="button" class="cs-link" data-cs-jump="sadqa">Open full 112-slot queue grid <span aria-hidden="true">→</span></button>
      </div>

      <figure class="cs-board cs-console" id="sim-cron">
        <div class="cs-console-bar">
          <span class="mono cs-console-title">pipeline / sadqa-bot</span>
          <span class="mono cs-console-pill" data-c-status>28.0 days buffered</span>
        </div>
        <div class="cs-console-tabs">
          <button type="button" class="is-active" data-c-tab="run"><span class="mono cs-dim">01</span> Daily top-up run</button>
          <button type="button" data-c-tab="health"><span class="mono cs-dim">02</span> Buffer health</button>
        </div>
        <div class="cs-controls" style="padding:0.75rem 1rem 0;">
          <button type="button" class="mini-btn" data-c-act="publish">Simulate 4 Published Posts</button>
          <button type="button" class="mini-btn primary" data-c-act="topup">Run GitHub Actions Top-Up</button>
        </div>
        <div class="cs-meter-wrap">
          <div class="cs-meter-head mono">
            <span>Scheduled buffer</span>
            <span data-c-count>112 / 112 slots (28.0 days)</span>
          </div>
          <div class="cs-meter-track"><div class="cs-meter-fill" data-c-bar style="width:100%"></div></div>
        </div>
        <pre class="cs-term mono" data-c-term></pre>
      </figure>
    </article>
  `;

  // Render Practical Choices (P01 - P03)
  principlesEl.innerHTML = PRINCIPLES.map((p) => `
    <li class="principle-card">
      <span class="mono principle-idx">${p.id}</span>
      <h3>${p.title}</h3>
      <p class="principle-summary">${p.summary}</p>
      <details class="principle-faq">
        <summary>
          <span class="faq-kicker mono">Why I built it this way</span>
          <span class="faq-q">${p.question}</span>
        </summary>
        <dl class="faq-dl">
          <div><dt>Approach</dt><dd>${p.approach}</dd></div>
          <div><dt>Why not the usual way</dt><dd>${p.alternatives}</dd></div>
          <div><dt>Practical note</dt><dd>${p.tradeoff}</dd></div>
        </dl>
      </details>
      <button type="button" class="cs-link" data-cs-jump="${p.target}">${p.linkText} <span aria-hidden="true">→</span></button>
    </li>
  `).join('');

  // Bind jump links across Case Studies and Principles
  document.querySelectorAll('[data-cs-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      onJumpToLab(btn.dataset.csJump);
    });
  });

  bindTenantSim(showToast);
  bindOfflineSim(showToast);
  bindCronSim(showToast);
}

function setLayerState(container, map) {
  container.querySelectorAll('li[data-layer]').forEach((li) => {
    li.classList.remove('is-active', 'is-blocked', 'is-ok');
    const st = map[li.dataset.layer];
    if (st) li.classList.add(st);
  });
}

function bindTenantSim(showToast) {
  const root = document.getElementById('sim-tenant');
  if (!root) return;
  const st = { role: 'owner', received: 0, committed: 0, blocked: 0, ledger: 0, logs: [] };
  const layers = root.querySelector('[data-t-layers]');
  const burstEl = root.querySelector('[data-t-burst]');
  const logEl = root.querySelector('[data-t-log]');

  const perms = {
    owner: { qr: true, invoice: true, delete: true },
    accountant: { qr: false, invoice: true, delete: false },
    receptionist: { qr: true, invoice: true, delete: false }
  };

  const render = () => {
    root.querySelector('[data-t-stat="received"]').textContent = st.received;
    root.querySelector('[data-t-stat="committed"]').textContent = st.committed;
    root.querySelector('[data-t-stat="blocked"]').textContent = st.blocked;
    root.querySelector('[data-t-stat="ledger"]').textContent = st.ledger.toLocaleString();
    logEl.innerHTML = st.logs.map((l) => `<li class="${l.cls}">${l.text}</li>`).join('');
  };

  const pushLog = (text, cls = '') => {
    st.logs.unshift({ text, cls });
    st.logs = st.logs.slice(0, 5);
  };

  const dispatch = (action, silentToast = false) => {
    st.received += 1;
    const allowed = perms[st.role][action];
    const label = action === 'qr' ? 'QR check-in' : action === 'invoice' ? 'POS invoice (+850 EGP)' : 'Delete payroll record';

    if (!allowed) {
      st.blocked += 1;
      setLayerState(layers, { 1: 'is-active', 2: 'is-blocked' });
      pushLog(`403 BLOCKED · role=${st.role} cannot run "${label}"`, 'log-err');
      if (!silentToast) {
        sound.playClick();
        showToast(`Blocked: ${st.role} lacks permission for ${label}`);
      }
      render();
      return false;
    }

    st.committed += 1;
    if (action === 'invoice') st.ledger += 850;
    setLayerState(layers, { 1: 'is-active', 2: 'is-ok', 3: 'is-ok' });
    pushLog(`200 COMMIT · [${st.role}] ${label} logged in SQLite`, 'log-ok');
    if (!silentToast) sound.playPulse();
    render();
    return true;
  };

  root.querySelectorAll('[data-t-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      st.role = btn.dataset.tRole;
      root.querySelectorAll('[data-t-role]').forEach((b) => b.classList.toggle('primary', b === btn));
      pushLog(`Switched session role -> ${st.role}`);
      render();
    });
  });

  root.querySelectorAll('[data-t-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.tAct;
      if (act === 'reset') {
        sound.playClick();
        st.received = 0; st.committed = 0; st.blocked = 0; st.ledger = 0;
        st.logs = [{ text: 'Simulation reset — try an action or switch roles.', cls: '' }];
        burstEl.innerHTML = '';
        setLayerState(layers, {});
        render();
        return;
      }
      if (act === 'burst') {
        sound.playChime();
        burstEl.innerHTML = '';
        const seq = ['qr', 'invoice', 'delete', 'qr', 'invoice', 'delete', 'invoice', 'qr'];
        seq.forEach((item, idx) => {
          setTimeout(() => {
            const ok = dispatch(item, true);
            const dot = document.createElement('li');
            dot.className = ok ? 'b-ok' : 'b-block';
            dot.textContent = ok ? '200' : '403';
            burstEl.appendChild(dot);
          }, idx * 75);
        });
        return;
      }
      dispatch(act);
    });
  });

  pushLog('Ready — active workspace: Al-Tafawok Center (role=owner)');
  render();
}

function bindOfflineSim(showToast) {
  const root = document.getElementById('sim-offline');
  if (!root) return;
  const st = { online: true, local: 0, queued: 0, synced: 0, daily: 262, logs: [] };
  const layers = root.querySelector('[data-o-layers]');
  const netBtn = root.querySelector('[data-o-net]');
  const logEl = root.querySelector('[data-o-log]');

  const render = () => {
    netBtn.textContent = st.online ? 'Network: Online' : 'Network: Offline';
    netBtn.classList.toggle('emerald', st.online);
    netBtn.classList.toggle('primary', !st.online);
    root.querySelector('[data-o-stat="local"]').textContent = st.local;
    root.querySelector('[data-o-stat="queued"]').textContent = st.queued;
    root.querySelector('[data-o-stat="synced"]').textContent = st.synced;
    root.querySelector('[data-o-stat="daily"]').textContent = Math.max(0, st.daily);
    logEl.innerHTML = st.logs.map((l) => `<li class="${l.cls}">${l.text}</li>`).join('');
  };

  const pushLog = (text, cls = '') => {
    st.logs.unshift({ text, cls });
    st.logs = st.logs.slice(0, 5);
  };

  const flush = () => {
    if (!st.online) {
      sound.playClick();
      setLayerState(layers, { 2: 'is-blocked' });
      pushLog('Still offline — records remain safely queued in outbox', 'log-err');
      showToast('Go online first to sync queued items to Supabase');
      render();
      return;
    }
    if (st.queued === 0) {
      setLayerState(layers, { 3: 'is-ok' });
      pushLog('Outbox empty — cloud already up to date', 'log-ok');
      render();
      return;
    }
    const n = st.queued;
    st.synced += n;
    st.queued = 0;
    setLayerState(layers, { 1: 'is-active', 2: 'is-active', 3: 'is-ok' });
    pushLog(`SYNC OK · flushed ${n} queued item${n > 1 ? 's' : ''} to Supabase RLS`, 'log-ok');
    sound.playChime();
    render();
  };

  netBtn.addEventListener('click', () => {
    st.online = !st.online;
    sound.playClick();
    if (st.online && st.queued > 0) {
      pushLog('Connection restored — ready to flush queued items');
      flush();
    } else {
      setLayerState(layers, st.online ? {} : { 2: 'is-active' });
      pushLog(st.online ? 'Network restored (Online)' : 'Network disconnected — writes will queue offline');
      render();
    }
  });

  root.querySelectorAll('[data-o-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.oAct;
      if (act === 'reset') {
        st.online = true; st.local = 0; st.queued = 0; st.synced = 0; st.daily = 262;
        st.logs = [{ text: 'Reset — toggle Offline, add writes, then reconnect.', cls: '' }];
        setLayerState(layers, {});
        render();
        return;
      }
      if (act === 'flush') {
        flush();
        return;
      }
      sound.playPulse();
      st.local += 1;
      if (act === 'expense') st.daily -= 20;
      const lbl = act === 'expense' ? 'Wallet expense (240 EGP)' : 'Task check-in';
      if (st.online) {
        st.synced += 1;
        setLayerState(layers, { 1: 'is-active', 3: 'is-ok' });
        pushLog(`LOCAL + CLOUD · ${lbl} saved & synced`, 'log-ok');
      } else {
        st.queued += 1;
        setLayerState(layers, { 1: 'is-ok', 2: 'is-active' });
        pushLog(`LOCAL ONLY · ${lbl} held in offline outbox`, 'log-warn');
      }
      render();
    });
  });

  pushLog('Ready — IndexedDB online with live Supabase sync.');
  render();
}

function bindCronSim(showToast) {
  const root = document.getElementById('sim-cron');
  if (!root) return;
  const st = { tab: 'run', slots: 112, pointer: 255 };
  const term = root.querySelector('[data-c-term]');
  const statusPill = root.querySelector('[data-c-status]');
  const countEl = root.querySelector('[data-c-count]');
  const barEl = root.querySelector('[data-c-bar]');

  const render = () => {
    const days = (st.slots / 4).toFixed(1);
    const pct = Math.round((st.slots / 112) * 100);
    statusPill.textContent = `${days} days buffered`;
    countEl.textContent = `${st.slots} / 112 slots (${days} days)`;
    barEl.style.width = `${pct}%`;

    if (st.tab === 'run') {
      term.textContent = [
        '$ github-actions run sadqa-bot-topup',
        `✓ repo archive pointer: Surah 002 · Ayah ${st.pointer}`,
        `✓ free slots detected: ${112 - st.slots}`,
        st.slots < 112
          ? '• action required: click "Run GitHub Actions Top-Up"'
          : '✓ alternating reciters: Al-Minshawi / Al-Husary',
        `✓ Meta Graph API queue: ${st.slots}/112 scheduled (${days}d safe)`
      ].join('\n');
    } else {
      term.textContent = [
        '$ buffer status --window 28d',
        `  cadence:       1 video every 6 hours (4/day)`,
        `  reciter A:     M. S. Al-Minshawi (${Math.ceil(st.slots / 2)} slots)`,
        `  reciter B:     M. K. Al-Husary (${Math.floor(st.slots / 2)} slots)`,
        `  failure risk:  ${st.slots >= 80 ? 'LOW (multi-week cushion)' : 'MEDIUM (refill recommended)'}`
      ].join('\n');
    }
  };

  root.querySelectorAll('[data-c-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      st.tab = btn.dataset.cTab;
      root.querySelectorAll('[data-c-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
      render();
    });
  });

  root.querySelectorAll('[data-c-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.cAct === 'publish') {
        sound.playClick();
        st.slots = Math.max(0, st.slots - 4);
        render();
        showToast('4 posts published — buffer slots freed');
      } else {
        sound.playChime();
        const added = 112 - st.slots;
        st.slots = 112;
        st.pointer += Math.max(1, added);
        render();
        showToast(added > 0 ? `Topped up ${added} slots back to 112/112` : 'Buffer already full at 112/112');
      }
    });
  });

  render();
}
