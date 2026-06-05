// ANGen Pocket - ECharts Utilities
(function() {
  'use strict';

  var themeColors = ['#503291', '#2DBECD', '#FFC832', '#10B981', '#6B4BAD', '#5DD0DB'];

  window.Charts = {

    // Get base option
    getBaseOption: function() {
      return {
        color: themeColors,
        textStyle: {
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontSize: 11
        },
        grid: {
          left: 40,
          right: 16,
          top: 30,
          bottom: 30,
          containLabel: false
        }
      };
    },

    // Gauge chart (半圆仪表盘 - 动态颜色逻辑)
    createGauge: function(containerId, value, title, maxLabel) {
      var dom = document.getElementById(containerId);
      if (!dom) return null;
      var chart = echarts.init(dom);

      // 根据达成率确定已达成部分的颜色
      var achColor = '#EF4444'; // 红色，默认 <95%
      if (value >= 99) {
        achColor = '#10B981'; // 绿色
      } else if (value >= 95) {
        achColor = '#F59E0B'; // 黄色
      }

      // 归一化值（上限100用于弧形显示）
      var displayValue = Math.min(value, 100);
      var ratio = displayValue / 100;
      if (ratio <= 0) ratio = 0.001;

      var option = {
        series: [{
          type: 'gauge',
          startAngle: 180,
          endAngle: 0,
          min: 0,
          max: 100,
          radius: '90%',
          center: ['50%', '80%'],  // 圆心靠下，让半圆上方留出空间给数字
          axisLine: {
            lineStyle: {
              width: 16,
              color: [
                [ratio, achColor],   // 已达成部分：红/黄/绿
                [1, '#E5E7EB']       // 未达成部分：浅灰色
              ]
            }
          },
          pointer: {
            show: true,
            length: '55%',
            width: 3,
            itemStyle: { color: '#333' }
          },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          title: {
            show: false
          },
          detail: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold',
            color: '#333',
            offsetCenter: [0, '-40%'],  // 负值让数字在弧形上方空白处
            formatter: function() { return value + '%'; }
          },
          data: [{ value: displayValue, name: title || '' }]
        }]
      };
      chart.setOption(option);
      return chart;
    },

    // Sales trend (bar + line)
    createSalesTrend: function(containerId, data) {
      var dom = document.getElementById(containerId);
      if (!dom) return;
      var chart = echarts.init(dom);
      var months = data.map(function(d) { return d.month.slice(4); });
      var sales = data.map(function(d) { return d.sales; });
      var ach = data.map(function(d) { return d.ach; });

      var baseOpt = Charts.getBaseOption();
      var option = Object.assign({}, baseOpt, {
        tooltip: { trigger: 'axis', textStyle: { fontSize: 11 } },
        xAxis: {
          type: 'category',
          data: months,
          axisLabel: { fontSize: 10, color: '#333333' },
          axisLine: { lineStyle: { color: '#E5E7EB' } }
        },
        yAxis: [
          {
            type: 'value',
            name: '销售额',
            nameTextStyle: { fontSize: 10 },
            axisLabel: { fontSize: 10, color: '#333333', formatter: function(v) { return (v/10000).toFixed(0) + 'w'; } },
            splitLine: { lineStyle: { color: '#F3F4F6' } }
          },
          {
            type: 'value',
            name: '达成率%',
            nameTextStyle: { fontSize: 10 },
            axisLabel: { fontSize: 10, color: '#333333', formatter: '{value}%' },
            splitLine: { show: false }
          }
        ],
        series: [
          {
            name: '销售额',
            type: 'bar',
            data: sales,
            barWidth: '40%',
            itemStyle: { color: '#503291', borderRadius: [3, 3, 0, 0] }
          },
          {
            name: '达成率',
            type: 'line',
            yAxisIndex: 1,
            data: ach,
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: '#2DBECD', width: 2 },
            itemStyle: { color: '#2DBECD' }
          }
        ]
      });
      chart.setOption(option);
      return chart;
    },

    // Distribution histogram
    createDistribution: function(containerId, data, highlightIndex) {
      var dom = document.getElementById(containerId);
      if (!dom) return;
      var chart = echarts.init(dom);
      var categories = data.map(function(d) { return d.range; });
      var values = data.map(function(d) { return d.count; });
      var colors = values.map(function(v, i) {
        return i === highlightIndex ? '#FFC832' : '#503291';
      });

      var option = Object.assign({}, Charts.getBaseOption(), {
        tooltip: { trigger: 'axis' },
        xAxis: {
          type: 'category',
          data: categories,
          axisLabel: { fontSize: 10, color: '#333333' },
          axisLine: { lineStyle: { color: '#E5E7EB' } }
        },
        yAxis: {
          type: 'value',
          axisLabel: { fontSize: 10, color: '#333333' },
          splitLine: { lineStyle: { color: '#F3F4F6' } }
        },
        series: [{
          type: 'bar',
          data: values.map(function(v, i) {
            return { value: v, itemStyle: { color: colors[i], borderRadius: [3, 3, 0, 0] } };
          }),
          barWidth: '50%'
        }]
      });
      chart.setOption(option);
      return chart;
    },

    // Brand comparison (horizontal bar)
    createBrandComparison: function(containerId, data) {
      var dom = document.getElementById(containerId);
      if (!dom) return;
      var chart = echarts.init(dom);
      var brands = data.map(function(d) { return d.brand; });
      var values = data.map(function(d) { return d.ach || d.growth || d.sales; });

      var option = Object.assign({}, Charts.getBaseOption(), {
        tooltip: { trigger: 'axis' },
        grid: { left: 60, right: 30, top: 10, bottom: 20 },
        xAxis: {
          type: 'value',
          axisLabel: { fontSize: 10, color: '#333333' },
          splitLine: { lineStyle: { color: '#F3F4F6' } }
        },
        yAxis: {
          type: 'category',
          data: brands,
          axisLabel: { fontSize: 11, color: '#333333' },
          axisLine: { lineStyle: { color: '#E5E7EB' } }
        },
        series: [{
          type: 'bar',
          data: values.map(function(v, i) {
            return { value: v, itemStyle: { color: themeColors[i % themeColors.length], borderRadius: [0, 4, 4, 0] } };
          }),
          barWidth: '50%'
        }]
      });
      chart.setOption(option);
      return chart;
    },

    // Region report chart (bar + line combined)
    createRegionReport: function(containerId, data) {
      var dom = document.getElementById(containerId);
      if (!dom) return;
      var chart = echarts.init(dom);
      var regions = data.map(function(d) { return d.region; });
      var sales = data.map(function(d) { return d.sales; });
      var growthRates = data.map(function(d) { return d.growthRate; });

      var option = Object.assign({}, Charts.getBaseOption(), {
        tooltip: { trigger: 'axis', textStyle: { fontSize: 11 } },
        legend: { data: ['销售额(百万)', '增长率%'], top: 0, textStyle: { fontSize: 10 } },
        grid: { left: 40, right: 40, top: 30, bottom: 30 },
        xAxis: {
          type: 'category',
          data: regions,
          axisLabel: { fontSize: 10, color: '#333333', rotate: 30 },
          axisLine: { lineStyle: { color: '#E5E7EB' } }
        },
        yAxis: [
          {
            type: 'value',
            name: '百万',
            nameTextStyle: { fontSize: 10 },
            axisLabel: { fontSize: 10, color: '#333333' },
            splitLine: { lineStyle: { color: '#F3F4F6' } }
          },
          {
            type: 'value',
            name: '%',
            nameTextStyle: { fontSize: 10 },
            axisLabel: { fontSize: 10, color: '#333333', formatter: '{value}%' },
            splitLine: { show: false }
          }
        ],
        series: [
          {
            name: '销售额(百万)',
            type: 'bar',
            data: sales,
            barWidth: '40%',
            itemStyle: { color: '#503291', borderRadius: [3, 3, 0, 0] }
          },
          {
            name: '增长率%',
            type: 'line',
            yAxisIndex: 1,
            data: growthRates,
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: '#FFC832', width: 2 },
            itemStyle: { color: '#FFC832' }
          }
        ]
      });
      chart.setOption(option);
      return chart;
    }
  };

})();
