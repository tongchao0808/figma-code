import { useState } from 'react';
import { Plus, Upload, Save, QrCode, Calendar, User, X, CheckCircle, Package, FileText } from 'lucide-react';

const sampleTypes = ['血清', '血浆', '全血', '组织', '尿液', 'DNA', 'RNA', '细胞'];
const storageConditions = ['-80℃', '-20℃', '4℃', '常温'];

interface InboundRecord {
  id: string;
  date: string;
  operator: string;
  project: string;
  sampleCount: number;
  status: 'completed' | 'in_progress';
  samples?: Array<{
    sampleId: string;
    donorId: string;
    sampleType: string;
    volume: string;
    collectionDate: string;
    storage: string;
    position?: string;
    quality?: string;
  }>;
  qualityCheck?: {
    checker: string;
    checkDate: string;
    qualified: number;
    unqualified: number;
    notes: string;
  };
  logs?: Array<{
    time: string;
    action: string;
    user: string;
  }>;
}

export default function SampleInbound() {
  const [inboundRecords, setInboundRecords] = useState<InboundRecord[]>([
    {
      id: 'IN-2026-001',
      date: '2026-05-06',
      operator: '张技师',
      project: '糖尿病研究',
      sampleCount: 120,
      status: 'completed',
      samples: [
        { sampleId: 'S-2026-10001', donorId: 'D-10254', sampleType: '血清', volume: '5.0ml', collectionDate: '2026-05-06', storage: '-80℃', position: 'A1-01-05', quality: '合格' },
        { sampleId: 'S-2026-10002', donorId: 'D-10255', sampleType: '血浆', volume: '4.5ml', collectionDate: '2026-05-06', storage: '-80℃', position: 'A1-01-06', quality: '合格' },
        { sampleId: 'S-2026-10003', donorId: 'D-10256', sampleType: '血清', volume: '5.2ml', collectionDate: '2026-05-06', storage: '-80℃', position: 'A1-01-07', quality: '合格' },
      ],
      qualityCheck: {
        checker: '李质检',
        checkDate: '2026-05-06 14:30',
        qualified: 118,
        unqualified: 2,
        notes: '2个样本因溶血不合格，已做销毁处理'
      },
      logs: [
        { time: '2026-05-06 09:00', action: '创建入库单', user: '张技师' },
        { time: '2026-05-06 11:30', action: '样本登记完成', user: '张技师' },
        { time: '2026-05-06 14:30', action: '质检完成', user: '李质检' },
        { time: '2026-05-06 15:00', action: '入库完成', user: '张技师' },
      ]
    },
    {
      id: 'IN-2026-002',
      date: '2026-05-05',
      operator: '李研究员',
      project: '肿瘤标志物研究',
      sampleCount: 85,
      status: 'completed',
      samples: [
        { sampleId: 'S-2026-09916', donorId: 'D-10180', sampleType: '组织', volume: '2.0g', collectionDate: '2026-05-05', storage: '-80℃', position: 'B2-03-12', quality: '合格' },
        { sampleId: 'S-2026-09917', donorId: 'D-10181', sampleType: '血清', volume: '4.8ml', collectionDate: '2026-05-05', storage: '-80℃', position: 'A1-02-08', quality: '合格' },
      ],
      qualityCheck: {
        checker: '王质检',
        checkDate: '2026-05-05 16:00',
        qualified: 85,
        unqualified: 0,
        notes: '全部合格'
      },
      logs: [
        { time: '2026-05-05 08:30', action: '创建入库单', user: '李研究员' },
        { time: '2026-05-05 13:00', action: '样本登记完成', user: '李研究员' },
        { time: '2026-05-05 16:00', action: '质检完成', user: '王质检' },
        { time: '2026-05-05 16:30', action: '入库完成', user: '李研究员' },
      ]
    },
    {
      id: 'IN-2026-003',
      date: '2026-05-04',
      operator: '王医生',
      project: '心血管疾病研究',
      sampleCount: 60,
      status: 'in_progress',
      samples: [
        { sampleId: 'S-2026-09856', donorId: 'D-10120', sampleType: 'DNA', volume: '200μl', collectionDate: '2026-05-04', storage: '-20℃', position: 'C3-01-02', quality: '待检' },
        { sampleId: 'S-2026-09857', donorId: 'D-10121', sampleType: 'RNA', volume: '150μl', collectionDate: '2026-05-04', storage: '-80℃', position: 'C3-01-03', quality: '待检' },
      ],
      logs: [
        { time: '2026-05-04 10:00', action: '创建入库单', user: '王医生' },
        { time: '2026-05-04 14:00', action: '样本登记中', user: '王医生' },
      ]
    },
  ]);

  const [showNewInbound, setShowNewInbound] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<InboundRecord | null>(null);
  const [newSamples, setNewSamples] = useState([
    { donorId: '', sampleType: '血清', volume: '', collectionDate: '', storage: '-80℃' }
  ]);

  const addSampleRow = () => {
    setNewSamples([...newSamples, { donorId: '', sampleType: '血清', volume: '', collectionDate: '', storage: '-80℃' }]);
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">样本入库管理</h1>
          <p className="text-gray-600">样本接收、登记与入库操作</p>
        </div>
        <button
          onClick={() => setShowNewInbound(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          创建入库单
        </button>
      </div>

      {showNewInbound && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
          <h3 className="mb-4 text-lg">新建入库单</h3>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm mb-2 text-gray-700">入库日期</label>
              <input
                type="date"
                defaultValue="2026-05-11"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">所属课题</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>糖尿病研究</option>
                <option>肿瘤标志物研究</option>
                <option>心血管疾病研究</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">操作人员</label>
              <input
                type="text"
                defaultValue="李研究员"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium">样本明细</h4>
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
                    <th className="px-4 py-3 text-left text-sm">序号</th>
                    <th className="px-4 py-3 text-left text-sm">供体ID</th>
                    <th className="px-4 py-3 text-left text-sm">样本类型</th>
                    <th className="px-4 py-3 text-left text-sm">样本量(ml)</th>
                    <th className="px-4 py-3 text-left text-sm">采集日期</th>
                    <th className="px-4 py-3 text-left text-sm">存储条件</th>
                    <th className="px-4 py-3 text-left text-sm">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {newSamples.map((sample, idx) => (
                    <tr key={idx} className="border-t border-gray-100">
                      <td className="px-4 py-3 text-sm">{idx + 1}</td>
                      <td className="px-4 py-3">
                        <input
                          type="text"
                          placeholder="D-10XXX"
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <select className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm">
                          {sampleTypes.map(type => <option key={type}>{type}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          placeholder="5.0"
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="date"
                          className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <select className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm">
                          {storageConditions.map(cond => <option key={cond}>{cond}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button className="text-red-600 hover:text-red-700 text-sm">删除</button>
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

          <div className="flex gap-3">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
              <Save className="w-4 h-4" />
              保存入库单
            </button>
            <button
              onClick={() => setShowNewInbound(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-200">
          <h3>入库记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">入库单号</th>
                <th className="px-4 py-3 text-left text-sm">入库日期</th>
                <th className="px-4 py-3 text-left text-sm">操作人员</th>
                <th className="px-4 py-3 text-left text-sm">所属课题</th>
                <th className="px-4 py-3 text-left text-sm">样本数量</th>
                <th className="px-4 py-3 text-left text-sm">状态</th>
                <th className="px-4 py-3 text-left text-sm">操作</th>
              </tr>
            </thead>
            <tbody>
              {inboundRecords.map((record) => (
                <tr key={record.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-blue-600">{record.id}</td>
                  <td className="px-4 py-3 text-sm">{record.date}</td>
                  <td className="px-4 py-3 text-sm">{record.operator}</td>
                  <td className="px-4 py-3 text-sm">{record.project}</td>
                  <td className="px-4 py-3 text-sm">{record.sampleCount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      record.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {record.status === 'completed' ? '已完成' : '进行中'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="text-blue-600 hover:text-blue-700 mr-3"
                    >
                      查看
                    </button>
                    <button className="text-gray-600 hover:text-gray-700">打印</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Package className="w-6 h-6 text-blue-600" />
                <div>
                  <h2 className="text-xl">入库单详情</h2>
                  <p className="text-sm text-gray-500">{selectedRecord.id}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-sm text-gray-600 mb-3">基本信息</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">入库单号：</span>
                      <span className="font-medium">{selectedRecord.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">入库日期：</span>
                      <span className="font-medium">{selectedRecord.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">操作人员：</span>
                      <span className="font-medium">{selectedRecord.operator}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">所属课题：</span>
                      <span className="font-medium">{selectedRecord.project}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">样本总数：</span>
                      <span className="font-medium text-blue-600">{selectedRecord.sampleCount}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">状态：</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        selectedRecord.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {selectedRecord.status === 'completed' ? '已完成' : '进行中'}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedRecord.qualityCheck && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-sm text-gray-600 mb-3">质检信息</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">质检员：</span>
                        <span className="font-medium">{selectedRecord.qualityCheck.checker}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">质检时间：</span>
                        <span className="font-medium">{selectedRecord.qualityCheck.checkDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">合格数量：</span>
                        <span className="font-medium text-green-600">{selectedRecord.qualityCheck.qualified}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">不合格数量：</span>
                        <span className="font-medium text-red-600">{selectedRecord.qualityCheck.unqualified}</span>
                      </div>
                      <div className="pt-2 border-t border-gray-200">
                        <div className="text-gray-600 mb-1">备注：</div>
                        <div className="text-gray-800">{selectedRecord.qualityCheck.notes}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h3 className="mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  样本明细
                </h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs">样本编号</th>
                          <th className="px-4 py-3 text-left text-xs">供体ID</th>
                          <th className="px-4 py-3 text-left text-xs">样本类型</th>
                          <th className="px-4 py-3 text-left text-xs">样本量</th>
                          <th className="px-4 py-3 text-left text-xs">采集日期</th>
                          <th className="px-4 py-3 text-left text-xs">存储条件</th>
                          <th className="px-4 py-3 text-left text-xs">存储位置</th>
                          <th className="px-4 py-3 text-left text-xs">质量状态</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedRecord.samples?.map((sample, idx) => (
                          <tr key={idx} className="border-t border-gray-100">
                            <td className="px-4 py-3 text-blue-600">{sample.sampleId}</td>
                            <td className="px-4 py-3">{sample.donorId}</td>
                            <td className="px-4 py-3">{sample.sampleType}</td>
                            <td className="px-4 py-3">{sample.volume}</td>
                            <td className="px-4 py-3">{sample.collectionDate}</td>
                            <td className="px-4 py-3">{sample.storage}</td>
                            <td className="px-4 py-3 text-purple-600">{sample.position || '-'}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                sample.quality === '合格' ? 'bg-green-100 text-green-700' :
                                sample.quality === '不合格' ? 'bg-red-100 text-red-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {sample.quality}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {selectedRecord.logs && selectedRecord.logs.length > 0 && (
                <div>
                  <h3 className="mb-3">操作日志</h3>
                  <div className="border border-gray-200 rounded-lg">
                    {selectedRecord.logs.map((log, idx) => (
                      <div
                        key={idx}
                        className={`px-4 py-3 flex items-start gap-3 ${
                          idx !== selectedRecord.logs!.length - 1 ? 'border-b border-gray-100' : ''
                        }`}
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{log.action}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            {log.time} · {log.user}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                关闭
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                打印入库单
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
