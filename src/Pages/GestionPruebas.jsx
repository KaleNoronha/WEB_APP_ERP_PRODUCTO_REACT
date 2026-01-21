import { useState } from 'react';
import { Breadcrumbs, Tabs, TabsPanel } from '../components/common';
import { LayoutDashboard, FileCheck, FilePlus, Settings, Play, CheckCircle } from 'lucide-react';
import * as Components from '../components/GestionPruebas';

const TABS = [
    { id: 'panel-general', label: 'Panel General', icon: LayoutDashboard },
    { id: 'revisar-req', label: 'Revisar Requisitos', icon: FileCheck },
    { id: 'crear-casos', label: 'Crear Casos de Prueba', icon: FilePlus },
    { id: 'preparar-entorno', label: 'Preparar Entorno', icon: Settings },
    { id: 'ejecutar-pruebas', label: 'Ejecutar Pruebas', icon: Play },
    { id: 'aprobar-cambio', label: 'Aprobar Cambio', icon: CheckCircle },
];

const COMPONENT_MAP = {
    'panel-general': Components.Dashboard,
    'revisar-req': Components.Default,
    'crear-casos': Components.Default,
    'preparar-entorno': Components.Default,
    'ejecutar-pruebas': Components.Default,
    'aprobar-cambio': Components.Default,
    'default': Components.Dashboard
};

export default function GestionPruebas() {
    const [activeTab, setActiveTab] = useState('panel-general');
    const [verticalTab, setVerticalTab] = useState('');

    const currentTabLabel = TABS.find(tab => tab.id === activeTab)?.label;

    return (
        <div className="h-screen flex flex-col">
            <Breadcrumbs 
                mainTitle="Gestión de Pruebas"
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
            />
        </div>
    );
}
