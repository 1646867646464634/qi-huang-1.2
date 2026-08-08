// ===== 岐黄·辅助诊疗系统 - 舌诊模块（问诊式表单化） =====
// 原"上传照片→AI模拟分析"改为结构化问诊表单：按《中医诊断学》望诊要素逐项选择，
// 由 DiagnosisEngine 基于 syndromesDatabase 加权打分给出辨证参考。纯前端、可离线。
class TongueModule {
    constructor() {
        this.selection = {};
    }

    destroy() {}

    render(container) {
        container.innerHTML = `
            <div class="module-page tongue-page">
                <div class="page-header">
                    <h2 class="page-title">
                        <span class="seal-stamp">舌</span>
                        舌诊问诊分析
                    </h2>
                    <p class="page-subtitle">按望诊要素逐项选择舌象特征，系统给出辨证参考（教学用途，可离线使用）</p>
                </div>

                <div class="card" style="margin-bottom: var(--space-lg);">
                    <h4 style="font-family: var(--font-heading); color: var(--color-vermillion-dark); margin-bottom: var(--space-sm);">
                        观察要点
                    </h4>
                    <ul class="guide-list" style="font-size: var(--text-sm); color: var(--color-ink-light); padding-left: var(--space-lg); line-height: 2;">
                        <li>舌色：观察舌体整体颜色，注意区分淡红、淡白、红、绛红、青紫</li>
                        <li>舌形：观察舌体大小厚薄，注意胖大、瘦薄、齿痕、裂纹、点刺</li>
                        <li>苔色：观察舌苔颜色（白苔主表寒湿，黄苔主里热，灰黑苔为重证）</li>
                        <li>苔质：观察舌苔质地（薄厚腻腐燥润剥落），判断邪气深浅与津液盈亏</li>
                        <li>此表单为教学辅助，实际望诊需结合四诊合参</li>
                    </ul>
                </div>

                <div class="card" style="margin-bottom: var(--space-lg);">
                    ${this.renderForm()}
                </div>

                <div id="tongueResultContainer" class="result-container" style="display:none;"></div>

                <div class="disclaimer" style="margin-top: var(--space-xl);">
                    <strong>免责声明：</strong>舌诊问诊分析仅作为学习与辅助参考，不能替代专业中医师的诊断。
                    舌诊是中医四诊"望诊"的重要组成部分，需结合问诊、闻诊、切诊进行综合判断。
                </div>
            </div>
        `;

        this.bindEvents(container);
    }

    renderForm() {
        const rules = (typeof TongueRules !== 'undefined') ? TongueRules : null;
        if (!rules) return '<p>舌诊规则数据未加载</p>';

        return `
            <h4 style="font-family: var(--font-heading); color: var(--color-vermillion-dark); margin-bottom: var(--space-md);">
                请选择舌象特征
            </h4>
            ${rules.fields.map(field => `
                <div class="form-field-group" style="margin-bottom: var(--space-lg);">
                    <label class="form-field-label" style="font-weight:600; display:block; margin-bottom:8px;">
                        ${field.label}
                        <span style="font-weight:400; color:var(--color-ink-pale); font-size:var(--text-xs); margin-left:8px;">${field.hint || ''}</span>
                    </label>
                    <div class="form-option-grid" style="display:flex; flex-wrap:wrap; gap:8px;">
                        ${field.options.map(opt => `
                            <label class="form-option-chip" style="display:inline-flex; align-items:center; gap:6px; padding:8px 14px; border:1px solid var(--color-line,#e2d9cc); border-radius:20px; cursor:pointer; font-size:var(--text-sm); background:var(--color-card,#FBF8F4); transition:all .15s;">
                                <input type="${field.multi ? 'checkbox' : 'radio'}" name="tongue_${field.key}" value="${opt.value}" style="accent-color:var(--color-vermillion,#C04040);">
                                <span>${opt.label}</span>
                                <span style="font-size:11px; color:var(--color-ink-pale);">${opt.desc || ''}</span>
                            </label>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
            <div style="display:flex; gap:10px; margin-top: var(--space-md);">
                <button class="btn btn-primary" id="tongueDiagnoseBtn">开始辨证</button>
                <button class="btn btn-outline" id="tongueResetBtn">重置选择</button>
            </div>
        `;
    }

    bindEvents(container) {
        const diagnoseBtn = container.querySelector('#tongueDiagnoseBtn');
        const resetBtn = container.querySelector('#tongueResetBtn');

        // 选项选中态样式
        container.querySelectorAll('.form-option-chip').forEach(chip => {
            const input = chip.querySelector('input');
            if (input) {
                input.addEventListener('change', () => {
                    const group = chip.closest('.form-field-group');
                    if (input.type === 'radio') {
                        group.querySelectorAll('.form-option-chip').forEach(c => c.classList.remove('chip-selected'));
                    }
                    if (input.checked) chip.classList.add('chip-selected');
                    else chip.classList.remove('chip-selected');
                });
            }
        });

        if (diagnoseBtn) {
            diagnoseBtn.addEventListener('click', () => this.performDiagnosis(container));
        }
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.selection = {};
                container.querySelectorAll('.form-option-chip input').forEach(i => {
                    i.checked = false;
                    i.closest('.form-option-chip').classList.remove('chip-selected');
                });
                const rc = container.querySelector('#tongueResultContainer');
                if (rc) { rc.style.display = 'none'; rc.innerHTML = ''; }
            });
        }
    }

    performDiagnosis(container) {
        const rules = (typeof TongueRules !== 'undefined') ? TongueRules : null;
        if (!rules) { Toast.show('舌诊规则数据未加载', 'warning'); return; }

        // 收集选择
        const selection = {};
        rules.fields.forEach(field => {
            const inputs = container.querySelectorAll(`input[name="tongue_${field.key}"]:checked`);
            const values = Array.from(inputs).map(i => i.value);
            if (values.length) selection[field.key] = values;
        });

        const totalSelected = Object.values(selection).reduce((s, v) => s + v.length, 0);
        if (totalSelected < 2) {
            Toast.show('请至少选择两项舌象特征（如舌色 + 苔色）', 'warning');
            return;
        }
        this.selection = selection;

        // 辨证
        const keywords = DiagnosisEngine.collectKeywords(rules, selection);
        const results = DiagnosisEngine.scoreSyndromes(keywords);
        this.renderResults(container, results, selection, rules);
    }

    renderResults(container, results, selection, rules) {
        const resultContainer = container.querySelector('#tongueResultContainer');
        if (!resultContainer) return;

        const selectionText = rules.fields
            .filter(f => selection[f.key] && selection[f.key].length)
            .map(f => {
                const labels = selection[f.key].map(v => {
                    const opt = f.options.find(o => o.value === v);
                    return opt ? opt.label : v;
                });
                return `${f.label}：${labels.join('、')}`;
            })
            .join('；');

        if (!results || results.length === 0) {
            resultContainer.innerHTML = `
                <div class="empty-state card" style="text-align:center; padding: var(--space-2xl) var(--space-lg);">
                    <div style="font-size:48px; margin-bottom: var(--space-md); opacity:.3;">👅</div>
                    <h4 style="color: var(--color-ink-light); margin-bottom: var(--space-sm);">未匹配到明显证型</h4>
                    <p style="color: var(--color-ink-pale); font-size: var(--text-sm);">
                        您选择的舌象组合较难对应到知识库中的明确证型，建议核对观察要点后重试，或咨询专业医师。
                    </p>
                </div>
            `;
            resultContainer.style.display = 'block';
            return;
        }

        resultContainer.innerHTML = `
            <div class="card">
                <div class="page-header" style="margin-bottom: var(--space-md);">
                    <h4 style="font-family: var(--font-heading); color: var(--color-vermillion-dark);">辨证参考结果</h4>
                    <p style="font-size: var(--text-sm); color: var(--color-ink-light); margin-top:6px;">
                        您的选择：${selectionText}
                    </p>
                </div>
                ${results.map((r, i) => `
                    <div class="result-card" style="border:1px solid var(--color-line,#e2d9cc); border-radius:10px; margin-bottom: var(--space-md); overflow:hidden;">
                        <div class="result-header" style="padding:14px 18px; background:rgba(192,64,64,.05); cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <span class="tag tag-syndrome-link" data-syndrome-search="${this.escapeAttr(r.syndrome.name)}" style="font-size:16px; font-weight:600; color:var(--color-vermillion-dark);">${r.syndrome.name}</span>
                                <span style="font-size:var(--text-xs); color:var(--color-ink-pale); margin-left:10px;">${r.syndrome.category || ''}</span>
                            </div>
                            <span class="tag tag-formula" style="background:rgba(184,134,11,.12); color:var(--color-bronze-dark); padding:3px 10px; border-radius:12px; font-size:var(--text-xs);">匹配 ${r.matchScore}%</span>
                        </div>
                        <div class="result-body" style="padding:14px 18px; display:block;">
                            <p style="font-size:var(--text-sm); line-height:1.9; margin-bottom:8px;"><b>症状：</b>${(r.syndrome.symptoms || []).slice(0, 8).join('、')}</p>
                            <p style="font-size:var(--text-sm); line-height:1.9; margin-bottom:8px;"><b>舌象：</b>${this._tongueText(r.syndrome)}　<b>脉象：</b>${r.syndrome.pulseCondition || '—'}</p>
                            <p style="font-size:var(--text-sm); line-height:1.9; margin-bottom:8px;"><b>治法：</b>${r.syndrome.treatmentMethod || r.syndrome.treatmentPrinciple || '—'}</p>
                            <div style="margin-top:8px;">
                                <b style="font-size:var(--text-sm);">推荐方剂：</b>
                                ${(r.syndrome.recommendedFormulas || []).slice(0, 3).map(f => `
                                    <span class="tag tag-formula formula-link" data-formula-id="${f.id}" style="cursor:pointer; margin:4px 4px 0 0; display:inline-block;">${f.name}（${f.matchScore}%）</span>
                                `).join('') || '<span style="font-size:var(--text-sm); color:var(--color-ink-pale);">暂无</span>'}
                            </div>
                            <p style="font-size:var(--text-xs); color:var(--color-ink-pale); margin-top:10px;">辨证依据：${r.hits.slice(0, 6).join('、') || '特征组合'}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        resultContainer.style.display = 'block';

        // 绑定证型标签 → 症状模块跳转（跨模块联动）
        resultContainer.querySelectorAll('.tag-syndrome-link').forEach(tag => {
            tag.addEventListener('click', () => {
                const syndromeName = tag.dataset.syndromeSearch;
                if (syndromeName && typeof navigateTo === 'function') {
                    navigateTo('symptom', { search: syndromeName });
                }
            });
        });
        // 推荐方剂 → 方剂详情
        resultContainer.querySelectorAll('.formula-link').forEach(tag => {
            tag.addEventListener('click', () => {
                if (typeof DetailModal !== 'undefined' && tag.dataset.formulaId) {
                    DetailModal.open('formula', tag.dataset.formulaId);
                }
            });
        });
    }

    _tongueText(s) {
        const t = s.tongueAppearance;
        return t ? (typeof t === 'string' ? t : [t.tongueBody, t.tongueCoating].filter(Boolean).join('，')) : '—';
    }

    escapeAttr(value) {
        return String(value || '').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
}

// 浏览器全局导出
if (typeof window !== 'undefined') {
    window.TongueModule = TongueModule;
}
