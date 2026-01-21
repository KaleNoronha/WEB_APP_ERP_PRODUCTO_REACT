import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

// Componente de item de categoría
const CategoryItem = ({ category, isActive, isSelected, isCollapsed, onClick }) => {
    const [isHovered, setIsHovered] = useState(false);
    const Icon = category.icon;
    
    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={onClick}
            className={`
                flex items-center px-2 py-2 cursor-pointer transition-all duration-200 group relative
                hover:transform hover:scale-[1.02] hover:translate-x-1
                ${isCollapsed ? 'justify-center px-1' : 'justify-start'}
                ${isActive ? 'shadow-sm' : ''}
                ${isSelected && !isActive ? 'ring-2 ring-offset-1' : ''}
            `}
            style={{
                backgroundColor: isActive 
                    ? category.color 
                    : isSelected && !isActive
                        ? `${category.color}25`
                        : isHovered 
                            ? `${category.color}15` 
                            : 'transparent',
                color: isActive ? 'white' : isHovered || isSelected ? category.color : '#4B5563',
                borderLeft: isHovered && !isActive && !isSelected ? `3px solid ${category.color}` : 'none',
                ringColor: isSelected && !isActive ? category.color : 'transparent',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
        >
            <div 
                className={`
                    w-4 h-5 rounded flex items-center justify-center shrink-0 
                    group-hover:scale-110 transition-transform duration-200
                    ${isCollapsed ? '' : 'mr-2'}
                `}
                style={{ 
                    backgroundColor: isActive 
                        ? 'rgba(255,255,255,0.2)' 
                        : isSelected && !isActive
                            ? `${category.color}80`
                            : category.color,
                    color: 'white'
                }}
            >
                <Icon size={10} />
            </div>

            {!isCollapsed && (
                <span className="text-xs font-medium truncate transition-colors duration-200">
                    {category.name}
                </span>
            )}

            {!isCollapsed && (
                <div className="ml-auto flex items-center space-x-1">
                    {isSelected && !isActive && (
                        <div 
                            className="w-1.5 h-1.7 rounded-full opacity-80"
                            style={{ backgroundColor: category.color }}
                        />
                    )}
                    {isActive && (
                        <div className="w-1.5 h-1.5 bg-white rounded-full opacity-80" />
                    )}
                </div>
            )}

            {isCollapsed && isSelected && !isActive && (
                <div 
                    className="absolute -top-1 -right-1 w-2 h-2 rounded-full border border-white"
                    style={{ backgroundColor: category.color }}
                />
            )}
        </div>
    );
};

// Componente de encabezado de sección
const SectionHeader = ({ title, isCollapsed }) => (
    <div className={`${isCollapsed ? 'px-1' : 'px-2'} py-1.5 bg-steam-blue-dark border-b border-steam-blue-light`}>
        {!isCollapsed && (
            <h4 className="text-xs font-semibold text-steam-text uppercase tracking-wide">
                {title}
            </h4>
        )}
        {isCollapsed && (
            <div className="w-full h-0.8 bg-steam-blue-light rounded" />
        )}
    </div>
);

const CatalogSidebar = ({ 
    catalogCategories, 
    activeCategory, 
    selectedCategories, 
    onCategoryClick,
    isCollapsed,
    onToggleCollapse 
}) => {
    // Agrupar por tipo
    const planificacionDiseno = catalogCategories.filter(cat => 
        cat.type === 'Planificación y diseño' || cat.type === 'Diseño'
    );
    const desarrollo = catalogCategories.filter(cat => cat.type === 'Desarrollo');
    const despliegue = catalogCategories.filter(cat => 
        cat.type === 'Despliegue' || cat.type === 'Infraestructura'
    );

    // Fallback si no hay tipos específicos
    const useFallback = planificacionDiseno.length === 0 && desarrollo.length === 0 && despliegue.length === 0;
    const groups = useFallback ? {
        planificacion: catalogCategories.slice(0, Math.ceil(catalogCategories.length / 3)),
        desarrollo: catalogCategories.slice(Math.ceil(catalogCategories.length / 3), Math.ceil(catalogCategories.length * 2 / 3)),
        despliegue: catalogCategories.slice(Math.ceil(catalogCategories.length * 2 / 3))
    } : {
        planificacion: planificacionDiseno,
        desarrollo,
        despliegue
    };

    return (
        <div 
            className="bg-steam-blue shadow-2xl border border-steam-blue-light rounded-lg flex flex-col transition-all duration-300 ease-out"
            style={{ 
                width: isCollapsed ? '60px' : '280px',
                boxShadow: '0 10px 10px rgba(0, 0, 0, 0.15), 0 6px 10px rgba(0, 0, 0, 0.1)',
                height: 'fit-content',
                margin: '8px'
            }}
        >
            <div className={`flex items-center justify-between p-2 border-b border-steam-blue-light bg-steam-blue-dark rounded-t-lg ${isCollapsed ? 'px-1' : ''}`}>
                {!isCollapsed && (
                    <h3 className="font-semibold text-steam-text text-xs">Catálogo</h3>
                )}
                <button
                    onClick={onToggleCollapse}
                    className="p-1 hover:bg-steam-blue-light rounded transition-all duration-200 hover:scale-110"
                >
                    <ChevronLeft 
                        size={14} 
                        className={`text-steam-text transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} 
                    />
                </button>
            </div>

            <div className="flex flex-col">
                <SectionHeader title="Planificación y Diseño" isCollapsed={isCollapsed} />
                {groups.planificacion.map((category) => (
                    <CategoryItem 
                        key={category.id} 
                        category={category} 
                        isActive={activeCategory === category.id}
                        isSelected={selectedCategories.includes(category.id)}
                        isCollapsed={isCollapsed}
                        onClick={(e) => onCategoryClick(category, e)}
                    />
                ))}

                <SectionHeader title="Desarrollo" isCollapsed={isCollapsed} />
                {groups.desarrollo.map((category) => (
                    <CategoryItem 
                        key={category.id} 
                        category={category} 
                        isActive={activeCategory === category.id}
                        isSelected={selectedCategories.includes(category.id)}
                        isCollapsed={isCollapsed}
                        onClick={(e) => onCategoryClick(category, e)}
                    />
                ))}

                <SectionHeader title="Despliegue" isCollapsed={isCollapsed} />
                {groups.despliegue.map((category) => (
                    <CategoryItem 
                        key={category.id} 
                        category={category} 
                        isActive={activeCategory === category.id}
                        isSelected={selectedCategories.includes(category.id)}
                        isCollapsed={isCollapsed}
                        onClick={(e) => onCategoryClick(category, e)}
                    />
                ))}
            </div>

            <div className={`p-1.5 border-t border-steam-blue-light bg-steam-blue-dark rounded-b-lg ${isCollapsed ? 'text-center' : ''}`}>
                {!isCollapsed ? (
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-steam-text-muted">
                            {selectedCategories.length > 1 
                                ? `${selectedCategories.length} seleccionadas` 
                                : `${catalogCategories.length} categorías`}
                        </span>
                        <div className="flex space-x-1">
                            {selectedCategories.slice(0, 3).map(categoryId => (
                                <div 
                                    key={categoryId}
                                    className="w-1.5 h-1.5 rounded-full transition-colors duration-200"
                                    style={{ backgroundColor: catalogCategories.find(cat => cat.id === categoryId)?.color }}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-center space-x-1">
                        {selectedCategories.slice(0, 3).map(categoryId => (
                            <div 
                                key={categoryId}
                                className="w-1.5 h-1.5 rounded-full transition-colors duration-200"
                                style={{ backgroundColor: catalogCategories.find(cat => cat.id === categoryId)?.color }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CatalogSidebar;
