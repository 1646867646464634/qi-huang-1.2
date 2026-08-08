// Vercel Serverless Function — 舌诊AI分析 (CommonJS)
module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: '仅支持POST请求' });
    }

    try {
        const { image } = req.body;
        if (!image) {
            return res.status(400).json({ success: false, error: '未提供图片数据' });
        }

        return res.json({ success: true, data: simulateTongueAnalysis() });
    } catch (err) {
        console.error('舌诊分析失败:', err);
        res.status(500).json({ success: false, error: '分析服务暂时不可用' });
    }
};

function simulateTongueAnalysis() {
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
        tongueBodyColor: c, tongueBodyShape: s, tongueCoatingColor: ct,
        tongueCoatingThickness: ct.includes('腻') ? '厚' : '薄',
        tongueCoatingMoisture: ct.includes('燥') ? '燥' : '润',
        sublingualVeins: '正常',
        comprehensiveAnalysis: `舌质${c}，舌体${s}，苔${ct}。${c === '淡红' ? '提示气血调和，属正常舌象。' : '建议结合其他四诊信息综合判断。'}`,
        possibleSyndromes: syndromesMap[c] || ['需进一步辨证'],
        treatmentSuggestions: '建议咨询专业中医师结合脉诊等信息综合辨证。',
        confidence: 0.25, isSimulated: true,
        disclaimer: '此为离线模拟结果（未连接AI服务），仅供演示参考。'
    };
}
