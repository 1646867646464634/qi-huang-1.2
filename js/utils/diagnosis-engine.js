// ===== 岐黄·辅助诊疗系统 - 问诊辨证引擎 =====
// 根据所选舌象/面色特征，对 syndromesDatabase 全部证型加权打分排序
// 输入：selected = [{field, values:[...], keywords:[...]}, ...]（收集自规则表选项的 keywords）
const DiagnosisEngine = {
    // 将规则选项转换为 keywords 集合
    collectKeywords(rules, selection) {
        // selection: { fieldKey: [value,...] }
        const allKeywords = [];
        rules.fields.forEach(field => {
            const values = selection[field.key];
            if (!values || values.length === 0) return;
            values.forEach(v => {
                const opt = field.options.find(o => o.value === v);
                if (opt && opt.keywords) {
                    opt.keywords.forEach(k => allKeywords.push({ kw: k, weight: 2 }));
                }
            });
        });
        return allKeywords;
    },

    // 对全部证型打分
    scoreSyndromes(keywords) {
        const db = window.syndromesDatabase || [];
        const results = db.map(s => {
            let score = 0;
            const hits = [];
            // 舌象文本
            const tongueText = s.tongueAppearance
                ? (typeof s.tongueAppearance === 'string' ? s.tongueAppearance
                    : [s.tongueAppearance.tongueBody, s.tongueAppearance.tongueCoating].filter(Boolean).join('，'))
                : '';
            const symptomText = (s.symptoms || []).join('，');
            const pulseText = s.pulseCondition || '';

            keywords.forEach(({ kw, weight }) => {
                if (tongueText.includes(kw)) { score += weight * 2; hits.push(kw); }
                else if (symptomText.includes(kw)) { score += weight; hits.push(kw); }
                else if (pulseText.includes(kw)) { score += weight; hits.push(kw); }
            });

            return { syndrome: s, score, hits };
        });

        results.sort((a, b) => b.score - a.score);
        // 取有命中的结果
        const matched = results.filter(r => r.score > 0);
        if (matched.length === 0) return [];
        // 相对最高分折算匹配度
        const maxScore = matched[0].score;
        return matched.slice(0, 8).map(r => ({
            syndrome: r.syndrome,
            matchScore: Math.round(r.score / maxScore * 95),
            hits: r.hits
        }));
    }
};

if (typeof window !== 'undefined') {
    window.DiagnosisEngine = DiagnosisEngine;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DiagnosisEngine };
}
