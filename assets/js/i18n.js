/**
 * i18n.js — Language switching for SNAD TECH AI Handbook
 * Supports: ar (default/RTL), en, zh
 */

const I18N = (() => {
  const cache = {};
  let currentLang = 'ar';

  async function load(lang) {
    if (cache[lang]) return cache[lang];
    const res = await fetch(`./assets/data/${lang}.json`);
    if (!res.ok) throw new Error(`Failed to load ${lang}.json`);
    cache[lang] = await res.json();
    return cache[lang];
  }

  function t(data, path) {
    return path.split('.').reduce((obj, key) => (obj && obj[key] !== undefined ? obj[key] : ''), data);
  }

  async function apply(lang) {
    const data = await load(lang);
    currentLang = lang;

    // Direction & lang attribute
    const dir = data.meta.direction || 'ltr';
    document.documentElement.setAttribute('lang', lang);
    document.body.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
    document.title = data.meta.siteTitle;

    // Update all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = t(data, key);
      if (value === '') return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = value;
      } else {
        el.textContent = value;
      }
    });

    // Update all [data-i18n-html] elements (allow HTML)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      const value = t(data, key);
      if (value !== '') el.innerHTML = value;
    });

    // Run section-specific renderers
    renderNav(data);
    renderHero(data);
    renderExecutiveSummary(data);
    renderStrategicPositioning(data);
    renderAiFundamentals(data);
    renderSaudiOpportunity(data);
    renderGlobalBenchmark(data);
    renderInfrastructure(data);
    renderIndustries(data);
    renderBusinessModels(data);
    renderPriorityMap(data);
    renderChinaStrategy(data);
    renderRoadmap(data);
    renderOrganization(data);
    renderRiskCompliance(data);
    renderFinancial(data);
    renderChecklist(data);
    renderFooter(data);

    // Update lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Persist preference
    try { localStorage.setItem('snad_lang', lang); } catch(e) {}
  }

  function esc(str) {
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function arr(val) { return Array.isArray(val) ? val : []; }

  // ---- Nav ----
  function renderNav(d) {
    const nav = d.nav;
    const links = document.getElementById('nav-links');
    const mobileNav = document.getElementById('mobile-nav');
    if (!nav || !links) return;
    const sections = [
      ['hero','#hero'],['summary','#summary'],['positioning','#positioning'],
      ['fundamentals','#fundamentals'],['saudiOpportunity','#saudi'],
      ['globalBenchmark','#benchmark'],['infrastructure','#infrastructure'],
      ['industries','#industries'],['businessModels','#models'],
      ['priorityMap','#priority'],['chinaStrategy','#china'],
      ['roadmap','#roadmap'],['organization','#org'],
      ['risks','#risks'],['financial','#financial'],['checklist','#checklist']
    ];
    links.innerHTML = sections.map(([k,href]) =>
      `<a href="${href}">${esc(nav[k]||k)}</a>`
    ).join('');
    if (mobileNav) {
      mobileNav.innerHTML = sections.map(([k,href]) =>
        `<a href="${href}" onclick="document.getElementById('mobile-nav').classList.remove('open');document.querySelector('.hamburger').classList.remove('open')">${esc(nav[k]||k)}</a>`
      ).join('');
    }
  }

  // ---- Hero ----
  function renderHero(d) {
    const h = d.hero; if (!h) return;
    set('hero-eyebrow', h.eyebrow);
    set('hero-title', h.title);
    set('hero-subtitle', h.subtitle);
    set('hero-description', h.description);
    set('hero-cta-primary', h.primaryCta);
    set('hero-cta-secondary', h.secondaryCta);
    const tags = document.getElementById('hero-tags');
    if (tags) tags.innerHTML = arr(h.tags).map(t => `<span class="tag">${esc(t)}</span>`).join('');
  }

  // ---- Executive Summary ----
  function renderExecutiveSummary(d) {
    const s = d.executiveSummary; if (!s) return;
    set('summary-label', s.sectionLabel);
    set('summary-title', s.title);
    set('summary-subtitle', s.subtitle);
    const grid = document.getElementById('summary-cards');
    if (grid) grid.innerHTML = arr(s.cards).map(c =>
      `<div class="card"><div class="card-title">${esc(c.title)}</div><p>${esc(c.description)}</p></div>`
    ).join('');
    set('summary-core', s.coreStatement);
  }

  // ---- Strategic Positioning ----
  function renderStrategicPositioning(d) {
    const s = d.strategicPositioning; if (!s) return;
    set('positioning-label', s.sectionLabel);
    set('positioning-title', s.title);
    set('positioning-subtitle', s.subtitle);
    set('avoid-title', s.avoidTitle);
    set('build-title', s.buildTitle);
    const avoidList = document.getElementById('avoid-list');
    if (avoidList) avoidList.innerHTML = arr(s.avoidItems).map(i => `<li>${esc(i)}</li>`).join('');
    const buildList = document.getElementById('build-list');
    if (buildList) buildList.innerHTML = arr(s.buildItems).map(i => `<li>${esc(i)}</li>`).join('');
    set('positioning-conclusion', s.conclusion);
  }

  // ---- AI Fundamentals ----
  function renderAiFundamentals(d) {
    const s = d.aiFundamentals; if (!s) return;
    set('fundamentals-label', s.sectionLabel);
    set('fundamentals-title', s.title);
    set('fundamentals-subtitle', s.subtitle);
    const icons = {data:'📊', compute:'⚡', model:'🧠', scenario:'🏗'};
    const grid = document.getElementById('pillars-grid');
    if (grid) grid.innerHTML = arr(s.pillars).map(p =>
      `<div class="pillar-card">
        <div class="pillar-icon">${icons[p.key]||'🔹'}</div>
        <div class="pillar-title">${esc(p.title)}</div>
        <div class="pillar-analogy">${esc(p.analogy)}</div>
        <div class="pillar-desc">${esc(p.description)}</div>
        <div class="pillar-meaning">${esc(p.companyMeaning)}</div>
      </div>`
    ).join('');
    set('fundamentals-warning', s.warning);
  }

  // ---- Saudi Opportunity ----
  function renderSaudiOpportunity(d) {
    const s = d.saudiOpportunity; if (!s) return;
    set('saudi-label', s.sectionLabel);
    set('saudi-title', s.title);
    set('saudi-subtitle', s.subtitle);
    const stack = document.getElementById('opp-stack');
    if (stack) stack.innerHTML = arr(s.opportunityStack).map(o =>
      `<div class="opp-item"><div class="opp-item-title">${esc(o.title)}</div><p>${esc(o.description)}</p></div>`
    ).join('');
    const str = document.getElementById('saudi-strengths');
    if (str) str.innerHTML = arr(s.strengths).map(i => `<li>${esc(i)}</li>`).join('');
    const con = document.getElementById('saudi-constraints');
    if (con) con.innerHTML = arr(s.constraints).map(i => `<li>${esc(i)}</li>`).join('');
    // Set column labels
    const strLabel = document.getElementById('saudi-strengths-label');
    const conLabel = document.getElementById('saudi-constraints-label');
    if (strLabel) strLabel.textContent = currentLang==='ar'?'المزايا':currentLang==='zh'?'优势':'Strengths';
    if (conLabel) conLabel.textContent = currentLang==='ar'?'التحديات':currentLang==='zh'?'制约因素':'Constraints';
    set('saudi-position', s.companyPosition);
  }

  // ---- Global Benchmark ----
  function renderGlobalBenchmark(d) {
    const s = d.globalBenchmark; if (!s) return;
    set('benchmark-label', s.sectionLabel);
    set('benchmark-title', s.title);
    set('benchmark-subtitle', s.subtitle);
    const table = document.getElementById('comparison-tbody');
    if (table) table.innerHTML = arr(s.comparisonTable).map(r =>
      `<tr>
        <td class="country-cell">${esc(r.country)}</td>
        <td>${esc(r.currentStage)}</td>
        <td>${esc(r.focus)}</td>
        <td>${esc(r.strengths)}</td>
        <td>${esc(r.bottlenecks)}</td>
        <td>${esc(r.lessonForCompany)}</td>
      </tr>`
    ).join('');
    const cards = document.getElementById('country-cards');
    if (cards) cards.innerHTML = arr(s.countryCards).map(c =>
      `<div class="country-card">
        <div class="country-card-country">${esc(c.country)}</div>
        <div class="country-card-title">${esc(c.title)}</div>
        <div class="country-card-desc">${esc(c.description)}</div>
        <div class="mini-list-label">✦ ${currentLang==='ar'?'المزايا':currentLang==='zh'?'优势':'Strengths'}</div>
        <ul class="mini-list">${arr(c.strengths).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
        <div class="mini-list-label">△ ${currentLang==='ar'?'العوائق':currentLang==='zh'?'制约因素':'Bottlenecks'}</div>
        <ul class="mini-list">${arr(c.bottlenecks).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
        <div class="mini-list-label">→ ${currentLang==='ar'?'الدروس المستخلصة':currentLang==='zh'?'借鉴方向':'Lessons'}</div>
        <ul class="mini-list">${arr(c.lessons).map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
      </div>`
    ).join('');
    set('benchmark-quote', s.quote);
    // Table headers
    const hdrs = {
      'th-country': currentLang==='ar'?'الدولة':currentLang==='zh'?'国家':'Country',
      'th-stage': currentLang==='ar'?'المرحلة':currentLang==='zh'?'当前阶段':'Stage',
      'th-focus': currentLang==='ar'?'محاور الاهتمام':currentLang==='zh'?'重点方向':'Focus',
      'th-strengths': currentLang==='ar'?'المزايا':currentLang==='zh'?'优势':'Strengths',
      'th-bottlenecks': currentLang==='ar'?'العوائق':currentLang==='zh'?'制约因素':'Bottlenecks',
      'th-lesson': currentLang==='ar'?'الدروس المستخلصة':currentLang==='zh'?'对我们的启示':'Lesson for Us',
      'th-dimension': currentLang==='ar'?'البُعد':currentLang==='zh'?'维度':'Dimension',
      'th-weight': currentLang==='ar'?'الوزن':currentLang==='zh'?'权重':'Weight'
    };
    Object.entries(hdrs).forEach(([id, txt]) => set(id, txt));
  }

  // ---- Infrastructure ----
  function renderInfrastructure(d) {
    const s = d.infrastructure; if (!s) return;
    set('infra-label', s.sectionLabel);
    set('infra-title', s.title);
    set('infra-subtitle', s.subtitle);
    const stack = document.getElementById('stack-layers');
    if (stack) stack.innerHTML = arr(s.stack).map(l =>
      `<div class="stack-layer">
        <div class="stack-layer-key">${esc(l.layer)}</div>
        <div class="stack-layer-desc">${esc(l.description)}</div>
      </div>`
    ).join('');
    const kp = document.getElementById('key-points');
    if (kp) kp.innerHTML = arr(s.keyPoints).map(p =>
      `<div class="key-point">${esc(p)}</div>`
    ).join('');
    const ep = document.getElementById('entry-points-list');
    if (ep) ep.innerHTML = arr(s.companyEntryPoints).map(p => `<li>${esc(p)}</li>`).join('');
    const ept = document.getElementById('entry-points-title');
    if (ept) ept.textContent = currentLang==='ar'?'نقاط دخول الشركة':currentLang==='zh'?'公司切入点':'Company Entry Points';
    set('infra-caution', s.caution);
  }

  // ---- Industries ----
  function renderIndustries(d) {
    const s = d.industries; if (!s) return;
    set('industries-label', s.sectionLabel);
    set('industries-title', s.title);
    set('industries-subtitle', s.subtitle);
    const acc = document.getElementById('industry-accordion');
    if (!acc) return;
    const diffClass = (txt) => {
      if (!txt) return 'diff-mid';
      const lo = txt.toLowerCase();
      if (lo.includes('low') || lo.includes('منخفض') || lo.includes('低')) return 'diff-low';
      if (lo.includes('high') || lo.includes('مرتفع') || lo.includes('高')) return 'diff-high';
      return 'diff-mid';
    };
    const labels = {
      painPoints: currentLang==='ar'?'نقاط الألم':currentLang==='zh'?'痛点':'Pain Points',
      aiApplications: currentLang==='ar'?'تطبيقات الذكاء الاصطناعي':currentLang==='zh'?'AI应用':'AI Applications',
      requiredData: currentLang==='ar'?'البيانات المطلوبة':currentLang==='zh'?'所需数据':'Required Data',
      requiredHardware: currentLang==='ar'?'الأجهزة المطلوبة':currentLang==='zh'?'所需硬件':'Required Hardware',
      revenueLogic: currentLang==='ar'?'منطق الإيرادات':currentLang==='zh'?'变现逻辑':'Revenue Logic',
      entryPoints: currentLang==='ar'?'نقاط الدخول':currentLang==='zh'?'入场切入点':'Entry Points'
    };
    acc.innerHTML = arr(s.items).map((item, i) =>
      `<div class="industry-item ${i===0?'open':''}" id="ind-${item.id}">
        <div class="industry-header" onclick="this.parentElement.classList.toggle('open')">
          <span class="industry-title-text">${esc(item.title)}</span>
          <span class="industry-chevron">▼</span>
        </div>
        <div class="industry-body">
          <span class="difficulty-badge ${diffClass(item.implementationDifficulty)}">${esc(item.implementationDifficulty)}</span>
          <div class="industry-grid">
            <div class="industry-sub">
              <div class="industry-sub-title">${labels.painPoints}</div>
              <ul>${arr(item.painPoints).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
            </div>
            <div class="industry-sub">
              <div class="industry-sub-title">${labels.aiApplications}</div>
              <ul>${arr(item.aiApplications).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
            </div>
            <div class="industry-sub">
              <div class="industry-sub-title">${labels.requiredData}</div>
              <ul>${arr(item.requiredData).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
            </div>
            <div class="industry-sub">
              <div class="industry-sub-title">${labels.requiredHardware}</div>
              <ul>${arr(item.requiredHardware).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
            </div>
            <div class="industry-sub">
              <div class="industry-sub-title">${labels.revenueLogic}</div>
              <ul>${arr(item.revenueLogic).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
            </div>
            <div class="industry-sub">
              <div class="industry-sub-title">${labels.entryPoints}</div>
              <ul>${arr(item.companyEntryPoint).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </div>`
    ).join('');
  }

  // ---- Business Models ----
  function renderBusinessModels(d) {
    const s = d.businessModels; if (!s) return;
    set('models-label', s.sectionLabel);
    set('models-title', s.title);
    set('models-subtitle', s.subtitle);
    const grid = document.getElementById('models-grid');
    if (grid) grid.innerHTML = arr(s.models).map(m =>
      `<div class="model-card">
        <div class="model-title">${esc(m.title)}</div>
        <div class="model-stage">${esc(m.suitableStage)}</div>
        <div class="model-source">${esc(m.revenueSource)}</div>
        <div class="model-pros-cons">
          <div class="model-pros">
            <div class="model-pros-label">✓ ${currentLang==='ar'?'المزايا':currentLang==='zh'?'优势':'Advantages'}</div>
            <ul class="model-list">${arr(m.advantages).map(a=>`<li>${esc(a)}</li>`).join('')}</ul>
          </div>
          <div class="model-cons">
            <div class="model-cons-label">✗ ${currentLang==='ar'?'المخاطر':currentLang==='zh'?'风险':'Risks'}</div>
            <ul class="model-list">${arr(m.risks).map(r=>`<li>${esc(r)}</li>`).join('')}</ul>
          </div>
        </div>
      </div>`
    ).join('');
    set('models-reminder', s.firstStageReminder);
  }

  // ---- Priority Map ----
  function renderPriorityMap(d) {
    const s = d.priorityMap; if (!s) return;
    set('priority-label', s.sectionLabel);
    set('priority-title', s.title);
    set('priority-subtitle', s.subtitle);
    const classes = ['p1','p2','p3','p4'];
    const grid = document.getElementById('priority-grid');
    if (grid) grid.innerHTML = arr(s.priorities).map((p, i) =>
      `<div class="priority-card ${classes[i]||''}">
        <div class="priority-level">${esc(p.level)}</div>
        <div class="priority-title">${esc(p.title)}</div>
        <div class="priority-desc">${esc(p.description)}</div>
        <ul class="priority-list">${arr(p.items).map(it=>`<li>${esc(it)}</li>`).join('')}</ul>
      </div>`
    ).join('');
    set('priority-decision', s.decisionRule);
  }

  // ---- China Strategy ----
  function renderChinaStrategy(d) {
    const s = d.chinaPartnerStrategy; if (!s) return;
    set('china-label', s.sectionLabel);
    set('china-title', s.title);
    set('china-subtitle', s.subtitle);
    const types = document.getElementById('supplier-types');
    if (types) types.innerHTML = arr(s.supplierTypes).map(t =>
      `<span class="supplier-tag">${esc(t)}</span>`
    ).join('');
    const questions = document.getElementById('questions-list');
    if (questions) questions.innerHTML = arr(s.keyQuestions).map(q =>
      `<div class="question-item">${esc(q)}</div>`
    ).join('');
    const scoring = document.getElementById('scoring-tbody');
    if (scoring) scoring.innerHTML = arr(s.scoringTable).map(r =>
      `<tr><td>${esc(r.dimension)}</td><td class="weight-cell">${esc(r.weight)}</td></tr>`
    ).join('');
    const contract = document.getElementById('contract-list');
    if (contract) contract.innerHTML = arr(s.contractRequirements).map(r =>
      `<div class="contract-item">${esc(r)}</div>`
    ).join('');
    set('china-conclusion', s.conclusion);
  }

  // ---- Roadmap ----
  function renderRoadmap(d) {
    const s = d.roadmap; if (!s) return;
    set('roadmap-label', s.sectionLabel);
    set('roadmap-title', s.title);
    set('roadmap-subtitle', s.subtitle);
    const tl = document.getElementById('roadmap-timeline');
    if (tl) tl.innerHTML = arr(s.phases).map(p =>
      `<div class="roadmap-phase">
        <div class="phase-header">
          <span class="phase-badge">${esc(p.phase)}</span>
          <span class="phase-time">${esc(p.time)}</span>
          <span class="phase-title">${esc(p.title)}</span>
        </div>
        <div class="phase-objective">${esc(p.objective)}</div>
        <div class="phase-details-grid">
          <div class="phase-col tasks">
            <div class="phase-col-title">${currentLang==='ar'?'المهام':currentLang==='zh'?'核心任务':'Tasks'}</div>
            <ul class="phase-list">${arr(p.tasks).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
          </div>
          <div class="phase-col outputs">
            <div class="phase-col-title">${currentLang==='ar'?'المخرجات':currentLang==='zh'?'阶段产出':'Outputs'}</div>
            <ul class="phase-list">${arr(p.outputs).map(o=>`<li>${esc(o)}</li>`).join('')}</ul>
          </div>
        </div>
        <div class="phase-col risks" style="margin-top:0.75rem">
          <div class="phase-col-title">${currentLang==='ar'?'المخاطر':currentLang==='zh'?'主要风险':'Risks'}</div>
          <ul class="phase-list">${arr(p.risks).map(r=>`<li>${esc(r)}</li>`).join('')}</ul>
        </div>
      </div>`
    ).join('');
  }

  // ---- Organization ----
  function renderOrganization(d) {
    const s = d.organization; if (!s) return;
    set('org-label', s.sectionLabel);
    set('org-title', s.title);
    set('org-subtitle', s.subtitle);
    const icons = ['🎯','⚡','👷','💾','⚖️','📋','🤝'];
    const grid = document.getElementById('org-grid');
    if (grid) grid.innerHTML = arr(s.roles).map((r, i) =>
      `<div class="role-card">
        <div class="role-icon">${icons[i]||'🔹'}</div>
        <div class="role-name">${esc(r.role)}</div>
        <ul class="role-resp-list">${arr(r.responsibilities).map(resp=>`<li>${esc(resp)}</li>`).join('')}</ul>
      </div>`
    ).join('');
    set('org-talent', s.talentPrinciple);
  }

  // ---- Risk & Compliance ----
  function renderRiskCompliance(d) {
    const s = d.riskCompliance; if (!s) return;
    set('risks-label', s.sectionLabel);
    set('risks-title', s.title);
    set('risks-subtitle', s.subtitle);
    const how = currentLang==='ar'?'كيف يظهر':currentLang==='zh'?'如何体现':'How It Appears';
    const why = currentLang==='ar'?'لماذا مهم':currentLang==='zh'?'为何重要':'Why It Matters';
    const mit = currentLang==='ar'?'الحلول':currentLang==='zh'?'应对措施':'Mitigation';
    const grid = document.getElementById('risks-grid');
    if (grid) grid.innerHTML = arr(s.risks).map(r =>
      `<div class="risk-card">
        <div class="risk-title">${esc(r.title)}</div>
        <div class="risk-mitigation-label">${how}</div>
        <div class="risk-how">${esc(r.howItAppears)}</div>
        <div class="risk-mitigation-label">${why}</div>
        <div class="risk-why">${esc(r.whyItMatters)}</div>
        <div class="risk-mitigation-label">→ ${mit}</div>
        <ul class="risk-mitigation-list">${arr(r.mitigation).map(m=>`<li>${esc(m)}</li>`).join('')}</ul>
      </div>`
    ).join('');
    const rl = document.getElementById('red-lines-list');
    if (rl) rl.innerHTML = arr(s.redLines).map(l => `<li>${esc(l)}</li>`).join('');
    const rlt = document.getElementById('red-lines-title');
    if (rlt) rlt.textContent = currentLang==='ar'?'الخطوط الحمراء — لا تجاوز':currentLang==='zh'?'红线 — 绝对禁止':'Red Lines — Non-Negotiable';
  }

  // ---- Financial ----
  function renderFinancial(d) {
    const s = d.financialEvaluation; if (!s) return;
    set('financial-label', s.sectionLabel);
    set('financial-title', s.title);
    set('financial-subtitle', s.subtitle);
    const items = document.getElementById('eval-items');
    if (items) items.innerHTML = arr(s.evaluationItems).map(i =>
      `<div class="eval-item">${esc(i)}</div>`
    ).join('');
    set('poc-scale-rule', s.pocScaleRule);
    const cats = document.getElementById('invest-categories');
    if (cats) cats.innerHTML = arr(s.investmentCategories).map(c =>
      `<div class="invest-cat">
        <div class="invest-cat-label">${esc(c.category)}</div>
        <div class="invest-cat-desc">${esc(c.description)}</div>
        <div class="invest-cat-rec">${esc(c.recommendation)}</div>
      </div>`
    ).join('');
  }

  // ---- Checklist ----
  function renderChecklist(d) {
    const s = d.actionChecklist; if (!s) return;
    set('checklist-label', s.sectionLabel);
    set('checklist-title', s.title);
    set('checklist-subtitle', s.subtitle);
    const periods = document.getElementById('checklist-periods');
    if (periods) periods.innerHTML = arr(s.periods).map(p =>
      `<div class="checklist-period">
        <div class="period-label">${esc(p.period)}</div>
        <div class="period-title">${esc(p.title)}</div>
        <ul class="check-list">${arr(p.actions).map(a =>
          `<li onclick="this.classList.toggle('checked')">
            <span class="checkbox"></span>
            <span>${esc(a)}</span>
          </li>`
        ).join('')}</ul>
      </div>`
    ).join('');
  }

  // ---- Footer ----
  function renderFooter(d) {
    const s = d.footer; if (!s) return;
    set('footer-statement', s.statement);
    set('footer-copy', s.copyright);
  }

  // Helper: set text content safely
  function set(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== '') el.textContent = value;
  }

  return { apply, getCurrentLang: () => currentLang };
})();
