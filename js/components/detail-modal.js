// ===== 岐黄·辅助诊疗系统 - 通用详情渲染组件 =====
// 统一渲染 中药/方剂/证型 详情弹窗，供症状模块、方剂模块、全局搜索、收藏夹、学习中心共用
// 依赖全局数据：herbsDatabase / formulasDatabase / syndromesDatabase

const DetailModal = {
    _overlay: null,

    // 打开详情：DetailModal.open('herb'|'formula'|'syndrome', id)
    open(type, id) {
        let data = null;
        let title = '';
        let body = '';

        if (type === 'herb') {
            data = (window.herbsDatabase || []).find(h => h.id === id);
            if (!data) return;
            title = data.name;
            body = this.renderHerb(data);
        } else if (type === 'formula') {
            data = (window.formulasDatabase || []).find(f => f.id === id);
            if (!data) return;
            title = data.name;
            body = this.renderFormula(data);
        } else if (type === 'syndrome') {
            data = (window.syndromesDatabase || []).find(s => s.id === id);
            if (!data) return;
            title = data.name;
            body = this.renderSyndrome(data);
        }

        this._show(title, body, type, id);
    },

    _show(title, body, type, id) {
        this.close();
        const overlay = document.createElement('div');
        overlay.className = 'detail-modal-overlay';
        overlay.innerHTML = `
            <div class="detail-modal" role="dialog" aria-modal="true">
                <div class="detail-modal-header">
                    <h3 class="detail-modal-title">${title}</h3>
                    <button class="detail-modal-close" aria-label="关闭">×</button>
                </div>
                <div class="detail-modal-body">${body}</div>
                <div class="detail-modal-footer">
                    ${this._actionBtns(type, id)}
                    <button class="btn btn-ghost detail-modal-done">关闭</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        this._overlay = overlay;

        // 关闭交互
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay || e.target.classList.contains('detail-modal-close') || e.target.classList.contains('detail-modal-done')) {
                this.close();
            }
        });
        // Esc 关闭
        this._escHandler = (e) => { if (e.key === 'Escape') this.close(); };
        document.addEventListener('keydown', this._escHandler);

        // 收藏按钮
        const favBtn = overlay.querySelector('.detail-modal-fav');
        if (favBtn) {
            favBtn.addEventListener('click', () => this._toggleFav(favBtn, type, id, title));
        }
        // 记录浏览历史
        this._addHistory(type, id, title);
        // 内部链接
        overlay.querySelectorAll('[data-detail-link]').forEach(link => {
            link.addEventListener('click', () => {
                const lt = link.dataset.detailLink.split(':')[0];
                const li = link.dataset.detailLink.split(':')[1];
                this.close();
                this.open(lt, li);
            });
        });
    },

    _actionBtns(type, id) {
        return `<button class="btn btn-primary detail-modal-fav" data-type="${type}" data-id="${id}">${this._isFav(type, id) ? '♥ 已收藏' : '♡ 收藏'}</button>`;
    },

    _isFav(type, id) {
        const favs = Storage.get('tcm_favorites', []);
        return favs.some(f => f.type === type && f.id === id);
    },

    _toggleFav(btn, type, id, title) {
        let favs = Storage.get('tcm_favorites', []);
        const idx = favs.findIndex(f => f.type === type && f.id === id);
        if (idx !== -1) {
            favs.splice(idx, 1);
            btn.innerHTML = '♡ 收藏';
            Toast.show('已取消收藏', 'info');
        } else {
            favs.unshift({ type, id, title, time: Date.now() });
            btn.innerHTML = '♥ 已收藏';
            Toast.show('已加入收藏夹', 'success');
        }
        Storage.set('tcm_favorites', favs);
        EventBus.emit('favorites:changed', { type, id });
    },

    _addHistory(type, id, title) {
        let history = Storage.get('tcm_history', []);
        history = history.filter(h => !(h.type === type && h.id === id));
        history.unshift({ type, id, title, time: Date.now() });
        history = history.slice(0, 50);
        Storage.set('tcm_history', history);
        EventBus.emit('history:changed', { type, id });
    },

    close() {
        if (this._overlay) {
            this._overlay.remove();
            this._overlay = null;
        }
        if (this._escHandler) {
            document.removeEventListener('keydown', this._escHandler);
            this._escHandler = null;
        }
    },

    // ---------- 中药详情 ----------
    renderHerb(h) {
        const natureColor = { '寒': '#3B5E8B', '凉': '#5B7FA8', '温': '#B8860B', '热': '#C04040', '平': '#5a534b' };
        const natureStyle = natureColor[h.nature] ? `style="color:${natureColor[h.nature]};font-weight:700"` : '';
        return `
            <div class="detail-section">
                <div class="detail-meta">
                    <span>拼音：${h.pinyin || ''}</span>
                    ${h.latinName ? `<span>拉丁名：${h.latinName}</span>` : ''}
                    <span>分类：${h.category}${h.subcategory ? ' > ' + h.subcategory : ''}</span>
                </div>
                <div class="detail-chips">
                    ${h.nature ? `<span class="detail-chip chip-nature" ${natureStyle}>${h.nature}</span>` : ''}
                    ${(h.tastes || []).map(t => `<span class="detail-chip">${t}</span>`).join('')}
                    ${(h.meridians || []).map(m => `<span class="detail-chip chip-meridian">${m}</span>`).join('')}
                </div>
                ${this._block('功效', `<p>${(h.functions || []).join('、')}</p>`)}
                ${this._block('主治', `<p>${(h.indications || []).join('、')}</p>`)}
                ${this._block('用法用量', `<p>${h.usage || ''}</p>`)}
                ${(h.contraindications && h.contraindications.length) ? this._block('禁忌/慎用', `<p class="detail-warn">${h.contraindications.join('；')}</p>`, true) : ''}
                ${(h.tags && h.tags.length) ? this._block('标签', `<p>${h.tags.join('、')}</p>`) : ''}
            </div>
        `;
    },

    // ---------- 方剂详情 ----------
    renderFormula(f) {
        return `
            <div class="detail-section">
                <div class="detail-meta">
                    <span>出处：${f.source || ''}</span>
                    <span>分类：${f.category}${f.subcategory ? ' > ' + f.subcategory : ''}</span>
                </div>
                ${this._block('组成', `
                    <div class="detail-comp-list">
                        ${(f.composition || []).map(c => `
                            <span class="detail-comp-item" data-detail-link="herb:${this._herbIdByText(c.herbName)}">
                                <b>${c.herbName}</b> ${c.dosage}
                                <i>${c.role || ''}</i>
                            </span>
                        `).join('')}
                    </div>
                `)}
                ${this._block('功效', `<p>${(f.functions || []).join('、')}</p>`)}
                ${this._block('主治', `<p>${(f.indications || []).join('、')}</p>`)}
                ${f.analysis ? this._block('方解', `<p>${f.analysis}</p>`) : ''}
                ${(f.modifications && f.modifications.length) ? this._block('加减化裁', `
                    <ul class="detail-list">
                        ${f.modifications.map(m => `<li><b>${m.condition}：</b>${m.modification}</li>`).join('')}
                    </ul>
                `) : ''}
                ${(f.contraindications && f.contraindications.length) ? this._block('禁忌', `<p class="detail-warn">${f.contraindications.join('；')}</p>`, true) : ''}
            </div>
        `;
    },

    _herbIdByText(name) {
        // 去掉炮制前缀后按名称匹配中药库
        if (!name) return '';
        const plain = name.replace(/^(炙|炒|煅|生|制|焦|蜜炙|盐|醋|酒|姜|水飞)/, '');
        const herb = (window.herbsDatabase || []).find(h => h.name === name || h.name === plain);
        return herb ? herb.id : '';
    },

    // ---------- 证型详情 ----------
    renderSyndrome(s) {
        const tongue = s.tongueAppearance;
        const tongueText = tongue ? (typeof tongue === 'string' ? tongue : [tongue.tongueBody, tongue.tongueCoating].filter(Boolean).join('，')) : '';
        return `
            <div class="detail-section">
                <div class="detail-meta">
                    <span>辨证体系：${s.category || ''}</span>
                    <span>证候类型：${s.pattern || ''}</span>
                </div>
                ${this._block('主要症状', `<p>${(s.symptoms || []).join('、')}</p>`)}
                ${this._block('舌象脉象', `<p>舌象：${tongueText || '—'}；脉象：${s.pulseCondition || '—'}</p>`)}
                ${s.etiology ? this._block('病因', `<p>${s.etiology}</p>`) : ''}
                ${s.pathogenesis ? this._block('病机', `<p>${s.pathogenesis}</p>`) : ''}
                ${this._block('治疗原则', `<p>${s.treatmentPrinciple || ''}${s.treatmentMethod ? '（' + s.treatmentMethod + '）' : ''}</p>`)}
                ${(s.recommendedFormulas && s.recommendedFormulas.length) ? this._block('推荐方剂', `
                    <div class="detail-comp-list">
                        ${s.recommendedFormulas.map(rf => `
                            <span class="detail-comp-item detail-link-item" data-detail-link="formula:${rf.id}">
                                <b>${rf.name}</b> <i>匹配 ${rf.matchScore || ''}%</i>
                            </span>
                        `).join('')}
                    </div>
                `) : ''}
            </div>
        `;
    },

    _block(title, content, isWarn) {
        return `
            <div class="detail-block ${isWarn ? 'detail-block-warn' : ''}">
                <div class="detail-block-title">${title}</div>
                <div class="detail-block-content">${content}</div>
            </div>
        `;
    }
};

if (typeof window !== 'undefined') {
    window.DetailModal = DetailModal;
}
