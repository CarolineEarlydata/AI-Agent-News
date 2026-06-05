// ANGen Pocket - UI Components
(function() {
  'use strict';

  window.Components = {

    // Header
    createHeader: function(title, options) {
      options = options || {};
      var leftBtn = '';
      var rightBtn = '';
      if (options.back) {
        leftBtn = '<button class="header-btn" onclick="history.back()">&#10094;</button>';
      }
      if (options.rightText) {
        rightBtn = '<button class="header-btn" onclick="' + (options.rightAction || '') + '">' + options.rightText + '</button>';
      } else if (options.rightIcon) {
        rightBtn = '<button class="header-btn" onclick="' + (options.rightAction || '') + '">' + options.rightIcon + '</button>';
      }
      return '<div class="header-bar">' +
        '<div class="header-left">' + leftBtn + '</div>' +
        '<div class="header-title">' + title + '</div>' +
        '<div class="header-right">' + rightBtn + '</div>' +
        '</div>';
    },

    // Sub Tabs
    createSubTabs: function(tabs, activeIndex, onClickAttr) {
      var html = '<div class="sub-tabs">';
      for (var i = 0; i < tabs.length; i++) {
        var activeClass = i === activeIndex ? ' active' : '';
        var clickHandler = onClickAttr ? ' onclick="' + onClickAttr + '(' + i + ')"' : '';
        html += '<div class="sub-tab-item' + activeClass + '"' + clickHandler + '>' + tabs[i] + '</div>';
      }
      html += '</div>';
      return html;
    },

    // Card
    createCard: function(content, options) {
      options = options || {};
      var classes = 'card';
      if (options.className) classes += ' ' + options.className;
      var titleHtml = '';
      if (options.title) {
        titleHtml = '<div class="card-title">' + options.title + '</div>';
      }
      return '<div class="' + classes + '">' + titleHtml + content + '</div>';
    },

    // Signal Card
    createSignalCard: function(signal) {
      var tableHtml = '';
      if (signal.tableData) {
        tableHtml = Components.createDataTable(signal.tableData.headers, signal.tableData.rows);
      }
      return '<div class="signal-card fade-in">' +
        '<div class="flex-between mb-8">' +
          '<span class="badge badge-danger">Signal</span>' +
          '<span style="font-size:11px;color:var(--text-light)">' + signal.timestamp + '</span>' +
        '</div>' +
        '<div class="signal-highlight">' + signal.highlight + '</div>' +
        '<div class="signal-content">' + signal.content + '</div>' +
        tableHtml +
        '</div>';
    },

    // Data Table
    createDataTable: function(headers, rows) {
      var html = '<table class="data-table"><thead><tr>';
      for (var i = 0; i < headers.length; i++) {
        html += '<th>' + headers[i] + '</th>';
      }
      html += '</tr></thead><tbody>';
      for (var r = 0; r < rows.length; r++) {
        html += '<tr>';
        for (var c = 0; c < rows[r].length; c++) {
          html += '<td>' + rows[r][c] + '</td>';
        }
        html += '</tr>';
      }
      html += '</tbody></table>';
      return html;
    },

    // Gauge Card (simple CSS version)
    createGaugeCard: function(title, value, target) {
      var percent = target > 0 ? Math.round((value / target) * 100) : 0;
      var color = percent >= 100 ? 'var(--success)' : percent >= 70 ? 'var(--warning)' : 'var(--danger)';
      return '<div class="gauge-card">' +
        '<div class="gauge-value" style="color:' + color + '">' + percent + '<span class="gauge-unit">%</span></div>' +
        '<div class="gauge-label">' + title + '</div>' +
        '</div>';
    },

    // List Item
    createListItem: function(icon, title, subtitle, trailing) {
      return '<div class="list-item">' +
        '<div class="list-item-icon" style="background:var(--bg)">' + (icon || '') + '</div>' +
        '<div class="list-item-content">' +
          '<div class="list-item-title">' + title + '</div>' +
          (subtitle ? '<div class="list-item-subtitle">' + subtitle + '</div>' : '') +
        '</div>' +
        (trailing ? '<div class="list-item-trailing">' + trailing + '</div>' : '') +
        '</div>';
    },

    // Modal
    createModal: function(id, title, content, buttons) {
      var btnHtml = '';
      if (buttons && buttons.length) {
        btnHtml = '<div class="modal-actions">';
        for (var i = 0; i < buttons.length; i++) {
          var btn = buttons[i];
          var btnClass = btn.primary ? 'btn btn-primary' : 'btn btn-outline';
          btnHtml += '<button class="' + btnClass + '" onclick="' + (btn.action || 'hideModal(\'' + id + '\')') + '">' + btn.text + '</button>';
        }
        btnHtml += '</div>';
      }
      return '<div class="modal-overlay" id="' + id + '" onclick="hideModal(\'' + id + '\')">' +
        '<div class="modal-content" onclick="event.stopPropagation()">' +
          '<div class="modal-title">' + title + '</div>' +
          '<div class="modal-body">' + content + '</div>' +
          btnHtml +
        '</div></div>';
    },

    // Badge
    createBadge: function(text, type) {
      type = type || 'primary';
      return '<span class="badge badge-' + type + '">' + text + '</span>';
    },

    // Progress Bar
    createProgressBar: function(value, max, color) {
      var percent = max > 0 ? Math.min((value / max) * 100, 100) : 0;
      color = color || 'var(--primary)';
      return '<div class="progress-bar">' +
        '<div class="progress-bar-fill" style="width:' + percent + '%;background:' + color + '"></div>' +
        '</div>';
    },

    // Avatar
    createAvatar: function(name, size) {
      size = size || 'md';
      var letter = name ? name.charAt(0) : '?';
      return '<div class="avatar avatar-' + size + '">' + letter + '</div>';
    },

    // Empty State
    createEmptyState: function(message) {
      return '<div class="empty-state">' +
        '<div class="empty-state-icon">📭</div>' +
        '<div class="empty-state-text">' + message + '</div>' +
        '</div>';
    }
  };

  // Global modal controls
  window.showModal = function(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('active');
  };

  window.hideModal = function(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove('active');
  };

})();
