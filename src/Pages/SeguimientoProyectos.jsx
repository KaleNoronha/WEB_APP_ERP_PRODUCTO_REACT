import { useState } from 'react';
import { Breadcrumbs, Tabs, TabsPanel } from '../components/common';
import { Calendar, Users, Eye, RotateCcw, AlertTriangle, BarChart3, MoreHorizontal } from 'lucide-react';
import * as Components from '../components/SeguimientoProyectos';

const TABS = [
    { id: 'planning', label: 'Planning', icon: Calendar },
    { id: 'daily', label: 'Daily', icon: Users },
    { id: 'review', label: 'Review', icon: Eye },
    { id: 'retrospective', label: 'Retrospective', icon: RotateCcw },
    { id: 'risks', label: 'Riesgos', icon: AlertTriangle },
    { id: 'metrics', label: 'Métricas', icon: BarChart3 },
    { id: 'others', label: 'Otros', icon: MoreHorizontal },
];

const COMPONENT_MAP = {
    'planning': Components.Planning,
    'daily': Components.DF,
    'review': Components.DF,
    'retrospective': Components.DF,
    'risks': Components.DF,
    'metrics': Components.DF,
    'others': Components.DF,
    'default': Components.DF
};

export default function SeguimientoProyectos() {
    const [activeTab, setActiveTab] = useState('planning');
    const [verticalTab, setVerticalTab] = useState('');

    const currentTabLabel = TABS.find(tab => tab.id === activeTab)?.label;

    return (
        <div className="h-screen flex flex-col">
            <Breadcrumbs 
                mainTitle="Seguimiento de Proyectos"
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
