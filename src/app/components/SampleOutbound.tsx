import { useState } from 'react';
import { PackageMinus, Search, Calendar, AlertCircle, X, CheckCircle, Package, FileText, Clock } from 'lucide-react';

interface OutboundRecord {
  id: string;
  date: string;
  applicant: string;
  project: string;
  sampleCount: number;
  purpose: string;
  status: 'approved' | 'pending' | 'returned' | 'rejected';
  returnDate: string;
  actualReturnDate?: string;
  approvals?: Array<{
    stage: string;
    approver: string;
    result: 'approved' | 'pending' | 'rejected';
    time?: string;
    comment?: string;
  }>;
  samples?: Array<{
    sampleId: string;
    donorId: string;
    sampleType: string;
    volume: string;
    storage: string;
    position: string;
    returnStatus?: string;
  }>;
  usageNotes?: string;
}

export default function SampleOutbound() {
  const [outboundRecords] = useState<OutboundRecord[]>([
    {
      id: 'OUT-2026-001',
      date: '2026-05-10',
      applicant: '赵医生',
      project: '糖尿病研究',
      sampleCount: 50,
      purpose: '实验检测',
      status: 'approved',
      returnDate: '2026-05-20',
      usageNotes: '用于葡萄糖耐量测定实验',
      approvals: [
        { stage: '课题负责人审批', approver: '张教授', result: 'approved', time: '2026-05-10 10:30', comment: '同意出库' },
        { stage: '质控主管审批', approver: '李主管', result: 'approved', time: '2026-05-10 14:00', comment: '样本状态良好，批准出库' },
        { stage: '库管员确认', approver: '王库管', result: 'approved', time: '2026-05-10 15:00', comment: '已出库' },
      ],
      samples: [
        { sampleId: 'S-2026-08001', donorId: 'D-10001', sampleType: '血清', volume: '5.0ml', storage: '-80℃', position: 'A1-01-01', returnStatus: '未归还' },
        { sampleId: 'S-2026-08002', donorId: 'D-10002', sampleType: '血浆', volume: '4.5ml', storage: '-80℃', position: 'A1-01-02', returnStatus: '未归还' },
        { sampleId: 'S-2026-08003', donorId: 'D-10003', sampleType: '血清', volume: '5.2ml', storage: '-80℃', position: 'A1-01-03', returnStatus: '未归还' },
      ]
    },
    {
      id: 'OUT-2026-002',
      date: '2026-05-09',
      applicant: '钱研究员',
      project: '肿瘤标志物研究',
      sampleCount: 30,
      purpose: '科研分析',
      status: 'pending',
      returnDate: '2026-05-19',
      usageNotes: '用于肿瘤标志物筛查研究',
      approvals: [
        { stage: '课题负责人审批', approver: '陈教授', result: 'approved', time: '2026-05-09 11:00', comment: '同意' },
        { stage: '质控主管审批', approver: '李主管', result: 'pending' },
        { stage: '库管员确认', approver: '待确认', result: 'pending' },
      ],
      samples: [
        { sampleId: 'S-2026-07801', donorId: 'D-09850', sampleType: '组织', volume: '2.0g', storage: '-80℃', position: 'B2-02-05' },
        { sampleId: 'S-2026-07802', donorId: 'D-09851', sampleType: '血清', volume: '4.8ml', storage: '-80℃', position: 'A1-03-12' },
      ]
    },
    {
      id: 'OUT-2026-003',
      date: '2026-05-08',
      applicant: '孙教授',
      project: '心血管疾病研究',
      sampleCount: 40,
      purpose: '数据验证',
      status: 'returned',
      returnDate: '2026-05-10',
      actualReturnDate: '2026-05-10',
      usageNotes: '用于心血管疾病标志物验证',
      approvals: [
        { stage: '课题负责人审批', approver: '周教授', result: 'approved', time: '2026-05-08 09:30', comment: '同意出库' },
        { stage: '质控主管审批', approver: '李主管', result: 'approved', time: '2026-05-08 13:00', comment: '批准' },
        { stage: '库管员确认', approver: '王库管', result: 'approved', time: '2026-05-08 14:30', comment: '已出库' },
      ],
      samples: [
        { sampleId: 'S-2026-07601', donorId: 'D-09650', sampleType: 'DNA', volume: '200μl', storage: '-20℃', position: 'C3-01-08', returnStatus: '已归还' },
        { sampleId: 'S-2026-07602', donorId: 'D-09651', sampleType: 'RNA', volume: '150μl', storage: '-80℃', position: 'C3-01-09', returnStatus: '已归还' },
      ]
    },
  ]);

  const [showNewOutbound, setShowNewOutbound] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<OutboundRecord | null>(null);

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">样本出库管理</h1>
          <p className="text-gray-600">样本借出、归还与使用记录</p>
        </div>
        <button
          onClick={() => setShowNewOutbound(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <PackageMinus className="w-5 h-5" />
          创建出库申请
        </button>
      </div>

      {showNewOutbound && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
          <h3 className="mb-4 text-lg">新建出库申请</h3>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm mb-2 text-gray-700">申请日期</label>
              <input
                type="date"
                defaultValue="2026-05-11"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">申请人</label>
              <input
                type="text"
                defaultValue="李研究员"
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
              <label className="block text-sm mb-2 text-gray-700">使用目的</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>实验检测</option>
                <option>科研分析</option>
                <option>数据验证</option>
                <option>质量复核</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700">预计归还日期</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm mb-2 text-gray-700">选择样本</label>
            <div className="border border-gray-300 rounded-lg p-4">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索样本编号或供体ID"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
                已选择 <span className="font-medium text-blue-600">0</span> 个样本
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <div className="font-medium mb-1">出库审批流程</div>
              <div>样本出库需经过课题负责人审批 → 质控主管审批 → 库管员确认后方可出库</div>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              提交申请
            </button>
            <button
              onClick={() => setShowNewOutbound(false)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">待审批</div>
          <div className="text-2xl text-yellow-600">5</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已出库</div>
          <div className="text-2xl text-blue-600">23</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已归还</div>
          <div className="text-2xl text-green-600">18</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">超期未还</div>
          <div className="text-2xl text-red-600">2</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-200">
          <h3>出库记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">出库单号</th>
                <th className="px-4 py-3 text-left text-sm">申请日期</th>
                <th className="px-4 py-3 text-left text-sm">申请人</th>
                <th className="px-4 py-3 text-left text-sm">所属课题</th>
                <th className="px-4 py-3 text-left text-sm">样本数量</th>
                <th className="px-4 py-3 text-left text-sm">使用目的</th>
                <th className="px-4 py-3 text-left text-sm">预计归还</th>
                <th className="px-4 py-3 text-left text-sm">状态</th>
                <th className="px-4 py-3 text-left text-sm">操作</th>
              </tr>
            </thead>
            <tbody>
              {outboundRecords.map((record) => (
                <tr key={record.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-blue-600">{record.id}</td>
                  <td className="px-4 py-3 text-sm">{record.date}</td>
                  <td className="px-4 py-3 text-sm">{record.applicant}</td>
                  <td className="px-4 py-3 text-sm">{record.project}</td>
                  <td className="px-4 py-3 text-sm">{record.sampleCount}</td>
                  <td className="px-4 py-3 text-sm">{record.purpose}</td>
                  <td className="px-4 py-3 text-sm">{record.returnDate}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      record.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                      record.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {record.status === 'approved' ? '已出库' :
                       record.status === 'pending' ? '待审批' : '已归还'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="text-blue-600 hover:text-blue-700 mr-3"
                    >
                      查看
                    </button>
                    {record.status === 'approved' && (
                      <button className="text-green-600 hover:text-green-700">归还</button>
                    )}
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
                <PackageMinus className="w-6 h-6 text-blue-600" />
                <div>
                  <h2 className="text-xl">出库单详情</h2>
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
                  <h3 className="text-sm text-gray-600 mb-3">申请信息</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">出库单号：</span>
                      <span className="font-medium">{selectedRecord.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">申请日期：</span>
                      <span className="font-medium">{selectedRecord.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">申请人：</span>
                      <span className="font-medium">{selectedRecord.applicant}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">所属课题：</span>
                      <span className="font-medium">{selectedRecord.project}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">使用目的：</span>
                      <span className="font-medium">{selectedRecord.purpose}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">样本总数：</span>
                      <span className="font-medium text-blue-600">{selectedRecord.sampleCount}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-sm text-gray-600 mb-3">归还信息</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">状态：</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        selectedRecord.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                        selectedRecord.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        selectedRecord.status === 'returned' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {selectedRecord.status === 'approved' ? '已出库' :
                         selectedRecord.status === 'pending' ? '待审批' :
                         selectedRecord.status === 'returned' ? '已归还' : '已拒绝'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">预计归还日期：</span>
                      <span className="font-medium">{selectedRecord.returnDate}</span>
                    </div>
                    {selectedRecord.actualReturnDate && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">实际归还日期：</span>
                        <span className="font-medium text-green-600">{selectedRecord.actualReturnDate}</span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-gray-200">
                      <div className="text-gray-600 mb-1">使用说明：</div>
                      <div className="text-gray-800">{selectedRecord.usageNotes}</div>
                    </div>
                  </div>
                </div>
              </div>

              {selectedRecord.approvals && (
                <div className="mb-6">
                  <h3 className="mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-600" />
                    审批流程
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start gap-4">
                      {selectedRecord.approvals.map((approval, idx) => (
                        <div key={idx} className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              approval.result === 'approved' ? 'bg-green-500' :
                              approval.result === 'rejected' ? 'bg-red-500' :
                              'bg-gray-300'
                            }`}>
                              {approval.result === 'approved' ? (
                                <CheckCircle className="w-5 h-5 text-white" />
                              ) : approval.result === 'rejected' ? (
                                <X className="w-5 h-5 text-white" />
                              ) : (
                                <Clock className="w-5 h-5 text-white" />
                              )}
                            </div>
                            {idx < selectedRecord.approvals!.length - 1 && (
                              <div className={`flex-1 h-0.5 ${
                                approval.result === 'approved' ? 'bg-green-500' : 'bg-gray-300'
                              }`} />
                            )}
                          </div>
                          <div className="text-sm">
                            <div className="font-medium text-gray-900">{approval.stage}</div>
                            <div className="text-gray-600 mt-1">{approval.approver}</div>
                            {approval.time && (
                              <div className="text-xs text-gray-500 mt-1">{approval.time}</div>
                            )}
                            {approval.comment && (
                              <div className="text-xs text-gray-600 mt-1 italic">"{approval.comment}"</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  样本清单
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
                          <th className="px-4 py-3 text-left text-xs">存储条件</th>
                          <th className="px-4 py-3 text-left text-xs">原存储位置</th>
                          {selectedRecord.status === 'approved' || selectedRecord.status === 'returned' ? (
                            <th className="px-4 py-3 text-left text-xs">归还状态</th>
                          ) : null}
                        </tr>
                      </thead>
                      <tbody>
                        {selectedRecord.samples?.map((sample, idx) => (
                          <tr key={idx} className="border-t border-gray-100">
                            <td className="px-4 py-3 text-blue-600">{sample.sampleId}</td>
                            <td className="px-4 py-3">{sample.donorId}</td>
                            <td className="px-4 py-3">{sample.sampleType}</td>
                            <td className="px-4 py-3">{sample.volume}</td>
                            <td className="px-4 py-3">{sample.storage}</td>
                            <td className="px-4 py-3 text-purple-600">{sample.position}</td>
                            {selectedRecord.status === 'approved' || selectedRecord.status === 'returned' ? (
                              <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  sample.returnStatus === '已归还' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                                }`}>
                                  {sample.returnStatus || '未归还'}
                                </span>
                              </td>
                            ) : null}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {selectedRecord.status === 'approved' && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-orange-900">
                    <div className="font-medium mb-1">归还提醒</div>
                    <div>请在预计归还日期 {selectedRecord.returnDate} 前归还样本，逾期可能影响课题进度</div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                关闭
              </button>
              <div className="flex gap-3">
                {selectedRecord.status === 'approved' && (
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    确认归还
                  </button>
                )}
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  打印出库单
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
