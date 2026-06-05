// ANGen Pocket - Profile Page
(function() {
  'use strict';

  function getWeekOfMonth(date) {
    var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    var dayOfWeek = firstDay.getDay() || 7;
    var adjustedDate = date.getDate() + dayOfWeek - 1;
    return Math.ceil(adjustedDate / 7);
  }

  window.ProfilePage = {
    render: function() {
      var user = MockData.currentUser;
      var ranking = MockData.quarterRanking;
      var now = new Date();
      var year = now.getFullYear();
      var month = now.getMonth() + 1;
      var day = now.getDate();
      var week = getWeekOfMonth(now);

      var html = '<div class="fade-in" style="background:#fff">';

      // 用户信息区
      html += '<div style="text-align:center;padding:20px 16px;border-bottom:1px solid var(--border)">';
      html += '<div style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;background:var(--primary);color:#fff;font-size:28px;font-weight:600;margin-bottom:10px;">' + user.avatar + '</div>';
      html += '<div style="font-size:18px;font-weight:600;margin-bottom:4px;">' + user.name + '</div>';
      html += '<div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px;">' + user.id + '</div>';
      html += '<div style="display:flex;gap:10px;justify-content:center;">';
      html += '<button class="btn btn-sm" style="background:var(--secondary);color:#fff;border-radius:20px;gap:6px;" onclick="alert(\'Demo模式：语言切换\')">\ud83c\udf10 切换语言</button>';
      html += '<button class="btn btn-sm" style="background:var(--secondary);color:#fff;border-radius:20px;gap:6px;" onclick="alert(\'Demo模式：联系我们\')">✉ 联系我们</button>';
      html += '</div>';
      html += '</div>';

      // 日历 + 排名 并列
      html += '<div style="display:flex;gap:0;border-bottom:1px solid var(--border)">';

      // 日历卡片
      html += '<div style="flex:1;text-align:center;padding:14px 12px;border-right:1px solid var(--border)">';
      html += '<div style="font-size:12px;color:var(--text-secondary);margin-bottom:6px;">' + year + '\u5e74' + (month < 10 ? '0' + month : month) + '\u6708</div>';
      html += '<div style="font-size:32px;font-weight:700;color:var(--primary);margin-bottom:4px;">第 ' + day + ' 天</div>';
      html += '<div style="font-size:12px;color:var(--text-secondary);">第 ' + week + ' 周</div>';
      html += '</div>';

      // 季度排名卡片
      html += '<div style="flex:1.2;padding:14px 12px">';
      html += '<div style="font-size:13px;font-weight:500;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;">季度当前排名 <span style="color:var(--text-light);font-size:12px;">→</span></div>';
      var medals = ['\ud83e\udd47', '\ud83e\udd48', '\ud83e\udd49'];
      for (var i = 0; i < ranking.length; i++) {
        var r = ranking[i];
        html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;">';
        html += '<span style="font-size:13px;">' + medals[i] + ' <span style="font-size:13px;">' + r.name + '</span></span>';
        html += '<span style="font-size:12px;color:var(--text-secondary);">' + r.ach + '%</span>';
        html += '</div>';
      }
      html += '</div>';

      html += '</div>';

      // 产品介绍卡片
      html += '<div style="background:linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%);color:#fff;padding:20px 16px;">';
      html += '<div style="font-size:18px;font-weight:600;margin-bottom:4px;">发现ANGen</div>';
      html += '<div style="font-size:18px;font-weight:600;margin-bottom:10px;">的更多可能</div>';
      html += '<div style="font-size:13px;opacity:0.85;line-height:1.6;margin-bottom:14px;">查看完整产品介绍与更多亮点，了解ANGen如何助力高效决策。</div>';
      html += '<button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;border:1px solid rgba(255,255,255,0.4);border-radius:20px;" onclick="alert(\'Demo模式：查看更多\')">查看更多</button>';
      html += '</div>';

      // 底部版权
      html += '<div style="text-align:center;padding:16px 0;font-size:11px;color:var(--text-light);background:var(--bg)">';
      html += '\u00a9 2026 Analytics Next Generation (ANGen)';
      html += '</div>';

      html += '</div>';
      return html;
    },

    afterRender: function() {
      // No charts needed
    }
  };

})();
