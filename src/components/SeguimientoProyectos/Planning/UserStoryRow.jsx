import React from 'react';
import { GripVertical, ChevronDown, Sparkles, CopyCheck, Zap } from 'lucide-react';
import { TooltipBookmarkIcon, StoryPointsTag, PriorityTag, POAvatar } from './shared';

const UserStoryRow = ({ 
    story, 
    isExpanded, 
    isSelected, 
    onToggle, 
    onShowDetail, 
    onAttemptDrag, 
    onDragStart, 
    onDragEnd, 
    isDraggableFromSprint = false 
}) => {
    const isDraggable = story.status === 'Lista' || isDraggableFromSprint;

    return (
        <div 
            id={`story-${story.key}`} 
            draggable={isDraggable && !isExpanded} 
            onDragStart={(e) => isDraggable && onDragStart(e, story.key)} 
            onDragEnd={onDragEnd} 
            onDoubleClick={() => onShowDetail(story)} 
            className={`bg-steam-blue-light rounded-lg shadow-sm border transition-all duration-300 ${
                isExpanded ? 'border-steam-accent' : 'border-steam-blue'
            } ${isDraggable && !isExpanded ? 'active:cursor-grabbing' : ''} ${isSelected ? 'bg-steam-accent/10' : ''}`}
        >
            <div className="flex items-center p-3 gap-2">
                {!isExpanded && (
                    <div 
                        onMouseDown={() => !isDraggable && onAttemptDrag && onAttemptDrag(story)} 
                        className={`${isDraggable ? 'cursor-grab' : 'cursor-not-allowed'} text-steam-text-muted hover:text-steam-text p-1`}
                    >
                        <GripVertical className="w-5 h-5" />
                    </div>
                )}
                <div className="flex items-center gap-4 grow" onClick={onToggle}>
                    <TooltipBookmarkIcon status={story.status} />
                    <span className="font-mono text-sm text-steam-text-muted">{story.key}</span>
                    <span className="font-semibold text-steam-text">{story.name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <StoryPointsTag points={story.points} />
                    <PriorityTag level={story.priority} />
                    <button onClick={onToggle} className="p-1 hover:bg-steam-blue rounded-full">
                        <ChevronDown className={`w-5 h-5 text-steam-text-muted transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                </div>
            </div>
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[500px]' : 'max-h-0'}`}>
                <div className="p-4 pt-2 border-t border-steam-blue bg-steam-blue/50">
                    <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-steam-text">Descripción</h4>
                        <button className="text-steam-text-muted hover:text-steam-accent transition-colors">
                            <Sparkles className="w-5 h-5" />
                        </button>
                    </div>
                    <p className="text-sm text-steam-text-muted mb-4 italic">
                        <strong className="font-semibold">Como</strong> {story.description.role}, 
                        <strong className="font-semibold"> quiero</strong> {story.description.action}, 
                        <strong className="font-semibold"> para</strong> {story.description.benefit}.
                    </p>
                    <h4 className="font-bold text-steam-text mb-2">Criterios de Aceptación</h4>
                    <div className="flex flex-col gap-2 mb-4">
                        {story.acceptanceCriteria.map((criterion, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm text-steam-text">
                                <CopyCheck className="w-4 h-4 text-steam-green-light shrink-0" />
                                <span>{criterion}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-steam-blue pt-3 flex justify-end items-center gap-3">
                        <div className="flex items-center gap-2 text-steam-accent bg-steam-accent/20 px-3 py-1 rounded-lg">
                            <Zap className="w-4 h-4" />
                            <span className="font-bold text-xs">{story.epicKey}</span>
                        </div>
                        <POAvatar initials={story.po.initials} name={story.po.name} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserStoryRow;
