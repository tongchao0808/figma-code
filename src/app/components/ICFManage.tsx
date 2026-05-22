import { useState } from 'react';
import { FileText, CheckCircle, XCircle, Lock, AlertTriangle, Eye, X, User, Calendar, FileSignature, Package } from 'lucide-react';

interface ICFRecord {
  id: string;
  donorId: string;
  donorName: string;
  donorGender?: string;
  donorAge?: number;
  donorPhone?: string;
  signDate: string;
  status: string;
  scope: string[];
  samples: number;
  expiryDate?: string;
  revokeDate?: string;
  revokeReason?: string;
  lockReason?: string;
  daysToExpire?: number;
  witness?: string;
  signLocation?: string;
  project?: string;
  notes?: string;
}

export default function ICFManage() {
  const [icfRecords] = useState<ICFRecord[]>([
    {
      id: 'ICF-2026-001',
      donorId: 'D-10245',
      donorName: '张**',
      donorGender: '男',
      donorAge: 45,
      donorPhone: '138****5678',
      signDate: '2026-01-15',
      status: 'active',
      scope: ['科研使用', '数据共享'],
      samples: 12,
      expiryDate: '2031-01-15',
      witness: '李护士',
      signLocation: '北京协和医院',
      project: '糖尿病标志物研究',
      notes: '供体积极配合，理解研究目的'
    },
    {
      id: 'ICF-2026-002',
      donorId: 'D-10246',
      donorName: '李**',
      donorGender: '女',
      donorAge: 52,
      donorPhone: '139****1234',
      signDate: '2026-02-20',
      status: 'active',
      scope: ['科研使用'],
      samples: 8,
      expiryDate: '2031-02-20',
      witness: '王医生',
      signLocation: '上海肿瘤医院',
      project: '肿瘤免疫治疗研究'
    },
    {
      id: 'ICF-2026-003',
      donorId: 'D-10247',
      donorName: '王**',
      donorGender: '男',
      donorAge: 38,
      donorPhone: '137****9876',
      signDate: '2025-11-10',
      status: 'revoked',
      scope: ['科研使用', '数据共享', '商业合作'],
      samples: 15,
      revokeDate: '2026-04-05',
      revokeReason: '供体主动撤销授权',
      witness: '赵护士',
      signLocation: '广州医科大学',
      project: '心血管疾病研究',
      notes: '供体于2026年4月5日通过电话申请撤销，已按流程处理'
    },
    {
      id: 'ICF-2026-004',
      donorId: 'D-10248',
      donorName: '赵**',
      donorGender: '女',
      donorAge: 61,
      donorPhone: '136****5432',
      signDate: '2026-03-01',
      status: 'locked',
      scope: ['科研使用'],
      samples: 5,
      lockReason: '涉及法律纠纷，暂时锁定',
      witness: '孙医生',
      signLocation: '武汉大学医学院',
      project: 'COVID-19后遗症研究',
      notes: '法务部门要求暂时锁定，等待诉讼结果'
    },
    {
      id: 'ICF-2026-005',
      donorId: 'D-10249',
      donorName: '孙**',
      donorGender: '男',
      donorAge: 29,
      donorPhone: '135****7890',
      signDate: '2025-06-15',
      status: 'expiring',
      scope: ['科研使用', '数据共享'],
      samples: 20,
      expiryDate: '2026-06-15',
      daysToExpire: 35,
      witness: '周技师',
      signLocation: '北京天坛医院',
      project: '阿尔茨海默病早期诊断',
      notes: '已发送续签通知邮件和短信'
    },
  ]);

  const [selectedICF, setSelectedICF] = useState<ICFRecord | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleViewDetails = (icf: ICFRecord) => {
    setSelectedICF(icf);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedICF(null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'revoked':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'locked':
        return <Lock className="w-5 h-5 text-gray-600" />;
      case 'expiring':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '已授权';
      case 'revoked': return '已撤销';
      case 'locked': return '已锁定';
      case 'expiring': return '即将到期';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'revoked': return 'bg-red-100 text-red-700';
      case 'locked': return 'bg-gray-100 text-gray-700';
      case 'expiring': return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">知情同意书(ICF)管理</h1>
        <p className="text-gray-600">知情同意书状态追踪与授权控制</p>
      </div>

      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">总ICF数</div>
          <div className="text-2xl">245</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已授权</div>
          <div className="text-2xl text-green-600">220</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已撤销</div>
          <div className="text-2xl text-red-600">15</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已锁定</div>
          <div className="text-2xl text-gray-600">5</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">即将到期</div>
          <div className="text-2xl text-yellow-600">5</div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-yellow-900">
          <div className="font-medium mb-1">ICF到期提醒</div>
          <div>5份知情同意书将在60天内到期，请及时联系供体续签或处理相关样本</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3>ICF记录</h3>
          <div className="flex gap-2">
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>全部状态</option>
              <option>已授权</option>
              <option>已撤销</option>
              <option>已锁定</option>
              <option>即将到期</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">ICF编号</th>
                <th className="px-4 py-3 text-left text-sm">供体ID</th>
                <th className="px-4 py-3 text-left text-sm">供体姓名</th>
                <th className="px-4 py-3 text-left text-sm">签署日期</th>
                <th className="px-4 py-3 text-left text-sm">授权范围</th>
                <th className="px-4 py-3 text-left text-sm">关联样本</th>
                <th className="px-4 py-3 text-left text-sm">状态</th>
                <th className="px-4 py-3 text-left text-sm">有效期/备注</th>
                <th className="px-4 py-3 text-left text-sm">操作</th>
              </tr>
            </thead>
            <tbody>
              {icfRecords.map((record) => (
                <tr key={record.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-blue-600">{record.id}</td>
                  <td className="px-4 py-3 text-sm">{record.donorId}</td>
                  <td className="px-4 py-3 text-sm">{record.donorName}</td>
                  <td className="px-4 py-3 text-sm">{record.signDate}</td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex flex-wrap gap-1">
                      {record.scope.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{record.samples} 个</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(record.status)}
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(record.status)}`}>
                        {getStatusText(record.status)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {record.status === 'active' && record.expiryDate && (
                      <span className="text-gray-600">{record.expiryDate}</span>
                    )}
                    {record.status === 'revoked' && (
                      <div>
                        <div className="text-xs text-gray-500">撤销日期: {record.revokeDate}</div>
                        <div className="text-xs text-red-600">{record.revokeReason}</div>
                      </div>
                    )}
                    {record.status === 'locked' && (
                      <div className="text-xs text-gray-600">{record.lockReason}</div>
                    )}
                    {record.status === 'expiring' && (
                      <div>
                        <div className="text-xs text-yellow-600 font-medium">{record.daysToExpire}天后到期</div>
                        <div className="text-xs text-gray-500">{record.expiryDate}</div>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() => handleViewDetails(record)}
                      className="text-blue-600 hover:text-blue-700 mr-3 flex items-center gap-1"
                    >
                      <Eye className="w-4 h-4" />
                      查看
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ICF详情弹窗 */}
      {showDetails && selectedICF && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileSignature className="w-6 h-6 text-blue-600" />
                <div>
                  <h2 className="text-xl font-semibold">知情同意书详情</h2>
                  <p className="text-sm text-gray-500">ICF编号: {selectedICF.id}</p>
                </div>
              </div>
              <button
                onClick={handleCloseDetails}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* 状态标签 */}
              <div className="mb-6 flex items-center gap-3">
                {getStatusIcon(selectedICF.status)}
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(selectedICF.status)}`}>
                  {getStatusText(selectedICF.status)}
                </span>
                {selectedICF.status === 'expiring' && (
                  <span className="text-sm text-yellow-600">
                    ⚠️ {selectedICF.daysToExpire}天后到期
                  </span>
                )}
              </div>

              {/* 供体信息 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-gray-600" />
                  供体信息
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">供体ID</label>
                    <div className="font-medium">{selectedICF.donorId}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">姓名</label>
                    <div className="font-medium">{selectedICF.donorName}</div>
                  </div>
                  {selectedICF.donorGender && (
                    <div>
                      <label className="text-sm text-gray-600">性别</label>
                      <div className="font-medium">{selectedICF.donorGender}</div>
                    </div>
                  )}
                  {selectedICF.donorAge && (
                    <div>
                      <label className="text-sm text-gray-600">年龄</label>
                      <div className="font-medium">{selectedICF.donorAge}岁</div>
                    </div>
                  )}
                  {selectedICF.donorPhone && (
                    <div>
                      <label className="text-sm text-gray-600">联系电话</label>
                      <div className="font-medium">{selectedICF.donorPhone}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* ICF签署信息 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-600" />
                  签署信息
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">签署日期</label>
                    <div className="font-medium">{selectedICF.signDate}</div>
                  </div>
                  {selectedICF.expiryDate && (
                    <div>
                      <label className="text-sm text-gray-600">有效期至</label>
                      <div className="font-medium">{selectedICF.expiryDate}</div>
                    </div>
                  )}
                  {selectedICF.witness && (
                    <div>
                      <label className="text-sm text-gray-600">见证人</label>
                      <div className="font-medium">{selectedICF.witness}</div>
                    </div>
                  )}
                  {selectedICF.signLocation && (
                    <div>
                      <label className="text-sm text-gray-600">签署地点</label>
                      <div className="font-medium">{selectedICF.signLocation}</div>
                    </div>
                  )}
                  {selectedICF.project && (
                    <div className="col-span-2">
                      <label className="text-sm text-gray-600">关联课题</label>
                      <div className="font-medium">{selectedICF.project}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* 授权范围 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  授权范围
                </h3>
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedICF.scope.map((s, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 样本使用情况 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-gray-600" />
                  样本使用情况
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="text-sm text-gray-600 mb-1">关联样本数量</div>
                      <div className="text-2xl font-semibold text-blue-600">{selectedICF.samples}</div>
                    </div>
                    <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm">
                      查看样本列表
                    </button>
                  </div>
                </div>
              </div>

              {/* 状态相关信息 */}
              {(selectedICF.status === 'revoked' || selectedICF.status === 'locked') && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    {selectedICF.status === 'revoked' ? '撤销信息' : '锁定信息'}
                  </h3>
                  <div className={`rounded-lg p-4 ${selectedICF.status === 'revoked' ? 'bg-red-50' : 'bg-yellow-50'}`}>
                    {selectedICF.revokeDate && (
                      <div className="mb-2">
                        <label className="text-sm text-gray-600">撤销日期</label>
                        <div className="font-medium">{selectedICF.revokeDate}</div>
                      </div>
                    )}
                    {selectedICF.revokeReason && (
                      <div>
                        <label className="text-sm text-gray-600">撤销原因</label>
                        <div className="font-medium text-red-700">{selectedICF.revokeReason}</div>
                      </div>
                    )}
                    {selectedICF.lockReason && (
                      <div>
                        <label className="text-sm text-gray-600">锁定原因</label>
                        <div className="font-medium text-yellow-700">{selectedICF.lockReason}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 备注 */}
              {selectedICF.notes && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-4">备注说明</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{selectedICF.notes}</p>
                  </div>
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                {selectedICF.status === 'active' && (
                  <>
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      下载PDF
                    </button>
                    <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      打印
                    </button>
                  </>
                )}
                {selectedICF.status === 'expiring' && (
                  <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    发送续签通知
                  </button>
                )}
                <button
                  onClick={handleCloseDetails}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ml-auto"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="mb-4">ICF状态说明</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium mb-1">已授权</div>
              <div className="text-gray-600">供体已签署知情同意书，样本可正常使用</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium mb-1">已撤销</div>
              <div className="text-gray-600">供体撤销授权，相关样本禁止使用并需销毁</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium mb-1">已锁定</div>
              <div className="text-gray-600">因特殊原因暂时锁定，样本暂停使用</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium mb-1">即将到期</div>
              <div className="text-gray-600">60天内到期，需联系供体续签或处理样本</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
