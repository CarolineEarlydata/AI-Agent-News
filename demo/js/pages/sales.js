// ANGen Pocket - Sales Achievement Page
window.SalesPage = {
  _charts: [],
  _currentTopTab: 'discover', // 'follow' or 'discover'

  renderHeader: function() {
    var followActive = SalesPage._currentTopTab === 'follow' ? ' active' : '';
    var discoverActive = SalesPage._currentTopTab === 'discover' ? ' active' : '';
    return '<div class="news-top-tabs">' +
      '<div class="news-top-tab' + followActive + '" onclick="SalesPage.switchTopTab(\'follow\')">\u5173\u6CE8</div>' +
      '<div class="news-top-tab' + discoverActive + '" onclick="SalesPage.switchTopTab(\'discover\')">\u53D1\u73B0</div>' +
    '</div>';
  },

  switchTopTab: function(tab) {
    SalesPage._currentTopTab = tab;
    var header = document.getElementById('app-header');
    header.innerHTML = SalesPage.renderHeader();
    var content = document.getElementById('app-content');
    content.innerHTML = SalesPage.render();
    setTimeout(function() { SalesPage.afterRender(); }, 50);
  },

  render: function() {
    if (SalesPage._currentTopTab === 'follow') {
      return SalesPage._renderFollowPage();
    }
    return SalesPage._renderDiscoverPage();
  },

  _renderFollowPage: function() {
    return '<div class="fade-in">' + window.renderUnifiedFavoritesPage() + '</div>';
  },

  unfavorite: function(btn, favId) {
    for (var i = window.FavoriteStore.length - 1; i >= 0; i--) {
      if (window.FavoriteStore[i].id === favId) {
        window.FavoriteStore.splice(i, 1);
        break;
      }
    }
    showToast('已取消关注');
    SalesPage.switchTopTab('follow');
  },

  _renderDiscoverPage: function() {
    var cm = MockData.currentMonth;
    var trend = MockData.monthlyTrend;
    var dist = MockData.dsmDistribution;
    var employees = MockData.employees;
    var topEmployee = employees[0];

    // Sub tabs - 使用 news-sub-tabs 样式，“销售达成”高亮为强调色
    var subTabsHtml = '<div class="news-sub-tabs">' +
      '<div class="news-sub-tab" onclick="navigateTo(\'#/home\')">News</div>' +
      '<div class="news-sub-tab sales-active">\u9500\u552E\u8FBE\u6210</div>' +
      '<div class="news-sub-tab">\u533B\u9662\u5206\u6790</div>' +
      '<div class="news-sub-tab">\u533B\u9662\u660E\u7EC6</div>' +
      '<div class="news-sub-tab">\u66F4\u591A</div>' +
    '</div>';

    // Filter bar & legend
    var filterHtml = '<div style="padding:10px 14px 8px;background:#fff;border-bottom:1px solid var(--border)">' +
      '<div class="flex-between mb-8">' +
        '<div style="font-size:16px;font-weight:600">当月 vs 当季达成</div>' +
        '<div class="chart-actions">' +
          '<button class="action-btn favorite-btn" data-id="sales-gauge" onclick="toggleFavorite(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
          '</button>' +
          '<button class="action-btn share-btn" data-chart-id="gauge-section" onclick="shareChart(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px">' +
        '<select id="filter-brand" onchange="SalesPage._onFilterChange()" style="padding:4px 10px;border:1px solid var(--border);border-radius:6px;font-size:12px;background:#fff;color:var(--text-primary)">' +
          '<option value="">全部品牌</option><option value="RXD">瑞欣达</option><option value="ALN">安络宁</option><option value="STK">舒泰康</option><option value="YMT">益脉通</option>' +
        '</select>' +
        '<select id="filter-region" onchange="SalesPage._onFilterChange()" style="padding:4px 10px;border:1px solid var(--border);border-radius:6px;font-size:12px;background:#fff;color:var(--text-primary)">' +
          '<option value="">全部架构</option><option value="华东">华东</option><option value="华南">华南</option><option value="华北">华北</option><option value="华中">华中</option><option value="西南">西南</option><option value="西北">西北</option><option value="东北">东北</option><option value="华西">华西</option>' +
        '</select>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:12px;font-size:12px;color:#6B7280">' +
        '<span style="font-weight:500">达成规则:</span>' +
        '<span style="display:inline-flex;align-items:center;gap:3px"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#EF4444"></span>&lt;95%</span>' +
        '<span style="display:inline-flex;align-items:center;gap:3px"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#F59E0B"></span>≥95%</span>' +
        '<span style="display:inline-flex;align-items:center;gap:3px"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#10B981"></span>≥99%</span>' +
      '</div>' +
    '</div>';

    // Gauge section - SVG based
    var gaugeHtml = '<div id="gauge-section" class="gauge-section">' +
      '<div class="gauge-columns">' +
        '<div class="gauge-column">' +
          '<div class="gauge-period">' + cm.month + '</div>' +
          '<div class="gauge-title">当月达成</div>' +
          '<div class="gauge-svg-wrap" id="gauge-monthly-svg"></div>' +
          '<div class="gauge-value-display" id="gauge-monthly-value"></div>' +
          '<div class="gauge-metrics" id="gauge-monthly-metrics"></div>' +
        '</div>' +
        '<div class="gauge-column">' +
          '<div class="gauge-period">2026-04/06</div>' +
          '<div class="gauge-title">当季达成</div>' +
          '<div class="gauge-svg-wrap" id="gauge-quarter-svg"></div>' +
          '<div class="gauge-value-display" id="gauge-quarter-value"></div>' +
          '<div class="gauge-metrics" id="gauge-quarter-metrics"></div>' +
        '</div>' +
      '</div>' +
    '</div>';

    // Sales trend section
    var trendHtml = '<div style="background:#fff;padding:14px 16px;border-bottom:1px solid var(--border)">' +
      '<div class="flex-between mb-12">' +
        '<div style="font-size:16px;font-weight:600;color:var(--text-primary)">销售趋势</div>' +
        '<div class="chart-actions">' +
          '<button class="action-btn favorite-btn" data-id="sales-trend" onclick="toggleFavorite(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
          '</button>' +
          '<button class="action-btn share-btn" data-chart-id="chart-sales-trend" onclick="shareChart(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div style="font-size:11px;color:var(--text-secondary);margin-bottom:8px">时间范围: 202507 - 202606 (随筛选器联动)</div>' +
      '<div id="chart-sales-trend" style="width:100%;height:220px"></div>' +
    '</div>';

    // Distribution section
    var distHtml = '<div style="background:#fff;padding:14px 16px;border-bottom:1px solid var(--border)">' +
      '<div class="flex-between mb-12">' +
        '<div style="font-size:16px;font-weight:600;color:var(--text-primary)">销售排名 & 分布</div>' +
        '<div class="chart-actions">' +
          '<button class="action-btn favorite-btn" data-id="sales-dist" onclick="toggleFavorite(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
          '</button>' +
          '<button class="action-btn share-btn" data-chart-id="chart-distribution" onclick="shareChart(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">' +
        '<select style="padding:3px 8px;border:1px solid var(--border);border-radius:6px;font-size:11px;background:#fff">' +
          '<option>2026-06</option><option>2026-05</option><option>2026-04</option>' +
        '</select>' +
        '<select style="padding:3px 8px;border:1px solid var(--border);border-radius:6px;font-size:11px;background:#fff">' +
          '<option>全部品牌</option><option>瑞欣达</option><option>安络宁</option>' +
        '</select>' +
        '<select style="padding:3px 8px;border:1px solid var(--border);border-radius:6px;font-size:11px;background:#fff">' +
          '<option>全部治疗领域</option><option>肿瘤</option><option>心血管</option>' +
        '</select>' +
      '</div>' +
      // DSM / MR tabs
      '<div style="display:flex;border-bottom:1px solid var(--border);margin-bottom:12px">' +
        '<div class="sales-dist-tab active" data-tab="dsm" style="padding:8px 16px;font-size:13px;font-weight:600;color:var(--primary);border-bottom:2px solid var(--primary);cursor:pointer">DSM</div>' +
        '<div class="sales-dist-tab" data-tab="mr" style="padding:8px 16px;font-size:13px;color:var(--text-secondary);cursor:pointer">MR</div>' +
      '</div>' +
      // Top person info
      '<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;padding:10px;background:var(--bg);border-radius:8px">' +
        '<div style="width:40px;height:40px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;font-size:14px">1</div>' +
        '<div style="flex:1">' +
          '<div style="font-size:14px;font-weight:600">' + topEmployee.name + '</div>' +
          '<div style="font-size:12px;color:var(--text-secondary)">达成率: ' + topEmployee.ach + '%</div>' +
        '</div>' +
      '</div>' +
      '<div style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;padding:8px 10px;background:rgba(80,50,145,0.04);border-radius:6px;border-left:3px solid var(--primary)">' +
        '🤖 AI洞察: 排名第一的' + topEmployee.name + '达成超过了<span style="color:var(--primary);font-weight:600">98%</span>同级别人员，建议分享优秀经验。' +
      '</div>' +
      '<div id="chart-distribution" style="width:100%;height:200px"></div>' +
    '</div>';

    return '<div class="fade-in">' +
      subTabsHtml +
      filterHtml +
      gaugeHtml +
      trendHtml +
      distHtml +
      '<div style="height:20px"></div>' +
    '</div>';
  },

  _buildMetricRow: function(label, value, numVal) {
    var color = 'var(--text-primary)';
    if (typeof numVal !== 'undefined') {
      color = numVal >= 0 ? 'var(--success)' : 'var(--danger)';
    }
    return '<div class="gauge-metric-row">' +
      '<span>' + label + '</span>' +
      '<span style="color:' + color + '">' + value + '</span>' +
    '</div>';
  },

  // SVG Gauge generator
  _createSvgGauge: function(value) {
    var color = '#EF4444';
    if (value >= 99) color = '#10B981';
    else if (value >= 95) color = '#F59E0B';

    var displayVal = Math.min(value, 100);
    var cx = 70, cy = 65, r = 50;
    var strokeWidth = 22;

    // Half-circle arc from left to right
    var circumference = Math.PI * r;
    var dashLen = (displayVal / 100) * circumference;
    var gapLen = circumference - dashLen;

    // Pointer calculation
    var pointerAngle = 180 - (displayVal / 100) * 180;
    var rad = pointerAngle * Math.PI / 180;
    var px = cx + (r - 12) * Math.cos(rad);
    var py = cy - (r - 12) * Math.sin(rad);

    var svg = '<svg width="140" height="78" viewBox="0 0 140 78">' +
      '<path d="M ' + (cx - r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + '" ' +
      'fill="none" stroke="#E5E7EB" stroke-width="' + strokeWidth + '" stroke-linecap="round"/>' +
      '<path d="M ' + (cx - r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + '" ' +
      'fill="none" stroke="' + color + '" stroke-width="' + strokeWidth + '" stroke-linecap="round" ' +
      'stroke-dasharray="' + dashLen.toFixed(2) + ' ' + gapLen.toFixed(2) + '"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + px.toFixed(2) + '" y2="' + py.toFixed(2) + '" ' +
      'stroke="#374151" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#374151"/>' +
      '</svg>';
    return svg;
  },

  _getAchColor: function(value) {
    if (value >= 99) return '#10B981';
    if (value >= 95) return '#F59E0B';
    return '#EF4444';
  },

  onTabClick: function(index) {
    var routes = ['#/home', '#/home/sales', null, null, null];
    if (routes[index]) {
      navigateTo(routes[index]);
    }
  },

  afterRender: function() {
    if (SalesPage._currentTopTab === 'follow') {
      SalesPage._initFollowCharts();
      return;
    }
    SalesPage.init();
    // Sync favorite button states
    SalesPage._syncFavoriteStates();
  },

  _syncFavoriteStates: function() {
    window.FavoriteStore.forEach(function(item) {
      var btn = document.querySelector('.favorite-btn[data-id="' + item.id + '"]');
      if (btn) btn.classList.add('active');
    });
  },

  _initFollowCharts: function() {
    // Dispose old charts
    for (var i = 0; i < SalesPage._charts.length; i++) {
      if (SalesPage._charts[i] && SalesPage._charts[i].dispose) {
        SalesPage._charts[i].dispose();
      }
    }
    SalesPage._charts = [];
    window.initUnifiedFavoriteCharts(SalesPage._charts);
  },

  // ========== 筛选联动逻辑 ==========

  _onFilterChange: function() {
    var brandSelect = document.getElementById('filter-brand');
    var regionSelect = document.getElementById('filter-region');
    if (!brandSelect || !regionSelect) return;

    var brand = brandSelect.value; // '' or 'RXD'/'ALN'/'STK'/'YMT'
    var region = regionSelect.value; // '' or '华东'/'华南'/...

    SalesPage._updateWithFilteredData(brand, region);
  },

  _getFilteredMonthlySales: function(brand, region) {
    var data = MockData.monthlySales;
    if (brand) {
      data = data.filter(function(d) { return d.brand === brand; });
    }
    if (region) {
      data = data.filter(function(d) { return d.region === region; });
    }
    return data;
  },

  _updateWithFilteredData: function(brand, region) {
    var filtered = SalesPage._getFilteredMonthlySales(brand, region);

    // 当月数据 (202606)
    var currentMonthData = filtered.filter(function(d) { return d.month === '202606'; });
    var monthSales = 0, monthTarget = 0;
    for (var i = 0; i < currentMonthData.length; i++) {
      monthSales += currentMonthData[i].sales;
      monthTarget += currentMonthData[i].target;
    }
    var monthAch = monthTarget > 0 ? Math.round(monthSales / monthTarget * 1000) / 10 : 0;

    // 当季数据 (202604, 202605, 202606)
    var quarterMonths = ['202604', '202605', '202606'];
    var quarterData = filtered.filter(function(d) { return quarterMonths.indexOf(d.month) >= 0; });
    var quarterSales = 0, quarterTarget = 0;
    for (var i = 0; i < quarterData.length; i++) {
      quarterSales += quarterData[i].sales;
      quarterTarget += quarterData[i].target;
    }
    var quarterAch = quarterTarget > 0 ? Math.round(quarterSales / quarterTarget * 1000) / 10 : 0;

    // 更新仪表盘
    SalesPage._updateGauges(monthAch, quarterAch, monthSales, monthTarget, quarterSales, quarterTarget);

    // 更新趋势图
    SalesPage._updateTrendChart(filtered);
  },

  _updateGauges: function(monthAch, quarterAch, monthSales, monthTarget, quarterSales, quarterTarget) {
    // Update SVG gauges
    var g1Svg = document.getElementById('gauge-monthly-svg');
    if (g1Svg) {
      g1Svg.innerHTML = SalesPage._createSvgGauge(monthAch);
    }
    var g1Val = document.getElementById('gauge-monthly-value');
    if (g1Val) {
      g1Val.style.color = SalesPage._getAchColor(monthAch);
      g1Val.textContent = monthAch + '%';
    }

    var g2Svg = document.getElementById('gauge-quarter-svg');
    if (g2Svg) {
      g2Svg.innerHTML = SalesPage._createSvgGauge(quarterAch);
    }
    var g2Val = document.getElementById('gauge-quarter-value');
    if (g2Val) {
      g2Val.style.color = SalesPage._getAchColor(quarterAch);
      g2Val.textContent = quarterAch + '%';
    }

    // Update monthly metrics
    var monthMetrics = document.getElementById('gauge-monthly-metrics');
    if (monthMetrics) {
      monthMetrics.innerHTML = SalesPage._buildMetricRow('当月销售', (monthSales / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('目标', (monthTarget / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('达成率', monthAch + '%', monthAch >= 95 ? 1 : -1) +
        SalesPage._buildMetricRow('时间进度', MockData.currentMonth.timeProgress + '%');
    }

    // Update quarter metrics
    var quarterMetrics = document.getElementById('gauge-quarter-metrics');
    if (quarterMetrics) {
      quarterMetrics.innerHTML = SalesPage._buildMetricRow('当季销售', (quarterSales / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('目标', (quarterTarget / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('达成率', quarterAch + '%', quarterAch >= 95 ? 1 : -1) +
        SalesPage._buildMetricRow('进度', MockData.currentMonth.quarterTimeProgress + '%');
    }

  },

  _updateTrendChart: function(filteredData) {
    // 按月份聚合数据
    var monthMap = {};
    for (var i = 0; i < filteredData.length; i++) {
      var d = filteredData[i];
      if (!monthMap[d.month]) {
        monthMap[d.month] = { sales: 0, target: 0 };
      }
      monthMap[d.month].sales += d.sales;
      monthMap[d.month].target += d.target;
    }

    // 生成趋势数据，排序按月份
    var months = Object.keys(monthMap).sort();
    var trendData = [];
    for (var i = 0; i < months.length; i++) {
      var m = months[i];
      var ach = monthMap[m].target > 0 ? Math.round(monthMap[m].sales / monthMap[m].target * 100) : 0;
      trendData.push({
        month: m,
        sales: monthMap[m].sales,
        target: monthMap[m].target,
        ach: ach
      });
    }

    // 更新趋势图
    var trendDom = document.getElementById('chart-sales-trend');
    if (trendDom) {
      var trendChart = echarts.getInstanceByDom(trendDom);
      if (trendChart) {
        var monthLabels = trendData.map(function(d) { return d.month.slice(4); });
        var salesArr = trendData.map(function(d) { return d.sales; });
        var achArr = trendData.map(function(d) { return d.ach; });
        trendChart.setOption({
          xAxis: { data: monthLabels },
          series: [
            { data: salesArr },
            { data: achArr }
          ]
        });
      }
    }
  },

  init: function() {
    // Dispose old charts
    for (var i = 0; i < SalesPage._charts.length; i++) {
      if (SalesPage._charts[i] && SalesPage._charts[i].dispose) {
        SalesPage._charts[i].dispose();
      }
    }
    SalesPage._charts = [];

    // 从 monthlySales 计算初始数据（全部品牌+全部架构）
    var filtered = SalesPage._getFilteredMonthlySales('', '');

    // 当月数据
    var currentMonthData = filtered.filter(function(d) { return d.month === '202606'; });
    var monthSales = 0, monthTarget = 0;
    for (var i = 0; i < currentMonthData.length; i++) {
      monthSales += currentMonthData[i].sales;
      monthTarget += currentMonthData[i].target;
    }
    var monthAch = monthTarget > 0 ? Math.round(monthSales / monthTarget * 1000) / 10 : 0;

    // 当季数据
    var quarterMonths = ['202604', '202605', '202606'];
    var quarterData = filtered.filter(function(d) { return quarterMonths.indexOf(d.month) >= 0; });
    var quarterSales = 0, quarterTarget = 0;
    for (var i = 0; i < quarterData.length; i++) {
      quarterSales += quarterData[i].sales;
      quarterTarget += quarterData[i].target;
    }
    var quarterAch = quarterTarget > 0 ? Math.round(quarterSales / quarterTarget * 1000) / 10 : 0;

    // Create SVG gauges
    var g1Svg = document.getElementById('gauge-monthly-svg');
    if (g1Svg) g1Svg.innerHTML = SalesPage._createSvgGauge(monthAch);
    var g1Val = document.getElementById('gauge-monthly-value');
    if (g1Val) {
      g1Val.style.color = SalesPage._getAchColor(monthAch);
      g1Val.textContent = monthAch + '%';
    }

    var g2Svg = document.getElementById('gauge-quarter-svg');
    if (g2Svg) g2Svg.innerHTML = SalesPage._createSvgGauge(quarterAch);
    var g2Val = document.getElementById('gauge-quarter-value');
    if (g2Val) {
      g2Val.style.color = SalesPage._getAchColor(quarterAch);
      g2Val.textContent = quarterAch + '%';
    }

    // Update metrics
    var monthMetrics = document.getElementById('gauge-monthly-metrics');
    if (monthMetrics) {
      monthMetrics.innerHTML = SalesPage._buildMetricRow('当月销售', (monthSales / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('目标', (monthTarget / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('达成率', monthAch + '%', monthAch >= 95 ? 1 : -1) +
        SalesPage._buildMetricRow('时间进度', MockData.currentMonth.timeProgress + '%');
    }
    var quarterMetrics = document.getElementById('gauge-quarter-metrics');
    if (quarterMetrics) {
      quarterMetrics.innerHTML = SalesPage._buildMetricRow('当季销售', (quarterSales / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('目标', (quarterTarget / 1000).toFixed(0) + 'K') +
        SalesPage._buildMetricRow('达成率', quarterAch + '%', quarterAch >= 95 ? 1 : -1) +
        SalesPage._buildMetricRow('进度', MockData.currentMonth.quarterTimeProgress + '%');
    }

    // Create sales trend chart from monthlySales aggregated
    var monthMap = {};
    for (var i = 0; i < filtered.length; i++) {
      var d = filtered[i];
      if (!monthMap[d.month]) { monthMap[d.month] = { sales: 0, target: 0 }; }
      monthMap[d.month].sales += d.sales;
      monthMap[d.month].target += d.target;
    }
    var trendMonths = Object.keys(monthMap).sort();
    var trendData = [];
    for (var i = 0; i < trendMonths.length; i++) {
      var m = trendMonths[i];
      var ach = monthMap[m].target > 0 ? Math.round(monthMap[m].sales / monthMap[m].target * 100) : 0;
      trendData.push({ month: m, sales: monthMap[m].sales, ach: ach });
    }
    var trendChart = Charts.createSalesTrend('chart-sales-trend', trendData);
    if (trendChart) SalesPage._charts.push(trendChart);

    // Create distribution chart (highlight index 1 = 40% range where most DSMs are)
    var distChart = Charts.createDistribution('chart-distribution', MockData.dsmDistribution, 1);
    if (distChart) SalesPage._charts.push(distChart);

    // Bind DSM/MR tab toggle
    var distTabs = document.querySelectorAll('.sales-dist-tab');
    for (var t = 0; t < distTabs.length; t++) {
      distTabs[t].addEventListener('click', function() {
        for (var k = 0; k < distTabs.length; k++) {
          distTabs[k].classList.remove('active');
          distTabs[k].style.color = 'var(--text-secondary)';
          distTabs[k].style.borderBottom = 'none';
        }
        this.classList.add('active');
        this.style.color = 'var(--primary)';
        this.style.borderBottom = '2px solid var(--primary)';
      });
    }
  }
};
