import { useState } from 'react';
import { ClipboardCheck, AlertCircle, CheckCircle, Clock } from 'lucide-react';

export default function QualityControl() {
  const [qcTasks] = useState([
    {
      id: 'QC-2026-001',
      type: '样本接收质检',
      sampleBatch: 'IN-2026-001',
      assignee: '李质检员',
      dueDate: '2026-05-12',
      status: 'in_progress',
      priority: 'high',
      checkpoints: [
        { name: '外观检查', status: 'completed', result: '合格' },
        { name: '温度记录', status: 'completed', result: '合格' },
        { name: '标签核对', status: 'in_progress', result: null },
        { name: '数量核对', status: 'pending', result: null },
      ]
    },
    {
      id: 'QC-2026-002',
      type: '设备校准验证',
      equipment: '超低温冰箱A01',
      assignee: '王工程师',
      dueDate: '2026-05-15',
      status: 'pending',
      priority: 'medium',
      checkpoints: [
        { name: '温度准确性', status: 'pending', result: null },
        { name: '温度均匀性', status: 'pending', result: null },
        { name: '报警功能', status: 'pending', result: null },
      ]
    },
    {
      id: 'QC-2026-003',
      type: '样本质量抽检',
      sampleBatch: 'SMP-2026-A',
      assignee: '赵技师',
      dueDate: '2026-05-10',
      status: 'completed',
      priority: 'high',
      checkpoints: [
        { name: 'DNA浓度检测', status: 'completed', result: '合格' },
        { name: '纯度检测', status: 'completed', result: '合格' },
        { name: '完整性评估', status: 'completed', result: '合格' },
      ]
    },
    {
      id: 'QC-2026-004',
      type: '环境监测',
      location: '主实验室A区',
      assignee: '孙技师',
      dueDate: '2026-05-09',
      status: 'overdue',
      priority: 'high',
      checkpoints: [
        { name: '温度监测', status: 'pending', result: null },
        { name: '湿度监测', status: 'pending', result: null },
        { name: '洁净度检测', status: 'pending', result: null },
      ]
    },
  ]);

  const [nonconformities] = useState([
    {
      id: 'NC-2026-001',
      date: '2026-05-05',
      type: '样本标签错误',
      severity: 'minor',
      description: '样本编号与登记信息不符',
      status: 'processing',
      corrective: '重新核对并更正标签',
      responsible: '张技师'
    },
    {
      id: 'NC-2026-002',
      date: '2026-05-03',
      type: '温度异常',
      severity: 'major',
      description: '冰箱B02温度波动超出范围',
      status: 'completed',
      corrective: '设备维修并转移样本',
      responsible: '王工程师'
    },
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'in_progress':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '已完成';
      case 'in_progress': return '进行中';
      case 'overdue': return '已超期';
      default: return '待开始';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">质量控制流程</h1>
        <p className="text-gray-600">质检任务管理与不合格品处理</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">待开始</div>
          <div className="text-2xl">8</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">进行中</div>
          <div className="text-2xl text-blue-600">12</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已完成</div>
          <div className="text-2xl text-green-600">156</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已超期</div>
          <div className="text-2xl text-red-600">2</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-6">
        <div className="p-4 border-b border-gray-200">
          <h3>质检任务</h3>
        </div>
        <div className="p-4 space-y-4">
          {qcTasks.map((task) => (
            <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  {getStatusIcon(task.status)}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-medium">{task.type}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        task.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {task.priority === 'high' ? '高优先级' : '中优先级'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>任务编号: <span className="text-blue-600">{task.id}</span></div>
                      {'sampleBatch' in task && <div>样本批次: {task.sampleBatch}</div>}
                      {'equipment' in task && <div>设备: {task.equipment}</div>}
                      {'location' in task && <div>位置: {task.location}</div>}
                      <div>负责人: {task.assignee}</div>
                      <div>截止日期: <span className={task.status === 'overdue' ? 'text-red-600 font-medium' : ''}>{task.dueDate}</span></div>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(task.status)}`}>
                  {getStatusText(task.status)}
                </span>
              </div>

              <div className="mt-4 bg-gray-50 rounded-lg p-3">
                <div className="text-sm font-medium mb-2">检查点进度</div>
                <div className="space-y-2">
                  {task.checkpoints.map((checkpoint, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {checkpoint.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-600" />}
                        {checkpoint.status === 'in_progress' && <Clock className="w-4 h-4 text-blue-600" />}
                        {checkpoint.status === 'pending' && <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />}
                        <span className="text-sm">{checkpoint.name}</span>
                      </div>
                      {checkpoint.result && (
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          checkpoint.result === '合格' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {checkpoint.result}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-200">
          <h3>不合格品处理记录</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">编号</th>
                <th className="px-4 py-3 text-left text-sm">发现日期</th>
                <th className="px-4 py-3 text-left text-sm">不合格类型</th>
                <th className="px-4 py-3 text-left text-sm">严重程度</th>
                <th className="px-4 py-3 text-left text-sm">问题描述</th>
                <th className="px-4 py-3 text-left text-sm">纠正措施</th>
                <th className="px-4 py-3 text-left text-sm">责任人</th>
                <th className="px-4 py-3 text-left text-sm">状态</th>
              </tr>
            </thead>
            <tbody>
              {nonconformities.map((nc) => (
                <tr key={nc.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-blue-600">{nc.id}</td>
                  <td className="px-4 py-3 text-sm">{nc.date}</td>
                  <td className="px-4 py-3 text-sm">{nc.type}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      nc.severity === 'major' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {nc.severity === 'major' ? '严重' : '轻微'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">{nc.description}</td>
                  <td className="px-4 py-3 text-sm">{nc.corrective}</td>
                  <td className="px-4 py-3 text-sm">{nc.responsible}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      nc.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {nc.status === 'completed' ? '已完成' : '处理中'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
