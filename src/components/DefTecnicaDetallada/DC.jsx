import React, { useState, useMemo, useEffect, useRef, useLayoutEffect } from "react";
import {
    Cpu,
    Microchip,
    Codepen,
    FileCode2,
    DatabaseIcon,
    Server,
    Layers,
    CheckCircle2,
    Clock,
    FilePenLine,
    Zap,
    ChevronDown,
    ChevronRight,
    ReceiptText,
    CopyCheck,
    Sparkles,
    PlusCircle,
    LucideMicrochip
} from 'lucide-react';

const ArchitectureIconsMenu = ({ onSelect, activeOption: controlledOption }) => {
    const [internalOption, setInternalOption] = useState(controlledOption || "microservicios");
    const [hoveredOption, setHoveredOption] = useState(null);

    const isControlled = controlledOption !== undefined;
    const current = isControlled ? controlledOption : internalOption;

    const options = [
        { label: "Microservicios", value: "microservicios", icon: Cpu },
        { label: "Lambdas", value: "lambdas", icon: LucideMicrochip },
        { label: "Contenedores", value: "contenedores", icon: Codepen },
        { label: "APIS", value: "apis", icon: FileCode2 },
        { label: "Base de Datos", value: "database", icon: DatabaseIcon },
        { label: "Infraestructura", value: "infraestructura", icon: Server },
        { label: "Patrones y Stack", value: "stack", icon: Layers }
    ];

    const handleClick = (value) => {
        if (!isControlled) setInternalOption(value);
        if (typeof onSelect === "function") onSelect(value);
    };

    const handleMouseEnter = (value) => {
        setHoveredOption(value);
    };

    const handleMouseLeave = () => {
        setHoveredOption(null);
    };

    return (
        <div className="w-full flex justify-end">
            <div className="flex flex-col items-end gap-3">
                {options.map((option) => {
                    const IconComponent = option.icon;
                    const isActive = current === option.value;
                    const isHovered = hoveredOption === option.value;

                    return (
                        <div
                            key={option.value}
                            className="relative flex items-center justify-end"
                            onMouseEnter={() => handleMouseEnter(option.value)}
                            onMouseLeave={handleMouseLeave}
                        >
                            {/* Tooltip */}
                            {isHovered && (
                                <div className="absolute right-16 bg-steam-blue-dark text-steam-text text-xs px-3 py-2 rounded-md whitespace-nowrap z-30 shadow-lg border border-steam-blue-light">
                                    {option.label}
                                    <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-steam-blue-dark rotate-45 border-r border-b border-steam-blue-light"></div>
                                </div>
                            )}

                            {/* Botón del icono */}
                            <button
                                onClick={() => handleClick(option.value)}
                                className={`relative flex items-center justify-center rounded-lg transition-all duration-200 ${isActive
                                    ? 'w-12 h-12 bg-steam-accent text-white shadow-lg transform scale-110'
                                    : 'w-11 h-11 bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark hover:text-steam-accent'
                                    }`}
                            >
                                <IconComponent
                                    size={isActive ? 22 : 20}
                                    className="transition-all duration-200"
                                />
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const MOCK_DATA = {
    epics: [
        { id: 'E-01', name: 'Mejora de Experiencia de Checkout', userStories: ['ACSV2-101', 'ACSV2-102'] },
        { id: 'E-02', name: 'Módulo de Pagos', userStories: ['ACSV2-201'] },
    ],
    userStories: {
        'ACSV2-101': {
            id: 'ACSV2-101',
            title: 'Optimización del flujo de checkout',
            summary: 'Como usuario, quiero optimizar el flujo de checkout para completar mis compras más rápido.',
            lambdas: ['L-001', 'L-002'],
            acceptanceCriteria: [
                { id: 'AC-1', type: 'bdd', text: 'Dado que el usuario está en su perfil, Cuando cambia su nombre y guarda, Entonces el nuevo nombre se muestra inmediatamente', technicalScenarios: [] },
                { id: 'AC-2', type: 'checklist', text: 'Validar que el campo de nombre no esté vacío.', technicalScenarios: [{ id: 'TS-1', type: 'checklist', text: 'Prueba de campo nulo.' }, { id: 'TS-2', type: 'checklist', text: 'Prueba con espacios en blanco.' }] },
                { id: 'AC-3', type: 'checklist', text: 'Asegurar que la respuesta de la API sea 200 OK.', technicalScenarios: [] }
            ],
        },
        'ACSV2-102': { id: 'ACSV2-102', title: 'Checkout express para usuarios registrados', summary: 'Como usuario registrado, quiero un checkout express para no tener que introducir mis datos cada vez.', lambdas: ['L-003'], acceptanceCriteria: [] },
        'ACSV2-201': { id: 'ACSV2-201', title: 'Implementar validación de campos en tiempo real', summary: 'Como usuario, quiero que los campos del formulario se validen en tiempo real para corregir errores al instante.', lambdas: [], acceptanceCriteria: [] },
    },
    lambdas: {
        'L-001': { id: 'L-001', name: 'updateUserProfile', status: 'Aprobado', product: 'TransactionKey' },
        'L-002': { id: 'L-002', name: 'sendProfileUpdateEmail', status: 'En revisión', product: 'TransactionKey' },
        'L-003': { id: 'L-003', name: 'handlePasswordChangeRequest', status: 'Borrador', product: 'TransactionKey' },
    }
};

// --- Componentes Reutilizables ---
const StatusIcon = ({ status }) => {
    const statusConfig = {
        'Aprobado': { icon: <CheckCircle2 size={14} />, classes: 'text-green-500' },
        'En revisión': { icon: <Clock size={14} />, classes: 'text-yellow-500' },
        'Borrador': { icon: <FilePenLine size={14} />, classes: 'text-gray-500' },
    };
    const currentStatus = statusConfig[status] || statusConfig['Borrador'];
    return <span className={currentStatus.classes}>{currentStatus.icon}</span>;
};

const BddTextFormatter = ({ text }) => {
    const regex = /(Dado|Cuando|Entonces)/g;
    const parts = text.split(regex);
    return (
        <p className="font-normal text-steam-text">
            {parts.map((part, index) => {
                if (part.match(regex)) {
                    return <span key={index} className="font-semibold text-steam-green-light mr-1">{part}</span>;
                }
                return part;
            })}
        </p>
    );
};

const AutoGrowingTextarea = ({ value, onChange, placeholder, rows = 1 }) => {
    const textareaRef = useRef(null);
    useLayoutEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    }, [value]);

    return (
        <textarea
            ref={textareaRef}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="w-full px-3 py-2 text-sm bg-steam-blue-light border border-steam-blue-light rounded-md focus:outline-none focus:ring-2 focus:ring-steam-accent resize-none text-steam-text"
        />
    );
};

// --- Panel de Selección (Izquierda) ---
const LambdaSelectionPanel = ({ selectedStory, onSelectStory, selectedLambda, onSelectLambda }) => {
    const [openEpicId, setOpenEpicId] = useState(MOCK_DATA.epics[0]?.id);

    return (
        <div className="bg-steam-blue rounded-xl shadow-md p-4 flex flex-col h-full border border-steam-blue-light">
            <div className="flex items-center gap-2 mb-4">
                <LucideMicrochip className="text-steam-accent" size={24} />
                <h2 className="text-xl font-bold text-steam-text">Lambdas</h2>
            </div>
            <div className="flex-grow space-y-4 overflow-y-auto">
                {MOCK_DATA.epics.map(epic => (
                    <div key={epic.id} className="bg-steam-blue-dark rounded-lg shadow-sm border border-l-4 border-l-steam-accent">
                        <button onClick={() => setOpenEpicId(openEpicId === epic.id ? null : epic.id)} className="w-full p-3 border-b border-steam-blue-light text-left">
                            <h3 className="font-bold text-steam-text flex items-center gap-2">
                                <Zap className="text-steam-accent" />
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
                                                <button onClick={() => onSelectStory(story.id)} className={`w-full text-left p-2 rounded-md text-sm transition-colors ${isStorySelected ? 'bg-steam-accent/20 text-steam-accent' : 'hover:bg-steam-blue-light text-steam-text'}`}>
                                                    <span className="font-semibold text-steam-text-muted">{story.id}:</span> {story.title}
                                                </button>
                                                {isStorySelected && (
                                                    <div className="mt-1 pl-4 pt-1 space-y-1">
                                                        {story.lambdas.map(lambdaId => {
                                                            const lambda = MOCK_DATA.lambdas[lambdaId];
                                                            return (
                                                                <button key={lambda.id} onClick={() => onSelectLambda(lambda.id)} className={`w-full text-left p-2 rounded-md flex items-center gap-2 text-xs transition-colors ${selectedLambda === lambda.id ? 'bg-steam-accent/30 font-semibold text-steam-accent' : 'hover:bg-steam-blue-light text-steam-text'}`}>
                                                                    <LucideMicrochip size={14} />
                                                                    <span className="flex-grow">{lambda.name}</span>
                                                                    <StatusIcon status={lambda.status} />
                                                                </button>
                                                            )
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        )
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

    const CriterionIcon = criterion.type === 'bdd' ? ReceiptText : CopyCheck;

    return (
        <div className="border-t border-steam-blue-light">
            <button onClick={onToggle} className={`w-full flex justify-between items-start py-3 px-6 text-left transition-colors duration-200 hover:bg-steam-blue-light ${isOpen ? 'bg-steam-blue-light' : ''}`}>
                <div className="flex items-start gap-2 text-steam-text-muted flex-grow">
                    <CriterionIcon size={20} className="flex-shrink-0 mt-0.5" />
                    <div className="flex-grow">
                        {criterion.type === 'bdd' ? <BddTextFormatter text={criterion.text} /> : <span className="font-semibold text-steam-text">{criterion.text}</span>}
                    </div>
                </div>
                {isOpen ? <ChevronDown className="text-steam-accent flex-shrink-0" /> : <ChevronRight className="text-steam-text-muted flex-shrink-0" />}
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
                                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${selectedLambdaIdForTest === lambda.id ? 'bg-steam-accent text-white' : 'bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark'}`}
                                >
                                    {lambda.name}
                                </button>
                            ))}
                        </div>

                        {criterion.technicalScenarios.map(scenario => {
                            const ScenarioIcon = scenario.type === 'bdd' ? ReceiptText : CopyCheck;
                            return (
                                <div key={scenario.id} className="flex items-start gap-2 text-steam-text text-sm p-2 bg-steam-blue-light rounded-md">
                                    <ScenarioIcon className="text-steam-text-muted mt-0.5 flex-shrink-0" />
                                    {scenario.type === 'bdd' ? <BddTextFormatter text={scenario.text} /> : <span>{scenario.text}</span>}
                                </div>
                            )
                        })}

                        {showAddForm && (
                            <div className="p-3 bg-steam-blue-dark rounded-md border border-steam-accent/30 flex flex-col gap-3">
                                <div className="flex gap-3">
                                    <div className="flex flex-col gap-1">
                                        <button onClick={() => setNewScenarioType('bdd')} className={`p-1 rounded-md ${newScenarioType === 'bdd' ? 'bg-steam-accent/20' : ''}`}>
                                            <ReceiptText size={20} className={newScenarioType === 'bdd' ? 'text-steam-accent' : 'text-steam-text-muted'} />
                                        </button>
                                        <button onClick={() => setNewScenarioType('checklist')} className={`p-1 rounded-md ${newScenarioType === 'checklist' ? 'bg-steam-accent/20' : ''}`}>
                                            <CopyCheck size={20} className={newScenarioType === 'checklist' ? 'text-steam-accent' : 'text-steam-text-muted'} />
                                        </button>
                                    </div>
                                    <div className="flex-grow space-y-2">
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
                                    <button className="p-2 text-steam-text-muted hover:text-steam-accent"><Sparkles /></button>
                                    <button onClick={() => setShowAddForm(false)} className="px-3 py-1 text-xs font-semibold bg-steam-blue-light text-steam-text rounded-md hover:bg-steam-blue-dark">Cancelar</button>
                                    <button onClick={handleAddScenario} className="px-3 py-1 text-xs font-semibold bg-steam-accent text-white rounded-md hover:bg-steam-accent-dark">Guardar</button>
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
            <div className="bg-steam-blue rounded-xl shadow-md p-8 flex items-center justify-center h-full border border-steam-blue-light">
                <p className="text-steam-text-muted">Seleccione un Lambda para ver sus Criterios de Aceptación.</p>
            </div>
        );
    }

    return (
        <div className="bg-steam-blue rounded-xl shadow-md h-full flex flex-col border border-steam-blue-light">
            <div className="p-6 border-b border-steam-blue-light">
                <h2 className="text-2xl font-bold text-steam-text">{story.id}: {story.title}</h2>
                <p className="text-sm text-steam-text-muted mt-1">{story.summary}</p>
            </div>
            <div className="flex-grow overflow-y-auto">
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


function Contenedores() {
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
        <div className="bg-steam-blue-dark w-full p-2 h-full font-sans" >
            <div className="flex gap-6">
                <div className="w-1/3 flex-shrink-0">
                    <LambdaSelectionPanel
                        selectedStory={selectedStoryId}
                        onSelectStory={handleSelectStory}
                        selectedLambda={selectedLambdaId}
                        onSelectLambda={setSelectedLambdaId}
                    />
                </div>
                <div className="flex-grow h-full">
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


export default function DC({ onVerticalTabChange }) {
    const [activeView, setActiveView] = useState('microservicios');

    const viewLabels = {
        microservicios: 'Microservicios',
        lambdas: 'Lambdas',
        contenedores: 'Contenedores',
        apis: 'APIs',
        database: 'Base de Datos',
        infraestructura: 'Infraestructura',
        stack: 'Patrones y Stack',
    };

    useEffect(() => {
        if (onVerticalTabChange) {
            onVerticalTabChange(viewLabels[activeView]);
        }
    }, []);

    const handleViewChange = (view) => {
        setActiveView(view);
        if (onVerticalTabChange) {
            onVerticalTabChange(viewLabels[view]);
        }
    };

    const renderContent = () => {
        switch (activeView) {
            case 'contenedores':
                return <Contenedores />;
            default:
                return null;
        }
    };

    return (
        <div className="w-full h-full flex items-center justify-center p-2 sm:p-2 lg:p-4 font-sans">
            <div className="w-full h-full flex">
                <div className="flex-grow flex flex-col relative overflow-hidden">
                    {renderContent()}
                </div>

                <div className="p-4 flex items-center">
                    <ArchitectureIconsMenu
                        activeOption={activeView}
                        onSelect={handleViewChange}
                    />
                </div>
            </div>
        </div>
    );
}
