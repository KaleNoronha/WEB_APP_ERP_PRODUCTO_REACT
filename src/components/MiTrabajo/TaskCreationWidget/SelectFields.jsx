import React, { useState, useEffect } from 'react';
import Select from 'react-select';

// Campo de Formulario Editable básico
export const EditableSelectField = ({ icon, label, value, options, onChange }) => {
    const [isEditing, setIsEditing] = useState(false);

    const handleSelectChange = (e) => {
        onChange(e.target.value);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="flex items-center gap-2 text-sm w-full">
                <div className="text-gray-400">{icon}</div>
                <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
                <select
                    autoFocus
                    value={value}
                    onChange={handleSelectChange}
                    onBlur={() => setIsEditing(false)}
                    className="w-full text-sm border-steam-blue rounded-md focus:ring-steam-accent focus:border-steam-accent bg-steam-blue-dark text-steam-text"
                >
                    {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
            </div>
        );
    }

    return (
        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm cursor-pointer p-1 rounded-md hover:bg-gray-100">
            <div className="text-gray-400">{icon}</div>
            <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
            <span className="text-gray-800 truncate">{value}</span>
        </div>
    );
};

// Campo de Proyecto con React Select
export const ProjectSelectField = ({ icon, label, value, onChange, onProjectChange, currentUser }) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const fetchProjects = async () => {
        setLoading(true);
        try {
            console.log('🔍 Probando getUserProjects con accountId:', currentUser);
            const result = await invoke('getUserProjects', { accountId: currentUser });
            console.log('✅ Resultado getUserProjects:', result);

            if (result.success) {
                const projectOptions = result.projects.map(project => ({
                    value: project.key,
                    label: project.label,
                    name: project.name,
                    key: project.key
                }));
                setProjects(projectOptions);
            }
        } catch (error) {
            console.error('Error fetching user projects:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isEditing && projects.length === 0) {
            fetchProjects();
        }
    }, [isEditing]);

    const handleSelectChange = (selectedValue) => {
        const selectedProject = projects.find(p => p.value === selectedValue);
        if (selectedProject) {
            onChange(selectedProject.label);
            onProjectChange?.(selectedProject.key);
        }
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="flex items-center gap-2 text-sm w-full">
                <div className="text-gray-400">{icon}</div>
                <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
                <Select
                    showSearch
                    placeholder="Buscar proyecto..."
                    value={value}
                    onChange={handleSelectChange}
                    onBlur={() => setIsEditing(false)}
                    loading={loading}
                    filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                    options={projects}
                    style={{ width: '100%' }}
                    size="small"
                />
            </div>
        );
    }

    return (
        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm cursor-pointer p-1 rounded-md hover:bg-gray-100">
            <div className="text-gray-400">{icon}</div>
            <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
            <span className="text-gray-800 truncate">{value}</span>
        </div>
    );
};

// Campo de Épica con React Select
export const EpicSelectField = ({ icon, label, value, onChange, projectKey }) => {
    const [epics, setEpics] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const fetchEpics = async () => {
        if (!projectKey) return;
        setLoading(true);
        try {
            const result = await invoke('getProjectEpics', { projectKey });
            if (result.success) {
                const epicOptions = result.epics.map(epic => ({
                    value: epic.key,
                    label: `${epic.key} - ${epic.fields?.summary || epic.title}`,
                }));
                setEpics(epicOptions);
            }
        } catch (error) {
            console.error('Error fetching epics:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isEditing && projectKey) {
            fetchEpics();
        }
    }, [isEditing, projectKey]);

    const handleSelectChange = (selectedValue) => {
        const selectedEpic = epics.find(e => e.value === selectedValue);
        onChange(selectedEpic ? selectedEpic.label : selectedValue);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="flex items-center gap-2 text-sm w-full">
                <div className="text-gray-400">{icon}</div>
                <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
                <Select
                    placeholder={projectKey ? "Buscar épica..." : "Selecciona un proyecto primero"}
                    value={epics.find(e => e.value === value) || null}
                    onChange={(option) => handleSelectChange(option?.value)}
                    onBlur={() => setIsEditing(false)}
                    isLoading={loading}
                    isDisabled={!projectKey}
                    isSearchable={true}
                    options={epics}
                    classNamePrefix="select"
                    styles={{
                        control: (base) => ({
                            ...base,
                            minHeight: '32px',
                            fontSize: '14px'
                        })
                    }}
                />
            </div>
        );
    }

    return (
        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm cursor-pointer p-1 rounded-md hover:bg-gray-100">
            <div className="text-gray-400">{icon}</div>
            <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
            <span className="text-gray-800 truncate">{value}</span>
        </div>
    );
};

// Campo de Historia de Usuario con React Select
export const UserStorySelectField = ({ icon, label, value, onChange, projectKey }) => {
    const [userStories, setUserStories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const fetchUserStories = async () => {
        if (!projectKey) return;
        setLoading(true);
        try {
            const result = await invoke('getProjectUserStories', { projectKey });
            if (result.success) {
                const storyOptions = result.userStories.map(story => ({
                    value: story.key,
                    label: `${story.key} - ${story.fields?.summary || story.title}`,
                }));
                setUserStories(storyOptions);
            }
        } catch (error) {
            console.error('Error fetching user stories:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isEditing && projectKey) {
            fetchUserStories();
        }
    }, [isEditing, projectKey]);

    const handleSelectChange = (selectedValue) => {
        const selectedStory = userStories.find(s => s.value === selectedValue);
        onChange(selectedStory ? selectedStory.label : selectedValue);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="flex items-center gap-2 text-sm w-full">
                <div className="text-gray-400">{icon}</div>
                <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
                <Select
                    showSearch
                    placeholder={projectKey ? "Buscar historia de usuario..." : "Selecciona un proyecto primero"}
                    value={value}
                    onChange={handleSelectChange}
                    onBlur={() => setIsEditing(false)}
                    loading={loading}
                    disabled={!projectKey}
                    filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                    options={userStories}
                    style={{ width: '100%' }}
                    size="small"
                />
            </div>
        );
    }

    return (
        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 text-sm cursor-pointer p-1 rounded-md hover:bg-gray-100">
            <div className="text-gray-400">{icon}</div>
            <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
            <span className="text-gray-800 truncate">{value}</span>
        </div>
    );
};

// Campo de formulario estático
export const FormField = ({ icon, label, value }) => (
    <div className="flex items-center gap-2 text-sm p-1">
        <div className="text-gray-400">{icon}</div>
        <span className="font-semibold text-gray-500 w-24 shrink-0">{label}:</span>
        <span className="text-gray-800 truncate">{value}</span>
    </div>
);
