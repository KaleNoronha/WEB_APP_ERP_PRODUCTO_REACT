import { useState } from 'react';
import { Breadcrumbs, Tabs, TabsPanel } from '../components/common';
import { Info, DraftingCompass, Component, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import * as Components from '../components/DefTecnicaDetallada';

const TABS = [
    { id: 'contexto', label: 'Contexto y Preparación', icon: Info },
    { id: 'diseno', label: 'Diseño Técnico', icon: DraftingCompass },
    { id: 'componentes', label: 'Detalle de Componentes', icon: Component },
    { id: 'pruebas', label: 'Casos de Prueba', icon: ClipboardCheck },
    { id: 'aprobacion', label: 'Revisión y Aprobación', icon: CheckCircle2 },
];

const COMPONENT_MAP = {
    'contexto': Components.DF,
    'diseno': Components.DF,
    'componentes': Components.DC,
    'pruebas': Components.DF,
    'aprobacion': Components.DF,
    'default': Components.DF
};

export default function DefTecnicaDetallada() {
    const [activeTab, setActiveTab] = useState('contexto');
    const [verticalTab, setVerticalTab] = useState('');

    const currentTabLabel = TABS.find(tab => tab.id === activeTab)?.label;

    return (
        <div className="h-screen flex flex-col">
            <Breadcrumbs 
                mainTitle="Definición Técnica Detallada"
                subTitle={currentTabLabel}
                verticalTab={verticalTab}
            />
            <Tabs 
                tabs={TABS}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />
            <TabsPanel 
                activeTab={activeTab}
                componentMap={COMPONENT_MAP}
                onVerticalTabChange={setVerticalTab}
                className="flex-1 p-2 bg-steam-blue-dark"
            />
        </div>
    );
}
