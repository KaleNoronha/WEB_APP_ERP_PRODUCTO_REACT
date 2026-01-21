import React, { useState } from 'react';
import { Target, Layers, ListTree, AlertTriangle } from 'lucide-react';

const SprintPlanningMenu = ({ onSelect, activeOption }) => {
    const [hoveredOption, setHoveredOption] = useState(null);

    const options = [
        { label: "Valor y Objetivos", value: 'valor_objetivos', icon: Target },
        { label: "Product Backlog", value: 'product_backlog', icon: Layers },
        { label: "Desglose de Tareas", value: 'desglose_tareas', icon: ListTree },
        { label: "Riesgos y Dependencias", value: 'riesgos_dependencias', icon: AlertTriangle },
    ];

    return (
        <div className="flex flex-col gap-3">
            {options.map((option) => {
                const IconComponent = option.icon;
                const isActive = activeOption === option.value;
                const isHovered = hoveredOption === option.value;

                return (
                    <div
                        key={option.value}
                        className="relative flex items-center justify-center"
                        onMouseEnter={() => setHoveredOption(option.value)}
                        onMouseLeave={() => setHoveredOption(null)}
                    >
                        {/* Tooltip a la izquierda */}
                        {isHovered && (
                            <div className="absolute right-14 bg-steam-blue-dark text-steam-text text-xs px-3 py-2 rounded-md whitespace-nowrap z-30 shadow-lg">
                                {option.label}
                                <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-steam-blue-dark rotate-45"></div>
                            </div>
                        )}

                        {/* Botón del icono */}
                        <button
                            onClick={() => onSelect(option.value)}
                            className={`relative flex items-center justify-center rounded-lg transition-all duration-200 ${
                                isActive
                                    ? 'w-12 h-12 bg-steam-accent text-white shadow-lg transform scale-110'
                                    : 'w-11 h-11 bg-steam-blue-light text-steam-text-muted hover:bg-steam-blue hover:text-steam-text'
                            }`}
                        >
                            <IconComponent
                                size={isActive ? 22 : 20}
                                className="transition-all duration-200"
                            />
                        </button>
                    </div>
                );
            })}
        </div>
    );
};

export default SprintPlanningMenu;
