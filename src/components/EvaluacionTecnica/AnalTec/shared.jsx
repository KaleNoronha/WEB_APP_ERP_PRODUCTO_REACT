import React, { useState, useEffect, useRef } from 'react';
import { 
    Bookmark, Zap, ChevronUp, ChevronRight, GitBranch, 
    Plus, PenSquare, Trash2, Sparkles 
} from 'lucide-react';
import { impactStyles, initialAllApplications } from './data';

// Pill de aplicación con impacto
export const ApplicationPill = ({ app, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`
                flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium shadow-sm transition-all duration-300
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-steam-accent
                ${impactStyles[app.impact]}
                ${isActive ? 'ring-2 ring-gray-800 ring-offset-1' : ''}
            `}
        >
            <app.icon size={14} />
            <span>{app.label}</span>
        </button>
    );
};

// Descripción editable
export const EditableDescription = ({ initialValue, onSave, textClassName = 'text-sm' }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(initialValue);
    const textareaRef = useRef(null);

    const handleSave = () => {
        if (value.trim() !== initialValue.trim()) {
            onSave(value);
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setValue(initialValue);
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSave();
        }
        if (e.key === 'Escape') {
            handleCancel();
        }
    };

    useEffect(() => {
        if (isEditing && textareaRef.current) {
            textareaRef.current.focus();
            textareaRef.current.select();
        }
    }, [isEditing]);

    useEffect(() => {
        setValue(initialValue);
    }, [initialValue]);

    if (isEditing) {
        return (
            <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                className={`block w-full rounded-md bg-steam-blue-light border-steam-accent text-steam-text
                   focus:ring-2 focus:ring-steam-accent focus:outline-none
                   p-2 min-h-[120px] shadow-sm border ${textClassName}`}
            />
        );
    }

    return (
        <p
            onClick={() => setIsEditing(true)}
            className={`whitespace-pre-wrap text-steam-text-muted p-2 rounded-md cursor-pointer hover:bg-steam-blue-light transition-colors duration-200 ${textClassName}`}
        >
            {initialValue || <span className="text-steam-text-muted/50">Click para editar...</span>}
        </p>
    );
};

// Descripción editable para Análisis Detallado
export const EditableDescriptionAD = ({ value, onSave, placeholder }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [currentValue, setCurrentValue] = useState(value);
    const textareaRef = useRef(null);

    useEffect(() => {
        if (isEditing && textareaRef.current) {
            const textarea = textareaRef.current;
            const length = textarea.value.length;
            setTimeout(() => {
                textarea.focus();
                textarea.setSelectionRange(length, length);
            }, 0);
        }
    }, [isEditing]);

    useEffect(() => {
        setCurrentValue(value);
    }, [value]);

    const handleSave = () => {
        onSave(currentValue);
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSave(); }
        if (e.key === 'Escape') { setCurrentValue(value); setIsEditing(false); }
    };

    if (isEditing) {
        return (
            <textarea 
                ref={textareaRef} 
                value={currentValue} 
                onChange={(e) => setCurrentValue(e.target.value)} 
                onBlur={handleSave} 
                onKeyDown={handleKeyDown} 
                className="w-full p-2 text-sm text-steam-text bg-steam-blue-light border border-steam-accent rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-steam-accent" 
                rows={4} 
            />
        );
    }
    return (
        <p 
            onClick={() => setIsEditing(true)} 
            className="text-sm text-steam-text-muted leading-relaxed cursor-pointer hover:bg-steam-blue-light p-2 rounded-md"
        >
            {value || <span className="text-steam-text-muted/50">{placeholder}</span>}
        </p>
    );
};

// Leyenda de iconos
export const Legends = ({ items }) => (
    <footer className="mt-8 pt-4 border-t border-steam-blue-light">
        <h3 className="text-sm font-semibold text-steam-text-muted mb-3">Leyenda de Iconos</h3>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
            {items.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs text-steam-text-muted">
                    <Icon size={14} />
                    <span>{label}</span>
                </div>
            ))}
        </div>
    </footer>
);

// Leyenda para Análisis Detallado
export const Legend = () => (
    <div className="mt-auto pt-4 border-t border-steam-blue-light">
        <h4 className="text-xs font-semibold text-steam-text-muted mb-2">Leyenda de Iconos</h4>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-steam-text-muted">
            {Object.values(initialAllApplications)
                .filter((v, i, a) => a.findIndex(t => (t.type === v.type)) === i)
                .map(app => (
                    <span key={app.type} className="inline-flex items-center gap-1.5">
                        <app.icon className="w-3 h-3" />{app.type}
                    </span>
                ))}
        </div>
    </div>
);

// Tag de impacto
export const ImpactTag = ({ name, icon: Icon, impact, isSelected, onSelect }) => {
    const tagStyles = { 
        high: 'bg-steam-accent text-white', 
        medium: 'bg-steam-accent/20 text-steam-accent-dark', 
        low: 'bg-steam-blue-light text-steam-text-muted' 
    };
    const selectedStyles = isSelected ? 'ring-2 ring-steam-accent' : 'shadow-sm';
    return (
        <button 
            onClick={onSelect} 
            className={`inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-xs font-medium transition-all duration-150 focus:outline-none ${tagStyles[impact]} ${selectedStyles}`}
        >
            <Icon className="w-3.5 h-3.5" />{name}
        </button>
    );
};

// Tag de nivel de impacto
export const ImpactLevelTag = ({ level }) => {
    const levelStyles = { 
        'Alto': 'bg-steam-accent text-white', 
        'Medio': 'bg-steam-accent/20 text-steam-accent-dark', 
        'Bajo': 'bg-steam-blue-light text-steam-text-muted' 
    };
    if (!level) return null;
    return <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${levelStyles[level]}`}>{level}</span>;
};

// Tarjeta de historia de usuario
export const UserStoryCard = ({ story, isSelected, onSelect }) => {
    const baseClasses = "bg-steam-blue-light shadow-sm border border-steam-blue-light rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-all duration-200 hover:shadow-md hover:bg-steam-blue-light/80";
    const accentBorder = story.isBlocked ? "border-l-4 border-l-yellow-500" : "border-l-4 border-l-steam-accent";
    const selectedClasses = isSelected ? "bg-steam-accent/20 ring-2 ring-steam-accent" : "";
    return (
        <div className={`${baseClasses} ${accentBorder} ${selectedClasses}`} onClick={() => onSelect(story.id)}>
            <Bookmark className="w-4 h-4 shrink-0 text-steam-text-muted" />
            <div className="grow">
                <p className="text-xs text-steam-text">
                    <span className="font-mono text-steam-text-muted mr-2">{story.displayId}</span>
                    {story.text}
                </p>
            </div>
        </div>
    );
};

// Tarjeta de épica
export const EpicCard = ({ epic, isOpen, onToggle, selectedStoryId, onSelectStory }) => {
    const isCompleted = epic.isCompleted;
    const headerStyle = `flex justify-between items-center cursor-pointer group p-4 transition-colors ${isOpen && !isCompleted ? 'bg-steam-accent/20' : ''}`;
    const cardBaseStyle = `border border-steam-blue-light rounded-lg mb-4 transition-all duration-300 overflow-hidden hover:shadow-lg shadow-md border-l-4 border-l-steam-accent ${isCompleted ? 'bg-steam-blue-light opacity-70' : 'bg-steam-blue-light'}`;
    
    return (
        <div className={cardBaseStyle}>
            <div className={headerStyle} onClick={onToggle}>
                <div className="flex items-center gap-2 grow min-w-0">
                    <Zap className={`w-4 h-4 shrink-0 transition-colors ${isOpen && !isCompleted ? 'text-steam-accent' : 'text-steam-text-muted'}`} />
                    <div className="grow min-w-0">
                        <h3 className={`text-sm font-semibold truncate ${isCompleted ? 'text-steam-text-muted' : 'text-steam-text'}`}>
                            <span className="font-mono text-steam-text-muted mr-2">{epic.displayId}</span>
                            {epic.title}
                        </h3>
                    </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                    <div className="text-steam-text-muted group-hover:text-steam-accent transition-colors">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </div>
                </div>
            </div>
            <div className={`transition-all duration-500 ease-in-out bg-steam-blue-light ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
                <div className={`p-4 border-t ${isOpen ? 'border-steam-blue-light' : 'border-transparent'}`}>
                    <div className="space-y-2">
                        {epic.userStories.map(story => (
                            <UserStoryCard 
                                key={story.id} 
                                story={story} 
                                isSelected={selectedStoryId === story.id} 
                                onSelect={onSelectStory} 
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Tarjeta de nuevo componente
export const NewComponentCard = ({ component, isSelected, onSelect, onDoubleClick, isEditing, onSave, onDelete }) => {
    const [name, setName] = useState(component.name);
    const [description, setDescription] = useState(component.description);
    const nameInputRef = useRef(null);

    useEffect(() => {
        if (isEditing) {
            nameInputRef.current?.focus();
        }
    }, [isEditing]);

    const handleSave = () => {
        onSave(component.id, { name, description });
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && e.ctrlKey) { handleSave(); }
        if (e.key === 'Escape') { onSave(component.id, { name: component.name, description: component.description }); }
    };

    if (isEditing) {
        return (
            <div className="rounded-lg p-3 border border-steam-accent ring-2 ring-steam-accent bg-steam-blue-light space-y-2">
                <input
                    ref={nameInputRef}
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    className="w-full text-xs font-bold text-steam-text border-b border-steam-blue-light focus:outline-none focus:border-steam-accent bg-transparent"
                />
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    className="w-full text-xs text-steam-text-muted focus:outline-none resize-none bg-transparent"
                    rows={2}
                />
            </div>
        );
    }

    const selectedStyles = isSelected ? 'bg-steam-accent/20 ring-1 ring-steam-accent' : 'bg-steam-blue-light';
    return (
        <div onClick={onSelect} onDoubleClick={onDoubleClick} className={`relative rounded-lg p-3 border border-steam-blue-light cursor-pointer transition-all ${selectedStyles}`}>
            <div className="flex items-center justify-between mb-1">
                <h5 className="text-xs font-bold text-steam-text">{component.name}</h5>
                <span className="text-xs bg-steam-blue-dark text-steam-text px-2 py-0.5 rounded-full font-mono">{component.type}</span>
            </div>
            <p className="text-xs text-steam-text-muted">{component.description}</p>
            {isSelected && (
                <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(component.id); }} 
                    className="absolute bottom-1 right-1 p-1 text-steam-text-muted hover:text-red-500 bg-steam-blue rounded-full transition-colors"
                >
                    <Trash2 size={14} />
                </button>
            )}
        </div>
    );
};

// Botón interactivo para añadir
export const InteractiveAddButton = ({ onAddManual, onAddWithAI }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    return (
        <div className="relative flex justify-center items-center mt-2 h-10" onMouseLeave={() => setIsExpanded(false)}>
            <div className={`absolute flex transition-transform duration-500 ease-in-out ${isExpanded ? 'scale-x-100' : 'scale-x-0'}`} style={{ transformOrigin: 'center' }}>
                <div className="flex items-center gap-2">
                    <button onClick={onAddManual} className="text-xs bg-steam-blue-light text-steam-text hover:bg-steam-blue-light/80 px-3 py-1.5 rounded-md flex items-center gap-1.5">
                        <PenSquare size={14} />Añadir Manualmente
                    </button>
                    <button onClick={onAddWithAI} className="text-xs bg-steam-accent/20 text-steam-accent hover:bg-steam-accent/30 px-3 py-1.5 rounded-md flex items-center gap-1.5">
                        <Sparkles size={14} />Añadir con IA
                    </button>
                </div>
            </div>
            <div className={`absolute transition-transform duration-500 ease-in-out ${isExpanded ? 'scale-x-0' : 'scale-x-100'}`}>
                <button onClick={() => setIsExpanded(true)} className="w-full flex justify-center items-center p-2 border-2 border-dashed border-steam-accent/50 rounded-lg text-steam-accent bg-steam-accent/10 hover:bg-steam-accent/10 transition-colors">
                    <Plus size={16} />
                </button>
            </div>
        </div>
    );
};
