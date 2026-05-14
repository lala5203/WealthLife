class WealthLifeGame {
    constructor() {
        this.player = {
            name: '张小明',
            age: 18,
            money: 10000,
            health: 100,
            happiness: 80,
            fame: 20,
            moral: 70,
            intelligence: 60,
            social: 30,
            education: 'high_school',
            job: null,
            skills: { programming: 0, finance: 0, management: 0 },
            certificates: [],
            properties: [],
            businesses: [],
            investments: { stocks: [], funds: [], crypto: [] },
            family: { spouse: null, children: [] }
        };
        
        this.gameDate = { year: 1990, month: 1, day: 1 };
        this.timeSpeed = 10;
        this.isPaused = false;
        this.gameInterval = null;
        this.currentView = 'worldmap';
        
        this.cities = {
            newyork: { name: '纽约', type: 'financial', stage: 'boom', gdp: 1.2, inflation: 2.1 },
            shanghai: { name: '上海', type: 'financial', stage: 'rising', gdp: 2.8, inflation: 1.8 },
            tokyo: { name: '东京', type: 'tech', stage: 'boom', gdp: 1.5, inflation: 0.5 },
            london: { name: '伦敦', type: 'financial', stage: 'stable', gdp: 1.1, inflation: 2.2 },
            berlin: { name: '柏林', type: 'industrial', stage: 'recession', gdp: -0.5, inflation: 1.2 },
            mumbai: { name: '孟买', type: 'agricultural', stage: 'rising', gdp: 3.2, inflation: 4.5 },
            singapore: { name: 'offshore', type: 'offshore', stage: 'boom', gdp: 2.5, inflation: 1.0 },
            sydney: { name: '悉尼', type: 'tourism', stage: 'stable', gdp: 1.8, inflation: 1.9 },
            saopaulo: { name: '圣保罗', type: 'agricultural', stage: 'rising', gdp: 2.1, inflation: 3.8 },
            dubai: { name: '迪拜', type: 'tourism', stage: 'boom', gdp: 3.5, inflation: 2.5 }
        };
        
        this.stocks = {
            AAPL: { name: '苹果公司', price: 178.50, change: 2.35, market: '美股' },
            GOOGL: { name: '谷歌', price: 141.20, change: -1.20, market: '美股' },
            '000001': { name: '平安银行', price: 12.35, change: 0.85, market: 'A股' },
            MSFT: { name: '微软', price: 378.90, change: 1.50, market: '美股' },
            BABA: { name: '阿里巴巴', price: 85.60, change: -0.80, market: '美股' }
        };
        
        this.funds = {
            hs300: { name: '沪深300指数基金', value: 1.2345, change: 5.2, risk: '中' },
            money: { name: '货币基金', value: 1.0023, change: 0.3, risk: '低' },
            tech: { name: '科技成长基金', value: 1.5678, change: 8.5, risk: '高' }
        };
        
        this.crypto = {
            BTC: { name: '比特币', price: 42500, change: 8.5 },
            ETH: { name: '以太坊', price: 2350, change: -2.1 },
            SOL: { name: 'Solana', price: 178, change: 12.3 }
        };
        
        this.jobs = {
            delivery: { name: '外卖骑手', salary: { min: 3000, max: 5000 }, requirements: [], type: 'basic' },
            driver: { name: '网约车司机', salary: { min: 4000, max: 8000 }, requirements: ['驾照'], type: 'basic' },
            programmer: { name: '初级程序员', salary: { min: 8000, max: 15000 }, requirements: ['本科', '编程'], type: 'white_collar' },
            sales: { name: '销售代表', salary: { min: 5000, max: 12000 }, requirements: [], type: 'white_collar' },
            accountant: { name: '会计', salary: { min: 6000, max: 15000 }, requirements: ['本科'], type: 'white_collar' },
            manager: { name: '部门经理', salary: { min: 20000, max: 50000 }, requirements: ['本科', '管理'], type: 'manager' },
            ceo: { name: 'CEO', salary: { min: 300000, max: 1000000 }, requirements: ['硕士', '管理', '经验'], type: 'executive' }
        };
        
        this.events = [
            { id: 'lottery', icon: '🎉', title: '中彩票了！', description: '你买的彩票中奖了！获得¥100,000奖金！', choices: [{ text: '收下奖金', effect: { money: 100000 } }] },
            { id: 'sickness', icon: '😷', title: '生病住院', description: '你生病了，需要支付医疗费用¥5,000', choices: [{ text: '支付医疗费', effect: { money: -5000, health: -10 } }, { text: '硬扛过去', effect: { health: -30 } }] },
            { id: 'investment_good', icon: '📈', title: '投资大涨', description: '你持有的某只股票大涨！获得¥20,000收益', choices: [{ text: '开心收下', effect: { money: 20000 } }] },
            { id: 'job_offer', icon: '💼', title: '猎头联系', description: '一家知名企业向你发出了工作邀请，薪资翻倍！', choices: [{ text: '接受offer', effect: { job: 'manager' } }, { text: '继续观望', effect: {} }] },
            { id: 'accident', icon: '🚗', title: '意外事故', description: '你发生了一起小车祸，需要修车费用¥8,000', choices: [{ text: '自费修理', effect: { money: -8000 } }, { text: '走保险', effect: { money: -2000 } }] }
        ];
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.startGameLoop();
        this.initCharts();
    }
    
    setupEventListeners() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const view = e.currentTarget.getAttribute('onclick').match(/'(\w+)'/)[1];
                this.switchView(view);
            });
        });
        
        document.querySelectorAll('.city-node').forEach(city => {
            city.addEventListener('click', (e) => {
                const cityId = e.currentTarget.getAttribute('data-city');
                this.openCityDetail(cityId);
            });
        });
    }
    
    switchView(viewName) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        
        document.getElementById(`${viewName}-view`).classList.add('active');
        document.querySelector(`.nav-item[onclick*="${viewName}"]`).classList.add('active');
        
        this.currentView = viewName;
    }
    
    setSpeed(speed) {
        this.timeSpeed = speed;
        document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`.time-btn[onclick*="${speed}"]`).classList.add('active');
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        const icon = document.getElementById('pause-icon');
        icon.textContent = this.isPaused ? '▶️' : '⏸️';
    }
    
    startGameLoop() {
        this.gameInterval = setInterval(() => {
            if (!this.isPaused) {
                this.updateGame();
            }
        }, 1000 / this.timeSpeed);
    }
    
    updateGame() {
        this.advanceDay();
        this.updatePlayerStats();
        this.updateInvestments();
        this.checkRandomEvents();
        this.updateUI();
    }
    
    advanceDay() {
        this.gameDate.day++;
        if (this.gameDate.day > 30) {
            this.gameDate.day = 1;
            this.gameDate.month++;
            if (this.gameDate.month > 12) {
                this.gameDate.month = 1;
                this.gameDate.year++;
                this.player.age++;
            }
        }
        
        if (this.player.job) {
            this.receiveSalary();
        }
    }
    
    receiveSalary() {
        const job = this.jobs[this.player.job.id];
        if (job) {
            const salary = Math.floor((job.salary.min + job.salary.max) / 2 / 30);
            this.player.money += salary;
            this.showNotification(`💵 收到今日工资: ¥${salary}`);
        }
    }
    
    updatePlayerStats() {
        if (this.player.job) {
            this.player.happiness = Math.max(0, this.player.happiness - 0.5);
        }
        this.player.health = Math.min(100, this.player.health + 0.1);
    }
    
    updateInvestments() {
        Object.keys(this.stocks).forEach(code => {
            const change = (Math.random() - 0.48) * 5;
            this.stocks[code].price = Math.max(0.01, this.stocks[code].price * (1 + change / 100));
            this.stocks[code].change = change;
        });
        
        Object.keys(this.crypto).forEach(code => {
            const change = (Math.random() - 0.45) * 15;
            this.crypto[code].price = Math.max(0.01, this.crypto[code].price * (1 + change / 100));
            this.crypto[code].change = change;
        });
    }
    
    checkRandomEvents() {
        if (Math.random() < 0.02) {
            const event = this.events[Math.floor(Math.random() * this.events.length)];
            this.showEvent(event);
        }
    }
    
    showEvent(event) {
        document.getElementById('event-icon').textContent = event.icon;
        document.getElementById('event-title').textContent = event.title;
        document.getElementById('event-description').textContent = event.description;
        
        const choicesContainer = document.getElementById('event-choices');
        choicesContainer.innerHTML = '';
        
        event.choices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-primary';
            btn.textContent = choice.text;
            btn.onclick = () => this.handleEventChoice(event, choice);
            choicesContainer.appendChild(btn);
        });
        
        document.getElementById('event-modal').classList.add('active');
    }
    
    handleEventChoice(event, choice) {
        Object.keys(choice.effect).forEach(key => {
            if (key === 'money') {
                this.player.money += choice.effect[key];
            } else if (key === 'health') {
                this.player.health = Math.max(0, Math.min(100, this.player.health + choice.effect[key]));
            } else if (key === 'job') {
                this.player.job = { id: choice.effect[key] };
            }
        });
        
        this.showNotification(`事件处理完成！${choice.text}`);
        this.closeEvent();
    }
    
    closeEvent() {
        document.getElementById('event-modal').classList.remove('active');
    }
    
    showNotification(message) {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.classList.add('show');
        setTimeout(() => notification.classList.remove('show'), 3000);
    }
    
    updateUI() {
        document.getElementById('game-date').textContent = 
            `${this.gameDate.year}年${this.gameDate.month}月${this.gameDate.day}日`;
        document.getElementById('player-age').textContent = `${this.player.age}岁`;
        document.getElementById('total-wealth').textContent = `¥${this.formatMoney(this.player.money)}`;
        document.getElementById('daily-income').textContent = 
            this.player.job ? `+¥${Math.floor((this.jobs[this.player.job.id].salary.min + this.jobs[this.player.job.id].salary.max) / 2 / 30)}/天` : '¥0';
        
        if (this.currentView === 'investment') {
            this.updateStockPrices();
        }
    }
    
    formatMoney(amount) {
        if (amount >= 100000000) {
            return (amount / 100000000).toFixed(2) + '亿';
        } else if (amount >= 10000) {
            return (amount / 10000).toFixed(2) + '万';
        }
        return amount.toLocaleString();
    }
    
    updateStockPrices() {
        document.querySelectorAll('.stock-item').forEach(item => {
            const code = item.querySelector('.stock-code').textContent;
            if (this.stocks[code]) {
                item.querySelector('.stock-price').textContent = 
                    (code === '000001' ? '¥' : '$') + this.stocks[code].price.toFixed(2);
                const changeEl = item.querySelector('.stock-change');
                changeEl.textContent = (this.stocks[code].change >= 0 ? '+' : '') + this.stocks[code].change.toFixed(2) + '%';
                changeEl.className = `stock-change ${this.stocks[code].change >= 0 ? 'positive' : 'negative'}`;
            }
        });
    }
    
    applyForJob(jobId) {
        const job = this.jobs[jobId];
        if (!job) return;
        
        let canApply = true;
        const missingRequirements = [];
        
        job.requirements.forEach(req => {
            if (req === '本科' && this.player.education !== 'bachelor' && this.player.education !== 'master') {
                missingRequirements.push('本科学历');
                canApply = false;
            } else if (req === '硕士' && this.player.education !== 'master') {
                missingRequirements.push('硕士学历');
                canApply = false;
            } else if (req === '编程' && this.player.skills.programming < 50) {
                missingRequirements.push('编程技能');
                canApply = false;
            } else if (req === '管理' && this.player.skills.management < 50) {
                missingRequirements.push('管理技能');
                canApply = false;
            } else if (req === '驾照' && !this.player.certificates.includes('driver')) {
                missingRequirements.push('驾照');
                canApply = false;
            }
        });
        
        if (canApply) {
            this.player.job = { id: jobId };
            this.showNotification(`🎉 成功入职: ${job.name}`);
            this.updateJobCard();
        } else {
            this.showNotification(`❌ 不符合要求，缺少: ${missingRequirements.join(', ')}`);
        }
    }
    
    updateJobCard() {
        const card = document.getElementById('current-job-card');
        if (this.player.job) {
            const job = this.jobs[this.player.job.id];
            card.innerHTML = `
                <div class="job-icon">💼</div>
                <div class="job-info">
                    <span class="job-title">${job.name}</span>
                    <span class="job-salary">¥${job.salary.min}-${job.salary.max}/月</span>
                </div>
            `;
        }
    }
    
    study(type) {
        const studyConfig = {
            bachelor: { cost: 80000, timeMonths: 48, education: 'bachelor', effect: {} },
            master: { cost: 120000, timeMonths: 24, education: 'master', effect: {} },
            programming: { cost: 15000, timeMonths: 3, effect: { programming: 30 } },
            finance: { cost: 12000, timeMonths: 3, effect: { finance: 30 } },
            management: { cost: 18000, timeMonths: 4, effect: { management: 30 } }
        };
        
        const config = studyConfig[type];
        if (!config || this.player.money < config.cost) {
            this.showNotification('❌ 资金不足！');
            return;
        }
        
        this.player.money -= config.cost;
        
        if (config.education) {
            this.player.education = config.education;
            const eduText = document.getElementById('education-text');
            const eduFill = document.getElementById('education-fill');
            eduText.textContent = config.education === 'bachelor' ? '本科' : '硕士';
            eduFill.style.width = config.education === 'bachelor' ? '50%' : '80%';
            this.showNotification(`📚 学历提升至${eduText.textContent}`);
        } else {
            Object.keys(config.effect).forEach(skill => {
                this.player.skills[skill] = Math.min(100, this.player.skills[skill] + config.effect[skill]);
            });
            this.showNotification(`📈 技能提升成功！`);
            this.updateSkillBars();
        }
    }
    
    updateSkillBars() {
        document.querySelectorAll('.skill-item').forEach(item => {
            const skillName = item.querySelector('span').textContent;
            const fill = item.querySelector('.skill-fill');
            fill.style.width = this.player.skills[skillName.toLowerCase()] + '%';
        });
    }
    
    takeExam(certId) {
        const exams = {
            cpa: { cost: 1000, passRate: 0.15, certificate: 'CPA', reward: { finance: 20 } },
            cfa: { cost: 5000, passRate: 0.30, certificate: 'CFA', reward: { finance: 30 } },
            driver: { cost: 2000, passRate: 0.70, certificate: '驾照', reward: {} }
        };
        
        const exam = exams[certId];
        if (!exam || this.player.money < exam.cost) {
            this.showNotification('❌ 资金不足！');
            return;
        }
        
        this.player.money -= exam.cost;
        
        if (Math.random() < exam.passRate) {
            this.player.certificates.push(exam.certificate);
            Object.keys(exam.reward).forEach(key => {
                if (this.player.skills[key]) {
                    this.player.skills[key] = Math.min(100, this.player.skills[key] + exam.reward[key]);
                }
            });
            this.showNotification(`🎉 通过${exam.certificate}考试！`);
        } else {
            this.showNotification(`❌ 考试未通过，再接再厉！`);
        }
    }
    
    startBusinessType(type) {
        const businessConfig = {
            street: { name: '地摊生意', cost: 3000, profit: { min: 50, max: 200 } },
            online: { name: '网店', cost: 15000, profit: { min: 200, max: 800 } },
            restaurant: { name: '餐厅', cost: 100000, profit: { min: 1000, max: 5000 } },
            tech: { name: '科技公司', cost: 1000000, profit: { min: 5000, max: 50000 } }
        };
        
        const config = businessConfig[type];
        if (!config || this.player.money < config.cost) {
            this.showNotification('❌ 启动资金不足！');
            return;
        }
        
        this.player.money -= config.cost;
        this.player.businesses.push({
            type,
            name: config.name,
            capital: config.cost,
            dailyProfit: config.profit,
            employees: [],
            level: 1
        });
        
        this.showNotification(`🏢 成功创立 ${config.name}！`);
        this.updateBusinessList();
    }
    
    updateBusinessList() {
        const list = document.getElementById('business-list');
        if (this.player.businesses.length === 0) {
            list.innerHTML = `
                <div class="business-card">
                    <div class="business-header">
                        <span class="business-icon">🚫</span>
                        <span class="business-name">暂无企业</span>
                    </div>
                    <p>点击上方按钮创立你的第一家企业</p>
                </div>
            `;
        } else {
            list.innerHTML = this.player.businesses.map(b => `
                <div class="business-card">
                    <div class="business-header">
                        <span class="business-icon">🏢</span>
                        <span class="business-name">${b.name}</span>
                    </div>
                    <p>等级: ${b.level} | 日利润: ¥${b.dailyProfit.min}-${b.dailyProfit.max}</p>
                </div>
            `).join('');
        }
    }
    
    buyCrypto(code) {
        const crypto = this.crypto[code];
        if (!crypto) return;
        
        const amount = prompt(`购买 ${crypto.name}，请输入金额：`, '1000');
        const money = parseFloat(amount);
        if (!money || money > this.player.money) {
            this.showNotification('❌ 无效金额！');
            return;
        }
        
        const quantity = money / crypto.price;
        this.player.money -= money;
        this.player.investments.crypto.push({ code, quantity, buyPrice: crypto.price });
        
        this.showNotification(`💰 购买 ${crypto.name} 成功！数量: ${quantity.toFixed(4)}`);
        this.updatePortfolio();
    }
    
    buyFund(fundId) {
        const fund = this.funds[fundId];
        if (!fund) return;
        
        const amount = prompt(`购买 ${fund.name}，请输入金额：`, '1000');
        const money = parseFloat(amount);
        if (!money || money > this.player.money) {
            this.showNotification('❌ 无效金额！');
            return;
        }
        
        const units = money / fund.value;
        this.player.money -= money;
        this.player.investments.funds.push({ id: fundId, units, buyValue: fund.value });
        
        this.showNotification(`💰 购买 ${fund.name} 成功！份额: ${units.toFixed(4)}`);
        this.updatePortfolio();
    }
    
    updatePortfolio() {
        const totalValue = this.player.money + 
            this.player.investments.stocks.reduce((sum, s) => sum + s.quantity * this.stocks[s.code].price, 0) +
            this.player.investments.funds.reduce((sum, f) => sum + f.units * this.funds[f.id].value, 0) +
            this.player.investments.crypto.reduce((sum, c) => sum + c.quantity * this.crypto[c.code].price, 0);
        
        document.querySelector('.summary-value.gold').textContent = `¥${this.formatMoney(totalValue)}`;
    }
    
    buyPropertyType(type) {
        const properties = {
            residential_basic: { name: '普通住宅', price: 800000, type: 'residential' },
            residential_school: { name: '学区房', price: 1500000, type: 'residential' },
            commercial_shop: { name: '社区商铺', price: 600000, type: 'commercial' },
            land_agricultural: { name: '农业用地', price: 200000, type: 'land' }
        };
        
        const prop = properties[type];
        if (!prop || this.player.money < prop.price) {
            this.showNotification('❌ 资金不足！');
            return;
        }
        
        this.player.money -= prop.price;
        this.player.properties.push({
            id: Date.now(),
            name: prop.name,
            price: prop.price,
            type: prop.type,
            location: '新都市'
        });
        
        this.showNotification(`🏠 成功购买 ${prop.name}！`);
        this.updatePropertyList();
    }
    
    updatePropertyList() {
        const list = document.getElementById('property-list');
        if (this.player.properties.length === 0) {
            list.innerHTML = `
                <div class="property-card">
                    <div class="property-header">
                        <span class="property-icon">🚫</span>
                        <span class="property-name">暂无房产</span>
                    </div>
                    <p>点击上方按钮开始你的房地产投资之旅</p>
                </div>
            `;
        } else {
            list.innerHTML = this.player.properties.map(p => `
                <div class="property-card">
                    <div class="property-header">
                        <span class="property-icon">🏠</span>
                        <span class="property-name">${p.name}</span>
                    </div>
                    <p>位置: ${p.location} | 购入价: ¥${this.formatMoney(p.price)}</p>
                </div>
            `).join('');
        }
    }
    
    findPartner() {
        if (this.player.family.spouse) {
            this.showNotification('💑 你已经有伴侣了！');
            return;
        }
        
        const partners = [
            { name: '小芳', age: 19, happiness: 85 },
            { name: '小李', age: 20, happiness: 90 },
            { name: '小美', age: 18, happiness: 80 }
        ];
        
        const partner = partners[Math.floor(Math.random() * partners.length)];
        this.player.family.spouse = partner;
        this.player.happiness = Math.min(100, this.player.happiness + 10);
        this.showNotification(`💘 你与 ${partner.name} 成为伴侣！`);
        this.updateFamilyUI();
    }
    
    updateFamilyUI() {
        const relationPanel = document.querySelector('.relationship-panel');
        if (this.player.family.spouse) {
            relationPanel.innerHTML = `
                <div class="relation-item">
                    <span class="relation-icon">💑</span>
                    <span class="relation-text">伴侣: ${this.player.family.spouse.name}</span>
                </div>
            `;
        }
    }
    
    showCareerTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        document.querySelector(`.tab-btn[onclick*="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }
    
    showInvestmentTab(tabName) {
        document.querySelectorAll('.investment-tabs .tab-btn').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.investment-tab').forEach(c => c.classList.remove('active'));
        
        document.querySelector(`.investment-tabs .tab-btn[onclick*="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
        
        if (tabName === 'stocks') {
            this.updateStockChart();
        }
    }
    
    showMarketTab(tabName) {
        document.querySelectorAll('.market-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.market-content').forEach(c => c.classList.remove('active'));
        
        document.querySelector(`.market-tab[onclick*="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }
    
    toggleView(viewType) {
        this.showNotification(`切换到${viewType}视图`);
    }
    
    openCityDetail(cityId) {
        const city = this.cities[cityId];
        if (!city) return;
        
        const stages = { rising: '上升期', boom: '繁荣期', stable: '稳定期', recession: '衰退期' };
        const types = {
            financial: '全球金融中心',
            tech: '高新科技港',
            industrial: '重型工业区',
            agricultural: '农业矿产重镇',
            offshore: '离岸金融岛',
            tourism: '旅游度假胜地'
        };
        
        this.showNotification(`📍 ${city.name} - ${types[city.type]} - ${stages[city.stage]}`);
    }
    
    travelToCity() {
        this.showNotification('✈️ 旅行功能开发中...');
    }
    
    initCharts() {
        this.updateStockChart();
    }
    
    updateStockChart() {
        const ctx = document.getElementById('stock-chart').getContext('2d');
        const data = {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
            datasets: [{
                label: '股价走势',
                data: [150, 165, 155, 170, 168, 178],
                borderColor: '#FFD700',
                backgroundColor: 'rgba(255, 215, 0, 0.1)',
                fill: true,
                tension: 0.4
            }]
        };
        
        if (window.stockChart) {
            window.stockChart.destroy();
        }
        
        window.stockChart = new Chart(ctx, {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                plugins: {
                    legend: { display: true }
                },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#fff' } },
                    y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#fff' } }
                }
            }
        });
    }
    
    showStockDetail(code) {
        const stock = this.stocks[code];
        if (stock) {
            this.showNotification(`${stock.name} (${code}): ${stock.market} | 价格: ${code === '000001' ? '¥' : '$'}${stock.price.toFixed(2)}`);
        }
    }
    
    buyProperty() {
        this.showNotification('🏠 房产购买功能开发中...');
    }
    
    startBusiness() {
        this.showNotification('🏢 创立企业功能开发中...');
    }
    
    openCityDetail() {
        this.showNotification('📍 城市详情功能开发中...');
    }
}

const game = new WealthLifeGame();
