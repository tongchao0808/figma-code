import { useState } from 'react';
import { Plus, FileText, Users, Clock, CheckCircle, AlertCircle, X, Send, Calendar, TrendingUp } from 'lucide-react';

interface CollectionApplication {
  id: string;
  project: string;
  applicant: string;
  applyDate: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'completed';
  sampleTypes: Array<{
    type: string;
    copies: number;
    cases: number;
  }>;
  targetCriteria: {
    ageRange?: string;
    gender?: string;
    disease?: string;
    otherConditions?: string;
  };
  assignedCenters?: Array<{
    center: string;
    targetCases: number;
    collectedCases: number;
    status: 'assigned' | 'collecting' | 'completed' | 'synced';
  }>;
  approvals?: Array<{
    stage: string;
    approver: string;
    result: 'approved' | 'pending' | 'rejected';
    time?: string;
    comment?: string;
  }>;
  deadline?: string;
  purpose?: string;
}

export default function CollectionManagement() {
  const [viewMode, setViewMode] = useState<'main-center' | 'branch-center'>('main-center');
  const [showNewApplication, setShowNewApplication] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<CollectionApplication | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const [applications, setApplications] = useState<CollectionApplication[]>([
    {
      id: 'COL-2026-001',
      project: '糖尿病标志物研究',
      applicant: '张教授',
      applyDate: '2026-05-10',
      status: 'approved',
      deadline: '2026-06-30',
      purpose: '收集糖尿病患者血清样本用于标志物筛查研究',
      sampleTypes: [
        { type: '血清', copies: 3, cases: 500 },
        { type: '血浆', copies: 2, cases: 500 },
      ],
      targetCriteria: {
        ageRange: '40-65岁',
        gender: '不限',
        disease: '2型糖尿病确诊患者',
        otherConditions: 'HbA1c ≥ 6.5%，未使用胰岛素治疗'
      },
      assignedCenters: [
        { center: '上海分中心', targetCases: 200, collectedCases: 156, status: 'collecting' },
        { center: '广州分中心', targetCases: 200, collectedCases: 180, status: 'collecting' },
        { center: '成都分中心', targetCases: 100, collectedCases: 100, status: 'completed' },
      ],
      approvals: [
        { stage: '伦理委员会审批', approver: '伦理委员会', result: 'approved', time: '2026-05-11 10:00', comment: '符合伦理规范' },
        { stage: '科研主管审批', approver: '李主任', result: 'approved', time: '2026-05-12 14:30', comment: '同意开展采集' },
        { stage: '生物样本库主任审批', approver: '王主任', result: 'approved', time: '2026-05-12 16:00', comment: '批准采集计划' },
      ]
    },
    {
      id: 'COL-2026-002',
      project: '肿瘤免疫研究',
      applicant: '赵研究员',
      applyDate: '2026-05-15',
      status: 'pending',
      deadline: '2026-07-15',
      purpose: '收集肺癌患者组织和血液样本用于免疫微环境研究',
      sampleTypes: [
        { type: '肿瘤组织', copies: 1, cases: 200 },
        { type: '血清', copies: 3, cases: 200 },
        { type: 'PBMC', copies: 2, cases: 200 },
      ],
      targetCriteria: {
        ageRange: '18-75岁',
        gender: '不限',
        disease: '非小细胞肺癌，未经治疗',
        otherConditions: 'PS评分0-1分，预期生存期≥3个月'
      },
      approvals: [
        { stage: '伦理委员会审批', approver: '伦理委员会', result: 'approved', time: '2026-05-16 11:00', comment: '符合伦理要求' },
        { stage: '科研主管审批', approver: '李主任', result: 'pending' },
        { stage: '生物样本库主任审批', approver: '待审批', result: 'pending' },
      ]
    },
    {
      id: 'COL-2026-003',
      project: 'COVID-19抗体研究',
      applicant: '钱教授',
      applyDate: '2026-05-01',
      status: 'completed',
      deadline: '2026-05-31',
      purpose: '收集新冠康复者血清样本用于抗体持久性研究',
      sampleTypes: [
        { type: '血清', copies: 4, cases: 300 },
      ],
      targetCriteria: {
        ageRange: '18-60岁',
        gender: '不限',
        disease: 'COVID-19康复者（康复6个月以上）',
        otherConditions: '无免疫系统疾病，未接种新冠疫苗'
      },
      assignedCenters: [
        { center: '上海分中心', targetCases: 150, collectedCases: 150, status: 'synced' },
        { center: '北京分中心', targetCases: 150, collectedCases: 150, status: 'synced' },
      ],
      approvals: [
        { stage: '伦理委员会审批', approver: '伦理委员会', result: 'approved', time: '2026-05-02 09:00', comment: '同意' },
        { stage: '科研主管审批', approver: '李主任', result: 'approved', time: '2026-05-02 15:00', comment: '批准' },
        { stage: '生物样本库主任审批', approver: '王主任', result: 'approved', time: '2026-05-03 10:00', comment: '批准' },
      ]
    },
  ]);

  const [sampleRows, setSampleRows] = useState([
    { type: '血清', copies: 3, cases: 100 }
  ]);

  const addSampleRow = () => {
    setSampleRows([...sampleRows, { type: '血清', copies: 1, cases: 0 }]);
  };

  const removeSampleRow = (index: number) => {
    setSampleRows(sampleRows.filter((_, i) => i !== index));
  };

  const filteredApplications = filterStatus === 'all'
    ? applications
    : applications.filter(app => app.status === filterStatus);

  const getStatusBadge = (status: string) => {
    const badges = {
      draft: { bg: 'bg-gray-100', text: 'text-gray-700', label: '草稿' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: '审批中' },
      approved: { bg: 'bg-blue-100', text: 'text-blue-700', label: '已批准' },
      rejected: { bg: 'bg-red-100', text: 'text-red-700', label: '已拒绝' },
      completed: { bg: 'bg-green-100', text: 'text-green-700', label: '已完成' },
    };
    const badge = badges[status as keyof typeof badges] || badges.draft;
    return <span className={`px-2 py-1 rounded-full text-xs ${badge.bg} ${badge.text}`}>{badge.label}</span>;
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">采集管理</h1>
          <p className="text-gray-600">样本采集审批与任务分配管理</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-white border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('main-center')}
              className={`px-4 py-2 text-sm transition-colors ${
                viewMode === 'main-center' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              主中心视角
            </button>
            <button
              onClick={() => setViewMode('branch-center')}
              className={`px-4 py-2 text-sm transition-colors ${
                viewMode === 'branch-center' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              分中心视角
            </button>
          </div>
          {viewMode === 'main-center' && (
            <button
              onClick={() => setShowNewApplication(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              创建采集审批单
            </button>
          )}
        </div>
      </div>

      {viewMode === 'main-center' ? (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">总采集计划</div>
              <div className="text-2xl text-blue-600">8</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">审批中</div>
              <div className="text-2xl text-yellow-600">2</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">采集中</div>
              <div className="text-2xl text-blue-600">3</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">已完成</div>
              <div className="text-2xl text-green-600">3</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-6">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3>采集审批单列表</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-3 py-1 rounded text-sm ${filterStatus === 'all' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  全部
                </button>
                <button
                  onClick={() => setFilterStatus('pending')}
                  className={`px-3 py-1 rounded text-sm ${filterStatus === 'pending' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  审批中
                </button>
                <button
                  onClick={() => setFilterStatus('approved')}
                  className={`px-3 py-1 rounded text-sm ${filterStatus === 'approved' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  采集中
                </button>
                <button
                  onClick={() => setFilterStatus('completed')}
                  className={`px-3 py-1 rounded text-sm ${filterStatus === 'completed' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  已完成
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">审批单号</th>
                    <th className="px-4 py-3 text-left text-sm">申请日期</th>
                    <th className="px-4 py-3 text-left text-sm">申请人</th>
                    <th className="px-4 py-3 text-left text-sm">所属课题</th>
                    <th className="px-4 py-3 text-left text-sm">目标例数</th>
                    <th className="px-4 py-3 text-left text-sm">采集进度</th>
                    <th className="px-4 py-3 text-left text-sm">截止日期</th>
                    <th className="px-4 py-3 text-left text-sm">状态</th>
                    <th className="px-4 py-3 text-left text-sm">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((app) => {
                    const totalCases = app.sampleTypes.reduce((sum, s) => sum + s.cases, 0);
                    const collectedCases = app.assignedCenters?.reduce((sum, c) => sum + c.collectedCases, 0) || 0;
                    const progress = totalCases > 0 ? Math.round((collectedCases / totalCases) * 100) : 0;

                    return (
                      <tr key={app.id} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-blue-600">{app.id}</td>
                        <td className="px-4 py-3 text-sm">{app.applyDate}</td>
                        <td className="px-4 py-3 text-sm">{app.applicant}</td>
                        <td className="px-4 py-3 text-sm">{app.project}</td>
                        <td className="px-4 py-3 text-sm">{totalCases}</td>
                        <td className="px-4 py-3 text-sm">
                          {app.status === 'approved' || app.status === 'completed' ? (
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-blue-600 h-2 rounded-full"
                                  style={{ width: `${progress}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-600">{progress}%</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm">{app.deadline}</td>
                        <td className="px-4 py-3">{getStatusBadge(app.status)}</td>
                        <td className="px-4 py-3 text-sm">
                          <button
                            onClick={() => setSelectedApplication(app)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            查看
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">分配任务</div>
              <div className="text-2xl text-blue-600">5</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">采集中</div>
              <div className="text-2xl text-orange-600">2</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">待同步</div>
              <div className="text-2xl text-yellow-600">1</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="text-sm text-gray-600 mb-1">已同步</div>
              <div className="text-2xl text-green-600">2</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="p-4 border-b border-gray-200">
              <h3>我的采集任务（上海分中心）</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">任务编号</th>
                    <th className="px-4 py-3 text-left text-sm">所属课题</th>
                    <th className="px-4 py-3 text-left text-sm">样本类型</th>
                    <th className="px-4 py-3 text-left text-sm">目标例数</th>
                    <th className="px-4 py-3 text-left text-sm">已采集</th>
                    <th className="px-4 py-3 text-left text-sm">采集进度</th>
                    <th className="px-4 py-3 text-left text-sm">截止日期</th>
                    <th className="px-4 py-3 text-left text-sm">状态</th>
                    <th className="px-4 py-3 text-left text-sm">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {applications
                    .filter(app => app.assignedCenters?.some(c => c.center === '上海分中心'))
                    .map((app) => {
                      const centerData = app.assignedCenters?.find(c => c.center === '上海分中心');
                      if (!centerData) return null;
                      const progress = Math.round((centerData.collectedCases / centerData.targetCases) * 100);

                      return (
                        <tr key={app.id} className="border-t border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm text-blue-600">{app.id}</td>
                          <td className="px-4 py-3 text-sm">{app.project}</td>
                          <td className="px-4 py-3 text-sm">
                            {app.sampleTypes.map(s => s.type).join('、')}
                          </td>
                          <td className="px-4 py-3 text-sm">{centerData.targetCases}</td>
                          <td className="px-4 py-3 text-sm text-green-600">{centerData.collectedCases}</td>
                          <td className="px-4 py-3 text-sm">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-green-600 h-2 rounded-full"
                                  style={{ width: `${progress}%` }}
                                />
                              </div>
                              <span className="text-xs text-gray-600">{progress}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm">{app.deadline}</td>
                          <td className="px-4 py-3">
                            {centerData.status === 'assigned' && <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">已分配</span>}
                            {centerData.status === 'collecting' && <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-700">采集中</span>}
                            {centerData.status === 'completed' && <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">待同步</span>}
                            {centerData.status === 'synced' && <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">已同步</span>}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            <button
                              onClick={() => setSelectedApplication(app)}
                              className="text-blue-600 hover:text-blue-700 mr-3"
                            >
                              查看
                            </button>
                            {centerData.status === 'completed' && (
                              <button className="text-green-600 hover:text-green-700">
                                同步数据
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {showNewApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl">创建采集审批单</h2>
              </div>
              <button
                onClick={() => setShowNewApplication(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="mb-4 pb-2 border-b border-gray-200">基本信息</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">所属课题 *</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>糖尿病标志物研究</option>
                        <option>肿瘤免疫研究</option>
                        <option>心血管疾病研究</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">申请人 *</label>
                      <input
                        type="text"
                        defaultValue="张教授"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">申请日期 *</label>
                      <input
                        type="date"
                        defaultValue="2026-05-19"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">截止日期 *</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">采集目的 *</label>
                      <textarea
                        rows={3}
                        placeholder="详细描述本次采集的研究目的..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 pb-2 border-b border-gray-200">样本需求</h3>
                  <div className="border border-gray-200 rounded-lg overflow-hidden mb-3">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm">样本类型</th>
                          <th className="px-4 py-3 text-left text-sm">每例份数</th>
                          <th className="px-4 py-3 text-left text-sm">目标例数</th>
                          <th className="px-4 py-3 text-left text-sm">总份数</th>
                          <th className="px-4 py-3 text-left text-sm">操作</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sampleRows.map((row, idx) => (
                          <tr key={idx} className="border-t border-gray-100">
                            <td className="px-4 py-3">
                              <select className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                                <option>血清</option>
                                <option>血浆</option>
                                <option>全血</option>
                                <option>组织</option>
                                <option>尿液</option>
                                <option>DNA</option>
                                <option>RNA</option>
                                <option>PBMC</option>
                              </select>
                            </td>
                            <td className="px-4 py-3">
                              <input
                                type="number"
                                defaultValue={row.copies}
                                min="1"
                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                            </td>
                            <td className="px-4 py-3">
                              <input
                                type="number"
                                defaultValue={row.cases}
                                min="0"
                                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                            </td>
                            <td className="px-4 py-3 text-sm text-blue-600">
                              {row.copies * row.cases}
                            </td>
                            <td className="px-4 py-3">
                              <button
                                onClick={() => removeSampleRow(idx)}
                                className="text-red-600 hover:text-red-700 text-sm"
                              >
                                删除
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <button
                    onClick={addSampleRow}
                    className="px-4 py-2 border border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm text-gray-600 w-full"
                  >
                    + 添加样本类型
                  </button>
                </div>

                <div>
                  <h3 className="mb-4 pb-2 border-b border-gray-200">受试者条件</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">年龄范围</label>
                      <input
                        type="text"
                        placeholder="例如：40-65岁"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">性别要求</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>不限</option>
                        <option>男性</option>
                        <option>女性</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">疾病诊断标准 *</label>
                      <input
                        type="text"
                        placeholder="例如：2型糖尿病确诊患者"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">其他纳入/排除标准</label>
                      <textarea
                        rows={3}
                        placeholder="详细描述其他纳入或排除条件..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 pb-2 border-b border-gray-200">分中心分配</h3>
                  <div className="space-y-3">
                    {['上海分中心', '广州分中心', '成都分中心'].map((center) => (
                      <div key={center} className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="flex-1 text-sm">{center}</span>
                        <input
                          type="number"
                          placeholder="目标例数"
                          className="w-32 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <div className="font-medium mb-1">审批流程说明</div>
                    <div>提交后将依次经过：伦理委员会审批 → 科研主管审批 → 生物样本库主任审批。审批通过后将自动下达采集任务至指定分中心。</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowNewApplication(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                保存草稿
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Send className="w-4 h-4" />
                提交审批
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-blue-600" />
                <div>
                  <h2 className="text-xl">采集审批单详情</h2>
                  <p className="text-sm text-gray-500">{selectedApplication.id}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedApplication(null)}
                className="text-gray-400 hover:text-gray-600"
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
                      <span className="text-gray-600">审批单号：</span>
                      <span className="font-medium">{selectedApplication.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">所属课题：</span>
                      <span className="font-medium">{selectedApplication.project}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">申请人：</span>
                      <span className="font-medium">{selectedApplication.applicant}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">申请日期：</span>
                      <span className="font-medium">{selectedApplication.applyDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">截止日期：</span>
                      <span className="font-medium">{selectedApplication.deadline}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">状态：</span>
                      {getStatusBadge(selectedApplication.status)}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-sm text-gray-600 mb-3">采集目的</h3>
                  <p className="text-sm text-gray-800">{selectedApplication.purpose}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="mb-3">样本需求</h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs">样本类型</th>
                        <th className="px-4 py-3 text-left text-xs">每例份数</th>
                        <th className="px-4 py-3 text-left text-xs">目标例数</th>
                        <th className="px-4 py-3 text-left text-xs">总份数</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedApplication.sampleTypes.map((sample, idx) => (
                        <tr key={idx} className="border-t border-gray-100">
                          <td className="px-4 py-3">{sample.type}</td>
                          <td className="px-4 py-3">{sample.copies}</td>
                          <td className="px-4 py-3">{sample.cases}</td>
                          <td className="px-4 py-3 text-blue-600">{sample.copies * sample.cases}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="mb-3">受试者纳入条件</h3>
                <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg text-sm">
                  <div>
                    <span className="text-gray-600">年龄范围：</span>
                    <span className="font-medium ml-2">{selectedApplication.targetCriteria.ageRange}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">性别：</span>
                    <span className="font-medium ml-2">{selectedApplication.targetCriteria.gender}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-600">疾病诊断：</span>
                    <span className="font-medium ml-2">{selectedApplication.targetCriteria.disease}</span>
                  </div>
                  {selectedApplication.targetCriteria.otherConditions && (
                    <div className="col-span-2">
                      <span className="text-gray-600">其他条件：</span>
                      <span className="font-medium ml-2">{selectedApplication.targetCriteria.otherConditions}</span>
                    </div>
                  )}
                </div>
              </div>

              {selectedApplication.approvals && (
                <div className="mb-6">
                  <h3 className="mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-600" />
                    审批流程
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start gap-4">
                      {selectedApplication.approvals.map((approval, idx) => (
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
                            {idx < selectedApplication.approvals!.length - 1 && (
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

              {selectedApplication.assignedCenters && selectedApplication.assignedCenters.length > 0 && (
                <div>
                  <h3 className="mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-gray-600" />
                    分中心采集进度
                  </h3>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs">分中心</th>
                          <th className="px-4 py-3 text-left text-xs">目标例数</th>
                          <th className="px-4 py-3 text-left text-xs">已采集</th>
                          <th className="px-4 py-3 text-left text-xs">完成进度</th>
                          <th className="px-4 py-3 text-left text-xs">状态</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedApplication.assignedCenters.map((center, idx) => {
                          const progress = Math.round((center.collectedCases / center.targetCases) * 100);
                          return (
                            <tr key={idx} className="border-t border-gray-100">
                              <td className="px-4 py-3">{center.center}</td>
                              <td className="px-4 py-3">{center.targetCases}</td>
                              <td className="px-4 py-3 text-green-600">{center.collectedCases}</td>
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                                    <div
                                      className="bg-green-600 h-2 rounded-full"
                                      style={{ width: `${progress}%` }}
                                    />
                                  </div>
                                  <span className="text-xs text-gray-600 w-10">{progress}%</span>
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                {center.status === 'assigned' && <span className="px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">已分配</span>}
                                {center.status === 'collecting' && <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-700">采集中</span>}
                                {center.status === 'completed' && <span className="px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-700">待同步</span>}
                                {center.status === 'synced' && <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">已同步</span>}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
              <button
                onClick={() => setSelectedApplication(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                关闭
              </button>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  打印审批单
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
