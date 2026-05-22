import { useState } from 'react';
import { Send, ThumbsUp, Copy, FileText, Brain, AlertTriangle } from 'lucide-react';

const knowledgeGraph = [
  { from: '样本', to: '质控规范', relation: '遵循' },
  { from: '设备', to: '校准记录', relation: '关联' },
  { from: '质控规范', to: 'ISO 20387', relation: '符合' },
  { from: '样本', to: '存储设备', relation: '存放于' },
];

const parsedDocument = [
  { type: 'section', title: '1. 样本接收流程', content: '接收人员应具备相应资质认证' },
  { type: 'step', title: '1.1 核对信息', content: '核对样本编号、供体信息、采集时间' },
  { type: 'responsibility', title: '责任人', content: '质控主管、实验室负责人' },
  { type: 'warning', title: '注意事项', content: '发现异常立即上报,不得私自处理' },
  { type: 'step', title: '1.2 温度记录', content: '记录运输温度并与标准比对' },
  { type: 'step', title: '1.3 外观检查', content: '检查容器完整性、标签清晰度' },
];

export default function QualityAgent() {
  const [messages, setMessages] = useState([
    { role: 'user', content: '分析超低温冰箱 A-01 最近7天的温度波动原因' },
    {
      role: 'assistant',
      content: '根据知识库分析,超低温冰箱 A-01 的温度波动可能由以下原因引起:\n\n1. **频繁开门操作**: 检测到5月1日-3日期间有大量样本出入库记录,开门次数达23次/天,显著高于平均值(8次/天)\n\n2. **制冷系统压缩机老化**: 该设备已运行38个月,接近压缩机建议更换周期(36-48个月)\n\n3. **环境温度升高**: 实验室空调系统在5月2日18:00-22:00故障,环境温度升至28℃\n\n**建议处置措施**:\n- 优化出入库批次,减少开门频率\n- 安排压缩机维护检查\n- 加强环境温度监控,确保空调系统正常运行\n- 启用备用冰箱分担负载\n\n参考文献: 《生物样本库设备管理规范》第3.2节'
    }
  ]);
  const [input, setInput] = useState('');
  const [completeness, setCompleteness] = useState(87);

  const sendMessage = () => {
    if (input.trim()) {
      setMessages([...messages, { role: 'user', content: input }]);
      setInput('');
      setTimeout(() => {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: '正在分析您的问题,请稍候...'
        }]);
      }, 500);
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">质量体系管理智能体</h1>
        <p className="text-gray-600">基于自然语言的智能质量管理助手</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col" style={{ height: '500px' }}>
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3>AI 质量顾问</h3>
                  <p className="text-sm text-gray-500">支持质量问题分析、规范查询、处置建议</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-lg p-4 ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                    {msg.role === 'assistant' && (
                      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200">
                        <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="点赞">
                          <ThumbsUp className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="复制">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="输入您的问题,例如: 如何处理样本质控不合格的情况?"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={sendMessage}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  发送
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3>智能核查进度</h3>
              <span className="text-2xl font-semibold text-blue-600">{completeness}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${completeness}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-green-700 font-medium">已通过</div>
                <div className="text-2xl text-green-600 mt-1">156</div>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <div className="text-yellow-700 font-medium">待修正</div>
                <div className="text-2xl text-yellow-600 mt-1">23</div>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="text-red-700 font-medium">不合格</div>
                <div className="text-2xl text-red-600 mt-1">5</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-5 h-5 text-blue-600" />
              <h3>文档智能解析</h3>
            </div>
            <div className="mb-4">
              <button className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm text-gray-600">
                上传 PDF 质检规程
              </button>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 max-h-[400px] overflow-y-auto space-y-2">
              {parsedDocument.map((item, idx) => (
                <div key={idx} className={`p-3 rounded border-l-4 ${
                  item.type === 'section' ? 'bg-blue-50 border-blue-500' :
                  item.type === 'step' ? 'bg-green-50 border-green-500' :
                  item.type === 'responsibility' ? 'bg-purple-50 border-purple-500' :
                  'bg-yellow-50 border-yellow-500'
                }`}>
                  {item.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-600 inline mr-2" />}
                  <div className="font-medium text-sm mb-1">{item.title}</div>
                  <div className="text-xs text-gray-600">{item.content}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-5 h-5 text-purple-600" />
              <h3>知识图谱</h3>
            </div>
            <div className="relative h-[200px] bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4">
              <svg className="w-full h-full">
                <circle cx="100" cy="100" r="30" fill="#3b82f6" opacity="0.2" />
                <circle cx="200" cy="60" r="30" fill="#8b5cf6" opacity="0.2" />
                <circle cx="200" cy="140" r="30" fill="#10b981" opacity="0.2" />
                <circle cx="300" cy="100" r="30" fill="#f59e0b" opacity="0.2" />
                <line x1="130" y1="100" x2="170" y2="70" stroke="#94a3b8" strokeWidth="2" />
                <line x1="130" y1="100" x2="170" y2="130" stroke="#94a3b8" strokeWidth="2" />
                <line x1="230" y1="70" x2="270" y2="90" stroke="#94a3b8" strokeWidth="2" />
              </svg>
              <div className="absolute top-1/2 left-[100px] transform -translate-x-1/2 -translate-y-1/2 text-xs font-medium">样本</div>
              <div className="absolute top-[60px] left-[200px] transform -translate-x-1/2 -translate-y-1/2 text-xs font-medium">质控</div>
              <div className="absolute top-[140px] left-[200px] transform -translate-x-1/2 -translate-y-1/2 text-xs font-medium">设备</div>
              <div className="absolute top-1/2 left-[300px] transform -translate-x-1/2 -translate-y-1/2 text-xs font-medium">法规</div>
            </div>
            <div className="mt-4 text-xs text-gray-600 space-y-1">
              {knowledgeGraph.map((rel, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="font-medium">{rel.from}</span>
                  <span className="text-gray-400">→</span>
                  <span className="text-blue-600">{rel.relation}</span>
                  <span className="text-gray-400">→</span>
                  <span className="font-medium">{rel.to}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
