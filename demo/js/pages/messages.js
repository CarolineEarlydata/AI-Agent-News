// ANGen Pocket - Messages Page
(function() {
  'use strict';

  var activeTab = 0; // 0=通知, 1=分享

  function renderNotificationsTab() {
    var notifications = MockData.notifications;
    var html = '<div style="background:#fff">';

    // 发送通知按钮
    html += '<div style="padding:10px 14px;border-bottom:1px solid var(--border)">';
    html += '<button class="btn btn-primary btn-sm" onclick="MessagesPage.sendNotification()" style="gap:6px;">';
    html += '<span style="display:inline-block;width:8px;height:8px;background:#EF4444;border-radius:50%;"></span> 发送通知</button>';
    html += '</div>';

    for (var i = 0; i < notifications.length; i++) {
      var n = notifications[i];
      var icon = '🔊';
      if (n.type === 'update') icon = '🔄';
      if (n.type === 'alert') icon = '📊';
      if (n.type === 'system') icon = '🔊';

      html += '<div style="padding:12px 14px;border-bottom:1px solid var(--border)">';
      html += '<div class="flex-between mb-8">';
      html += '<span style="font-size:14px;font-weight:600;">' + icon + ' ' + n.title + '</span>';
      html += '</div>';
      html += '<div style="font-size:11px;color:var(--text-light);margin-bottom:6px;">' + n.time + '</div>';
      html += '<div style="font-size:13px;color:var(--text-secondary);line-height:1.6;">' + n.content + '</div>';
      if (n.from) {
        html += '<div style="font-size:12px;color:var(--text-light);margin-top:6px;">—— ' + n.from + '</div>';
      }
      html += '</div>';
    }

    html += '<div style="height:20px"></div></div>';
    return html;
  }

  function renderSharesTab() {
    var shares = MockData.shares;
    var html = '<div style="background:#fff">';

    for (var i = 0; i < shares.length; i++) {
      var s = shares[i];
      html += '<div style="padding:12px 14px;border-bottom:1px solid var(--border)">';

      // 用户信息头
      html += '<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">';
      html += Components.createAvatar(s.avatar, 'md');
      html += '<div style="flex:1;">';
      html += '<div style="font-size:14px;font-weight:600;">' + s.user + '</div>';
      html += '<div style="font-size:11px;color:var(--text-light);">' + s.time + '</div>';
      html += '</div>';
      html += '<button class="btn btn-sm btn-outline" onclick="MessagesPage.showShareModal(' + s.id + ')" style="font-size:11px;">转发</button>';
      html += '</div>';

      // 分享内容卡片
      html += '<div style="background:var(--bg);border-radius:8px;padding:12px;margin-bottom:10px;">';
      html += '<div style="font-size:13px;font-weight:500;margin-bottom:8px;">' + s.content + '</div>';
      // 模拟图表预览
      var chartPreview = '';
      if (s.chartType === 'table') {
        chartPreview = '<div style="background:#fff;border-radius:6px;padding:8px;font-size:11px;color:var(--text-secondary);">📊 数据表格预览</div>';
      } else if (s.chartType === 'line') {
        chartPreview = '<div style="background:#fff;border-radius:6px;padding:8px;font-size:11px;color:var(--text-secondary);">📈 趋势图预览</div>';
      } else {
        chartPreview = '<div style="background:#fff;border-radius:6px;padding:8px;font-size:11px;color:var(--text-secondary);">📊 柱状图预览</div>';
      }
      html += chartPreview;
      html += '</div>';

      // 评论区
      if (s.comments.length > 0) {
        html += '<div style="border-top:1px solid var(--border);padding-top:10px;">';
        html += '<div style="font-size:12px;color:var(--text-light);margin-bottom:6px;">💬 评论</div>';
        for (var j = 0; j < s.comments.length; j++) {
          var c = s.comments[j];
          html += '<div style="background:var(--bg);border-radius:6px;padding:8px 10px;margin-bottom:6px;">';
          html += '<div style="display:flex;justify-content:space-between;margin-bottom:4px;">';
          html += '<span style="font-size:12px;font-weight:500;">' + c.user + '</span>';
          html += '<span style="font-size:10px;color:var(--text-light);">' + c.time.split(' ')[0] + '</span>';
          html += '</div>';
          html += '<div style="font-size:12px;color:var(--text-secondary);">' + c.text + '</div>';
          html += '</div>';
        }
        html += '</div>';
      }

      // 评论输入框
      html += '<div style="margin-top:8px;">';
      html += '<input type="text" placeholder="只有您和被@的人可见..." readonly style="width:100%;padding:8px 12px;border:1px solid var(--border);border-radius:20px;font-size:12px;color:var(--text-light);background:var(--bg);outline:none;">';
      html += '</div>';

      html += '</div>';
    }

    html += '<div style="height:20px"></div></div>';

    // 分享弹窗
    var modalContent = '<div>';
    modalContent += '<div style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">Data from ANGen Pocket</div>';
    modalContent += '<div style="background:var(--bg);border-radius:8px;padding:16px;margin-bottom:16px;text-align:center;">';
    modalContent += '<div style="font-size:12px;color:var(--text-light);">📊 图表预览缩略图</div>';
    modalContent += '</div>';
    modalContent += '<div style="margin-bottom:12px;">';
    modalContent += '<label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">分享给:</label>';
    modalContent += '<div style="display:flex;align-items:center;border:1px solid var(--border);border-radius:8px;padding:8px 12px;">';
    modalContent += '<span style="margin-right:6px;">🔍</span>';
    modalContent += '<input type="text" placeholder="搜索用户..." style="border:none;outline:none;width:100%;font-size:13px;">';
    modalContent += '</div></div>';
    modalContent += '<div style="margin-bottom:8px;">';
    modalContent += '<label style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:6px;">评论:</label>';
    modalContent += '<textarea placeholder="添加评论..." style="width:100%;height:60px;padding:8px 12px;border:1px solid var(--border);border-radius:8px;font-size:13px;resize:none;outline:none;"></textarea>';
    modalContent += '</div></div>';

    html += Components.createModal('share-modal', '转发分享', modalContent, [
      { text: '取消', action: "hideModal('share-modal')" },
      { text: '确认转发', primary: true, action: "MessagesPage.confirmShare()" }
    ]);

    return html;
  }

  window.MessagesPage = {
    render: function() {
      var html = '<div class="fade-in">';
      html += Components.createSubTabs(['通知', '分享'], activeTab, 'MessagesPage.switchTab');
      if (activeTab === 0) {
        html += renderNotificationsTab();
      } else {
        html += renderSharesTab();
      }
      html += '</div>';
      return html;
    },

    afterRender: function() {
      // No charts needed for messages page
    },

    switchTab: function(index) {
      activeTab = index;
      var content = document.getElementById('app-content');
      content.innerHTML = MessagesPage.render();
    },

    sendNotification: function() {
      alert('Demo模式：通知已发送');
    },

    showShareModal: function(id) {
      showModal('share-modal');
    },

    confirmShare: function() {
      hideModal('share-modal');
      alert('Demo模式：已转发分享');
    }
  };

})();
