import { useState } from 'react';
import { Building2, Activity, Package, TrendingUp, MapPin, Eye, X, Users, Cpu, FileText, Phone, Mail } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const centers = [
  {
    id: 'CENTER-001',
    name: '北京中心',
    code: 'BJ',
    location: '北京市朝阳区',
    address: '北京市朝阳区建国门外大街1号',
    type: 'main',
    director: '张主任',
    phone: '010-12345678',
    email: 'beijing@biobank.cn',
    sampleCount: 12500,
    activeProjects: 8,
    staff: 25,
    status: 'active',
    lastSync: '2026-05-11 10:30',
    storageCapacity: 20000,
    equipmentCount: 15,
    establishDate: '2020-03-15',
    area: 1200,
    projects: ['糖尿病研究', '心血管疾病研究', '肿瘤标志物研究'],
    equipmentList: [
      { name: '超低温冰箱', count: 8, status: 'normal' },
      { name: '普通冰箱', count: 5, status: 'normal' },
      { name: '液氮罐', count: 2, status: 'normal' }
    ],
    sampleTypes: [
      { type: '血清', count: 4500 },
      { type: '血浆', count: 3200 },
      { type: '组织', count: 2800 },
      { type: 'DNA', count: 2000 }
    ],
    departments: [
      { name: '采集部', staff: 8 },
      { name: '质控部', staff: 6 },
      { name: '技术部', staff: 7 },
      { name: '行政部', staff: 4 }
    ]
  },
  {
    id: 'CENTER-002',
    name: '上海分中心',
    code: 'SH',
    location: '上海市浦东新区',
    address: '上海市浦东新区张江高科技园区科苑路399号',
    type: 'branch',
    director: '李主任',
    phone: '021-87654321',
    email: 'shanghai@biobank.cn',
    sampleCount: 15200,
    activeProjects: 12,
    staff: 30,
    status: 'active',
    lastSync: '2026-05-11 09:45',
    storageCapacity: 25000,
    equipmentCount: 18,
    establishDate: '2020-06-20',
    area: 1500,
    projects: ['肿瘤免疫治疗研究', 'COVID-19研究', '遗传病研究'],
    equipmentList: [
      { name: '超低温冰箱', count: 10, status: 'normal' },
      { name: '普通冰箱', count: 6, status: 'normal' },
      { name: '液氮罐', count: 2, status: 'maintenance' }
    ],
    sampleTypes: [
      { type: '血清', count: 5500 },
      { type: '血浆', count: 4200 },
      { type: '组织', count: 3500 },
      { type: 'RNA', count: 2000 }
    ],
    departments: [
      { name: '采集部', staff: 10 },
      { name: '质控部', staff: 8 },
      { name: '技术部', staff: 8 },
      { name: '行政部', staff: 4 }
    ]
  },
  {
    id: 'CENTER-003',
    name: '广州分中心',
    code: 'GZ',
    location: '广州市天河区',
    address: '广州市天河区天河路600号',
    type: 'branch',
    director: '王主任',
    phone: '020-98765432',
    email: 'guangzhou@biobank.cn',
    sampleCount: 9800,
    activeProjects: 6,
    staff: 20,
    status: 'active',
    lastSync: '2026-05-11 08:20',
    storageCapacity: 15000,
    equipmentCount: 12,
    establishDate: '2020-09-10',
    area: 1000,
    projects: ['心血管疾病研究', '糖尿病研究', '代谢综合征研究'],
    equipmentList: [
      { name: '超低温冰箱', count: 7, status: 'normal' },
      { name: '普通冰箱', count: 4, status: 'normal' },
      { name: '液氮罐', count: 1, status: 'normal' }
    ],
    sampleTypes: [
      { type: '血清', count: 3800 },
      { type: '血浆', count: 2500 },
      { type: '组织', count: 2000 },
      { type: '尿液', count: 1500 }
    ],
    departments: [
      { name: '采集部', staff: 6 },
      { name: '质控部', staff: 5 },
      { name: '技术部', staff: 6 },
      { name: '行政部', staff: 3 }
    ]
  },
  {
    id: 'CENTER-004',
    name: '成都分中心',
    code: 'CD',
    location: '成都市武侯区',
    address: '成都市武侯区人民南路四段1号',
    type: 'branch',
    director: '赵主任',
    phone: '028-13579246',
    email: 'chengdu@biobank.cn',
    sampleCount: 8600,
    activeProjects: 5,
    staff: 18,
    status: 'active',
    lastSync: '2026-05-11 11:00',
    storageCapacity: 12000,
    equipmentCount: 10,
    establishDate: '2021-01-15',
    area: 900,
    projects: ['阿尔茨海默病研究', '帕金森病研究', '神经退行性疾病研究'],
    equipmentList: [
      { name: '超低温冰箱', count: 6, status: 'normal' },
      { name: '普通冰箱', count: 3, status: 'normal' },
      { name: '液氮罐', count: 1, status: 'normal' }
    ],
    sampleTypes: [
      { type: '血清', count: 3200 },
      { type: '血浆', count: 2400 },
      { type: 'DNA', count: 1800 },
      { type: 'RNA', count: 1200 }
    ],
    departments: [
      { name: '采集部', staff: 5 },
      { name: '质控部', staff: 5 },
      { name: '技术部', staff: 5 },
      { name: '行政部', staff: 3 }
    ]
  },
  {
    id: 'CENTER-005',
    name: '武汉分中心',
    code: 'WH',
    location: '武汉市洪山区',
    address: '武汉市洪山区珞瑜路1037号',
    type: 'branch',
    director: '孙主任',
    phone: '027-24680135',
    email: 'wuhan@biobank.cn',
    sampleCount: 7300,
    activeProjects: 4,
    staff: 15,
    status: 'warning',
    lastSync: '2026-05-10 18:30',
    storageCapacity: 10000,
    equipmentCount: 8,
    alert: '数据同步延迟',
    establishDate: '2021-03-20',
    area: 800,
    projects: ['COVID-19研究', '传染病研究', '免疫学研究'],
    equipmentList: [
      { name: '超低温冰箱', count: 5, status: 'normal' },
      { name: '普通冰箱', count: 2, status: 'normal' },
      { name: '液氮罐', count: 1, status: 'normal' }
    ],
    sampleTypes: [
      { type: '血清', count: 2800 },
      { type: '血浆', count: 2200 },
      { type: '组织', count: 1500 },
      { type: 'DNA', count: 800 }
    ],
    departments: [
      { name: '采集部', staff: 4 },
      { name: '质控部', staff: 4 },
      { name: '技术部', staff: 4 },
      { name: '行政部', staff: 3 }
    ]
  },
];

const sampleDistributionData = centers.map(c => ({
  name: c.name,
  samples: c.sampleCount,
  capacity: c.storageCapacity
}));

export default function MultiCenterOverview() {
  const [selectedCenter, setSelectedCenter] = useState(centers[0]);
  const [showDetails, setShowDetails] = useState(false);
  const [detailCenter, setDetailCenter] = useState<typeof centers[0] | null>(null);

  const totalSamples = centers.reduce((sum, c) => sum + c.sampleCount, 0);
  const totalProjects = centers.reduce((sum, c) => sum + c.activeProjects, 0);
  const totalStaff = centers.reduce((sum, c) => sum + c.staff, 0);

  const handleViewDetails = (center: typeof centers[0]) => {
    setDetailCenter(center);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setDetailCenter(null);
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">多中心协作概览</h1>
        <p className="text-gray-600">全国分中心数据监控与协作管理</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">分中心总数</div>
          <div className="text-2xl">{centers.length}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">样本总量</div>
          <div className="text-2xl text-blue-600">{totalSamples.toLocaleString()}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">活跃课题</div>
          <div className="text-2xl text-green-600">{totalProjects}</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">工作人员</div>
          <div className="text-2xl text-purple-600">{totalStaff}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">各中心样本分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={sampleDistributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="samples" fill="#3b82f6" name="当前样本量" />
              <Bar dataKey="capacity" fill="#e5e7eb" name="存储容量" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">中心分布地图</h3>
          <div className="relative h-[300px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
            {centers.map((center, idx) => (
              <div
                key={center.id}
                className="absolute group cursor-pointer"
                style={{
                  left: `${20 + idx * 15}%`,
                  top: `${30 + (idx % 2) * 25}%`
                }}
                onClick={() => setSelectedCenter(center)}
              >
                <div className={`w-5 h-5 rounded-full ${
                  center.status === 'active' ? 'bg-blue-600' : 'bg-yellow-600'
                } animate-pulse`}></div>
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded shadow-lg text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="font-medium">{center.name}</div>
                  <div className="text-gray-600">{center.sampleCount.toLocaleString()} 样本</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-6">
        <div className="p-4 border-b border-gray-200">
          <h3>分中心详情</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">中心名称</th>
                <th className="px-4 py-3 text-left text-sm">编号</th>
                <th className="px-4 py-3 text-left text-sm">类型</th>
                <th className="px-4 py-3 text-left text-sm">负责人</th>
                <th className="px-4 py-3 text-left text-sm">样本量</th>
                <th className="px-4 py-3 text-left text-sm">活跃课题</th>
                <th className="px-4 py-3 text-left text-sm">设备数</th>
                <th className="px-4 py-3 text-left text-sm">最后同步</th>
                <th className="px-4 py-3 text-left text-sm">状态</th>
                <th className="px-4 py-3 text-left text-sm">操作</th>
              </tr>
            </thead>
            <tbody>
              {centers.map((center) => (
                <tr
                  key={center.id}
                  className={`border-t border-gray-100 hover:bg-gray-50 cursor-pointer ${
                    selectedCenter.id === center.id ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => setSelectedCenter(center)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Building2 className={`w-5 h-5 ${center.type === 'main' ? 'text-blue-600' : 'text-gray-400'}`} />
                      <span className="font-medium">{center.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{center.code}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      center.type === 'main' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {center.type === 'main' ? '主中心' : '分中心'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">{center.director}</td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-blue-600" />
                      {center.sampleCount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{center.activeProjects}</td>
                  <td className="px-4 py-3 text-sm">{center.equipmentCount}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{center.lastSync}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Activity className={`w-4 h-4 ${center.status === 'active' ? 'text-green-600' : 'text-yellow-600'}`} />
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        center.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {center.status === 'active' ? '正常' : '预警'}
                      </span>
                    </div>
                    {center.alert && <div className="text-xs text-yellow-600 mt-1">{center.alert}</div>}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() => handleViewDetails(center)}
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

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="mb-4">{selectedCenter.name} - 详细信息</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium mb-3 text-sm text-gray-600">基本信息</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">地址:</span>
                <span>{selectedCenter.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">负责人:</span>
                <span>{selectedCenter.director}</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">联系电话:</span>
                <span>{selectedCenter.phone}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3 text-sm text-gray-600">运营数据</h4>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-xs text-blue-700 mb-1">样本存储</div>
                <div className="text-lg font-semibold text-blue-600">
                  {selectedCenter.sampleCount.toLocaleString()} / {selectedCenter.storageCapacity.toLocaleString()}
                </div>
                <div className="w-full bg-blue-200 rounded-full h-1.5 mt-2">
                  <div
                    className="bg-blue-600 h-1.5 rounded-full"
                    style={{ width: `${(selectedCenter.sampleCount / selectedCenter.storageCapacity) * 100}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-green-50 rounded-lg">
                  <div className="text-xs text-green-700">活跃课题</div>
                  <div className="text-lg font-semibold text-green-600">{selectedCenter.activeProjects}</div>
                </div>
                <div className="p-2 bg-purple-50 rounded-lg">
                  <div className="text-xs text-purple-700">工作人员</div>
                  <div className="text-lg font-semibold text-purple-600">{selectedCenter.staff}</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-3 text-sm text-gray-600">设备状态</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm">设备总数</span>
                <span className="font-semibold">{selectedCenter.equipmentCount}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                <span className="text-sm text-green-700">正常运行</span>
                <span className="font-semibold text-green-600">{selectedCenter.equipmentCount - 1}</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                <span className="text-sm text-yellow-700">维护中</span>
                <span className="font-semibold text-yellow-600">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 分中心详情弹窗 */}
      {showDetails && detailCenter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  detailCenter.type === 'main' ? 'bg-blue-600' : 'bg-purple-600'
                }`}>
                  <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{detailCenter.name}</h2>
                  <p className="text-sm text-gray-500">
                    {detailCenter.type === 'main' ? '主中心' : '分中心'} · {detailCenter.code}
                  </p>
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
                <Activity className={`w-5 h-5 ${detailCenter.status === 'active' ? 'text-green-600' : 'text-yellow-600'}`} />
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                  detailCenter.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {detailCenter.status === 'active' ? '运行正常' : '预警状态'}
                </span>
                <span className="text-sm text-gray-500">最后同步: {detailCenter.lastSync}</span>
              </div>

              {/* 基本信息 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-gray-600" />
                  基本信息
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">中心编号</label>
                    <div className="font-medium">{detailCenter.code}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">负责人</label>
                    <div className="font-medium">{detailCenter.director}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">成立日期</label>
                    <div className="font-medium">{detailCenter.establishDate}</div>
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm text-gray-600 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      详细地址
                    </label>
                    <div className="font-medium">{detailCenter.address}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">占地面积</label>
                    <div className="font-medium">{detailCenter.area} m²</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      联系电话
                    </label>
                    <div className="font-medium">{detailCenter.phone}</div>
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm text-gray-600 flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      电子邮箱
                    </label>
                    <div className="font-medium">{detailCenter.email}</div>
                  </div>
                </div>
              </div>

              {/* 运营数据 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-gray-600" />
                  运营数据
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-5 h-5" />
                      <span className="text-sm">样本总量</span>
                    </div>
                    <div className="text-2xl font-semibold">{detailCenter.sampleCount.toLocaleString()}</div>
                    <div className="text-xs mt-1 opacity-90">
                      容量: {detailCenter.storageCapacity.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-5 h-5" />
                      <span className="text-sm">活跃课题</span>
                    </div>
                    <div className="text-2xl font-semibold">{detailCenter.activeProjects}</div>
                    <div className="text-xs mt-1 opacity-90">正在执行中</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-5 h-5" />
                      <span className="text-sm">工作人员</span>
                    </div>
                    <div className="text-2xl font-semibold">{detailCenter.staff}</div>
                    <div className="text-xs mt-1 opacity-90">在职人员</div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Cpu className="w-5 h-5" />
                      <span className="text-sm">设备总数</span>
                    </div>
                    <div className="text-2xl font-semibold">{detailCenter.equipmentCount}</div>
                    <div className="text-xs mt-1 opacity-90">运行中</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                {/* 样本类型分布 */}
                <div>
                  <h3 className="font-semibold mb-4">样本类型分布</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={detailCenter.sampleTypes}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ type, percent }) => `${type} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                        >
                          {detailCenter.sampleTypes.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][index % 4]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-2 mt-4">
                      {detailCenter.sampleTypes.map((item, idx) => (
                        <div key={idx} className="text-sm">
                          <span className="text-gray-600">{item.type}:</span>
                          <span className="font-medium ml-1">{item.count.toLocaleString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 设备配置 */}
                <div>
                  <h3 className="font-semibold mb-4">设备配置</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="space-y-3">
                      {detailCenter.equipmentList.map((eq, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg">
                          <div className="flex items-center gap-3">
                            <Cpu className="w-5 h-5 text-gray-400" />
                            <div>
                              <div className="font-medium">{eq.name}</div>
                              <div className="text-xs text-gray-500">{eq.count} 台</div>
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            eq.status === 'normal' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {eq.status === 'normal' ? '正常' : '维护中'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 部门配置 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-600" />
                  部门配置
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  {detailCenter.departments.map((dept, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-2">{dept.name}</div>
                      <div className="text-2xl font-semibold text-blue-600">{dept.staff}</div>
                      <div className="text-xs text-gray-500 mt-1">人</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 参与课题 */}
              <div className="mb-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  参与课题
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex flex-wrap gap-2">
                    {detailCenter.projects.map((project, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {project}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  数据同步
                </button>
                <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  导出报告
                </button>
                <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  查看样本
                </button>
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
    </div>
  );
}
