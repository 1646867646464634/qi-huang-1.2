// ===== 岐黄·辅助诊疗系统 - 全局常量 =====
const CONSTANTS = {
    APP_NAME: '岐黄·辅助诊疗系统',
    APP_VERSION: '1.0.0',
    
    // 体质类型
    CONSTITUTION_TYPES: [
        '平和质', '气虚质', '阳虚质', '阴虚质',
        '痰湿质', '湿热质', '血瘀质', '气郁质', '特禀质'
    ],
    
    // 问题选项
    QUESTION_OPTIONS: [
        { value: 1, label: '没有' },
        { value: 2, label: '很少' },
        { value: 3, label: '有时' },
        { value: 4, label: '经常' },
        { value: 5, label: '总是' }
    ],
    
    // 评分阈值
    SCORING: {
        BALANCED_THRESHOLD: 60,     // 平和质判定阈值
        BIASED_THRESHOLD: 40,       // 偏颇体质判定阈值
        TENDENCY_THRESHOLD: 30      // 倾向阈值
    },
    
    // 舌诊API
    TONGUE_API: '/api/tongue-analysis',
    
    // Storage键
    STORAGE_KEYS: {
        QUESTIONNAIRE: 'tcm_questionnaire',
        CONSTITUTION_RESULT: 'tcm_constitution_result'
    }
};
