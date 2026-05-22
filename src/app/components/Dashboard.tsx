import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { AlertCircle, Thermometer, Package, Clock } from 'lucide-react';

const trendData = [
  { month: '1月', samples: 4000 },
  { month: '2月', samples: 4500 },
  { month: '3月', samples: 5200 },
  { month: '4月', samples: 5800 },
  { month: '5月', samples: 6500 },
];

const miniTrendData = [120, 132, 101, 134, 90, 130, 110];

const alerts = [
  { id: 1, type: 'equipment', title: '超低温冰箱温度异常', location: '主实验室 A-01', severity: 'high', time: '2分钟前' },
  { id: 2, type: 'inventory', title: '冻存管库存不足', item: '1.8ml冻存管', remaining: 50, time: '30分钟前' },
  { id: 3, type: 'qc', title: '质控任务超期提醒', task: '血清样本质检', overdue: '2天', time: '1小时前' },
];

const centers = [
  { name: '北京中心', x: 60, y: 30, samples: 12500 },
  { name: '上海中心', x: 75, y: 50, samples: 15200 },
  { name: '广州中心', x: 65, y: 75, samples: 9800 },
  { name: '成都中心', x: 45, y: 55, samples: 8600 },
];

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">综合工作台</h1>
        <p className="text-gray-600">生物样本库全景数据监控</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">样本总数</span>
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="text-3xl mb-2">46,100</div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-green-600">↑ 8.2%</span>
            <ResponsiveContainer width="60%" height={30}>
              <LineChart data={miniTrendData.map((v, i) => ({ index: i, v }))}>
                <Line type="monotone" dataKey="v" stroke="#3b82f6" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">在库样本量</span>
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <Thermometer className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="text-3xl mb-2">38,950</div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-green-600">↑ 5.4%</span>
            <ResponsiveContainer width="60%" height={30}>
              <LineChart data={miniTrendData.map((v, i) => ({ index: i, v: v * 0.9 }))}>
                <Line type="monotone" dataKey="v" stroke="#10b981" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">本月出入库转化率</span>
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="text-3xl mb-2">15.4%</div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-red-600">↓ 2.1%</span>
            <ResponsiveContainer width="60%" height={30}>
              <LineChart data={miniTrendData.map((v, i) => ({ index: i, v: v * 0.7 }))}>
                <Line type="monotone" dataKey="v" stroke="#a855f7" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600">活跃课题数</span>
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-orange-600" />
            </div>
          </div>
          <div className="text-3xl mb-2">28</div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-green-600">↑ 3</span>
            <ResponsiveContainer width="60%" height={30}>
              <LineChart data={miniTrendData.map((v, i) => ({ index: i, v: v * 0.3 }))}>
                <Line type="monotone" dataKey="v" stroke="#f97316" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg mb-4">样本增长趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorSamples" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="samples" stroke="#3b82f6" fillOpacity={1} fill="url(#colorSamples)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg mb-4">全国分中心分布</h3>
          <div className="relative h-[300px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
            {centers.map((center) => (
              <div
                key={center.name}
                className="absolute group cursor-pointer"
                style={{ left: `${center.x}%`, top: `${center.y}%` }}
              >
                <div className="w-4 h-4 bg-blue-600 rounded-full animate-pulse"></div>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded shadow-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="font-medium">{center.name}</div>
                  <div className="text-gray-600 text-xs">{center.samples.toLocaleString()} 样本</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg">实时预警中心</h3>
          <span className="px-3 py-1 bg-red-50 text-red-600 text-sm rounded-full">{alerts.length} 条待处理</span>
        </div>
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${
                alert.type === 'equipment' ? 'bg-red-100' : alert.type === 'inventory' ? 'bg-orange-100' : 'bg-yellow-100'
              }`}>
                <AlertCircle className={`w-5 h-5 ${
                  alert.type === 'equipment' ? 'text-red-600' : alert.type === 'inventory' ? 'text-orange-600' : 'text-yellow-600'
                }`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">{alert.title}</span>
                  <span className="text-sm text-gray-500">{alert.time}</span>
                </div>
                <div className="text-sm text-gray-600">
                  {'location' in alert && `位置: ${alert.location}`}
                  {'item' in alert && `物料: ${alert.item} | 剩余: ${alert.remaining} 个`}
                  {'task' in alert && `任务: ${alert.task} | 已超期: ${alert.overdue}`}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
