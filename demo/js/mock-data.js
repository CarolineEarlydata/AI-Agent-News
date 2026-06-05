// ANGen Pocket - Mock Data
(function() {
  'use strict';

  // Helper: generate monthly sales data
  function generateMonthlySales() {
    var brands = ['RXD', 'ALN', 'STK', 'YMT'];
    var regions = ['华东', '华南', '华北', '华中', '西南', '西北', '东北', '华西'];
    var data = [];
    var baseValues = { RXD: 350000, ALN: 620000, STK: 85000, YMT: 480000 };
    var months = [];
    for (var y = 2025; y <= 2026; y++) {
      var startM = (y === 2025) ? 7 : 1;
      var endM = (y === 2026) ? 6 : 12;
      for (var m = startM; m <= endM; m++) {
        months.push('' + y + (m < 10 ? '0' + m : '' + m));
      }
    }
    for (var mi = 0; mi < months.length; mi++) {
      for (var bi = 0; bi < brands.length; bi++) {
        for (var ri = 0; ri < regions.length; ri++) {
          var base = baseValues[brands[bi]] / regions.length;
          var growth = 1 + (mi * 0.02) + (Math.random() * 0.15 - 0.05);
          var regionFactor = 0.7 + (Math.random() * 0.6);
          var sales = Math.round(base * growth * regionFactor);
          var target = Math.round(sales * (0.85 + Math.random() * 0.35));
          data.push({
            month: months[mi],
            brand: brands[bi],
            region: regions[ri],
            sales: sales,
            target: target
          });
        }
      }
    }
    return data;
  }

  // Helper: generate employees
  function generateEmployees() {
    var lastNames = ['王','李','张','刘','陈','杨','赵','黄','周','吴','徐','孙','胡','朱','高','林','何','郭','马','罗','梁','宋','郑','谢','韩','唐','冯','于','董','萧','程','曹','袁','邓','许','傅','沈','曾','彭','吕','苏','卢','蒋','蔡','贾','丁','魏','薛','叶','阎'];
    var firstNames = ['伟','芳','娜','敏','静','丽','强','磊','军','洋','勇','艳','杰','娟','涛','明','超','秀英','华','丹','慧','鑫','鹏','辉','平','刚','桂英','玲','宇','飞'];
    var roles = ['MR', 'MR', 'MR', 'MR', 'MR', 'DSM', 'DSM', 'RSM'];
    var regions = ['华东', '华南', '华北', '华中', '西南', '西北', '东北', '华西'];
    var employees = [];
    for (var i = 0; i < 50; i++) {
      var name = lastNames[i] + firstNames[Math.floor(Math.random() * firstNames.length)];
      var role = roles[Math.floor(Math.random() * roles.length)];
      var region = regions[Math.floor(Math.random() * regions.length)];
      var ach = Math.round((40 + Math.random() * 130) * 10) / 10;
      var sales = Math.round(200000 + Math.random() * 1500000);
      employees.push({ id: i + 1, name: name, role: role, region: region, ach: ach, sales: sales });
    }
    employees.sort(function(a, b) { return b.ach - a.ach; });
    return employees;
  }

  window.MockData = {
    // 公司信息
    company: { name: '华瑞制药', englishName: 'HuaRui Pharma', slogan: 'Analytics Next Generation' },

    // 当前用户
    currentUser: { name: '张明辉', id: 'WWID: 702498740', role: 'RSM', region: '华东', avatar: '张' },

    // 品牌信息
    brands: [
      { id: 'RXD', name: '瑞欣达', english: 'Rexinda', area: '肿瘤', color: '#503291' },
      { id: 'ALN', name: '安络宁', english: 'Anluoning', area: '心血管', color: '#2DBECD' },
      { id: 'STK', name: '舒泰康', english: 'Shutaikang', area: '皮肤科', color: '#FFC832' },
      { id: 'YMT', name: '益脉通', english: 'Yimaitong', area: '免疫', color: '#10B981' }
    ],

    // 区域
    regions: ['华东', '华南', '华北', '华中', '西南', '西北', '东北', '华西'],

    // 月度销售数据
    monthlySales: generateMonthlySales(),

    // 当前月份摘要
    currentMonth: {
      month: '2026-06',
      quarter: 'Q2 2026',
      totalSales: 0,
      totalTarget: 700304000,
      monthAch: 1,
      quarterSales: 366492000,
      quarterTarget: 1958756000,
      quarterAch: 19,
      yoy: -74,
      qoq: -79,
      timeProgress: 13,
      quarterTimeProgress: 71
    },

    // 品牌达成率排名
    brandRanking: {
      byAchievement: [
        { brand: '瑞欣达', ach: 171.4, sales: 284320, target: 165860 },
        { brand: '安络宁', ach: 101.3, sales: 798150, target: 787750 },
        { brand: '益脉通', ach: 75.3, sales: 1270000, target: 1690000 },
        { brand: '舒泰康', ach: 16.1, sales: 11470, target: 71240 }
      ],
      byGrowth: [
        { brand: '益脉通', growth: 491210, sales: 1270000, yoy: 782290 },
        { brand: '瑞欣达', growth: 284320, sales: 284320, yoy: 0 },
        { brand: '舒泰康', growth: 11470, sales: 11470, yoy: 0 },
        { brand: '安络宁', growth: -3910, sales: 798150, yoy: 802060 }
      ]
    },

    // 人员数据
    employees: generateEmployees(),

    // DSM分布
    dsmDistribution: [
      { range: '30%', count: 4 },
      { range: '40%', count: 40 },
      { range: '50%', count: 7 },
      { range: '60%', count: 0 }
    ],

    // Signals
    signals: [
      {
        id: 1, type: 'text', title: '品牌达成率分析',
        content: '本季度品牌表现要分开看：瑞欣达达成率最高，达到171.4%；增长端益脉通更突出，同比多了491,207。',
        highlight: '瑞欣达达成率最高达到171.4%',
        timestamp: '2026-06-04 08:11'
      },
      {
        id: 2, type: 'text', title: '区域预警提示',
        content: '华北区域连续两个月达成率低于60%，建议关注。当前季度华北达成48.7%，低于全国平均水平。',
        highlight: '华北区域达成率仅48.7%',
        timestamp: '2026-06-03 17:30'
      },
      {
        id: 3, type: 'text', title: '人员生产力洞察',
        content: 'DSM生产力分布呈现集中趋势，40%区间占比78%。头尾差距较大，TOP DSM达成165%，末位仅32%。',
        highlight: 'TOP与末位差距达133个百分点',
        timestamp: '2026-06-03 09:45'
      },
      {
        id: 4, type: 'text', title: '新产品上市追踪',
        content: '瑞欣达作为新上市品种表现优异，首季即超额完成目标。核心医院铺货率达87%，月均增速22%。',
        highlight: '瑞欣达首季超额完成171.4%',
        timestamp: '2026-06-02 14:20'
      },
      {
        id: 5, type: 'text', title: '季度目标风险评估',
        content: '当前季度时间进度71%，但整体达成仅19%。按当前趋势，Q2完成率预计在55%-65%之间，存在较大缺口。',
        highlight: '季度达成缺口预计35%-45%',
        timestamp: '2026-06-01 11:00'
      }
    ],

    // 月度趋势
    monthlyTrend: [
      { month: '202507', target: 580000, sales: 542000, yoy: 8, ach: 93 },
      { month: '202508', target: 595000, sales: 571000, yoy: 10, ach: 96 },
      { month: '202509', target: 610000, sales: 598000, yoy: 5, ach: 98 },
      { month: '202510', target: 620000, sales: 582000, yoy: -3, ach: 94 },
      { month: '202511', target: 635000, sales: 615000, yoy: 7, ach: 97 },
      { month: '202512', target: 650000, sales: 663000, yoy: 12, ach: 102 },
      { month: '202601', target: 660000, sales: 621000, yoy: 6, ach: 94 },
      { month: '202602', target: 670000, sales: 645000, yoy: 9, ach: 96 },
      { month: '202603', target: 680000, sales: 672000, yoy: 11, ach: 99 },
      { month: '202604', target: 690000, sales: 658000, yoy: 4, ach: 95 },
      { month: '202605', target: 695000, sales: 585000, yoy: 12, ach: 84 },
      { month: '202606', target: 700304, sales: 0, yoy: -100, ach: 0 }
    ],

    // 报告模板
    reportTemplates: {
      'RSM G7': ['DC销售趋势及分析', '省内DC下沉市场分析', 'TOP医院分析', '分团队过程管理及分析'],
      'RSM STANDARD': ['销售表现及人员生产力', '分团队销售分析', 'TOP医院分析', '过程管理及分析'],
      'DSM STANDARD': ['DSM-销售表现及人员生产力', 'DSM-分团队销售分析', 'DSM-TOP医院分析']
    },

    // 我的报告
    myReports: [
      { id: 1, name: '全部报告-测试我的', pages: 16, lastEdit: '2026-06-04 11:39:59', items: ['DC销售趋势及分析'] },
      { id: 2, name: '华东区月度总结', pages: 6, lastEdit: '2025-12-29 14:01:44', items: ['DC销售趋势及分析', '省内DC下沉市场分析', 'TOP医院分析'] },
      { id: 3, name: 'Q1季度复盘报告', pages: 12, lastEdit: '2026-04-02 09:15:30', items: ['销售表现及人员生产力', '分团队销售分析', 'TOP医院分析', '过程管理及分析'] },
      { id: 4, name: '瑞欣达上市追踪', pages: 8, lastEdit: '2026-05-15 16:22:10', items: ['DC销售趋势及分析', 'TOP医院分析'] },
      { id: 5, name: '团队绩效分析', pages: 4, lastEdit: '2026-05-28 10:45:00', items: ['销售表现及人员生产力'] }
    ],

    // 通知
    notifications: [
      { id: 1, type: 'system', title: '系统紧急通知', content: '由于近期用户量激增，为保障服务的稳定与流畅，我们需要紧急升级服务器。停机时间：今晚23:59开始，预计时长约4小时。', time: '2026-05-29 03:23:42', from: 'ANGen Pocket 团队' },
      { id: 2, type: 'update', title: '功能更新通知', content: 'Signal智能洞察功能已升级至v2.0，支持多维度交叉分析和趋势预警。', time: '2026-05-25 10:00:00', from: 'ANGen Pocket 团队' },
      { id: 3, type: 'alert', title: '数据更新提醒', content: '2026年5月销售数据已更新完毕，请查看最新报告。', time: '2026-06-02 08:30:00', from: '数据中心' },
      { id: 4, type: 'system', title: '安全提醒', content: '检测到您的账号在新设备上登录，如非本人操作请及时修改密码。', time: '2026-06-01 22:15:00', from: '安全中心' }
    ],

    // 分享动态
    shares: [
      { id: 1, user: '张明辉', avatar: '张', time: '2026-03-14 02:39:01', content: '分医院销售概览 - Amt', chartType: 'table', comments: [{user:'张明辉', text:'数据看起来不错，华东区表现亮眼', time:'2026-03-14 02:39:01'}] },
      { id: 2, user: '李芳', avatar: '李', time: '2026-03-12 15:20:00', content: '益脉通季度增长趋势分析', chartType: 'line', comments: [{user:'王伟', text:'增长很明显', time:'2026-03-12 16:00:00'}] },
      { id: 3, user: '陈敏', avatar: '陈', time: '2026-03-10 09:15:00', content: '华南区TOP10医院贡献分析', chartType: 'bar', comments: [] },
      { id: 4, user: '刘强', avatar: '刘', time: '2026-03-08 11:30:00', content: '团队人均产出月度对比', chartType: 'bar', comments: [{user:'张明辉', text:'建议关注尾部人员', time:'2026-03-08 14:20:00'}] }
    ],

    // 季度排名
    quarterRanking: [
      { rank: 1, name: '苏宇', ach: 0 },
      { rank: 2, name: '吴庆彬', ach: 0 },
      { rank: 3, name: '戴松', ach: 0 }
    ],

    // 数据字典
    dataDictionary: {
      tables: [
        { name: 'fact_sales', desc: '销售事实表', fields: ['sale_id','date','product_id','hospital_id','employee_id','amount','quantity'] },
        { name: 'dim_product', desc: '产品维度表', fields: ['product_id','brand_name','therapeutic_area','launch_date'] },
        { name: 'dim_hospital', desc: '医院维度表', fields: ['hospital_id','name','level','province','city'] },
        { name: 'dim_employee', desc: '人员维度表', fields: ['employee_id','name','role','region','team'] },
        { name: 'target_monthly', desc: '月度目标表', fields: ['target_id','month','product_id','region','target_amount'] }
      ],
      relationships: [
        'fact_sales.product_id → dim_product.product_id',
        'fact_sales.hospital_id → dim_hospital.hospital_id',
        'fact_sales.employee_id → dim_employee.employee_id'
      ]
    },

    // 业务问题
    businessQuestions: [
      '本季度各品牌达成情况如何？增长亮点在哪里？',
      '哪些区域落后于目标？原因可能是什么？',
      '人员生产力分布是否均匀？头部和尾部差距如何？',
      '哪些医院贡献最大？有无新增潜力医院？',
      'TOP品牌的增长是否可持续？风险在哪？'
    ],

    // 区域报告数据
    regionReportData: [
      { region: '广东', sales: 11.40, growth: 1.50, growthRate: 15.2 },
      { region: '川渝', sales: 10.11, growth: 3.02, growthRate: 42.6 },
      { region: '浙江', sales: 9.42, growth: 0.41, growthRate: 4.6 },
      { region: '苏', sales: 9.02, growth: 1.20, growthRate: 15.3 },
      { region: '上海', sales: 8.21, growth: 2.51, growthRate: 44 },
      { region: '北京', sales: 6.35, growth: 0.91, growthRate: 16.7 },
      { region: '山东', sales: 6.09, growth: 1.20, growthRate: 24.6 },
      { region: '陕西', sales: 4.14, growth: 1.26, growthRate: 43.8 }
    ],

    // Agent Pipeline 演示数据
    agentPipeline: {
      questions: [
        {
          id: 1,
          text: '本季度各品牌达成情况如何？增长亮点在哪里？',
          agent1Output: '## 业务知识摘要\n\n### 品牌概览\n- **瑞欣达**：肿瘤领域核心品牌，2026年初新上市，目标快速放量\n- **安络宁**：心血管成熟品牌，稳定增长型\n- **益脉通**：免疫领域主力品牌，体量最大\n- **舒泰康**：皮肤科品种，基数较小\n\n### KPI 定义\n- **达成率(Ach%)**：实际销售额 / 目标销售额 × 100%\n- **同比增长**：(本期销售额 - 去年同期销售额) / 去年同期销售额\n- **增长额**：本期销售额 - 去年同期销售额\n\n### 决策场景\n- 月度经营回顾会：评估各品牌进展\n- 资源配置会议：据达成情况调整投入\n- 季度目标修正：基于趋势预判全年',
          agent2Output: '## 数据知识摘要\n\n### 相关数据表\n- `fact_sales`：销售事实表（date, product_id, hospital_id, amount）\n- `dim_product`：产品维度（product_id, brand_name, therapeutic_area）\n- `target_monthly`：月度目标（month, product_id, region, target_amount）\n\n### 指标计算逻辑\n- 品牌达成率 = SUM(fact_sales.amount) / SUM(target_monthly.target_amount) × 100%\n- 同比增长额 = SUM(本期amount) - SUM(去年同期amount)\n- 按brand_name分组聚合\n\n### 可答性评估\n- ✅ 品牌达成率对比：可回答（数据完整）\n- ✅ 增长亮点识别：可回答（有同期数据）\n- ✅ 排名排序：可回答',
          agent3Output: {
            signal_text: '本季度品牌表现要分开看：瑞欣达达成率最高，达到171.4%；增长端益脉通更突出，同比多了491,207。',
            visualization: {
              type: 'brand_comparison',
              title: '品牌达成率对比',
              chart_type: 'bar',
              metrics: ['achievement_rate', 'sales_amount'],
              dimensions: ['brand'],
              sort: 'desc'
            },
            data_query: "SELECT p.brand_name, SUM(s.amount) as sales, SUM(t.target_amount) as target, ROUND(SUM(s.amount)/SUM(t.target_amount)*100, 1) as ach_rate FROM fact_sales s JOIN dim_product p ON s.product_id = p.product_id JOIN target_monthly t ON t.product_id = p.product_id AND t.month = s.month GROUP BY p.brand_name ORDER BY ach_rate DESC"
          },
          agent4ChartType: 'brandComparison',
          agent4Data: [
            { name: '瑞欣达', sales: 284320, target: 165860, ach: 171.4, color: '#503291' },
            { name: '安络宁', sales: 798150, target: 787750, ach: 101.3, color: '#2DBECD' },
            { name: '益脉通', sales: 1270000, target: 1690000, ach: 75.3, color: '#10B981' },
            { name: '舒泰康', sales: 11470, target: 71240, ach: 16.1, color: '#FFC832' }
          ],
          agent5Result: '审核通过：Signal描述与数据一致，图表类型合理，数据计算正确。'
        },
        {
          id: 2,
          text: '哪些区域销售落后于目标？差距有多大？',
          agent1Output: '## 业务知识摘要\n\n### 区域管理体系\n- 全国分8大区域：华东、华南、华北、华中、西南、西北、东北、华西\n- 每个区域设RSM负责，下辖多个DSM团队\n- 区域目标根据历史基数+增长预期拆解\n\n### KPI 定义\n- **区域达成率**：区域实际销售 / 区域目标 × 100%\n- **目标缺口**：目标金额 - 实际金额\n- **落后区域**：达成率低于全国平均值的区域\n\n### 决策场景\n- 区域排名通报：每周发布\n- 资源倾斜决策：向落后区域增加支持\n- 人员调整：持续落后需分析根因',
          agent2Output: '## 数据知识摘要\n\n### 相关数据表\n- `fact_sales`：按hospital_id可关联到区域\n- `dim_hospital`：包含province, city字段，通过映射得到region\n- `target_monthly`：含region字段，直接关联区域目标\n\n### 指标计算逻辑\n- 区域达成率 = SUM(fact_sales.amount WHERE region=X) / SUM(target_monthly.target_amount WHERE region=X)\n- 缺口 = SUM(target) - SUM(sales)，仅取正值表示落后\n- 排序：按达成率升序，突出落后区域\n\n### 可答性评估\n- ✅ 区域达成率排名：可回答\n- ✅ 缺口计算：可回答\n- ⚠️ 落后原因：需额外分析（过程指标）',
          agent3Output: {
            signal_text: '华西和东北区域落后明显，达成率分别仅为52.3%和58.7%，缺口合计超过180万。建议重点关注这两个区域的资源投入和团队执行情况。',
            visualization: {
              type: 'region_gap',
              title: '区域达成率及目标缺口',
              chart_type: 'bar_negative',
              metrics: ['achievement_rate', 'gap_amount'],
              dimensions: ['region'],
              sort: 'asc'
            },
            data_query: "SELECT h.region, SUM(s.amount) as sales, SUM(t.target_amount) as target, ROUND(SUM(s.amount)/SUM(t.target_amount)*100, 1) as ach_rate, SUM(t.target_amount) - SUM(s.amount) as gap FROM fact_sales s JOIN dim_hospital h ON s.hospital_id = h.hospital_id JOIN target_monthly t ON t.region = h.region GROUP BY h.region ORDER BY ach_rate ASC"
          },
          agent4ChartType: 'regionGap',
          agent4Data: [
            { name: '华西', sales: 523000, target: 1000000, ach: 52.3, gap: 477000, color: '#EF4444' },
            { name: '东北', sales: 587000, target: 1000000, ach: 58.7, gap: 413000, color: '#EF4444' },
            { name: '西北', sales: 672000, target: 1000000, ach: 67.2, gap: 328000, color: '#F59E0B' },
            { name: '华中', sales: 735000, target: 1000000, ach: 73.5, gap: 265000, color: '#F59E0B' },
            { name: '华南', sales: 812000, target: 1000000, ach: 81.2, gap: 188000, color: '#10B981' },
            { name: '华北', sales: 856000, target: 1000000, ach: 85.6, gap: 144000, color: '#10B981' },
            { name: '西南', sales: 891000, target: 1000000, ach: 89.1, gap: 109000, color: '#10B981' },
            { name: '华东', sales: 952000, target: 1000000, ach: 95.2, gap: 48000, color: '#503291' }
          ],
          agent5Result: '审核通过：区域排名准确，缺口计算无误，Signal结论与数据吻合。'
        },
        {
          id: 3,
          text: '人员生产力分布是否均匀？头尾差距如何？',
          agent1Output: '## 业务知识摘要\n\n### 人员管理层级\n- MR（医药代表）：一线执行，直接负责医院拜访和销售\n- DSM（地区经理）：管理5-8名MR，负责地区业绩\n- RSM（大区经理）：管理3-5名DSM，负责区域战略\n\n### KPI 定义\n- **人均产出**：个人销售额 / 月（或季）\n- **达成率分布**：各人达成率的频率分布直方图\n- **头尾差距**：TOP10%人均产出 / BOTTOM10%人均产出\n- **基尼系数**：衡量分布均匀程度\n\n### 决策场景\n- 人才盘点：识别高潜力和需辅导人员\n- 薪酬激励：根据分布设计奖金阶梯\n- 培训规划：针对尾部集中提升',
          agent2Output: '## 数据知识摘要\n\n### 相关数据表\n- `fact_sales`：含employee_id，可按人聚合\n- `dim_employee`：含name, role, region, team\n- `target_monthly`：可按employee或team拆解\n\n### 指标计算逻辑\n- 人均销售额 = SUM(fact_sales.amount) GROUP BY employee_id\n- 达成率 = 人均销售额 / 个人目标\n- 分布直方图：按达成率区间（0-50%, 50-80%, 80-100%, 100-120%, 120%+）统计人数\n- TOP10% vs BOTTOM10%：取两端均值对比\n\n### 可答性评估\n- ✅ 人员分布直方图：可回答\n- ✅ 头尾差距：可回答\n- ✅ 分位数分析：可回答',
          agent3Output: {
            signal_text: '人员产出两极分化明显：TOP10%人均达成156%，贡献了32%的总销售额；BOTTOM10%达成仅35%，人均产出差距达4.5倍。中间60%集中在70%-110%区间，整体呈右偏分布。',
            visualization: {
              type: 'distribution_histogram',
              title: '人员达成率分布',
              chart_type: 'histogram',
              metrics: ['headcount'],
              dimensions: ['ach_range'],
              annotations: ['top10_avg', 'bottom10_avg']
            },
            data_query: "SELECT CASE WHEN ach_rate < 50 THEN '0-50%' WHEN ach_rate < 80 THEN '50-80%' WHEN ach_rate < 100 THEN '80-100%' WHEN ach_rate < 120 THEN '100-120%' ELSE '120%+' END as ach_range, COUNT(*) as headcount FROM (SELECT e.employee_id, ROUND(SUM(s.amount)/SUM(t.target)*100,1) as ach_rate FROM fact_sales s JOIN dim_employee e ON s.employee_id = e.employee_id JOIN target_monthly t ON t.employee_id = e.employee_id GROUP BY e.employee_id) sub GROUP BY ach_range"
          },
          agent4ChartType: 'distribution',
          agent4Data: [
            { range: '0-50%', count: 5, color: '#EF4444' },
            { range: '50-80%', count: 12, color: '#F59E0B' },
            { range: '80-100%', count: 18, color: '#2DBECD' },
            { range: '100-120%', count: 10, color: '#503291' },
            { range: '120%+', count: 5, color: '#10B981' }
          ],
          agent5Result: '审核通过：分布统计正确，头尾差距计算合理，Signal洞察准确反映数据特征。'
        }
      ]
    }
  };
})();
