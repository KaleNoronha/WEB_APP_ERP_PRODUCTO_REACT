import React, { useState, useEffect } from 'react';
import TechnicalAnalysisMenu from './TechnicalAnalysisMenu';
import AnalisisGlobal from './AnalisisGlobal';
import AnalisisDetallado from './AnalisisDetallado';

export default function Analisis({ onVerticalTabChange }) {
    const [activeView, setActiveView] = useState('general');

    const viewLabelMap = {
        general: 'Análisis General',
        detailed: 'Análisis Detallado',
        component: 'Análisis por Componente'
    };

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

    const viewLabels = {
        general: <AnalisisGlobal />,
        detailed: <AnalisisDetallado />,
        component: "Análisis por Componente",
    };

    return (
        <div className="w-full h-full flex lg:p-4 font-sans">
            <div className="w-full h-full flex">
                <div className="w-full scrollbar">
                    {viewLabels[activeView]}
                </div>

                <div className="p-4 flex items-center">
                    <TechnicalAnalysisMenu
                        activeOption={activeView}
                        onSelect={handleViewChange}
                    />
                </div>
            </div>
        </div>
    );
}
