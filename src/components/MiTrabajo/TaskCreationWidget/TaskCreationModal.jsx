import React, { useState, useEffect } from 'react';
import { X, Plus, FolderGit2, Milestone, Book, User, Clock, Calendar } from 'lucide-react';
import { taskTypes, taskDetailsData, selectData } from './data.jsx';
import { 
    ProjectSelectField, EpicSelectField, UserStorySelectField, FormField 
} from './SelectFields';

const TaskCreationModal = ({ taskType, subTaskLabel, onClose, currentUser }) => {
    const [selectedLabel, setSelectedLabel] = useState(null);
    const [selectedSubtasks, setSelectedSubtasks] = useState([]);
    const [customSubtasks, setCustomSubtasks] = useState([]);
    const [newSubtaskText, setNewSubtaskText] = useState('');
    const [description, setDescription] = useState('');
    const [project, setProject] = useState(selectData.projects[0]);
    const [projectKey, setProjectKey] = useState(null);
    const [epic, setEpic] = useState(selectData.epics[0]);
    const [hu, setHu] = useState(selectData.hus[0]);

    const taskData = taskType && subTaskLabel && taskDetailsData[taskType]?.[subTaskLabel];
    const primaryTaskLabels = taskData ? Object.keys(taskData.details) : [];

    useEffect(() => {
        setSelectedLabel(null);
        setSelectedSubtasks([]);
        setCustomSubtasks([]);
        setNewSubtaskText('');
        setDescription(taskData?.genericDescription || '');
    }, [taskData]);

    const handleLabelClick = (label) => {
        setSelectedLabel(label);
        setDescription(taskData.details[label].description);
        setSelectedSubtasks([]);
        setCustomSubtasks([]);
    };

    if (!taskType) return null;

    const { label, icon, color } = taskTypes[taskType];
    const modalTitle = subTaskLabel ? `${label}: ${subTaskLabel}` : `Crear ${label}`;

    const handleSubtaskChange = (subtask) => {
        setSelectedSubtasks(prev =>
            prev.includes(subtask) ? prev.filter(s => s !== subtask) : [...prev, subtask]
        );
    };

    const handleAddCustomSubtask = () => {
        if (newSubtaskText.trim() && !customSubtasks.includes(newSubtaskText.trim())) {
            setCustomSubtasks(prev => [...prev, newSubtaskText.trim()]);
            setNewSubtaskText('');
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300">
            <div className="bg-white rounded-xl shadow-2xl w-3/4 h-auto max-h-[85vh] flex flex-col transform transition-transform duration-300 scale-100">
                {/* Header */}
                <header className={`p-6 ${color.replace('bg-', 'bg-opacity-10')}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-full text-white ${color}`}>
                                {React.cloneElement(icon, { size: 20 })}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800">{modalTitle}</h2>
                        </div>
                        <button 
                            onClick={onClose} 
                            className="p-2 text-steam-text-muted rounded-full hover:bg-steam-blue-light hover:text-steam-text transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-steam-accent"
                        >
                            <X size={24} />
                        </button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="grow p-6 overflow-y-auto bg-gray-50/50">
                    {/* Task Labels */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {primaryTaskLabels.map(l => (
                            <div 
                                key={l} 
                                onClick={() => handleLabelClick(l)} 
                                className={`py-0.5 px-2 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                                    selectedLabel === l 
                                        ? `${color.replace('bg-', 'border-')} bg-white` 
                                        : 'border-transparent bg-gray-200 hover:bg-gray-300'
                                }`}
                            >
                                <span className={`font-semibold text-sm ${
                                    selectedLabel === l ? color.replace('bg-', 'text-') : 'text-gray-800'
                                }`}>
                                    {l}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Description */}
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-2 text-sm text-steam-text border rounded-md bg-steam-blue-dark focus:ring-steam-accent focus:border-steam-accent mb-6 border-steam-blue"
                        rows="2"
                    />

                    {/* Form Fields */}
                    <div className="grid grid-cols-5 gap-x-6 mb-6">
                        <div className="col-span-3 space-y-1">
                            <ProjectSelectField 
                                icon={<FolderGit2 size={16} />} 
                                label="Proyecto" 
                                value={project} 
                                onChange={setProject} 
                                onProjectChange={setProjectKey} 
                                currentUser={currentUser} 
                            />
                            <EpicSelectField 
                                icon={<Milestone size={16} />} 
                                label="Épica" 
                                value={epic} 
                                onChange={setEpic} 
                                projectKey={projectKey} 
                            />
                            <UserStorySelectField 
                                icon={<Book size={16} />} 
                                label="HU" 
                                value={hu} 
                                onChange={setHu} 
                                projectKey={projectKey} 
                            />
                        </div>
                        <div className="col-span-2 space-y-1">
                            <FormField icon={<User size={16} />} label="Responsable" value="Edisson Jefferson" />
                            <FormField icon={<Clock size={16} />} label="Tiempo Estimado" value="-" />
                            <FormField icon={<Calendar size={16} />} label="F. Vencimiento" value="-" />
                        </div>
                    </div>

                    {/* Subtasks */}
                    <div className="bg-white p-4 rounded-lg border">
                        <h4 className="text-sm font-semibold text-gray-800 mb-2">Actividades Sugeridas</h4>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                            {selectedLabel && taskData.details[selectedLabel].subtasks.map(subtask => (
                                <label key={subtask} className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer p-1 rounded hover:bg-gray-100">
                                    <input 
                                        type="checkbox" 
                                        checked={selectedSubtasks.includes(subtask)} 
                                        onChange={() => handleSubtaskChange(subtask)} 
                                        className="h-4 w-4 rounded border-steam-blue text-steam-accent focus:ring-steam-accent" 
                                    />
                                    <span>{subtask}</span>
                                </label>
                            ))}
                            {customSubtasks.map(subtask => (
                                <label key={subtask} className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer p-1 rounded hover:bg-gray-100">
                                    <input 
                                        type="checkbox" 
                                        checked={true} 
                                        readOnly 
                                        className="h-4 w-4 rounded border-steam-blue text-steam-accent focus:ring-steam-accent" 
                                    />
                                    <span className='italic'>{subtask}</span>
                                </label>
                            ))}
                        </div>
                        {selectedLabel && (
                            <div className="flex gap-2 mt-3">
                                <input 
                                    type="text" 
                                    value={newSubtaskText} 
                                    onChange={(e) => setNewSubtaskText(e.target.value)} 
                                    placeholder="Añadir otra actividad..." 
                                    className="w-full text-sm border-steam-blue rounded-md focus:ring-steam-accent focus:border-steam-accent bg-steam-blue-dark text-steam-text" 
                                />
                                <button 
                                    onClick={handleAddCustomSubtask} 
                                    className="p-2 bg-gray-200 rounded-md hover:bg-gray-300"
                                >
                                    <Plus size={16} className="text-gray-600" />
                                </button>
                            </div>
                        )}
                    </div>
                </main>

                {/* Footer */}
                <footer className="flex justify-between items-center p-4 border-t border-gray-200 bg-gray-50 rounded-b-xl">
                    <div className="text-xs text-gray-500">
                        Se crearán {selectedLabel ? 1 + selectedSubtasks.length + customSubtasks.length : 0} tareas en total.
                    </div>
                    <div>
                        <button 
                            onClick={onClose} 
                            className="bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-lg px-4 py-2 text-sm font-semibold mr-2 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button 
                            disabled={!selectedLabel} 
                            className="bg-steam-accent text-white hover:bg-steam-accent-dark rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:bg-steam-blue disabled:cursor-not-allowed"
                        >
                            Crear Tareas
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default TaskCreationModal;
