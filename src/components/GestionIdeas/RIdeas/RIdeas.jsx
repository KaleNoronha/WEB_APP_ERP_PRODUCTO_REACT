import React, { useState } from 'react';
import { ContentCreationMenu } from './shared';
import IdeaRegistrationForm from './IdeaRegistrationForm';
import ScopeDefinitionForm from './ScopeDefinitionForm';

export default function TAG({ onVerticalTabChange }) {
    const [activeView, setActiveView] = useState('registro');

    const viewLabels = {
        registro: <IdeaRegistrationForm />,
        alcance: <ScopeDefinitionForm />,
        apoyo: "Material de Apoyo",
    };

    const viewLabelMap = {
        registro: "Registro y Justificacion",
        alcance: "Alcance",
        apoyo: "Material de Apoyo",
    };

    return (
        <div className='w-full h-full flex font-sans bg-steam-blue-dark'>
            <div className="w-full max-h-full flex">
                {viewLabels[activeView]}
            </div>
            <div className="p-4 flex items-center">
                <ContentCreationMenu
                    activeOption={activeView}
                    onSelect={(view) => {
                        setActiveView(view);
                        onVerticalTabChange?.(viewLabelMap[view]);
                    }}
                />
            </div>
        </div>
    );
}
