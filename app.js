/* ========================================
   A320 CHECKLIST · ToLiss Interactive
   核心逻辑 · 数据解析 · 状态管理 · 可视化
   ======================================== */

(function () {
  'use strict';

  // ============== 全局状态 ==============
  const STORAGE_KEY = 'a320-checklist-state-v2';
  const App = {
    sections: [],         // 解析后的章节数据
    state: {},            // { 'sectionId:itemId': 'done' | 'na' | 'pending' }
    currentSection: 0,    // 当前章节索引
    naGroupCollapsed: {}, // NA group 折叠状态
    lastTap: 0,           // 双击检测
  };

  // ============== 工具函数 ==============
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const escapeHtml = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  function showToast(message, duration = 1800) {
    const el = $('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), duration);
  }

  function fmtNum(n) {
    return String(n).padStart(2, '0');
  }

  // ============== 数据解析 ==============
  function parseXML(xmlText) {
    const parser = new DOMParser();
    // Checklist.xml 缺少根容器，多个 <section*> 直接位于顶层，违反 XML 规则
    // 解析前用 <root> 包装，让所有 section 成为根元素的子节点
    const stripped = xmlText.replace(/^\s*<\?xml[^?]*\?>\s*/, '');
    const wrapped = '<root>' + stripped + '</root>';
    const xml = parser.parseFromString(wrapped, 'text/xml');

    // 检查解析错误
    const parserError = xml.querySelector('parsererror');
    if (parserError) {
      console.error('XML parse error:', parserError.textContent);
    }

    const root = xml.documentElement;
    const sectionNodes = Array.from(root ? root.children : []).filter(n => /^section\d+$/i.test(n.nodeName));

    return sectionNodes.map((secNode, secIdx) => {
      const titleNode = secNode.querySelector(':scope > title');
      const title = titleNode ? titleNode.textContent.trim() : `SECTION ${secIdx + 1}`;
      const items = [];

      const topLevelItems = Array.from(secNode.querySelectorAll(':scope > item'));
      topLevelItems.forEach((itemNode, itemIdx) => {
        const condition = itemNode.querySelector(':scope > condition');
        if (condition) {
          items.push({
            id: `s${secIdx}_c${itemIdx}`,
            type: 'condition',
            text: condition.textContent.trim(),
          });
          return;
        }

        const condNa = itemNode.querySelector(':scope > condition_na');
        if (condNa) {
          const textNode = condNa.querySelector(':scope > text');
          const condText = textNode ? textNode.textContent.trim() : '';
          const innerNodes = Array.from(condNa.querySelectorAll(':scope > item'));
          const innerItems = [];
          const innerMarkers = [];

          innerNodes.forEach((innerNode, innerIdx) => {
            const innerCond = innerNode.querySelector(':scope > condition');
            if (innerCond) {
              innerMarkers.push({
                id: `s${secIdx}_i${itemIdx}_n${innerIdx}_cond`,
                type: 'condition',
                text: innerCond.textContent.trim(),
              });
              return;
            }
            const parsed = parseCheckItem(innerNode, `s${secIdx}_i${itemIdx}_n${innerIdx}`);
            if (parsed) innerItems.push(parsed);
          });

          items.push({
            id: `s${secIdx}_i${itemIdx}_na`,
            type: 'na_block',
            text: condText,
            items: innerItems,
            markers: innerMarkers,
          });
          return;
        }

        const parsed = parseCheckItem(itemNode, `s${secIdx}_i${itemIdx}`);
        if (parsed) items.push(parsed);
      });

      return {
        index: secIdx,
        id: `section${secIdx + 1}`,
        title,
        items,
      };
    });
  }

  function parseCheckItem(itemNode, id) {
    const check = itemNode.querySelector(':scope > check');
    if (!check) return null;
    const criterion = itemNode.querySelector(':scope > criterion');
    const criterionUnchecked = itemNode.querySelector(':scope > criterion_unchecked');
    const criterionChecked = itemNode.querySelector(':scope > criterion_checked');

    return {
      id,
      type: 'check',
      check: check.textContent.trim(),
      criterion: criterion ? criterion.textContent.trim() : '',
      criterionUnchecked: criterionUnchecked ? criterionUnchecked.textContent.trim() : '',
      criterionChecked: criterionChecked ? criterionChecked.textContent.trim() : '',
    };
  }

  // ============== 状态管理 ==============
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        App.state = parsed.state || {};
        App.currentSection = parsed.currentSection || 0;
        App.naGroupCollapsed = parsed.naGroupCollapsed || {};
      }
    } catch (e) {
      console.warn('Failed to load state', e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        state: App.state,
        currentSection: App.currentSection,
        naGroupCollapsed: App.naGroupCollapsed,
      }));
    } catch (e) {
      console.warn('Failed to save state', e);
    }
  }

  function getItemStatus(key) {
    return App.state[key] || 'pending';
  }

  function setItemStatus(key, status) {
    if (status === 'pending') {
      delete App.state[key];
    } else {
      App.state[key] = status;
    }
    saveState();
  }

  function getItemCount(section) {
    let count = 0;
    section.items.forEach(item => {
      if (item.type === 'check') count += 1;
      else if (item.type === 'na_block') {
        count += item.items.length;
      }
    });
    return count;
  }

  function getSectionStats(section) {
    let total = 0, done = 0, na = 0;
    section.items.forEach(item => {
      if (item.type === 'check') {
        total += 1;
        const s = getItemStatus(item.id);
        if (s === 'done') done += 1;
        else if (s === 'na') na += 1;
      } else if (item.type === 'na_block') {
        item.items.forEach(sub => {
          total += 1;
          const s = getItemStatus(sub.id);
          if (s === 'done') done += 1;
          else if (s === 'na') na += 1;
        });
      }
    });
    return { total, done, na, pending: total - done - na };
  }

  function getOverallStats() {
    let total = 0, done = 0, na = 0;
    App.sections.forEach(sec => {
      const s = getSectionStats(sec);
      total += s.total;
      done += s.done;
      na += s.na;
    });
    return { total, done, na, pending: total - done - na };
  }

  // ============== 渲染 ==============
  function render() {
    renderSidebar();
    renderCurrentSection();
    renderPhaseTrack();
    renderStats();
  }

  function renderSidebar() {
    const list = $('sectionList');
    list.innerHTML = App.sections.map((sec, idx) => {
      const stats = getSectionStats(sec);
      const isActive = idx === App.currentSection;
      const dotClass = stats.done === stats.total && stats.total > 0
        ? 'has-progress'
        : (stats.na > 0 ? 'has-na' : '');
      const pct = stats.total > 0 ? Math.round((stats.done + stats.na) / stats.total * 100) : 0;
      const progressIcon = pct === 100 ? '✓' : (pct > 0 ? pct + '%' : '○');
      return `
        <div class="section-item ${isActive ? 'active' : ''} ${dotClass}" data-index="${idx}">
          <div class="si-num">${fmtNum(idx + 1)}</div>
          <div class="si-name">${escapeHtml(sec.title)}</div>
          <div class="si-progress">
            <span class="si-dot"></span>
            <span>${progressIcon}</span>
          </div>
        </div>
      `;
    }).join('');

    // 绑定点击
    list.querySelectorAll('.section-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.dataset.index, 10);
        goToSection(idx);
        closeSidebar();
      });
    });
  }

  function renderCurrentSection() {
    const sec = App.sections[App.currentSection];
    if (!sec) return;

    // 顶部指示
    $('currentSectionNum').textContent = fmtNum(App.currentSection + 1);
    $('currentSectionName').textContent = sec.title;
    $('sectionTitle').textContent = sec.title;
    $('phaseTag').textContent = `PHASE ${fmtNum(App.currentSection + 1)}`;

    const stats = getSectionStats(sec);
    $('currentSectionMeta').textContent = `${stats.done + stats.na} / ${stats.total} · ${stats.pending} 待完成`;

    // 进度环
    const pct = stats.total > 0 ? (stats.done + stats.na) / stats.total : 0;
    const circumference = 2 * Math.PI * 42;
    const ringFg = $('ringFg');
    ringFg.style.strokeDashoffset = circumference * (1 - pct);
    $('ringPct').textContent = Math.round(pct * 100) + '%';

    // 列表
    const checklist = $('checklist');
    checklist.innerHTML = renderItems(sec.items, 0);

    bindCheckItemEvents(checklist);

    // 底部导航
    $('footerPager').textContent = `${fmtNum(App.currentSection + 1)} / ${fmtNum(App.sections.length)}`;
    $('prevBtn').disabled = App.currentSection === 0;
    $('nextBtn').disabled = App.currentSection === App.sections.length - 1;

    // 滚动到顶部
    checklist.scrollTop = 0;
  }

  function renderItems(items, startNum) {
    let num = startNum;
    return items.map(item => {
      if (item.type === 'check') {
        num += 1;
        return renderCheckItem(item, num);
      } else if (item.type === 'na_block') {
        return renderNaBlock(item, num);
      } else if (item.type === 'condition') {
        return renderConditionMarker(item);
      }
      return '';
    }).join('');
  }

  function renderCheckItem(item, num) {
    const status = getItemStatus(item.id);
    const checkedClass = status === 'done' ? 'checked' : '';
    const naClass = status === 'na' ? 'na' : '';
    const displayText = status === 'done' && item.criterionChecked
      ? item.criterionChecked
      : (status === 'na' ? 'N/A' : (item.criterionUnchecked || item.criterion));

    return `
      <div class="check-item ${checkedClass} ${naClass}" data-id="${item.id}">
        <div class="ci-num">${fmtNum(num)}</div>
        <div class="ci-checkbox">
          <svg class="ci-check-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div class="ci-content">
          <div class="ci-text">
            <div class="ci-check-name">${escapeHtml(item.check)}</div>
          </div>
          <div class="ci-criterion">${escapeHtml(displayText || '—')}</div>
        </div>
        <button class="ci-action-btn ${status === 'na' ? 'na-active' : ''}" data-action="na" aria-label="标记 N/A">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>
    `;
  }

  function renderConditionMarker(item) {
    return `
      <div class="cond-marker">
        <div class="cond-marker-icon">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <span>${escapeHtml(item.text)}</span>
      </div>
    `;
  }

  function renderNaBlock(naItem, startNum) {
    const collapsed = App.naGroupCollapsed[naItem.id] ? 'collapsed' : '';
    const naCount = naItem.items.length;
    let num = startNum;
    let naDone = 0;
    naItem.items.forEach(i => {
      const s = getItemStatus(i.id);
      if (s === 'done' || s === 'na') naDone += 1;
    });

    return `
      <div class="cond-na-block ${collapsed}" data-na-id="${naItem.id}">
        <div class="cond-na-header" data-na-toggle="${naItem.id}">
          <div class="cond-na-icon">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div class="cond-na-title">${escapeHtml(naItem.text)}</div>
          <span class="cond-na-mark">${naDone} / ${naCount}</span>
          <div class="cond-na-toggle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
        <div class="cond-na-body">
          ${naItem.markers ? naItem.markers.map(m => renderConditionMarker(m)).join('') : ''}
          ${naItem.items.map(i => {
            num += 1;
            return renderCheckItem(i, num);
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderPhaseTrack() {
    const track = $('phaseTrack');
    track.innerHTML = App.sections.map((sec, idx) => {
      const stats = getSectionStats(sec);
      const isActive = idx === App.currentSection;
      let cls = '';
      if (stats.done + stats.na === stats.total && stats.total > 0) cls = 'done';
      else if (isActive) cls = 'active';
      else if (stats.done > 0) cls = 'partial';
      return `
        <div class="phase-node ${cls}" data-index="${idx}">
          <div class="pn-dot"></div>
          <div class="pn-name">${fmtNum(idx + 1)} · ${escapeHtml(sec.title)}</div>
        </div>
      `;
    }).join('');

    track.querySelectorAll('.phase-node').forEach(el => {
      el.addEventListener('click', () => {
        goToSection(parseInt(el.dataset.index, 10));
      });
    });
  }

  function renderStats() {
    const overall = getOverallStats();
    $('totalChecked').textContent = overall.done + overall.na;
    $('totalItems').textContent = overall.total;
    const pct = overall.total > 0 ? Math.round((overall.done + overall.na) / overall.total * 100) : 0;
    $('overallProgress').textContent = pct + '%';
    $('donutPct').textContent = pct + '%';

    $('statDone').textContent = overall.done;
    $('statPending').textContent = overall.pending;
    $('statNa').textContent = overall.na;

    const donePct = overall.total > 0 ? overall.done / overall.total * 100 : 0;
    const naPct = overall.total > 0 ? overall.na / overall.total * 100 : 0;
    const pendingPct = overall.total > 0 ? overall.pending / overall.total * 100 : 0;
    $('statBarDone').style.width = donePct + '%';
    $('statBarPending').style.width = pendingPct + '%';
    $('statBarNa').style.width = naPct + '%';

    // 圆环
    const C = 2 * Math.PI * 50;
    const doneFrac = overall.total > 0 ? overall.done / overall.total : 0;
    const naFrac = overall.total > 0 ? overall.na / overall.total : 0;
    $('donutDone').style.strokeDasharray = `${doneFrac * C} ${C}`;
    $('donutDone').style.strokeDashoffset = 0;
    $('donutNa').style.strokeDasharray = `${naFrac * C} ${C}`;
    $('donutNa').style.strokeDashoffset = -doneFrac * C;

    // 存储空间显示
    try {
      const bytes = new Blob([JSON.stringify(App.state)]).size;
      $('sbStorage').textContent = `LocalStorage: ${(bytes / 1024).toFixed(1)} KB`;
    } catch (e) {}
  }

  // ============== 事件绑定 ==============
  function bindCheckItemEvents(root) {
    // 检查项点击
    root.querySelectorAll('.check-item').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-action]')) return;
        if (e.target.closest('[data-na-toggle]')) return;
        toggleItem(el);
      });
    });

    // NA 按钮
    root.querySelectorAll('[data-action="na"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = btn.closest('.check-item');
        toggleNa(item);
      });
    });

    // NA group 折叠
    root.querySelectorAll('[data-na-toggle]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = el.dataset.naToggle;
        App.naGroupCollapsed[id] = !App.naGroupCollapsed[id];
        saveState();
        const block = el.closest('.cond-na-block');
        block.classList.toggle('collapsed');
      });
    });
  }

  function toggleItem(el) {
    const id = el.dataset.id;
    if (!id) return;
    const current = getItemStatus(id);
    const next = current === 'done' ? 'pending' : 'done';
    setItemStatus(id, next);

    // 触觉反馈 (iPad Safari 不支持，但视觉反馈)
    if (navigator.vibrate) navigator.vibrate(8);

    updateItemVisual(el, next);
    renderSidebar();
    renderPhaseTrack();
    renderStats();
    updateCurrentSectionMeta();
    updateRing();

    const sec = App.sections[App.currentSection];
    const stats = getSectionStats(sec);
    if (stats.done + stats.na === stats.total) {
      showToast(`✓ ${sec.title} 已完成`, 1500);
    }
  }

  function toggleNa(el) {
    const id = el.dataset.id;
    if (!id) return;
    const current = getItemStatus(id);
    const next = current === 'na' ? 'pending' : 'na';
    setItemStatus(id, next);
    if (navigator.vibrate) navigator.vibrate(8);

    updateItemVisual(el, next);
    renderSidebar();
    renderPhaseTrack();
    renderStats();
    updateCurrentSectionMeta();
    updateRing();
  }

  function updateItemVisual(el, status) {
    el.classList.remove('checked', 'na');
    if (status === 'done') el.classList.add('checked');
    else if (status === 'na') el.classList.add('na');

    const item = findItemById(el.dataset.id);
    if (!item) return;
    const criterionEl = el.querySelector('.ci-criterion');
    const naBtn = el.querySelector('[data-action="na"]');
    if (criterionEl) {
      if (status === 'done' && item.criterionChecked) {
        criterionEl.textContent = item.criterionChecked;
      } else if (status === 'na') {
        criterionEl.textContent = 'N/A';
      } else {
        criterionEl.textContent = item.criterionUnchecked || item.criterion || '—';
      }
    }
    if (naBtn) {
      naBtn.classList.toggle('na-active', status === 'na');
    }
  }

  function findItemById(id) {
    for (const sec of App.sections) {
      for (const item of sec.items) {
        if (item.id === id) return item;
        if (item.type === 'na_block') {
          for (const sub of item.items) {
            if (sub.id === id) return sub;
          }
        }
      }
    }
    return null;
  }

  function updateCurrentSectionMeta() {
    const sec = App.sections[App.currentSection];
    const stats = getSectionStats(sec);
    $('currentSectionMeta').textContent = `${stats.done + stats.na} / ${stats.total} · ${stats.pending} 待完成`;
  }

  function updateRing() {
    const sec = App.sections[App.currentSection];
    const stats = getSectionStats(sec);
    const pct = stats.total > 0 ? (stats.done + stats.na) / stats.total : 0;
    const C = 2 * Math.PI * 42;
    $('ringFg').style.strokeDashoffset = C * (1 - pct);
    $('ringPct').textContent = Math.round(pct * 100) + '%';
  }

  // ============== 章节导航 ==============
  function goToSection(idx) {
    if (idx < 0 || idx >= App.sections.length) return;
    App.currentSection = idx;
    saveState();
    render();
  }

  function nextSection() {
    if (App.currentSection < App.sections.length - 1) {
      goToSection(App.currentSection + 1);
      showToast(`→ ${App.sections[App.currentSection].title}`);
    }
  }

  function prevSection() {
    if (App.currentSection > 0) {
      goToSection(App.currentSection - 1);
      showToast(`← ${App.sections[App.currentSection].title}`);
    }
  }

  // ============== 侧边栏 ==============
  function openSidebar() {
    $('sidebar').classList.add('open');
    $('overlay').classList.add('show');
  }
  function closeSidebar() {
    $('sidebar').classList.remove('open');
    $('overlay').classList.remove('show');
  }

  // ============== 操作 ==============
  function resetAll() {
    if (!confirm('确认要清除所有检查项的勾选状态吗？此操作不可撤销。')) return;
    App.state = {};
    saveState();
    render();
    showToast('已重置全部进度');
  }

  function exportProgress() {
    const data = {
      version: 2,
      exportTime: new Date().toISOString(),
      overall: getOverallStats(),
      state: App.state,
      sections: App.sections.map(s => ({
        title: s.title,
        stats: getSectionStats(s),
      })),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `a320-checklist-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('进度已导出');
  }

  function showHelp() {
    $('helpModal').classList.add('show');
  }
  function closeHelp() {
    $('helpModal').classList.remove('show');
  }

  // ============== 时间更新 ==============
  function updateTime() {
    const now = new Date();
    const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    $('sbTime').textContent = t;
  }

  // ============== 手势支持 ==============
  function setupGestures() {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    const SWIPE_THRESHOLD = 80;

    document.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        touchEndX = e.changedTouches[0].clientX;
        touchEndY = e.changedTouches[0].clientY;
        const dx = touchEndX - touchStartX;
        const dy = touchEndY - touchStartY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_THRESHOLD) {
          if (dx > 0) {
            // 右滑 - 上一章
            prevSection();
          } else {
            // 左滑 - 下一章
            nextSection();
          }
        }
      }
    }, { passive: true });
  }

  // ============== 键盘支持 (桌面端) ==============
  function setupKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.target.matches('input, textarea')) return;
      switch (e.key) {
        case 'ArrowLeft': prevSection(); break;
        case 'ArrowRight': nextSection(); break;
        case 'r':
        case 'R':
          if (e.shiftKey) resetAll();
          break;
        case '?': showHelp(); break;
        case 'Escape': closeHelp(); closeSidebar(); break;
      }
    });
  }

  // ============== 启动画面 ==============
  function hideSplash() {
    const splash = $('splash');
    const splashStatus = $('splashStatus');
    splashStatus.textContent = '系统就绪';
    setTimeout(() => {
      splash.style.transition = 'opacity 0.5s, transform 0.5s';
      splash.style.opacity = '0';
      splash.style.transform = 'scale(1.1)';
      setTimeout(() => {
        splash.classList.add('hidden');
        $('app').classList.remove('hidden');
      }, 500);
    }, 400);
  }

  // ============== 初始化 ==============
  function init() {
    if (typeof XML_DATA === 'undefined') {
      console.error('XML_DATA not loaded');
      return;
    }

    const splashStatus = $('splashStatus');
    splashStatus.textContent = '正在解析检查单…';

    setTimeout(() => {
      App.sections = parseXML(XML_DATA);
      loadState();
      if (App.currentSection >= App.sections.length) App.currentSection = 0;

      splashStatus.textContent = '正在初始化界面…';

      setTimeout(() => {
        render();
        bindGlobalEvents();
        setupGestures();
        setupKeyboard();
        updateTime();
        setInterval(updateTime, 1000);

        splashStatus.textContent = '就绪';
        setTimeout(hideSplash, 200);
      }, 200);
    }, 100);
  }

  function bindGlobalEvents() {
    $('menuBtn').addEventListener('click', () => {
      $('sidebar').classList.contains('open') ? closeSidebar() : openSidebar();
    });
    $('overlay').addEventListener('click', closeSidebar);
    $('prevBtn').addEventListener('click', prevSection);
    $('nextBtn').addEventListener('click', nextSection);
    $('resetBtn').addEventListener('click', resetAll);
    $('qaReset').addEventListener('click', resetAll);
    $('qaExport').addEventListener('click', exportProgress);
    $('qaHelp').addEventListener('click', showHelp);
    $('closeHelp').addEventListener('click', closeHelp);
    $('helpModal').addEventListener('click', (e) => {
      if (e.target === $('helpModal')) closeHelp();
    });

    // 双击切换下一章
    document.addEventListener('dblclick', (e) => {
      if (e.target.closest('.check-item, .nav-btn, .icon-btn, .qa-btn')) return;
      nextSection();
    });
  }

  // ============== DOM 就绪后启动 ==============
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
