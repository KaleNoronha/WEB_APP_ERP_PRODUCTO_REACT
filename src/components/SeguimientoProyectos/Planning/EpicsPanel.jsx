import React, { useState } from 'react';
import { Zap, MoreVertical, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { epicsData } from './data';

const EpicCard = ({ epic, isSelected, onSelect }) => (
    <div 
        onClick={() => onSelect(epic.key)} 
        className={`p-3 rounded-lg shadow-sm border border-l-4 transition-all duration-200 cursor-pointer ${
            isSelected 
                ? 'bg-steam-accent/20 border-steam-accent' 
                : 'bg-steam-blue-light border-l-steam-accent hover:shadow-md hover:border-steam-accent-light'
        }`}
    >
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-steam-accent shrink-0" />
                <span className="text-sm font-bold text-steam-text">{epic.key}</span>
            </div>
            <button className="text-steam-text-muted hover:text-steam-text">
                <MoreVertical className="w-4 h-4" />
            </button>
        </div>
        <p className="text-xs text-steam-text-muted mt-1 pl-6">{epic.description}</p>
    </div>
);

const EpicsPanel = ({ selectedEpicKey, onSelectEpic }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    if (isCollapsed) {
        return (
            <div className="w-12 bg-steam-blue-light rounded-xl flex flex-col items-center py-4 transition-all duration-300">
                <button 
                    onClick={() => setIsCollapsed(false)} 
                    className="group h-10 w-10 flex items-center justify-center rounded-lg hover:bg-steam-accent/20"
                >
                    <PanelLeftOpen className="w-6 h-6 text-steam-text-muted group-hover:text-steam-accent" />
                </button>
            </div>
        );
    }

    return (
        <div className="w-[20%] bg-steam-blue-light rounded-xl shadow-md border border-steam-blue p-4 flex flex-col shrink-0 transition-all duration-300">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-steam-text">Épicas</h3>
                <button onClick={() => setIsCollapsed(true)} className="text-steam-text-muted hover:text-steam-text">
                    <PanelLeftClose className="w-5 h-5" />
                </button>
            </div>
            <div className="flex flex-col gap-2">
                {epicsData.map(epic => (
                    <EpicCard 
                        key={epic.key} 
                        epic={epic} 
                        isSelected={selectedEpicKey === epic.key} 
                        onSelect={onSelectEpic} 
                    />
                ))}
            </div>
        </div>
    );
};

export default EpicsPanel;
