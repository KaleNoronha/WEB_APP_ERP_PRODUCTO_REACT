import React, { useState, useEffect } from 'react';
import PlanningObjetivos from './PlanningObjetivos';
import ProductBacklog from './ProductBacklog';
import SprintPlanningMenu from './SprintPlanningMenu';

const viewLabelMap = {
    valor_objetivos: 'Valor y Objetivos',
    product_backlog: 'Product Backlog',
    desglose_tareas: 'Desglose de Tareas',
    riesgos_dependencias: 'Riesgos y Dependencias'
};

const Planning = ({ onVerticalTabChange }) => {
    const [activeView, setActiveView] = useState('valor_objetivos');

    const handleViewChange = (newView) => {
        setActiveView(newView);
        if (onVerticalTabChange) {
            onVerticalTabChange(viewLabelMap[newView]);
        }
    };

    useEffect(() => {
        if (onVerticalTabChange) {
            onVerticalTabChange(viewLabelMap[activeView]);
        }
    }, [onVerticalTabChange]);

    const renderView = () => {
        switch (activeView) {
            case 'valor_objetivos':
                return <PlanningObjetivos />;
            case 'product_backlog':
                return <ProductBacklog />;
            case 'desglose_tareas':
                return <div className="p-8 text-steam-text-muted">Desglose de Tareas</div>;
            case 'riesgos_dependencias':
                return <div className="p-8 text-steam-text-muted">Riesgos y Dependencias</div>;
            default:
                return <PlanningObjetivos />;
        }
    };

    return (
        <div className="w-full h-full flex items-center font-sans bg-steam-blue-dark">
            <div className="w-full max-h-full flex">
                {renderView()}
            </div>
            <div className="p-4 flex items-center">
                <SprintPlanningMenu
                    activeOption={activeView}
                    onSelect={handleViewChange}
                />
            </div>
        </div>
    );
};

export default Planning;
