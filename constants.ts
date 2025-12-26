export const ATTRIBUTE_OPTIONS = [
    { value: 'damage', label: '伤害' },
    { value: 'hp', label: '气血' },
    { value: 'magic', label: '魔法' },
    { value: 'lingli', label: '灵力' },
    { value: 'tizhi', label: '体质' },
    { value: 'fali', label: '法力' },
    { value: 'liliang', label: '力量' },
    { value: 'naili', label: '耐力' },
    { value: 'minjie', label: '敏捷' },
];

export const GONGJI_MAX_OPTIONS = [1550, 1600, 1650];

export const CHENGZHANG_MAX_OPTIONS = [1.184, 1.236, 1.266, 1.277, 1.287, 1.297, 1.3];

export const ADVANCED_NEIDAN_OPTIONS = [
    { value: 'none', label: '其他' },
    { value: 'xuanwu', label: '玄武躯 (气血)' },
    { value: 'longzhou', label: '龙胄铠 (防御)' },
    { value: 'zhuque', label: '朱雀甲 (法防, 减防御)' },
];

export const DEFAULT_STATE: any = {
    base: {
        level: 180,
        lingxing: 0,
        tizhi: 0,
        fali: 0,
        liliang: 0,
        naili: 0,
        minjie: 0,
        tizhi110: 0,
        fali110: 0,
        liliang110: 0,
        naili110: 0,
        minjie110: 0,
    },
    zizhi: {
        gongji: 1400,
        gongjiMax: 1550,
        fangyu: 1400,
        tili: 4500,
        fali: 2500,
        sudu: 1400,
        chengzhang: 1.25,
        chengzhangMax: 1.266,
    },
    yuanxiao: {
        gongji: 0,
        fangyu: 0,
        tili: 0,
        fali: 0,
        sudu: 0,
        zhenjing: 0,
    },
    equipment: {
        huwan: { attr1: 'damage', value1: 0, attr2: 'hp', value2: 0, stoneType: 'damage', stoneLevel: 0 },
        xiangquan: { baseValue: 0, attr1: 'damage', value1: 0, attr2: 'hp', value2: 0, stoneType: 'speed', stoneLevel: 0 },
        kaijia: { baseValue: 0, attr1: 'damage', value1: 0, attr2: 'hp', value2: 0, stoneType: 'hp', stoneLevel: 0 },
    },
    neidan: {
        zuoqi: 1.0,
        xunmin: 0,
        jingyue: 0,
        jiaoji: 0,
        lingguang: 0,
        advancedType: 'none',
        advancedLevel: 0,
    },
    skills: {
        xumi: false,
        jingtai: false,
        xinxin: false,
        lingshan: false,
        zhutian: false,
    },
};