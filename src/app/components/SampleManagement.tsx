import { useState } from 'react';
import { Search, Download, Plus, CheckCircle, XCircle, Lock, X, Upload, QrCode, Save } from 'lucide-react';

const sampleData = [
  { id: 'SMP-2026-001', donorId: 'D-10245', type: '血清', location: 'A1-02-05', quality: 'A级', icf: 'active', age: 45, disease: '糖尿病' },
  { id: 'SMP-2026-002', donorId: 'D-10246', type: '组织', location: 'B2-03-12', quality: 'A级', icf: 'active', age: 52, disease: '肺癌' },
  { id: 'SMP-2026-003', donorId: 'D-10247', type: '血浆', location: 'A1-01-08', quality: 'B级', icf: 'revoked', age: 38, disease: '高血压' },
  { id: 'SMP-2026-004', donorId: 'D-10248', type: '尿液', location: 'C3-05-20', quality: 'A级', icf: 'locked', age: 61, disease: '肾病' },
  { id: 'SMP-2026-005', donorId: 'D-10249', type: 'DNA', location: 'A1-02-15', quality: 'A级', icf: 'active', age: 29, disease: '遗传病' },
  { id: 'SMP-2026-006', donorId: 'D-10250', type: '血清', location: 'B2-04-03', quality: 'A级', icf: 'active', age: 47, disease: '肝炎' },
  { id: 'SMP-2026-007', donorId: 'D-10251', type: '组织', location: 'A1-03-09', quality: 'B级', icf: 'active', age: 55, disease: '乳腺癌' },
  { id: 'SMP-2026-008', donorId: 'D-10252', type: '血清', location: 'C3-02-14', quality: 'A级', icf: 'revoked', age: 41, disease: '糖尿病' },
];

const sampleTypes = ['血清', '血浆', '全血', '组织', '尿液', 'DNA', 'RNA', '细胞'];
const storageConditions = ['-80℃', '-20℃', '4℃', '常温'];

const generateStorageGrid = () => {
  const grid = [];
  for (let i = 0; i < 9; i++) {
    const row = [];
    for (let j = 0; j < 9; j++) {
      const occupied = Math.random() > 0.4;
      row.push({ occupied, id: `${i}-${j}` });
    }
    grid.push(row);
  }
  return grid;
};

export default function SampleManagement() {
  const [selectedSamples, setSelectedSamples] = useState<string[]>([]);
  const [storageGrid] = useState(generateStorageGrid());
  const [selectedCell, setSelectedCell] = useState<string | null>(null);
  const [showInboundForm, setShowInboundForm] = useState(false);
  const [newSamples, setNewSamples] = useState([
    { donorId: '', sampleType: '血清', volume: '', collectionDate: '', storage: '-80℃' }
  ]);

  const toggleSample = (id: string) => {
    setSelectedSamples(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const addSampleRow = () => {
    setNewSamples([...newSamples, { donorId: '', sampleType: '血清', volume: '', collectionDate: '', storage: '-80℃' }]);
  };

  const removeSampleRow = (index: number) => {
    setNewSamples(newSamples.filter((_, i) => i !== index));
  };

  const handleCreateInbound = () => {
    // 这里可以添加保存逻辑
    console.log('创建入库单', newSamples);
    setShowInboundForm(false);
    // 重置表单
    setNewSamples([{ donorId: '', sampleType: '血清', volume: '', collectionDate: '', storage: '-80℃' }]);
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">样本全生命周期管理</h1>
        <p className="text-gray-600">样本检索、查询与库存管理</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
        <h3 className="mb-4">复合查询条件</h3>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className="block text-sm mb-2 text-gray-700">课题名称</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>全部课题</option>
              <option>糖尿病研究</option>
              <option>肿瘤标志物研究</option>
              <option>心血管疾病研究</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">样本类型</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>全部类型</option>
              <option>血清</option>
              <option>血浆</option>
              <option>组织</option>
              <option>尿液</option>
              <option>DNA</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">年龄范围</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>不限</option>
              <option>0-18岁</option>
              <option>18-40岁</option>
              <option>40-60岁</option>
              <option>60岁以上</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">ICF授权状态</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>全部状态</option>
              <option>已授权</option>
              <option>已撤销</option>
              <option>已锁定</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">疾病类型</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>全部疾病</option>
              <option>糖尿病</option>
              <option>高血压</option>
              <option>肿瘤</option>
              <option>肾病</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2 text-gray-700">质控等级</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>全部等级</option>
              <option>A级</option>
              <option>B级</option>
              <option>C级</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-sm mb-2 text-gray-700">样本编号/供体ID</label>
            <div className="relative">
              <input
                type="text"
                placeholder="搜索样本编号或供体ID"
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            查询
          </button>
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            重置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <h3>样本列表</h3>
                <span className="text-sm text-gray-500">({sampleData.length} 条记录)</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowInboundForm(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  创建入库单
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  一键导出
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <input type="checkbox" className="w-4 h-4" />
                    </th>
                    <th className="px-4 py-3 text-left text-sm">样本编号</th>
                    <th className="px-4 py-3 text-left text-sm">供体ID</th>
                    <th className="px-4 py-3 text-left text-sm">样本类型</th>
                    <th className="px-4 py-3 text-left text-sm">存储位点</th>
                    <th className="px-4 py-3 text-left text-sm">质控等级</th>
                    <th className="px-4 py-3 text-left text-sm">ICF状态</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleData.map((sample) => (
                    <tr key={sample.id} className="border-t border-gray-100 hover:bg-gray-50 cursor-pointer">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          className="w-4 h-4"
                          checked={selectedSamples.includes(sample.id)}
                          onChange={() => toggleSample(sample.id)}
                        />
                      </td>
                      <td className="px-4 py-3 text-sm text-blue-600">{sample.id}</td>
                      <td className="px-4 py-3 text-sm">{sample.donorId}</td>
                      <td className="px-4 py-3 text-sm">{sample.type}</td>
                      <td className="px-4 py-3 text-sm font-mono">{sample.location}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          sample.quality === 'A级' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {sample.quality}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {sample.icf === 'active' && <CheckCircle className="w-4 h-4 text-green-600" />}
                          {sample.icf === 'revoked' && <XCircle className="w-4 h-4 text-red-600" />}
                          {sample.icf === 'locked' && <Lock className="w-4 h-4 text-gray-600" />}
                          <span className="text-sm">
                            {sample.icf === 'active' && '已授权'}
                            {sample.icf === 'revoked' && '已撤销'}
                            {sample.icf === 'locked' && '已锁定'}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">冰箱物理位点视图</h3>
          <div className="mb-4">
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>超低温冰箱 A1</option>
              <option>超低温冰箱 B2</option>
              <option>超低温冰箱 C3</option>
            </select>
          </div>
          <div className="grid grid-cols-9 gap-1 p-2 bg-gray-50 rounded-lg">
            {storageGrid.map((row, i) => (
              row.map((cell, j) => (
                <div
                  key={cell.id}
                  onClick={() => setSelectedCell(cell.id)}
                  className={`aspect-square rounded cursor-pointer transition-all ${
                    cell.occupied
                      ? 'bg-blue-500 hover:bg-blue-600'
                      : 'bg-white border-2 border-gray-200 hover:border-blue-400'
                  } ${selectedCell === cell.id ? 'ring-2 ring-blue-600 ring-offset-2' : ''}`}
                  title={cell.occupied ? `位置 ${i+1}-${j+1}: 已占用` : `位置 ${i+1}-${j+1}: 空余`}
                />
              ))
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span>已占用</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white border-2 border-gray-200 rounded"></div>
              <span>空余</span>
            </div>
          </div>
          {selectedCell && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium mb-2">位置详情</h4>
              <p className="text-sm text-gray-600">位置编号: {selectedCell}</p>
              <p className="text-sm text-gray-600">状态: {storageGrid[parseInt(selectedCell.split('-')[0])][parseInt(selectedCell.split('-')[1])].occupied ? '已占用' : '空余'}</p>
            </div>
          )}
        </div>
      </div>

      {/* 创建入库单弹窗 */}
      {showInboundForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Plus className="w-6 h-6 text-blue-600" />
                <div>
                  <h2 className="text-xl font-semibold">创建入库单</h2>
                  <p className="text-sm text-gray-500">新建样本入库申请</p>
                </div>
              </div>
              <button
                onClick={() => setShowInboundForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* 基本信息 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4">基本信息</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">入库日期 *</label>
                    <input
                      type="date"
                      defaultValue="2026-05-12"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">所属课题 *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>请选择课题</option>
                      <option>糖尿病标志物研究</option>
                      <option>肿瘤免疫治疗研究</option>
                      <option>心血管疾病研究</option>
                      <option>COVID-19后遗症研究</option>
                      <option>阿尔茨海默病早期诊断</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">操作人员 *</label>
                    <input
                      type="text"
                      defaultValue="李研究员"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="col-span-3">
                    <label className="block text-sm mb-2 text-gray-700">备注</label>
                    <textarea
                      placeholder="请输入入库备注信息..."
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* 样本明细 */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">样本明细</h3>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm">
                      <Upload className="w-4 h-4" />
                      批量导入
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm">
                      <QrCode className="w-4 h-4" />
                      扫码录入
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm w-12">序号</th>
                        <th className="px-4 py-3 text-left text-sm">供体ID *</th>
                        <th className="px-4 py-3 text-left text-sm">样本类型 *</th>
                        <th className="px-4 py-3 text-left text-sm">样本量(ml) *</th>
                        <th className="px-4 py-3 text-left text-sm">采集日期 *</th>
                        <th className="px-4 py-3 text-left text-sm">存储条件 *</th>
                        <th className="px-4 py-3 text-left text-sm w-20">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {newSamples.map((sample, idx) => (
                        <tr key={idx} className="border-t border-gray-100">
                          <td className="px-4 py-3 text-sm text-center text-gray-600">{idx + 1}</td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              placeholder="D-10XXX"
                              value={sample.donorId}
                              onChange={(e) => {
                                const updated = [...newSamples];
                                updated[idx].donorId = e.target.value;
                                setNewSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={sample.sampleType}
                              onChange={(e) => {
                                const updated = [...newSamples];
                                updated[idx].sampleType = e.target.value;
                                setNewSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                            >
                              {sampleTypes.map(type => <option key={type}>{type}</option>)}
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              placeholder="5.0"
                              value={sample.volume}
                              onChange={(e) => {
                                const updated = [...newSamples];
                                updated[idx].volume = e.target.value;
                                setNewSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="date"
                              value={sample.collectionDate}
                              onChange={(e) => {
                                const updated = [...newSamples];
                                updated[idx].collectionDate = e.target.value;
                                setNewSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={sample.storage}
                              onChange={(e) => {
                                const updated = [...newSamples];
                                updated[idx].storage = e.target.value;
                                setNewSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                            >
                              {storageConditions.map(cond => <option key={cond}>{cond}</option>)}
                            </select>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {newSamples.length > 1 && (
                              <button
                                onClick={() => removeSampleRow(idx)}
                                className="text-red-600 hover:text-red-700 text-sm"
                              >
                                删除
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <button
                  onClick={addSampleRow}
                  className="mt-3 px-4 py-2 border border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm text-gray-600 w-full"
                >
                  + 添加样本行
                </button>
              </div>

              {/* 质检信息 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4">质检信息</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">外观检查</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">温度记录</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">标签核对</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">数量核对</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={handleCreateInbound}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  保存入库单
                </button>
                <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  保存并打印
                </button>
                <button
                  onClick={() => setShowInboundForm(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ml-auto"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
