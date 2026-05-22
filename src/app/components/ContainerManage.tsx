import { useState } from 'react';
import { Refrigerator, Plus, Edit } from 'lucide-react';

const freezers = [
  {
    id: 'FRZE-A01',
    name: '超低温冰箱A01',
    location: '主实验室A区',
    temperature: '-80℃',
    capacity: 9,
    occupied: 6,
    drawers: [
      { id: 1, name: '抽屉-01', boxes: 9, occupiedBoxes: 7 },
      { id: 2, name: '抽屉-02', boxes: 9, occupiedBoxes: 5 },
      { id: 3, name: '抽屉-03', boxes: 9, occupiedBoxes: 9 },
    ]
  },
  {
    id: 'FRZE-B02',
    name: '超低温冰箱B02',
    location: '主实验室B区',
    temperature: '-80℃',
    capacity: 9,
    occupied: 4,
    drawers: [
      { id: 1, name: '抽屉-01', boxes: 9, occupiedBoxes: 8 },
      { id: 2, name: '抽屉-02', boxes: 9, occupiedBoxes: 3 },
    ]
  },
  {
    id: 'FRZE-C03',
    name: '普通冰箱C03',
    location: '辅助实验室',
    temperature: '4℃',
    capacity: 6,
    occupied: 2,
    drawers: [
      { id: 1, name: '抽屉-01', boxes: 6, occupiedBoxes: 4 },
    ]
  },
];

const generateBoxGrid = (occupied: number, total: number) => {
  const grid = [];
  for (let i = 0; i < 9; i++) {
    const row = [];
    for (let j = 0; j < 9; j++) {
      const index = i * 9 + j;
      row.push({ occupied: index < occupied * 9, position: `${String.fromCharCode(65 + i)}${j + 1}` });
    }
    grid.push(row);
  }
  return grid;
};

export default function ContainerManage() {
  const [selectedFreezer, setSelectedFreezer] = useState(freezers[0]);
  const [selectedDrawer, setSelectedDrawer] = useState(freezers[0].drawers[0]);
  const [boxGrid] = useState(generateBoxGrid(selectedDrawer.occupiedBoxes, selectedDrawer.boxes));

  return (
    <div className="flex-1 overflow-auto bg-gray-50 p-6">
      <div className="mb-6">
        <h1 className="text-3xl mb-2">容器位点管理</h1>
        <p className="text-gray-600">冰箱、抽屉、盒子三级容器管理</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">总冰箱数</div>
          <div className="text-2xl">8</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">总容量(盒)</div>
          <div className="text-2xl">648</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">已使用(盒)</div>
          <div className="text-2xl text-blue-600">425</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-sm text-gray-600 mb-1">使用率</div>
          <div className="text-2xl text-green-600">65.6%</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3>冰箱列表</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {freezers.map((freezer) => (
              <div
                key={freezer.id}
                onClick={() => setSelectedFreezer(freezer)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedFreezer.id === freezer.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    freezer.temperature === '-80℃' ? 'bg-blue-100' : 'bg-green-100'
                  }`}>
                    <Refrigerator className={`w-5 h-5 ${
                      freezer.temperature === '-80℃' ? 'text-blue-600' : 'text-green-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium mb-1">{freezer.name}</div>
                    <div className="text-xs text-gray-500 mb-2">{freezer.location}</div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">{freezer.temperature}</span>
                      <span className="text-gray-600">{freezer.occupied}/{freezer.capacity} 抽屉</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3>{selectedFreezer.name} - 抽屉</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {selectedFreezer.drawers.map((drawer) => (
              <div
                key={drawer.id}
                onClick={() => setSelectedDrawer(drawer)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedDrawer.id === drawer.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium mb-2">{drawer.name}</div>
                <div className="mb-2">
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                    <span>占用率</span>
                    <span>{Math.round((drawer.occupiedBoxes / drawer.boxes) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${(drawer.occupiedBoxes / drawer.boxes) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {drawer.occupiedBoxes}/{drawer.boxes} 盒
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3>{selectedDrawer.name} - 盒位</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Edit className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-9 gap-1 p-2 bg-gray-50 rounded-lg mb-4">
            {boxGrid.map((row, i) => (
              row.map((cell, j) => (
                <div
                  key={`${i}-${j}`}
                  className={`aspect-square rounded cursor-pointer transition-all text-xs flex items-center justify-center ${
                    cell.occupied
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-white border-2 border-gray-200 hover:border-blue-400 text-gray-400'
                  }`}
                  title={`位置 ${cell.position}: ${cell.occupied ? '已占用' : '空余'}`}
                >
                  {cell.position[0]}{j + 1}
                </div>
              ))
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span>已占用: {selectedDrawer.occupiedBoxes * 9}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white border-2 border-gray-200 rounded"></div>
              <span>空余: {(selectedDrawer.boxes - selectedDrawer.occupiedBoxes) * 9}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
