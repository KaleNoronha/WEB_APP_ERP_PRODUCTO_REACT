import React from 'react';
import { X, Calendar } from 'lucide-react';

const TaskDetailPanel = ({ 
    isOpen, 
    isClosing, 
    taskDetails, 
    onUpdateDetails, 
    onToggleSubtask, 
    onClose 
}) => {
    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div 
                className="fixed inset-0 bg-black bg-opacity-20 z-20"
                onClick={onClose}
            />
            
            {/* Panel */}
            <div 
                className="fixed bg-steam-blue shadow-2xl border border-steam-blue-light rounded-lg flex flex-col transform transition-all duration-300 ease-out"
                style={{ 
                    width: '400px',
                    right: '20px',
                    top: '20px',
                    maxHeight: 'calc(100vh - 40px)',
                    zIndex: 40,
                    transform: 'translateX(0)',
                    animation: isClosing ? 'slideOutRight 0.3s ease-out' : 'slideInLeft 0.3s ease-out',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15), 0 6px 10px rgba(0, 0, 0, 0.1)'
                }}
            >
                <div className="flex items-center justify-between p-3 border-b border-steam-blue-light bg-steam-blue-dark rounded-t-lg">
                    <h3 className="font-semibold text-steam-text text-sm truncate">{taskDetails.title}</h3>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-steam-blue-light rounded transition-colors"
                    >
                        <X size={16} className="text-steam-text" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-steam-text-muted mb-1">Descripción</label>
                        <p className="text-sm text-steam-text leading-relaxed">
                            {taskDetails.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-steam-text-muted mb-1">Fecha Inicio</label>
                            <div className="flex items-center">
                                <Calendar size={14} className="text-steam-text-muted mr-2" />
                                <input 
                                    type="text" 
                                    value={taskDetails.startDate}
                                    onChange={(e) => onUpdateDetails({ startDate: e.target.value })}
                                    className="text-sm text-steam-text bg-transparent border-none outline-none focus:bg-steam-blue-light rounded px-1 py-0.5 cursor-text"
                                    onClick={(e) => e.stopPropagation()}
                                    onFocus={(e) => e.target.select()}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-steam-text-muted mb-1">Tiempo Estimado</label>
                            <div className="flex items-center">
                                <div className="w-3.5 h-3.5 rounded-full border border-steam-text-muted mr-2 flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 bg-steam-text-muted rounded-full" />
                                </div>
                                <span className="text-sm text-steam-accent font-medium">{taskDetails.estimatedTime}</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-steam-text-muted mb-1">Responsable</label>
                        <div className="flex items-center">
                            <div className="w-6 h-6 bg-steam-blue-light rounded-full mr-2 flex items-center justify-center">
                                <span className="text-xs font-medium text-steam-text">
                                    {taskDetails.responsible.split(' ').map(n => n[0]).join('')}
                                </span>
                            </div>
                            <input 
                                type="text" 
                                value={taskDetails.responsible}
                                onChange={(e) => onUpdateDetails({ responsible: e.target.value })}
                                className="text-sm text-steam-text bg-transparent border-none outline-none focus:bg-steam-blue-light rounded px-1 py-0.5 flex-1 cursor-text"
                                onClick={(e) => e.stopPropagation()}
                                onFocus={(e) => e.target.select()}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-steam-text-muted mb-2">Subtareas</label>
                        <div className="space-y-2">
                            {taskDetails.subtasks.map((subtask) => (
                                <div
                                    key={subtask.id}
                                    className={`flex items-center px-2 py-2 cursor-pointer transition-all duration-200 relative group ${
                                        subtask.completed 
                                            ? 'bg-steam-green/20 border-l-2 border-steam-green' 
                                            : 'hover:bg-steam-blue-light hover:scale-[1.01] hover:shadow-sm'
                                    }`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        onToggleSubtask(subtask.id);
                                    }}
                                >
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            onToggleSubtask(subtask.id);
                                        }}
                                        className={`w-4 h-4 border-2 rounded mr-3 flex items-center justify-center transition-all duration-200 ${
                                            subtask.completed 
                                                ? 'bg-steam-green border-steam-green scale-105' 
                                                : 'border-steam-text-muted group-hover:border-steam-green-light group-hover:scale-105 group-hover:bg-steam-green/20'
                                        }`}
                                    >
                                        {subtask.completed && (
                                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </button>
                                    <div className="flex-1 min-w-0">
                                        <span className={`text-sm transition-all duration-200 ${
                                            subtask.completed 
                                                ? 'text-steam-green-light font-medium' 
                                                : 'text-steam-text group-hover:text-steam-accent-light'
                                        }`}>
                                            {subtask.title}
                                        </span>
                                    </div>
                                    <div className="flex items-center ml-2">
                                        <div className="w-2 h-2 rounded-full border border-steam-text-muted mr-1 flex items-center justify-center">
                                            <div className="w-1 h-1 bg-steam-text-muted rounded-full" />
                                        </div>
                                        <span className="text-xs text-steam-text-muted">{subtask.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-3 border-t border-steam-blue-light bg-steam-blue-dark rounded-b-lg">
                    <button
                        onClick={onClose}
                        className="w-full px-4 py-2 text-sm text-white bg-steam-accent hover:bg-steam-accent-light rounded transition-colors font-medium"
                    >
                        Guardar Cambios
                    </button>
                </div>
            </div>
        </>
    );
};

export default TaskDetailPanel;
