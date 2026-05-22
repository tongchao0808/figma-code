import { useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Calendar, TrendingUp, X, FileText, CheckSquare } from 'lucide-react';

const sampleTypeData = [
  { name: '血清', value: 12500, color: '#3b82f6' },
  { name: '血浆', value: 8300, color: '#10b981' },
  { name: '组织', value: 6200, color: '#f59e0b' },
  { name: '尿液', value: 4800, color: '#8b5cf6' },
  { name: 'DNA', value: 7100, color: '#ec4899' },
  { name: 'RNA', value: 3200, color: '#06b6d4' },
];

const monthlyInboundData = [
  { month: '1月', inbound: 450, outbound: 280 },
  { month: '2月', inbound: 520, outbound: 310 },
  { month: '3月', inbound: 680, outbound: 420 },
  { month: '4月', inbound: 590, outbound: 380 },
  { month: '5月', inbound: 420, outbound: 260 },
];

const projectDistribution = [
  { name: '糖尿病研究', samples: 8500 },
  { name: '肿瘤标志物研究', samples: 7200 },
  { name: '心血管疾病研究', samples: 6300 },
  { name: 'COVID-19研究', samples: 5800 },
  { name: '神经退行性疾病', samples: 4200 },
  { name: '遗传病研究', samples: 3800 },
];

const qualityDistribution = [
  { name: 'A级', value: 32500, color: '#10b981' },
  { name: 'B级', value: 8600, color: '#f59e0b' },
  { name: 'C级', value: 3100, color: '#ef4444' },
];

export default function StatisticsReports() {
  const [showDateRange, setShowDateRange] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [dateRange, setDateRange] = useState({ start: '2026-01-01', end: '2026-05-31' });
  const [exportOptions, setExportOptions] = useState({
    sampleStats: true,
    qualityReport: true,
    projectDistribution: true,
    inboundOutbound: true,
    dataTable: true,
  });

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">统计报告</h1>
          <p className="text-gray-600">样本统计分析与数据可视化</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowDateRange(true)}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            选择时间范围
          </button>
          <button
            onClick={() => setShowExportModal(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            导出报表
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100">样本总数</span>
            <TrendingUp className="w-5 h-5 text-blue-200" />
          </div>
          <div className="text-3xl font-semibold mb-1">46,100</div>
          <div className="text-sm text-blue-100">较上月 +8.2%</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-100">在库样本</span>
            <TrendingUp className="w-5 h-5 text-green-200" />
          </div>
          <div className="text-3xl font-semibold mb-1">38,950</div>
          <div className="text-sm text-green-100">使用率 84.5%</div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-100">活跃课题</span>
            <TrendingUp className="w-5 h-5 text-purple-200" />
          </div>
          <div className="text-3xl font-semibold mb-1">28</div>
          <div className="text-sm text-purple-100">本月新增 3 个</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-orange-100">质检合格率</span>
            <TrendingUp className="w-5 h-5 text-orange-200" />
          </div>
          <div className="text-3xl font-semibold mb-1">97.3%</div>
          <div className="text-sm text-orange-100">较上月 +1.2%</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">样本类型分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sampleTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {sampleTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {sampleTypeData.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-gray-700">{item.name}: {item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">质量等级分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={qualityDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {qualityDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {qualityDistribution.map((item) => (
              <div key={item.name} className="p-3 rounded-lg" style={{ backgroundColor: `${item.color}20` }}>
                <div className="text-sm text-gray-600">{item.name}</div>
                <div className="text-xl font-semibold" style={{ color: item.color }}>
                  {item.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
        <h3 className="mb-4">月度出入库趋势</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyInboundData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="inbound" fill="#3b82f6" name="入库" />
            <Bar dataKey="outbound" fill="#10b981" name="出库" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">课题样本分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip />
              <Bar dataKey="samples" fill="#8b5cf6" name="样本数" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="mb-4">数据汇总表</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600 mb-1">本月入库样本</div>
                <div className="text-2xl text-blue-600">420</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">本月出库样本</div>
                <div className="text-2xl text-green-600">260</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600 mb-1">样本周转率</div>
                <div className="text-2xl text-purple-600">15.4%</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">库存利用率</div>
                <div className="text-2xl text-orange-600">84.5%</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600 mb-1">质检合格数</div>
                <div className="text-2xl text-green-600">409</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">质检不合格数</div>
                <div className="text-2xl text-red-600">11</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-600 mb-1">ICF授权样本</div>
                <div className="text-2xl text-blue-600">44,100</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">ICF撤销样本</div>
                <div className="text-2xl text-red-600">850</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDateRange && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl">选择时间范围</h2>
              </div>
              <button
                onClick={() => setShowDateRange(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm mb-2 text-gray-700">起始日期</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm mb-2 text-gray-700">结束日期</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h3 className="text-sm font-medium mb-3">快捷选择</h3>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      const end = new Date();
                      const start = new Date();
                      start.setDate(start.getDate() - 7);
                      setDateRange({
                        start: start.toISOString().split('T')[0],
                        end: end.toISOString().split('T')[0]
                      });
                    }}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    最近7天
                  </button>
                  <button
                    onClick={() => {
                      const end = new Date();
                      const start = new Date();
                      start.setDate(start.getDate() - 30);
                      setDateRange({
                        start: start.toISOString().split('T')[0],
                        end: end.toISOString().split('T')[0]
                      });
                    }}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    最近30天
                  </button>
                  <button
                    onClick={() => {
                      const end = new Date();
                      const start = new Date();
                      start.setMonth(start.getMonth() - 3);
                      setDateRange({
                        start: start.toISOString().split('T')[0],
                        end: end.toISOString().split('T')[0]
                      });
                    }}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    最近3个月
                  </button>
                  <button
                    onClick={() => {
                      const end = new Date();
                      const start = new Date(end.getFullYear(), 0, 1);
                      setDateRange({
                        start: start.toISOString().split('T')[0],
                        end: end.toISOString().split('T')[0]
                      });
                    }}
                    className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    本年度
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-900">
                已选择时间范围：{dateRange.start} 至 {dateRange.end}
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowDateRange(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  setShowDateRange(false);
                  // 这里可以触发数据重新加载
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}

      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Download className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl">导出报表</h2>
              </div>
              <button
                onClick={() => setShowExportModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-3">选择导出内容</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exportOptions.sampleStats}
                      onChange={(e) => setExportOptions({ ...exportOptions, sampleStats: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">样本统计概览</div>
                      <div className="text-xs text-gray-500">包含样本总数、在库样本、活跃课题等统计数据</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exportOptions.qualityReport}
                      onChange={(e) => setExportOptions({ ...exportOptions, qualityReport: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">质量分析报告</div>
                      <div className="text-xs text-gray-500">包含样本类型分布、质量等级分布图表</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exportOptions.projectDistribution}
                      onChange={(e) => setExportOptions({ ...exportOptions, projectDistribution: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">课题样本分布</div>
                      <div className="text-xs text-gray-500">各课题的样本数量分布统计</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exportOptions.inboundOutbound}
                      onChange={(e) => setExportOptions({ ...exportOptions, inboundOutbound: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">出入库趋势分析</div>
                      <div className="text-xs text-gray-500">月度样本出入库趋势图表</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exportOptions.dataTable}
                      onChange={(e) => setExportOptions({ ...exportOptions, dataTable: e.target.checked })}
                      className="w-4 h-4"
                    />
                    <div className="flex-1">
                      <div className="font-medium text-sm">详细数据表格</div>
                      <div className="text-xs text-gray-500">包含所有统计指标的详细数据表</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <h3 className="text-sm font-medium mb-3">导出格式</h3>
                <div className="grid grid-cols-3 gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center gap-2">
                    <FileText className="w-4 h-4" />
                    PDF
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center gap-2">
                    <FileText className="w-4 h-4" />
                    Excel
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center gap-2">
                    <FileText className="w-4 h-4" />
                    Word
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3 text-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">时间范围：</span>
                  <span className="font-medium">{dateRange.start} 至 {dateRange.end}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">选中项目：</span>
                  <span className="font-medium text-blue-600">
                    {Object.values(exportOptions).filter(Boolean).length} 项
                  </span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowExportModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => {
                  setShowExportModal(false);
                  // 这里可以触发导出功能
                  alert('正在生成报表，请稍候...');
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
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
