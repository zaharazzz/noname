(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  var el = document.getElementById('chart-difficulty');
  if (!el || typeof echarts === 'undefined') return;

  var chart = echarts.init(el, null, { renderer: 'svg' });

  var tiers = ['普通', '精英', '高手', '宗师', '绝顶', '修罗'];
  var series = [
    { name: '敌人攻击', data: [0, 30, 40, 60, 70, 80], color: accent },
    { name: '敌人防御 / 气血', data: [0, 35, 50, 70, 90, 110], color: accent2 },
    { name: '武道对手攻击', data: [0, 15, 25, 35, 40, 50], color: accent + '99' },
    { name: '武道对手防御 / 气血', data: [0, 25, 35, 50, 65, 80], color: accent2 + '99' }
  ];

  chart.setOption({
    animation: false,
    color: series.map(function (s) { return s.color; }),
    tooltip: {
      trigger: 'axis',
      appendToBody: true,
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink, fontSize: 12 },
      axisPointer: { type: 'shadow' },
      valueFormatter: function (v) { return v + '%'; }
    },
    legend: {
      top: 0,
      left: 0,
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { color: muted, fontSize: 11 }
    },
    grid: { left: 42, right: 18, top: 52, bottom: 32 },
    xAxis: {
      type: 'category',
      data: tiers,
      axisLine: { lineStyle: { color: rule } },
      axisTick: { show: false },
      axisLabel: { color: ink, fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      name: '相对普通档增幅',
      nameTextStyle: { color: muted, fontSize: 10 },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } },
      axisLabel: { color: muted, fontSize: 10, formatter: '{value}%' }
    },
    series: series.map(function (s) {
      return {
        name: s.name,
        type: 'bar',
        data: s.data,
        barMaxWidth: 18,
        itemStyle: { color: s.color, borderRadius: [2, 2, 0, 0] },
        label: {
          show: true,
          position: 'top',
          color: muted,
          fontSize: 9,
          formatter: function (p) { return p.value === 0 ? '' : p.value + '%'; }
        }
      };
    })
  });

  window.addEventListener('resize', function () { chart.resize(); });
})();
