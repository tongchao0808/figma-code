import { useState } from 'react';
import {
  LayoutDashboard,
  FlaskConical,
  Brain,
  Users,
  PackagePlus,
  PackageMinus,
  FileSearch,
  ClipboardCheck,
  Cpu,
  BarChart3,
  FileText,
  ChevronDown,
  ChevronRight,
  Clipboard
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: any;
  children?: MenuItem[];
}

const menuStructure: MenuItem[] = [
  {
    id: 'dashboard',
    label: '综合工作台',
    icon: LayoutDashboard
  },
  {
    id: 'sample-storage',
    label: '样本存储与查询',
    icon: FlaskConical,
    children: [
      { id: 'sample-query', label: '样本检索查询', icon: FileSearch },
      { id: 'sample-inbound', label: '样本入库管理', icon: PackagePlus },
      { id: 'sample-outbound', label: '样本出库管理', icon: PackageMinus },
      { id: 'container-manage', label: '容器位点管理', icon: FlaskConical },
      { id: 'icf-manage', label: 'ICF状态管理', icon: FileText },
    ]
  },
  {
    id: 'quality',
    label: '质量体系管理',
    icon: ClipboardCheck,
    children: [
      { id: 'quality-control', label: '质量控制流程', icon: ClipboardCheck },
      { id: 'quality-ai', label: 'AI质量智能体', icon: Brain },
      { id: 'equipment', label: '设备管理', icon: Cpu },
      { id: 'nonconformity', label: '不合格品处理', icon: FileText },
    ]
  },
  {
    id: 'projects',
    label: '课题管理',
    icon: Users,
    children: [
      { id: 'project-list', label: '课题列表', icon: Users },
      { id: 'project-approval', label: '课题申请审批', icon: FileText },
      { id: 'sample-allocation', label: '样本分配', icon: PackagePlus },
    ]
  },
  {
    id: 'multi-center',
    label: '多中心协作',
    icon: Users,
    children: [
      { id: 'center-overview', label: '分中心概览', icon: LayoutDashboard },
      { id: 'collection-manage', label: '采集管理', icon: Clipboard },
      { id: 'shipment', label: '样本转运', icon: PackageMinus },
      { id: 'data-sync', label: '数据同步', icon: FileSearch },
    ]
  },
  {
    id: 'reports',
    label: '统计报告',
    icon: BarChart3,
    children: [
      { id: 'sample-stats', label: '样本统计分析', icon: BarChart3 },
      { id: 'report-export', label: '报表导出', icon: FileText },
    ]
  },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['sample-storage', 'quality', 'projects']);

  const toggleMenu = (id: string) => {
    setExpandedMenus(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const Icon = item.icon;
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus.includes(item.id);
    const isActive = activeTab === item.id;

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleMenu(item.id);
            } else {
              onTabChange(item.id);
            }
          }}
          className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg transition-colors ${
            level === 0 ? 'mb-1' : 'mb-0.5'
          } ${
            isActive
              ? 'bg-blue-50 text-blue-600'
              : level === 0
              ? 'text-gray-700 hover:bg-gray-50'
              : 'text-gray-600 hover:bg-gray-50'
          } ${level > 0 ? 'ml-4 text-sm' : ''}`}
        >
          <div className="flex items-center gap-3">
            <Icon className={level === 0 ? 'w-5 h-5' : 'w-4 h-4'} />
            <span className={level === 0 ? 'font-medium' : ''}>{item.label}</span>
          </div>
          {hasChildren && (
            isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
          )}
        </button>

        {hasChildren && isExpanded && (
          <div className="mt-1 mb-2">
            {item.children!.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <FlaskConical className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-semibold">生物样本库</h2>
            <p className="text-xs text-gray-500">管理子系统</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-1">
          {menuStructure.map((item) => renderMenuItem(item))}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
            李
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm">李研究员</div>
            <div className="text-xs text-gray-500">质控主管</div>
          </div>
        </div>
      </div>
    </div>
  );
}
