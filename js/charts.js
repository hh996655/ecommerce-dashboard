let chartInstances = {
    mapChart: null,
    channelChart: null,
    trendChart: null,
    metricsChart: null,
    top10Chart: null,
    userProfileChart: null
};

function initCharts() {
    try {
        // 检查DOM元素是否存在后再初始化
        if (document.getElementById('mapChart')) initMapChart();
        if (document.getElementById('channelChart')) initChannelChart();
        if (document.getElementById('trendChart')) initTrendChart();
        if (document.getElementById('metricsChart')) initMetricsChart();
        if (document.getElementById('top10Chart')) initTop10Chart();
        if (document.getElementById('userProfileChart')) initUserProfileChart();

        window.addEventListener('resize', function() {
            // 延迟调整图表大小，避免频繁触发
            clearTimeout(window.chartResizeTimer);
            window.chartResizeTimer = setTimeout(() => {
                Object.values(chartInstances).forEach(chart => {
                    if (chart && typeof chart.resize === 'function') {
                        try {
                            chart.resize();
                        } catch (error) {
                            console.error('图表调整大小失败:', error);
                        }
                    }
                });
            }, 150);
        });

        console.log('所有图表已成功初始化！');
    } catch (error) {
        console.error('图表初始化失败:', error);
    }
}

function initMapChart() {
    try {
        const chartDom = document.getElementById('mapChart');
        if (!chartDom) throw new Error('mapChart DOM元素不存在');

        chartInstances.mapChart = echarts.init(chartDom);

        const option = {
            title: {
                text: '中国地域销售分布',
                left: 'center',
                textStyle: { color: '#00ffff', fontSize: 14 }
            },
            tooltip: {
                trigger: 'item',
                formatter: '{b}: {c} 元'
            },
            visualMap: {
                min: 0,
                max: 100000,
                left: 'left',
                top: 'bottom',
                text: ['高', '低'],
                calculable: true,
                inRange: { color: ['#00ffff', '#0066ff', '#0000ff'] }
            },
            geo: {
                map: 'china',
                roam: true,
                scaleLimit: { min: 1, max: 3 },
                label: { show: true, color: '#00ffff' },
                itemStyle: {
                    areaColor: 'rgba(0, 102, 255, 0.1)',
                    borderColor: 'rgba(0, 255, 255, 0.5)',
                    borderWidth: 1
                }
            },
            series: [{
                name: '销售额',
                type: 'map',
                geoIndex: 0,
                data: dataStore.mapData
            }]
        };

        chartInstances.mapChart.setOption(option);
        console.log('mapChart 已初始化');
    } catch (error) {
        console.error('mapChart 初始化失败:', error);
        chartInstances.mapChart = null;
    }
}

function initChannelChart() {
    try {
        const chartDom = document.getElementById('channelChart');
        if (!chartDom) throw new Error('channelChart DOM元素不存在');

        chartInstances.channelChart = echarts.init(chartDom);

        const option = {
            title: {
                text: '销售渠道分布',
                left: 'center',
                textStyle: { color: '#00ffff', fontSize: 14 }
            },
            tooltip: {
                trigger: 'item',
                formatter: '{b}: {c} 元'
            },
            legend: {
                bottom: '10%',
                left: 'center',
                textStyle: { color: '#00ffff' }
            },
            series: [{
                name: '销售额',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#0a0e27',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    color: '#00ffff',
                    formatter: '{b}: {d}%'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 16,
                        fontWeight: 'bold'
                    }
                },
                data: dataStore.channelData
            }]
        };

        chartInstances.channelChart.setOption(option);
        console.log('channelChart 已初始化');
    } catch (error) {
        console.error('channelChart 初始化失败:', error);
        chartInstances.channelChart = null;
    }
}

function initTrendChart() {
    const chartDom = document.getElementById('trendChart');
    chartInstances.trendChart = echarts.init(chartDom);

    const option = {
        title: {
            text: '销售趋势（24小时）',
            left: 'center',
            textStyle: { color: '#00ffff', fontSize: 14 }
        },
        tooltip: {
            trigger: 'axis',
            formatter: function(params) {
                let result = params[0].axisValue + '<br/>';
                params.forEach(item => {
                    result += item.marker + item.seriesName + ': ';
                    if (item.seriesName === '销售额') {
                        result += item.data.toLocaleString() + ' 元<br/>';
                    } else {
                        result += item.data + ' 单<br/>';
                    }
                });
                return result;
            }
        },
        legend: {
            data: ['销售额', '订单数'],
            right: '10%',
            textStyle: { color: '#00ffff' }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: dataStore.trendData.map(item => item.time),
            axisLine: { lineStyle: { color: '#00ffff' } },
            axisLabel: { color: '#00ffff' }
        },
        yAxis: [{
            type: 'value',
            name: '销售额 (元)',
            axisLine: { lineStyle: { color: '#00ff88' } },
            axisLabel: { color: '#00ff88' },
            splitLine: { lineStyle: { color: 'rgba(0, 255, 255, 0.1)' } }
        }, {
            type: 'value',
            name: '订单数 (单)',
            axisLine: { lineStyle: { color: '#ff6b6b' } },
            axisLabel: { color: '#ff6b6b' },
            splitLine: { show: false }
        }],
        series: [{
            name: '销售额',
            type: 'line',
            smooth: true,
            data: dataStore.trendData.map(item => item.sales),
            itemStyle: { color: '#00ff88' },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(0, 255, 136, 0.3)' },
                    { offset: 1, color: 'rgba(0, 255, 136, 0.05)' }
                ])
            }
        }, {
            name: '订单数',
            type: 'line',
            smooth: true,
            yAxisIndex: 1,
            data: dataStore.trendData.map(item => item.orders),
            itemStyle: { color: '#ff6b6b' },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(255, 107, 107, 0.3)' },
                    { offset: 1, color: 'rgba(255, 107, 107, 0.05)' }
                ])
            }
        }]
    };

    chartInstances.trendChart.setOption(option);
}

function initMetricsChart() {
    const chartDom = document.getElementById('metricsChart');
    chartInstances.metricsChart = echarts.init(chartDom);

    const option = {
        tooltip: { trigger: 'item' },
        legend: { top: 'bottom', textStyle: { color: '#00ffff' } },
        series: [{
            name: '关键指标',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#0a0e27',
                borderWidth: 2
            },
            label: {
                show: true,
                color: '#00ffff',
                formatter: '{b}: {c}%'
            },
            data: [
                { value: dataStore.conversion, name: '支付转化率', itemStyle: { color: '#00ff88' } },
                { value: dataStore.cartRate, name: '加购率', itemStyle: { color: '#00ffff' } },
                { value: dataStore.returnRate, name: '退货率', itemStyle: { color: '#ff6b6b' } },
                { value: 65, name: '浏览-加购转化率', itemStyle: { color: '#88ccff' } }
            ]
        }]
    };

    chartInstances.metricsChart.setOption(option);
}

function initTop10Chart() {
    const chartDom = document.getElementById('top10Chart');
    chartInstances.top10Chart = echarts.init(chartDom);

    const option = {
        title: {
            text: '商品销量 Top 10',
            left: 'center',
            textStyle: { color: '#00ffff', fontSize: 14 }
        },
        tooltip: {
            trigger: 'axis',
            formatter: '{b}: {c} 件'
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: dataStore.top10Data.map(item => item.name),
            axisLine: { lineStyle: { color: '#00ffff' } },
            axisLabel: { color: '#00ffff', rotate: 30 }
        },
        yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#00ffff' } },
            axisLabel: { color: '#00ffff', formatter: '{value} 件' },
            splitLine: { lineStyle: { color: 'rgba(0, 255, 255, 0.1)' } }
        },
        series: [{
            name: '销量',
            type: 'bar',
            data: dataStore.top10Data.map(item => item.sales),
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#00ffff' },
                    { offset: 1, color: '#0066ff' }
                ]),
                borderRadius: [4, 4, 0, 0]
            }
        }]
    };

    chartInstances.top10Chart.setOption(option);
}

function initUserProfileChart() {
    const chartDom = document.getElementById('userProfileChart');
    chartInstances.userProfileChart = echarts.init(chartDom);

    const option = {
        title: {
            text: '用户年龄段分布',
            left: 'center',
            textStyle: { color: '#00ffff', fontSize: 14 }
        },
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c}% ({d}%)'
        },
        legend: { top: 'bottom', textStyle: { color: '#00ffff' } },
        series: [{
            name: '用户分布',
            type: 'pie',
            radius: ['40%', '70%'],
            roseType: 'radius',
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#0a0e27',
                borderWidth: 2
            },
            label: {
                show: true,
                color: '#00ffff',
                formatter: '{b}: {c}%'
            },
            data: dataStore.userProfileData.map(item => ({
                value: item.value,
                name: item.name,
                itemStyle: {
                    color: ['#00ffff', '#00ff88', '#ff6b6b', '#88ccff', '#ffcc88'][dataStore.userProfileData.indexOf(item)]
                }
            }))
        }]
    };

    chartInstances.userProfileChart.setOption(option);
}

function updateCharts() {
    if (chartInstances.mapChart) {
        chartInstances.mapChart.setOption({
            series: [{
                data: dataStore.mapData
            }]
        });
    }

    if (chartInstances.channelChart) {
        chartInstances.channelChart.setOption({
            series: [{
                data: dataStore.channelData
            }]
        });
    }

    if (chartInstances.trendChart) {
        chartInstances.trendChart.setOption({
            xAxis: { data: dataStore.trendData.map(item => item.time) },
            series: [
                { data: dataStore.trendData.map(item => item.sales) },
                { data: dataStore.trendData.map(item => item.orders) }
            ]
        });
    }

    if (chartInstances.metricsChart) {
        chartInstances.metricsChart.setOption({
            series: [{
                data: [
                    { value: dataStore.conversion, name: '支付转化率', itemStyle: { color: '#00ff88' } },
                    { value: dataStore.cartRate, name: '加购率', itemStyle: { color: '#00ffff' } },
                    { value: dataStore.returnRate, name: '退货率', itemStyle: { color: '#ff6b6b' } },
                    { value: 65, name: '浏览-加购转化率', itemStyle: { color: '#88ccff' } }
                ]
            }]
        });
    }

    if (chartInstances.top10Chart) {
        chartInstances.top10Chart.setOption({
            xAxis: { data: dataStore.top10Data.map(item => item.name) },
            series: [{ data: dataStore.top10Data.map(item => item.sales) }]
        });
    }

    if (chartInstances.userProfileChart) {
        chartInstances.userProfileChart.setOption({
            series: [{
                data: dataStore.userProfileData.map(item => ({
                    value: item.value,
                    name: item.name,
                    itemStyle: {
                        color: ['#00ffff', '#00ff88', '#ff6b6b', '#88ccff', '#ffcc88'][dataStore.userProfileData.indexOf(item)]
                    }
                }))
            }]
        });
    }
}