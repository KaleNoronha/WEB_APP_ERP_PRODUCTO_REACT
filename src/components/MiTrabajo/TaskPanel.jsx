import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronUp, Ticket, CheckCircle2, GripVertical, Split, Clock, User, GitBranch, CalendarDays, GitCommit, Plus, FolderGit, Calendar } from 'lucide-react';
// import { router, invoke } from '@forge/bridge';

// --- Componente para Subtarea "Finalizada" ---
const CompletedSubtaskTag = ({ subtask }) => (
    <div className="relative group">
        <span className="inline-flex items-center gap-1.5 bg-steam-blue text-steam-text text-xs font-semibold px-2 py-1 rounded-full cursor-pointer">
            <CheckCircle2 size={14} className="text-steam-green-light" /><span className="font-normal text-steam-text-muted">{subtask.id}:</span> {subtask.text}
        </span>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max p-2 bg-steam-blue-dark text-steam-text text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Finalizada: {subtask.completedDate}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-steam-blue-dark"></div>
        </div>
    </div>
);

// --- Componente para Subtarea "En Curso" ---
const ActiveSubtaskDetail = ({ subtask }) => (
    <div className="p-4 border-l-4 border-steam-accent bg-steam-blue-light rounded-r-lg shadow-lg mb-4 group relative">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-lg font-bold text-steam-accent">{subtask.id}: {subtask.text}</h3>
                <p className="text-sm text-steam-text mt-2 mb-4">{subtask.description}</p>
            </div>
            <span className="bg-steam-accent/20 text-steam-accent text-xs font-semibold px-2 py-1 rounded-full shrink-0">En Curso</span>
        </div>
        <div className="mt-2 pt-3 border-t border-steam-blue">
            <div className="flex justify-between">
                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-steam-text-muted text-sm"><User size={14} /><span><strong>Responsable:</strong> {subtask.assignee}</span></div>
                    <div className="flex items-center gap-2 text-steam-text-muted text-sm"><CalendarDays size={14} /><span><strong>Inicio:</strong> {subtask.startDate}</span></div>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-steam-text-muted text-sm"><Clock size={14} /><span><strong>Tiempo Estimado:</strong> {subtask.estimatedTime}</span></div>
                </div>
            </div>
        </div>
    </div>
);

// --- Componente para Subtarea "Por Hacer" ---
const PendingSubtaskItem = ({ subtask }) => (
    <div className="group flex items-center gap-3">
        <div className="relative flex-grow p-3 border-l-4 border-steam-text-muted bg-steam-blue-light rounded-r-lg flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-2 h-2 rounded-full mr-1 ${subtask.planned ? 'bg-steam-accent' : 'bg-steam-text-muted'}`}></div>
            <GripVertical className="h-5 w-5 text-steam-text-muted flex-shrink-0 cursor-grab" />
            <p className="flex-grow font-semibold text-steam-text"><span className="font-normal text-steam-text-muted">{subtask.id}:</span> {subtask.text}</p>
            <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-steam-text-muted">Est: {subtask.estimatedTime}</span>
                <span className="bg-steam-blue text-steam-text text-xs font-semibold px-2 py-1 rounded-full">Por Hacer</span>
            </div>
        </div>
    </div>
);

// --- Componente para Subtarea Clickeable ---
const ClickableSubtaskItem = ({ subtask, isExpanded, onClick }) => {
    const handleDragStart = (e) => {
        e.stopPropagation();
        console.log('🚀 [DRAG-START] Subtask drag started:', subtask.id, subtask.text);
        
        // Crear imagen de arrastre más pequeña
        const dragImage = document.createElement('div');
        dragImage.innerHTML = `${subtask.id}: ${subtask.text}`;
        dragImage.style.cssText = 'position: absolute; top: -1000px; padding: 8px 12px; background: #3b82f6; color: white; border-radius: 6px; font-size: 12px; max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;';
        document.body.appendChild(dragImage);
        e.dataTransfer.setDragImage(dragImage, 10, 10);
        setTimeout(() => document.body.removeChild(dragImage), 0);
        
        e.dataTransfer.setData("subtaskId", subtask.id);
        e.dataTransfer.setData("source", "panel-subtask");
        e.dataTransfer.setData("taskText", `${subtask.id}: ${subtask.text}`);
        e.dataTransfer.setData("estimatedTime", subtask.estimatedTime || '');
        console.log('🚀 [DRAG-START] Data set:', {
            subtaskId: subtask.id,
            source: "panel-subtask",
            taskText: `${subtask.id}: ${subtask.text}`,
            estimatedTime: subtask.estimatedTime
        });
    };
    
    return (
    <div className="cursor-pointer" onClick={onClick}>
        {isExpanded ? (
            // Estado expandido (azul)
            <div 
                draggable
                onDragStart={handleDragStart}
                className="p-4 border-l-4 border-steam-accent bg-steam-blue-light rounded-r-lg shadow-lg mb-4 cursor-move"
            >
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-steam-accent">{subtask.id}: {subtask.text}</h3>
                        <p className="text-sm text-steam-text mt-2 mb-4">{subtask.description}</p>
                    </div>
                    <span className="bg-steam-accent/20 text-steam-accent text-xs font-semibold px-2 py-1 rounded-full shrink-0">{subtask.status}</span>
                </div>
                <div className="mt-2 pt-3 border-t border-steam-blue">
                    <div className="flex justify-between">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-steam-text-muted text-sm"><User size={14} /><span><strong>Responsable:</strong> {subtask.assignee}</span></div>
                            <div className="flex items-center gap-2 text-steam-text-muted text-sm"><CalendarDays size={14} /><span><strong>Inicio:</strong> {subtask.startDate}</span></div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-steam-text-muted text-sm"><Clock size={14} /><span><strong>Tiempo Estimado:</strong> {subtask.estimatedTime}</span></div>
                        </div>
                    </div>
                </div>
            </div>
        ) : (
            // Estado colapsado (gris)
            <div 
                draggable
                onDragStart={handleDragStart}
                className="p-3 border-l-4 border-steam-blue bg-steam-blue-light rounded-r-lg shadow-sm hover:shadow-md transition-shadow mb-2 cursor-move"
            >
                <div className="flex justify-between items-center">
                    <div>
                        <h4 className="font-semibold text-steam-text">{subtask.id}: {subtask.text}</h4>
                    </div>
                    <span className="bg-steam-blue text-steam-text text-xs font-semibold px-2 py-1 rounded-full">{subtask.status}</span>
                </div>
            </div>
        )}
    </div>
    );
};

const TaskPanel = ({ task, dispatch, isCollapsed: initialCollapsed = false }) => {
    const [isCollapsed, setIsCollapsed] = useState(initialCollapsed);
    const [activeSubtaskId, setActiveSubtaskId] = useState(null);
    
    if (!task) return null;
    
    // Inicializar con la primera subtarea expandida
    React.useEffect(() => {
        const allSubtasks = [...(task.subtasks?.filter(st => st.status === 'En Revision' || st.status === 'EN ELABORACIÓN' || st.status === 'En Curso' || st.status === 'In Progress') || []), ...(task.subtasks?.filter(st => st.status === 'Stand by' || st.status === 'Por Hacer' || st.status === 'To Do' || st.status === 'TODO') || [])];
        if (allSubtasks.length > 0 && activeSubtaskId === null) {
            setActiveSubtaskId(allSubtasks[0].id);
        }
    }, [task.subtasks, activeSubtaskId]);
    const [selectedBranch, setSelectedBranch] = useState(null);
    const [commits, setCommits] = useState([]);
    const [loadingCommits, setLoadingCommits] = useState(false);

    
    // Función para obtener commits de una rama
    const fetchCommits = async (branchName) => {
        setLoadingCommits(true);
        try {
            const result = await invoke('getCommits', { 
                repositoryName: task.repositoryName, 
                branchName 
            });
            setCommits(result.success ? result.commits : []);
        } catch (error) {
            console.error('Error fetching commits:', error);
            setCommits([]);
        } finally {
            setLoadingCommits(false);
        }
    };
    

    
    // Manejar selección de rama
    const handleBranchSelect = (branchName) => {
        const newSelectedBranch = selectedBranch === branchName ? null : branchName;
        setSelectedBranch(newSelectedBranch);
        
        if (newSelectedBranch) {
            fetchCommits(newSelectedBranch);
        } else {
            setCommits([]);
        }
    };
    
    const progress = task.subtasks ? (task.subtasks.filter(st => st.status === 'COMPLETO' || st.status === 'Done' || st.status === 'Finalizada').length / task.subtasks.length) * 100 : 0;
    const workingSubtasks = task.subtasks?.filter(st => st.status === 'En Revision' || st.status === 'EN ELABORACIÓN' || st.status === 'En Curso' || st.status === 'In Progress') || [];
    const pendingSubtasks = task.subtasks?.filter(st => st.status === 'Stand by' || st.status === 'Por Hacer' || st.status === 'To Do' || st.status === 'TODO') || [];
    const completedSubtasks = task.subtasks?.filter(st => st.status === 'COMPLETO' || st.status === 'Done' || st.status === 'Finalizada') || [];
    
    const handleSubtaskClick = (subtaskId) => {
        setActiveSubtaskId(activeSubtaskId === subtaskId ? null : subtaskId);
    };

    return (
        <div className="bg-steam-blue-light rounded-xl shadow-md border border-steam-blue border-l-4 border-l-steam-accent">
            <div className="p-6 flex justify-between items-start bg-steam-blue rounded-t-xl">
                <div>
                    <h2 className="text-xl font-bold text-steam-text">{task.id}: {task.title}</h2>
                    <div className="flex flex-wrap gap-2 mt-2">
                        <span className="inline-flex items-center gap-2 bg-steam-blue-light text-steam-text text-xs font-semibold px-2 py-1 rounded-full">
                            <Ticket size={14} />{task.huTicket}: {task.huName}
                        </span>
                        {task.repositoryName && (
                            <span 
                                onClick={() => router.open(`https://bitbucket.org/paymex/${task.repositoryName}`)}
                                className="inline-flex items-center gap-2 bg-steam-blue-light hover:bg-steam-blue-dark text-steam-text text-xs font-semibold px-2 py-1 rounded-full transition-colors cursor-pointer"
                            >
                                <FolderGit size={14} />{task.repositoryName}
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="bg-steam-accent/20 text-steam-accent text-xs font-semibold px-2 py-1 rounded-full">{task.status}</span>
                    <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1 text-steam-text-muted hover:text-steam-accent">
                        {isCollapsed ? <ChevronRight size={20} /> : <ChevronUp size={20} />}
                    </button>
                </div>
            </div>
            <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isCollapsed ? 'max-h-0' : 'max-h-[1500px]'}`}>
                <div className="p-6">
                    <p className="text-sm text-steam-text-muted mb-4 border-t border-steam-blue pt-4">
                        <strong className="font-semibold">Descripción:</strong> {task.description}
                    </p>
                    
                    {/* Barra de progreso */}
                    {task.subtasks && task.subtasks.length > 0 && (
                        <div className="w-full bg-steam-blue rounded-full h-2 mb-6">
                            <div className="bg-steam-accent h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                    )}
                    
                    {/* Subtareas de trabajo */}
                    {workingSubtasks.length > 0 && (
                        <div className="space-y-2 mb-4">
                            {workingSubtasks.map(subtask => (
                                <ClickableSubtaskItem 
                                    key={subtask.id} 
                                    subtask={subtask} 
                                    isExpanded={activeSubtaskId === subtask.id}
                                    onClick={() => handleSubtaskClick(subtask.id)}
                                />
                            ))}
                        </div>
                    )}
                    
                    {/* Subtareas pendientes */}
                    {pendingSubtasks.length > 0 && (
                        <div className="space-y-2 my-4">
                            {pendingSubtasks.map(subtask => (
                                <ClickableSubtaskItem 
                                    key={subtask.id} 
                                    subtask={subtask} 
                                    isExpanded={activeSubtaskId === subtask.id}
                                    onClick={() => handleSubtaskClick(subtask.id)}
                                />
                            ))}
                        </div>
                    )}
                    
                    {/* Subtareas completadas */}
                    {completedSubtasks.length > 0 && (
                        <div className="border-t border-steam-blue pt-4">
                            <h4 className="text-sm font-bold text-steam-text-muted mb-2">Finalizadas</h4>
                            <div className="flex flex-wrap gap-2">
                                {completedSubtasks.map(subtask => (
                                    <CompletedSubtaskTag key={subtask.id} subtask={subtask} />
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {/* Ramas de Bitbucket */}
                    {task.repositoryName && task.branches && task.branches.length > 0 && (
                        <div className="border-t border-steam-blue pt-4 mt-4">
                            <h4 className="text-sm font-bold text-steam-text-muted mb-3 flex items-center">
                                <GitBranch size={14} className="mr-2" />Ramas del Repositorio ({task.branches.length})
                            </h4>
                            <div className="space-y-1 max-h-40 overflow-y-auto scrollbar">
                                {task.branches.map(branch => (
                                    <div 
                                        key={branch.name} 
                                        onClick={() => handleBranchSelect(branch.name)}
                                        className={`flex items-center justify-between p-2 rounded-md text-xs cursor-pointer transition-colors ${
                                            selectedBranch === branch.name 
                                                ? 'bg-steam-accent/20 border border-steam-accent' 
                                                : 'bg-steam-blue hover:bg-steam-blue-dark'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <GitBranch size={12} className={selectedBranch === branch.name ? 'text-steam-accent' : 'text-steam-text-muted'} />
                                            <span className={`font-medium ${
                                                selectedBranch === branch.name ? 'text-steam-accent' : 'text-steam-text'
                                            }`}>{branch.name}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {branch.target?.hash && (
                                                <span className="bg-steam-blue-light px-1 rounded font-mono text-xs text-steam-text">{branch.target.hash}</span>
                                            )}
                                            {selectedBranch === branch.name && (
                                                <span className="text-steam-accent text-xs">✓</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {selectedBranch && (
                                <div className="mt-3 space-y-2">
                                    <div className="p-2 bg-steam-accent/20 rounded text-xs text-steam-text">
                                        <strong>Rama seleccionada:</strong> {selectedBranch}
                                    </div>
                                    
                                    {/* Commits de la rama seleccionada */}
                                    <div className="border-t border-steam-blue pt-2">
                                        <div className="flex items-center justify-between mb-2">
                                            <h5 className="text-xs font-semibold text-steam-text-muted flex items-center">
                                                <GitCommit size={12} className="mr-1" />Últimos Commits
                                            </h5>
                                            {commits.length >= 5 && (
                                                <span 
                                                    onClick={() => router.open(`https://bitbucket.org/paymex/${task.repositoryName}/commits/branch/${selectedBranch}`)}
                                                    className="text-xs text-steam-accent hover:text-steam-accent-light cursor-pointer"
                                                >
                                                    Ver todos →
                                                </span>
                                            )}
                                        </div>
                                        
                                        {loadingCommits ? (
                                            <div className="text-xs text-steam-text-muted p-2">Cargando commits...</div>
                                        ) : commits.length > 0 ? (
                                            <div className="space-y-1">
                                                {commits.map(commit => (
                                                    <div key={commit.hash} className="flex items-start gap-2 p-2 bg-steam-blue rounded text-xs">
                                                        <span className="bg-steam-blue-light px-1 rounded font-mono shrink-0 text-steam-text">{commit.hash}</span>
                                                        <div className="grow min-w-0">
                                                            <div className="font-medium text-steam-text truncate">{commit.message}</div>
                                                            <div className="text-steam-text-muted text-xs">{commit.author} • {commit.date || '-'}</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-xs text-steam-text-muted p-2">No hay commits disponibles</div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                    


                </div>
            </div>
        </div>
    );
};

export default TaskPanel;