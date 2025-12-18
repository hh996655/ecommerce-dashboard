let dataStore = {
    sales: 0,
    orders: 0,
    users: 0,
    conversion: 0,
    returnRate: 0,
    cartRate: 0,
    stockAlert: 0,
    totalStock: 0,
    stockTurnover: 0,
    trendData: [],
    mapData: [],
    top10Data: [],
    userProfileData: [],
    channelData: [],
    alerts: []
};

function initData() {
    dataStore.sales = Math.floor(Math.random() * 1000000) + 500000;
    dataStore.orders = Math.floor(Math.random() * 5000) + 2000;
    dataStore.users = Math.floor(Math.random() * 10000) + 5000;
    dataStore.conversion = (Math.random() * 5 + 1).toFixed(2);
    dataStore.returnRate = (Math.random() * 3 + 0.5).toFixed(2);
    dataStore.cartRate = (Math.random() * 15 + 5).toFixed(2);
    dataStore.stockAlert = Math.floor(Math.random() * 20) + 5;
    dataStore.totalStock = Math.floor(Math.random() * 50000) + 10000;
    dataStore.stockTurnover = (Math.random() * 10 + 2).toFixed(2);

    initTrendData();
    initMapData();
    initTop10Data();
    initUserProfileData();
    initChannelData();
    initAlerts();
}

function initTrendData() {
    const now = new Date();
    dataStore.trendData = [];

    for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        dataStore.trendData.push({
            time: `${time.getHours().toString().padStart(2, '0')}:00`,
            sales: Math.floor(Math.random() * 50000) + 20000,
            orders: Math.floor(Math.random() * 300) + 100
        });
    }
}

function initMapData() {
    const provinces = [
        '北京', '天津', '上海', '重庆',
        '河北', '山西', '辽宁', '吉林', '黑龙江',
        '江苏', '浙江', '安徽', '福建', '江西', '山东',
        '河南', '湖北', '湖南', '广东', '广西', '海南',
        '四川', '贵州', '云南', '陕西', '甘肃', '青海',
        '内蒙古', '新疆', '西藏', '宁夏', '台湾', '香港', '澳门'
    ];

    dataStore.mapData = provinces.map(province => ({
        name: province,
        value: Math.floor(Math.random() * 100000) + 10000
    }));
}

function initTop10Data() {
    const products = [
        '手机', '电脑', '平板', '耳机', '音箱',
        '键盘', '鼠标', '显示器', '打印机', '路由器',
        '摄像头', '移动硬盘', 'U盘', '内存卡', '电池',
        '充电器', '数据线', '保护膜', '手机壳'
    ];

    const topProducts = products.sort(() => 0.5 - Math.random()).slice(0, 10);
    dataStore.top10Data = topProducts.map((product, index) => ({
        name: product,
        sales: Math.floor(Math.random() * 5000) + 1000,
        rank: index + 1
    })).sort((a, b) => b.sales - a.sales);
}

function initUserProfileData() {
    dataStore.userProfileData = [
        { name: '18-24岁', value: Math.floor(Math.random() * 30) + 10 },
        { name: '25-34岁', value: Math.floor(Math.random() * 40) + 20 },
        { name: '35-44岁', value: Math.floor(Math.random() * 25) + 15 },
        { name: '45-54岁', value: Math.floor(Math.random() * 20) + 10 },
        { name: '55岁以上', value: Math.floor(Math.random() * 15) + 5 }
    ];
}

function initChannelData() {
    dataStore.channelData = [
        { name: '线上商城', value: Math.floor(Math.random() * 400000) + 200000 },
        { name: '线下门店', value: Math.floor(Math.random() * 200000) + 100000 },
        { name: '第三方平台', value: Math.floor(Math.random() * 300000) + 150000 },
        { name: '移动端APP', value: Math.floor(Math.random() * 350000) + 180000 }
    ];
}

function initAlerts() {
    const alertMessages = [
        '库存预警：iPhone 15 Pro 库存不足 50 台',
        '销量异常：华为 Mate 60 今日销量增长 200%',
        '退货预警：小米 14 退货率超过 5%',
        '库存预警：OPPO Find X7 库存不足 30 台',
        '销量异常：vivo X100 今日销量增长 150%'
    ];

    dataStore.alerts = alertMessages.sort(() => 0.5 - Math.random()).slice(0, 3);
}

function updateData() {
    dataStore.sales += Math.floor(Math.random() * 10000) + 5000;
    dataStore.orders += Math.floor(Math.random() * 50) + 20;
    dataStore.users += Math.floor(Math.random() * 100) + 50;
    dataStore.conversion = (Math.random() * 5 + 1).toFixed(2);
    dataStore.returnRate = (Math.random() * 3 + 0.5).toFixed(2);
    dataStore.cartRate = (Math.random() * 15 + 5).toFixed(2);
    dataStore.stockAlert = Math.floor(Math.random() * 20) + 5;
    dataStore.totalStock += Math.floor(Math.random() * 1000) - 500;
    if (dataStore.totalStock < 5000) dataStore.totalStock = 5000;
    dataStore.stockTurnover = (Math.random() * 10 + 2).toFixed(2);

    updateTrendData();
    updateTop10Data();
    updateChannelData();
    updateAlerts();
}

function updateChannelData() {
    dataStore.channelData.forEach(item => {
        item.value += Math.floor(Math.random() * 10000) - 2000;
        if (item.value < 50000) item.value = 50000;
    });
}

function updateTrendData() {
    const now = new Date();
    const lastHour = `${now.getHours().toString().padStart(2, '0')}:00`;

    if (dataStore.trendData.length > 0 && dataStore.trendData[dataStore.trendData.length - 1].time === lastHour) {
        dataStore.trendData[dataStore.trendData.length - 1] = {
            time: lastHour,
            sales: Math.floor(Math.random() * 50000) + 20000,
            orders: Math.floor(Math.random() * 300) + 100
        };
    } else {
        dataStore.trendData.shift();
        dataStore.trendData.push({
            time: lastHour,
            sales: Math.floor(Math.random() * 50000) + 20000,
            orders: Math.floor(Math.random() * 300) + 100
        });
    }
}

function updateTop10Data() {
    dataStore.top10Data.forEach(item => {
        item.sales += Math.floor(Math.random() * 200) - 50;
        if (item.sales < 100) item.sales = 100;
    });

    dataStore.top10Data.sort((a, b) => b.sales - a.sales);
    dataStore.top10Data.forEach((item, index) => {
        item.rank = index + 1;
    });
}

function updateAlerts() {
    if (Math.random() > 0.7) {
        const alertMessages = [
            '库存预警：iPhone 15 Pro 库存不足 50 台',
            '销量异常：华为 Mate 60 今日销量增长 200%',
            '退货预警：小米 14 退货率超过 5%',
            '库存预警：OPPO Find X7 库存不足 30 台',
            '销量异常：vivo X100 今日销量增长 150%'
        ];
        const newAlert = alertMessages[Math.floor(Math.random() * alertMessages.length)];
        if (!dataStore.alerts.includes(newAlert)) {
            dataStore.alerts.shift();
            dataStore.alerts.push(newAlert);
        }
    }
}

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function animateValue(id, start, end, duration) {
    const element = document.getElementById(id);
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeProgress);

        if (id === 'conversion' || id === 'returnRate' || id === 'cartRate') {
            element.textContent = current.toFixed(2) + '%';
        } else {
            element.textContent = formatNumber(current);
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

function updateDisplay() {
    animateValue('sales', parseInt(document.getElementById('sales').textContent.replace(/,/g, '')) || 0, dataStore.sales, 1000);
    animateValue('orders', parseInt(document.getElementById('orders').textContent.replace(/,/g, '')) || 0, dataStore.orders, 1000);
    animateValue('users', parseInt(document.getElementById('users').textContent.replace(/,/g, '')) || 0, dataStore.users, 1000);
    animateValue('conversion', parseFloat(document.getElementById('conversion').textContent) || 0, parseFloat(dataStore.conversion), 1000);
    animateValue('returnRate', parseFloat(document.getElementById('returnRate').textContent) || 0, parseFloat(dataStore.returnRate), 1000);
    animateValue('cartRate', parseFloat(document.getElementById('cartRate').textContent) || 0, parseFloat(dataStore.cartRate), 1000);
    animateValue('stockAlert', parseInt(document.getElementById('stockAlert').textContent) || 0, dataStore.stockAlert, 1000);
    animateValue('totalStock', parseInt(document.getElementById('totalStock').textContent.replace(/,/g, '')) || 0, dataStore.totalStock, 1000);
    animateValue('stockTurnover', parseFloat(document.getElementById('stockTurnover').textContent) || 0, parseFloat(dataStore.stockTurnover), 1000);

    const alertList = document.getElementById('alertList');
    alertList.innerHTML = '';
    dataStore.alerts.forEach(alert => {
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item';
        alertItem.textContent = alert;
        alertList.appendChild(alertItem);
    });

    updateCharts();
}

function updateDateTime() {
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    document.getElementById('datetime').textContent = now.toLocaleString('zh-CN', options);
}

function initParticles() {
    particlesJS('particles-js', {
        particles: {
            number: { value: 150, density: { enable: true, value_area: 800 } },
            color: { value: '#00ffff' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1 } },
            size: { value: 3, random: true, anim: { enable: true, speed: 2 } },
            line_linked: { enable: true, distance: 150, color: '#00ffff', opacity: 0.4, width: 1 },
            move: { enable: true, speed: 2, direction: 'none', random: true }
        },
        interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
            modes: { grab: { distance: 140, line_linked: { opacity: 0.5 } }, push: { particles_nb: 4 } }
        },
        retina_detect: true
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // 确保DOM完全加载后初始化
    setTimeout(() => {
        initData();
        initParticles();
        initCharts();
        updateDisplay();

        // 更新日期时间
        setInterval(updateDateTime, 1000);
        updateDateTime();

        // 每3秒更新数据
        setInterval(() => {
            try {
                updateData();
                updateDisplay();
            } catch (error) {
                console.error('数据更新失败:', error);
            }
        }, 3000);

        // 窗口大小变化时重新调整图表
        window.addEventListener('resize', function() {
            setTimeout(() => {
                if (typeof updateCharts === 'function') {
                    updateCharts();
                }
            }, 100);
        });

        console.log('电商运营数据中心已成功加载！');
    }, 100);
});

// 浏览器兼容性处理
if (!window.requestAnimationFrame) {
    window.requestAnimationFrame = (function() {
        return window.webkitRequestAnimationFrame ||
               window.mozRequestAnimationFrame ||
               window.oRequestAnimationFrame ||
               window.msRequestAnimationFrame ||
               function(callback) {
                   window.setTimeout(callback, 1000 / 60);
               };
    })();
}