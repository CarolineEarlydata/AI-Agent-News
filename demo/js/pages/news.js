// ANGen Pocket - News Signal Page (Simplified: Insight + Chart)
window.NewsPage = {

  _charts: [],
  _currentTopTab: 'discover', // 'follow' or 'discover'

  renderHeader: function() {
    var followActive = NewsPage._currentTopTab === 'follow' ? ' active' : '';
    var discoverActive = NewsPage._currentTopTab === 'discover' ? ' active' : '';
    return '<div class="news-top-tabs">' +
      '<div class="news-top-tab' + followActive + '" onclick="NewsPage.switchTopTab(\'follow\')">关注</div>' +
      '<div class="news-top-tab' + discoverActive + '" onclick="NewsPage.switchTopTab(\'discover\')">发现</div>' +
    '</div>';
  },

  switchTopTab: function(tab) {
    NewsPage._currentTopTab = tab;
    // Re-render header
    var header = document.getElementById('app-header');
    header.innerHTML = NewsPage.renderHeader();
    // Re-render content
    var content = document.getElementById('app-content');
    content.innerHTML = NewsPage.render();
    setTimeout(function() { NewsPage.afterRender(); }, 50);
  },

  render: function() {
    if (NewsPage._currentTopTab === 'follow') {
      return NewsPage._renderFollowPage();
    }
    return NewsPage._renderDiscoverPage();
  },

  _renderDiscoverPage: function() {
    var questions = MockData.agentPipeline.questions;

    // 子Tab栏
    var subTabHtml = '<div class="news-sub-tabs">' +
      '<div class="news-sub-tab active">News<span class="news-dot">●</span></div>' +
      '<div class="news-sub-tab" onclick="navigateTo(\'#/home/sales\')">销售达成</div>' +
      '<div class="news-sub-tab">医院分析</div>' +
      '<div class="news-sub-tab">更多</div>' +
    '</div>';

    // 更新时间
    var metaHtml = '<div class="news-update-bar">' +
      '<span>更新时间: 2026-06-04</span>' +
    '</div>';

    // Signal sections (continuous flow)
    var signalsHtml = '';
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var signalNum = i + 1;
      signalsHtml += NewsPage._renderSignalCard(signalNum, q);
    }

    // 底部总结卡片
    var summaryHtml = '<div class="news-summary-card">' +
      '<div class="news-summary-title">📋 本月整体摘要</div>' +
      '<div class="news-summary-text">' +
        '本月整体销售达成率<strong>55.8%</strong>，季度累计达成<strong>19%</strong>（时间进度71%）。' +
        '品牌层面瑞欣达超额完成，益脉通体量最大但承压；' +
        '区域层面华西、东北拖累整体，华东领跑；' +
        '人员层面两极分化明显，TOP10%与末位差距达<strong>4.5倍</strong>。' +
        '建议优先关注落后区域资源配置和尾部人员辅导。' +
      '</div>' +
    '</div>';

    return '<div class="fade-in">' +
      subTabHtml +
      metaHtml +
      '<div class="news-signals-container">' +
        signalsHtml +
        summaryHtml +
      '</div>' +
      '<div style="height:20px"></div>' +
    '</div>';
  },

  _renderFollowPage: function() {
    return '<div class="fade-in">' + window.renderUnifiedFavoritesPage() + '</div>';
  },

  _renderSignalCard: function(num, question) {
    var insightText = question.agent3Output.signal_text;
    // Check if this signal is already favorited
    var isFav = false;
    for (var i = 0; i < window.FavoriteStore.length; i++) {
      if (window.FavoriteStore[i].id === question.id) { isFav = true; break; }
    }
    var favClass = isFav ? ' active' : '';

    return '<div class="news-signal-card">' +
      '<div class="news-signal-header" style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px 0">' +
        '<span class="news-signal-badge">📊 Signal ' + num + '</span>' +
        '<div class="chart-actions">' +
          '<button class="action-btn favorite-btn' + favClass + '" data-signal-id="news-signal-' + num + '" onclick="toggleFavorite(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
          '</button>' +
          '<button class="action-btn share-btn" data-chart-id="news-chart-' + num + '" onclick="shareChart(this)">' +
            '<svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="news-signal-insight">' + insightText + '</div>' +
      '<div class="news-signal-chart" id="news-chart-' + num + '"></div>' +
    '</div>';
  },

  afterRender: function() {
    // 销毁旧图表
    NewsPage._destroyCharts();

    if (NewsPage._currentTopTab === 'follow') {
      NewsPage._initFavoriteCharts();
      return;
    }

    var questions = MockData.agentPipeline.questions;

    // 延迟初始化，确保DOM已渲染
    setTimeout(function() {
      for (var i = 0; i < questions.length; i++) {
        var q = questions[i];
        var chartDom = document.getElementById('news-chart-' + (i + 1));
        if (!chartDom) continue;

        var chart = echarts.init(chartDom);
        NewsPage._charts.push(chart);

        var option;
        if (q.agent4ChartType === 'brandComparison') {
          option = NewsPage._getBrandComparisonOption(q.agent4Data);
        } else if (q.agent4ChartType === 'regionGap') {
          option = NewsPage._getRegionGapOption(q.agent4Data);
        } else if (q.agent4ChartType === 'distribution') {
          option = NewsPage._getDistributionOption(q.agent4Data);
        }
        if (option) chart.setOption(option);
      }
    }, 50);
  },

  _initFavoriteCharts: function() {
    window.initUnifiedFavoriteCharts(NewsPage._charts);
  },

  // 品牌达成率水平柱状图（按达成率降序）
  _getBrandComparisonOption: function(data) {
    // 按达成率降序排列
    var sorted = data.slice().sort(function(a, b) { return b.ach - a.ach; });
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        textStyle: { fontSize: 11 },
        formatter: function(params) {
          var d = params[0];
          return d.name + '<br/>达成率: ' + d.value + '%';
        }
      },
      grid: { left: 65, right: 40, top: 15, bottom: 20 },
      xAxis: {
        type: 'value',
        name: '达成率%',
        nameTextStyle: { fontSize: 10 },
        axisLabel: { fontSize: 10, color: '#333333', formatter: '{value}%' },
        splitLine: { lineStyle: { color: '#F3F4F6' } },
        max: function(value) { return Math.ceil(value.max / 20) * 20; }
      },
      yAxis: {
        type: 'category',
        data: sorted.map(function(d) { return d.name; }),
        axisLabel: { fontSize: 11, fontWeight: 500, color: '#333333' },
        axisLine: { lineStyle: { color: '#E5E7EB' } },
        axisTick: { show: false }
      },
      series: [{
        name: '达成率',
        type: 'bar',
        data: sorted.map(function(d) {
          return { value: d.ach, itemStyle: { color: d.color, borderRadius: [0, 4, 4, 0] } };
        }),
        barWidth: '50%',
        label: {
          show: true,
          position: 'right',
          fontSize: 11,
          fontWeight: 'bold',
          formatter: '{c}%'
        }
      }]
    };
  },

  // 区域达成率柱状+折线组合图
  _getRegionGapOption: function(data) {
    // 按达成率排序（升序→看到落后区域）
    var sorted = data.slice().sort(function(a, b) { return a.ach - b.ach; });
    return {
      tooltip: {
        trigger: 'axis',
        textStyle: { fontSize: 11 },
        formatter: function(params) {
          var html = params[0].name + '<br/>';
          for (var i = 0; i < params.length; i++) {
            var p = params[i];
            if (p.seriesName === '达成率') {
              html += p.marker + p.seriesName + ': ' + p.value + '%<br/>';
            } else {
              html += p.marker + p.seriesName + ': ' + (p.value / 10000).toFixed(1) + '万<br/>';
            }
          }
          return html;
        }
      },
      legend: { data: ['达成率', '缺口金额'], top: 0, textStyle: { fontSize: 10 } },
      grid: { left: 45, right: 45, top: 30, bottom: 30 },
      xAxis: {
        type: 'category',
        data: sorted.map(function(d) { return d.name; }),
        axisLabel: { fontSize: 10, color: '#333333', rotate: 20 },
        axisLine: { lineStyle: { color: '#E5E7EB' } }
      },
      yAxis: [
        {
          type: 'value',
          name: '达成率%',
          nameTextStyle: { fontSize: 10 },
          axisLabel: { fontSize: 10, color: '#333333', formatter: '{value}%' },
          splitLine: { lineStyle: { color: '#F3F4F6' } }
        },
        {
          type: 'value',
          name: '缺口(万)',
          nameTextStyle: { fontSize: 10 },
          axisLabel: { fontSize: 10, color: '#333333', formatter: function(v) { return (v / 10000).toFixed(0); } },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: '达成率',
          type: 'bar',
          data: sorted.map(function(d) {
            return { value: d.ach, itemStyle: { color: d.color, borderRadius: [4, 4, 0, 0] } };
          }),
          barWidth: '45%',
          markLine: {
            silent: true,
            data: [{ type: 'average', name: '平均' }],
            lineStyle: { color: '#503291', type: 'dashed', width: 1.5 },
            label: { fontSize: 10, formatter: '平均 {c}%' }
          }
        },
        {
          name: '缺口金额',
          type: 'line',
          yAxisIndex: 1,
          data: sorted.map(function(d) { return d.gap; }),
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { color: '#FFC832', width: 2 },
          itemStyle: { color: '#FFC832' }
        }
      ]
    };
  },

  // 人员KPI分布直方图
  _getDistributionOption: function(data) {
    return {
      tooltip: {
        trigger: 'axis',
        textStyle: { fontSize: 11 },
        formatter: function(params) {
          return params[0].name + '<br/>人数: ' + params[0].value + '人';
        }
      },
      grid: { left: 40, right: 20, top: 20, bottom: 30 },
      xAxis: {
        type: 'category',
        data: data.map(function(d) { return d.range; }),
        axisLabel: { fontSize: 10, color: '#333333' },
        axisLine: { lineStyle: { color: '#E5E7EB' } },
        axisTick: { alignWithLabel: true }
      },
      yAxis: {
        type: 'value',
        name: '人数',
        nameTextStyle: { fontSize: 10 },
        axisLabel: { fontSize: 10, color: '#333333' },
        splitLine: { lineStyle: { color: '#F3F4F6' } }
      },
      series: [{
        name: '人数',
        type: 'bar',
        data: data.map(function(d) {
          return { value: d.count, itemStyle: { color: d.color, borderRadius: [4, 4, 0, 0] } };
        }),
        barWidth: '55%',
        label: {
          show: true,
          position: 'top',
          fontSize: 12,
          fontWeight: 'bold',
          formatter: '{c}人'
        }
      }]
    };
  },

  _destroyCharts: function() {
    for (var i = 0; i < NewsPage._charts.length; i++) {
      try { NewsPage._charts[i].dispose(); } catch(e) {}
    }
    NewsPage._charts = [];
  }
};
