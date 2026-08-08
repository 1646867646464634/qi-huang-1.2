// ===== 岐黄·辅助诊疗系统 - API调用封装 =====
const API = {
    BASE_URL: '',
    
    async tongueAnalysis(imageBase64) {
        try {
            const response = await fetch(`${this.BASE_URL}/api/tongue-analysis`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: imageBase64 })
            });
            
            if (!response.ok) {
                return this._simulateTongue();
            }
            return await response.json();
        } catch (err) {
            return this._simulateTongue();
        }
    },
    
    _simulateTongue() {
        const colors = ['淡红', '红/绛红', '淡白', '暗紫'];
        const shapes = ['正常', '胖大有齿痕', '瘦薄', '裂纹'];
        const coatings = ['薄白', '白腻', '黄腻', '黄燥', '薄黄', '少苔'];
        const c = colors[Math.floor(Math.random() * colors.length)];
        const s = shapes[Math.floor(Math.random() * shapes.length)];
        const ct = coatings[Math.floor(Math.random() * coatings.length)];
        
        const syndromesMap = {
            '淡红': ['平和质', '正常'], '红/绛红': ['实热证', '阴虚火旺'],
            '淡白': ['气血两虚', '阳虚证'], '暗紫': ['血瘀证', '气滞血瘀']
        };
        
        return {
            success: true,
            data: {
                tongueBodyColor: c,
                tongueBodyShape: s,
                tongueCoatingColor: ct,
                tongueCoatingThickness: ct.includes('腻') ? '厚' : '薄',
                tongueCoatingMoisture: ct.includes('燥') ? '燥' : '润',
                sublingualVeins: c === '暗紫' ? '青紫怒张' : '正常',
                comprehensiveAnalysis: `舌质${c}，舌体${s}，苔${ct}。${c === '淡红' ? '提示气血调和，属正常舌象。' : '建议结合其他四诊信息综合判断。'}`,
                possibleSyndromes: syndromesMap[c] || ['需进一步辨证'],
                treatmentSuggestions: '建议咨询专业中医师，结合脉诊等信息综合辨证。',
                confidence: 0.25,
                isSimulated: true,
                disclaimer: '此为离线模拟结果（未连接后端服务），仅供演示参考。'
            }
        };
    },
    
    async faceAnalysis(imageBase64) {
        try {
            const response = await fetch(`${this.BASE_URL}/api/face-analysis`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ image: imageBase64 })
            });
            
            if (!response.ok) {
                return this._simulateFace();
            }
            return await response.json();
        } catch (err) {
            return this._simulateFace();
        }
    },
    
    _simulateFace() {
        const complexions = [
            { color: '红润', analysis: '面色红润有光泽，提示气血充盛，属健康面色。', luster: '有光泽', lusterAnalysis: '面部光泽明亮，精气充足。', features: ['面色正常'], spots: '无', wrinkles: '无', edema: '无', acne: '无', syndromes: ['平和质'], treatment: '保持良好生活习惯。' },
            { color: '淡白', analysis: '面色淡白无华，多属气血不足或阳虚。', luster: '少光泽', lusterAnalysis: '缺乏光泽，提示气血亏虚。', features: ['面色淡白', '唇色淡'], spots: '少量', wrinkles: '轻微细纹', edema: '轻微眼睑浮肿', acne: '无', syndromes: ['气血两虚证', '气虚质'], treatment: '宜益气养血，食用红枣桂圆等。' },
            { color: '萎黄', analysis: '面色萎黄，多属脾胃虚弱、气血不足。', luster: '枯槁', lusterAnalysis: '面色枯槁少泽，脾虚运化失职。', features: ['面色萎黄', '面色少华'], spots: '较多', wrinkles: '较明显', edema: '轻度浮肿', acne: '少量', syndromes: ['脾气虚证', '气虚质'], treatment: '宜健脾益气，食用山药薏仁等。' },
            { color: '晦暗', analysis: '面色晦暗无光，常见于肾虚或血瘀。', luster: '无光泽', lusterAnalysis: '面色晦暗，肾精亏虚或瘀血内阻。', features: ['面色晦暗', '黑眼圈'], spots: '色斑较多', wrinkles: '较深', edema: '眼袋', acne: '偶有', syndromes: ['肾精不足证', '血瘀质'], treatment: '宜补肾填精，食用黑芝麻核桃等。' }
        ];
        const r = complexions[Math.floor(Math.random() * complexions.length)];
        return {
            success: true,
            data: {
                complexionColor: r.color, complexionAnalysis: r.analysis,
                skinLuster: r.luster, skinLusterAnalysis: r.lusterAnalysis,
                facialFeatures: r.features, spots: r.spots, wrinkles: r.wrinkles,
                edema: r.edema, acne: r.acne,
                comprehensiveAnalysis: r.analysis + ' ' + r.lusterAnalysis,
                possibleSyndromes: r.syndromes, treatmentSuggestions: r.treatment,
                confidence: 0.25, isSimulated: true,
                disclaimer: '此为离线模拟结果（未连接后端服务），仅供演示参考。'
            }
        };
    }
};
