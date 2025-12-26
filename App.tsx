import React, { useState, useEffect, useMemo } from 'react';
import { Music, RefreshCw, Calculator, TrendingUp, Shield, Zap, Heart, Star } from 'lucide-react';
import { SimulationState, CalculationResult } from './types';
import { DEFAULT_STATE, ATTRIBUTE_OPTIONS, GONGJI_MAX_OPTIONS, CHENGZHANG_MAX_OPTIONS, ADVANCED_NEIDAN_OPTIONS } from './constants';
import { calculateSimulation, analyzeYuanxiao, calculateZizhiLimits } from './utils/calculations';
import { NumberInput } from './components/NumberInput';
import { SelectInput } from './components/SelectInput';
import { Accordion } from './components/Accordion';
import { StatCard } from './components/StatCard';

const STORAGE_KEY = 'mhxy_simulator_v2';

const App: React.FC = () => {
  const [state, setState] = useState<SimulationState>(DEFAULT_STATE);
  const [mounted, setMounted] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with default to ensure new fields are present
        setState(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    setMounted(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, mounted]);

  const handleReset = () => {
    if (window.confirm("确定要重置所有数据吗？")) {
      setState(DEFAULT_STATE);
    }
  };

  const handleBaseChange = (field: keyof typeof state.base, value: number) => {
    setState(prev => ({ ...prev, base: { ...prev.base, [field]: value } }));
  };

  const handleZizhiChange = (field: keyof typeof state.zizhi, value: number) => {
    setState(prev => ({ ...prev, zizhi: { ...prev.zizhi, [field]: value } }));
  };

  const handleYuanxiaoChange = (field: keyof typeof state.yuanxiao, value: number) => {
    const max = field === 'zhenjing' ? 10 : 50;
    const clamped = Math.max(0, Math.min(max, value));
    setState(prev => ({ ...prev, yuanxiao: { ...prev.yuanxiao, [field]: clamped } }));
  };

  const handleEquipmentChange = (slot: keyof typeof state.equipment, field: string, value: any) => {
    setState(prev => ({
      ...prev,
      equipment: {
        ...prev.equipment,
        [slot]: { ...prev.equipment[slot], [field]: value }
      }
    }));
  };

  const handleNeidanChange = (field: keyof typeof state.neidan, value: any) => {
    setState(prev => ({ ...prev, neidan: { ...prev.neidan, [field]: value } }));
  };

  const handleSkillChange = (field: keyof typeof state.skills) => {
    setState(prev => ({ ...prev, skills: { ...prev.skills, [field]: !prev.skills[field] } }));
  };

  const resetYuanxiao = () => {
      setState(prev => ({
          ...prev,
          yuanxiao: {
              gongji: 0, fangyu: 0, tili: 0, fali: 0, sudu: 0, zhenjing: 0
          }
      }))
  }

  // Real-time Calculation
  const result: CalculationResult = useMemo(() => calculateSimulation(state), [state]);
  const zizhiLimits = useMemo(() => calculateZizhiLimits(state.zizhi.gongjiMax), [state.zizhi.gongjiMax]);
  const yuanxiaoAnalysis = useMemo(() => analyzeYuanxiao(state, result.stats, result.currentZizhi), [state, result]);
  
  const is110 = state.base.lingxing === 110;

  if (!mounted) return null;

  return (
    <div className="min-h-screen pb-12 text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
          <div>
             <h1 className="text-2xl font-bold flex items-center gap-2">
                <Calculator className="w-8 h-8" />
                梦幻西游召唤兽模拟器
             </h1>
             <p className="text-blue-100 text-sm mt-1">Based on 抖音 梦幻西游朱砂</p>
          </div>
          <a
            href="https://www.douyin.com/user/MS4wLjABAAAAavaMMkBUud046gMFQlrWLkDTE8f8nX01llj7EZ3og7x0GoU_n1odi15Yq6HQjFS4"
            target="_blank"
            rel="noreferrer"
            className="mt-4 md:mt-0 flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all backdrop-blur-sm border border-white/20"
          >
            <Music className="w-5 h-5" />
            <span>关注朱砂</span>
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Inputs */}
        <div className="lg:col-span-7 space-y-6">
            
            {/* Base Attributes */}
            <Accordion title="基础属性" defaultOpen={true}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <NumberInput label="等级" value={state.base.level} onChange={e => handleBaseChange('level', parseInt(e.target.value))} />
                    <NumberInput label="灵性" value={state.base.lingxing} max={110} onChange={e => handleBaseChange('lingxing', parseInt(e.target.value))} />
                    <div className="col-span-2 md:col-span-2"></div>

                    <NumberInput label="体质" value={state.base.tizhi} onChange={e => handleBaseChange('tizhi', parseInt(e.target.value))} />
                    <NumberInput label="110附加(体)" value={state.base.tizhi110} disabled={!is110} onChange={e => handleBaseChange('tizhi110', parseInt(e.target.value))} />

                    <NumberInput label="法力" value={state.base.fali} onChange={e => handleBaseChange('fali', parseInt(e.target.value))} />
                    <NumberInput label="110附加(法)" value={state.base.fali110} disabled={!is110} onChange={e => handleBaseChange('fali110', parseInt(e.target.value))} />

                    <NumberInput label="力量" value={state.base.liliang} onChange={e => handleBaseChange('liliang', parseInt(e.target.value))} />
                    <NumberInput label="110附加(力)" value={state.base.liliang110} disabled={!is110} onChange={e => handleBaseChange('liliang110', parseInt(e.target.value))} />

                    <NumberInput label="耐力" value={state.base.naili} onChange={e => handleBaseChange('naili', parseInt(e.target.value))} />
                    <NumberInput label="110附加(耐)" value={state.base.naili110} disabled={!is110} onChange={e => handleBaseChange('naili110', parseInt(e.target.value))} />

                    <NumberInput label="敏捷" value={state.base.minjie} onChange={e => handleBaseChange('minjie', parseInt(e.target.value))} />
                    <NumberInput label="110附加(敏)" value={state.base.minjie110} disabled={!is110} onChange={e => handleBaseChange('minjie110', parseInt(e.target.value))} />
                </div>
                <div className={`mt-4 p-3 rounded-md text-center font-bold ${result.distributionPoints < 0 ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                    可分配属性点: {result.distributionPoints}
                    {result.distributionPoints < 0 && <span className="text-xs ml-2">(已超)</span>}
                </div>
            </Accordion>

            {/* Zizhi & Growth */}
            <Accordion title="资质与成长" defaultOpen={true}>
                <div className="grid grid-cols-2 gap-4">
                    <NumberInput label="攻击资质" value={state.zizhi.gongji} onChange={e => handleZizhiChange('gongji', parseInt(e.target.value))} />
                    <SelectInput label="攻资上限" value={state.zizhi.gongjiMax} options={GONGJI_MAX_OPTIONS.map(v => ({ value: v, label: v.toString() }))} onChange={e => handleZizhiChange('gongjiMax', parseInt(e.target.value))} />
                    
                    <NumberInput label="防御资质" value={state.zizhi.fangyu} onChange={e => handleZizhiChange('fangyu', parseInt(e.target.value))} />
                    <div className="flex flex-col justify-center"><span className="text-sm text-gray-500">上限: {zizhiLimits.fangyu}</span></div>

                    <NumberInput label="体力资质" value={state.zizhi.tili} onChange={e => handleZizhiChange('tili', parseInt(e.target.value))} />
                    <div className="flex flex-col justify-center"><span className="text-sm text-gray-500">上限: {zizhiLimits.tili}</span></div>

                    <NumberInput label="法力资质" value={state.zizhi.fali} onChange={e => handleZizhiChange('fali', parseInt(e.target.value))} />
                    <div className="flex flex-col justify-center"><span className="text-sm text-gray-500">上限: {zizhiLimits.fali}</span></div>

                    <NumberInput label="速度资质" value={state.zizhi.sudu} onChange={e => handleZizhiChange('sudu', parseInt(e.target.value))} />
                    <div className="flex flex-col justify-center"><span className="text-sm text-gray-500">上限: {zizhiLimits.sudu}</span></div>

                    <NumberInput label="成长" step={0.001} value={state.zizhi.chengzhang} onChange={e => handleZizhiChange('chengzhang', parseFloat(e.target.value))} />
                    <SelectInput label="成长上限" value={state.zizhi.chengzhangMax} options={CHENGZHANG_MAX_OPTIONS.map(v => ({ value: v, label: v.toString() }))} onChange={e => handleZizhiChange('chengzhangMax', parseFloat(e.target.value))} />
                </div>
            </Accordion>

            {/* Yuanxiao & Zhenjing */}
            <Accordion title="元宵与真经">
                <div className="space-y-4">
                    {[
                        { key: 'gongji', label: '攻击元宵', limit: 50, current: result.currentZizhi.gongji, max: zizhiLimits.gongji },
                        { key: 'fangyu', label: '防御元宵', limit: 50, current: result.currentZizhi.fangyu, max: zizhiLimits.fangyu },
                        { key: 'tili', label: '体力元宵', limit: 50, current: result.currentZizhi.tili, max: zizhiLimits.tili },
                        { key: 'fali', label: '法力元宵', limit: 50, current: result.currentZizhi.fali, max: zizhiLimits.fali },
                        { key: 'sudu', label: '速度元宵', limit: 50, current: result.currentZizhi.sudu, max: zizhiLimits.sudu },
                    ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
                            <div className="flex flex-col">
                                <span className="font-bold text-gray-700">{item.label}</span>
                                <span className="text-xs text-gray-400">{item.current} / {item.max}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <button className="w-8 h-8 rounded bg-gray-200 hover:bg-gray-300 font-bold" onClick={() => handleYuanxiaoChange(item.key as any, state.yuanxiao[item.key as keyof typeof state.yuanxiao] - 1)}>-</button>
                                <span className="w-8 text-center font-mono font-bold text-blue-600">{state.yuanxiao[item.key as keyof typeof state.yuanxiao]}</span>
                                <button className="w-8 h-8 rounded bg-blue-500 text-white hover:bg-blue-600 font-bold" onClick={() => handleYuanxiaoChange(item.key as any, state.yuanxiao[item.key as keyof typeof state.yuanxiao] + 1)}>+</button>
                            </div>
                        </div>
                    ))}
                     <div className="flex items-center justify-between bg-yellow-50 p-3 rounded-md border border-yellow-200">
                         <div className="flex flex-col">
                            <span className="font-bold text-yellow-800">炼兽真经</span>
                            <span className="text-xs text-yellow-600">{result.currentZizhi.chengzhang.toFixed(3)} / {state.zizhi.chengzhangMax}</span>
                        </div>
                         <div className="flex items-center gap-3">
                            <button className="w-8 h-8 rounded bg-yellow-200 hover:bg-yellow-300 font-bold text-yellow-800" onClick={() => handleYuanxiaoChange('zhenjing', state.yuanxiao.zhenjing - 1)}>-</button>
                            <span className="w-8 text-center font-mono font-bold text-yellow-800">{state.yuanxiao.zhenjing}</span>
                            <button className="w-8 h-8 rounded bg-yellow-500 text-white hover:bg-yellow-600 font-bold" onClick={() => handleYuanxiaoChange('zhenjing', state.yuanxiao.zhenjing + 1)}>+</button>
                        </div>
                    </div>
                    
                    <button onClick={resetYuanxiao} className="w-full py-2 bg-orange-100 text-orange-600 rounded-md hover:bg-orange-200 transition-colors text-sm font-semibold">
                        重置元宵/真经
                    </button>

                    {/* Efficiency Table */}
                    <div className="mt-6">
                        <h4 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wide">元宵性价比分析</h4>
                        <div className="overflow-x-auto rounded-lg border border-gray-200">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                                    <tr>
                                        <th className="px-4 py-3">类型</th>
                                        <th className="px-4 py-3">增益</th>
                                        <th className="px-4 py-3">折合属性点</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {yuanxiaoAnalysis.map((row, idx) => (
                                        <tr key={idx} className={row.disabled ? 'opacity-50 bg-gray-50' : 'hover:bg-blue-50'}>
                                            <td className="px-4 py-3 font-medium text-gray-800">{row.type}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex flex-col">
                                                    <span className="font-mono text-blue-600">+{row.propertyIncrease} {row.propertyName}</span>
                                                    <span className="text-xs text-gray-400">资+{row.zizhiIncrease}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 font-bold text-green-600">
                                                {row.disabled ? <span className="text-red-400 font-normal text-xs">{row.disabledReason}</span> : row.equivalentPoints.toFixed(2)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </Accordion>

            {/* Skills */}
            <Accordion title="特殊技能">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <label className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" checked={state.skills.xumi} onChange={() => handleSkillChange('xumi')} />
                        <div className="ml-3">
                            <span className="block font-medium">须弥真言</span>
                            <span className="block text-xs text-gray-500">法伤 + 法力×0.4</span>
                        </div>
                    </label>
                    <label className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" checked={state.skills.jingtai} onChange={() => handleSkillChange('jingtai')} />
                        <div className="ml-3">
                            <span className="block font-medium">净台妙谛</span>
                            <span className="block text-xs text-gray-500">气血 + 体质×成长×2</span>
                        </div>
                    </label>
                    <label className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" checked={state.skills.xinxin} onChange={() => handleSkillChange('xinxin')} />
                        <div className="ml-3">
                            <span className="block font-medium">欣欣向荣</span>
                            <span className="block text-xs text-gray-500">气血 × 1.4</span>
                        </div>
                    </label>
                    <label className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" checked={state.skills.lingshan} onChange={() => handleSkillChange('lingshan')} />
                        <div className="ml-3">
                            <span className="block font-medium">灵山禅语</span>
                            <span className="block text-xs text-gray-500">法防 + 法力×成长</span>
                        </div>
                    </label>
                    <label className="flex items-center p-3 border rounded-md cursor-pointer hover:bg-gray-50">
                        <input type="checkbox" className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500" checked={state.skills.zhutian} onChange={() => handleSkillChange('zhutian')} />
                        <div className="ml-3">
                            <span className="block font-medium">诸天正法</span>
                            <span className="block text-xs text-gray-500">攻+力×成长×0.2 / 防-力×0.2</span>
                        </div>
                    </label>
                </div>
            </Accordion>

            {/* Equipment */}
             <Accordion title="召唤兽装备">
                <div className="space-y-6">
                    {/* Huwan */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold mb-3 flex items-center text-gray-700"><Shield className="w-4 h-4 mr-2"/> 护腕</h4>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                             <SelectInput label="属性 1" options={ATTRIBUTE_OPTIONS} value={state.equipment.huwan.attr1} onChange={e => handleEquipmentChange('huwan', 'attr1', e.target.value)} />
                             <NumberInput label="数值" value={state.equipment.huwan.value1} onChange={e => handleEquipmentChange('huwan', 'value1', parseInt(e.target.value))} />
                             <SelectInput label="属性 2" options={ATTRIBUTE_OPTIONS} value={state.equipment.huwan.attr2} onChange={e => handleEquipmentChange('huwan', 'attr2', e.target.value)} />
                             <NumberInput label="数值" value={state.equipment.huwan.value2} onChange={e => handleEquipmentChange('huwan', 'value2', parseInt(e.target.value))} />
                        </div>
                         <div className="grid grid-cols-2 gap-2 border-t border-gray-200 pt-2">
                            <SelectInput label="灵石类型" options={[{value: 'damage', label: '伤害'}, {value: 'lingli', label: '灵力'}]} value={state.equipment.huwan.stoneType} onChange={e => handleEquipmentChange('huwan', 'stoneType', e.target.value)} />
                            <NumberInput label="段数" max={10} value={state.equipment.huwan.stoneLevel} onChange={e => handleEquipmentChange('huwan', 'stoneLevel', parseInt(e.target.value))} />
                        </div>
                    </div>
                     {/* Xiangquan */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold mb-3 flex items-center text-gray-700"><Zap className="w-4 h-4 mr-2"/> 项圈 (基础速度)</h4>
                        <div className="mb-2">
                            <NumberInput label="基础速度" value={state.equipment.xiangquan.baseValue} onChange={e => handleEquipmentChange('xiangquan', 'baseValue', parseInt(e.target.value))} />
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                             <SelectInput label="属性 1" options={ATTRIBUTE_OPTIONS} value={state.equipment.xiangquan.attr1} onChange={e => handleEquipmentChange('xiangquan', 'attr1', e.target.value)} />
                             <NumberInput label="数值" value={state.equipment.xiangquan.value1} onChange={e => handleEquipmentChange('xiangquan', 'value1', parseInt(e.target.value))} />
                             <SelectInput label="属性 2" options={ATTRIBUTE_OPTIONS} value={state.equipment.xiangquan.attr2} onChange={e => handleEquipmentChange('xiangquan', 'attr2', e.target.value)} />
                             <NumberInput label="数值" value={state.equipment.xiangquan.value2} onChange={e => handleEquipmentChange('xiangquan', 'value2', parseInt(e.target.value))} />
                        </div>
                        <div className="grid grid-cols-2 gap-2 border-t border-gray-200 pt-2">
                            <div className="flex flex-col"><label className="text-sm font-semibold mb-1">灵石类型</label><span className="text-sm p-2 bg-gray-200 rounded">速度灵石</span></div>
                            <NumberInput label="段数" max={10} value={state.equipment.xiangquan.stoneLevel} onChange={e => handleEquipmentChange('xiangquan', 'stoneLevel', parseInt(e.target.value))} />
                        </div>
                    </div>
                    {/* Kaijia */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-bold mb-3 flex items-center text-gray-700"><Heart className="w-4 h-4 mr-2"/> 铠甲 (基础防御)</h4>
                        <div className="mb-2">
                             <NumberInput label="基础防御" value={state.equipment.kaijia.baseValue} onChange={e => handleEquipmentChange('kaijia', 'baseValue', parseInt(e.target.value))} />
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                             <SelectInput label="属性 1" options={ATTRIBUTE_OPTIONS} value={state.equipment.kaijia.attr1} onChange={e => handleEquipmentChange('kaijia', 'attr1', e.target.value)} />
                             <NumberInput label="数值" value={state.equipment.kaijia.value1} onChange={e => handleEquipmentChange('kaijia', 'value1', parseInt(e.target.value))} />
                             <SelectInput label="属性 2" options={ATTRIBUTE_OPTIONS} value={state.equipment.kaijia.attr2} onChange={e => handleEquipmentChange('kaijia', 'attr2', e.target.value)} />
                             <NumberInput label="数值" value={state.equipment.kaijia.value2} onChange={e => handleEquipmentChange('kaijia', 'value2', parseInt(e.target.value))} />
                        </div>
                         <div className="grid grid-cols-2 gap-2 border-t border-gray-200 pt-2">
                            <SelectInput label="灵石类型" options={[{value: 'hp', label: '气血'}, {value: 'defense', label: '防御'}]} value={state.equipment.kaijia.stoneType} onChange={e => handleEquipmentChange('kaijia', 'stoneType', e.target.value)} />
                            <NumberInput label="段数" max={10} value={state.equipment.kaijia.stoneLevel} onChange={e => handleEquipmentChange('kaijia', 'stoneLevel', parseInt(e.target.value))} />
                        </div>
                    </div>
                </div>
            </Accordion>
            
            {/* Neidan */}
            <Accordion title="内丹与坐骑">
                <div className="space-y-4">
                    <NumberInput label="坐骑额外成长" step={0.1} max={1.0} value={state.neidan.zuoqi} onChange={e => handleNeidanChange('zuoqi', parseFloat(e.target.value))} subLabel="影响内丹效果" />
                    
                    <div className="grid grid-cols-2 gap-4">
                        <NumberInput label="迅敏层数" max={5} value={state.neidan.xunmin} onChange={e => handleNeidanChange('xunmin', parseInt(e.target.value))} />
                        <NumberInput label="静岳层数" max={5} value={state.neidan.jingyue} onChange={e => handleNeidanChange('jingyue', parseInt(e.target.value))} />
                        <NumberInput label="矫健层数" max={5} value={state.neidan.jiaoji} onChange={e => handleNeidanChange('jiaoji', parseInt(e.target.value))} />
                        <NumberInput label="灵光层数" max={5} value={state.neidan.lingguang} onChange={e => handleNeidanChange('lingguang', parseInt(e.target.value))} />
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                        <h4 className="font-bold text-purple-800 mb-2">高级内丹</h4>
                         <div className="grid grid-cols-2 gap-4">
                            <SelectInput label="类型" options={ADVANCED_NEIDAN_OPTIONS} value={state.neidan.advancedType} onChange={e => handleNeidanChange('advancedType', e.target.value)} />
                            <NumberInput label="层数" max={5} value={state.neidan.advancedLevel} onChange={e => handleNeidanChange('advancedLevel', parseInt(e.target.value))} />
                         </div>
                    </div>
                </div>
            </Accordion>

            <button onClick={handleReset} className="w-full py-4 bg-gray-200 hover:bg-red-100 hover:text-red-600 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                <RefreshCw className="w-5 h-5" /> 重置所有设置
            </button>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-24 space-y-6">
                
                {/* Main Stats Grid */}
                <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-6 h-6 text-blue-600" />
                        面板属性预览
                    </h2>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                        <StatCard label="气血" value={result.stats.qixue} subLabel="HP" color="bg-red-50" />
                        <StatCard label="魔法" value={result.stats.mofa} subLabel="MP" color="bg-blue-50" />
                        <StatCard label="攻击" value={result.stats.gongji} subLabel="ATK" color="bg-orange-50" />
                        <StatCard label="防御" value={result.stats.fangyu} subLabel="DEF" color="bg-yellow-50" />
                        <StatCard label="速度" value={result.stats.sudu} subLabel="SPD" color="bg-emerald-50" />
                        <StatCard label="法防" value={result.stats.fafang} subLabel="M.DEF" color="bg-indigo-50" />
                    </div>
                    <div className="grid grid-cols-1">
                        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-4 rounded-xl shadow-md text-white flex justify-between items-center">
                            <span className="font-bold text-lg">法术伤害</span>
                            <span className="font-black text-3xl">{result.stats.fashang.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Tianfu Bonus */}
                <div className="bg-white rounded-xl shadow-md p-5 border border-gray-100">
                     <h3 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        天赋符加成
                     </h3>
                     <div className="grid grid-cols-2 gap-2 text-sm">
                         <div className="flex justify-between p-2 bg-gray-50 rounded"><span>气血符</span> <span className="font-bold text-red-500">+{result.tianfu.hp}</span></div>
                         <div className="flex justify-between p-2 bg-gray-50 rounded"><span>灵力符</span> <span className="font-bold text-purple-500">+{result.tianfu.lingli}</span></div>
                         <div className="flex justify-between p-2 bg-gray-50 rounded"><span>攻击符</span> <span className="font-bold text-orange-500">+{result.tianfu.gongji}</span></div>
                         <div className="flex justify-between p-2 bg-gray-50 rounded"><span>防御符</span> <span className="font-bold text-yellow-600">+{result.tianfu.fangyu}</span></div>
                         <div className="flex justify-between p-2 bg-gray-50 rounded col-span-2"><span>速度符</span> <span className="font-bold text-emerald-500">+{result.tianfu.sudu}</span></div>
                     </div>
                     <p className="text-xs text-gray-400 mt-2 p-2 bg-yellow-50 rounded border border-yellow-100">
                         提示: 天赋符不受心得、装备、特性加成影响。
                     </p>
                </div>

            </div>
        </div>
      </main>
    </div>
  );
};

export default App;