/**
 * Njabulo Bongani Xulu — Portfolio Interactive Logic
 * Plain vanilla JavaScript (ES6+), zero frameworks, GitHub Pages ready.
 *
 * Modules:
 * 1. Masthead SAST Clock & Mobile Navigation
 * 2. Portrait Fallback Handler
 * 3. Hero Interactive Command Line (help, about, projects, skills, contact, clear)
 * 4. Ventures Board Expandable Cards
 * 5. Thryve Municipal Finance Health Checker (Illustrative – simplified model)
 * 6. Quant Research Equity Curve Simulation (Chart.js, Illustrative data)
 * 7. Filterable Skills Directory
 * 8. Accessible Clipboard Copy Handler
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.addEventListener('DOMContentLoaded', function () {
    initClockAndYear();
    initNavigation();
    initPortraitFallback();
    initTerminal();
    initVenturesBoard();
    initThryveDemo();
    initQuantDemo();
    initSkillsFilter();
    initClipboardButtons();
  });

  /* ========================================================================
     1. MASTHEAD SAST CLOCK & FOOTER YEAR
     ======================================================================== */
  function initClockAndYear() {
    const clockEl = document.getElementById('sast-clock');
    const yearEl = document.getElementById('footer-year');

    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    if (!clockEl) return;

    function updateClock() {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-ZA', {
          timeZone: 'Africa/Johannesburg',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        clockEl.textContent = 'SAST ' + formatter.format(now);
      } catch (err) {
        clockEl.textContent = 'SAST (UTC+2)';
      }
    }

    updateClock();
    window.setInterval(updateClock, 1000);
  }

  /* ========================================================================
     2. MOBILE NAVIGATION TOGGLE
     ======================================================================== */
  function initNavigation() {
    const toggleBtn = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggleBtn || !nav) return;

    function closeNav() {
      nav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggleBtn.focus();
      }
    });
  }

  /* ========================================================================
     3. PORTRAIT FALLBACK (IF 24602.JPG IS MISSING)
     ======================================================================== */
  function initPortraitFallback() {
    const img = document.getElementById('portrait-img');
    const fallback = document.getElementById('portrait-fallback');
    if (!img || !fallback) return;

    function showFallback() {
      img.hidden = true;
      fallback.hidden = false;
    }

    img.addEventListener('error', showFallback);

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  }

  /* ========================================================================
     4. HERO INTERACTIVE COMMAND LINE
     ======================================================================== */
  function initTerminal() {
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const chips = document.querySelectorAll('.term-chip');

    if (!form || !input || !output) return;

    const history = [];
    let historyIdx = -1;

    const commands = {
      help: function () {
        return createBlock([
          'Available commands:',
          '  help     — Display this command index',
          '  about    — Profile, location, and academic background',
          '  projects — Active ventures with current build status',
          '  skills   — Capabilities grouped by Economics, Data, and Code',
          '  contact  — Direct email and WhatsApp channels',
          '  clear    — Reset terminal log'
        ]);
      },
      about: function () {
        return createBlock([
          'Njabulo Bongani Xulu (20) — Port Shepstone, South Africa.',
          'Education: BCom Economics & Human Resource Management, University of Zululand (completed 2026, graduating May 2027).',
          'Focus: Building practical systems that convert economic, fiscal, and market data into structured decisions.'
        ]);
      },
      projects: function () {
        return createBlock([
          '[LIVE]           OmniScale — South African services business focused on operational and digital execution.',
          '[IN DEVELOPMENT] Thryve — Economic intelligence platform for municipal finance, labour, and sector metrics.',
          '[RESEARCH]       Systematic Quant Research — Rule-based FX and gold research focused on data hygiene and out-of-sample testing.'
        ], '#ventures', 'Jump to Ventures Board');
      },
      skills: function () {
        return createBlock([
          'ECONOMICS: Macro/Microeconomics, Fiscal Policy Analysis, FX Market Analysis, Organizational Development, Human Resource Management.',
          'DATA:      Econometrics, Workforce Analytics, Excel.',
          'CODE:      Python, HTML/CSS.'
        ], '#skills', 'Jump to Filterable Skills List');
      },
      contact: function () {
        return createBlock([
          'Email:     [Nxulu6118@gmail.com]',
          'Profile:   []',
          'WhatsApp:  [WHATSAPP: 081 874 5619]'
        ], '#contact', 'Jump to Contact Section');
      }
    };

    function createBlock(lines, jumpHref, jumpLabel) {
      const container = document.createElement('div');
      container.className = 'term-block';

      lines.forEach(function (lineText) {
        const p = document.createElement('p');
        p.textContent = lineText;
        container.appendChild(p);
      });

      if (jumpHref && jumpLabel) {
        const p = document.createElement('p');
        const link = document.createElement('a');
        link.href = jumpHref;
        link.textContent = '-> ' + jumpLabel;
        p.appendChild(link);
        container.appendChild(p);
      }

      return container;
    }

    function runCommand(rawInput) {
      const cleaned = rawInput.trim();
      if (!cleaned) return;

      const cmdKey = cleaned.toLowerCase();
      history.unshift(cleaned);
      historyIdx = -1;

      if (cmdKey === 'clear') {
        output.textContent = '';
        const cleared = document.createElement('div');
        cleared.className = 'term-line term-muted';
        cleared.textContent = 'Terminal cleared. Type "help" to list commands.';
        output.appendChild(cleared);
        return;
      }

      const echoLine = document.createElement('div');
      echoLine.className = 'term-line term-echo';
      echoLine.textContent = 'nxulu@za:~$ ' + cleaned;
      output.appendChild(echoLine);

      if (Object.prototype.hasOwnProperty.call(commands, cmdKey)) {
        output.appendChild(commands[cmdKey]());
      } else {
        const errLine = document.createElement('div');
        errLine.className = 'term-line term-error';
        errLine.textContent = 'Unrecognised command: "' + cleaned + '". Type "help" for valid options.';
        output.appendChild(errLine);
      }

      output.scrollTop = output.scrollHeight;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      runCommand(input.value);
      input.value = '';
    });

    // Up/Down history recall and Tab completion
    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowUp') {
        if (history.length > 0 && historyIdx < history.length - 1) {
          event.preventDefault();
          historyIdx += 1;
          input.value = history[historyIdx];
        }
      } else if (event.key === 'ArrowDown') {
        if (historyIdx > 0) {
          event.preventDefault();
          historyIdx -= 1;
          input.value = history[historyIdx];
        } else if (historyIdx === 0) {
          event.preventDefault();
          historyIdx = -1;
          input.value = '';
        }
      } else if (event.key === 'Tab') {
        const partial = input.value.trim().toLowerCase();
        if (!partial) return;
        const allCmds = Object.keys(commands).concat(['clear']);
        const match = allCmds.find(function (c) {
          return c.startsWith(partial);
        });
        if (match) {
          event.preventDefault();
          input.value = match;
        }
      }
    });

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        const cmd = chip.getAttribute('data-cmd');
        if (cmd) {
          runCommand(cmd);
        }
      });
    });
  }

  /* ========================================================================
     5. VENTURES BOARD (ACCESSIBLE EXPANDABLE CARDS)
     ======================================================================== */
  function initVenturesBoard() {
    const cards = document.querySelectorAll('.venture-card');
    if (!cards.length) return;

    cards.forEach(function (card) {
      const trigger = card.querySelector('.venture-trigger');
      const panel = card.querySelector('.venture-details');
      const actionText = card.querySelector('.action-text');
      const indicator = card.querySelector('.action-indicator');

      if (!trigger || !panel) return;

      trigger.addEventListener('click', function () {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const nextState = !isExpanded;

        trigger.setAttribute('aria-expanded', String(nextState));
        panel.hidden = !nextState;
        card.classList.toggle('is-expanded', nextState);

        if (actionText) {
          actionText.textContent = nextState ? 'CLOSE BRIEF' : 'INSPECT BRIEF';
        }
        if (indicator) {
          indicator.textContent = nextState ? '−' : '+';
        }
      });
    });
  }

  /* ========================================================================
     6. THRYVE TEASER DEMO — MUNICIPAL FINANCE HEALTH CHECKER
     (Illustrative – simplified model)
     ======================================================================== */
  function initThryveDemo() {
    const ratioSlider = document.getElementById('slider-ratio');
    const collectionSlider = document.getElementById('slider-collection');
    const capexSlider = document.getElementById('slider-capex');

    const ratioOut = document.getElementById('val-ratio');
    const collectionOut = document.getElementById('val-collection');
    const capexOut = document.getElementById('val-capex');

    const scoreEl = document.getElementById('thryve-score');
    const bandEl = document.getElementById('thryve-band');
    const fillEl = document.getElementById('thryve-meter-fill');
    const explanationEl = document.getElementById('thryve-explanation');

    const subRatioEl = document.getElementById('sub-ratio');
    const subCollectionEl = document.getElementById('sub-collection');
    const subCapexEl = document.getElementById('sub-capex');

    const presetBtns = document.querySelectorAll('.preset-btn');

    if (!ratioSlider || !collectionSlider || !capexSlider) return;

    function scoreCurrentRatio(val) {
      if (val < 0.5) return Math.round((val / 0.5) * 20);
      if (val < 1.0) return Math.round(20 + ((val - 0.5) / 0.5) * 30);
      if (val < 1.5) return Math.round(50 + ((val - 1.0) / 0.5) * 35);
      if (val <= 2.2) return Math.round(85 + ((val - 1.5) / 0.7) * 15);
      // Very high ratio suggests unallocated cash rather than immediate distress
      return Math.max(82, Math.round(100 - (val - 2.2) * 18));
    }

    function scoreCollection(val) {
      if (val < 60) return Math.round(((val - 40) / 20) * 25);
      if (val < 85) return Math.round(25 + ((val - 60) / 25) * 40);
      if (val < 95) return Math.round(65 + ((val - 85) / 10) * 27);
      return Math.round(92 + ((val - 95) / 5) * 8);
    }

    function scoreCapex(val) {
      if (val < 50) return Math.round(((val - 20) / 30) * 35);
      if (val < 85) return Math.round(35 + ((val - 50) / 35) * 40);
      if (val < 95) return Math.round(75 + ((val - 85) / 10) * 17);
      if (val <= 100) return Math.round(92 + ((val - 95) / 5) * 8);
      // Overspending capital budget signals unauthorised or unfunded expenditure risk
      return Math.max(40, Math.round(100 - (val - 100) * 3.5));
    }

    function buildExplanation(ratio, collection, capex, composite) {
      if (ratio < 1.0 && collection < 80) {
        return 'Short-term obligations exceed liquid assets while weak revenue collection deepens cash-flow strain.';
      }
      if (ratio < 1.0) {
        return 'Current liabilities outweigh short-term assets, pointing to acute working-capital liquidity pressure.';
      }
      if (collection < 75) {
        return 'Heavy billing shortfalls indicate growing unpaid consumer debt that will erode future cash reserves.';
      }
      if (capex > 103) {
        return 'Capital expenditure exceeds budgeted limits, signalling potential unauthorised or unfunded spending.';
      }
      if (capex < 65 && ratio >= 1.4 && collection >= 85) {
        return 'Balance-sheet liquidity is steady, but low capital budget execution shows stalled infrastructure delivery.';
      }
      if (composite >= 78) {
        return 'Liquidity, debtors collection, and capital budget execution sit within sustainable municipal operating norms.';
      }
      if (composite >= 50) {
        return 'Core finances remain functional, though below-norm collection or capital execution narrows fiscal headroom.';
      }
      return 'Multiple financial ratios fall well below benchmark, indicating elevated risk of service-delivery disruption.';
    }

    function updateModel() {
      const ratio = parseFloat(ratioSlider.value);
      const collection = parseInt(collectionSlider.value, 10);
      const capex = parseInt(capexSlider.value, 10);

      ratioOut.textContent = ratio.toFixed(2) + 'x';
      collectionOut.textContent = collection + '%';
      capexOut.textContent = capex + '%';

      const sRatio = scoreCurrentRatio(ratio);
      const sCollection = scoreCollection(collection);
      const sCapex = scoreCapex(capex);

      const composite = Math.round(sRatio * 0.4 + sCollection * 0.4 + sCapex * 0.2);

      scoreEl.textContent = String(composite);
      subRatioEl.textContent = sRatio + ' / 100';
      subCollectionEl.textContent = sCollection + ' / 100';
      subCapexEl.textContent = sCapex + ' / 100';

      fillEl.style.width = composite + '%';

      bandEl.classList.remove('band-sound', 'band-constrained', 'band-distressed');

      if (composite >= 75) {
        bandEl.textContent = 'SOUND';
        bandEl.classList.add('band-sound');
        scoreEl.style.color = 'var(--state-sound)';
        fillEl.style.backgroundColor = 'var(--state-sound)';
      } else if (composite >= 50) {
        bandEl.textContent = 'CONSTRAINED';
        bandEl.classList.add('band-constrained');
        scoreEl.style.color = 'var(--state-warn)';
        fillEl.style.backgroundColor = 'var(--state-warn)';
      } else {
        bandEl.textContent = 'DISTRESSED';
        bandEl.classList.add('band-distressed');
        scoreEl.style.color = 'var(--state-distress)';
        fillEl.style.backgroundColor = 'var(--state-distress)';
      }

      explanationEl.textContent = buildExplanation(ratio, collection, capex, composite);
    }

    ratioSlider.addEventListener('input', updateModel);
    collectionSlider.addEventListener('input', updateModel);
    capexSlider.addEventListener('input', updateModel);

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        ratioSlider.value = btn.getAttribute('data-ratio') || '1.35';
        collectionSlider.value = btn.getAttribute('data-collection') || '84';
        capexSlider.value = btn.getAttribute('data-capex') || '78';
        updateModel();
      });
    });

    updateModel();
  }

  /* ========================================================================
     7. QUANT RESEARCH DEMO — SMA CROSSOVER VS. BUY-AND-HOLD
     (Illustrative data with realistic regime switching & no lookahead bias)
     ======================================================================== */
  function initQuantDemo() {
    const canvas = document.getElementById('quant-chart');
    const fallback = document.getElementById('chart-fallback');
    const regenBtn = document.getElementById('regen-data-btn');
    const regimeEl = document.getElementById('quant-regime');

    const maRetEl = document.getElementById('metric-ma-ret');
    const bhRetEl = document.getElementById('metric-bh-ret');
    const maDdEl = document.getElementById('metric-ma-dd');
    const bhDdEl = document.getElementById('metric-bh-dd');
    const tradesEl = document.getElementById('metric-trades');

    if (!canvas || !regenBtn) return;

    let chartInstance = null;

    // Box-Muller normal variate generator
    function randNormal() {
      let u = 0;
      let v = 0;
      while (u === 0) u = Math.random();
      while (v === 0) v = Math.random();
      return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    }

    function computeSMA(series, period, idx) {
      let sum = 0;
      for (let i = idx - period + 1; i <= idx; i += 1) {
        sum += series[i];
      }
      return sum / period;
    }

    function computeMaxDrawdown(curve) {
      let peak = curve[0];
      let maxDd = 0;
      for (let i = 1; i < curve.length; i += 1) {
        if (curve[i] > peak) {
          peak = curve[i];
        }
        const dd = (curve[i] - peak) / peak;
        if (dd < maxDd) {
          maxDd = dd;
        }
      }
      return maxDd * 100;
    }

    function runSimulation() {
      const warmup = 30;
      const activeDays = 220;
      const totalDays = warmup + activeDays;
      const fastWindow = 10;
      const slowWindow = 30;
      const txCost = 0.0005; // 5 bps per regime switch

      // Build 3 distinct synthetic regimes so paths naturally vary between trending and choppy
      const regimePool = [
        { drift: 0.0010, vol: 0.011 },  // steady uptrend
        { drift: -0.0009, vol: 0.014 }, // sustained drawdown
        { drift: 0.0001, vol: 0.016 },  // choppy / whipsaw
        { drift: 0.0005, vol: 0.019 }   // volatile expansion
      ];

      const chosenRegimes = [
        regimePool[Math.floor(Math.random() * regimePool.length)],
        regimePool[Math.floor(Math.random() * regimePool.length)],
        regimePool[Math.floor(Math.random() * regimePool.length)]
      ];

      const prices = [100];
      let absMoveSum = 0;

      for (let t = 1; t <= totalDays; t += 1) {
        const segment = Math.min(2, Math.floor((t / totalDays) * 3));
        const reg = chosenRegimes[segment];
        const dailyRet = reg.drift + reg.vol * randNormal();
        const clampedRet = Math.max(-0.08, Math.min(0.08, dailyRet));
        const nextPrice = prices[t - 1] * (1 + clampedRet);
        if (t > warmup) {
          absMoveSum += Math.abs(clampedRet);
        }
        prices.push(nextPrice);
      }

      const labels = [];
      const bhCurve = [];
      const maCurve = [];

      const basePrice = prices[warmup];
      let maEquity = 100;
      let prevPos = 0;
      let switches = 0;

      for (let t = warmup; t <= totalDays; t += 1) {
        const dayIndex = t - warmup;
        labels.push('D' + dayIndex);

        // Buy-and-Hold indexed to 100 at start of evaluation window
        bhCurve.push(Number(((prices[t] / basePrice) * 100).toFixed(2)));

        if (t === warmup) {
          const initFast = computeSMA(prices, fastWindow, t);
          const initSlow = computeSMA(prices, slowWindow, t);
          prevPos = initFast > initSlow ? 1 : 0;
          maCurve.push(100);
          continue;
        }

        // Strict no-lookahead: position for day t is based on SMAs observed at t - 1
        const fastPrev = computeSMA(prices, fastWindow, t - 1);
        const slowPrev = computeSMA(prices, slowWindow, t - 1);
        const pos = fastPrev > slowPrev ? 1 : 0;

        if (pos !== prevPos) {
          maEquity *= 1 - txCost;
          switches += 1;
        }

        if (pos === 1) {
          const dayReturn = (prices[t] - prices[t - 1]) / prices[t - 1];
          maEquity *= 1 + dayReturn;
        }

        prevPos = pos;
        maCurve.push(Number(maEquity.toFixed(2)));
      }

      const maTotalRet = maCurve[maCurve.length - 1] - 100;
      const bhTotalRet = bhCurve[bhCurve.length - 1] - 100;
      const maMaxDd = computeMaxDrawdown(maCurve);
      const bhMaxDd = computeMaxDrawdown(bhCurve);

      // Efficiency ratio classifies whether generated path was directional or choppy
      const netLogMove = Math.abs(Math.log(prices[totalDays] / basePrice));
      const efficiency = absMoveSum > 0 ? netLogMove / absMoveSum : 0;
      let regimeLabel = 'REGIME: MIXED / CHOPPY';
      if (efficiency >= 0.14) {
        regimeLabel = bhTotalRet >= 0 ? 'REGIME: DIRECTIONAL UP' : 'REGIME: DIRECTIONAL DOWN';
      }

      return {
        labels: labels,
        bhCurve: bhCurve,
        maCurve: maCurve,
        maTotalRet: maTotalRet,
        bhTotalRet: bhTotalRet,
        maMaxDd: maMaxDd,
        bhMaxDd: bhMaxDd,
        switches: switches,
        regimeLabel: regimeLabel
      };
    }

    function formatPct(value) {
      const sign = value > 0 ? '+' : '';
      return sign + value.toFixed(1) + '%';
    }

    function setSignedMetric(el, value) {
      if (!el) return;
      el.textContent = formatPct(value);
      el.classList.remove('metric-pos', 'metric-neg');
      if (value > 0.05) {
        el.classList.add('metric-pos');
      } else if (value < -0.05) {
        el.classList.add('metric-neg');
      }
    }

    function renderSimulation() {
      const sim = runSimulation();

      if (regimeEl) regimeEl.textContent = sim.regimeLabel;
      setSignedMetric(maRetEl, sim.maTotalRet);
      setSignedMetric(bhRetEl, sim.bhTotalRet);
      if (maDdEl) maDdEl.textContent = sim.maMaxDd.toFixed(1) + '%';
      if (bhDdEl) bhDdEl.textContent = sim.bhMaxDd.toFixed(1) + '%';
      if (tradesEl) tradesEl.textContent = String(sim.switches);

      if (typeof window.Chart === 'undefined') {
        if (fallback) fallback.hidden = false;
        return;
      }

      if (fallback) fallback.hidden = true;

      if (chartInstance) {
        chartInstance.data.labels = sim.labels;
        chartInstance.data.datasets[0].data = sim.maCurve;
        chartInstance.data.datasets[1].data = sim.bhCurve;
        chartInstance.update(prefersReducedMotion ? 'none' : undefined);
        return;
      }

      try {
        chartInstance = new window.Chart(canvas.getContext('2d'), {
          type: 'line',
          data: {
            labels: sim.labels,
            datasets: [
              {
                label: '10/30 SMA Strategy (Illustrative)',
                data: sim.maCurve,
                borderColor: '#d9a441',
                backgroundColor: 'rgba(217, 164, 65, 0.08)',
                borderWidth: 2,
                pointRadius: 0,
                pointHoverRadius: 4,
                tension: 0.1
              },
              {
                label: 'Buy & Hold Benchmark (Illustrative)',
                data: sim.bhCurve,
                borderColor: '#8b949d',
                borderDash: [5, 4],
                borderWidth: 1.5,
                pointRadius: 0,
                pointHoverRadius: 4,
                tension: 0.1
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: prefersReducedMotion ? false : { duration: 240 },
            interaction: {
              mode: 'index',
              intersect: false
            },
            plugins: {
              legend: {
                display: true,
                position: 'top',
                align: 'start',
                labels: {
                  color: '#b6bdc4',
                  boxWidth: 14,
                  boxHeight: 2,
                  padding: 14,
                  font: {
                    family: "'IBM Plex Mono', monospace",
                    size: 11
                  }
                }
              },
              tooltip: {
                backgroundColor: '#111417',
                titleColor: '#eceae4',
                bodyColor: '#b6bdc4',
                borderColor: '#363e47',
                borderWidth: 1,
                padding: 10,
                titleFont: { family: "'IBM Plex Mono', monospace", size: 11 },
                bodyFont: { family: "'IBM Plex Mono', monospace", size: 11 },
                callbacks: {
                  label: function (ctx) {
                    return ctx.dataset.label + ': ' + Number(ctx.parsed.y).toFixed(2);
                  }
                }
              }
            },
            scales: {
              x: {
                grid: {
                  color: '#1b2026',
                  drawBorder: false
                },
                ticks: {
                  color: '#8b949d',
                  maxTicksLimit: 7,
                  font: {
                    family: "'IBM Plex Mono', monospace",
                    size: 10
                  }
                }
              },
              y: {
                grid: {
                  color: '#1b2026',
                  drawBorder: false
                },
                ticks: {
                  color: '#8b949d',
                  font: {
                    family: "'IBM Plex Mono', monospace",
                    size: 10
                  },
                  callback: function (value) {
                    return Number(value).toFixed(0);
                  }
                }
              }
            }
          }
        });
      } catch (err) {
        if (fallback) fallback.hidden = false;
      }
    }

    regenBtn.addEventListener('click', renderSimulation);
    renderSimulation();
  }

  /* ========================================================================
     8. SKILLS FILTERABLE LIST
     ======================================================================== */
  function initSkillsFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const rows = document.querySelectorAll('.skill-row');
    const statusEl = document.getElementById('skills-status');

    if (!buttons.length || !rows.length) return;

    const totalCount = rows.length;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter') || 'all';
        let visibleCount = 0;

        buttons.forEach(function (other) {
          const isMatch = other === btn;
          other.classList.toggle('is-active', isMatch);
          other.setAttribute('aria-pressed', String(isMatch));
        });

        rows.forEach(function (row) {
          const category = row.getAttribute('data-category');
          const show = filter === 'all' || category === filter;
          row.hidden = !show;
          if (show) visibleCount += 1;
        });

        if (statusEl) {
          const suffix = filter === 'all' ? '' : ' (' + filter + ')';
          statusEl.textContent = 'Showing ' + visibleCount + ' of ' + totalCount + ' skills' + suffix;
        }
      });
    });
  }

  /* ========================================================================
     9. ACCESSIBLE CLIPBOARD COPY (IFRAME & GITHUB PAGES SAFE)
     ======================================================================== */
  function initClipboardButtons() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    const feedback = document.getElementById('copy-feedback');
    if (!copyBtns.length) return;

    let clearTimer = null;

    function notify(message) {
      if (!feedback) return;
      feedback.textContent = message;
      if (clearTimer) window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(function () {
        feedback.textContent = '';
      }, 3000);
    }

    function fallbackCopy(text) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(textarea);
      return ok;
    }

    copyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const text = btn.getAttribute('data-copy');
        if (!text) return;

        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(
            function () {
              notify('Copied to clipboard: ' + text);
            },
            function () {
              const copied = fallbackCopy(text);
              notify(copied ? 'Copied to clipboard: ' + text : 'Copy manually: ' + text);
            }
          );
        } else {
          const copied = fallbackCopy(text);
          notify(copied ? 'Copied to clipboard: ' + text : 'Copy manually: ' + text);
        }
      });
    });
  }
})();
