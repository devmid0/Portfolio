// Flagship Systems-Engineering Case Studies & Interactive Architecture Simulations
// + Expandable Engineering Principles & Trade-Offs (P01 - P03)

import { sound } from './sound.js';

const PRINCIPLES = [
  {
    id: 'P01',
    title: 'Local storage before network',
    summary: 'Apps should feel instant on spotty mobile data. Read and write locally first, then synchronize when connectivity is reliable.',
    question: 'Shipping a 110 MB Quran app for phones on weak mobile connections?',
    approach: 'Store the full Mushaf data on the device inside the Android WebView / offline cache so page turns, search, and ayah highlights work with zero network calls.',
    alternatives: 'Streaming pages on demand keeps the initial download tiny, but breaks completely on the metro, during travel, or on limited mobile bundles.',
    tradeoff: 'Initial install size is larger (about 110 MB), which is a worthwhile trade-off for guaranteed instant offline reading.',
    target: 'mehrab',
    linkText: 'Try Mehrab offline reader'
  },
  {
    id: 'P02',
    title: 'Standard Node.js before heavy stacks',
    summary: 'Every extra package adds maintenance, breakage risk, and cold-start weight. Rely on built-in platform APIs whenever they cover the job.',
    question: 'Building CenterPro and Nabd360 CRM with zero external npm dependencies?',
    approach: 'Use Node.js built-in modules (http, sqlite, crypto, fs, test) and Cloudflare Workers Durable Objects SQLite, backed by automated test suites on every core workflow.',
    alternatives: 'Adopting large framework stacks speeds up boilerplate scaffolding, but introduces frequent breaking upgrades and slower setup for self-hosted centers.',
    tradeoff: 'Writing small, focused router and security helpers takes more discipline upfront, but produces rock-solid, fast systems that anyone can run in seconds.',
    target: 'centerpro',
    linkText: 'Inspect CenterPro & Nabd360'
  },
  {
    id: 'P03',
    title: 'Rolling buffers over real-time crons',
    summary: 'Scheduled jobs fail eventually. Maintain a multi-week pre-scheduled buffer so a temporary outage never interrupts publishing.',
    question: 'What if a scheduled video render or Meta Graph API call fails mid-run?',
    approach: 'Sadqa Bot keeps a rolling 28-day queue of 112 pre-scheduled posts topped up daily from a repository archive as earlier slots publish.',
    alternatives: 'Triggering a live render-and-post job right at publish time leaves zero margin for API timeouts, rate limits, or runner hiccups.',
    tradeoff: 'Upfront queue management logic is slightly more complex, but the page keeps publishing smoothly even if automation pauses for days.',
    target: 'sadqa',
    linkText: 'Run Sadqa Bot buffer simulation'
  }
];

export function initCaseStudies(showToast, onJumpToLab) {
  const listEl = document.getElementById('flagship-list');
  const principlesEl = document.getElementById('principles-list');
  if (!listEl || !principlesEl) return;

  listEl.innerHTML = `
    <!-- CASE STUDY 01: MULTI-TENANT ISOLATION & ROLE GUARD -->
    <article class="cs-feature">
      <div class="cs-copy">
        <p class="cs-kicker mono">Node.js · Cloudflare Workers · SQLite · 25+ tests</p>
        <h3 class="cs-title">One codebase. Separate businesses. Role-checked writes.</h3>
        <p class="cs-sub">CenterPro &amp; Nabd360 CRM</p>
        <p class="cs-summary">Both commercial platforms serve multiple independent businesses from one clean zero-dependency codebase. Every write is scoped to the active business workspace and verified against staff permissions before touching SQLite.</p>
        <dl class="cs-psr">
          <div>
            <dt>Workspace isolation</dt>
            <dd>Each educational center or company gets its own branded dashboard, private portal, and isolated data scope without modifying source code.</dd>
          </div>
          <div>
            <dt>Permission guard &amp; ledger</dt>
            <dd>Five staff roles control access to attendance, payments, expenses, and payroll. Unauthorized actions stop cleanly before the database layer.</dd>
          </div>
          <div>
            <dt>Automated test coverage</dt>
            <dd>Core money, permission, and sync flows are verified by automated test suites built on standard Node.js.</dd>
          </div>
        </dl>
        <p class="cs-tech mono">Node.js · SQLite · Cloudflare Workers · Role Guard · Audit Log</p>
        <button type="button" class="cs-link" data-cs-jump="centerpro">Open full CenterPro &amp; Nabd360 workbench <span aria-hidden="true">→</span></button>
      </div>

      <figure class="cs-board" id="sim-tenant">
        <figcaption class="cs-board-cap mono">Interactive simulation · synthetic tenant requests</figcaption>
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
          <button type="button" class="mini-btn emerald" data-t-act="burst">Burst 8 Concurrent</button>
          <button type="button" class="mini-btn" data-t-act="reset">Reset</button>
        </div>
        <ol class="cs-layers" data-t-layers>
          <li data-layer="1"><span class="mono cs-dim">01</span><span>Resolve tenant workspace</span><span class="mono cs-dim">Al-Tafawok · isolated SQLite</span></li>
          <li data-layer="2"><span class="mono cs-dim">02</span><span>Check staff role permission</span><span class="mono cs-dim">blocks unauthorized writes</span></li>
          <li data-layer="3"><span class="mono cs-dim">03</span><span>Commit state &amp; audit entry</span><span class="mono cs-dim">atomic update + ledger</span></li>
        </ol>
        <dl class="cs-stats mono">
          <div><dt>received</dt><dd data-t-stat="received">0</dd></div>
          <div><dt>committed</dt><dd data-t-stat="committed">0</dd></div>
          <div><dt>blocked (403)</dt><dd data-t-stat="blocked">0</dd></div>
          <div><dt>ledger (EGP)</dt><dd data-t-stat="ledger">0</dd></div>
        </dl>
        <ol class="cs-burst" data-t-burst aria-hidden="true"></ol>
        <ol class="cs-log mono" data-t-log aria-live="polite"></ol>
      </figure>
    </article>

    <!-- CASE STUDY 02: OFFLINE-FIRST WRITE QUEUE & CLOUD SYNC -->
    <article class="cs-feature cs-feature-alt">
      <div class="cs-copy">
        <p class="cs-kicker mono">PWA · IndexedDB · Supabase RLS · Android WebView</p>
        <h3 class="cs-title">Write to the device first. Sync when the network returns.</h3>
        <p class="cs-sub">Masroufy, Mehrab &amp; Tarteeb</p>
        <p class="cs-summary">Designed for real mobile conditions in Egypt where connections drop mid-session. Every expense, habit, or bookmark saves immediately on the device and reconciles smoothly with Supabase once back online.</p>
        <dl class="cs-psr">
          <div>
            <dt>Zero-wait local storage</dt>
            <dd>Mutations commit straight to browser IndexedDB or local cache so UI updates never stall behind a spinner.</dd>
          </div>
          <div>
            <dt>Safe daily budget math</dt>
            <dd>Masroufy recalculates remaining balance and safe daily spend immediately offline, even before cloud sync finishes.</dd>
          </div>
          <div>
            <dt>Row-level cloud sync</dt>
            <dd>When the connection returns, queued records flush in order into Supabase under protected per-user access policies.</dd>
          </div>
        </dl>
        <p class="cs-tech mono">IndexedDB · Service Worker · Supabase · Local Outbox</p>
        <button type="button" class="cs-link" data-cs-jump="masroufy">Open Masroufy &amp; Mehrab demos <span aria-hidden="true">→</span></button>
      </div>

      <figure class="cs-board" id="sim-offline">
        <figcaption class="cs-board-cap mono">Interactive simulation · offline outbox &amp; Supabase sync</figcaption>
        <div class="cs-controls">
          <button type="button" class="mini-btn emerald" data-o-net>Network: Online</button>
          <button type="button" class="mini-btn" data-o-act="expense">+ Wallet Expense (240 EGP)</button>
          <button type="button" class="mini-btn" data-o-act="task">+ Task Check-in</button>
          <button type="button" class="mini-btn primary" data-o-act="flush">Flush Sync Queue</button>
          <button type="button" class="mini-btn" data-o-act="reset">Reset</button>
        </div>
        <ol class="cs-layers" data-o-layers>
          <li data-layer="1"><span class="mono cs-dim">01</span><span>Write to local IndexedDB</span><span class="mono cs-dim">instant · zero signal needed</span></li>
          <li data-layer="2"><span class="mono cs-dim">02</span><span>Hold in offline outbox</span><span class="mono cs-dim">queues while disconnected</span></li>
          <li data-layer="3"><span class="mono cs-dim">03</span><span>Sync to Supabase cloud</span><span class="mono cs-dim">flushes batch when online</span></li>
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

    <!-- CASE STUDY 03: UNATTENDED 28-DAY ROLLING CRON QUEUE -->
    <article class="cs-feature">
      <div class="cs-copy">
        <p class="cs-kicker mono">GitHub Actions · Video Render · Meta Graph API</p>
        <h3 class="cs-title">A 28-day publishing buffer that refills itself every day.</h3>
        <p class="cs-sub">Sadqa Bot — Automated Publisher</p>
        <p class="cs-summary">Instead of posting manually or risking missed slots from a fragile live job, Sadqa Bot keeps 112 Quran verse videos pre-scheduled over a rolling 28-day window, alternating two reciters in mushaf order.</p>
        <dl class="cs-psr">
          <div>
            <dt>Problem</dt>
            <dd>Publishing 4 high-quality verse videos every day by hand was time-consuming and easy to fall behind on.</dd>
          </div>
          <div>
            <dt>Architecture</dt>
            <dd>GitHub Actions pulls the next verses from a repo archive, renders videos, and schedules them via Meta Graph API into free slots.</dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>Runs unattended with a 112-slot rolling buffer (28 full days of safety margin).</dd>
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

  // Render Engineering Principles (P01 - P03)
  principlesEl.innerHTML = PRINCIPLES.map((p) => `
    <li class="principle-card">
      <span class="mono principle-idx">${p.id}</span>
      <h3>${p.title}</h3>
      <p class="principle-summary">${p.summary}</p>
      <details class="principle-faq">
        <summary>
          <span class="faq-kicker mono">Engineering decision</span>
          <span class="faq-q">${p.question}</span>
        </summary>
        <dl class="faq-dl">
          <div><dt>Approach</dt><dd>${p.approach}</dd></div>
          <div><dt>Alternatives</dt><dd>${p.alternatives}</dd></div>
          <div><dt>Trade-off</dt><dd>${p.tradeoff}</dd></div>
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
