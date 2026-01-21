import React, { useState, useEffect } from 'react';
import {
    ChevronLeft, ChevronRight, ChevronDown, X, Calendar, Search, Layers,
    Code2, Palette, CheckCircle, Server, FileText, GitBranch, TrendingUp,
    Rocket, Settings, MoreHorizontal, Zap, SquareCode, SquareDashedBottomCode,
    Eye, SquarePlus, SquareMinus
} from 'lucide-react';

import CatalogSidebar from './CatalogSidebar';
import TaskSubmenu from './TaskSubmenu';
import TaskDetailPanel from './TaskDetailPanel';
import { 
    workGroupsCache, setWorkGroupsCache, getColorForCategory, 
    availableTasks, initialProjectData, months, fallbackCategories 
} from './data';

// Mapeo de iconos
const getIconComponent = (iconName) => {
    const iconMap = {
        'Calendar': Calendar, 'Search': Search, 'Layers': Layers,
        'Code2': Code2, 'Palette': Palette, 'CheckCircle': CheckCircle,
        'Server': Server, 'FileText': FileText, 'GitBranch': GitBranch,
        'TrendingUp': TrendingUp, 'Rocket': Rocket, 'Settings': Settings
    };
    return iconMap[iconName] || Settings;
};

const CatalogSubmenu = () => {
    const [catalogCategories, setCatalogCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [activeCategory, setActiveCategory] = useState('planificacion-gestion');
    const [selectedCategories, setSelectedCategories] = useState(['planificacion-gestion']);
    const [expandedEpics, setExpandedEpics] = useState(['epic-1', 'epic-3']);
    const [expandedStories, setExpandedStories] = useState(['story-1', 'story-4']);
    const [hoveredActionColumn, setHoveredActionColumn] = useState(null);
    const [firstColumnWidth, setFirstColumnWidth] = useState(30);
    const [isResizing, setIsResizing] = useState(false);
    const [isHoveringBorder, setIsHoveringBorder] = useState(false);
    
    // Task submenu state
    const [showTaskSubmenu, setShowTaskSubmenu] = useState(false);
    const [isClosingTaskSubmenu, setIsClosingTaskSubmenu] = useState(false);
    const [currentStoryId, setCurrentStoryId] = useState(null);
    const [selectedTasks, setSelectedTasks] = useState([]);
    
    // Task detail state
    const [showTaskDetailMenu, setShowTaskDetailMenu] = useState(false);
    const [isClosingTaskDetailMenu, setIsClosingTaskDetailMenu] = useState(false);
    const [currentTaskId, setCurrentTaskId] = useState(null);
    const [taskDetails, setTaskDetails] = useState({
        title: '', description: '', startDate: '', estimatedTime: '', responsible: '', subtasks: []
    });

    const [projectData, setProjectData] = useState(initialProjectData);

    // Cargar categorías
    useEffect(() => {
        const fetchWorkGroups = async () => {
            try {
                if (workGroupsCache) {
                    setCatalogCategories(workGroupsCache);
                    if (workGroupsCache.length > 0) {
                        setActiveCategory(workGroupsCache[0].id);
                        setSelectedCategories([workGroupsCache[0].id]);
                    }
                    setLoading(false);
                    return;
                }

                // Usar fallback directamente (sin invoke)
                const mappedCategories = fallbackCategories.map((cat, index) => ({
                    ...cat,
                    icon: getIconComponent(cat.icon),
                    color: getColorForCategory(index)
                }));
                
                setCatalogCategories(mappedCategories);
                setWorkGroupsCache(mappedCategories);
                
                if (mappedCategories.length > 0) {
                    setActiveCategory(mappedCategories[0].id);
                    setSelectedCategories([mappedCategories[0].id]);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchWorkGroups();
    }, []);

    // Resize handlers
    useEffect(() => {
        const handleGlobalMouseMove = (e) => {
            const tableElement = document.querySelector('.task-table');
            if (!tableElement) return;
            
            const tableRect = tableElement.getBoundingClientRect();
            const mouseX = e.clientX - tableRect.left;
            const tableWidth = tableRect.width;
            
            let newPercentage = (mouseX / tableWidth) * 100;
            newPercentage = Math.max(20, Math.min(30, newPercentage));
            setFirstColumnWidth(newPercentage);
        };

        const handleGlobalMouseUp = () => setIsResizing(false);

        if (isResizing) {
            document.addEventListener('mousemove', handleGlobalMouseMove);
            document.addEventListener('mouseup', handleGlobalMouseUp);
            document.body.style.cursor = 'col-resize';
            document.body.style.userSelect = 'none';
        } else {
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
        }

        return () => {
            document.removeEventListener('mousemove', handleGlobalMouseMove);
            document.removeEventListener('mouseup', handleGlobalMouseUp);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
        };
    }, [isResizing]);

    const toggleEpic = (epicId) => {
        setExpandedEpics(prev => prev.includes(epicId) ? prev.filter(id => id !== epicId) : [...prev, epicId]);
    };

    const toggleStory = (storyId) => {
        setExpandedStories(prev => prev.includes(storyId) ? prev.filter(id => id !== storyId) : [...prev, storyId]);
    };

    const openTaskSubmenu = (e, storyId) => {
        e.stopPropagation();
        setCurrentStoryId(storyId);
        setShowTaskSubmenu(true);
        setSelectedTasks([]);
    };

    const toggleTaskSelection = (taskId) => {
        setSelectedTasks(prev => prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]);
    };

    const addSelectedTasks = () => {
        const tasksToAdd = availableTasks
            .filter(task => selectedTasks.includes(task.id))
            .map(task => ({
                id: `task-${Date.now()}-${task.id}`,
                title: task.title,
                progress: 'jul',
                subtasks: []
            }));

        setProjectData(prev => prev.map(epic => ({
            ...epic,
            stories: epic.stories.map(story => 
                story.id === currentStoryId 
                    ? { ...story, tasks: [...story.tasks, ...tasksToAdd] }
                    : story
            )
        })));

        if (!expandedStories.includes(currentStoryId)) {
            setExpandedStories(prev => [...prev, currentStoryId]);
        }

        setIsClosingTaskSubmenu(true);
        setTimeout(() => {
            setShowTaskSubmenu(false);
            setIsClosingTaskSubmenu(false);
            setSelectedTasks([]);
            setCurrentStoryId(null);
        }, 300);
    };

    const cancelTaskSelection = () => {
        setIsClosingTaskSubmenu(true);
        setTimeout(() => {
            setShowTaskSubmenu(false);
            setIsClosingTaskSubmenu(false);
            setSelectedTasks([]);
            setCurrentStoryId(null);
        }, 300);
    };

    const openTaskDetailMenu = (e, taskId, taskTitle) => {
        e.stopPropagation();
        setCurrentTaskId(taskId);
        setTaskDetails({
            title: taskTitle,
            description: 'Configuración y preparación del entorno de desarrollo necesario para la implementación de los componentes UI.',
            startDate: '12/07/2025',
            estimatedTime: '2 horas',
            responsible: 'Edisson Lazaron',
            subtasks: [
                { id: 'sub1', title: 'Instalar Node.js y npm', completed: false, time: '30m' },
                { id: 'sub2', title: 'Configurar repositorio Git', completed: false, time: '20m' },
                { id: 'sub3', title: 'Instalar dependencias del proyecto', completed: false, time: '25m' },
                { id: 'sub4', title: 'Configurar variables de entorno', completed: false, time: '15m' },
                { id: 'sub5', title: 'Ejecutar pruebas iniciales', completed: false, time: '30m' }
            ]
        });
        setShowTaskDetailMenu(true);
    };

    const toggleSubtask = (subtaskId) => {
        setTaskDetails(prev => ({
            ...prev,
            subtasks: prev.subtasks.map(st => st.id === subtaskId ? { ...st, completed: !st.completed } : st)
        }));
    };

    const closeTaskDetailMenu = () => {
        const completedSubtasks = taskDetails.subtasks
            .filter(st => st.completed)
            .map(st => ({
                id: `subtask-${Date.now()}-${st.id}`,
                title: st.title,
                progress: 'jul',
                isSubtask: true
            }));

        if (completedSubtasks.length > 0 && currentTaskId) {
            setProjectData(prev => prev.map(epic => ({
                ...epic,
                stories: epic.stories.map(story => ({
                    ...story,
                    tasks: story.tasks.map(task => 
                        task.id === currentTaskId 
                            ? { ...task, subtasks: [...(task.subtasks || []), ...completedSubtasks] }
                            : task
                    )
                }))
            })));

            const parentStory = projectData
                .flatMap(epic => epic.stories)
                .find(story => story.tasks.some(task => task.id === currentTaskId));
            
            if (parentStory && !expandedStories.includes(parentStory.id)) {
                setExpandedStories(prev => [...prev, parentStory.id]);
            }
        }

        setIsClosingTaskDetailMenu(true);
        setTimeout(() => {
            setShowTaskDetailMenu(false);
            setIsClosingTaskDetailMenu(false);
            setCurrentTaskId(null);
        }, 300);
    };

    const removeSubtask = (taskId, subtaskId) => {
        setProjectData(prev => prev.map(epic => ({
            ...epic,
            stories: epic.stories.map(story => ({
                ...story,
                tasks: story.tasks.map(task => 
                    task.id === taskId 
                        ? { ...task, subtasks: task.subtasks ? task.subtasks.filter(st => st.id !== subtaskId) : [] }
                        : task
                )
            }))
        })));
    };

    const handleCategoryClick = (category, event) => {
        if (event.ctrlKey || event.metaKey) {
            setSelectedCategories(prev => {
                if (prev.includes(category.id)) {
                    const newSelection = prev.filter(id => id !== category.id);
                    if (newSelection.length === 0) {
                        setActiveCategory(category.id);
                        return [category.id];
                    }
                    setActiveCategory(newSelection[0]);
                    return newSelection;
                } else {
                    if (prev.length < 3) {
                        setActiveCategory(category.id);
                        return [...prev, category.id];
                    }
                    const newSelection = [...prev.slice(1), category.id];
                    setActiveCategory(category.id);
                    return newSelection;
                }
            });
        } else {
            setActiveCategory(category.id);
            setSelectedCategories([category.id]);
        }
    };

    const getColumnStyles = () => {
        const remainingWidth = 100 - firstColumnWidth;
        const actionColumnWidth = hoveredActionColumn ? '100px' : '40px';
        const availableWidthForMonths = hoveredActionColumn 
            ? `calc(${remainingWidth}% - 100px)` 
            : `calc(${remainingWidth}% - 40px)`;
        const monthColumnWidth = `calc(${availableWidthForMonths} / 4)`;

        return {
            firstColumn: `${firstColumnWidth}%`,
            actionColumn: actionColumnWidth,
            monthColumn: monthColumnWidth
        };
    };

    if (loading) {
        return (
            <div className="flex h-screen bg-steam-blue-dark items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-steam-accent mx-auto mb-2" />
                    <p className="text-steam-text-muted">Cargando categorías...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-screen bg-steam-blue-dark items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 mb-2">Error: {error}</p>
                    <p className="text-steam-text-muted">Usando categorías por defecto</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-[100%] w-full bg-steam-blue-dark">
            <CatalogSidebar
                catalogCategories={catalogCategories}
                activeCategory={activeCategory}
                selectedCategories={selectedCategories}
                onCategoryClick={handleCategoryClick}
                isCollapsed={isCollapsed}
                onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
            />

            {/* Tabla de Desglose */}
            <div className="flex-1 bg-steam-blue border border-steam-blue-light rounded-lg shadow-lg m-2 ml-0 overflow-hidden task-table relative">
                {/* Header */}
                <div className="bg-steam-blue-dark border-b border-steam-blue-light p-2 relative">
                    <div className="flex text-xs font-semibold text-steam-text">
                        <div style={{ width: getColumnStyles().firstColumn }} className="relative pr-2">
                            <span>Desglose de Trabajo (EDT)</span>
                            <div className="absolute right-0 top-0 bottom-0 w-px bg-steam-accent shadow-sm z-10" />
                        </div>
                        <div style={{ width: getColumnStyles().actionColumn }} className="text-center pl-2 flex items-center justify-center relative transition-all duration-500 ease-in-out">
                            <Zap size={14} className="text-steam-text-muted" />
                            <div className="absolute right-0 top-0 bottom-0 w-px bg-steam-blue-light opacity-60 shadow-sm z-10 transition-all duration-500" />
                        </div>
                        {months.map(month => (
                            <div key={month} style={{ width: getColumnStyles().monthColumn }} className="text-center">
                                {month}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="overflow-y-auto relative" style={{ maxHeight: 'calc(100vh - 100px)' }} id="table-content">
                    {/* Resize handle */}
                    <div
                        className={`absolute top-0 w-1 cursor-col-resize transition-all duration-200 z-20 flex items-center justify-center ${
                            isHoveringBorder || isResizing ? 'bg-steam-accent' : 'bg-transparent hover:bg-steam-accent/50'
                        }`}
                        style={{ 
                            left: `calc(${getColumnStyles().firstColumn} - 2px)`,
                            height: '100%',
                            boxShadow: isHoveringBorder || isResizing ? '0 0 6px rgba(249, 115, 22, 0.6)' : 'none'
                        }}
                        onMouseDown={(e) => { setIsResizing(true); e.preventDefault(); }}
                        onMouseEnter={() => setIsHoveringBorder(true)}
                        onMouseLeave={() => setIsHoveringBorder(false)}
                    >
                        {(isHoveringBorder || isResizing) && (
                            <div className="flex items-center text-white bg-steam-accent-dark rounded px-1 py-0.5 shadow-lg text-xs">
                                <ChevronLeft size={8} />
                                <ChevronRight size={8} />
                            </div>
                        )}
                    </div>

                    {/* Project data rows */}
                    {projectData.map((epic) => (
                        <div key={epic.id}>
                            {/* Epic row */}
                            <div className="flex items-center hover:bg-steam-blue-light border-b border-steam-blue-light relative">
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500" style={{ borderTopLeftRadius: '4px', borderBottomLeftRadius: '4px' }} />
                                <div className="flex w-full items-center py-1.5">
                                    <div style={{ width: getColumnStyles().firstColumn }} className="flex items-center pl-3 pr-2">
                                        <button onClick={() => toggleEpic(epic.id)} className="mr-2 p-0.5 hover:bg-steam-blue-dark rounded">
                                            <ChevronRight size={14} className={`transition-transform duration-200 text-steam-text ${expandedEpics.includes(epic.id) ? 'rotate-90' : ''}`} />
                                        </button>
                                        <span className="font-semibold text-steam-text text-sm truncate">{epic.title}</span>
                                    </div>
                                    <div style={{ width: getColumnStyles().actionColumn }} className="text-center" />
                                    {months.map(month => (
                                        <div key={month} style={{ width: getColumnStyles().monthColumn }} className="text-center" />
                                    ))}
                                </div>
                            </div>

                            {/* Stories */}
                            {expandedEpics.includes(epic.id) && epic.stories.map((story) => (
                                <div key={story.id}>
                                    {/* Story row */}
                                    <div className="flex items-center hover:bg-steam-accent/10 border-b border-steam-blue-light group relative">
                                        <div className="absolute left-4 top-0 bottom-0 w-1 bg-green-500" style={{ borderTopLeftRadius: '4px', borderBottomLeftRadius: '4px' }} />
                                        <div className="flex w-full items-center py-1.5">
                                            <div style={{ width: getColumnStyles().firstColumn }} className="flex items-center pl-7 pr-2">
                                                <button onClick={() => toggleStory(story.id)} className="mr-2 p-0.5 hover:bg-steam-blue-dark rounded">
                                                    <ChevronDown size={12} className={`transition-transform duration-200 text-steam-text ${expandedStories.includes(story.id) ? '' : '-rotate-90'}`} />
                                                </button>
                                                <span className="text-steam-text text-sm truncate">{story.title}</span>
                                            </div>
                                            <div 
                                                style={{ width: getColumnStyles().actionColumn }} 
                                                className="text-center flex items-center justify-center space-x-1 transition-all duration-500 ease-in-out relative"
                                                onMouseEnter={() => setHoveredActionColumn(story.id)}
                                                onMouseLeave={() => setHoveredActionColumn(null)}
                                            >
                                                {hoveredActionColumn !== story.id && (
                                                    <button className="p-0.5 hover:bg-steam-blue-dark rounded transition-all duration-300">
                                                        <MoreHorizontal size={12} className="text-steam-text-muted" />
                                                    </button>
                                                )}
                                                {hoveredActionColumn === story.id && (
                                                    <div className="flex items-center space-x-1 animate-in fade-in duration-300">
                                                        <button className="p-0.5 hover:bg-steam-blue-dark rounded transition-all duration-200">
                                                            <Eye size={16} className="text-blue-500" />
                                                        </button>
                                                        <button onClick={(e) => openTaskSubmenu(e, story.id)} className="p-0.5 hover:bg-green-100 rounded transition-all duration-200">
                                                            <SquarePlus size={16} className="text-green-500" />
                                                        </button>
                                                    </div>
                                                )}
                                                <div className="absolute right-0 top-0 bottom-0 w-px bg-steam-blue-light opacity-60 transition-all duration-500" />
                                            </div>
                                            {months.map(month => (
                                                <div key={month} style={{ width: getColumnStyles().monthColumn }} className="text-center" />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Tasks */}
                                    {expandedStories.includes(story.id) && story.tasks.map((task) => (
                                        <div key={task.id}>
                                            <div className={`flex items-center border-b border-steam-blue-light transition-all duration-200 ${
                                                currentTaskId === task.id ? 'bg-steam-accent/20 hover:bg-steam-accent/20' : 'hover:bg-steam-accent/10'
                                            }`}>
                                                <div className="flex w-full items-center py-1">
                                                    <div style={{ width: getColumnStyles().firstColumn }} className="flex items-center pl-12 pr-2">
                                                        <SquareCode size={12} className="text-blue-500 mr-2 shrink-0" />
                                                        <span className="text-steam-text-muted text-xs truncate">{task.title}</span>
                                                    </div>
                                                    <div 
                                                        style={{ width: getColumnStyles().actionColumn }} 
                                                        className="text-center flex items-center justify-center space-x-1 transition-all duration-500 ease-in-out relative"
                                                        onMouseEnter={() => setHoveredActionColumn(task.id)}
                                                        onMouseLeave={() => setHoveredActionColumn(null)}
                                                    >
                                                        {hoveredActionColumn !== task.id && (
                                                            <button className="p-0.5 hover:bg-steam-blue-dark rounded transition-all duration-300">
                                                                <MoreHorizontal size={10} className="text-steam-text-muted" />
                                                            </button>
                                                        )}
                                                        {hoveredActionColumn === task.id && (
                                                            <div className="flex items-center space-x-1 animate-in fade-in duration-300">
                                                                <button className="p-0.5 hover:bg-steam-blue-dark rounded transition-all duration-200">
                                                                    <Eye size={14} className="text-blue-500" />
                                                                </button>
                                                                <button onClick={(e) => openTaskDetailMenu(e, task.id, task.title)} className="p-0.5 hover:bg-green-100 rounded transition-all duration-200">
                                                                    <SquarePlus size={14} className="text-green-500" />
                                                                </button>
                                                            </div>
                                                        )}
                                                        <div className="absolute right-0 top-0 bottom-0 w-px bg-steam-blue-light opacity-60 transition-all duration-500" />
                                                    </div>
                                                    {months.map(month => (
                                                        <div key={month} style={{ width: getColumnStyles().monthColumn }} className="text-center">
                                                            {task.progress === month.toLowerCase() && (
                                                                <div className="bg-blue-500 h-2 rounded w-full" />
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Subtasks */}
                                            {task.subtasks && task.subtasks.length > 0 && task.subtasks.map((subtask) => (
                                                <div key={subtask.id} className="flex items-center hover:bg-steam-accent/10 border-b border-steam-blue-light">
                                                    <div className="flex w-full items-center py-1">
                                                        <div style={{ width: getColumnStyles().firstColumn }} className="flex items-center pl-16 pr-2">
                                                            <SquareDashedBottomCode size={10} className="text-steam-text-muted mr-2 shrink-0" />
                                                            <span className="text-steam-text-muted text-xs truncate">{subtask.title}</span>
                                                        </div>
                                                        <div 
                                                            style={{ width: getColumnStyles().actionColumn }} 
                                                            className="text-center flex items-center justify-center space-x-1 transition-all duration-500 ease-in-out relative"
                                                            onMouseEnter={() => setHoveredActionColumn(subtask.id)}
                                                            onMouseLeave={() => setHoveredActionColumn(null)}
                                                        >
                                                            {hoveredActionColumn !== subtask.id && (
                                                                <button className="p-0.5 hover:bg-steam-blue-dark rounded transition-all duration-300">
                                                                    <MoreHorizontal size={10} className="text-steam-text-muted" />
                                                                </button>
                                                            )}
                                                            {hoveredActionColumn === subtask.id && (
                                                                <div className="flex items-center space-x-1 animate-in fade-in duration-300">
                                                                    <button className="p-0.5 hover:bg-steam-blue-dark rounded transition-all duration-200">
                                                                        <Eye size={14} className="text-blue-500" />
                                                                    </button>
                                                                    <button onClick={(e) => { e.stopPropagation(); removeSubtask(task.id, subtask.id); }} className="p-0.5 hover:bg-red-100 rounded transition-all duration-200">
                                                                        <SquareMinus size={14} className="text-red-500" />
                                                                    </button>
                                                                </div>
                                                            )}
                                                            <div className="absolute right-0 top-0 bottom-0 w-px bg-steam-blue-light opacity-60 transition-all duration-500" />
                                                        </div>
                                                        {months.map(month => (
                                                            <div key={month} style={{ width: getColumnStyles().monthColumn }} className="text-center">
                                                                {subtask.progress === month.toLowerCase() && (
                                                                    <div className="bg-gray-400 h-1 rounded w-full" />
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    ))}

                    {/* Vertical lines */}
                    <div className="absolute top-0 bottom-0 w-px bg-steam-accent pointer-events-none z-10" style={{ left: `calc(${getColumnStyles().firstColumn} - 1px)` }} />
                    <div className="absolute top-0 bottom-0 w-px bg-steam-blue-light opacity-60 pointer-events-none z-10 transition-all duration-500 ease-in-out" style={{ left: `calc(${getColumnStyles().firstColumn} + ${getColumnStyles().actionColumn} - 1px)` }} />
                </div>

                <TaskDetailPanel
                    isOpen={showTaskDetailMenu}
                    isClosing={isClosingTaskDetailMenu}
                    taskDetails={taskDetails}
                    onUpdateDetails={(updates) => setTaskDetails(prev => ({ ...prev, ...updates }))}
                    onToggleSubtask={toggleSubtask}
                    onClose={closeTaskDetailMenu}
                />

                <TaskSubmenu
                    isOpen={showTaskSubmenu}
                    isClosing={isClosingTaskSubmenu}
                    availableTasks={availableTasks}
                    selectedTasks={selectedTasks}
                    onToggleTask={toggleTaskSelection}
                    onCancel={cancelTaskSelection}
                    onAdd={addSelectedTasks}
                    sidebarCollapsed={isCollapsed}
                />
            </div>
        </div>
    );
};

export default CatalogSubmenu;
