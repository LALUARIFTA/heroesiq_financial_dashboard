    const STORAGE_KEY = 'heroesiq_v2_complete_state';

    // Exact 11-Bar heights from the original screenshot (6 Primary Indigo bars + 5 Stone bars)
    const SUMMARY_BAR_PRESETS = {
      Weekly: [
        { label: 'Mon', pct: 46, val: '2.140,00', active: true },
        { label: 'Tue', pct: 36, val: '1.680,00', active: true },
        { label: 'Wed', pct: 88, val: '4.120,00', active: true },
        { label: 'Thu', pct: 77, val: '3.590,00', active: true },
        { label: 'Fri', pct: 60, val: '2.810,00', active: true },
        { label: 'Sat', pct: 82, val: '3.890,00', active: true },
        { label: 'Sun', pct: 68, val: '3.110,00', active: false },
        { label: 'M+1', pct: 44, val: '1.950,00', active: false },
        { label: 'T+1', pct: 56, val: '2.490,00', active: false },
        { label: 'W+1', pct: 39, val: '1.740,00', active: false },
        { label: 'T+2', pct: 78, val: '3.620,00', active: false }
      ],
      Monthly: [
        { label: 'W1', pct: 62, val: '8.420,00', active: true },
        { label: 'W2', pct: 74, val: '9.810,00', active: true },
        { label: 'W3', pct: 52, val: '6.940,00', active: true },
        { label: 'W4', pct: 92, val: '12.135,00', active: true },
        { label: 'W5', pct: 68, val: '8.873,00', active: true },
        { label: 'W6', pct: 84, val: '11.020,00', active: true },
        { label: 'W7', pct: 58, val: '7.400,00', active: false },
        { label: 'W8', pct: 71, val: '9.120,00', active: false },
        { label: 'W9', pct: 49, val: '6.300,00', active: false },
        { label: 'W10', pct: 63, val: '8.150,00', active: false },
        { label: 'W11', pct: 85, val: '10.940,00', active: false }
      ],
      Yearly: [
        { label: 'Jan', pct: 54, val: '21.400,00', active: true },
        { label: 'Feb', pct: 68, val: '25.460,00', active: true },
        { label: 'Mar', pct: 82, val: '31.200,00', active: true },
        { label: 'Apr', pct: 71, val: '27.800,00', active: true },
        { label: 'May', pct: 94, val: '37.272,00', active: true },
        { label: 'Jun', pct: 86, val: '33.900,00', active: true },
        { label: 'Jul', pct: 64, val: '24.100,00', active: false },
        { label: 'Aug', pct: 72, val: '28.500,00', active: false },
        { label: 'Sep', pct: 59, val: '22.900,00', active: false },
        { label: 'Oct', pct: 77, val: '29.700,00', active: false },
        { label: 'Nov', pct: 89, val: '35.100,00', active: false }
      ]
    };

    // Initial Default Transactions (First 2 rows match screenshot 100%: Guy Hawkins & Robert Fox)
    const DEFAULT_TRANSACTIONS = [
      {
        internalId: 'tx-1',
        name: 'Guy Hawkins',
        id: '#1298970',
        status: 'Completed',
        date: 'May 29, 2024',
        amount: 15.30,
        flowType: 'expense',
        category: 'Owes',
        starred: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80'
      },
      {
        internalId: 'tx-2',
        name: 'Robert Fox',
        id: '#1848230',
        status: 'Pending',
        date: 'May 11, 2024',
        amount: 23.00,
        flowType: 'expense',
        category: 'Contributions',
        starred: false,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80'
      },
      {
        internalId: 'tx-3',
        name: 'Esther Howard',
        id: '#1920411',
        status: 'Completed',
        date: 'May 08, 2024',
        amount: 450.00,
        flowType: 'income',
        category: 'Receipts',
        starred: true,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80'
      },
      {
        internalId: 'tx-4',
        name: 'Cameron Williamson',
        id: '#1450982',
        status: 'Completed',
        date: 'May 04, 2024',
        amount: 185.50,
        flowType: 'income',
        category: 'Receipts',
        starred: false,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80'
      },
      {
        internalId: 'tx-5',
        name: 'Brooklyn Simmons',
        id: '#1673290',
        status: 'Pending',
        date: 'Apr 28, 2024',
        amount: 64.20,
        flowType: 'expense',
        category: 'Owes',
        starred: false,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80'
      },
      {
        internalId: 'tx-6',
        name: 'Leslie Alexander',
        id: '#1104892',
        status: 'Completed',
        date: 'Apr 19, 2024',
        amount: 320.00,
        flowType: 'income',
        category: 'Contributions',
        starred: true,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&q=80'
      }
    ];

    const DEFAULT_WALLETS = [
      { id: 'w-1', name: 'Main Liquidity Vault', stream: 'Receipts • Primary', balance: 120560.00, last4: '8970', frozen: false, primary: true },
      { id: 'w-2', name: 'Alpha Yield Treasury', stream: 'Contributions • Staked', balance: 37272.00, last4: '4412', frozen: false, primary: false },
      { id: 'w-3', name: 'Corporate Credit Line', stream: 'Owes • Revolving', balance: 9230.00, last4: '2309', frozen: false, primary: false }
    ];

    const DEFAULT_SHARED_POOLS = [
      { id: 'sp-1', title: 'Q2 SaaS Syndicate Pool', partner: 'Guy Hawkins & Co.', amount: 1250.00, status: 'Active' },
      { id: 'sp-2', title: 'Cloud Infrastructure Split', partner: 'Robert Fox', amount: 340.00, status: 'Pending Settlement' },
      { id: 'sp-3', title: 'Tokyo Office Lease Pool', partner: 'Tengen Holdings', amount: 2800.00, status: 'Active' }
    ];

    const DEFAULT_SCHEDULED_BILLS = [
      { id: 'bill-1', title: 'AWS Production Cluster', day: 11, amount: 245.00, paid: false },
      { id: 'bill-2', title: 'Bloomberg Terminal License', day: 18, amount: 490.00, paid: true },
      { id: 'bill-3', title: 'Figma Enterprise Seat Split', day: 24, amount: 75.00, paid: false },
      { id: 'bill-4', title: 'HeroesIQ Vault Custody Fee', day: 29, amount: 15.30, paid: true }
    ];

    const DEFAULT_WATCHLIST = [
      { id: 'wl-1', name: 'S&P 500 Core Index Vault', ticker: 'VOO', current: 42500, target: 50000, change: '+12.4%' },
      { id: 'wl-2', name: 'Global AI & Semiconductor ETF', ticker: 'SMH', current: 28400, target: 35000, change: '+18.9%' },
      { id: 'wl-3', name: 'US Treasury 5.2% Yield Note', ticker: 'US10Y', current: 49660, target: 50000, change: '+5.2%' }
    ];

    const DEFAULT_SECURITY_LOGS = [
      { id: 'log-1', event: 'AES-256 Hardware Vault session authenticated for Uzui', time: 'Today, 08:40 AM', status: 'Verified' },
      { id: 'log-2', event: 'Guy Hawkins (#1298970) settlement verified (-$15.30)', time: 'May 29, 2024', status: 'Completed' },
      { id: 'log-3', event: '2FA Biometric Enclave signature check passed', time: 'May 28, 2024', status: 'Verified' }
    ];

    // Baseline numerical offsets so that with DEFAULT_TRANSACTIONS, the numbers match the exact screenshot 100%
    const BASELINE_OFFSETS = {
      income: 12135.00 - (450.00 + 185.50 + 320.00),
      paid: 8873.00 - (15.30 + 23.00 + 64.20),
      Receipts: 120560.00 - (450.00 + 185.50),
      Contributions: 37272.00 - (23.00 + 320.00),
      Owes: 9230.00 - (15.30 + 64.20)
    };

    let appState = {
      userName: 'Uzui',
      workspaceTitle: 'Principal Workspace',
      summaryPeriod: 'Weekly',
      activeRailModule: 'dashboard',
      transactions: [],
      wallets: [],
      sharedPools: [],
      scheduledBills: [],
      watchlist: [],
      securityLogs: [],
      securityConfig: {
        twoFactor: true,
        biometric: true,
        freezeNewCards: false,
        dailyLimit: 25000
      },
      messages: [
        { sender: 'Guy Hawkins', meta: 'May 29, 2024 • #1298970', text: 'Hi Uzui, confirming our settlement of -$15.30 has been processed and marked Completed.', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80' },
        { sender: 'Robert Fox', meta: 'May 11, 2024 • #1848230', text: 'Awaiting final approval on invoice #1848230 (-$23.00). Let me know once settled!', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' }
      ],
      currentPage: 1,
      rowsPerPage: 2, // Default 2 rows visible on page 1 to match the exact screenshot height & look!
      sortField: null,
      sortAsc: true,
      selectedIds: new Set()
    };

    // Format number in European style matching screenshot: 12.135,00
    function formatEuroMetric(num) {
      const fixed = Math.max(0, num).toFixed(2);
      const parts = fixed.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      return parts.join(',');
    }

    function logSecurityEvent(eventText, status = 'Verified') {
      appState.securityLogs.unshift({
        id: 'log-' + Date.now(),
        event: eventText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status
      });
      persistAppState();
      renderSecurityModule();
    }

    // Load or initialize state
    function loadAppState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          appState.userName = parsed.userName || 'Uzui';
          appState.workspaceTitle = parsed.workspaceTitle || 'Principal Workspace';
          appState.transactions = Array.isArray(parsed.transactions) && parsed.transactions.length ? parsed.transactions : JSON.parse(JSON.stringify(DEFAULT_TRANSACTIONS));
          appState.wallets = Array.isArray(parsed.wallets) && parsed.wallets.length ? parsed.wallets : JSON.parse(JSON.stringify(DEFAULT_WALLETS));
          appState.sharedPools = Array.isArray(parsed.sharedPools) ? parsed.sharedPools : JSON.parse(JSON.stringify(DEFAULT_SHARED_POOLS));
          appState.scheduledBills = Array.isArray(parsed.scheduledBills) ? parsed.scheduledBills : JSON.parse(JSON.stringify(DEFAULT_SCHEDULED_BILLS));
          appState.watchlist = Array.isArray(parsed.watchlist) ? parsed.watchlist : JSON.parse(JSON.stringify(DEFAULT_WATCHLIST));
          appState.securityLogs = Array.isArray(parsed.securityLogs) ? parsed.securityLogs : JSON.parse(JSON.stringify(DEFAULT_SECURITY_LOGS));
          if (parsed.securityConfig) appState.securityConfig = parsed.securityConfig;
          if (Array.isArray(parsed.messages)) appState.messages = parsed.messages;
        } else {
          resetStateArraysToDefault();
        }
      } catch (e) {
        resetStateArraysToDefault();
      }
    }

    function resetStateArraysToDefault() {
      appState.transactions = JSON.parse(JSON.stringify(DEFAULT_TRANSACTIONS));
      appState.wallets = JSON.parse(JSON.stringify(DEFAULT_WALLETS));
      appState.sharedPools = JSON.parse(JSON.stringify(DEFAULT_SHARED_POOLS));
      appState.scheduledBills = JSON.parse(JSON.stringify(DEFAULT_SCHEDULED_BILLS));
      appState.watchlist = JSON.parse(JSON.stringify(DEFAULT_WATCHLIST));
      appState.securityLogs = JSON.parse(JSON.stringify(DEFAULT_SECURITY_LOGS));
    }

    function persistAppState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          userName: appState.userName,
          workspaceTitle: appState.workspaceTitle,
          transactions: appState.transactions,
          wallets: appState.wallets,
          sharedPools: appState.sharedPools,
          scheduledBills: appState.scheduledBills,
          watchlist: appState.watchlist,
          securityLogs: appState.securityLogs,
          securityConfig: appState.securityConfig,
          messages: appState.messages
        }));
      } catch (e) {
        console.error('Storage error:', e);
      }
    }

    // =========================================================================
    // SLIDEBAR DRAWER & RAIL MODULE NAVIGATION
    // =========================================================================
    function toggleSlidebarDrawer() {
      const drawer = document.getElementById('expandableSlidebar');
      const backdrop = document.getElementById('slidebarBackdrop');
      const isOpen = !drawer.classList.contains('-translate-x-full');
      if (isOpen) {
        closeSlidebarDrawer();
      } else {
        backdrop.classList.remove('hidden');
        setTimeout(() => backdrop.classList.remove('opacity-0'), 10);
        drawer.classList.remove('-translate-x-full');
      }
    }

    function closeSlidebarDrawer() {
      const drawer = document.getElementById('expandableSlidebar');
      const backdrop = document.getElementById('slidebarBackdrop');
      drawer.classList.add('-translate-x-full');
      backdrop.classList.add('opacity-0');
      setTimeout(() => backdrop.classList.add('hidden'), 220);
    }

    function openRailModule(moduleName) {
      appState.activeRailModule = moduleName;

      // Update Left Rail active button highlights
      const railMap = {
        search: 'rail-search',
        shared: 'rail-shared',
        calendar: 'rail-calendar',
        watchlist: 'rail-watchlist',
        security: 'rail-security'
      };
      Object.values(railMap).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.className = 'rail-btn w-8 h-8 rounded-full hover:bg-indigo-50 text-slate-600 hover:text-brand-primary flex items-center justify-center saas-transition relative group';
      });
      if (railMap[moduleName]) {
        const activeBtn = document.getElementById(railMap[moduleName]);
        if (activeBtn) activeBtn.className = 'rail-btn w-8 h-8 rounded-full bg-brand-primary text-white shadow-sm flex items-center justify-center saas-transition relative group';
      }

      // Hide all module sections first
      const allSections = [
        'dashboardGridView', 'walletsSubView', 'settingsSubView',
        'railSearchModule', 'railSharedModule', 'railCalendarModule',
        'railWatchlistModule', 'railSecurityModule'
      ];
      allSections.forEach(id => document.getElementById(id)?.classList.add('hidden'));

      const badge = document.getElementById('activeViewBadge');
      const badgeText = document.getElementById('activeViewBadgeText');

      if (moduleName === 'dashboard') {
        switchMainTab('dashboard');
        return;
      }

      // Show active module & update header badge
      badge.classList.remove('hidden');
      badge.classList.add('inline-flex');

      if (moduleName === 'search') {
        document.getElementById('railSearchModule').classList.remove('hidden');
        badgeText.textContent = 'Smart Search';
        renderExplorerResults();
        setTimeout(() => document.getElementById('explorerSearchInput')?.focus(), 50);
      } else if (moduleName === 'shared') {
        document.getElementById('railSharedModule').classList.remove('hidden');
        badgeText.textContent = 'Shared Ledger';
        renderSharedPools();
      } else if (moduleName === 'calendar') {
        document.getElementById('railCalendarModule').classList.remove('hidden');
        badgeText.textContent = 'Financial Calendar';
        renderCalendarModule();
      } else if (moduleName === 'watchlist') {
        document.getElementById('railWatchlistModule').classList.remove('hidden');
        badgeText.textContent = 'Watchlist & Stars';
        renderWatchlistModule();
      } else if (moduleName === 'security') {
        document.getElementById('railSecurityModule').classList.remove('hidden');
        badgeText.textContent = 'Security Vault';
        renderSecurityModule();
      }
    }

    // =========================================================================
    // SUMMARY 11-BAR CHART (1:1 Proportions + Interactive Bar Toggle)
    // =========================================================================
    function renderSummaryBars() {
      const container = document.getElementById('summaryBarsContainer');
      const bars = SUMMARY_BAR_PRESETS[appState.summaryPeriod] || SUMMARY_BAR_PRESETS.Weekly;
      document.getElementById('summaryPeriodText').textContent = appState.summaryPeriod;

      container.innerHTML = bars.map((bar, idx) => {
        const bgClass = bar.active
          ? 'bg-brand-primary hover:bg-indigo-700 shadow-sm shadow-indigo-500/20'
          : 'bg-canvas-stone hover:bg-indigo-200';
        return `
          <div class="flex-1 h-full flex items-end justify-center group relative" onclick="toggleBarHighlight(${idx})">
            <!-- Hover Tooltip -->
            <div class="opacity-0 group-hover:opacity-100 pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-semibold px-2 py-1 rounded-lg shadow-md whitespace-nowrap z-20 saas-transition">
              ${bar.label}: $${bar.val}
            </div>
            <!-- Rounded Vertical Pill Bar -->
            <div
              style="height: ${bar.pct}%; animation-delay: ${idx * 30}ms;"
              class="w-full max-w-[26px] rounded-t-full rounded-b-[10px] ${bgClass} bar-origin-bottom cursor-pointer saas-transition"
            ></div>
          </div>
        `;
      }).join('');
    }

    function toggleBarHighlight(idx) {
      const bars = SUMMARY_BAR_PRESETS[appState.summaryPeriod];
      if (!bars || !bars[idx]) return;
      bars[idx].active = !bars[idx].active;
      renderSummaryBars();
      showToast(`${appState.summaryPeriod} [${bars[idx].label}]: $${bars[idx].val} (${bars[idx].active ? 'Highlighted' : 'Muted'})`, 'indigo');
    }

    function toggleSummaryDropdown(e) {
      e.stopPropagation();
      document.getElementById('summaryPeriodMenu').classList.toggle('hidden');
    }

    function setSummaryTimeframe(period) {
      appState.summaryPeriod = period;
      document.getElementById('summaryPeriodMenu').classList.add('hidden');
      renderSummaryBars();
      recalculateKPIs();
      showToast(`Summary switched to ${period} view`, 'indigo');
    }

    // =========================================================================
    // DYNAMIC KPI RECALCULATION
    // =========================================================================
    function recalculateKPIs() {
      let incomeSum = 0;
      let paidSum = 0;
      let receiptsSum = 0;
      let contribSum = 0;
      let owesSum = 0;

      appState.transactions.forEach(tx => {
        const amt = parseFloat(tx.amount) || 0;
        if (tx.flowType === 'income') incomeSum += amt;
        else paidSum += amt;

        if (tx.category === 'Receipts') receiptsSum += amt;
        if (tx.category === 'Contributions') contribSum += amt;
        if (tx.category === 'Owes') owesSum += amt;
      });

      const periodMultiplier = appState.summaryPeriod === 'Weekly' ? 1 : (appState.summaryPeriod === 'Monthly' ? 3.8 : 14.2);

      const totalIncome = (BASELINE_OFFSETS.income + incomeSum) * periodMultiplier;
      const totalPaid = (BASELINE_OFFSETS.paid + paidSum) * periodMultiplier;
      const totalReceipts = BASELINE_OFFSETS.Receipts + receiptsSum;
      const totalContrib = BASELINE_OFFSETS.Contributions + contribSum;
      const totalOwes = Math.max(0, BASELINE_OFFSETS.Owes + owesSum);

      document.getElementById('statTotalIncome').textContent = formatEuroMetric(totalIncome);
      document.getElementById('statTotalPaid').textContent = formatEuroMetric(totalPaid);
      document.getElementById('statReceiptsVal').textContent = formatEuroMetric(totalReceipts);
      document.getElementById('statContributionsVal').textContent = formatEuroMetric(totalContrib);
      document.getElementById('statOwesVal').textContent = formatEuroMetric(totalOwes);

      const avgDelta = (incomeSum - paidSum) - (955.50 - 102.50);
      const baseAvg = 25460.00 + avgDelta;
      document.getElementById('statWeeklyAvg').textContent = formatEuroMetric(baseAvg);
      document.getElementById('statAnnualAvg').textContent = formatEuroMetric(baseAvg);

      // Update Slidebar Net Liquidity summary
      const netLiq = totalReceipts + totalContrib - totalOwes;
      const netEl = document.getElementById('slidebarNetLiquidity');
      if (netEl) netEl.textContent = '$' + formatEuroMetric(netLiq);

      renderWalletsDropdownAndGrid();
      renderNotificationsList();
    }

    // =========================================================================
    // TRANSACTIONS TABLE (1:1 Status Pill & Amber Gold Negative Amounts)
    // =========================================================================
    function getFilteredTransactions() {
      const query = (document.getElementById('globalSearchInput')?.value || '').trim().toLowerCase();
      const statusFilter = document.getElementById('filterStatusSelect')?.value || 'ALL';
      const categoryFilter = document.getElementById('filterCategorySelect')?.value || 'ALL';

      let list = appState.transactions.filter(tx => {
        const matchesQuery = !query ||
          tx.name.toLowerCase().includes(query) ||
          tx.id.toLowerCase().includes(query) ||
          tx.date.toLowerCase().includes(query);
        const matchesStatus = statusFilter === 'ALL' || tx.status === statusFilter;
        const matchesCategory = categoryFilter === 'ALL' || tx.category === categoryFilter;
        return matchesQuery && matchesStatus && matchesCategory;
      });

      if (appState.sortField) {
        list.sort((a, b) => {
          let valA = a[appState.sortField];
          let valB = b[appState.sortField];
          if (appState.sortField === 'amount') {
            valA = a.flowType === 'expense' ? -a.amount : a.amount;
            valB = b.flowType === 'expense' ? -b.amount : b.amount;
          } else {
            valA = String(valA).toLowerCase();
            valB = String(valB).toLowerCase();
          }
          if (valA < valB) return appState.sortAsc ? -1 : 1;
          if (valA > valB) return appState.sortAsc ? 1 : -1;
          return 0;
        });
      }

      return list;
    }

    function renderTransactionsTable() {
      const tbody = document.getElementById('transactionsTableBody');
      const filtered = getFilteredTransactions();
      const totalItems = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalItems / appState.rowsPerPage));

      if (appState.currentPage > totalPages) appState.currentPage = totalPages;

      const startIdx = (appState.currentPage - 1) * appState.rowsPerPage;
      const pageItems = filtered.slice(startIdx, startIdx + appState.rowsPerPage);

      if (pageItems.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="7" class="py-8 text-center text-xs text-slate-400">
              No matching transactions found.
              <button onclick="clearAllFilters()" class="ml-1 text-brand-primary font-semibold hover:underline">Reset filters</button>
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = pageItems.map(tx => {
          const isSelected = appState.selectedIds.has(tx.internalId);

          let statusClasses = 'text-brand-emerald border-slate-100 bg-white';
          let dotColor = 'bg-brand-emerald';
          if (tx.status === 'Pending') {
            statusClasses = 'text-brand-amber border-slate-100 bg-white';
            dotColor = 'bg-brand-amber';
          } else if (tx.status === 'Failed') {
            statusClasses = 'text-brand-rose border-rose-100 bg-rose-50/40';
            dotColor = 'bg-brand-rose';
          }

          // 1:1 Screenshot match: Outgoing/negative amounts in warm Amber Gold (#F59E0B), positive in Emerald
          const formattedAmt = `${tx.flowType === 'expense' ? '-' : '+'}$${Number(tx.amount).toFixed(2)}`;
          const amountColorClass = tx.flowType === 'expense'
            ? 'text-brand-amber font-semibold'
            : 'text-brand-emerald font-semibold';

          return `
            <tr class="group hover:bg-slate-50/90 saas-transition">
              <td class="py-3 pr-2">
                <input
                  type="checkbox"
                  ${isSelected ? 'checked' : ''}
                  onchange="toggleRowSelect('${tx.internalId}', this.checked)"
                  class="rounded border-slate-300 text-brand-primary focus:ring-brand-primary cursor-pointer"
                />
              </td>
              <td class="py-3 pr-3">
                <div class="flex items-center gap-3">
                  <img
                    src="${tx.avatar}"
                    alt="${tx.name}"
                    class="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200 shrink-0"
                    onerror="this.onerror=null;this.src='https://placehold.co/80x80/4F46E5/FFFFFF?text=${encodeURIComponent(tx.name.charAt(0))}';"
                  />
                  <div class="flex items-center gap-1.5">
                    <span class="font-semibold text-slate-900 text-[13px] whitespace-nowrap">${tx.name}</span>
                    <button onclick="toggleStarTransaction('${tx.internalId}')" class="opacity-60 hover:opacity-100 saas-transition" title="Bookmark to Watchlist">
                      <svg class="w-3.5 h-3.5 ${tx.starred ? 'text-brand-amber fill-brand-amber' : 'text-slate-300'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </td>
              <td class="py-3 pr-3 font-medium text-slate-700 text-[12.5px] whitespace-nowrap">${tx.id}</td>
              <td class="py-3 pr-3 whitespace-nowrap">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border shadow-sm text-[11.5px] font-medium ${statusClasses}">
                  <span class="w-1.5 h-1.5 rounded-full ${dotColor}"></span>
                  <span>${tx.status}</span>
                </span>
              </td>
              <td class="py-3 pr-3 font-medium text-slate-700 text-[12.5px] whitespace-nowrap">${tx.date}</td>
              <td class="py-3 text-right text-[13px] whitespace-nowrap ${amountColorClass}">${formattedAmt}</td>
              <td class="py-3 text-right whitespace-nowrap">
                <div class="inline-flex items-center justify-end gap-1">
                  <button onclick="openEditTransactionModal('${tx.internalId}')" class="p-1.5 rounded-full hover:bg-indigo-50 text-slate-400 hover:text-brand-primary saas-transition" title="Edit Transaction">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                    </svg>
                  </button>
                  <button onclick="promptDeleteTransaction('${tx.internalId}')" class="p-1.5 rounded-full hover:bg-rose-50 text-slate-400 hover:text-brand-rose saas-transition" title="Delete Transaction">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }

      const endIdx = Math.min(startIdx + appState.rowsPerPage, totalItems);
      document.getElementById('paginationInfo').textContent = totalItems === 0
        ? '0 records'
        : `Showing ${startIdx + 1}–${endIdx} of ${totalItems}`;
      document.getElementById('pageIndicator').textContent = `${appState.currentPage} / ${totalPages}`;
      document.getElementById('prevPageBtn').disabled = appState.currentPage <= 1;
      document.getElementById('nextPageBtn').disabled = appState.currentPage >= totalPages;
      document.getElementById('rowsPerPageBtn').textContent = appState.rowsPerPage === 2 ? '(Show All)' : '(Compact 1:1)';

      updateBulkDeleteUI();
    }

    // =========================================================================
    // SLIDEBAR RAIL MODULES RENDERERS (Search, Shared, Calendar, Watchlist, Security)
    // =========================================================================
    // 1. Smart Search Explorer
    function renderExplorerResults() {
      const q = (document.getElementById('explorerSearchInput')?.value || '').trim().toLowerCase();
      const container = document.getElementById('explorerResultsGrid');
      if (!container) return;

      const matchedTx = appState.transactions.filter(t => !q || t.name.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
      const matchedBills = appState.scheduledBills.filter(b => !q || b.title.toLowerCase().includes(q));
      const matchedWatch = appState.watchlist.filter(w => !q || w.name.toLowerCase().includes(q) || w.ticker.toLowerCase().includes(q));
      const matchedPools = appState.sharedPools.filter(p => !q || p.title.toLowerCase().includes(q) || p.partner.toLowerCase().includes(q));

      container.innerHTML = `
        <div class="bg-white rounded-[22px] p-4 shadow-sm">
          <div class="flex items-center justify-between mb-2.5">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Matching Transactions (${matchedTx.length})</span>
            <button onclick="openAddCardModal('transaction')" class="text-[11px] font-semibold text-brand-primary hover:underline">+ Add</button>
          </div>
          <div class="divide-y divide-slate-100 max-h-52 overflow-y-auto">
            ${matchedTx.map(t => `
              <div class="py-2 flex items-center justify-between text-xs">
                <div class="flex items-center gap-2.5">
                  <img src="${t.avatar}" class="w-7 h-7 rounded-full object-cover" alt="${t.name}"/>
                  <div>
                    <p class="font-semibold text-slate-900">${t.name} <span class="text-slate-400 font-mono">${t.id}</span></p>
                    <p class="text-[10px] text-slate-400">${t.date} • ${t.category}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span class="font-bold ${t.flowType === 'expense' ? 'text-brand-amber' : 'text-brand-emerald'}">${t.flowType === 'expense' ? '-' : '+'}$${t.amount.toFixed(2)}</span>
                  <button onclick="openEditTransactionModal('${t.internalId}')" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-indigo-50 text-[10px] font-semibold text-brand-primary">Edit</button>
                </div>
              </div>
            `).join('') || '<p class="text-xs text-slate-400 py-4 text-center">No transactions match.</p>'}
          </div>
        </div>

        <div class="bg-white rounded-[22px] p-4 shadow-sm">
          <div class="flex items-center justify-between mb-2.5">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Bills, Watchlist & Shared Pools (${matchedBills.length + matchedWatch.length + matchedPools.length})</span>
          </div>
          <div class="divide-y divide-slate-100 max-h-52 overflow-y-auto space-y-1">
            ${matchedBills.map(b => `
              <div class="py-2 flex items-center justify-between text-xs">
                <div>
                  <span class="px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px] font-bold mr-1.5">Bill</span>
                  <span class="font-semibold text-slate-800">${b.title}</span>
                </div>
                <button onclick="openRailModule('calendar')" class="text-[11px] font-semibold text-brand-primary hover:underline">May ${b.day} ($${b.amount}) →</button>
              </div>
            `).join('')}
            ${matchedWatch.map(w => `
              <div class="py-2 flex items-center justify-between text-xs">
                <div>
                  <span class="px-2 py-0.5 rounded bg-indigo-50 text-brand-primary text-[10px] font-bold mr-1.5">${w.ticker}</span>
                  <span class="font-semibold text-slate-800">${w.name}</span>
                </div>
                <button onclick="openRailModule('watchlist')" class="text-[11px] font-semibold text-brand-emerald hover:underline">${w.change} →</button>
              </div>
            `).join('')}
            ${matchedPools.map(p => `
              <div class="py-2 flex items-center justify-between text-xs">
                <div>
                  <span class="px-2 py-0.5 rounded bg-emerald-50 text-brand-emerald text-[10px] font-bold mr-1.5">Pool</span>
                  <span class="font-semibold text-slate-800">${p.title}</span>
                </div>
                <button onclick="openRailModule('shared')" class="text-[11px] font-semibold text-brand-primary hover:underline">$${p.amount.toFixed(2)} →</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // 2. Shared Ledger & Team Split Pools
    function renderSharedPools() {
      const container = document.getElementById('sharedPoolsContainer');
      if (!container) return;
      document.getElementById('snavSharedBadge').textContent = `${appState.sharedPools.length} Pools`;

      container.innerHTML = appState.sharedPools.map(pool => `
        <div class="bg-white rounded-[22px] p-5 shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pool.status === 'Settled' ? 'bg-emerald-50 text-brand-emerald' : 'bg-indigo-50 text-brand-primary'}">${pool.status}</span>
              <button onclick="deleteSharedPool('${pool.id}')" class="text-slate-300 hover:text-brand-rose text-xs" title="Delete Pool">✕</button>
            </div>
            <h3 class="text-sm font-bold text-slate-900">${pool.title}</h3>
            <p class="text-xs text-slate-400 mt-0.5">Partner: ${pool.partner}</p>
            <p class="text-xl font-bold text-slate-900 mt-3">$${Number(pool.amount).toFixed(2)}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
            <button onclick="settleSharedPool('${pool.id}')" class="flex-1 py-2 rounded-xl bg-brand-primary hover:bg-indigo-700 text-white text-xs font-semibold saas-transition">
              ${pool.status === 'Settled' ? 'Contribute Again' : 'Settle Share'}
            </button>
            <button onclick="copyPoolInvite('${pool.title}')" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold saas-transition" title="Copy Share Link">
              Share
            </button>
          </div>
        </div>
      `).join('');
    }

    function promptAddSharedPool() {
      document.getElementById('sharedPoolForm').classList.toggle('hidden');
    }

    function saveSharedPool(e) {
      e.preventDefault();
      const title = document.getElementById('poolTitleInput').value.trim();
      const partner = document.getElementById('poolPartnerInput').value.trim();
      const amount = parseFloat(document.getElementById('poolAmountInput').value) || 100;
      appState.sharedPools.unshift({
        id: 'sp-' + Date.now(),
        title,
        partner,
        amount,
        status: 'Active'
      });
      document.getElementById('sharedPoolForm').reset();
      document.getElementById('sharedPoolForm').classList.add('hidden');
      logSecurityEvent(`Created Shared Pool "${title}" with ${partner} ($${amount.toFixed(2)})`);
      persistAppState();
      renderSharedPools();
      showToast(`Created shared pool "${title}"`, 'indigo');
    }

    function settleSharedPool(poolId) {
      const pool = appState.sharedPools.find(p => p.id === poolId);
      if (!pool) return;
      pool.status = 'Settled';
      // Sync directly into Transactions History & Contributions stream!
      appState.transactions.unshift({
        internalId: 'tx-' + Date.now(),
        name: pool.partner,
        id: '#' + Math.floor(1000000 + Math.random() * 9000000),
        status: 'Completed',
        date: 'May 30, 2024',
        amount: pool.amount,
        flowType: 'income',
        category: 'Contributions',
        starred: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80'
      });
      logSecurityEvent(`Settled Shared Pool "${pool.title}" (+$${pool.amount.toFixed(2)} to Contributions)`);
      persistAppState();
      recalculateKPIs();
      renderTransactionsTable();
      renderSharedPools();
      showToast(`Settled $${pool.amount.toFixed(2)} into Contributions & Ledger!`, 'emerald');
    }

    function deleteSharedPool(poolId) {
      appState.sharedPools = appState.sharedPools.filter(p => p.id !== poolId);
      persistAppState();
      renderSharedPools();
      showToast('Shared pool removed', 'rose');
    }

    function copyPoolInvite(title) {
      const link = `https://heroesiq.io/shared-pool/${encodeURIComponent(title.toLowerCase().replace(/\s+/g, '-'))}`;
      const input = document.createElement('textarea');
      input.value = link;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      showToast('Shareable pool invite link copied!', 'emerald');
    }

    // 3. Financial Calendar & Recurring Bills
    function renderCalendarModule() {
      const calGrid = document.getElementById('calendarDaysGrid');
      const billsList = document.getElementById('scheduledBillsList');
      if (!calGrid || !billsList) return;

      const unpaidCount = appState.scheduledBills.filter(b => !b.paid).length;
      document.getElementById('snavCalendarBadge').textContent = `${unpaidCount} Due`;

      const billDays = new Set(appState.scheduledBills.map(b => Number(b.day)));
      let cellsHTML = '';
      // Offset for May 2024 starting on Wednesday (3 empty cells)
      for (let i = 0; i < 3; i++) {
        cellsHTML += `<div class="py-2 text-slate-200">•</div>`;
      }
      for (let d = 1; d <= 31; d++) {
        const hasBill = billDays.has(d);
        const isToday = d === 29;
        const cls = hasBill
          ? 'bg-brand-primary text-white font-bold shadow-sm cursor-pointer'
          : isToday
            ? 'bg-amber-100 text-amber-800 font-bold'
            : 'hover:bg-slate-100 text-slate-700';
        cellsHTML += `
          <div onclick="highlightCalendarDay(${d})" class="py-2 rounded-xl text-xs transition ${cls}" title="${hasBill ? 'Scheduled Bill Due' : 'May ' + d}">
            ${d}
          </div>
        `;
      }
      calGrid.innerHTML = cellsHTML;

      billsList.innerHTML = appState.scheduledBills.map(bill => `
        <div class="py-3 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl ${bill.paid ? 'bg-emerald-50 text-brand-emerald' : 'bg-amber-50 text-brand-amber'} flex flex-col items-center justify-center font-bold text-[10px] leading-none">
              <span>MAY</span>
              <span class="text-xs mt-0.5">${bill.day}</span>
            </div>
            <div>
              <p class="text-xs font-bold text-slate-900">${bill.title}</p>
              <p class="text-[11px] text-slate-400">${bill.paid ? 'Settled in Ledger' : 'Recurring Obligation • Owes'}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-900">$${Number(bill.amount).toFixed(2)}</span>
            ${bill.paid
              ? `<span class="px-2.5 py-1 rounded-full bg-emerald-50 text-brand-emerald text-[10px] font-bold">✓ Paid</span>`
              : `<button onclick="payScheduledBill('${bill.id}')" class="px-3 py-1 rounded-full bg-brand-primary hover:bg-indigo-700 text-white text-[11px] font-semibold saas-transition">Pay Now</button>`
            }
            <button onclick="deleteScheduledBill('${bill.id}')" class="text-slate-300 hover:text-brand-rose text-xs px-1">✕</button>
          </div>
        </div>
      `).join('');
    }

    function highlightCalendarDay(day) {
      const found = appState.scheduledBills.find(b => Number(b.day) === day);
      if (found) {
        showToast(`May ${day}: ${found.title} ($${found.amount.toFixed(2)}) — ${found.paid ? 'Paid' : 'Due'}`, 'amber');
      } else {
        showToast(`May ${day}, 2024: No bills scheduled`, 'slate');
      }
    }

    function saveScheduledBill(e) {
      e.preventDefault();
      const title = document.getElementById('billTitleInput').value.trim();
      const day = parseInt(document.getElementById('billDayInput').value, 10) || 15;
      const amount = parseFloat(document.getElementById('billAmountInput').value) || 50;
      appState.scheduledBills.push({
        id: 'bill-' + Date.now(),
        title,
        day,
        amount,
        paid: false
      });
      document.getElementById('addBillForm').reset();
      document.getElementById('addBillForm').classList.add('hidden');
      logSecurityEvent(`Scheduled recurring bill "${title}" for May ${day} ($${amount.toFixed(2)})`);
      persistAppState();
      renderCalendarModule();
      showToast(`Scheduled "${title}" for May ${day}`, 'indigo');
    }

    function payScheduledBill(billId) {
      const bill = appState.scheduledBills.find(b => b.id === billId);
      if (!bill || bill.paid) return;
      bill.paid = true;
      appState.transactions.unshift({
        internalId: 'tx-' + Date.now(),
        name: bill.title,
        id: '#' + Math.floor(1000000 + Math.random() * 9000000),
        status: 'Completed',
        date: `May ${bill.day}, 2024`,
        amount: bill.amount,
        flowType: 'expense',
        category: 'Owes',
        starred: false,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80'
      });
      logSecurityEvent(`Paid scheduled bill "${bill.title}" (-$${bill.amount.toFixed(2)})`);
      persistAppState();
      recalculateKPIs();
      renderTransactionsTable();
      renderCalendarModule();
      showToast(`Paid ${bill.title} (-$${bill.amount.toFixed(2)}) & added to History!`, 'emerald');
    }

    function deleteScheduledBill(billId) {
      appState.scheduledBills = appState.scheduledBills.filter(b => b.id !== billId);
      persistAppState();
      renderCalendarModule();
      showToast('Scheduled bill removed', 'rose');
    }

    // 4. Starred Transactions & Asset Watchlist
    function renderWatchlistModule() {
      const wlContainer = document.getElementById('watchlistItemsContainer');
      const starredContainer = document.getElementById('starredTransactionsList');
      if (!wlContainer || !starredContainer) return;

      wlContainer.innerHTML = appState.watchlist.map(item => {
        const pct = Math.min(100, Math.round((item.current / item.target) * 100));
        return `
          <div class="p-3.5 rounded-2xl bg-canvas-shell border border-slate-100">
            <div class="flex items-center justify-between mb-1.5">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-lg bg-brand-primary text-white text-[10px] font-bold">${item.ticker}</span>
                <span class="text-xs font-bold text-slate-900">${item.name}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs font-bold text-brand-emerald">${item.change}</span>
                <button onclick="boostWatchlistAllocation('${item.id}')" class="px-2 py-0.5 rounded bg-white hover:bg-indigo-50 text-[10px] font-bold text-brand-primary shadow-sm" title="Allocate +$2,500">+$2.5k</button>
                <button onclick="deleteWatchlistItem('${item.id}')" class="text-slate-300 hover:text-brand-rose text-xs">✕</button>
              </div>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden my-1.5">
              <div class="h-full bg-brand-primary rounded-full saas-transition" style="width: ${pct}%"></div>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-500">
              <span>Allocated: $${item.current.toLocaleString()}</span>
              <span>Target: $${item.target.toLocaleString()} (${pct}%)</span>
            </div>
          </div>
        `;
      }).join('');

      const starredTx = appState.transactions.filter(t => t.starred);
      starredContainer.innerHTML = starredTx.length ? starredTx.map(t => `
        <div class="py-3 flex items-center justify-between text-xs">
          <div class="flex items-center gap-3">
            <img src="${t.avatar}" class="w-8 h-8 rounded-full object-cover" alt="${t.name}"/>
            <div>
              <p class="font-bold text-slate-900">${t.name} <span class="text-slate-400 font-mono">${t.id}</span></p>
              <p class="text-[11px] text-slate-400">${t.date} • ${t.status}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="font-bold ${t.flowType === 'expense' ? 'text-brand-amber' : 'text-brand-emerald'}">${t.flowType === 'expense' ? '-' : '+'}$${t.amount.toFixed(2)}</span>
            <button onclick="toggleStarTransaction('${t.internalId}'); renderWatchlistModule();" class="text-brand-amber hover:opacity-70" title="Remove Star">★</button>
          </div>
        </div>
      `).join('') : '<p class="text-xs text-slate-400 py-6 text-center">No starred transactions yet. Click the ★ icon next to any row in Transactions History.</p>';
    }

    function saveWatchlistItem(e) {
      e.preventDefault();
      const name = document.getElementById('watchNameInput').value.trim();
      const ticker = document.getElementById('watchTickerInput').value.trim().toUpperCase();
      const target = parseFloat(document.getElementById('watchTargetInput').value) || 25000;
      appState.watchlist.unshift({
        id: 'wl-' + Date.now(),
        name,
        ticker,
        current: Math.round(target * 0.35),
        target,
        change: '+8.4%'
      });
      document.getElementById('addWatchlistForm').reset();
      document.getElementById('addWatchlistForm').classList.add('hidden');
      persistAppState();
      renderWatchlistModule();
      showToast(`Added ${ticker} to Watchlist`, 'indigo');
    }

    function boostWatchlistAllocation(id) {
      const item = appState.watchlist.find(w => w.id === id);
      if (!item) return;
      item.current = Math.min(item.target, item.current + 2500);
      persistAppState();
      renderWatchlistModule();
      showToast(`Allocated +$2,500 to ${item.ticker}`, 'emerald');
    }

    function deleteWatchlistItem(id) {
      appState.watchlist = appState.watchlist.filter(w => w.id !== id);
      persistAppState();
      renderWatchlistModule();
    }

    // 5. Security Vault & Audit Log
    function renderSecurityModule() {
      const togglesEl = document.getElementById('securityTogglesContainer');
      const logsEl = document.getElementById('securityAuditList');
      if (!togglesEl || !logsEl) return;

      const items = [
        { key: 'twoFactor', label: 'Hardware 2FA Key Enclave', desc: 'Require YubiKey / Passkey for outgoing transfers' },
        { key: 'biometric', label: 'Biometric Settlement Approval', desc: 'TouchID / FaceID verification on high-value payouts' },
        { key: 'freezeNewCards', label: 'Lock Newly Issued Virtual Cards', desc: 'Require manual unlock before first card charge' }
      ];

      togglesEl.innerHTML = items.map(item => {
        const enabled = !!appState.securityConfig[item.key];
        return `
          <div class="flex items-center justify-between p-3 rounded-2xl bg-canvas-shell">
            <div>
              <p class="text-xs font-bold text-slate-900">${item.label}</p>
              <p class="text-[11px] text-slate-400">${item.desc}</p>
            </div>
            <button onclick="toggleSecuritySetting('${item.key}')" class="w-11 h-6 rounded-full p-0.5 transition-colors ${enabled ? 'bg-brand-primary' : 'bg-slate-300'}">
              <span class="block w-5 h-5 rounded-full bg-white shadow transform transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0'}"></span>
            </button>
          </div>
        `;
      }).join('');

      document.getElementById('securityLimitSlider').value = appState.securityConfig.dailyLimit || 25000;
      document.getElementById('securityLimitLabel').textContent = '$' + Number(appState.securityConfig.dailyLimit || 25000).toLocaleString();

      logsEl.innerHTML = appState.securityLogs.map(log => `
        <div class="py-2.5 flex items-center justify-between text-xs gap-2">
          <div class="flex items-center gap-2.5">
            <span class="w-2 h-2 rounded-full bg-brand-emerald shrink-0"></span>
            <span class="font-medium text-slate-800">${log.event}</span>
          </div>
          <span class="text-[10px] text-slate-400 whitespace-nowrap">${log.time}</span>
        </div>
      `).join('');
    }

    function toggleSecuritySetting(key) {
      appState.securityConfig[key] = !appState.securityConfig[key];
      logSecurityEvent(`Security control [${key}] set to ${appState.securityConfig[key] ? 'ENABLED' : 'DISABLED'}`);
      persistAppState();
      renderSecurityModule();
      showToast('Vault security policy updated', 'emerald');
    }

    function updateSecurityLimit(val) {
      appState.securityConfig.dailyLimit = Number(val);
      document.getElementById('securityLimitLabel').textContent = '$' + Number(val).toLocaleString();
      persistAppState();
    }

    function clearSecurityLogs() {
      appState.securityLogs = [
        { id: 'log-' + Date.now(), event: 'Audit log cleared by Principal Uzui', time: 'Just now', status: 'Verified' }
      ];
      persistAppState();
      renderSecurityModule();
      showToast('Security audit log cleared', 'slate');
    }

    // =========================================================================
    // WALLETS DROPDOWN & WALLETS VIEW
    // =========================================================================
    function renderWalletsDropdownAndGrid() {
      const listEl = document.getElementById('walletsDropdownList');
      const gridEl = document.getElementById('walletsCardsGrid');
      const countBadge = document.getElementById('dropdownWalletCount');
      const snavBadge = document.getElementById('snavWalletsBadge');
      const slidebarCount = document.getElementById('slidebarActiveCardsCount');

      if (countBadge) countBadge.textContent = `${appState.wallets.length} Active`;
      if (snavBadge) snavBadge.textContent = String(appState.wallets.length);
      if (slidebarCount) slidebarCount.textContent = `${appState.wallets.length} Active Wallets`;

      if (listEl) {
        listEl.innerHTML = appState.wallets.map(w => `
          <button onclick="selectWalletAccount('${w.name}', '${formatEuroMetric(w.balance)}')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-50 text-left saas-transition">
            <div class="flex items-center gap-2.5">
              <span class="w-7 h-7 rounded-full ${w.frozen ? 'bg-rose-50 text-brand-rose' : 'bg-indigo-50 text-brand-primary'} flex items-center justify-center font-bold text-xs">${w.name.charAt(0)}</span>
              <div>
                <p class="text-xs font-semibold text-slate-900">${w.name}</p>
                <p class="text-[10px] text-slate-400">${w.stream} • •••• ${w.last4}</p>
              </div>
            </div>
            <span class="text-xs font-bold text-slate-900">$${(w.balance / 1000).toFixed(1)}k</span>
          </button>
        `).join('');
      }

      if (gridEl) {
        gridEl.innerHTML = appState.wallets.map((w, i) => {
          const isPrimary = i === 0;
          return `
            <div class="${isPrimary ? 'bg-gradient-to-br from-brand-dark via-indigo-950 to-brand-primary text-white shadow-lg' : 'bg-white text-slate-900 border border-slate-100 shadow-sm'} rounded-[24px] p-5 flex flex-col justify-between h-52 relative overflow-hidden">
              <div class="flex items-center justify-between">
                <span class="text-xs font-semibold uppercase tracking-wider ${isPrimary ? 'text-indigo-200' : 'text-slate-400'}">${w.name}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${w.frozen ? 'bg-rose-500 text-white' : (isPrimary ? 'bg-white/15 text-white' : 'bg-emerald-50 text-brand-emerald')}">
                  ${w.frozen ? 'Frozen' : (isPrimary ? 'Primary Vault' : 'Active')}
                </span>
              </div>
              <div>
                <p class="text-xs ${isPrimary ? 'text-indigo-200' : 'text-slate-400'}">${w.stream}</p>
                <p class="text-2xl font-bold tracking-tight mt-0.5">$${formatEuroMetric(w.balance)}</p>
              </div>
              <div class="flex items-center justify-between text-xs pt-2 border-t ${isPrimary ? 'border-white/10 text-indigo-200' : 'border-slate-100 text-slate-500'}">
                <span class="font-mono">•••• •••• •••• ${w.last4}</span>
                <div class="flex items-center gap-2">
                  <button onclick="topUpWallet('${w.id}')" class="px-2.5 py-1 rounded-lg ${isPrimary ? 'bg-white/15 hover:bg-white/25 text-white' : 'bg-indigo-50 hover:bg-indigo-100 text-brand-primary'} font-semibold text-[11px]">+$1k Top Up</button>
                  <button onclick="toggleFreezeWallet('${w.id}')" class="px-2.5 py-1 rounded-lg ${isPrimary ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-600'} font-semibold text-[11px]">${w.frozen ? 'Unfreeze' : 'Freeze'}</button>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    function topUpWallet(walletId) {
      const w = appState.wallets.find(item => item.id === walletId);
      if (!w) return;
      if (w.frozen) {
        showToast(`${w.name} is frozen. Unfreeze first!`, 'rose');
        return;
      }
      w.balance += 1000;
      logSecurityEvent(`Topped up wallet "${w.name}" by +$1,000.00`);
      persistAppState();
      renderWalletsDropdownAndGrid();
      showToast(`Added +$1,000.00 to ${w.name}`, 'emerald');
    }

    function toggleFreezeWallet(walletId) {
      const w = appState.wallets.find(item => item.id === walletId);
      if (!w) return;
      w.frozen = !w.frozen;
      logSecurityEvent(`${w.frozen ? 'Froze' : 'Unfroze'} card ${w.name} (•••• ${w.last4})`);
      persistAppState();
      renderWalletsDropdownAndGrid();
      showToast(`${w.name} is now ${w.frozen ? 'Frozen' : 'Active'}`, w.frozen ? 'amber' : 'emerald');
    }

    // =========================================================================
    // DUAL-TAB "+ ADD CARD" MODAL (Transactions & Wallet Cards)
    // =========================================================================
    function openAddCardModal(defaultTab = 'transaction') {
      document.getElementById('editRecordInternalId').value = '';
      document.getElementById('formName').value = '';
      document.getElementById('formTxId').value = '#' + Math.floor(1000000 + Math.random() * 9000000);
      document.getElementById('formFlowType').value = 'expense';
      document.getElementById('formAmount').value = '';
      document.getElementById('formStatus').value = 'Completed';
      document.getElementById('formCategory').value = 'Receipts';
      document.getElementById('formDate').value = 'May 30, 2024';
      document.getElementById('formAvatar').value = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80';

      document.getElementById('modalModeTabs').classList.remove('hidden');
      switchAddModalTab(defaultTab);

      const modal = document.getElementById('transactionModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function openTransactionModal() {
      openAddCardModal('transaction');
    }

    function switchAddModalTab(tab) {
      const txForm = document.getElementById('transactionForm');
      const walletForm = document.getElementById('walletCardForm');
      const btnTx = document.getElementById('tabBtnTransaction');
      const btnWallet = document.getElementById('tabBtnWallet');

      if (tab === 'wallet') {
        txForm.classList.add('hidden');
        walletForm.classList.remove('hidden');
        btnWallet.className = 'py-2 rounded-xl text-xs font-bold bg-white text-slate-900 shadow-sm saas-transition';
        btnTx.className = 'py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-900 saas-transition';
        document.getElementById('modalTitle').textContent = 'Issue New Wallet / Virtual Card';
      } else {
        walletForm.classList.add('hidden');
        txForm.classList.remove('hidden');
        btnTx.className = 'py-2 rounded-xl text-xs font-bold bg-white text-slate-900 shadow-sm saas-transition';
        btnWallet.className = 'py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-900 saas-transition';
        document.getElementById('modalTitle').textContent = 'Add New Ledger Transaction';
      }
    }

    function saveNewWalletCard(e) {
      e.preventDefault();
      const name = document.getElementById('walletNameInput').value.trim();
      const balance = parseFloat(document.getElementById('walletBalanceInput').value) || 0;
      const stream = document.getElementById('walletStreamInput').value;
      const last4 = String(Math.floor(1000 + Math.random() * 9000));

      appState.wallets.push({
        id: 'w-' + Date.now(),
        name,
        stream,
        balance,
        last4,
        frozen: !!appState.securityConfig.freezeNewCards,
        primary: false
      });

      document.getElementById('walletCardForm').reset();
      logSecurityEvent(`Issued new virtual card "${name}" (•••• ${last4}) with $${balance.toFixed(2)}`);
      persistAppState();
      renderWalletsDropdownAndGrid();
      closeTransactionModal();
      showToast(`Issued new card "${name}" (•••• ${last4})!`, 'indigo');
    }

    function openEditTransactionModal(internalId) {
      const tx = appState.transactions.find(t => t.internalId === internalId);
      if (!tx) return;

      switchAddModalTab('transaction');
      document.getElementById('modalModeTabs').classList.add('hidden');
      document.getElementById('modalTitle').textContent = `Edit Transaction (${tx.id})`;
      document.getElementById('editRecordInternalId').value = tx.internalId;
      document.getElementById('formName').value = tx.name;
      document.getElementById('formTxId').value = tx.id;
      document.getElementById('formFlowType').value = tx.flowType;
      document.getElementById('formAmount').value = tx.amount;
      document.getElementById('formStatus').value = tx.status;
      document.getElementById('formCategory').value = tx.category || 'Receipts';
      document.getElementById('formDate').value = tx.date;
      document.getElementById('formAvatar').value = tx.avatar;

      const modal = document.getElementById('transactionModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeTransactionModal() {
      const modal = document.getElementById('transactionModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function selectPresetAvatar(url) {
      document.getElementById('formAvatar').value = url;
    }

    function saveTransaction(e) {
      e.preventDefault();
      const internalId = document.getElementById('editRecordInternalId').value;
      const name = document.getElementById('formName').value.trim();
      let txId = document.getElementById('formTxId').value.trim();
      if (!txId.startsWith('#')) txId = '#' + txId;
      const flowType = document.getElementById('formFlowType').value;
      const amount = parseFloat(document.getElementById('formAmount').value) || 0;
      const status = document.getElementById('formStatus').value;
      const category = document.getElementById('formCategory').value;
      const date = document.getElementById('formDate').value.trim();
      const avatar = document.getElementById('formAvatar').value.trim() ||
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80';

      if (internalId) {
        const idx = appState.transactions.findIndex(t => t.internalId === internalId);
        if (idx > -1) {
          appState.transactions[idx] = {
            ...appState.transactions[idx],
            name, id: txId, flowType, amount, status, category, date, avatar
          };
          logSecurityEvent(`Edited transaction ${txId} (${name})`);
          showToast(`Updated ${name} (${txId})`, 'emerald');
        }
      } else {
        const newTx = {
          internalId: 'tx-' + Date.now(),
          name,
          id: txId,
          flowType,
          amount,
          status,
          category,
          date,
          starred: false,
          avatar
        };
        appState.transactions.unshift(newTx);
        appState.currentPage = 1;
        logSecurityEvent(`Added transaction ${txId} for ${name} (${flowType === 'expense' ? '-' : '+'}$${amount.toFixed(2)})`);
        showToast(`Added ${name} (${flowType === 'expense' ? '-' : '+'}$${amount.toFixed(2)})`, 'indigo');
      }

      persistAppState();
      recalculateKPIs();
      renderTransactionsTable();
      renderExplorerResults();
      closeTransactionModal();
    }

    // =========================================================================
    // TABLE CONTROLS, DELETE, & BULK DELETE
    // =========================================================================
    function toggleRowsPerPage() {
      appState.rowsPerPage = appState.rowsPerPage === 2 ? 6 : 2;
      appState.currentPage = 1;
      renderTransactionsTable();
    }

    function changePage(delta) {
      appState.currentPage += delta;
      renderTransactionsTable();
    }

    function sortTransactions(field) {
      if (appState.sortField === field) {
        appState.sortAsc = !appState.sortAsc;
      } else {
        appState.sortField = field;
        appState.sortAsc = true;
      }
      ['name', 'id', 'status', 'date', 'amount'].forEach(f => {
        const el = document.getElementById(`sort-${f}`);
        if (el) el.textContent = appState.sortField === f ? (appState.sortAsc ? '↑' : '↓') : '';
      });
      renderTransactionsTable();
    }

    function handleSearchAndFilter() {
      appState.currentPage = 1;
      renderTransactionsTable();
    }

    function clearAllFilters() {
      document.getElementById('globalSearchInput').value = '';
      document.getElementById('filterStatusSelect').value = 'ALL';
      document.getElementById('filterCategorySelect').value = 'ALL';
      appState.sortField = null;
      document.getElementById('activeFilterChip').classList.add('hidden');
      renderTransactionsTable();
      showToast('All filters cleared', 'slate');
    }

    function filterTransactionsByCategory(category) {
      const select = document.getElementById('filterCategorySelect');
      if (select.value === category) {
        select.value = 'ALL';
        document.getElementById('activeFilterChip').classList.add('hidden');
        showToast('Showing all activity categories', 'slate');
      } else {
        select.value = category;
        const chip = document.getElementById('activeFilterChip');
        chip.textContent = category;
        chip.classList.remove('hidden');
        showToast(`Filtered history by ${category}`, 'indigo');
      }
      appState.currentPage = 1;
      renderTransactionsTable();
    }

    function filterByCategoryCycle() {
      const cats = ['ALL', 'Receipts', 'Contributions', 'Owes'];
      const current = document.getElementById('filterCategorySelect').value;
      const next = cats[(cats.indexOf(current) + 1) % cats.length];
      if (next === 'ALL') clearAllFilters();
      else filterTransactionsByCategory(next);
    }

    let pendingDeleteId = null;

    function promptDeleteTransaction(internalId) {
      pendingDeleteId = internalId;
      const tx = appState.transactions.find(t => t.internalId === internalId);
      document.getElementById('deleteConfirmText').textContent = tx
        ? `Remove transaction ${tx.id} for ${tx.name} ($${Number(tx.amount).toFixed(2)})?`
        : 'Remove this transaction permanently?';

      const btn = document.getElementById('confirmDeleteActionBtn');
      btn.onclick = executeSingleDelete;

      const modal = document.getElementById('deleteConfirmModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function executeSingleDelete() {
      if (!pendingDeleteId) return;
      const tx = appState.transactions.find(t => t.internalId === pendingDeleteId);
      appState.transactions = appState.transactions.filter(t => t.internalId !== pendingDeleteId);
      appState.selectedIds.delete(pendingDeleteId);
      if (tx) logSecurityEvent(`Deleted transaction ${tx.id} (${tx.name})`);
      pendingDeleteId = null;
      persistAppState();
      recalculateKPIs();
      renderTransactionsTable();
      closeDeleteModal();
      showToast('Transaction deleted & totals updated', 'rose');
    }

    function confirmBulkDelete() {
      const count = appState.selectedIds.size;
      if (count === 0) return;
      document.getElementById('deleteConfirmText').textContent = `Delete ${count} selected transaction(s) from your history?`;
      const btn = document.getElementById('confirmDeleteActionBtn');
      btn.onclick = executeBulkDelete;

      const modal = document.getElementById('deleteConfirmModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function executeBulkDelete() {
      const count = appState.selectedIds.size;
      appState.transactions = appState.transactions.filter(t => !appState.selectedIds.has(t.internalId));
      appState.selectedIds.clear();
      document.getElementById('selectAllCheckbox').checked = false;
      logSecurityEvent(`Bulk-deleted ${count} transactions`);
      persistAppState();
      recalculateKPIs();
      renderTransactionsTable();
      closeDeleteModal();
      showToast(`Deleted ${count} transactions`, 'rose');
    }

    function closeDeleteModal() {
      const modal = document.getElementById('deleteConfirmModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function toggleRowSelect(internalId, checked) {
      if (checked) appState.selectedIds.add(internalId);
      else appState.selectedIds.delete(internalId);
      updateBulkDeleteUI();
    }

    function toggleSelectAll(checkbox) {
      const visible = getFilteredTransactions();
      if (checkbox.checked) visible.forEach(t => appState.selectedIds.add(t.internalId));
      else appState.selectedIds.clear();
      renderTransactionsTable();
    }

    function updateBulkDeleteUI() {
      const btn = document.getElementById('bulkDeleteBtn');
      const count = appState.selectedIds.size;
      if (count > 0) {
        btn.classList.remove('hidden');
        btn.classList.add('inline-flex');
        document.getElementById('bulkDeleteCount').textContent = `Delete (${count})`;
      } else {
        btn.classList.add('hidden');
        btn.classList.remove('inline-flex');
      }
    }

    function toggleStarTransaction(internalId) {
      const tx = appState.transactions.find(t => t.internalId === internalId);
      if (!tx) return;
      tx.starred = !tx.starred;
      persistAppState();
      renderTransactionsTable();
      showToast(tx.starred ? `Bookmarked ${tx.name} to Watchlist` : `Removed ${tx.name} bookmark`, 'amber');
    }

    // =========================================================================
    // TOPBAR SPA NAVIGATION & MODALS
    // =========================================================================
    function switchMainTab(tab) {
      const tabs = ['dashboard', 'activity', 'wallets', 'settings'];
      tabs.forEach(t => {
        const btn = document.getElementById(`nav-${t}`);
        if (!btn) return;
        const iconBox = btn.querySelector('.nav-icon-box');
        if (t === tab) {
          btn.className = 'nav-pill bg-white text-slate-900 rounded-full pl-1.5 pr-4 py-1.5 shadow-pill flex items-center gap-2.5 text-[13px] font-semibold saas-transition';
          if (iconBox) iconBox.className = 'nav-icon-box w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center saas-transition';
        } else {
          btn.className = 'nav-pill bg-canvas-card hover:bg-white/80 text-slate-600 rounded-full pl-1.5 pr-4 py-1.5 flex items-center gap-2.5 text-[13px] font-medium saas-transition';
          if (iconBox) iconBox.className = 'nav-icon-box w-7 h-7 rounded-full bg-white text-slate-700 flex items-center justify-center shadow-sm saas-transition';
        }
      });

      // Reset rail module highlight if returning to main topbar tabs
      ['rail-search', 'rail-shared', 'rail-calendar', 'rail-watchlist', 'rail-security'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.className = 'rail-btn w-8 h-8 rounded-full hover:bg-indigo-50 text-slate-600 hover:text-brand-primary flex items-center justify-center saas-transition relative group';
      });

      const allSections = [
        'dashboardGridView', 'walletsSubView', 'settingsSubView',
        'railSearchModule', 'railSharedModule', 'railCalendarModule',
        'railWatchlistModule', 'railSecurityModule'
      ];
      allSections.forEach(id => document.getElementById(id)?.classList.add('hidden'));

      const leftCol = document.getElementById('leftColumnWrapper');
      const rightCol = document.getElementById('rightColumnWrapper');
      const badge = document.getElementById('activeViewBadge');
      const badgeText = document.getElementById('activeViewBadgeText');

      if (tab === 'dashboard') {
        document.getElementById('dashboardGridView').classList.remove('hidden');
        leftCol.classList.remove('hidden');
        rightCol.className = 'col-span-12 lg:col-span-7 flex flex-col gap-4 animate-stagger-3';
        badge.classList.add('hidden');
        badge.classList.remove('inline-flex');
        document.getElementById('pageHeroTitle').textContent = `Welcome back, ${appState.userName}!`;
      } else if (tab === 'activity') {
        document.getElementById('dashboardGridView').classList.remove('hidden');
        leftCol.classList.add('hidden');
        rightCol.className = 'col-span-12 flex flex-col gap-4 animate-stagger-1';
        appState.rowsPerPage = 6;
        renderTransactionsTable();
        badgeText.textContent = 'Activity Deep-Dive';
        badge.classList.remove('hidden');
        badge.classList.add('inline-flex');
      } else if (tab === 'wallets') {
        document.getElementById('walletsSubView').classList.remove('hidden');
        renderWalletsDropdownAndGrid();
        badgeText.textContent = 'Vaults & Cards';
        badge.classList.remove('hidden');
        badge.classList.add('inline-flex');
      } else if (tab === 'settings') {
        document.getElementById('settingsSubView').classList.remove('hidden');
        document.getElementById('settingUserNameInput').value = appState.userName;
        badgeText.textContent = 'Preferences';
        badge.classList.remove('hidden');
        badge.classList.add('inline-flex');
      }
    }

    function toggleWalletsMenu(e) {
      e.stopPropagation();
      const menu = document.getElementById('walletsMenu');
      const chevron = document.getElementById('walletsChevron');
      document.getElementById('notifMenu').classList.add('hidden');
      document.getElementById('exportMenu').classList.add('hidden');
      menu.classList.toggle('hidden');
      chevron.classList.toggle('rotate-180');
    }

    function selectWalletAccount(name, balance) {
      document.getElementById('activeWalletLabel').textContent = name.split(' ')[0];
      closeAllDropdowns();
      showToast(`Switched active wallet to ${name} ($${balance})`, 'indigo');
    }

    function toggleExportMenu(e) {
      e.stopPropagation();
      document.getElementById('walletsMenu').classList.add('hidden');
      document.getElementById('notifMenu').classList.add('hidden');
      document.getElementById('exportMenu').classList.toggle('hidden');
    }

    function renderNotificationsList() {
      const container = document.getElementById('notifList');
      if (!container) return;
      container.innerHTML = appState.securityLogs.slice(0, 4).map(log => `
        <div class="py-2.5 flex items-start gap-3">
          <span class="w-2 h-2 rounded-full bg-brand-primary mt-1.5 shrink-0"></span>
          <div>
            <p class="text-xs font-semibold text-slate-800">${log.event}</p>
            <p class="text-[11px] text-slate-400">${log.time} • ${log.status}</p>
          </div>
        </div>
      `).join('');
    }

    function toggleNotifications(e) {
      e.stopPropagation();
      const menu = document.getElementById('notifMenu');
      document.getElementById('walletsMenu').classList.add('hidden');
      document.getElementById('exportMenu').classList.add('hidden');
      menu.classList.toggle('hidden');
    }

    function clearNotifications() {
      document.getElementById('notifBadgeDot').classList.add('hidden');
      closeAllDropdowns();
      showToast('All alerts marked as read', 'emerald');
    }

    function closeAllDropdowns() {
      document.getElementById('walletsMenu')?.classList.add('hidden');
      document.getElementById('notifMenu')?.classList.add('hidden');
      document.getElementById('exportMenu')?.classList.add('hidden');
      document.getElementById('summaryPeriodMenu')?.classList.add('hidden');
      document.getElementById('walletsChevron')?.classList.remove('rotate-180');
    }

    document.addEventListener('click', () => closeAllDropdowns());

    function toggleFilterToolbar() {
      const drawer = document.getElementById('advancedFilterDrawer');
      drawer.classList.toggle('hidden');
      if (!drawer.classList.contains('hidden')) {
        document.getElementById('globalSearchInput').focus();
      }
    }

    // =========================================================================
    // ADVISOR MESSAGES DRAWER & SESSION / BENCHMARK MODALS
    // =========================================================================
    function renderMessagesThread() {
      const list = document.getElementById('messagesThreadList');
      if (!list) return;
      list.innerHTML = appState.messages.map(m => `
        <div class="p-3.5 rounded-2xl ${m.sender === appState.userName ? 'bg-indigo-50/80 border border-indigo-100 ml-4' : 'bg-canvas-shell border border-slate-100'}">
          <div class="flex items-center gap-2.5 mb-1.5">
            <img src="${m.avatar}" class="w-7 h-7 rounded-full object-cover" alt="${m.sender}"/>
            <div>
              <p class="text-xs font-bold text-slate-900">${m.sender}</p>
              <p class="text-[10px] text-slate-400">${m.meta}</p>
            </div>
          </div>
          <p class="text-xs text-slate-700 leading-relaxed">${m.text}</p>
        </div>
      `).join('');
      list.scrollTop = list.scrollHeight;
    }

    function openMessagesModal() {
      renderMessagesThread();
      document.getElementById('mailUnreadDot')?.classList.add('hidden');
      const drawer = document.getElementById('messagesDrawer');
      drawer.classList.remove('hidden');
      drawer.classList.add('flex');
    }

    function closeMessagesModal() {
      const drawer = document.getElementById('messagesDrawer');
      drawer.classList.add('hidden');
      drawer.classList.remove('flex');
    }

    function sendAdvisorMessage(e) {
      e.preventDefault();
      const input = document.getElementById('advisorReplyInput');
      const text = input.value.trim();
      if (!text) return;
      appState.messages.push({
        sender: appState.userName,
        meta: 'Just now • Principal',
        text,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
      });
      input.value = '';
      persistAppState();
      renderMessagesThread();
      showToast('Encrypted message sent to advisor thread', 'indigo');
    }

    function openSessionModal() {
      const modal = document.getElementById('sessionModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeSessionModal() {
      const modal = document.getElementById('sessionModal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function switchPortfolioProfile(name, workspaceTag) {
      appState.userName = name;
      appState.workspaceTitle = workspaceTag;
      document.getElementById('pageHeroTitle').textContent = `Welcome back, ${appState.userName}!`;
      document.getElementById('slidebarWorkspaceTag').textContent = workspaceTag;
      logSecurityEvent(`Switched active workspace profile to ${name} (${workspaceTag})`);
      persistAppState();
      closeSessionModal();
      showToast(`Switched profile to ${name}`, 'indigo');
    }

    function openBenchmarkModal(type) {
      const label = type === 'weekly' ? 'Weekly Average ($25.460,00)' : 'Annual Average ($25.460,00)';
      showToast(`${label} — Click 'Activity' or '+ Add card' to adjust cashflow velocity`, 'indigo');
    }

    function openFeedbackPulseModal() {
      const modal = document.getElementById('feedbackPulseModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function submitPulseRating(stars) {
      document.getElementById('feedbackPulseModal').classList.add('hidden');
      document.getElementById('feedbackPulseModal').classList.remove('flex');
      logSecurityEvent(`Submitted ${stars}★ Business Management Pulse Rating`);
      showToast(`Thank you, ${appState.userName}! Recorded ${stars}★ business health rating.`, 'emerald');
    }

    function dismissBusinessPrompt() {
      document.getElementById('businessPromptCard').classList.add('hidden');
      showToast('Prompt hidden. Restore anytime in Settings or Reset.', 'slate');
    }

    function restoreBusinessPrompt() {
      document.getElementById('businessPromptCard').classList.remove('hidden');
      showToast('Business management prompt card restored!', 'emerald');
    }

    function saveUserNameSetting() {
      const val = document.getElementById('settingUserNameInput').value.trim() || 'Uzui';
      appState.userName = val;
      persistAppState();
      document.getElementById('pageHeroTitle').textContent = `Welcome back, ${appState.userName}!`;
      document.getElementById('settingsProfileNameTitle').textContent = val;
      showToast(`Greeting updated to "Welcome back, ${appState.userName}!"`, 'emerald');
    }

    // =========================================================================
    // EXPORTS (CSV, JSON, CLIPBOARD) & 1:1 DEMO RESET
    // =========================================================================
    function exportTransactionsCSV() {
      const rows = [['Name', 'ID', 'Status', 'Date', 'Flow', 'Category', 'Amount']];
      appState.transactions.forEach(tx => {
        rows.push([`"${tx.name}"`, tx.id, tx.status, `"${tx.date}"`, tx.flowType, tx.category, tx.amount]);
      });
      const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(r => r.join(',')).join('\n');
      const link = document.createElement('a');
      link.setAttribute('href', encodeURI(csvContent));
      link.setAttribute('download', 'HeroesIQ_Transactions.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      logSecurityEvent('Exported ledger to HeroesIQ_Transactions.csv');
      showToast('Exported HeroesIQ_Transactions.csv', 'emerald');
    }

    function exportFullJSON() {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(appState, null, 2));
      const link = document.createElement('a');
      link.setAttribute('href', dataStr);
      link.setAttribute('download', 'HeroesIQ_Full_Backup.json');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      logSecurityEvent('Exported full workspace backup (.JSON)');
      showToast('Downloaded HeroesIQ_Full_Backup.json', 'emerald');
    }

    function sharePortfolioReport() {
      const summaryText = `HeroesIQ Snapshot — Total Income: $${document.getElementById('statTotalIncome').textContent} | Receipts: $${document.getElementById('statReceiptsVal').textContent}`;
      const tempInput = document.createElement('textarea');
      tempInput.value = summaryText;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      showToast('Portfolio summary copied to clipboard!', 'emerald');
    }

    function resetToDefaultData() {
      localStorage.removeItem(STORAGE_KEY);
      appState.userName = 'Uzui';
      appState.summaryPeriod = 'Weekly';
      appState.rowsPerPage = 2;
      appState.currentPage = 1;
      appState.selectedIds.clear();
      resetStateArraysToDefault();
      document.getElementById('businessPromptCard').classList.remove('hidden');
      openRailModule('dashboard');
      clearAllFilters();
      renderSummaryBars();
      recalculateKPIs();
      renderTransactionsTable();
      showToast('Restored 100% 1:1 original screenshot state!', 'indigo');
    }

    function showToast(message, tone = 'indigo') {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');
      const toneMap = {
        indigo: 'bg-slate-900 text-white border-brand-primary',
        emerald: 'bg-slate-900 text-white border-brand-emerald',
        amber: 'bg-slate-900 text-white border-brand-amber',
        rose: 'bg-rose-950 text-white border-brand-rose',
        slate: 'bg-slate-800 text-white border-slate-500'
      };
      const dotMap = {
        indigo: 'bg-brand-primary',
        emerald: 'bg-brand-emerald',
        amber: 'bg-brand-amber',
        rose: 'bg-brand-rose',
        slate: 'bg-slate-400'
      };

      toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl border-l-4 text-xs font-semibold animate-stagger-1 ${toneMap[tone] || toneMap.indigo}`;
      toast.innerHTML = `
        <span class="w-2 h-2 rounded-full shrink-0 ${dotMap[tone] || dotMap.indigo}"></span>
        <span class="flex-1 leading-snug">${message}</span>
      `;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 3000);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        openRailModule('search');
      } else if (e.key === 'Escape') {
        closeTransactionModal();
        closeDeleteModal();
        closeMessagesModal();
        closeSessionModal();
        closeSlidebarDrawer();
        closeAllDropdowns();
      }
    });

    window.addEventListener('DOMContentLoaded', () => {
      loadAppState();
      document.getElementById('pageHeroTitle').textContent = `Welcome back, ${appState.userName}!`;
      renderSummaryBars();
      recalculateKPIs();
      renderTransactionsTable();
    });

