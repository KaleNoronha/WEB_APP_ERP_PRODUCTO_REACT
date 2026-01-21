import React, { useState } from 'react';
import { LayoutDashboard, FileScan, Component } from 'lucide-react';
import { styles } from './data';

/**
 * TechnicalAnalysisMenu: A vertical navigation menu with icons for
 * different technical analysis views.
 */
const TechnicalAnalysisMenu = ({ onSelect, activeOption }) => {
    const [hoveredOption, setHoveredOption] = useState(null);

    const menuOptions = [
        { label: "Análisis General", value: "general", icon: LayoutDashboard },
        { label: "Análisis Detallado", value: "detailed", icon: FileScan },
        { label: "Análisis por Componente", value: "component", icon: Component },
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

export default TechnicalAnalysisMenu;
