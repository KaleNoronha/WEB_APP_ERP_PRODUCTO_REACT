import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
    Gem, Link, FlaskConical, Ruler, TrendingUp, HelpCircle,
    ChevronDown, ChevronRight, PlusCircle,
    Cpu, Zap, Sparkles, ReceiptText, ClipboardCheck
} from 'lucide-react';
import { MOCK_DATA } from './Testing/data';
import { 
    AutoGrowingTextarea, StatusIcon, BddTextFormatter 
} from './Testing/shared';
import Diamon from './Testing/Diamon';
import DependencyMatrix from './Testing/DependencyMatrix';


// --- Panel de Selección (Izquierda) ---
const LambdaSelectionPanel = ({ selectedStory, onSelectStory, selectedLambda, onSelectLambda }) => {
    const [openEpicId, setOpenEpicId] = useState(MOCK_DATA.epics[0]?.id);

    return (
        <div className="bg-steam-blue-light rounded-xl shadow-md p-4 flex flex-col h-full border-l border-b border-steam-blue">
            <div className="flex items-center gap-2 mb-4">
                <Cpu className="text-steam-accent" size={24} />
                <h2 className="text-xl font-bold text-steam-text">Lambdas</h2>
            </div>
            <div className="grow space-y-4 overflow-y-auto">
                {MOCK_DATA.epics.map(epic => (
                    <div key={epic.id} className="bg-steam-blue rounded-lg shadow-sm border border-l-4 border-l-steam-accent">
                        <button onClick={() => setOpenEpicId(openEpicId === epic.id ? null : epic.id)} className="w-full p-3 border-b border-steam-blue-light text-left">
                            <h3 className="font-bold text-steam-text flex items-center gap-2">
                                <Zap className="text-steam-accent" size={20} />
                                {epic.name}
                            </h3>
                        </button>
                        <div className={`transition-all duration-1000 ease-in-out grid ${openEpicId === epic.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                            <div className="overflow-hidden">
                                <div className="p-3 space-y-1">
                                    {epic.userStories.map(storyId => {
                                        const story = MOCK_DATA.userStories[storyId];
                                        const isStorySelected = selectedStory === story.id;
                                        return (
                                            <div key={story.id}>
                                                <button onClick={() => onSelectStory(story.id)} className={`w-full text-left p-2 rounded-md text-sm transition-colors ${isStorySelected ? 'bg-steam-accent/20' : 'hover:bg-steam-blue-light'}`}>
                                                    <span className="font-semibold text-steam-text-muted">{story.id}:</span> <span className="text-steam-text">{story.title}</span>
                                                </button>
                                                {isStorySelected && (
                                                    <div className="mt-1 pl-4 pt-1 space-y-1">
                                                        {story.lambdas.map(lambdaId => {
                                                            const lambda = MOCK_DATA.lambdas[lambdaId];
                                                            return (
                                                                <button key={lambda.id} onClick={() => onSelectLambda(lambda.id)} className={`w-full text-left p-2 rounded-md flex items-center gap-2 text-xs transition-colors ${selectedLambda === lambda.id ? 'bg-steam-accent/30 font-semibold text-steam-text' : 'hover:bg-steam-blue-light text-steam-text-muted'}`}>
                                                                    <Cpu size={14} />
                                                                    <span className="grow">{lambda.name}</span>
                                                                    <StatusIcon status={lambda.status} />
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- Componente para un Criterio de Aceptación y sus Escenarios ---
const CriterionCard = ({ criterion, storyLambdas, isOpen, onToggle, onAddScenario }) => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [newScenarioType, setNewScenarioType] = useState('bdd');
    const [bddFields, setBddFields] = useState({ dado: '', cuando: '', entonces: '' });
    const [checklistText, setChecklistText] = useState('');
    const [selectedLambdaIdForTest, setSelectedLambdaIdForTest] = useState(storyLambdas[0]?.id || null);
    const formRef = useRef(null);

    const handleAddScenario = () => {
        let text = '';
        if (newScenarioType === 'bdd') {
            text = `Dado ${bddFields.dado} Cuando ${bddFields.cuando} Entonces ${bddFields.entonces}`;
        } else {
            text = checklistText;
        }

        if (text.trim() && text !== 'Dado  Cuando  Entonces ') {
            onAddScenario(criterion.id, {
                id: `TS-${Date.now()}`,
                type: newScenarioType,
                text: text,
                lambdaId: selectedLambdaIdForTest
            });
            setBddFields({ dado: '', cuando: '', entonces: '' });
            setChecklistText('');
            setShowAddForm(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') setShowAddForm(false);
        if (e.key === 'Enter' && e.ctrlKey) handleAddScenario();
    };

    const handleBlur = (e) => {
        if (formRef.current && !formRef.current.contains(e.relatedTarget)) {
            handleAddScenario();
        }
    };

    const CriterionIcon = criterion.type === 'bdd' ? ReceiptText : ClipboardCheck;

    return (
        <div className="border-t border-steam-blue">
            <button onClick={onToggle} className={`w-full flex justify-between items-start py-3 px-6 text-left transition-colors duration-200 hover:bg-steam-blue ${isOpen ? 'bg-steam-blue' : ''}`}>
                <div className="flex items-start gap-2 text-steam-text-muted grow">
                    <CriterionIcon size={20} className="shrink-0 mt-0.5" />
                    <div className="grow">
                        {criterion.type === 'bdd' ? <BddTextFormatter text={criterion.text} /> : <span className="font-semibold text-steam-text">{criterion.text}</span>}
                    </div>
                </div>
                {isOpen ? <ChevronDown className="text-steam-accent shrink-0" size={20} /> : <ChevronRight className="text-steam-text-muted shrink-0" size={20} />}
            </button>
            <div className={`transition-all duration-1000 ease-in-out grid ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="pt-2 pb-4 px-6 space-y-4">
                        <h4 className="font-bold text-steam-text">Escenarios Técnicos</h4>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            {storyLambdas.map(lambda => (
                                <button
                                    key={lambda.id}
                                    onClick={() => setSelectedLambdaIdForTest(lambda.id)}
                                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${selectedLambdaIdForTest === lambda.id ? 'bg-steam-accent text-steam-blue-dark' : 'bg-steam-blue text-steam-text hover:bg-steam-blue-light'}`}
                                >
                                    {lambda.name}
                                </button>
                            ))}
                        </div>

                        {criterion.technicalScenarios.map(scenario => {
                            const ScenarioIcon = scenario.type === 'bdd' ? ReceiptText : ClipboardCheck;
                            return (
                                <div key={scenario.id} className="flex items-start gap-2 text-steam-text text-sm p-2 bg-steam-blue rounded-md">
                                    <ScenarioIcon className="text-steam-text-muted mt-0.5 shrink-0" />
                                    {scenario.type === 'bdd' ? <BddTextFormatter text={scenario.text} /> : <span>{scenario.text}</span>}
                                </div>
                            );
                        })}

                        {showAddForm && (
                            <div ref={formRef} onBlur={handleBlur} onKeyDown={handleKeyDown} className="p-3 bg-steam-blue rounded-md border border-steam-accent/30 flex flex-col gap-3">
                                <div className="flex gap-3">
                                    <div className="flex flex-col gap-1">
                                        <button onClick={() => setNewScenarioType('bdd')} className={`p-1 rounded-md ${newScenarioType === 'bdd' ? 'bg-steam-accent/20' : ''}`}>
                                            <ReceiptText size={20} className={newScenarioType === 'bdd' ? 'text-steam-accent' : 'text-steam-text-muted'} />
                                        </button>
                                        <button onClick={() => setNewScenarioType('checklist')} className={`p-1 rounded-md ${newScenarioType === 'checklist' ? 'bg-steam-accent/20' : ''}`}>
                                            <ClipboardCheck size={20} className={newScenarioType === 'checklist' ? 'text-steam-accent' : 'text-steam-text-muted'} />
                                        </button>
                                    </div>
                                    <div className="grow space-y-2">
                                        {newScenarioType === 'bdd' ? (
                                            <div className="space-y-2">
                                                <div className="flex items-start gap-2">
                                                    <span className="font-semibold text-steam-green-light text-sm pt-2">Dado</span>
                                                    <AutoGrowingTextarea value={bddFields.dado} onChange={(e) => setBddFields({ ...bddFields, dado: e.target.value })} rows={1} />
                                                </div>
                                                <div className="flex items-start gap-2">
                                                    <span className="font-semibold text-steam-green-light text-sm pt-2">Cuando</span>
                                                    <AutoGrowingTextarea value={bddFields.cuando} onChange={(e) => setBddFields({ ...bddFields, cuando: e.target.value })} rows={1} />
                                                </div>
                                                <div className="flex items-start gap-2">
                                                    <span className="font-semibold text-steam-green-light text-sm pt-2">Entonces</span>
                                                    <AutoGrowingTextarea value={bddFields.entonces} onChange={(e) => setBddFields({ ...bddFields, entonces: e.target.value })} rows={1} />
                                                </div>
                                            </div>
                                        ) : (
                                            <AutoGrowingTextarea value={checklistText} onChange={(e) => setChecklistText(e.target.value)} placeholder="Describe el checklist..." rows={3} />
                                        )}
                                    </div>
                                </div>
                                <div className="flex justify-end items-center gap-2">
                                    <button className="p-2 text-steam-text-muted hover:text-steam-accent"><Sparkles size={20} /></button>
                                    <button onClick={() => setShowAddForm(false)} className="px-3 py-1 text-xs font-semibold bg-steam-blue-light text-steam-text rounded-md hover:bg-steam-blue">Cancelar</button>
                                    <button onClick={handleAddScenario} className="px-3 py-1 text-xs font-semibold bg-steam-accent text-steam-blue-dark rounded-md hover:bg-steam-accent-light">Guardar</button>
                                </div>
                            </div>
                        )}
                        {!showAddForm && (
                            <button onClick={() => setShowAddForm(true)} className="w-full text-left p-2 rounded-md flex items-center gap-2 text-sm text-steam-accent hover:bg-steam-accent/10">
                                <PlusCircle size={16} /> Añadir Escenario
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Panel de Detalles de Escenarios (Derecha) ---
const ScenarioDetailPanel = ({ lambda, story, onUpdateCriteria }) => {
    const [openCriterionId, setOpenCriterionId] = useState(story?.acceptanceCriteria[0]?.id || null);

    const storyLambdas = useMemo(() => {
        return story?.lambdas.map(id => MOCK_DATA.lambdas[id]).filter(Boolean) || [];
    }, [story]);

    useEffect(() => {
        setOpenCriterionId(story?.acceptanceCriteria[0]?.id || null);
    }, [story]);

    if (!lambda || !story) {
        return (
            <div className="bg-steam-blue-light rounded-xl shadow-md p-8 flex items-center justify-center h-full border-l border-b border-steam-blue">
                <p className="text-steam-text-muted">Seleccione un Lambda para ver sus Criterios de Aceptación.</p>
            </div>
        );
    }

    return (
        <div className="bg-steam-blue-light rounded-xl shadow-md h-full flex flex-col border-l border-b border-steam-blue">
            <div className="p-6 border-b border-steam-blue">
                <h2 className="text-2xl font-bold text-steam-text">{story.id}: {story.title}</h2>
                <p className="text-sm text-steam-text-muted mt-1">{story.summary}</p>
            </div>
            <div className="grow overflow-y-auto">
                {story.acceptanceCriteria.map(criterion => (
                    <CriterionCard
                        key={criterion.id}
                        criterion={criterion}
                        storyLambdas={storyLambdas}
                        isOpen={openCriterionId === criterion.id}
                        onToggle={() => setOpenCriterionId(openCriterionId === criterion.id ? null : criterion.id)}
                        onAddScenario={onUpdateCriteria}
                    />
                ))}
            </div>
        </div>
    );
};

function PF() {
    const [selectedStoryId, setSelectedStoryId] = useState('ACSV2-101');
    const [selectedLambdaId, setSelectedLambdaId] = useState('L-001');
    const [storyData, setStoryData] = useState(MOCK_DATA.userStories);

    const handleSelectStory = (storyId) => {
        setSelectedStoryId(storyId);
        const story = MOCK_DATA.userStories[storyId];
        setSelectedLambdaId(story.lambdas[0] || null);
    };

    const handleUpdateCriteria = (criterionId, newScenario) => {
        const updatedStories = JSON.parse(JSON.stringify(storyData));
        const story = updatedStories[selectedStoryId];
        const criterion = story.acceptanceCriteria.find(c => c.id === criterionId);
        if (criterion) {
            criterion.technicalScenarios.push(newScenario);
        }
        setStoryData(updatedStories);
    };

    const selectedLambda = useMemo(() => {
        if (!selectedLambdaId) return null;
        return MOCK_DATA.lambdas[selectedLambdaId];
    }, [selectedLambdaId]);

    const selectedStory = useMemo(() => {
        if (!selectedStoryId) return null;
        return storyData[selectedStoryId];
    }, [selectedStoryId, storyData]);

    return (
        <div className="w-full lg:p-4 font-sans min-h-calc(100vh - 4rem)">
            <div className="h-full mx-auto flex gap-6">
                <div className="w-1/3 shrink-0">
                    <LambdaSelectionPanel
                        selectedStory={selectedStoryId}
                        onSelectStory={handleSelectStory}
                        selectedLambda={selectedLambdaId}
                        onSelectLambda={setSelectedLambdaId}
                    />
                </div>
                <div className="grow h-full">
                    <ScenarioDetailPanel
                        lambda={selectedLambda}
                        story={selectedStory}
                        onUpdateCriteria={handleUpdateCriteria}
                    />
                </div>
            </div>
        </div>
    );
}

// --- Estilos y Menú de Navegación ---
const styles = {
    button: {
        base: 'relative flex items-center justify-center rounded-lg transition-all duration-300 ease-in-out',
        inactive: 'w-11 h-11 bg-steam-blue-light text-steam-text hover:bg-steam-blue',
        active: 'w-12 h-12 bg-steam-accent text-steam-blue-dark shadow-xl transform scale-110',
        focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-steam-accent',
    },
    tooltip: {
        container: 'absolute right-14 bg-steam-blue-dark text-steam-text text-xs px-3 py-2 rounded-md whitespace-nowrap z-30 shadow-lg',
        arrow: 'absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-steam-blue-dark rotate-45',
    },
};

const CriteriaViewMenu = ({ onSelect, activeOption }) => {
    const [hoveredOption, setHoveredOption] = useState(null);

    const queryOptions = [
        { label: "Consultas", value: "preguntas", icon: HelpCircle },
    ];

    const validationOptions = [
        { label: "Valor de Negocios", value: "valor", icon: Gem },
        { label: "Dependencia", value: "dependencia", icon: Link },
        { label: "Pruebas Funcionales", value: "pruebas", icon: FlaskConical },
        { label: "Tamaño", value: "tamano", icon: Ruler },
        { label: "Estimable", value: "estimable", icon: TrendingUp },
    ];

    const MenuButton = ({ option }) => {
        const IconComponent = option.icon;
        const isActive = activeOption === option.value;
        const isHovered = hoveredOption === option.value;

        return (
            <div
                className="relative flex items-center"
                onMouseEnter={() => setHoveredOption(option.value)}
                onMouseLeave={() => setHoveredOption(null)}
            >
                {isHovered && (
                    <div className={styles.tooltip.container}>
                        {option.label}
                        <div className={styles.tooltip.arrow} />
                    </div>
                )}
                <button
                    onClick={() => onSelect(option.value)}
                    aria-label={option.label}
                    className={`${styles.button.base} ${styles.button.focus} ${isActive ? styles.button.active : styles.button.inactive}`}
                >
                    <IconComponent size={isActive ? 22 : 20} className="transition-all duration-300 ease-in-out" />
                </button>
            </div>
        );
    };

    return (
        <div className="flex flex-col items-end gap-5">
            {queryOptions.map((option) => <MenuButton key={option.value} option={option} />)}
            <div className="h-5" aria-hidden="true" />
            {validationOptions.map((option) => <MenuButton key={option.value} option={option} />)}
        </div>
    );
};

export default function RC({ onVerticalTabChange }) {
    const [activeView, setActiveView] = useState('preguntas');

    const viewLabelMap = {
        preguntas: 'Consultas',
        valor: 'Valor de Negocios',
        dependencia: 'Dependencia',
        pruebas: 'Pruebas Funcionales',
        tamano: 'Tamaño',
        estimable: 'Estimable'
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
        preguntas: "Consultas",
        valor: <Diamon />,
        dependencia: <DependencyMatrix />,
        pruebas: <PF />,
        tamano: "Tamaño",
        estimable: "Estimable"
    };

    return (
        <div className="w-full h-full flex items-center justify-center p-2 sm:p-2 lg:p-4 font-sans">
            <div className="w-full h-full flex">
                <div className="grow flex flex-col relative overflow-hidden">
                    {viewLabels[activeView]}
                </div>
                <div className="p-2 flex items-center">
                    <CriteriaViewMenu activeOption={activeView} onSelect={handleViewChange} />
                </div>
            </div>
        </div>
    );
}
