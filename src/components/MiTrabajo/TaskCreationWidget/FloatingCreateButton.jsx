import React, { useState, useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import { taskTypes } from './data.jsx';

// Menú Circular Secundario
const CircularSubMenu = ({ subOptions, color, onSelect, isVisible }) => {
    return (
        <div className="absolute bottom-full mb-4 flex flex-col items-center space-y-3">
            {subOptions.map((option, index) => (
                <div key={option.label} className="relative group flex items-center">
                    <button
                        onClick={() => onSelect(option.label)}
                        className={`w-12 h-12 flex items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 ease-in-out ${color}`}
                        style={{
                            transform: isVisible ? 'scale(1)' : 'scale(0)',
                            opacity: isVisible ? 1 : 0,
                            transitionDelay: isVisible ? `${index * 60}ms` : '0ms'
                        }}
                    >
                        {option.icon}
                    </button>
                    <div className="absolute left-full ml-3 w-max p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        {option.label}
                        <div className="absolute right-full top-1/2 -translate-y-1/2 w-0 h-0 border-y-4 border-y-transparent border-r-4 border-r-gray-800"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

// Botón Flotante de Creación con Menú Secundario
const FloatingCreateButton = ({ onSelectTaskType }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isPinned, setIsPinned] = useState(false);
    const [activeSubMenuKey, setActiveSubMenuKey] = useState(null);
    const timerRef = useRef(null);
    const containerRef = useRef(null);

    const taskEntries = Object.entries(taskTypes);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                resetState();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    const handleMouseEnter = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setIsExpanded(true);
    };

    const handleMouseLeave = () => {
        if (!isPinned && !activeSubMenuKey) {
            setIsExpanded(false);
        } else if (isPinned) {
            timerRef.current = setTimeout(resetState, 3000);
        }
    };

    const handlePinClick = (e) => {
        e.stopPropagation();
        if (activeSubMenuKey) {
            setActiveSubMenuKey(null);
            setIsPinned(false);
        } else {
            setIsPinned(prev => !prev);
        }
    };

    const handleOptionClick = (key, subOptions) => {
        if (!subOptions) {
            onSelectTaskType(key);
            resetState();
        } else {
            setActiveSubMenuKey(activeSubMenuKey === key ? null : key);
            setIsPinned(true);
        }
    };

    const handleSubOptionSelect = (subOptionLabel) => {
        onSelectTaskType(activeSubMenuKey, subOptionLabel);
        resetState();
    };

    const resetState = () => {
        setIsExpanded(false);
        setIsPinned(false);
        setActiveSubMenuKey(null);
        if (timerRef.current) clearTimeout(timerRef.current);
    };

    const showPrimaryMenu = isExpanded || isPinned || activeSubMenuKey;

    return (
        <div
            ref={containerRef}
            className="fixed bottom-10 right-10 flex items-center justify-end"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div
                className="relative flex items-center justify-end h-16"
                style={{ marginRight: showPrimaryMenu ? '16px' : '0px' }}
            >
                {showPrimaryMenu && (
                    <div className="absolute top-0 bottom-0 right-0 w-full bg-white rounded-full shadow-lg p-2 transition-all duration-500 ease-in-out"></div>
                )}
                <div className="relative flex items-center h-full">
                    {taskEntries.map(([key, { label, icon, color, hover, subOptions }], index) => (
                        <div key={key} className="relative flex items-center h-full">
                            {activeSubMenuKey === key && (
                                <CircularSubMenu
                                    subOptions={subOptions}
                                    color={color}
                                    onSelect={handleSubOptionSelect}
                                    isVisible={true}
                                />
                            )}
                            <div className="relative group">
                                <button
                                    onClick={() => handleOptionClick(key, subOptions)}
                                    className={`w-12 h-12 shrink-0 flex items-center justify-center rounded-full text-white mx-1.5 transition-all duration-300 ${color} ${hover} ${activeSubMenuKey === key ? 'ring-2 ring-offset-2 ring-white' : ''}`}
                                    style={{
                                        opacity: showPrimaryMenu ? 1 : 0,
                                        transitionDelay: showPrimaryMenu ? `${index * 50}ms` : `${(taskEntries.length - 1 - index) * 50}ms`
                                    }}
                                >
                                    {icon}
                                </button>
                                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-max p-2 bg-gray-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                                    {label}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-gray-800"></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <button
                onClick={handlePinClick}
                className={`flex items-center justify-center w-16 h-16 text-white rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-steam-accent z-10 ${isPinned || activeSubMenuKey ? 'bg-steam-accent-dark' : 'bg-steam-accent hover:bg-steam-accent-dark'}`}
                aria-label="Crear nueva tarea"
            >
                <Plus size={32} className={`transition-transform duration-300 ${showPrimaryMenu ? 'rotate-45' : ''}`} />
            </button>
        </div>
    );
};

export default FloatingCreateButton;
