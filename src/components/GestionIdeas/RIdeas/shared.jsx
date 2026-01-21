import React, { useState, useEffect, useRef } from 'react';
import { ClipboardPen, Target, Paperclip } from 'lucide-react';
import { styles, justificationTemplates } from './data';

// Estilos base de inputs
export const baseInputStyles = "block w-full rounded-md border-gray-300 shadow-sm text-sm text-gray-800 placeholder:italic placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-steam-accent py-3 px-4";

// Hook para auto-resize de textarea
export const useAutosizeTextArea = (textAreaRef, value) => {
    useEffect(() => {
        if (textAreaRef) {
            textAreaRef.style.height = "0px";
            const scrollHeight = textAreaRef.scrollHeight;
            textAreaRef.style.height = scrollHeight + "px";
        }
    }, [textAreaRef, value]);
};

// Hook para campos editables
export const useEditableField = (initialValue) => {
    const [value, setValue] = useState(initialValue);
    const [originalValue, setOriginalValue] = useState(initialValue);

    const handleFocus = () => {
        setOriginalValue(value);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            setValue(originalValue);
            e.target.blur();
        }
        if (e.key === 'Enter' && e.ctrlKey) {
            e.target.blur();
        }
    };

    return { value, setValue, handleKeyDown, handleFocus };
};

// Componente de Input de formulario
export const FormInput = ({ id, label, placeholder, icon: Icon, value, onChange, onKeyDown, onBlur, type = "text" }) => (
    <div>
        <label htmlFor={id} className="block text-xs font-semibold text-gray-700 mb-1 flex items-center">
            <Icon size={14} className="mr-2" />{label}
        </label>
        <input 
            type={type} 
            id={id} 
            name={id} 
            value={value} 
            onChange={onChange} 
            onKeyDown={onKeyDown} 
            onBlur={onBlur} 
            className={baseInputStyles} 
            placeholder={placeholder} 
        />
    </div>
);

// Componente de Textarea de formulario
export const FormTextarea = ({ id, label, placeholder, icon: Icon, value, onChange, onKeyDown, onBlur, rows = 1 }) => {
    const textAreaRef = useRef(null);
    useAutosizeTextArea(textAreaRef.current, value);
    return (
        <div>
            <label htmlFor={id} className="block text-xs font-semibold text-gray-700 mb-1 flex items-center">
                <Icon size={14} className="mr-2" />{label}
            </label>
            <textarea 
                ref={textAreaRef} 
                id={id} 
                name={id} 
                rows={rows} 
                value={value} 
                onChange={onChange} 
                onKeyDown={onKeyDown} 
                onBlur={onBlur} 
                className={`${baseInputStyles} resize-none overflow-hidden`} 
                placeholder={placeholder}
            />
        </div>
    );
};

// Componente de Multi-select
export const FormMultiSelect = ({ label, icon: Icon, options, selected, onChange }) => (
    <div>
        <label className="block text-xs font-semibold text-gray-700 mb-2 flex items-center">
            <Icon size={14} className="mr-2" />{label}
        </label>
        <div className="flex flex-wrap gap-2">
            {options.map(option => (
                <button 
                    key={option} 
                    type="button" 
                    onClick={() => onChange(option)} 
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                        selected.includes(option) 
                            ? 'bg-steam-accent text-white shadow' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                    {option}
                </button>
            ))}
        </div>
    </div>
);

// Formulario genérico
const GenericForm = () => (
    <p className="text-sm text-gray-600 p-4 bg-gray-100 rounded-md">
        Para este tipo de idea, la justificación se basa principalmente en el Título y el Resumen Ejecutivo. 
        Puedes añadir más detalles en un documento adjunto.
    </p>
);

// Campos de justificación dinámicos
export const JustificationFields = ({ type, data, onChange }) => {
    const template = justificationTemplates[type];
    if (!template || template.fields.length === 0) return <GenericForm />;

    return (
        <div className="space-y-6">
            {template.fields.map(field => {
                const Component = field.type === 'textarea' 
                    ? FormTextarea 
                    : (field.type === 'multiselect' ? FormMultiSelect : FormInput);
                
                const handleChange = field.type === 'multiselect'
                    ? (option) => {
                        const currentSelection = data[field.id] || [];
                        const newSelection = currentSelection.includes(option) 
                            ? currentSelection.filter(item => item !== option) 
                            : [...currentSelection, option];
                        onChange({ target: { name: field.id, value: newSelection } });
                    }
                    : onChange;

                return (
                    <Component 
                        key={field.id} 
                        {...field} 
                        selected={data[field.id] || []} 
                        value={data[field.id] || ''} 
                        onChange={handleChange} 
                    />
                );
            })}
        </div>
    );
};

// Menú de creación de contenido
export const ContentCreationMenu = ({ onSelect, activeOption }) => {
    const [hoveredOption, setHoveredOption] = useState(null);

    const menuOptions = [
        { label: "Registro y Justificacion", value: "registro", icon: ClipboardPen },
        { label: "Alcance", value: "alcance", icon: Target },
        { label: "Material de Apoyo", value: "apoyo", icon: Paperclip },
    ];

    const MenuButton = ({ option }) => {
        const IconComponent = option.icon;
        const isActive = activeOption === option.value;
        const isHovered = hoveredOption === option.value;

        return (
            <div
                className="relative flex items-center justify-end"
                onMouseEnter={() => setHoveredOption(option.value)}
                onMouseLeave={() => setHoveredOption(null)}
            >
                {isHovered && (
                    <div className={styles.tooltip.container}>
                        {option.label}
                        <div className={styles.tooltip.arrow} />
                    </div>
                )}
                <button
                    onClick={() => onSelect(option.value)}
                    aria-label={option.label}
                    className={`
                        ${styles.button.base}
                        ${styles.button.focus}
                        ${isActive ? styles.button.active : styles.button.inactive}
                    `}
                >
                    <IconComponent
                        size={isActive ? 22 : 20}
                        className="transition-all duration-300 ease-in-out"
                    />
                </button>
            </div>
        );
    };

    return (
        <div className="flex flex-col items-end gap-3">
            {menuOptions.map((option) => <MenuButton key={option.value} option={option} />)}
        </div>
    );
};
