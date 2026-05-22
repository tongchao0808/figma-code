import { useState } from 'react';
import { Users, FileCheck, Truck, CheckCircle, Clock, XCircle, X, Plus, Package, Calendar, MapPin, Thermometer } from 'lucide-react';

const projects = [
  {
    id: 1,
    name: '糖尿病标志物研究',
    status: 'active',
    leader: '张教授',
    members: ['李医生', '王研究员', '陈技师'],
    progress: 68,
    samples: 1250,
    target: 2000
  },
  {
    id: 2,
    name: '肿瘤免疫治疗研究',
    status: 'active',
    leader: '刘主任',
    members: ['赵医生', '钱研究员'],
    progress: 45,
    samples: 890,
    target: 2000
  },
  {
    id: 3,
    name: '心血管疾病队列研究',
    status: 'pending',
    leader: '孙教授',
    members: ['周医生', '吴研究员', '郑技师', '王护士'],
    progress: 15,
    samples: 300,
    target: 2000
  },
  {
    id: 4,
    name: 'COVID-19后遗症研究',
    status: 'completed',
    leader: '冯教授',
    members: ['褚医生', '卫研究员'],
    progress: 100,
    samples: 1500,
    target: 1500
  },
];

const approvalTasks = [
  {
    id: 1,
    project: '糖尿病标志物研究',
    center: '上海分院',
    samples: 200,
    status: 'clinical_review',
    stages: [
      { name: '临床科室审核', status: 'in_progress', date: '2026-05-06' },
      { name: '伦理审批', status: 'pending', date: null },
      { name: '主中心确认', status: 'pending', date: null },
    ]
  },
  {
    id: 2,
    project: '肿瘤免疫治疗研究',
    center: '北京分院',
    samples: 150,
    status: 'ethics_review',
    stages: [
      { name: '临床科室审核', status: 'approved', date: '2026-05-03' },
      { name: '伦理审批', status: 'in_progress', date: '2026-05-05' },
      { name: '主中心确认', status: 'pending', date: null },
    ]
  },
  {
    id: 3,
    project: '心血管疾病队列研究',
    center: '广州分院',
    samples: 180,
    status: 'approved',
    stages: [
      { name: '临床科室审核', status: 'approved', date: '2026-05-01' },
      { name: '伦理审批', status: 'approved', date: '2026-05-04' },
      { name: '主中心确认', status: 'approved', date: '2026-05-06' },
    ]
  },
];

const shipments = [
  { id: 'SH-001', from: '上海分院', to: '主中心', samples: 150, status: 'in_transit', date: '2026-05-05' },
  { id: 'SH-002', from: '北京分院', to: '主中心', samples: 200, status: 'delivered', date: '2026-05-04' },
  { id: 'SH-003', from: '广州分院', to: '主中心', samples: 120, status: 'preparing', date: '2026-05-06' },
];

const sampleTypes = ['血清', '血浆', '全血', '组织', '尿液', 'DNA', 'RNA', '细胞'];
const transportMethods = ['冷链运输', '常温运输', '液氮运输'];
const centers = ['北京中心', '上海分中心', '广州分中心', '成都分中心', '武汉分中心'];

export default function ProjectCollaboration() {
  const [showShipmentForm, setShowShipmentForm] = useState(false);
  const [shipmentSamples, setShipmentSamples] = useState([
    { sampleId: '', type: '血清', quantity: '', storageTemp: '-80℃' }
  ]);

  const addShipmentSampleRow = () => {
    setShipmentSamples([...shipmentSamples, { sampleId: '', type: '血清', quantity: '', storageTemp: '-80℃' }]);
  };

  const removeShipmentSampleRow = (index: number) => {
    setShipmentSamples(shipmentSamples.filter((_, i) => i !== index));
  };

  const handleCreateShipment = () => {
    console.log('创建转运单', shipmentSamples);
    setShowShipmentForm(false);
    setShipmentSamples([{ sampleId: '', type: '血清', quantity: '', storageTemp: '-80℃' }]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'border-blue-500 bg-blue-50';
      case 'pending': return 'border-yellow-500 bg-yellow-50';
      case 'completed': return 'border-green-500 bg-green-50';
      default: return 'border-gray-300 bg-white';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return '执行中';
      case 'pending': return '申请中';
      case 'completed': return '已结项';
      default: return status;
    }
  };

  const getStageStatus = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in_progress': return <Clock className="w-5 h-5 text-blue-600 animate-pulse" />;
      case 'pending': return <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-red-600" />;
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">课题协作与多中心管理</h1>
        <p className="text-gray-600">课题管理、任务分发与多中心协作</p>
      </div>

      <div className="mb-6">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="text-sm text-gray-600 mb-1">总课题数</div>
            <div className="text-2xl">28</div>
          </div>
          <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="text-sm text-gray-600 mb-1">执行中</div>
            <div className="text-2xl text-blue-600">12</div>
          </div>
          <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="text-sm text-gray-600 mb-1">申请中</div>
            <div className="text-2xl text-yellow-600">8</div>
          </div>
          <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <div className="text-sm text-gray-600 mb-1">已结项</div>
            <div className="text-2xl text-green-600">8</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">课题看板</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div className="text-sm font-medium mb-3 text-yellow-700 bg-yellow-50 px-3 py-2 rounded">申请中</div>
              {projects.filter(p => p.status === 'pending').map(project => (
                <div key={project.id} className={`mb-3 p-4 rounded-lg border-l-4 ${getStatusColor(project.status)} cursor-pointer hover:shadow-md transition-shadow`}>
                  <h4 className="font-medium mb-2">{project.name}</h4>
                  <div className="text-sm text-gray-600 mb-2">负责人: {project.leader}</div>
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-4 h-4 text-gray-400" />
                    <div className="flex -space-x-2">
                      {project.members.slice(0, 3).map((member, idx) => (
                        <div key={idx} className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white flex items-center justify-center text-white text-xs">
                          {member[0]}
                        </div>
                      ))}
                      {project.members.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">
                          +{project.members.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">采集进度: {project.samples}/{project.target}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="text-sm font-medium mb-3 text-blue-700 bg-blue-50 px-3 py-2 rounded">执行中</div>
              {projects.filter(p => p.status === 'active').map(project => (
                <div key={project.id} className={`mb-3 p-4 rounded-lg border-l-4 ${getStatusColor(project.status)} cursor-pointer hover:shadow-md transition-shadow`}>
                  <h4 className="font-medium mb-2">{project.name}</h4>
                  <div className="text-sm text-gray-600 mb-2">负责人: {project.leader}</div>
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-4 h-4 text-gray-400" />
                    <div className="flex -space-x-2">
                      {project.members.slice(0, 3).map((member, idx) => (
                        <div key={idx} className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white flex items-center justify-center text-white text-xs">
                          {member[0]}
                        </div>
                      ))}
                      {project.members.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">
                          +{project.members.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">采集进度: {project.samples}/{project.target}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="text-sm font-medium mb-3 text-green-700 bg-green-50 px-3 py-2 rounded">已结项</div>
              {projects.filter(p => p.status === 'completed').map(project => (
                <div key={project.id} className={`mb-3 p-4 rounded-lg border-l-4 ${getStatusColor(project.status)} cursor-pointer hover:shadow-md transition-shadow`}>
                  <h4 className="font-medium mb-2">{project.name}</h4>
                  <div className="text-sm text-gray-600 mb-2">负责人: {project.leader}</div>
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-4 h-4 text-gray-400" />
                    <div className="flex -space-x-2">
                      {project.members.slice(0, 3).map((member, idx) => (
                        <div key={idx} className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white flex items-center justify-center text-white text-xs">
                          {member[0]}
                        </div>
                      ))}
                      {project.members.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs">
                          +{project.members.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 mb-1">采集进度: {project.samples}/{project.target}</div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <FileCheck className="w-5 h-5 text-blue-600" />
            <h3>多级审批任务</h3>
          </div>
          <div className="space-y-4">
            {approvalTasks.map(task => (
              <div key={task.id} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-medium">{task.project}</div>
                    <div className="text-sm text-gray-600">{task.center} · {task.samples} 个样本</div>
                  </div>
                </div>
                <div className="space-y-2">
                  {task.stages.map((stage, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      {getStageStatus(stage.status)}
                      <div className="flex-1">
                        <div className="text-sm font-medium">{stage.name}</div>
                        {stage.date && <div className="text-xs text-gray-500">{stage.date}</div>}
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        stage.status === 'approved' ? 'bg-green-100 text-green-700' :
                        stage.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {stage.status === 'approved' ? '已通过' :
                         stage.status === 'in_progress' ? '审批中' : '待审批'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-5 h-5 text-purple-600" />
            <h3>转运单管理</h3>
          </div>
          <div className="space-y-3">
            {shipments.map(shipment => (
              <div key={shipment.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-blue-600">{shipment.id}</div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    shipment.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    shipment.status === 'in_transit' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {shipment.status === 'delivered' ? '已送达' :
                     shipment.status === 'in_transit' ? '运输中' : '准备中'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <span>{shipment.from}</span>
                  <span className="text-gray-400">→</span>
                  <span>{shipment.to}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{shipment.samples} 个样本</span>
                  <span className="text-gray-500">{shipment.date}</span>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowShipmentForm(true)}
            className="w-full mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            生成新转运单
          </button>
        </div>
      </div>

      {/* 生成新转运单弹窗 */}
      {showShipmentForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-purple-600" />
                <div>
                  <h2 className="text-xl font-semibold">生成新转运单</h2>
                  <p className="text-sm text-gray-500">样本转运申请与物流管理</p>
                </div>
              </div>
              <button
                onClick={() => setShowShipmentForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* 转运信息 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  转运信息
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">转运日期 *</label>
                    <input
                      type="date"
                      defaultValue="2026-05-12"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">发出中心 *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>请选择发出中心</option>
                      {centers.map(center => <option key={center}>{center}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">接收中心 *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>请选择接收中心</option>
                      {centers.map(center => <option key={center}>{center}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">运输方式 *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      {transportMethods.map(method => <option key={method}>{method}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">预计到达日期</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">物流公司</label>
                    <input
                      type="text"
                      placeholder="请输入物流公司名称"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div className="col-span-3">
                    <label className="block text-sm mb-2 text-gray-700">转运原因 *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>课题研究需要</option>
                      <option>样本分配</option>
                      <option>质量检测</option>
                      <option>备份存储</option>
                      <option>其他</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 样本明细 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-gray-600" />
                  样本明细
                </h3>
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm w-12">序号</th>
                        <th className="px-4 py-3 text-left text-sm">样本编号 *</th>
                        <th className="px-4 py-3 text-left text-sm">样本类型 *</th>
                        <th className="px-4 py-3 text-left text-sm">数量 *</th>
                        <th className="px-4 py-3 text-left text-sm">存储温度 *</th>
                        <th className="px-4 py-3 text-left text-sm w-20">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shipmentSamples.map((sample, idx) => (
                        <tr key={idx} className="border-t border-gray-100">
                          <td className="px-4 py-3 text-sm text-center text-gray-600">{idx + 1}</td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              placeholder="SMP-2026-XXX"
                              value={sample.sampleId}
                              onChange={(e) => {
                                const updated = [...shipmentSamples];
                                updated[idx].sampleId = e.target.value;
                                setShipmentSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500 text-sm"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={sample.type}
                              onChange={(e) => {
                                const updated = [...shipmentSamples];
                                updated[idx].type = e.target.value;
                                setShipmentSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500 text-sm"
                            >
                              {sampleTypes.map(type => <option key={type}>{type}</option>)}
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              placeholder="1"
                              value={sample.quantity}
                              onChange={(e) => {
                                const updated = [...shipmentSamples];
                                updated[idx].quantity = e.target.value;
                                setShipmentSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500 text-sm"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={sample.storageTemp}
                              onChange={(e) => {
                                const updated = [...shipmentSamples];
                                updated[idx].storageTemp = e.target.value;
                                setShipmentSamples(updated);
                              }}
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-purple-500 text-sm"
                            >
                              <option>-80℃</option>
                              <option>-20℃</option>
                              <option>4℃</option>
                              <option>常温</option>
                            </select>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {shipmentSamples.length > 1 && (
                              <button
                                onClick={() => removeShipmentSampleRow(idx)}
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
                  onClick={addShipmentSampleRow}
                  className="mt-3 px-4 py-2 border border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-sm text-gray-600 w-full"
                >
                  + 添加样本行
                </button>
              </div>

              {/* 运输条件 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-gray-600" />
                  运输条件要求
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">温度监控设备</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">防震包装</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">保温箱</span>
                      </label>
                    </div>
                    <div>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">冰袋/干冰</span>
                      </label>
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm mb-2 text-gray-700">特殊要求说明</label>
                    <textarea
                      placeholder="请输入特殊运输要求..."
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* 联系人信息 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4">联系人信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">发出方联系人 *</label>
                    <input
                      type="text"
                      placeholder="姓名"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">联系电话 *</label>
                    <input
                      type="tel"
                      placeholder="138****5678"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">接收方联系人 *</label>
                    <input
                      type="text"
                      placeholder="姓名"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 text-gray-700">联系电话 *</label>
                    <input
                      type="tel"
                      placeholder="138****5678"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={handleCreateShipment}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
                >
                  <Truck className="w-4 h-4" />
                  生成转运单
                </button>
                <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  生成并打印
                </button>
                <button
                  onClick={() => setShowShipmentForm(false)}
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
