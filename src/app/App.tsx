import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SampleManagement from './components/SampleManagement';
import SampleInbound from './components/SampleInbound';
import SampleOutbound from './components/SampleOutbound';
import ContainerManage from './components/ContainerManage';
import ICFManage from './components/ICFManage';
import QualityControl from './components/QualityControl';
import QualityAgent from './components/QualityAgent';
import EquipmentManage from './components/EquipmentManage';
import ProjectList from './components/ProjectList';
import ProjectCollaboration from './components/ProjectCollaboration';
import MultiCenterOverview from './components/MultiCenterOverview';
import CollectionManagement from './components/CollectionManagement';
import ShipmentManagement from './components/ShipmentManagement';
import DataSyncManagement from './components/DataSyncManagement';
import StatisticsReports from './components/StatisticsReports';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;

      case 'sample-query':
        return <SampleManagement />;
      case 'sample-inbound':
        return <SampleInbound />;
      case 'sample-outbound':
        return <SampleOutbound />;
      case 'container-manage':
        return <ContainerManage />;
      case 'icf-manage':
        return <ICFManage />;

      case 'quality-control':
        return <QualityControl />;
      case 'quality-ai':
        return <QualityAgent />;
      case 'equipment':
        return <EquipmentManage />;
      case 'nonconformity':
        return <QualityControl />;

      case 'project-list':
        return <ProjectList />;
      case 'project-approval':
      case 'sample-allocation':
        return <ProjectCollaboration />;

      case 'center-overview':
        return <MultiCenterOverview />;
      case 'collection-manage':
        return <CollectionManagement />;
      case 'shipment':
        return <ShipmentManagement />;
      case 'data-sync':
        return <DataSyncManagement />;

      case 'sample-stats':
      case 'report-export':
        return <StatisticsReports />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="size-full flex bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        {renderContent()}
      </div>
    </div>
  );
}