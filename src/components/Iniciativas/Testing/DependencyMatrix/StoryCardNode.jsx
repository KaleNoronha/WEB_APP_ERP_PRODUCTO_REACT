import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Bookmark } from 'lucide-react';

const StoryCardNode = memo(({ data, selected }) => {
    return (
        <div 
            className={`
                bg-steam-blue-light rounded-md shadow-sm border-l-4 p-2 w-[220px]
                transition-all duration-200
                ${selected ? 'shadow-lg ring-2 ring-steam-accent' : 'hover:shadow-md'}
            `}
            style={{ borderLeftColor: data.epicColor }}
        >
            <Handle 
                type="target" 
                position={Position.Left} 
                className="!w-3 !h-3 !bg-gray-400 !border-2 !border-white"
            />
            
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-500 tracking-wide">{data.storyId}</span>
                </div>
                <p className="text-sm font-semibold text-gray-800 truncate" title={data.label}>
                    {data.label}
                </p>
            </div>
            
            <Handle 
                type="source" 
                position={Position.Right}
                className="!w-4 !h-4 !bg-steam-accent !border-2 !border-white hover:!scale-125 !transition-transform"
            />
        </div>
    );
});

StoryCardNode.displayName = 'StoryCardNode';

export default StoryCardNode;
