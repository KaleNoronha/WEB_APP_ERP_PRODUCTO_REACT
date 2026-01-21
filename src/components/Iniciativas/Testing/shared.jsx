import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Sparkles, User, ReceiptText, ClipboardCheck, CheckCircle2, Clock, FilePenLine } from 'lucide-react';

// Textarea que se auto-ajusta al contenido
export const AutoResizingTextarea = ({ value, onChange, onBlur, onKeyDown, placeholder }) => {
    const textareaRef = useRef(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [value]);

    useEffect(() => {
        if (textareaRef.current) {
            const length = value.length;
            textareaRef.current.focus();
            textareaRef.current.setSelectionRange(length, length);
        }
    }, []);

    return (
        <textarea
            ref={textareaRef}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            onKeyDown={onKeyDown}
            placeholder={placeholder || "Escribe aquí..."}
            className="w-full p-1 -m-1 text-sm border-none rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-steam-accent text-steam-text bg-steam-blue"
            rows={1}
        />
    );
};

// Textarea con crecimiento automático (versión alternativa)
export const AutoGrowingTextarea = ({ value, onChange, placeholder, rows = 1 }) => {
    const textareaRef = useRef(null);
    
    useLayoutEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    }, [value]);

    return (
        <textarea
            ref={textareaRef}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="w-full px-3 py-2 text-sm bg-steam-blue border border-steam-blue-light rounded-md focus:outline-none focus:ring-2 focus:ring-steam-accent resize-none text-steam-text"
        />
    );
};

// Texto editable inline
export const EditableText = ({ initialValue, onSave, placeholder, viewClassName }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState(initialValue);

    const handleSave = () => {
        onSave(value);
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSave();
        }
        if (e.key === 'Escape') {
            setValue(initialValue);
            setIsEditing(false);
        }
    };

    if (isEditing) {
        return (
            <AutoResizingTextarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={handleSave}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
            />
        );
    }

    return (
        <p
            onClick={() => setIsEditing(true)}
            className={`w-full p-1 -m-1 cursor-pointer rounded-md hover:bg-steam-blue-light hover:ring-1 hover:ring-steam-accent ${viewClassName}`}
        >
            {value || <span className="text-steam-text-muted">{placeholder}</span>}
        </p>
    );
};

// Justificación de beneficio (IA o usuario)
export const BenefitJustification = ({ justification, onUpdate }) => {
    const isAiSource = justification.source === 'ai';

    const handleSave = (newValue) => {
        onUpdate(justification.id, { ...justification, text: newValue });
    };

    const sourceLabel = isAiSource ? 'Análisis Agente IA' : 'Ana García';
    const sourceIcon = isAiSource 
        ? <Sparkles className="w-4 h-4 text-purple-600" /> 
        : <User className="w-4 h-4 text-blue-600" />;

    return (
        <div className="p-4 bg-steam-blue-light rounded-lg border border-steam-blue space-y-2">
            <div className="flex items-center gap-2">
                {sourceIcon}
                <label className={`text-xs font-semibold ${isAiSource ? 'text-purple-600' : 'text-blue-600'}`}>
                    {sourceLabel}
                </label>
            </div>
            {isAiSource ? (
                <p className="w-full p-1 text-sm text-steam-text">{justification.text}</p>
            ) : (
                <EditableText
                    initialValue={justification.text}
                    onSave={handleSave}
                    placeholder="Describe un beneficio medible..."
                    viewClassName="text-sm text-steam-text"
                />
            )}
        </div>
    );
};

// Criterio de aceptación
export const AcceptanceCriterion = ({ id, type = 'checklist', children }) => {
    const isBdd = type === 'bdd';
    const Icon = isBdd ? ReceiptText : ClipboardCheck;

    return (
        <div className="flex items-start gap-3 p-3 bg-steam-blue-light rounded-lg shadow-md border border-steam-blue">
            <Icon className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
            <div className="grow text-sm text-steam-text">{children}</div>
            <span className="ml-auto bg-steam-blue text-steam-text rounded px-2 py-0.5 text-xs font-mono self-start">{id}</span>
        </div>
    );
};

// Tag de prioridad
export const PriorityTag = ({ value }) => {
    let config = { text: 'Bajo', color: 'bg-green-100 text-green-800' };
    if (value >= 90) config = { text: 'Muy Alto', color: 'bg-purple-100 text-purple-800' };
    else if (value >= 75) config = { text: 'Alto', color: 'bg-red-100 text-red-600' };
    else if (value >= 40) config = { text: 'Medio', color: 'bg-yellow-100 text-yellow-800' };
    return <span className={`px-3 py-1 text-xs font-semibold rounded-full ${config.color}`}>Prioridad {config.text}</span>;
};

// Barra de progreso
export const ProgressBar = ({ progress }) => {
    let colorClass = 'bg-steam-accent';
    let displayProgress = progress;

    if (progress === 100) {
        colorClass = 'bg-green-500';
    } else if (progress === 0) {
        colorClass = 'bg-red-500';
        displayProgress = 2;
    }

    return (
        <div className="w-full bg-steam-blue-light rounded-full h-2.5 overflow-hidden">
            <div 
                className={`${colorClass} h-2.5 rounded-full transition-all duration-300`} 
                style={{ width: `${displayProgress}%` }}
            />
        </div>
    );
};

// Icono de estado
export const StatusIcon = ({ status }) => {
    const statusConfig = {
        'Aprobado': { icon: <CheckCircle2 size={14} />, classes: 'text-green-500' },
        'En revisión': { icon: <Clock size={14} />, classes: 'text-yellow-500' },
        'Borrador': { icon: <FilePenLine size={14} />, classes: 'text-gray-500' },
    };
    const currentStatus = statusConfig[status] || statusConfig['Borrador'];
    return <span className={currentStatus.classes}>{currentStatus.icon}</span>;
};

// Formateador de texto BDD
export const BddTextFormatter = ({ text }) => {
    const regex = /(Dado|Cuando|Entonces)/g;
    const parts = text.split(regex);
    return (
        <p className="font-normal text-steam-text">
            {parts.map((part, index) => {
                if (part.match(regex)) {
                    return <span key={index} className="font-semibold text-green-600 mr-1">{part}</span>;
                }
                return part;
            })}
        </p>
    );
};
