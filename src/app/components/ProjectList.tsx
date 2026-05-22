import { useState } from 'react';
import { Plus, Search, Users, Calendar, FileText, TrendingUp, X, Save, AlertCircle, Download } from 'lucide-react';

export default function ProjectList() {
  const [showNewProject, setShowNewProject] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [memberInput, setMemberInput] = useState('');
  const [members, setMembers] = useState<string[]>([]);
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  const [exportOptions, setExportOptions] = useState({
    basicInfo: true,
    teamMembers: true,
    sampleProgress: true,
    fundingInfo: true,
    ethicsInfo: true,
    timeline: false,
  });
  const [projects] = useState([
    {
      id: 'PRJ-2026-001',
      name: '糖尿病标志物研究',
      code: 'DM-2026',
      leader: '张教授',
      institution: '北京协和医院',
      startDate: '2026-01-15',
      endDate: '2028-01-15',
      status: 'active',
      sampleTarget: 2000,
      sampleCollected: 1250,
      members: ['李医生', '王研究员', '陈技师', '赵护士'],
      funding: '500万',
      ethicsApproval: 'ETH-2025-089',
      description: '探索2型糖尿病早期诊断的生物标志物'
    },
    {
      id: 'PRJ-2026-002',
      name: '肿瘤免疫治疗研究',
      code: 'TIT-2026',
      leader: '刘主任',
      institution: '上海肿瘤医院',
      startDate: '2026-02-01',
      endDate: '2029-02-01',
      status: 'active',
      sampleTarget: 2000,
      sampleCollected: 890,
      members: ['赵医生', '钱研究员', '孙技师'],
      funding: '800万',
      ethicsApproval: 'ETH-2025-102',
      description: '免疫检查点抑制剂治疗效果预测标志物研究'
    },
    {
      id: 'PRJ-2026-003',
      name: '心血管疾病队列研究',
      code: 'CVD-2026',
      leader: '孙教授',
      institution: '广州医科大学',
      startDate: '2026-03-10',
      endDate: '2031-03-10',
      status: 'pending',
      sampleTarget: 5000,
      sampleCollected: 300,
      members: ['周医生', '吴研究员', '郑技师', '王护士', '冯医生'],
      funding: '1200万',
      ethicsApproval: 'ETH-2026-015',
      description: '10万人心血管疾病前瞻性队列研究'
    },
    {
      id: 'PRJ-2025-088',
      name: 'COVID-19后遗症研究',
      code: 'COVID-2025',
      leader: '冯教授',
      institution: '武汉大学医学院',
      startDate: '2025-06-01',
      endDate: '2026-06-01',
      status: 'completed',
      sampleTarget: 1500,
      sampleCollected: 1500,
      members: ['褚医生', '卫研究员', '蒋技师'],
      funding: '300万',
      ethicsApproval: 'ETH-2025-045',
      description: 'COVID-19康复患者长期健康影响追踪研究'
    },
    {
      id: 'PRJ-2026-004',
      name: '阿尔茨海默病早期诊断',
      code: 'AD-2026',
      leader: '周主任',
      institution: '北京天坛医院',
      startDate: '2026-04-01',
      endDate: '2028-04-01',
      status: 'pending',
      sampleTarget: 1000,
      sampleCollected: 0,
      members: ['韩医生', '曹研究员'],
      funding: '600万',
      ethicsApproval: 'ETH-2026-028',
      description: '基于脑脊液生物标志物的AD早期诊断研究'
    },
  ]);

  const [showDetails, setShowDetails] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'completed': return 'bg-green-100 text-green-700';
      case 'suspended': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '执行中';
      case 'pending': return '申请中';
      case 'completed': return '已结项';
      case 'suspended': return '已暂停';
      default: return status;
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">课题管理</h1>
          <p className="text-gray-600">课题立项、进度跟踪与样本分配</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowExportModal(true)}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            导出课题
          </button>
          <button
            onClick={() => setShowNewProject(true)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            新建课题
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索课题名称、编号、负责人..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>全部状态</option>
            <option>执行中</option>
            <option>申请中</option>
            <option>已结项</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>全部机构</option>
            <option>北京协和医院</option>
            <option>上海肿瘤医院</option>
            <option>广州医科大学</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">总课题数</div>
          <div className="text-2xl">28</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">执行中</div>
          <div className="text-2xl text-blue-600">12</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">申请中</div>
          <div className="text-2xl text-yellow-600">8</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已结项</div>
          <div className="text-2xl text-green-600">8</div>
        </div>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{project.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(project.status)}`}>
                      {getStatusText(project.status)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div>课题编号: <span className="text-blue-600">{project.code}</span></div>
                    <div>{project.description}</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowDetails(showDetails === project.id ? null : project.id)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  {showDetails === project.id ? '收起详情' : '查看详情'}
                </button>
              </div>

              <div className="grid grid-cols-5 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <div className="text-sm">
                    <div className="text-gray-500">负责人</div>
                    <div className="font-medium">{project.leader}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <div className="text-sm">
                    <div className="text-gray-500">所属机构</div>
                    <div className="font-medium">{project.institution}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <div className="text-sm">
                    <div className="text-gray-500">起止时间</div>
                    <div className="font-medium">{project.startDate} ~ {project.endDate.slice(0, 7)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                  <div className="text-sm">
                    <div className="text-gray-500">经费</div>
                    <div className="font-medium">{project.funding}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  <div className="text-sm">
                    <div className="text-gray-500">伦理批号</div>
                    <div className="font-medium">{project.ethicsApproval}</div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">样本采集进度</span>
                  <span className="font-medium">{project.sampleCollected}/{project.sampleTarget} ({Math.round((project.sampleCollected / project.sampleTarget) * 100)}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      project.status === 'active' ? 'bg-blue-500' :
                      project.status === 'pending' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${(project.sampleCollected / project.sampleTarget) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">团队成员:</span>
                <div className="flex -space-x-2">
                  {project.members.slice(0, 5).map((member, idx) => (
                    <div
                      key={idx}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white flex items-center justify-center text-white text-xs font-medium"
                      title={member}
                    >
                      {member[0]}
                    </div>
                  ))}
                  {project.members.length > 5 && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium">
                      +{project.members.length - 5}
                    </div>
                  )}
                </div>
              </div>

              {showDetails === project.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">团队成员列表</h4>
                      <div className="space-y-1">
                        {project.members.map((member, idx) => (
                          <div key={idx} className="text-sm text-gray-600">• {member}</div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">快捷操作</h4>
                      <div className="space-y-2">
                        <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm text-left">
                          查看样本分配
                        </button>
                        <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm text-left">
                          查看采集记录
                        </button>
                        <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm text-left">
                          导出课题报告
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showNewProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl">新建课题</h2>
              </div>
              <button
                onClick={() => setShowNewProject(false)}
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
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">课题名称 *</label>
                      <input
                        type="text"
                        placeholder="请输入课题名称"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">课题编号 *</label>
                      <input
                        type="text"
                        placeholder="例如：DM-2026"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">课题负责人 *</label>
                      <input
                        type="text"
                        placeholder="请输入负责人姓名"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">所属机构 *</label>
                      <input
                        type="text"
                        placeholder="请输入机构名称"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">联系电话</label>
                      <input
                        type="tel"
                        placeholder="请输入联系电话"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">起始日期 *</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">结束日期 *</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">课题简介 *</label>
                      <textarea
                        rows={3}
                        placeholder="请简要描述课题研究内容和目标..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 pb-2 border-b border-gray-200">经费与伦理</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">项目经费</label>
                      <input
                        type="text"
                        placeholder="例如：500万"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">伦理批准号 *</label>
                      <input
                        type="text"
                        placeholder="例如：ETH-2026-001"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">伦理批准日期 *</label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">伦理审查机构</label>
                      <input
                        type="text"
                        placeholder="请输入伦理审查机构名称"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">伦理批准文件</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer">
                        <div className="text-gray-500 text-sm">点击上传或拖拽文件至此</div>
                        <div className="text-xs text-gray-400 mt-1">支持 PDF、Word、图片格式，最大 10MB</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 pb-2 border-b border-gray-200">样本需求</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">目标样本数量 *</label>
                      <input
                        type="number"
                        placeholder="请输入目标样本数"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">主要样本类型</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>血清</option>
                        <option>血浆</option>
                        <option>全血</option>
                        <option>组织</option>
                        <option>尿液</option>
                        <option>DNA</option>
                        <option>RNA</option>
                        <option>其他</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">受试者纳入标准</label>
                      <textarea
                        rows={2}
                        placeholder="请描述受试者纳入条件（年龄、性别、疾病诊断等）..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">受试者排除标准</label>
                      <textarea
                        rows={2}
                        placeholder="请描述受试者排除条件..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 pb-2 border-b border-gray-200">团队成员</h3>
                  <div className="mb-3">
                    <label className="block text-sm mb-2 text-gray-700">添加成员</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={memberInput}
                        onChange={(e) => setMemberInput(e.target.value)}
                        placeholder="请输入成员姓名"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && memberInput.trim()) {
                            setMembers([...members, memberInput.trim()]);
                            setMemberInput('');
                          }
                        }}
                      />
                      <button
                        onClick={() => {
                          if (memberInput.trim()) {
                            setMembers([...members, memberInput.trim()]);
                            setMemberInput('');
                          }
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        添加
                      </button>
                    </div>
                  </div>
                  {members.length > 0 && (
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex flex-wrap gap-2">
                        {members.map((member, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                          >
                            <span>{member}</span>
                            <button
                              onClick={() => setMembers(members.filter((_, i) => i !== idx))}
                              className="hover:text-blue-900"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-900">
                    <div className="font-medium mb-1">提示</div>
                    <div>提交后课题将进入审批流程，审批通过后方可开始样本采集和分配工作。请确保所有信息填写完整准确。</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowNewProject(false);
                  setMembers([]);
                  setMemberInput('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                保存草稿
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Save className="w-4 h-4" />
                提交审批
              </button>
            </div>
          </div>
        </div>
      )}

      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Download className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl">导出课题信息</h2>
              </div>
              <button
                onClick={() => {
                  setShowExportModal(false);
                  setSelectedProjects([]);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="mb-3 pb-2 border-b border-gray-200 flex items-center justify-between">
                    <span>选择课题</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedProjects(projects.map(p => p.id))}
                        className="text-sm text-blue-600 hover:text-blue-700"
                      >
                        全选
                      </button>
                      <span className="text-gray-300">|</span>
                      <button
                        onClick={() => setSelectedProjects([])}
                        className="text-sm text-gray-600 hover:text-gray-700"
                      >
                        清空
                      </button>
                    </div>
                  </h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {projects.map((project) => (
                      <label
                        key={project.id}
                        className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedProjects.includes(project.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedProjects([...selectedProjects, project.id]);
                            } else {
                              setSelectedProjects(selectedProjects.filter(id => id !== project.id));
                            }
                          }}
                          className="w-4 h-4 mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-sm">{project.name}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(project.status)}`}>
                              {getStatusText(project.status)}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 space-y-0.5">
                            <div>课题编号: {project.code}</div>
                            <div>负责人: {project.leader} · {project.institution}</div>
                            <div>样本进度: {project.sampleCollected}/{project.sampleTarget} ({Math.round((project.sampleCollected / project.sampleTarget) * 100)}%)</div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                  <div className="mt-3 text-sm text-gray-600 bg-blue-50 border border-blue-200 rounded-lg p-3">
                    已选择 <span className="font-medium text-blue-600">{selectedProjects.length}</span> 个课题
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 pb-2 border-b border-gray-200">导出内容</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.basicInfo}
                        onChange={(e) => setExportOptions({ ...exportOptions, basicInfo: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">基本信息</div>
                        <div className="text-xs text-gray-500">课题名称、编号、负责人、机构、起止日期等</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.teamMembers}
                        onChange={(e) => setExportOptions({ ...exportOptions, teamMembers: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">团队成员</div>
                        <div className="text-xs text-gray-500">课题组所有成员名单</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.sampleProgress}
                        onChange={(e) => setExportOptions({ ...exportOptions, sampleProgress: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">样本采集进度</div>
                        <div className="text-xs text-gray-500">目标样本数、已采集数、完成百分比</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.fundingInfo}
                        onChange={(e) => setExportOptions({ ...exportOptions, fundingInfo: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">经费信息</div>
                        <div className="text-xs text-gray-500">项目总经费、已使用经费等</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.ethicsInfo}
                        onChange={(e) => setExportOptions({ ...exportOptions, ethicsInfo: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">伦理审批信息</div>
                        <div className="text-xs text-gray-500">伦理批准号、批准日期、审查机构等</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.timeline}
                        onChange={(e) => setExportOptions({ ...exportOptions, timeline: e.target.checked })}
                        className="w-4 h-4"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm">时间线与里程碑</div>
                        <div className="text-xs text-gray-500">课题关键时间节点和重要事件</div>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 pb-2 border-b border-gray-200">导出格式</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <button className="px-4 py-3 border-2 border-blue-600 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                      <FileText className="w-5 h-5" />
                      <span className="font-medium">Excel</span>
                    </button>
                    <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                      <FileText className="w-5 h-5" />
                      <span className="font-medium">PDF</span>
                    </button>
                    <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                      <FileText className="w-5 h-5" />
                      <span className="font-medium">Word</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="mb-3 pb-2 border-b border-gray-200">导出选项</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm mb-2 text-gray-700">文件名称</label>
                      <input
                        type="text"
                        defaultValue={`课题信息导出_${new Date().toISOString().split('T')[0]}`}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="includeCharts" className="w-4 h-4" defaultChecked />
                      <label htmlFor="includeCharts" className="text-sm text-gray-700">包含图表和可视化数据</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="groupByStatus" className="w-4 h-4" />
                      <label htmlFor="groupByStatus" className="text-sm text-gray-700">按课题状态分组</label>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">选择课题数：</span>
                    <span className="font-medium">{selectedProjects.length} 个</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">导出内容项：</span>
                    <span className="font-medium">{Object.values(exportOptions).filter(Boolean).length} 项</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">导出格式：</span>
                    <span className="font-medium">Excel (.xlsx)</span>
                  </div>
                </div>

                {selectedProjects.length === 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-yellow-900">
                      <div className="font-medium mb-1">请选择要导出的课题</div>
                      <div>至少选择一个课题才能进行导出操作</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
              <button
                onClick={() => {
                  setShowExportModal(false);
                  setSelectedProjects([]);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                disabled={selectedProjects.length === 0}
                onClick={() => {
                  if (selectedProjects.length > 0) {
                    setShowExportModal(false);
                    alert(`正在导出 ${selectedProjects.length} 个课题的信息，请稍候...`);
                    setSelectedProjects([]);
                  }
                }}
                className={`px-6 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                  selectedProjects.length === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <Download className="w-4 h-4" />
                开始导出
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
