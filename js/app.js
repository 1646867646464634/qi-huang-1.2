// ===== 岐黄·辅助诊疗系统 - 应用入口 =====
(function() {
    'use strict';
    
    // 模块实例
    const modules = {
        constitution: null,
        symptom: null,
        herb: null,
        formula: null,
        tongue: null,
        face: null,
        study: null,
        favorites: null
    };
    
    // 初始化
    function init() {
        Toast.init();
        
        // 初始化路由
        const router = new Router({
            'constitution': () => loadModule('constitution'),
            'symptom': () => loadModule('symptom'),
            'herb': () => loadModule('herb'),
            'formula': () => loadModule('formula'),
            'tongue': () => loadModule('tongue'),
            'face': () => loadModule('face'),
            'study': () => loadModule('study'),
            'favorites': () => loadModule('favorites'),
            'home': () => showWelcome(),
        }, 'home');
        
        // 移动端菜单
        initMobileMenu();
        
        // mobileMenu()在欢迎页时绑定导航链接
        bindWelcomeLinks();
        
        // 暴露router到全局
        window.appRouter = router;

        // 全局导航函数（供各模块跳转：navigateTo('symptom', { search: '头痛' })）
        window.navigateTo = function (path, params) {
            if (window.appRouter) {
                window.appRouter.navigate(path, params);
            } else {
                let hash = path;
                if (params && typeof params === 'object') {
                    const qs = Object.entries(params)
                        .filter(([, v]) => v !== undefined && v !== null && v !== '')
                        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
                        .join('&');
                    if (qs) hash += (hash.includes('?') ? '&' : '?') + qs;
                }
                if (!hash.startsWith('#')) hash = '#' + (hash.startsWith('/') ? '' : '/') + hash;
                window.location.hash = hash;
            }
        };

        // 全局搜索初始化
        if (typeof GlobalSearch !== 'undefined') {
            GlobalSearch.init();
        }

        // 全局快捷键：/ 或 Ctrl+K 聚焦搜索
        document.addEventListener('keydown', (e) => {
            const tag = (e.target.tagName || '').toLowerCase();
            if (tag === 'input' || tag === 'textarea') return;
            if (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
                e.preventDefault();
                const input = document.getElementById('globalSearchInput');
                if (input) { input.focus(); input.select(); }
            }
        });
    }
    
    function showWelcome() {
        // 恢复欢迎页内容
        const container = DOM.$('#mainContent');
        if (container) {
            container.innerHTML = getWelcomeHTML();
            bindWelcomeLinks();
        }
        
        // 高亮none
        DOM.$$('.nav-item').forEach(item => DOM.removeClass(item, 'active'));
    }
    
    function bindWelcomeLinks() {
        DOM.$$('.welcome-card').forEach(card => {
            card.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    // router会自动处理hash变化
                }
            });
        });
    }
    
    function getWelcomeHTML() {
        return `
            <div class="module-page">
                <div class="welcome-section">
                    <h1 class="welcome-title">岐黄之术  济世之道</h1>
                    <p class="welcome-subtitle">传承千年智慧 · 辅助现代诊疗</p>
                    
                    <div class="welcome-grid">
                        <a href="#/constitution" class="welcome-card">
                            <div class="welcome-card-icon">📋</div>
                            <h3 class="welcome-card-title">体质辨识</h3>
                            <p class="welcome-card-desc">九种体质问卷测评，了解您的中医体质类型</p>
                        </a>
                        <a href="#/symptom" class="welcome-card">
                            <div class="welcome-card-icon">🔍</div>
                            <h3 class="welcome-card-title">病症辨证</h3>
                            <p class="welcome-card-desc">按症状搜索，获取中医辨证分析与调理建议</p>
                        </a>
                        <a href="#/herb" class="welcome-card">
                            <div class="welcome-card-icon">🌿</div>
                            <h3 class="welcome-card-title">中药百科</h3>
                            <p class="welcome-card-desc">收录${typeof herbsDatabase !== 'undefined' ? herbsDatabase.length : 0}味常用中药材，性味归经功效详解</p>
                        </a>
                        <a href="#/formula" class="welcome-card">
                            <div class="welcome-card-icon">📜</div>
                            <h3 class="welcome-card-title">方剂推荐</h3>
                            <p class="welcome-card-desc">${typeof formulasDatabase !== 'undefined' ? formulasDatabase.length : 0}首经典方剂，智能匹配辨证结果个性化推荐</p>
                        </a>
                        <a href="#/tongue" class="welcome-card">
                            <div class="welcome-card-icon">👅</div>
                            <h3 class="welcome-card-title">舌诊辅助</h3>
                            <p class="welcome-card-desc">上传舌象照片，AI智能分析舌质舌苔特征</p>
                        </a>
                        <a href="#/face" class="welcome-card">
                            <div class="welcome-card-icon">😊</div>
                            <h3 class="welcome-card-title">面诊辅助</h3>
                            <p class="welcome-card-desc">上传面诊照片，AI智能分析面色与面部特征</p>
                        </a>
                    </div>
                </div>
                
                <div class="contact-section">
                    <span class="contact-note">注 意</span>
                    <h3 class="contact-title">联系我们</h3>
                    <div class="contact-item">
                        <span class="icon">📧</span>
                        <span>邮箱：qihuang@tcm-health.cn</span>
                    </div>
                    <div class="contact-item">
                        <span class="icon">📱</span>
                        <span>电话：400-XXX-XXXX</span>
                    </div>
                    <div class="contact-item">
                        <span class="icon">💬</span>
                        <span>微信：Qihuang_TCM</span>
                    </div>
                    <div class="contact-divider"></div>
                    <p style="font-size: var(--text-xs); color: var(--color-ink-pale);">
                        如需专业中医诊疗服务，请通过以上方式联系我们预约线下问诊
                    </p>
                </div>
                
                <div class="disclaimer" style="margin-top: var(--space-lg);">
                    <strong>免责声明：</strong>本系统仅供中医知识学习和健康参考，不构成医疗诊断或治疗建议。如有身体不适，请及时前往正规医疗机构就诊，遵循专业医师的指导。
                </div>
            </div>
        `;
    }
    
    function loadModule(name) {
        const container = DOM.$('#mainContent');
        if (!container) return;
        
        // 销毁当前模块
        Object.values(modules).forEach(m => {
            if (m && m.destroy) m.destroy();
        });
        
        // 懒加载模块
        if (!modules[name]) {
            switch (name) {
                case 'constitution':
                    modules[name] = new ConstitutionModule();
                    break;
                case 'symptom':
                    modules[name] = new SymptomModule();
                    break;
                case 'herb':
                    modules[name] = new HerbModule();
                    break;
                case 'formula':
                    modules[name] = new FormulaModule();
                    break;
                case 'tongue':
                    modules[name] = new TongueModule();
                    break;
                case 'face':
                    modules[name] = new FaceModule();
                    break;
                case 'study':
                    modules[name] = new StudyModule();
                    break;
                case 'favorites':
                    modules[name] = new FavoritesModule();
                    break;
            }
        }
        
        if (modules[name] && modules[name].render) {
            modules[name].render(container);
        }
    }
    
    function initMobileMenu() {
        const toggle = DOM.$('#mobileToggle');
        const nav = DOM.$('#siteNav');
        
        if (toggle && nav) {
            toggle.addEventListener('click', () => {
                DOM.toggleClass(toggle, 'open');
                DOM.toggleClass(nav, 'open');
            });
            
            // 点击导航项关闭菜单
            DOM.$$('.nav-item', nav).forEach(item => {
                item.addEventListener('click', () => {
                    DOM.removeClass(toggle, 'open');
                    DOM.removeClass(nav, 'open');
                });
            });
        }
    }
    
    // 启动
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
