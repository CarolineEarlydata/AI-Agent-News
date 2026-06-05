// ANGen Pocket - Reports Page
(function() {
  'use strict';

  var activeTab = 0; // 0=标准报告, 1=我的报告
  var selectedItems = {'RSM G7_0': true};
  var previewMode = false;
  var chartInstance = null;

  function getSelectedCount() {
    var count = 0;
    for (var key in selectedItems) {
      if (selectedItems[key]) count++;
    }
    return count;
  }

  function renderStandardTab() {
    var templates = MockData.reportTemplates;
    var html = '<div style="background:#fff">';
    html += '<div style="padding:10px 14px;border-bottom:1px solid var(--border)">';
    html += '<div style="font-size:12px;color:var(--text-light);margin-bottom:2px;">更新时间: 2026-06-04 08:11</div>';
    html += '<div style="font-size:13px;color:var(--text-secondary);">点击选项生成报告</div>';
    html += '</div>';
  
    var groupIndex = 0;
    for (var group in templates) {
      var items = templates[group];
      var countInGroup = 0;
      for (var ci = 0; ci < items.length; ci++) {
        if (selectedItems[group + '_' + ci]) countInGroup++;
      }
      var groupLabel = group + (countInGroup > 0 ? ' \u00b7 ' + countInGroup : '');
      html += '<div style="padding:12px 14px;border-bottom:1px solid var(--border)">';
      html += '<div style="font-size:13px;font-weight:600;color:var(--primary);margin-bottom:8px;">' + groupLabel + '</div>';
      for (var i = 0; i < items.length; i++) {
        var key = group + '_' + i;
        var checked = selectedItems[key] ? ' checked' : '';
        html += '<label style="display:flex;align-items:center;padding:6px 0;cursor:pointer;gap:10px;">';
        html += '<input type="checkbox" onchange="ReportsPage.toggleItem(\'' + key + '\')"' + checked + ' style="width:18px;height:18px;accent-color:var(--primary);">';
        html += '<span style="font-size:14px;color:var(--text-primary);">' + items[i] + '</span>';
        html += '</label>';
      }
      html += '</div>';
      groupIndex++;
    }
  
    html += '<div style="height:70px;"></div></div>';

    // 底部悬浮按钮
    var count = getSelectedCount();
    html += '<div style="position:absolute;bottom:56px;left:0;right:0;padding:12px 16px;background:linear-gradient(transparent,var(--bg) 30%);z-index:50;">';
    html += '<button class="btn btn-block" style="background:var(--primary);color:#fff;font-size:15px;font-weight:600;padding:14px;border-radius:10px;" onclick="ReportsPage.generateReport()">';
    html += '🔴 生成标准报告' + (count > 0 ? ' (' + count + ')' : '');
    html += '</button></div>';

    return html;
  }

  function renderMyReportsTab() {
    var reports = MockData.myReports;
    var html = '<div style="background:#fff">';

    for (var i = 0; i < reports.length; i++) {
      var r = reports[i];
      html += '<div style="padding:12px 14px;border-bottom:1px solid var(--border)">';
      html += '<div class="flex-between mb-8">';
      html += '<span style="font-size:15px;font-weight:600;">' + r.name + '</span>';
      html += '<span style="cursor:pointer;font-size:18px;color:var(--text-light);" onclick="ReportsPage.deleteReport(' + r.id + ')">🗑</span>';
      html += '</div>';
      html += '<div style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">页数 (' + r.pages + ')</div>';
      for (var j = 0; j < r.items.length; j++) {
        html += '<div style="font-size:13px;color:var(--text-secondary);padding:2px 0;">• ' + r.items[j] + '</div>';
      }
      html += '<div style="font-size:11px;color:var(--text-light);margin-top:6px;">最后编辑: ' + r.lastEdit.split(' ')[0] + '</div>';
      html += '</div>';
    }

    if (reports.length === 0) {
      html += Components.createEmptyState('暂无报告');
    }
    html += '</div>';
    return html;
  }

  function renderPreview() {
    var data = MockData.regionReportData;
    var html = '<div class="page-content">';

    // 标题栏
    html += '<div class="flex-between mb-12">';
    html += '<span style="font-size:16px;font-weight:600;">广东 DC销售趋势及分析</span>';
    html += '</div>';



    // 图表
    html += '<div class="card">';
    html += '<div class="card-title">销售趋势，增长和达成情况</div>';
    html += '<div id="report-region-chart" style="width:100%;height:240px;"></div>';
    html += '</div>';

    // 数据表格
    var headers = ['区域', '销售金额', '增长', '增长率'];
    var rows = [];
    for (var i = 0; i < data.length; i++) {
      rows.push([data[i].region, data[i].sales.toFixed(2), data[i].growth.toFixed(2), data[i].growthRate + '%']);
    }
    html += '<div class="card">' + Components.createDataTable(headers, rows) + '</div>';

    // 底部操作栏
    html += '<div style="height:70px;"></div>';
    html += '<div style="position:absolute;bottom:56px;left:0;right:0;padding:12px 16px;background:#fff;border-top:1px solid var(--border);display:flex;gap:10px;z-index:50;">';
    html += '<button class="btn btn-outline" style="flex:1;" onclick="ReportsPage.closePreview()">取消</button>';
    html += '<button class="btn btn-primary" style="flex:1;" onclick="ReportsPage.showExportModal()">导出PPT</button>';
    html += '<button class="btn" style="flex:1;background:var(--secondary);color:#fff;" onclick="ReportsPage.addToMyReports()">添加到我的</button>';
    html += '</div>';

    // 导出弹窗
    var modalContent = '<div style="margin-bottom:12px;">';
    modalContent += '<label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">文件名称</label>';
    modalContent += '<input type="text" id="export-filename" value="DC销售趋势及分析_2026Q2" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;font-size:14px;outline:none;">';
    modalContent += '</div>';
    html += Components.createModal('export-modal', '导出PPT', modalContent, [
      { text: '取消', action: "hideModal('export-modal')" },
      { text: '确认导出', primary: true, action: "ReportsPage.confirmExport()" }
    ]);

    html += '</div>';
    return html;
  }

  window.ReportsPage = {
    render: function() {
      if (previewMode) {
        return '<div class="fade-in">' + renderPreview() + '</div>';
      }
      var html = '<div class="fade-in">';
      html += Components.createSubTabs(['标准报告', '我的报告'], activeTab, 'ReportsPage.switchTab');
      if (activeTab === 0) {
        html += renderStandardTab();
      } else {
        html += renderMyReportsTab();
      }
      html += '</div>';
      return html;
    },

    afterRender: function() {
      if (previewMode) {
        setTimeout(function() {
          Charts.createRegionReport('report-region-chart', MockData.regionReportData);
        }, 100);
      }
    },

    switchTab: function(index) {
      activeTab = index;
      var content = document.getElementById('app-content');
      content.innerHTML = ReportsPage.render();
      ReportsPage.afterRender();
    },

    toggleItem: function(key) {
      selectedItems[key] = !selectedItems[key];
      var content = document.getElementById('app-content');
      content.innerHTML = ReportsPage.render();
    },

    generateReport: function() {
      var count = getSelectedCount();
      if (count === 0) {
        alert('请先选择报告项目');
        return;
      }
      previewMode = true;
      var content = document.getElementById('app-content');
      content.innerHTML = ReportsPage.render();
      ReportsPage.afterRender();
    },

    closePreview: function() {
      previewMode = false;
      var content = document.getElementById('app-content');
      content.innerHTML = ReportsPage.render();
    },

    showExportModal: function() {
      showModal('export-modal');
    },

    confirmExport: function() {
      hideModal('export-modal');
      alert('Demo模式：PPT已导出');
    },

    deleteReport: function(id) {
      alert('Demo模式：报告已删除');
    },

    addToMyReports: function() {
      alert('Demo模式：已添加到我的报告');
    }
  };

})();
