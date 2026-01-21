import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, Zap, CopyCheck } from 'lucide-react';
import { BookmarkIcon } from './shared';
import { possibleAssignees } from './data';

const DetailRow = ({ label, children }) => (
    <div className="py-2">
        <dt className="text-xs font-semibold text-steam-text-muted">{label}</dt>
        <dd className="text-sm text-steam-text mt-1">{children}</dd>
    </div>
);

const CollapsibleSection = ({ title, children, isCollapsed, onToggle }) => (
    <div className="border-t border-steam-blue">
        <button onClick={onToggle} className="w-full flex justify-between items-center py-3 text-left">
            <dt className="text-sm font-bold text-steam-text">{title}</dt>
            <ChevronDown className={`w-5 h-5 text-steam-text-muted transition-transform duration-700 ease-in-out group-hover:text-steam-accent ${isCollapsed ? '' : 'rotate-180'}`} />
        </button>
        <div className={`transition-all duration-700 ease-in-out overflow-hidden ${!isCollapsed ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="pb-4">{children}</div>
        </div>
    </div>
);

const StoryDetailPanel = ({ story, onClose, onUpdateAssignee }) => {
    const [isClosing, setIsClosing] = useState(false);
    const [contextCollapsed, setContextCollapsed] = useState(true);
    const [criteriaCollapsed, setCriteriaCollapsed] = useState(false);
    const [isEditingAssignee, setIsEditingAssignee] = useState(false);
    const [currentAssignee, setCurrentAssignee] = useState(story.assignee);

    useEffect(() => {
        const handleEsc = (event) => { 
            if (event.keyCode === 27) handleClose(); 
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    useEffect(() => {
        setCurrentAssignee(story.assignee);
    }, [story]);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(onClose, 300);
    };

    const handleAssigneeChange = (e) => {
        const newAssignee = e.target.value;
        setCurrentAssignee(newAssignee);
        onUpdateAssignee(story.key, newAssignee);
        setIsEditingAssignee(false);
    };

    return (
        <div className={`fixed top-0 right-0 h-full w-full md:w-2/5 bg-steam-blue-light shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${isClosing ? 'translate-x-full' : 'translate-x-0'}`}>
            <div className="flex flex-col h-full">
                <div className="p-4 bg-steam-accent/20 text-steam-text border-b border-steam-blue">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <BookmarkIcon status={story.status} className="text-steam-text" />
                            <h3 className="text-lg font-bold">{story.key}</h3>
                        </div>
                        <button onClick={handleClose} className="p-2 rounded-full hover:bg-steam-blue text-steam-text-muted hover:text-steam-accent transition-colors">
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                    <h4 className="text-md font-semibold mt-1">{story.name}</h4>
                    <div className="mt-2">
                        <div className="inline-flex items-center gap-2 text-steam-accent bg-steam-accent/20 border border-steam-accent/30 px-3 py-1 rounded-lg">
                            <Zap className="w-4 h-4" />
                            <span className="font-bold text-xs">{story.epicKey}</span>
                        </div>
                    </div>
                </div>
                <div className="overflow-y-auto p-6 grow">
                    <dl className="space-y-2">
                        <div>
                            <dt className="text-sm font-bold text-steam-text mb-1">Descripción</dt>
                            <dd className="text-sm text-steam-text-muted p-3 rounded-lg bg-steam-blue">
                                <span className="text-steam-text-muted">Como </span>
                                <span className="font-semibold text-steam-green-light">Product Owner</span>
                                <span className="text-steam-text-muted"> quiero que se configure y documente los estados y transiciones necesarios para gestionar los entregables que sustentan una historia de usuario y estos sean finalmente registrados en ASSETS una vez que se concluye el desarrollo </span>
                                <span className="font-semibold text-steam-green-light">Para Que</span>
                                <span className="text-steam-text-muted"> cada estado indique con claridad en que situación se encuentra el entregable respecto a su construcción y elaboración y se pueda administrar el registro de este activo en Jira Assets validado por el PO y el Líder técnico.</span>
                            </dd>
                        </div>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-1 pt-2">
                            <DetailRow label="Responsable">
                                {isEditingAssignee ? (
                                    <select 
                                        value={currentAssignee} 
                                        onChange={handleAssigneeChange} 
                                        onBlur={() => setIsEditingAssignee(false)} 
                                        autoFocus 
                                        className="w-full p-1 border border-steam-blue rounded-md bg-steam-blue-dark text-steam-text"
                                    >
                                        {possibleAssignees.map(name => (
                                            <option key={name} value={name}>{name}</option>
                                        ))}
                                    </select>
                                ) : (
                                    <span 
                                        onClick={() => setIsEditingAssignee(true)} 
                                        className="cursor-pointer hover:bg-steam-blue p-1 rounded-md"
                                    >
                                        {currentAssignee}
                                    </span>
                                )}
                            </DetailRow>
                            <DetailRow label="Prioridad">{story.priority}</DetailRow>
                            <DetailRow label="Product Owner">{story.po.name}</DetailRow>
                            <DetailRow label="Fecha de Creación">{story.creationDate}</DetailRow>
                        </div>
                        <CollapsibleSection 
                            title="Contexto Organizacional" 
                            isCollapsed={contextCollapsed} 
                            onToggle={() => setContextCollapsed(!contextCollapsed)}
                        >
                            <div className="grid grid-cols-2 gap-x-6 gap-y-2 border border-steam-blue rounded-lg p-3 bg-steam-blue">
                                <DetailRow label="Empresa">{story.context.company}</DetailRow>
                                <DetailRow label="Unidad de Negocios">{story.context.businessUnit}</DetailRow>
                                <DetailRow label="Producto">{story.context.product}</DetailRow>
                                <DetailRow label="Tipo de Servicio">{story.context.serviceType}</DetailRow>
                                <DetailRow label="Servicio/Aplicación">{story.context.application}</DetailRow>
                            </div>
                        </CollapsibleSection>
                        <CollapsibleSection 
                            title="Criterios de Aceptación" 
                            isCollapsed={criteriaCollapsed} 
                            onToggle={() => setCriteriaCollapsed(!criteriaCollapsed)}
                        >
                            <dd className="flex flex-col gap-2">
                                {story.acceptanceCriteria.map((criterion, index) => (
                                    <div key={index} className="flex items-center gap-2 text-sm text-steam-text">
                                        <CopyCheck className="w-4 h-4 text-steam-green-light shrink-0" />
                                        <span>{criterion}</span>
                                    </div>
                                ))}
                            </dd>
                        </CollapsibleSection>
                    </dl>
                </div>
            </div>
        </div>
    );
};

export default StoryDetailPanel;
