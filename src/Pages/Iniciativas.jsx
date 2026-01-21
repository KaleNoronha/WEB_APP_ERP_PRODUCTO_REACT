import { useState } from 'react';
import { Breadcrumbs, Tabs, TabsPanel } from '../components/common';
import { LayoutDashboard, FileText, BookOpen, Calendar, TestTube, Rocket } from 'lucide-react';
import * as Components from '../components/Iniciativas';

const TABS = [
    { id: 'overview', label: 'Vista General', icon: LayoutDashboard },
    { id: 'impact', label: 'Análisis de Impacto', icon: FileText },
    { id: 'docreview', label: 'Revisión de Docs', icon: BookOpen },
    { id: 'stories', label: 'Historias de Usuario', icon: FileText },
    { id: 'planning', label: 'Planificación', icon: Calendar },
    { id: 'testing', label: 'Pruebas', icon: TestTube },
    { id: 'deploy', label: 'Despliegue', icon: Rocket },
];

const COMPONENT_MAP = {
    'overview': Components.Overview,
    'impact': Components.Impact,
    'docreview': Components.DocReview,
    'stories': Components.Stories,
    'planning': Components.Planning,
    'testing': Components.Testing,
    'deploy': Components.Deploy,
    'default': Components.Overview
};

export default function Iniciativas() {
    const [activeTab, setActiveTab] = useState('overview');
    const [verticalTab, setVerticalTab] = useState('');

    const currentTabLabel = TABS.find(tab => tab.id === activeTab)?.label;

    return (
        <div className="h-screen flex flex-col">
            <Breadcrumbs 
                mainTitle="Gestión de Iniciativas"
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
                className="flex-1 p-2"
            />
        </div>
    );
}
