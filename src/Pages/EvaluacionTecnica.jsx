import { useState } from 'react';
import { Breadcrumbs, Tabs, TabsPanel } from '../components/common';
import { Goal, BookOpenCheck, FileSearch, DraftingCompass, ShieldCheck, AlertTriangle, Spline, UserCheck, FilePlus2 } from 'lucide-react';
import * as Components from '../components/EvaluacionTecnica';

const TABS = [
    { id: 'objetivos', label: 'Objetivos y Justificación', icon: Goal },
    { id: 'rev-docs', label: 'Rev. Documentación', icon: BookOpenCheck },
    { id: 'analisis', label: 'Análisis Técnico', icon: FileSearch },
    { id: 'diseno', label: 'Diseño Técnico', icon: DraftingCompass },
    { id: 'estandares', label: 'Estándares y Cumplimiento', icon: ShieldCheck },
    { id: 'riesgos', label: 'Riesgos y Dependencias', icon: AlertTriangle },
    { id: 'desglose', label: 'Desglose y Estimación', icon: Spline },
    { id: 'revision', label: 'Revisión y Aprobación', icon: UserCheck },
    { id: 'docs-final', label: 'Documentación Final', icon: FilePlus2 },
];

const COMPONENT_MAP = {
    'objetivos': Components.ObjJust,
    'rev-docs': Components.RevDocs,
    'analisis': Components.AnalTec,
    'diseno': Components.DisTec,
    'estandares': Components.EstCump,
    'riesgos': Components.RiesDep,
    'desglose': Components.DesgEst,
    'revision': Components.RevAprob,
    'docs-final': Components.DocsFinal,
    'default': Components.ObjJust
};

export default function EvaluacionTecnica() {
    const [activeTab, setActiveTab] = useState('objetivos');
    const [verticalTab, setVerticalTab] = useState('');

    const currentTabLabel = TABS.find(tab => tab.id === activeTab)?.label;

    return (
        <div className="h-screen flex flex-col">
            <Breadcrumbs 
                mainTitle="Evaluación Técnica"
                subTitle={currentTabLabel}
                verticalTab={verticalTab}
            />
            <Tabs 
                tabs={TABS}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                className="px-4"
            />
            <TabsPanel 
                activeTab={activeTab}
                componentMap={COMPONENT_MAP}
                onVerticalTabChange={setVerticalTab}
            />
        </div>
    );
}
