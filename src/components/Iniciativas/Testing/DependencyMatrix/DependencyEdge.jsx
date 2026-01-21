import React, { memo } from 'react';
import { getBezierPath, EdgeLabelRenderer } from '@xyflow/react';

const DependencyEdge = memo(({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    data,
    selected,
}) => {
    const isLogical = data?.depType === 'logical';
    const strokeColor = isLogical ? '#1E40AF' : '#66c0f4'; // blue-800 : steam-accent
    
    const [edgePath, labelX, labelY] = getBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
        curvature: 0.25,
    });

    return (
        <>
            {/* Línea invisible más gruesa para facilitar selección */}
            <path
                id={`${id}-hitbox`}
                d={edgePath}
                fill="none"
                stroke="transparent"
                strokeWidth={20}
                className="cursor-pointer"
            />
            
            {/* Línea visible */}
            <path
                id={id}
                d={edgePath}
                fill="none"
                stroke={strokeColor}
                strokeWidth={selected ? 3 : 2}
                className={`transition-all duration-200 ${selected ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}
                markerEnd="url(#arrow)"
            />
            
            {/* Círculo en el origen */}
            <circle
                cx={sourceX}
                cy={sourceY}
                r={selected ? 6 : 4}
                fill={strokeColor}
                className="transition-all duration-200"
            />
            
            {/* Label del tipo de dependencia (solo si está seleccionado) */}
            {selected && (
                <EdgeLabelRenderer>
                    <div
                        style={{
                            position: 'absolute',
                            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                            pointerEvents: 'all',
                        }}
                        className="px-2 py-1 bg-white rounded shadow-md text-xs font-semibold border"
                    >
                        <span style={{ color: strokeColor }}>
                            {isLogical ? 'Lógica' : 'Tecnológica'}
                        </span>
                    </div>
                </EdgeLabelRenderer>
            )}
            
            {/* Definición del marcador de flecha */}
            <defs>
                <marker
                    id="arrow"
                    markerWidth="12"
                    markerHeight="12"
                    refX="10"
                    refY="6"
                    orient="auto"
                >
                    <path
                        d="M2,2 L10,6 L2,10 L4,6 Z"
                        fill={strokeColor}
                    />
                </marker>
            </defs>
        </>
    );
});

DependencyEdge.displayName = 'DependencyEdge';

export default DependencyEdge;
