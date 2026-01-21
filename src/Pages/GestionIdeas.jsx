import { useState } from 'react';
import { Breadcrumbs, Tabs, TabsPanel } from '../components/common';
import { Lightbulb, FolderKanban, CheckCircle, TrendingUp, Map } from 'lucide-react';
import * as Components from '../components/GestionIdeas';

const TABS = [
    { id: 'registrar', label: 'Registrar Ideas', icon: Lightbulb },
    { id: 'organizar', label: 'Organizar Ideas', icon: FolderKanban },
    { id: 'validar', label: 'Validar Ideas', icon: CheckCircle },
    { id: 'priorizar', label: 'Priorizar Ideas', icon: TrendingUp },
    { id: 'roadmap', label: 'Ver Roadmap', icon: Map },
];

const COMPONENT_MAP = {
    'registrar': Components.RIdeas,
    'organizar': Components.Default,
    'validar': Components.Default,
    'priorizar': Components.Default,
    'roadmap': Components.Default,
    'default': Components.RIdeas
};

export default function GestionIdeas() {
    const [activeTab, setActiveTab] = useState('registrar');
    const [verticalTab, setVerticalTab] = useState('');

    const currentTabLabel = TABS.find(tab => tab.id === activeTab)?.label;

    return (
        <div className="h-screen flex flex-col">
            <Breadcrumbs 
                mainTitle="Gestión de Ideas"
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
                className="flex-1 overflow-auto bg-steam-blue-dark"
            />
        </div>
    );
}
