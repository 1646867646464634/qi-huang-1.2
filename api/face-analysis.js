// Vercel Serverless Function — 面诊AI分析 (CommonJS)
module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: '仅支持POST请求' });
    }

    try {
        const { image } = req.body;
        if (!image) {
            return res.status(400).json({ success: false, error: '未提供图片数据' });
        }

        return res.json({ success: true, data: simulateFaceAnalysis() });
    } catch (err) {
        console.error('面诊分析失败:', err);
        res.status(500).json({ success: false, error: '分析服务暂时不可用' });
    }
};

function simulateFaceAnalysis() {
    const complexions = [
        { color: '红润', analysis: '面色红润有光泽，提示气血充盛。', luster: '有光泽', lusterAnalysis: '面部光泽明亮，精气充足。', features: ['面色正常'], spots: '无', wrinkles: '无', edema: '无', acne: '无', syndromes: ['平和质'], treatment: '保持良好生活习惯。' },
        { color: '淡白', analysis: '面色淡白无华，多属气血不足或阳虚。', luster: '少光泽', lusterAnalysis: '缺乏光泽，提示气血亏虚。', features: ['面色淡白', '唇色淡'], spots: '少量', wrinkles: '轻微细纹', edema: '轻微眼睑浮肿', acne: '无', syndromes: ['气血两虚证', '气虚质'], treatment: '宜益气养血，食用红枣桂圆。' },
        { color: '萎黄', analysis: '面色萎黄，多属脾胃虚弱。', luster: '枯槁', lusterAnalysis: '脾虚运化失职，水谷精微不荣于面。', features: ['面色萎黄', '少华'], spots: '较多', wrinkles: '较明显', edema: '轻度浮肿', acne: '少量', syndromes: ['脾气虚证', '气虚质'], treatment: '宜健脾益气，食用山药薏仁。' },
        { color: '晦暗', analysis: '面色晦暗，常见于肾虚或血瘀。', luster: '无光泽', lusterAnalysis: '肾精亏虚或瘀血内阻。', features: ['面色晦暗', '黑眼圈'], spots: '色斑较多', wrinkles: '较深', edema: '眼袋', acne: '偶有', syndromes: ['肾精不足证', '血瘀质'], treatment: '宜补肾填精，食用黑芝麻核桃。' }
    ];
    const r = complexions[Math.floor(Math.random() * complexions.length)];
    return {
        complexionColor: r.color, complexionAnalysis: r.analysis,
        skinLuster: r.luster, skinLusterAnalysis: r.lusterAnalysis,
        facialFeatures: r.features, spots: r.spots, wrinkles: r.wrinkles,
        edema: r.edema, acne: r.acne,
        comprehensiveAnalysis: r.analysis + ' ' + r.lusterAnalysis,
        possibleSyndromes: r.syndromes, treatmentSuggestions: r.treatment,
        confidence: 0.25, isSimulated: true,
        disclaimer: '此为离线模拟结果（未连接AI服务），仅供演示参考。'
    };
}
