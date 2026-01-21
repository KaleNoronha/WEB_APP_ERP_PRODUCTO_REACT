import React, { useState, useCallback, useMemo } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    addEdge,
    Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Link2 } from 'lucide-react';

import StoryCardNode from './StoryCardNode';
import DependencyEdge from './DependencyEdge';
import { generateInitialNodes, initialEdges, epicLanes } from './data';

// Tipos de nodos personalizados
const nodeTypes = {
    storyCard: StoryCardNode,
};

// Tipos de edges personalizados
const edgeTypes = {
    dependency: DependencyEdge,
};

// Switcher de tipo de dependencia
const DependencyTypeSwitcher = ({ type, setType }) => (
    <div className="flex items-center gap-2 rounded-lg bg-steam-blue p-1">
        <button 
            onClick={() => setType('logical')} 
            className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-300 ${
                type === 'logical' 
                    ? 'bg-steam-blue-light text-blue-400 shadow-sm' 
                    : 'bg-transparent text-steam-text-muted hover:text-steam-text'
            }`}
        >
            Lógica
        </button>
        <button 
            onClick={() => setType('technological')} 
            className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-300 ${
                type === 'technological' 
                    ? 'bg-steam-blue-light text-steam-accent shadow-sm' 
                    : 'bg-transparent text-steam-text-muted hover:text-steam-text'
            }`}
        >
            Tecnológica
        </button>
    </div>
);

// Leyenda de épicas
const EpicLegend = () => (
    <div className="flex flex-col gap-2 bg-steam-blue-light/90 backdrop-blur-sm rounded-lg p-3 shadow-sm border border-steam-blue">
        <span className="text-xs font-semibold text-steam-text-muted uppercase">Épicas</span>
        {epicLanes.map(epic => (
            <div key={epic.id} className="flex items-center gap-2">
                <div 
                    className="w-3 h-3 rounded-sm" 
                    style={{ backgroundColor: epic.color }}
                />
                <span className="text-xs text-steam-text">{epic.name}</span>
            </div>
        ))}
    </div>
);

const DependencyMatrix = () => {
    const [nodes, setNodes, onNodesChange] = useNodesState(generateInitialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [currentDependencyType, setCurrentDependencyType] = useState('logical');

    // Callback cuando se conectan dos nodos
    const onConnect = useCallback((params) => {
        const newEdge = {
            ...params,
            id: `e-${params.source}-${params.target}-${Date.now()}`,
            type: 'dependency',
            data: { depType: currentDependencyType },
        };
        setEdges((eds) => addEdge(newEdge, eds));
    }, [currentDependencyType, setEdges]);

    // Eliminar edge seleccionado con Delete/Backspace
    const onEdgesDelete = useCallback((deletedEdges) => {
        console.log('Edges eliminados:', deletedEdges);
    }, []);

    // Colores para el MiniMap
    const nodeColor = useCallback((node) => {
        return node.data?.epicColor || '#6B7280';
    }, []);

    // Estilo de conexión mientras se arrastra
    const connectionLineStyle = useMemo(() => ({
        stroke: currentDependencyType === 'logical' ? '#1E40AF' : '#66c0f4',
        strokeWidth: 2,
        strokeDasharray: '5 5',
    }), [currentDependencyType]);

    return (
        <div className="w-full h-screen flex flex-col bg-steam-blue-dark">
            {/* Header */}
            <header className="bg-steam-blue-light backdrop-blur-sm border-b border-steam-blue p-3 flex items-center justify-between shadow-sm z-10">
                <div className="flex items-center gap-3">
                    <Link2 className="w-6 h-6 text-steam-accent" />
                    <h1 className="text-xl font-bold text-steam-text">Matriz de Dependencias</h1>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-steam-text-muted">Tipo de Enlace:</span>
                    <DependencyTypeSwitcher 
                        type={currentDependencyType} 
                        setType={setCurrentDependencyType} 
                    />
                </div>
            </header>

            {/* React Flow Canvas */}
            <div className="grow">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onEdgesDelete={onEdgesDelete}
                    nodeTypes={nodeTypes}
                    edgeTypes={edgeTypes}
                    connectionLineStyle={connectionLineStyle}
                    fitView
                    fitViewOptions={{ padding: 0.2 }}
                    snapToGrid
                    snapGrid={[20, 20]}
                    deleteKeyCode={['Backspace', 'Delete']}
                    selectionKeyCode={['Shift']}
                    multiSelectionKeyCode={['Meta', 'Control']}
                    panOnScroll
                    zoomOnScroll
                    minZoom={0.3}
                    maxZoom={2}
                    defaultEdgeOptions={{
                        type: 'dependency',
                        animated: false,
                    }}
                >
                    <Background 
                        variant="dots" 
                        gap={20} 
                        size={1} 
                        color="#2a475e"
                    />
                    
                    <Controls 
                        position="bottom-left"
                        showInteractive={false}
                    />
                    
                    <MiniMap 
                        nodeColor={nodeColor}
                        nodeStrokeWidth={3}
                        zoomable
                        pannable
                        position="bottom-right"
                    />

                    {/* Panel con leyenda */}
                    <Panel position="top-left">
                        <EpicLegend />
                    </Panel>

                    {/* Panel con instrucciones */}
                    <Panel position="top-right">
                        <div className="bg-steam-blue-light/90 backdrop-blur-sm rounded-lg p-3 shadow-sm text-xs text-steam-text max-w-[200px] border border-steam-blue">
                            <p className="font-semibold mb-1">Controles:</p>
                            <ul className="space-y-0.5">
                                <li>• Arrastra desde el punto naranja para conectar</li>
                                <li>• Selecciona y presiona Delete para eliminar</li>
                                <li>• Scroll para zoom</li>
                                <li>• Arrastra el fondo para mover</li>
                            </ul>
                        </div>
                    </Panel>
                </ReactFlow>
            </div>
        </div>
    );
};

export default DependencyMatrix;
