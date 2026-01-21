import React, { useState } from 'react';
import EpicsPanel from './EpicsPanel';
import UserStoryRow from './UserStoryRow';
import StoryDetailPanel from './StoryDetailPanel';
import { AlertPopup } from './shared';
import { initialStoriesData, statusOrder } from './data';

const sortStories = (stories) => {
    return [...stories].sort((a, b) => {
        const aIndex = statusOrder.indexOf(a.status) === -1 ? Infinity : statusOrder.indexOf(a.status);
        const bIndex = statusOrder.indexOf(b.status) === -1 ? Infinity : statusOrder.indexOf(b.status);
        return aIndex - bIndex;
    });
};

const ProductBacklog = () => {
    const [allStories, setAllStories] = useState(sortStories(initialStoriesData));
    const [sprintStories, setSprintStories] = useState([]);
    const [alert, setAlert] = useState({ visible: false, message: '' });
    const [isDraggingOverSprint, setIsDraggingOverSprint] = useState(false);
    const [isDraggingOverBacklog, setIsDraggingOverBacklog] = useState(false);
    const [expandedStoryKey, setExpandedStoryKey] = useState(null);
    const [selectedEpicKey, setSelectedEpicKey] = useState(null);
    const [storyForDetail, setStoryForDetail] = useState(null);

    const handleUpdateAssignee = (storyKey, newAssignee) => {
        const updateStories = (stories) => stories.map(s => 
            s.key === storyKey ? { ...s, assignee: newAssignee } : s
        );
        setAllStories(updateStories);
        setSprintStories(updateStories);
    };

    const handleToggleExpand = (storyKey) => {
        setExpandedStoryKey(prevKey => (prevKey === storyKey ? null : storyKey));
    };

    const handleSelectEpic = (epicKey) => {
        setSelectedEpicKey(prevKey => (prevKey === epicKey ? null : epicKey));
    };

    const handleAttemptDrag = (story) => {
        if (story.status !== 'Lista') {
            setAlert({ 
                visible: true, 
                message: `La historia "${story.key}" no se puede mover porque su estado es "${story.status}".` 
            });
        }
    };

    const handleDragStart = (e, storyKey) => {
        e.dataTransfer.setData("storyKey", storyKey);
        setTimeout(() => {
            const element = document.getElementById(`story-${storyKey}`);
            if (element) element.classList.add('opacity-50');
        }, 0);
    };

    const handleDragEnd = (e) => {
        const element = document.getElementById(e.target.id);
        if (element) element.classList.remove('opacity-50');
    };

    const handleDropOnSprint = (e) => {
        e.preventDefault();
        const storyKey = e.dataTransfer.getData("storyKey");
        const storyToMove = allStories.find(s => s.key === storyKey);
        if (storyToMove) {
            setSprintStories(prev => [...prev, storyToMove]);
            setAllStories(prev => prev.filter(s => s.key !== storyKey));
        }
        setIsDraggingOverSprint(false);
    };

    const handleDropOnBacklog = (e) => {
        e.preventDefault();
        const storyKey = e.dataTransfer.getData("storyKey");
        const storyToMove = sprintStories.find(s => s.key === storyKey);
        if (storyToMove) {
            setAllStories(prev => sortStories([...prev, storyToMove]));
            setSprintStories(prev => prev.filter(s => s.key !== storyKey));
        }
        setIsDraggingOverBacklog(false);
    };

    const availableStories = selectedEpicKey 
        ? allStories.filter(story => story.epicKey === selectedEpicKey) 
        : allStories;

    return (
        <div className="bg-steam-blue-dark p-6 font-sans w-full h-full flex gap-6 relative overflow-hidden">
            {alert.visible && (
                <AlertPopup 
                    message={alert.message} 
                    onClose={() => setAlert({ visible: false, message: '' })} 
                />
            )}
            
            <EpicsPanel selectedEpicKey={selectedEpicKey} onSelectEpic={handleSelectEpic} />
            
            <div className="grow flex flex-col gap-6">
                {/* Sprint Panel */}
                <div 
                    onDragOver={(e) => e.preventDefault()} 
                    onDrop={handleDropOnSprint} 
                    onDragEnter={() => setIsDraggingOverSprint(true)} 
                    onDragLeave={() => setIsDraggingOverSprint(false)} 
                    className={`bg-steam-blue-light rounded-xl shadow-md border p-4 h-1/3 transition-all duration-300 ${
                        isDraggingOverSprint ? 'border-steam-green bg-steam-green/10' : 'border-steam-blue'
                    }`}
                >
                    <div className="flex justify-between items-baseline">
                        <h3 className="text-lg font-bold text-steam-text mb-2">Próximo Sprint (S24-09A)</h3>
                        <span className="text-sm font-medium text-steam-text-muted">29 Jul - 12 Ago 2025</span>
                    </div>
                    <div className={`text-steam-text-muted h-full flex flex-col items-stretch justify-start p-2 border-2 border-dashed rounded-lg transition-all duration-300 ${
                        isDraggingOverSprint ? 'border-steam-green' : 'border-steam-blue'
                    }`}>
                        {sprintStories.length === 0 ? (
                            <div className="grow flex items-center justify-center">
                                <span>Arrastra aquí las historias 'Listas'</span>
                            </div>
                        ) : (
                            <div className="w-full flex flex-col gap-3">
                                {sprintStories.map((story) => (
                                    <UserStoryRow 
                                        key={story.key} 
                                        story={story} 
                                        onDragStart={handleDragStart} 
                                        onDragEnd={handleDragEnd} 
                                        isDraggableFromSprint={true} 
                                        isExpanded={expandedStoryKey === story.key} 
                                        onToggle={() => handleToggleExpand(story.key)} 
                                        onShowDetail={setStoryForDetail} 
                                        isSelected={storyForDetail?.key === story.key} 
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Backlog Panel */}
                <div 
                    onDragOver={(e) => e.preventDefault()} 
                    onDrop={handleDropOnBacklog} 
                    onDragEnter={() => setIsDraggingOverBacklog(true)} 
                    onDragLeave={() => setIsDraggingOverBacklog(false)} 
                    className={`bg-steam-blue-light rounded-xl shadow-md border p-4 grow transition-all duration-300 ${
                        isDraggingOverBacklog ? 'border-steam-accent bg-steam-accent/10' : 'border-steam-blue'
                    }`}
                >
                    <h3 className="text-lg font-bold text-steam-text mb-4">Backlog Disponible</h3>
                    <div className="flex flex-col gap-3">
                        {availableStories.map((story) => (
                            <UserStoryRow 
                                key={story.key} 
                                story={story} 
                                onAttemptDrag={handleAttemptDrag} 
                                onDragStart={handleDragStart} 
                                onDragEnd={handleDragEnd} 
                                isExpanded={expandedStoryKey === story.key} 
                                onToggle={() => handleToggleExpand(story.key)} 
                                onShowDetail={setStoryForDetail} 
                                isSelected={storyForDetail?.key === story.key} 
                            />
                        ))}
                    </div>
                </div>
            </div>

            {storyForDetail && (
                <StoryDetailPanel 
                    story={storyForDetail} 
                    onClose={() => setStoryForDetail(null)} 
                    onUpdateAssignee={handleUpdateAssignee} 
                />
            )}
        </div>
    );
};

export default ProductBacklog;
