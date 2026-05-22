import { useState } from 'react';
import { Truck, Plus, X, Package, Calendar, MapPin, Thermometer, CheckCircle, Clock, XCircle, AlertCircle, Eye, FileText, Users } from 'lucide-react';

const sampleTypes = ['血清', '血浆', '全血', '组织', '尿液', 'DNA', 'RNA', '细胞'];
const transportMethods = ['冷链运输', '常温运输', '液氮运输'];
const centers = ['北京中心', '上海分中心', '广州分中心', '成都分中心', '武汉分中心'];

const approvalTasks = [
  {
    id: 'APR-2026-001',
    shipmentId: 'SH-2026-001',
    project: '糖尿病标志物研究',
    fromCenter: '上海分中心',
    toCenter: '北京中心',
    sampleCount: 200,
    applicant: '李医生',
    applyDate: '2026-05-10',
    status: 'clinical_review',
    stages: [
      { name: '申请人提交', status: 'approved', approver: '李医生', date: '2026-05-10 09:00' },
      { name: '发出中心审核', status: 'in_progress', approver: '上海-张主任', date: null },
      { name: '接收中心确认', status: 'pending', approver: '北京-王主任', date: null },
      { name: '质控部审批', status: 'pending', approver: '质控-赵主管', date: null },
    ]
  },
  {
    id: 'APR-2026-002',
    shipmentId: 'SH-2026-002',
    project: '肿瘤免疫治疗研究',
    fromCenter: '北京中心',
    toCenter: '广州分中心',
    sampleCount: 150,
    applicant: '钱研究员',
    applyDate: '2026-05-09',
    status: 'receiving_confirm',
    stages: [
      { name: '申请人提交', status: 'approved', approver: '钱研究员', date: '2026-05-09 10:30' },
      { name: '发出中心审核', status: 'approved', approver: '北京-张主任', date: '2026-05-09 14:20' },
      { name: '接收中心确认', status: 'in_progress', approver: '广州-王主任', date: null },
      { name: '质控部审批', status: 'pending', approver: '质控-赵主管', date: null },
    ]
  },
  {
    id: 'APR-2026-003',
    shipmentId: 'SH-2026-003',
    project: '心血管疾病研究',
    fromCenter: '广州分中心',
    toCenter: '上海分中心',
    sampleCount: 180,
    applicant: '孙教授',
    applyDate: '2026-05-08',
    status: 'approved',
    stages: [
      { name: '申请人提交', status: 'approved', approver: '孙教授', date: '2026-05-08 09:00' },
      { name: '发出中心审核', status: 'approved', approver: '广州-王主任', date: '2026-05-08 11:30' },
      { name: '接收中心确认', status: 'approved', approver: '上海-李主任', date: '2026-05-08 15:00' },
      { name: '质控部审批', status: 'approved', approver: '质控-赵主管', date: '2026-05-08 16:30' },
    ]
  },
];

const shipments = [
  {
    id: 'SH-2026-001',
    from: '上海分中心',
    to: '北京中心',
    samples: 150,
    status: 'in_transit',
    shipDate: '2026-05-10',
    estimatedArrival: '2026-05-11',
    trackingNo: 'SF1234567890',
    transportMethod: '冷链运输',
    temperature: '-80℃',
    contact: '李医生',
    phone: '138****5678'
  },
  {
    id: 'SH-2026-002',
    from: '北京中心',
    to: '广州分中心',
    samples: 200,
    status: 'delivered',
    shipDate: '2026-05-08',
    estimatedArrival: '2026-05-09',
    actualArrival: '2026-05-09',
    trackingNo: 'SF0987654321',
    transportMethod: '冷链运输',
    temperature: '-80℃',
    contact: '钱研究员',
    phone: '139****1234'
  },
  {
    id: 'SH-2026-003',
    from: '广州分中心',
    to: '成都分中心',
    samples: 120,
    status: 'preparing',
    shipDate: '2026-05-12',
    estimatedArrival: '2026-05-13',
    trackingNo: '-',
    transportMethod: '液氮运输',
    temperature: '-196℃',
    contact: '周技师',
    phone: '137****9876'
  },
];

export default function ShipmentManagement() {
  const [showShipmentForm, setShowShipmentForm] = useState(false);
  const [showApprovalDetail, setShowApprovalDetail] = useState(false);
  const [showShipmentDetail, setShowShipmentDetail] = useState(false);
  const [selectedApproval, setSelectedApproval] = useState<typeof approvalTasks[0] | null>(null);
  const [selectedShipment, setSelectedShipment] = useState<typeof shipments[0] | null>(null);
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

  const handleViewApproval = (approval: typeof approvalTasks[0]) => {
    setSelectedApproval(approval);
    setShowApprovalDetail(true);
  };

  const handleViewShipment = (shipment: typeof shipments[0]) => {
    setSelectedShipment(shipment);
    setShowShipmentDetail(true);
  };

  const getStageStatus = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in_progress': return <Clock className="w-5 h-5 text-blue-600 animate-pulse" />;
      case 'pending': return <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getShipmentStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'in_transit': return 'bg-blue-100 text-blue-700';
      case 'preparing': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getShipmentStatusText = (status: string) => {
    switch (status) {
      case 'delivered': return '已送达';
      case 'in_transit': return '运输中';
      case 'preparing': return '准备中';
      default: return status;
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">样本转运管理</h1>
          <p className="text-gray-600">转运审批、物流跟踪与签收管理</p>
        </div>
        <button
          onClick={() => setShowShipmentForm(true)}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          生成新转运单
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">待审批</div>
          <div className="text-2xl text-yellow-600">5</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">运输中</div>
          <div className="text-2xl text-blue-600">8</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已送达</div>
          <div className="text-2xl text-green-600">23</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">本月转运</div>
          <div className="text-2xl">36</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* 多级审批任务 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3>转运审批任务</h3>
            <span className="ml-auto px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
              {approvalTasks.filter(t => t.status !== 'approved').length} 待处理
            </span>
          </div>
          <div className="space-y-4">
            {approvalTasks.map(task => (
              <div key={task.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-medium text-blue-600">{task.shipmentId}</div>
                    <div className="text-sm text-gray-600">{task.project}</div>
                  </div>
                  <button
                    onClick={() => handleViewApproval(task)}
                    className="px-3 py-1 border border-blue-600 text-blue-600 rounded hover:bg-blue-50 transition-colors text-sm flex items-center gap-1"
                  >
                    <Eye className="w-4 h-4" />
                    查看
                  </button>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{task.fromCenter}</span>
                  <span className="text-gray-400">→</span>
                  <span>{task.toCenter}</span>
                  <span className="ml-2 text-gray-400">|</span>
                  <Package className="w-4 h-4" />
                  <span>{task.sampleCount} 个样本</span>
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

        {/* 转运单管理 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-5 h-5 text-purple-600" />
            <h3>转运单管理</h3>
          </div>
          <div className="space-y-3">
            {shipments.map(shipment => (
              <div
                key={shipment.id}
                className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                onClick={() => handleViewShipment(shipment)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-purple-600">{shipment.id}</div>
                  <span className={`px-2 py-1 rounded text-xs ${getShipmentStatusColor(shipment.status)}`}>
                    {getShipmentStatusText(shipment.status)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{shipment.from}</span>
                  <span className="text-gray-400">→</span>
                  <span>{shipment.to}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Package className="w-4 h-4" />
                    {shipment.samples} 个样本
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Thermometer className="w-4 h-4" />
                    {shipment.temperature}
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    {shipment.shipDate}
                  </div>
                  <div className="text-gray-500 text-xs">
                    {shipment.trackingNo}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 审批详情弹窗 */}
      {showApprovalDetail && selectedApproval && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-blue-600" />
                <div>
                  <h2 className="text-xl font-semibold">转运审批详情</h2>
                  <p className="text-sm text-gray-500">{selectedApproval.shipmentId}</p>
                </div>
              </div>
              <button
                onClick={() => setShowApprovalDetail(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h3 className="font-semibold mb-4">基本信息</h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">转运单号</label>
                    <div className="font-medium">{selectedApproval.shipmentId}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">关联课题</label>
                    <div className="font-medium">{selectedApproval.project}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">发出中心</label>
                    <div className="font-medium">{selectedApproval.fromCenter}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">接收中心</label>
                    <div className="font-medium">{selectedApproval.toCenter}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">样本数量</label>
                    <div className="font-medium">{selectedApproval.sampleCount} 个</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">申请时间</label>
                    <div className="font-medium">{selectedApproval.applyDate}</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">审批流程</h3>
                <div className="space-y-3">
                  {selectedApproval.stages.map((stage, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      {getStageStatus(stage.status)}
                      <div className="flex-1">
                        <div className="font-medium mb-1">{stage.name}</div>
                        <div className="text-sm text-gray-600">审批人: {stage.approver}</div>
                        {stage.date && <div className="text-xs text-gray-500 mt-1">{stage.date}</div>}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs ${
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

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                {selectedApproval.status !== 'approved' && (
                  <>
                    <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      通过审批
                    </button>
                    <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                      驳回申请
                    </button>
                  </>
                )}
                <button
                  onClick={() => setShowApprovalDetail(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ml-auto"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 转运单详情弹窗 */}
      {showShipmentDetail && selectedShipment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-purple-600" />
                <div>
                  <h2 className="text-xl font-semibold">转运单详情</h2>
                  <p className="text-sm text-gray-500">{selectedShipment.id}</p>
                </div>
              </div>
              <button
                onClick={() => setShowShipmentDetail(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-center gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getShipmentStatusColor(selectedShipment.status)}`}>
                  {getShipmentStatusText(selectedShipment.status)}
                </span>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">转运信息</h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">转运单号</label>
                    <div className="font-medium">{selectedShipment.id}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">物流单号</label>
                    <div className="font-medium">{selectedShipment.trackingNo}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">发出中心</label>
                    <div className="font-medium">{selectedShipment.from}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">接收中心</label>
                    <div className="font-medium">{selectedShipment.to}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">运输方式</label>
                    <div className="font-medium">{selectedShipment.transportMethod}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">存储温度</label>
                    <div className="font-medium">{selectedShipment.temperature}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">发出日期</label>
                    <div className="font-medium">{selectedShipment.shipDate}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">
                      {selectedShipment.actualArrival ? '实际到达' : '预计到达'}
                    </label>
                    <div className="font-medium">
                      {selectedShipment.actualArrival || selectedShipment.estimatedArrival}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">联系人</label>
                    <div className="font-medium">{selectedShipment.contact}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">联系电话</label>
                    <div className="font-medium">{selectedShipment.phone}</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">样本清单</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600">样本总数</div>
                      <div className="text-2xl font-semibold text-purple-600">{selectedShipment.samples}</div>
                    </div>
                    <button className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors text-sm">
                      查看详细清单
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                {selectedShipment.status === 'in_transit' && (
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    追踪物流
                  </button>
                )}
                {selectedShipment.status === 'delivered' && (
                  <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    查看签收记录
                  </button>
                )}
                <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  打印转运单
                </button>
                <button
                  onClick={() => setShowShipmentDetail(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ml-auto"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                      placeholder="顺丰、京东等"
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
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-600" />
                  联系人信息
                </h3>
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
                  提交审批
                </button>
                <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  保存草稿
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
