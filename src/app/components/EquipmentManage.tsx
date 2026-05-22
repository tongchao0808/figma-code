import { useState } from 'react';
import { Cpu, Thermometer, Activity, AlertTriangle, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const temperatureData = [
  { time: '00:00', temp: -79.8 },
  { time: '04:00', temp: -80.1 },
  { time: '08:00', temp: -79.9 },
  { time: '12:00', temp: -80.2 },
  { time: '16:00', temp: -80.0 },
  { time: '20:00', temp: -79.7 },
  { time: '24:00', temp: -80.1 },
];

export default function EquipmentManage() {
  const [equipmentList] = useState([
    {
      id: 'EQP-A01',
      name: '超低温冰箱A01',
      type: '-80℃冰箱',
      location: '主实验室A区',
      status: 'normal',
      temperature: -80.1,
      lastMaintenance: '2026-03-15',
      nextCalibration: '2026-09-15',
      runningDays: 1520
    },
    {
      id: 'EQP-B02',
      name: '超低温冰箱B02',
      type: '-80℃冰箱',
      location: '主实验室B区',
      status: 'warning',
      temperature: -78.5,
      lastMaintenance: '2026-02-10',
      nextCalibration: '2026-08-10',
      runningDays: 1580,
      alert: '温度偏高'
    },
    {
      id: 'EQP-C03',
      name: '普通冰箱C03',
      type: '4℃冰箱',
      location: '辅助实验室',
      status: 'normal',
      temperature: 4.2,
      lastMaintenance: '2026-04-01',
      nextCalibration: '2026-10-01',
      runningDays: 850
    },
    {
      id: 'EQP-D04',
      name: '液氮罐D04',
      type: '液氮罐',
      location: '主实验室C区',
      status: 'maintenance',
      temperature: -196,
      lastMaintenance: '2026-05-01',
      nextCalibration: '2026-11-01',
      runningDays: 420,
      alert: '维护中'
    },
  ]);

  const [maintenanceRecords] = useState([
    {
      id: 'MT-2026-001',
      equipment: '超低温冰箱A01',
      date: '2026-03-15',
      type: '定期保养',
      technician: '王工程师',
      result: '正常',
      nextDate: '2026-09-15'
    },
    {
      id: 'MT-2026-002',
      equipment: '超低温冰箱B02',
      date: '2026-02-10',
      type: '故障维修',
      technician: '李工程师',
      result: '已修复',
      nextDate: '2026-08-10'
    },
  ]);

  const [selectedEquipment, setSelectedEquipment] = useState(equipmentList[0]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-100 text-green-700';
      case 'warning': return 'bg-yellow-100 text-yellow-700';
      case 'alert': return 'bg-red-100 text-red-700';
      case 'maintenance': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'normal': return '正常';
      case 'warning': return '预警';
      case 'alert': return '报警';
      case 'maintenance': return '维护中';
      default: return '未知';
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">设备管理</h1>
        <p className="text-gray-600">设备监控、维护与校准管理</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">设备总数</div>
          <div className="text-2xl">24</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">运行正常</div>
          <div className="text-2xl text-green-600">20</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">预警状态</div>
          <div className="text-2xl text-yellow-600">3</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">维护中</div>
          <div className="text-2xl text-blue-600">1</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3>{selectedEquipment.name} - 温度监控</h3>
            <select
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedEquipment.id}
              onChange={(e) => {
                const eq = equipmentList.find(eq => eq.id === e.target.value);
                if (eq) setSelectedEquipment(eq);
              }}
            >
              {equipmentList.map(eq => (
                <option key={eq.id} value={eq.id}>{eq.name}</option>
              ))}
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" />
              <YAxis domain={[-81, -79]} />
              <Tooltip />
              <Line type="monotone" dataKey="temp" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-blue-700 font-medium">当前温度</div>
              <div className="text-2xl text-blue-600 mt-1">{selectedEquipment.temperature}℃</div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-green-700 font-medium">最高温度</div>
              <div className="text-2xl text-green-600 mt-1">-79.7℃</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <div className="text-purple-700 font-medium">最低温度</div>
              <div className="text-2xl text-purple-600 mt-1">-80.2℃</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">维护校准提醒</h3>
          <div className="space-y-3">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                <span className="font-medium text-sm">即将到期</span>
              </div>
              <div className="text-sm text-gray-700">
                <div>超低温冰箱A01</div>
                <div className="text-xs text-gray-500 mt-1">校准截止: 2026-09-15</div>
                <div className="text-xs text-yellow-600 font-medium">127天后</div>
              </div>
            </div>

            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span className="font-medium text-sm">温度异常</span>
              </div>
              <div className="text-sm text-gray-700">
                <div>超低温冰箱B02</div>
                <div className="text-xs text-red-600 mt-1">当前: -78.5℃ (标准: -80±2℃)</div>
              </div>
            </div>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-sm">维护中</span>
              </div>
              <div className="text-sm text-gray-700">
                <div>液氮罐D04</div>
                <div className="text-xs text-gray-500 mt-1">预计完成: 2026-05-13</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-6">
        <div className="p-4 border-b border-gray-200">
          <h3>设备列表</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">设备编号</th>
                <th className="px-4 py-3 text-left text-sm">设备名称</th>
                <th className="px-4 py-3 text-left text-sm">类型</th>
                <th className="px-4 py-3 text-left text-sm">位置</th>
                <th className="px-4 py-3 text-left text-sm">当前温度</th>
                <th className="px-4 py-3 text-left text-sm">运行天数</th>
                <th className="px-4 py-3 text-left text-sm">下次校准</th>
                <th className="px-4 py-3 text-left text-sm">状态</th>
                <th className="px-4 py-3 text-left text-sm">操作</th>
              </tr>
            </thead>
            <tbody>
              {equipmentList.map((eq) => (
                <tr key={eq.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-blue-600">{eq.id}</td>
                  <td className="px-4 py-3 text-sm">{eq.name}</td>
                  <td className="px-4 py-3 text-sm">{eq.type}</td>
                  <td className="px-4 py-3 text-sm">{eq.location}</td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Thermometer className={`w-4 h-4 ${eq.status === 'warning' ? 'text-yellow-600' : 'text-blue-600'}`} />
                      {eq.temperature}℃
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">{eq.runningDays} 天</td>
                  <td className="px-4 py-3 text-sm">{eq.nextCalibration}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(eq.status)}`}>
                      {getStatusText(eq.status)}
                    </span>
                    {eq.alert && <div className="text-xs text-red-600 mt-1">{eq.alert}</div>}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button className="text-blue-600 hover:text-blue-700 mr-3">监控</button>
                    <button className="text-gray-600 hover:text-gray-700">维护</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-200">
          <h3>维护校准记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">记录编号</th>
                <th className="px-4 py-3 text-left text-sm">设备名称</th>
                <th className="px-4 py-3 text-left text-sm">日期</th>
                <th className="px-4 py-3 text-left text-sm">维护类型</th>
                <th className="px-4 py-3 text-left text-sm">技术人员</th>
                <th className="px-4 py-3 text-left text-sm">结果</th>
                <th className="px-4 py-3 text-left text-sm">下次维护</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceRecords.map((record) => (
                <tr key={record.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-blue-600">{record.id}</td>
                  <td className="px-4 py-3 text-sm">{record.equipment}</td>
                  <td className="px-4 py-3 text-sm">{record.date}</td>
                  <td className="px-4 py-3 text-sm">{record.type}</td>
                  <td className="px-4 py-3 text-sm">{record.technician}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                      {record.result}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">{record.nextDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
