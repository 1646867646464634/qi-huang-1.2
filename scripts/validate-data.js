/**
 * 岐黄·辅助诊疗系统 — 数据完整性校验脚本
 * 运行：node scripts/validate-data.js
 * 校验项：
 *   1. 中药库 / 方剂库 ID 连续且唯一
 *   2. 名称无重复
 *   3. herbCategories / formulaCategories 分类索引引用完整
 *   4. 主数组 category/subcategory 均为分类索引键
 *   5. 证候库推荐方剂引用全部指向方剂库真实存在的方剂
 *   6. 方剂组成药名与中药库匹配率（仅提示，不阻断）
 */
const path = require('path');
const fs = require('fs');

const base = path.join(__dirname, '..', 'js', 'data');
const { herbsDatabase, herbCategories } = require(path.join(base, 'herbs-database.js'));
const { formulasDatabase, formulaCategories } = require(path.join(base, 'formulas-database.js'));

let errors = [];

// ---------- 1. 中药库 ID 连续且唯一 ----------
const herbIds = herbsDatabase.map(h => h.id);
if (new Set(herbIds).size !== herbIds.length) {
    const dup = herbIds.filter((id, i) => herbIds.indexOf(id) !== i);
    errors.push(`中药库存在重复 ID: ${[...new Set(dup)].join(', ')}`);
}
for (let i = 1; i <= herbsDatabase.length; i++) {
    const expect = 'herb_' + String(i).padStart(3, '0');
    if (herbIds[i - 1] !== expect) { errors.push(`中药库 ID 不连续：第${i}个应为 ${expect}，实际 ${herbIds[i-1]}`); break; }
}
const herbNames = herbsDatabase.map(h => h.name);
const herbNameDup = herbNames.filter((n, i) => herbNames.indexOf(n) !== i);
if (herbNameDup.length) errors.push(`中药库存在重名: ${[...new Set(herbNameDup)].join(', ')}`);

// ---------- 2. 方剂库 ID 连续且唯一 ----------
const formulaIds = formulasDatabase.map(f => f.id);
if (new Set(formulaIds).size !== formulaIds.length) {
    const dup = formulaIds.filter((id, i) => formulaIds.indexOf(id) !== i);
    errors.push(`方剂库存在重复 ID: ${[...new Set(dup)].join(', ')}`);
}
for (let i = 1; i <= formulasDatabase.length; i++) {
    const expect = 'formula_' + String(i).padStart(3, '0');
    if (formulaIds[i - 1] !== expect) { errors.push(`方剂库 ID 不连续：第${i}个应为 ${expect}，实际 ${formulaIds[i-1]}`); break; }
}
const formulaNames = formulasDatabase.map(f => f.name);
const formulaNameDup = formulaNames.filter((n, i) => formulaNames.indexOf(n) !== i);
if (formulaNameDup.length) errors.push(`方剂库存在重名: ${[...new Set(formulaNameDup)].join(', ')}`);

// ---------- 3. 分类索引引用完整性 ----------
function checkIndex(index, mainIds, label) {
    Object.entries(index).forEach(([cat, subs]) => {
        Object.entries(subs).forEach(([sub, items]) => {
            items.forEach(item => {
                const id = typeof item === 'string' ? item : item.id;
                if (!mainIds.has(id)) errors.push(`${label} 索引[${cat}][${sub}] 引用不存在的 ${id}`);
            });
        });
    });
}
checkIndex(herbCategories, new Set(herbIds), 'herbCategories');
checkIndex(formulaCategories, new Set(formulaIds), 'formulaCategories');

// ---------- 4. 主数组 category 均为索引键 ----------
herbsDatabase.forEach(h => {
    if (!herbCategories[h.category]) errors.push(`中药 ${h.id}(${h.name}) 的 category「${h.category}」不在分类索引中`);
    else if (!herbCategories[h.category][h.subcategory]) errors.push(`中药 ${h.id}(${h.name}) 的 subcategory「${h.subcategory}」不在索引[${h.category}]中`);
});
formulasDatabase.forEach(f => {
    if (!formulaCategories[f.category]) errors.push(`方剂 ${f.id}(${f.name}) 的 category「${f.category}」不在分类索引中`);
    else if (!formulaCategories[f.category][f.subcategory]) errors.push(`方剂 ${f.id}(${f.name}) 的 subcategory「${f.subcategory}」不在索引[${f.category}]中`);
});

// ---------- 5. 证候库推荐方剂引用完整性 ----------
const formulaNameToId = {};
formulasDatabase.forEach(f => { formulaNameToId[f.name] = f.id; });
formulaNameToId['金匮肾气丸'] = 'formula_035'; // 教材异名等价方
let syndromeRefTotal = 0, syndromeRefBad = 0;
const syndromeSrc = fs.readFileSync(path.join(base, 'syndromes-database.js'), 'utf8');
syndromeSrc.split('\n').forEach(line => {
    const m = line.match(/id:\s*"formula_(\d+)",\s*name:\s*"([^"]+)"/);
    if (!m) return;
    syndromeRefTotal++;
    const id = 'formula_' + m[1];
    const name = m[2];
    const correctId = formulaNameToId[name] || (name.includes('肾气丸') && id === 'formula_035' ? 'formula_035' : null);
    if (correctId !== id) { syndromeRefBad++; errors.push(`证候库引用错位：${id} 标注「${name}」应为 ${correctId || '未收录'}`); }
});
if (syndromeRefBad === 0) console.log(`✅ 证候库 ${syndromeRefTotal} 处方剂引用全部有效`);

// ---------- 6. 组成药名匹配率（仅提示） ----------
const herbNameSet = new Set(herbNames);
let totalComp = 0, matchedComp = 0;
formulasDatabase.forEach(f => {
    (f.composition || []).forEach(c => {
        totalComp++;
        const plain = c.herbName.replace(/^(炙|炒|煅|生|制|焦|蜜炙|盐|醋|酒|姜|水飞)/, '');
        if (herbNameSet.has(c.herbName) || herbNameSet.has(plain)) matchedComp++;
    });
});
const rate = ((matchedComp / totalComp) * 100).toFixed(1);

// ---------- 输出 ----------
console.log('========== 岐黄数据完整性校验 ==========');
console.log(`中药库：${herbIds.length} 味 | 方剂库：${formulaIds.length} 首 | 证候库引用：${syndromeRefTotal} 处`);
console.log('----------------------------------------');
if (errors.length) {
    console.log(`❌ 发现 ${errors.length} 项错误：`);
    errors.forEach(e => console.log('  - ' + e));
} else {
    console.log('✅ ID 连续唯一、无重名、分类索引引用完整、证候库引用全部有效');
}
console.log(`ℹ️ 方剂组成药名与中药库匹配率：${rate}%（炮制品/未收录药属正常现象）`);
console.log('========================================');
process.exit(errors.length ? 1 : 0);
