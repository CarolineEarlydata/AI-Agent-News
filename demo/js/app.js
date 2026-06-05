// ANGen Pocket - App Router & Page Management
(function() {
  'use strict';

  // Route definitions
  var routes = {
    '#/home': {
      page: function() { return window.NewsPage; },
      title: 'ANGen Pocket',
      tab: '#/home'
    },
    '#/home/sales': {
      page: function() { return window.SalesPage; },
      title: '销售达成',
      tab: '#/home'
    },
    '#/messages': {
      page: function() { return window.MessagesPage; },
      title: '消息',
      tab: '#/messages'
    },
    '#/reports': {
      page: function() { return window.ReportsPage; },
      title: '报告',
      tab: '#/reports'
    },
    '#/profile': {
      page: function() { return window.ProfilePage; },
      title: '我的',
      tab: '#/profile'
    }
  };

  // Get current route hash
  function getCurrentRoute() {
    var hash = window.location.hash || '#/home';
    return hash;
  }

  // Navigate to a route
  function navigateTo(hash) {
    window.location.hash = hash;
  }

  // Update tab bar active state
  function updateTabBar(route) {
    var routeConfig = routes[route];
    var activeTab = routeConfig ? routeConfig.tab : '#/home';
    var tabItems = document.querySelectorAll('.tab-item');
    for (var i = 0; i < tabItems.length; i++) {
      var item = tabItems[i];
      if (item.getAttribute('data-route') === activeTab) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    }
  }

  // Render page content
  function renderPage(route) {
    var routeConfig = routes[route];
    if (!routeConfig) {
      // Default to home if route not found
      routeConfig = routes['#/home'];
      route = '#/home';
    }

    var content = document.getElementById('app-content');
    var header = document.getElementById('app-header');

    // Get page module
    var pageModule = routeConfig.page();

    // Render header
    if (pageModule && pageModule.renderHeader) {
      header.innerHTML = pageModule.renderHeader();
      header.style.display = '';
    } else {
      header.innerHTML = Components.createHeader(routeConfig.title);
      header.style.display = '';
    }

    // Render content
    if (pageModule && pageModule.render) {
      content.innerHTML = pageModule.render();
    } else {
      content.innerHTML = '<div class="page-content">' + Components.createEmptyState('页面加载中...') + '</div>';
    }

    // Post-render hooks (e.g., init charts)
    if (pageModule && pageModule.afterRender) {
      setTimeout(function() { pageModule.afterRender(); }, 50);
    }

    // Update tab bar
    updateTabBar(route);
  }

  // Handle route changes
  function handleRouteChange() {
    var route = getCurrentRoute();
    renderPage(route);
  }

  // Initialize app
  function init() {
    // Listen for hash changes
    window.addEventListener('hashchange', handleRouteChange);

    // Set default route if none
    if (!window.location.hash) {
      window.location.hash = '#/home';
    } else {
      handleRouteChange();
    }
  }

  // Expose global functions
  window.navigateTo = navigateTo;
  window.getCurrentRoute = getCurrentRoute;

  // Start app when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

// ==============================
// Global Favorite Store
// ==============================
window.FavoriteStore = [
  {
    id: 'sales-gauge',
    title: '当月 vs 当季达成',
    signalText: '当月达成1%，当季达成19%，整体进度落后于时间进度。建议关注资源配置和执行节奏。',
    chartType: 'gauge',
    source: 'sales'
  },
  {
    id: 'sales-trend',
    title: '销售趋势',
    signalText: '近12个月销售波动明显，Q4表现强于Q1-Q2。当前月达成率偏低，需加速推进。',
    chartType: 'salesTrend',
    source: 'sales'
  }
];

// ==============================
// Global Chart Action Handlers
// ==============================

function toggleFavorite(btn) {
  var signalId = btn.getAttribute('data-signal-id');
  var isActive = btn.classList.toggle('active');

  if (signalId && signalId.indexOf('news-signal-') === 0) {
    var idx = parseInt(signalId.replace('news-signal-', ''), 10) - 1;
    var questions = MockData.agentPipeline.questions;

    if (isActive && idx >= 0 && idx < questions.length) {
      var q = questions[idx];
      // Check if already in store
      var exists = false;
      for (var i = 0; i < window.FavoriteStore.length; i++) {
        if (window.FavoriteStore[i].id === q.id) { exists = true; break; }
      }
      if (!exists) {
        window.FavoriteStore.push({
          id: q.id,
          signalText: q.agent3Output.signal_text,
          chartType: q.agent4ChartType,
          chartData: q.agent4Data,
          title: 'Signal ' + (idx + 1),
          source: 'news'
        });
      }
      showToast('已关注 Signal ' + (idx + 1));
    } else if (!isActive && signalId) {
      // Remove from store
      var removeIdx = parseInt(signalId.replace('news-signal-', ''), 10) - 1;
      if (removeIdx >= 0 && removeIdx < questions.length) {
        var removeId = questions[removeIdx].id;
        for (var j = window.FavoriteStore.length - 1; j >= 0; j--) {
          if (window.FavoriteStore[j].id === removeId) {
            window.FavoriteStore.splice(j, 1);
            break;
          }
        }
      }
      showToast('已取消关注');
    }
  } else {
    // Non-news signal favorites (sales page etc.)
    var itemId = btn.getAttribute('data-id');
    if (isActive && itemId) {
      // Add to FavoriteStore if not exists
      var existsInStore = false;
      for (var si = 0; si < window.FavoriteStore.length; si++) {
        if (window.FavoriteStore[si].id === itemId) { existsInStore = true; break; }
      }
      if (!existsInStore) {
        var favItem = { id: itemId, source: 'sales' };
        if (itemId === 'sales-gauge') {
          favItem.title = '当月 vs 当季达成';
          favItem.signalText = '当月达成1%，当季达成19%，整体进度落后于时间进度。建议关注资源配置和执行节奏。';
          favItem.chartType = 'gauge';
        } else if (itemId === 'sales-trend') {
          favItem.title = '销售趋势';
          favItem.signalText = '近12个月销售波动明显，Q4表现强于Q1-Q2。当前月达成率偏低，需加速推进。';
          favItem.chartType = 'salesTrend';
        } else if (itemId === 'sales-dist') {
          favItem.title = '销售排名 & 分布';
          favItem.signalText = 'DSM生产力分布集中在40%区间，占比78%。头尾差距较大，建议关注尾部辅导。';
          favItem.chartType = 'distribution';
        }
        window.FavoriteStore.push(favItem);
      }
      showToast('已关注');
    } else if (!isActive && itemId) {
      // Remove from FavoriteStore
      for (var ri = window.FavoriteStore.length - 1; ri >= 0; ri--) {
        if (window.FavoriteStore[ri].id === itemId) {
          window.FavoriteStore.splice(ri, 1);
          break;
        }
      }
      showToast('已取消关注');
    } else {
      showToast(isActive ? '已关注' : '已取消关注');
    }
  }
}

function shareChart(btn) {
  var chartId = btn.getAttribute('data-chart-id');
  var chartImage = '';

  if (chartId) {
    var chartDom = document.getElementById(chartId);
    if (chartDom) {
      // 尝试获取 ECharts 实例
      var chartInstance = echarts.getInstanceByDom(chartDom);
      if (chartInstance) {
        chartImage = chartInstance.getDataURL({
          type: 'png',
          pixelRatio: 2,
          backgroundColor: '#fff'
        });
      } else {
        // 非 ECharts，尝试获取 SVG 内容
        var allSvg = chartDom.querySelectorAll('svg');
        // 过滤出图表 SVG（排除 24x24 图标）
        var chartSvgArr = [];
        for (var s = 0; s < allSvg.length; s++) {
          var vbox = allSvg[s].getAttribute('viewBox');
          if (vbox) {
            var ps = vbox.split(/\s+/);
            if (parseFloat(ps[2] || 0) > 50 || parseFloat(ps[3] || 0) > 50) {
              chartSvgArr.push(allSvg[s]);
            }
          }
        }
        if (chartSvgArr.length === 1) {
          var svgData = new XMLSerializer().serializeToString(chartSvgArr[0]);
          chartImage = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
        } else if (chartSvgArr.length > 1) {
          // 多个图表 SVG（如双仪表盘），组合成一个
          var totalW = chartSvgArr.length * 150;
          var combinedStr = '<svg xmlns="http://www.w3.org/2000/svg" width="' + totalW + '" height="90" viewBox="0 0 ' + totalW + ' 90">';
          for (var cs = 0; cs < chartSvgArr.length; cs++) {
            var ox = cs * 150;
            combinedStr += '<g transform="translate(' + ox + ',6)">' + chartSvgArr[cs].innerHTML + '</g>';
          }
          combinedStr += '</svg>';
          chartImage = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(combinedStr)));
        }
      }
    }
  }

  // 如果还是没有图片，通过 DOM 向上查找兜底
  if (!chartImage) {
    var card = btn.closest('.gauge-section') || btn.closest('.news-signal-card') || btn.closest('.sales-section');
    // 对于 gauge-section，获取整个仪表盘区域的所有 SVG
    if (!card) {
      // 尝试通过父级容器查找
      var parent = btn.parentElement;
      while (parent && parent.id !== 'app-content') {
        if (parent.querySelector('[_echarts_instance_]') || parent.querySelector('svg[viewBox]')) {
          card = parent;
          break;
        }
        parent = parent.parentElement;
      }
    }
    if (card) {
      // 先尝试查找 ECharts 实例
      var echartsContainer = card.querySelector('[_echarts_instance_]');
      if (echartsContainer) {
        var instance = echarts.getInstanceByDom(echartsContainer);
        if (instance) {
          chartImage = instance.getDataURL({
            type: 'png',
            pixelRatio: 2,
            backgroundColor: '#fff'
          });
        }
      }
      // 如果没找到 ECharts，查找 SVG（排除图标 SVG）
      if (!chartImage) {
        var svgList = card.querySelectorAll('svg[viewBox]');
        // 过滤出图表 SVG（viewBox 尺寸较大的，排除 24x24 图标）
        var chartSvgs = [];
        for (var si = 0; si < svgList.length; si++) {
          var vb = svgList[si].getAttribute('viewBox');
          if (vb) {
            var parts = vb.split(/\s+/);
            var w = parseFloat(parts[2] || 0);
            var h = parseFloat(parts[3] || 0);
            if (w > 50 || h > 50) {
              chartSvgs.push(svgList[si]);
            }
          }
        }
        if (chartSvgs.length > 0) {
          // 如果有多个图表 SVG（如双仪表盘），包装成一个组合 SVG
          if (chartSvgs.length === 1) {
            var svgData = new XMLSerializer().serializeToString(chartSvgs[0]);
            chartImage = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
          } else {
            // 多个 SVG 组合：取 gauge-columns 整体区域
            var gaugeColumns = card.querySelector('.gauge-columns');
            if (gaugeColumns) {
              var allSvgs = gaugeColumns.querySelectorAll('svg');
              var combinedSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="90" viewBox="0 0 300 90">';
              for (var ci = 0; ci < allSvgs.length; ci++) {
                var offsetX = ci * 150;
                combinedSvg += '<g transform="translate(' + offsetX + ',0)">' +
                  allSvgs[ci].innerHTML + '</g>';
              }
              combinedSvg += '</svg>';
              chartImage = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(combinedSvg)));
            } else {
              // fallback: 只取第一个
              var svgData = new XMLSerializer().serializeToString(chartSvgs[0]);
              chartImage = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
            }
          }
        }
      }
    }
  }

  showShareModal(chartImage, chartId);
}

function showShareModal(chartImage, chartId) {
  // 移除已有弹窗
  var existing = document.querySelector('.share-modal-overlay');
  if (existing) existing.remove();

  // 当前时间
  var now = new Date();
  var timeStr = now.getFullYear() + '-' +
    String(now.getMonth() + 1).padStart(2, '0') + '-' +
    String(now.getDate()).padStart(2, '0') + ' ' +
    String(now.getHours()).padStart(2, '0') + ':' +
    String(now.getMinutes()).padStart(2, '0') + ':' +
    String(now.getSeconds()).padStart(2, '0');

  // 图表预览区内容
  var previewContent = '';
  if (chartImage) {
    previewContent = '<img src="' + chartImage + '" alt="图表预览" />';
  } else {
    previewContent = '<div class="share-modal-placeholder">Signal 洞察内容</div>';
  }

  var modalHtml = '<div class="share-modal-overlay" onclick="closeShareModal(event)">' +
    '<div class="share-modal" onclick="event.stopPropagation()">' +
      '<div class="share-modal-header">' +
        '<div class="share-modal-title">Data from ANGen Pocket</div>' +
        '<div class="share-modal-time">' + timeStr + '</div>' +
      '</div>' +
      '<div class="share-modal-preview">' + previewContent + '</div>' +
      '<div class="share-modal-recipient">' +
        '<label>分享给:</label>' +
        '<div class="share-search-input">' +
          '<span class="search-icon">🔍</span>' +
          '<input type="text" placeholder="搜索用户" />' +
        '</div>' +
      '</div>' +
      '<div class="share-modal-comment">' +
        '<textarea placeholder="添加留言..."></textarea>' +
      '</div>' +
      '<div class="share-modal-actions">' +
        '<button class="share-btn-cancel" onclick="closeShareModal()">取消</button>' +
        '<button class="share-btn-confirm" onclick="confirmShare()">确认转发</button>' +
      '</div>' +
    '</div>' +
  '</div>';

  // 插入到 #app 容器内
  var app = document.getElementById('app');
  var overlay = document.createElement('div');
  overlay.innerHTML = modalHtml;
  app.appendChild(overlay.firstChild);
}

function closeShareModal(event) {
  if (event && event.target && !event.target.classList.contains('share-modal-overlay')) {
    return;
  }
  var overlay = document.querySelector('.share-modal-overlay');
  if (overlay) overlay.remove();
}

function confirmShare() {
  var overlay = document.querySelector('.share-modal-overlay');
  if (overlay) overlay.remove();
  showToast('分享成功');
}

// ==============================
// Unified Favorites Page Rendering
// ==============================
window.renderUnifiedFavoritesPage = function() {
  var favorites = window.FavoriteStore;

  if (!favorites || favorites.length === 0) {
    return '<div class="empty-state" style="padding:100px 20px">' +
        '<div class="empty-state-icon">❤️</div>' +
        '<div class="empty-state-text">暂无关注内容<br/>点击 ❤️ 收藏感兴趣的洞察</div>' +
      '</div>';
  }

  var cardsHtml = '';
  for (var i = 0; i < favorites.length; i++) {
    var fav = favorites[i];
    var sourceLabel = fav.source === 'news' ? 'News' : '销售达成';
    var sourceColor = fav.source === 'news' ? '#2DBECD' : '#503291';
    cardsHtml += '<div class="news-signal-card">' +
      '<div class="news-signal-header" style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px 0">' +
        '<div style="display:flex;align-items:center;gap:8px">' +
          '<span class="news-signal-badge">📊 ' + fav.title + '</span>' +
          '<span style="font-size:10px;padding:2px 6px;border-radius:4px;background:' + sourceColor + ';color:#fff">' + sourceLabel + '</span>' +
        '</div>' +
        '<div class="chart-actions">' +
          '<button class="action-btn favorite-btn active" data-fav-id="' + fav.id + '" onclick="window.unfavoriteFromPage(this, \'' + fav.id + '\')">' +
            '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="news-signal-insight">' + (fav.signalText || '') + '</div>' +
      '<div class="news-signal-chart" id="fav-unified-chart-' + i + '"></div>' +
    '</div>';
  }

  return '<div class="news-update-bar"><span>我的关注 (' + favorites.length + ')</span></div>' +
    '<div class="news-signals-container">' + cardsHtml + '</div>' +
    '<div style="height:20px"></div>';
};

window.initUnifiedFavoriteCharts = function(chartsArray) {
  var favorites = window.FavoriteStore;
  var cm = MockData.currentMonth;

  setTimeout(function() {
    for (var i = 0; i < favorites.length; i++) {
      var fav = favorites[i];
      var chartDom = document.getElementById('fav-unified-chart-' + i);
      if (!chartDom) continue;

      if (fav.source === 'news') {
        // News signal charts
        var chart = echarts.init(chartDom);
        chartsArray.push(chart);
        var option;
        if (fav.chartType === 'brandComparison') {
          option = NewsPage._getBrandComparisonOption(fav.chartData);
        } else if (fav.chartType === 'regionGap') {
          option = NewsPage._getRegionGapOption(fav.chartData);
        } else if (fav.chartType === 'distribution') {
          option = NewsPage._getDistributionOption(fav.chartData);
        }
        if (option) chart.setOption(option);
      } else if (fav.source === 'sales') {
        // Sales charts
        if (fav.chartType === 'gauge') {
          // Render SVG gauges side by side
          var filtered = SalesPage._getFilteredMonthlySales('', '');
          var currentMonthData = filtered.filter(function(d) { return d.month === '202606'; });
          var monthSales = 0, monthTarget = 0;
          for (var j = 0; j < currentMonthData.length; j++) {
            monthSales += currentMonthData[j].sales;
            monthTarget += currentMonthData[j].target;
          }
          var monthAch = monthTarget > 0 ? Math.round(monthSales / monthTarget * 1000) / 10 : 0;
          var quarterMonths = ['202604', '202605', '202606'];
          var quarterData = filtered.filter(function(d) { return quarterMonths.indexOf(d.month) >= 0; });
          var quarterSales = 0, quarterTarget = 0;
          for (var k = 0; k < quarterData.length; k++) {
            quarterSales += quarterData[k].sales;
            quarterTarget += quarterData[k].target;
          }
          var quarterAch = quarterTarget > 0 ? Math.round(quarterSales / quarterTarget * 1000) / 10 : 0;

          chartDom.style.display = 'flex';
          chartDom.style.justifyContent = 'center';
          chartDom.style.gap = '16px';
          chartDom.style.height = 'auto';
          chartDom.style.padding = '12px 16px';
          chartDom.innerHTML = '<div style="text-align:center">' +
            '<div style="font-size:12px;color:#6B7280;margin-bottom:4px">当月达成</div>' +
            SalesPage._createSvgGauge(monthAch) +
            '<div style="font-size:18px;font-weight:700;color:' + SalesPage._getAchColor(monthAch) + '">' + monthAch + '%</div>' +
          '</div>' +
          '<div style="text-align:center">' +
            '<div style="font-size:12px;color:#6B7280;margin-bottom:4px">当季达成</div>' +
            SalesPage._createSvgGauge(quarterAch) +
            '<div style="font-size:18px;font-weight:700;color:' + SalesPage._getAchColor(quarterAch) + '">' + quarterAch + '%</div>' +
          '</div>';
        } else if (fav.chartType === 'salesTrend') {
          chartDom.style.height = '220px';
          var trendChart = Charts.createSalesTrend('fav-unified-chart-' + i, MockData.monthlyTrend);
          if (trendChart) chartsArray.push(trendChart);
        } else if (fav.chartType === 'distribution') {
          chartDom.style.height = '200px';
          var distChart = Charts.createDistribution('fav-unified-chart-' + i, MockData.dsmDistribution, 1);
          if (distChart) chartsArray.push(distChart);
        }
      }
    }
  }, 50);
};

window.unfavoriteFromPage = function(btn, favId) {
  for (var i = window.FavoriteStore.length - 1; i >= 0; i--) {
    if (String(window.FavoriteStore[i].id) === String(favId)) {
      window.FavoriteStore.splice(i, 1);
      break;
    }
  }
  showToast('已取消关注');
  // Re-render the current follow page
  var route = getCurrentRoute();
  if (route === '#/home/sales') {
    SalesPage.switchTopTab('follow');
  } else {
    NewsPage.switchTopTab('follow');
  }
};



function showToast(message) {
  var existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  var toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger show
  setTimeout(function() { toast.classList.add('show'); }, 10);

  // Auto hide
  setTimeout(function() {
    toast.classList.remove('show');
    setTimeout(function() { toast.remove(); }, 300);
  }, 2000);
}
