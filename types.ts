export interface BaseAttributes {
  level: number;
  lingxing: number; // 0-110
  tizhi: number;
  fali: number;
  liliang: number;
  naili: number;
  minjie: number;
  // 110 Extra attributes
  tizhi110: number;
  fali110: number;
  liliang110: number;
  naili110: number;
  minjie110: number;
}

export interface ZizhiData {
  gongji: number;
  gongjiMax: number;
  fangyu: number;
  tili: number;
  fali: number;
  sudu: number;
  chengzhang: number;
  chengzhangMax: number;
}

export interface YuanxiaoData {
  gongji: number;
  fangyu: number;
  tili: number;
  fali: number;
  sudu: number;
  zhenjing: number;
}

export interface EquipmentPiece {
  attr1: string;
  value1: number;
  attr2: string;
  value2: number;
  stoneType: string;
  stoneLevel: number;
  baseValue?: number; // Defense for Armor, Speed for Collar
}

export interface EquipmentData {
  huwan: EquipmentPiece;
  xiangquan: EquipmentPiece;
  kaijia: EquipmentPiece;
}

export interface NeidanData {
  zuoqi: number; // 0 - 1.0
  xunmin: number; // 0-5
  jingyue: number; // 0-5
  jiaoji: number; // 0-5
  lingguang: number; // 0-5
  advancedType: 'none' | 'xuanwu' | 'longzhou' | 'zhuque';
  advancedLevel: number; // 0-5
}

export interface SpecialSkills {
  xumi: boolean;
  jingtai: boolean;
  xinxin: boolean;
  lingshan: boolean;
  zhutian: boolean;
}

export interface SimulationState {
  base: BaseAttributes;
  zizhi: ZizhiData;
  yuanxiao: YuanxiaoData;
  equipment: EquipmentData;
  neidan: NeidanData;
  skills: SpecialSkills;
}

export interface CalculatedStats {
  qixue: number;
  mofa: number;
  gongji: number;
  fangyu: number;
  sudu: number;
  fashang: number;
  fafang: number;
}

export interface CalculationResult {
  stats: CalculatedStats;
  tianfu: {
    hp: number;
    lingli: number;
    gongji: number;
    fangyu: number;
    sudu: number;
  };
  effects: {
    equipment: string[];
    neidan: string[];
    skills: string[];
    yuanxiao: string[];
  };
  distributionPoints: number;
  currentZizhi: {
    gongji: number;
    fangyu: number;
    tili: number;
    fali: number;
    sudu: number;
    chengzhang: number;
  };
}

export interface YuanxiaoAnalysisItem {
  type: string;
  currentZizhi: number;
  yuanxiaoCount: number;
  finalZizhi: number;
  zizhiIncrease: number;
  propertyIncrease: number;
  propertyName: string;
  equivalentPoints: number;
  disabled: boolean;
  disabledReason?: string;
}
