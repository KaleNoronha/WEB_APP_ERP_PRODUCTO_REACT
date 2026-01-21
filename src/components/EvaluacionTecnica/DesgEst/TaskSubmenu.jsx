import React from 'react';
import { ChevronLeft } from 'lucide-react';

const TaskSubmenu = ({ 
    isOpen, 
    isClosing, 
    availableTasks, 
    selectedTasks, 
    onToggleTask, 
    onCancel, 
    onAdd,
    sidebarCollapsed 
}) => {
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div 
                className="fixed inset-0 bg-transparent z-20"
                onClick={onCancel}
            />
            
            {/* Submenu */}
            <div 
                className="fixed bg-steam-blue shadow-2xl border border-steam-blue-light rounded-lg flex flex-col transform transition-all duration-300 ease-out"
                style={{ 
                    width: '300px',
                    left: `${sidebarCollapsed ? 60 : 280}px`,
                    top: '120px',
                    zIndex: 35,
                    transform: 'translateX(0)',
                    animation: isClosing ? 'slideOutLeft 0.3s ease-out' : 'slideInRight 0.3s ease-out',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15), 0 6px 10px rgba(0, 0, 0, 0.1)'
                }}
            >
                <div className="flex items-center justify-between p-2 border-b border-steam-blue-light bg-steam-blue-dark rounded-t-lg">
                    <h3 className="font-semibold text-steam-text text-xs">Tareas: Desarrollo BackEnd</h3>
                    <button
                        onClick={onCancel}
                        className="p-1 hover:bg-steam-blue-light rounded transition-colors"
                    >
                        <ChevronLeft size={14} className="text-steam-text" />
                    </button>
                </div>

                <div className="flex-1">
                    <div className="flex flex-col">
                        {availableTasks.map((task) => {
                            const isSelected = selectedTasks.includes(task.id);
                            
                            return (
                                <div
                                    key={task.id}
                                    className={`flex items-center px-2 py-2 cursor-pointer transition-all duration-200 relative group ${
                                        isSelected 
                                            ? 'bg-steam-accent/20 border-l-2 border-steam-accent' 
                                            : 'hover:bg-steam-blue-light hover:scale-[1.02] hover:shadow-sm hover:border-l-2 hover:border-steam-accent-dark'
                                    }`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        onToggleTask(task.id);
                                    }}
                                >
                                    <div className={`w-4 h-4 border-2 rounded mr-2 flex items-center justify-center transition-all duration-200 ${
                                        isSelected 
                                            ? 'bg-steam-green border-steam-green scale-110' 
                                            : 'border-steam-text-muted group-hover:border-steam-green-light group-hover:scale-105 group-hover:bg-steam-green/20'
                                    }`}>
                                        {isSelected && (
                                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <span className={`text-xs font-medium truncate transition-all duration-200 ${
                                            isSelected 
                                                ? 'text-steam-accent font-semibold' 
                                                : 'text-steam-text group-hover:text-steam-accent-light group-hover:font-semibold'
                                        }`}>
                                            {task.title}
                                        </span>
                                    </div>
                                    
                                    {!isSelected && (
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                            <div className="w-2 h-2 bg-steam-text-muted rounded-full" />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="p-2 border-t border-steam-blue-light bg-steam-blue-dark rounded-b-lg">
                    <div className="flex space-x-2">
                        <button
                            onClick={onCancel}
                            className="flex-1 px-3 py-1.5 text-xs text-steam-text bg-steam-blue-light hover:bg-steam-blue-dark rounded transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={onAdd}
                            disabled={selectedTasks.length === 0}
                            className={`flex-1 px-3 py-1.5 text-xs text-white rounded transition-colors ${
                                selectedTasks.length > 0
                                    ? 'bg-steam-green hover:bg-steam-green-light'
                                    : 'bg-steam-blue-light cursor-not-allowed'
                            }`}
                        >
                            Añadir ({selectedTasks.length})
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TaskSubmenu;
