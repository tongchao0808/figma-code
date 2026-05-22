import { useState } from 'react';
import { RefreshCw, Upload, CheckCircle, AlertCircle, Clock, Database, FileText, Download, Eye, X, TrendingUp } from 'lucide-react';

const collectionTasks = [
  {
    id: 'TASK-2026-001',
    project: '糖尿病标志物研究',
    center: '上海分中心',
    targetSamples: 500,
    collectedSamples: 342,
    status: 'in_progress',
    deadline: '2026-06-30',
    sampleTypes: ['血清', '血浆'],
    description: '采集2型糖尿病患者样本'
  },
  {
    id: 'TASK-2026-002',
    project: '肿瘤免疫治疗研究',
    center: '广州分中心',
    targetSamples: 300,
    collectedSamples: 280,
    status: 'in_progress',
    deadline: '2026-07-15',
    sampleTypes: ['组织', '血清'],
    description: '采集肿瘤患者治疗前后样本'
  },
  {
    id: 'TASK-2026-003',
    project: '心血管疾病研究',
    center: '成都分中心',
    targetSamples: 400,
    collectedSamples: 400,
    status: 'completed',
    deadline: '2026-05-31',
    sampleTypes: ['血清', '尿液'],
    description: '采集心血管疾病队列样本'
  },
];

const syncRecords = [
  {
    id: 'SYNC-2026-001',
    center: '上海分中心',
    syncTime: '2026-05-11 14:30',
    sampleCount: 120,
    status: 'success',
    dataSize: '2.5 MB',
    duration: '3分15秒',
    operator: '李医生',
    conflictCount: 0
  },
  {
    id: 'SYNC-2026-002',
    center: '广州分中心',
    syncTime: '2026-05-11 10:20',
    sampleCount: 85,
    status: 'success',
    dataSize: '1.8 MB',
    duration: '2分40秒',
    operator: '王主任',
    conflictCount: 0
  },
  {
    id: 'SYNC-2026-003',
    center: '成都分中心',
    syncTime: '2026-05-10 16:45',
    sampleCount: 150,
    status: 'warning',
    dataSize: '3.2 MB',
    duration: '4分20秒',
    operator: '赵主管',
    conflictCount: 3
  },
  {
    id: 'SYNC-2026-004',
    center: '武汉分中心',
    syncTime: '2026-05-10 09:15',
    sampleCount: 60,
    status: 'failed',
    dataSize: '-',
    duration: '-',
    operator: '孙技师',
    errorMsg: '网络连接超时'
  },
];

const pendingSyncData = [
  {
    center: '上海分中心',
    pendingSamples: 45,
    lastSync: '2026-05-11 14:30',
    dataSize: '950 KB'
  },
  {
    center: '广州分中心',
    pendingSamples: 28,
    lastSync: '2026-05-11 10:20',
    dataSize: '620 KB'
  },
  {
    center: '成都分中心',
    pendingSamples: 0,
    lastSync: '2026-05-10 16:45',
    dataSize: '0 KB'
  },
  {
    center: '武汉分中心',
    pendingSamples: 60,
    lastSync: '2026-05-09 18:30',
    dataSize: '1.3 MB'
  },
];

export default function DataSyncManagement() {
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [showSyncDetail, setShowSyncDetail] = useState(false);
  const [selectedTask, setSelectedTask] = useState<typeof collectionTasks[0] | null>(null);
  const [selectedSync, setSelectedSync] = useState<typeof syncRecords[0] | null>(null);
  const [syncing, setSyncing] = useState(false);

  const handleViewTask = (task: typeof collectionTasks[0]) => {
    setSelectedTask(task);
    setShowTaskDetail(true);
  };

  const handleViewSync = (sync: typeof syncRecords[0]) => {
    setSelectedSync(sync);
    setShowSyncDetail(true);
  };

  const handleSyncData = (center: string) => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      alert(`${center} 数据同步成功！`);
    }, 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-700';
      case 'warning': return 'bg-yellow-100 text-yellow-700';
      case 'failed': return 'bg-red-100 text-red-700';
      case 'in_progress': return 'bg-blue-100 text-blue-700';
      case 'completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success': return '同步成功';
      case 'warning': return '存在冲突';
      case 'failed': return '同步失败';
      case 'in_progress': return '采集中';
      case 'completed': return '已完成';
      default: return status;
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">数据同步管理</h1>
        <p className="text-gray-600">分中心采集任务与主中心数据同步</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">今日同步次数</div>
          <div className="text-2xl">12</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">同步样本总数</div>
          <div className="text-2xl text-blue-600">415</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">待同步样本</div>
          <div className="text-2xl text-yellow-600">133</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">同步成功率</div>
          <div className="text-2xl text-green-600">97.3%</div>
        </div>
      </div>

      {/* 采集任务概况 */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            采集任务概况
          </h3>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {collectionTasks.map((task) => (
            <div
              key={task.id}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleViewTask(task)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="font-medium">{task.project}</div>
                <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(task.status)}`}>
                  {getStatusText(task.status)}
                </span>
              </div>
              <div className="text-sm text-gray-600 mb-3">{task.center}</div>
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">采集进度</span>
                  <span className="font-medium">
                    {task.collectedSamples}/{task.targetSamples} ({Math.round((task.collectedSamples / task.targetSamples) * 100)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      task.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${(task.collectedSamples / task.targetSamples) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>截止: {task.deadline}</span>
                <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  查看
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* 待同步数据 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Upload className="w-5 h-5 text-purple-600" />
              待同步数据
            </h3>
          </div>
          <div className="space-y-3">
            {pendingSyncData.map((data) => (
              <div key={data.center} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium">{data.center}</div>
                  {data.pendingSamples > 0 ? (
                    <button
                      onClick={() => handleSyncData(data.center)}
                      disabled={syncing}
                      className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors text-sm flex items-center gap-1 disabled:opacity-50"
                    >
                      <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
                      同步
                    </button>
                  ) : (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-xs">
                      已同步
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs">待同步样本</div>
                    <div className={`font-medium ${data.pendingSamples > 0 ? 'text-yellow-600' : 'text-green-600'}`}>
                      {data.pendingSamples}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">数据大小</div>
                    <div className="font-medium">{data.dataSize}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">上次同步</div>
                    <div className="text-gray-600 text-xs">{data.lastSync.slice(5)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4" />
            批量同步全部
          </button>
        </div>

        {/* 同步状态监控 */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Database className="w-5 h-5 text-green-600" />
              同步状态监控
            </h3>
          </div>
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-green-50 rounded-lg text-center">
                <div className="text-xs text-green-700 mb-1">同步成功</div>
                <div className="text-2xl font-semibold text-green-600">10</div>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg text-center">
                <div className="text-xs text-yellow-700 mb-1">存在冲突</div>
                <div className="text-2xl font-semibold text-yellow-600">1</div>
              </div>
              <div className="p-3 bg-red-50 rounded-lg text-center">
                <div className="text-xs text-red-700 mb-1">同步失败</div>
                <div className="text-2xl font-semibold text-red-600">1</div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">数据一致性</span>
              </div>
              <div className="text-sm text-blue-800">
                <div className="mb-1">• 主中心样本总数: 46,100</div>
                <div className="mb-1">• 分中心样本总数: 46,015</div>
                <div>• 一致性检测: <span className="font-medium text-green-600">99.8%</span></div>
              </div>
            </div>
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-2">系统健康状态</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '97%' }}></div>
                </div>
                <span className="text-sm font-medium text-green-600">97%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 同步历史记录 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold">同步历史记录</h3>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2">
            <Download className="w-4 h-4" />
            导出记录
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm">同步编号</th>
                <th className="px-4 py-3 text-left text-sm">分中心</th>
                <th className="px-4 py-3 text-left text-sm">同步时间</th>
                <th className="px-4 py-3 text-left text-sm">样本数量</th>
                <th className="px-4 py-3 text-left text-sm">数据大小</th>
                <th className="px-4 py-3 text-left text-sm">耗时</th>
                <th className="px-4 py-3 text-left text-sm">操作人</th>
                <th className="px-4 py-3 text-left text-sm">状态</th>
                <th className="px-4 py-3 text-left text-sm">操作</th>
              </tr>
            </thead>
            <tbody>
              {syncRecords.map((record) => (
                <tr key={record.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-blue-600">{record.id}</td>
                  <td className="px-4 py-3 text-sm">{record.center}</td>
                  <td className="px-4 py-3 text-sm">{record.syncTime}</td>
                  <td className="px-4 py-3 text-sm">{record.sampleCount}</td>
                  <td className="px-4 py-3 text-sm">{record.dataSize}</td>
                  <td className="px-4 py-3 text-sm">{record.duration}</td>
                  <td className="px-4 py-3 text-sm">{record.operator}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {record.status === 'success' && <CheckCircle className="w-4 h-4 text-green-600" />}
                      {record.status === 'warning' && <AlertCircle className="w-4 h-4 text-yellow-600" />}
                      {record.status === 'failed' && <X className="w-4 h-4 text-red-600" />}
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(record.status)}`}>
                        {getStatusText(record.status)}
                      </span>
                    </div>
                    {record.status === 'warning' && (
                      <div className="text-xs text-yellow-600 mt-1">{record.conflictCount} 个冲突</div>
                    )}
                    {record.status === 'failed' && 'errorMsg' in record && (
                      <div className="text-xs text-red-600 mt-1">{record.errorMsg}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <button
                      onClick={() => handleViewSync(record)}
                      className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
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

      {/* 采集任务详情弹窗 */}
      {showTaskDetail && selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-blue-600" />
                <div>
                  <h2 className="text-xl font-semibold">采集任务详情</h2>
                  <p className="text-sm text-gray-500">{selectedTask.id}</p>
                </div>
              </div>
              <button
                onClick={() => setShowTaskDetail(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-center gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(selectedTask.status)}`}>
                  {getStatusText(selectedTask.status)}
                </span>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">任务信息</h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">任务编号</label>
                    <div className="font-medium">{selectedTask.id}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">关联课题</label>
                    <div className="font-medium">{selectedTask.project}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">负责中心</label>
                    <div className="font-medium">{selectedTask.center}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">截止日期</label>
                    <div className="font-medium">{selectedTask.deadline}</div>
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm text-gray-600">任务描述</label>
                    <div className="font-medium">{selectedTask.description}</div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">采集进度</h3>
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-sm text-gray-600">已采集 / 目标</div>
                      <div className="text-2xl font-semibold text-blue-600">
                        {selectedTask.collectedSamples} / {selectedTask.targetSamples}
                      </div>
                    </div>
                    <div className="text-4xl font-bold text-blue-600">
                      {Math.round((selectedTask.collectedSamples / selectedTask.targetSamples) * 100)}%
                    </div>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-3">
                    <div
                      className="bg-blue-600 h-3 rounded-full"
                      style={{ width: `${(selectedTask.collectedSamples / selectedTask.targetSamples) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">样本类型</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTask.sampleTypes.map((type, idx) => (
                    <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  下载采集指南
                </button>
                <button
                  onClick={() => setShowTaskDetail(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ml-auto"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 同步详情弹窗 */}
      {showSyncDetail && selectedSync && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-green-600" />
                <div>
                  <h2 className="text-xl font-semibold">同步记录详情</h2>
                  <p className="text-sm text-gray-500">{selectedSync.id}</p>
                </div>
              </div>
              <button
                onClick={() => setShowSyncDetail(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 flex items-center gap-3">
                {selectedSync.status === 'success' && <CheckCircle className="w-6 h-6 text-green-600" />}
                {selectedSync.status === 'warning' && <AlertCircle className="w-6 h-6 text-yellow-600" />}
                {selectedSync.status === 'failed' && <X className="w-6 h-6 text-red-600" />}
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(selectedSync.status)}`}>
                  {getStatusText(selectedSync.status)}
                </span>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">同步信息</h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">同步编号</label>
                    <div className="font-medium">{selectedSync.id}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">分中心</label>
                    <div className="font-medium">{selectedSync.center}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">同步时间</label>
                    <div className="font-medium">{selectedSync.syncTime}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">操作人员</label>
                    <div className="font-medium">{selectedSync.operator}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">样本数量</label>
                    <div className="font-medium">{selectedSync.sampleCount} 个</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">数据大小</label>
                    <div className="font-medium">{selectedSync.dataSize}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">同步耗时</label>
                    <div className="font-medium">{selectedSync.duration}</div>
                  </div>
                  {selectedSync.status === 'warning' && 'conflictCount' in selectedSync && (
                    <div>
                      <label className="text-sm text-gray-600">冲突数量</label>
                      <div className="font-medium text-yellow-600">{selectedSync.conflictCount} 个</div>
                    </div>
                  )}
                </div>
              </div>

              {selectedSync.status === 'warning' && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-4">数据冲突</h3>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="text-sm text-yellow-900">
                      检测到 {selectedSync.conflictCount} 个数据冲突，建议人工核对处理
                    </div>
                    <button className="mt-3 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm">
                      查看冲突详情
                    </button>
                  </div>
                </div>
              )}

              {selectedSync.status === 'failed' && 'errorMsg' in selectedSync && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-4">错误信息</h3>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="text-sm text-red-900">{selectedSync.errorMsg}</div>
                    <button className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                      重新同步
                    </button>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  下载同步报告
                </button>
                <button
                  onClick={() => setShowSyncDetail(false)}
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
