import React, { useState, useEffect, useMemo } from 'react';
import { 
    Bookmark, Gem, PlusCircle, Sparkles, 
    Zap, ChevronDown, Filter, X, Layers 
} from 'lucide-react';
import { initialEpicsData } from './data';
import { 
    EditableText, 
    BenefitJustification, 
    AcceptanceCriterion, 
    PriorityTag, 
    ProgressBar 
} from './shared';

// --- Componente de Fila de Historia de Usuario ---
const StoryRow = ({ story, onSelect, isSelected }) => (
    <div
        className={`flex items-center gap-4 p-3 rounded-lg border cursor-pointer transition-colors ${isSelected ? 'bg-steam-accent/20 border-steam-accent/50' : 'bg-steam-blue hover:bg-steam-blue-light border-steam-blue-light'}`}
        onClick={() => onSelect(story)}
    >
        <Bookmark className="w-5 h-5 text-steam-text-muted shrink-0" />
        <div className="grow">
            <p className="text-sm font-medium text-steam-text">
                <span className="font-semibold">{story.key}</span> - {story.title}
            </p>
        </div>
        <div className="w-1/3 flex items-center gap-3">
            <ProgressBar progress={story.refinementProgress} />
            <span className="text-xs font-semibold text-steam-text-muted w-10 text-right">{story.refinementProgress}%</span>
        </div>
    </div>
);

// --- Componente de Tarjeta de Épica con Sombra ---
const EpicCard = ({ epic, onStorySelect, isExpanded, onToggleExpand, selectedStory, isStacked, stackIndex, isTopStack, isDummy }) => {
    const epicProgress = useMemo(() => {
        if (isDummy || epic.stories.length === 0) return 0;
        const totalProgress = epic.stories.reduce((sum, story) => sum + story.refinementProgress, 0);
        return Math.round(totalProgress / epic.stories.length);
    }, [epic.stories, isDummy]);

    const handleStorySelect = (story) => {
        onStorySelect(story, epic.key);
    };

    useEffect(() => {
        if (isStacked) {
            onToggleExpand(null);
        }
    }, [isStacked]);

    const stackStyle = isStacked ? {
        transform: `translateY(${stackIndex * 10}px)`,
        zIndex: isTopStack ? 10 : 5 - stackIndex,
    } : {};

    return (
        <div
            className={`bg-steam-blue-light rounded-xl border border-steam-blue transition-all ease-in-out ${isStacked ? 'absolute w-full duration-[800ms] shadow-md' : 'relative duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1'}`}
            style={stackStyle}
        >
            <div className={`flex items-center gap-4 p-4 ${isDummy || isStacked ? '' : 'cursor-pointer'}`} onClick={() => !isStacked && !isDummy && onToggleExpand()}>
                {isDummy ? <Layers className="w-6 h-6 shrink-0 text-steam-text-muted" /> : <Zap className="w-6 h-6 shrink-0 text-steam-accent" />}
                <div className="grow">
                    <h3 className={`text-base font-bold ${isDummy ? 'text-steam-text-muted' : 'text-steam-text'}`}>
                        {!isDummy && <span className="font-mono text-xs bg-steam-blue text-steam-text rounded px-2 py-0.5 mr-3">{epic.key}</span>}
                        {epic.title}
                        {!isDummy && <span className="text-steam-text-muted font-semibold ml-2">({epic.stories.length})</span>}
                    </h3>
                </div>
                {!isDummy && (
                    <>
                        <div className="w-1/3 flex items-center gap-3">
                            <ProgressBar progress={epicProgress} />
                            <span className="text-sm font-bold text-steam-text w-12 text-right">{epicProgress}%</span>
                        </div>
                        <ChevronDown className={`w-6 h-6 text-steam-text-muted transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                    </>
                )}
            </div>

            {!isDummy && (
                <div className={`transition-[max-height] duration-[800ms] ease-in-out overflow-hidden ${isExpanded ? 'max-h-[500px]' : 'max-h-0'}`}>
                    <div className="px-4 pb-4">
                        <div className="space-y-2 bg-steam-blue p-2 rounded-lg">
                            {epic.stories.map(story => (
                                <StoryRow
                                    key={story.id}
                                    story={story}
                                    onSelect={handleStorySelect}
                                    isSelected={selectedStory?.id === story.id}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const Diamon = () => {
    const [epics] = useState(initialEpicsData);
    const [filter, setFilter] = useState('all');
    const [selectedStoryInfo, setSelectedStoryInfo] = useState(null);
    const [isStacked, setIsStacked] = useState(false);
    const [expandedEpicId, setExpandedEpicId] = useState(null);
    const [showStoryLabel, setShowStoryLabel] = useState(false);

    const handleToggleExpand = (epicId) => {
        setExpandedEpicId(prevId => (prevId === epicId ? null : epicId));
    };

    const handleSelectStory = (story, epicKey) => {
        setExpandedEpicId(null);
        setIsStacked(true);
        setTimeout(() => {
            setSelectedStoryInfo({ ...story, epicKey });
            setShowStoryLabel(true);
        }, 800);
    };

    const handleClearSelection = () => {
        setShowStoryLabel(false);
        setSelectedStoryInfo(null);
        setIsStacked(false);
    };

    const storyCounts = useMemo(() => {
        const all = epics.reduce((acc, epic) => acc + epic.stories.length, 0);
        const refining = epics.reduce((acc, epic) => {
            return acc + epic.stories.filter(s => s.refinementProgress > 0 && s.refinementProgress < 100).length;
        }, 0);
        const ready = epics.reduce((acc, epic) => {
            return acc + epic.stories.filter(s => s.refinementProgress === 100).length;
        }, 0);
        return { all, refining, ready };
    }, [epics]);

    const filteredEpics = useMemo(() => {
        if (filter === 'all') return epics;
        return epics.map(epic => {
            const hasMatchingStory = epic.stories.some(story => {
                if (filter === 'refining') return story.refinementProgress > 0 && story.refinementProgress < 100;
                if (filter === 'ready') return story.refinementProgress === 100;
                return false;
            });
            return hasMatchingStory ? epic : null;
        }).filter(Boolean);
    }, [epics, filter]);

    const renderedEpics = useMemo(() => {
        if (!isStacked || !selectedStoryInfo) return filteredEpics;
        const topEpic = filteredEpics.find(e => e.key === selectedStoryInfo.epicKey);
        if (!topEpic) return filteredEpics;
        const dummyStackEpic = {
            id: 'stack-dummy',
            key: 'STACK-DUMMY',
            title: 'Otras Épicas',
            stories: [],
        };
        return [topEpic, dummyStackEpic];
    }, [filteredEpics, selectedStoryInfo, isStacked]);

    const [story, setStory] = useState({
        como: "usuario registrado de la plataforma",
        quiero: "editar la información clave de mi perfil, incluyendo mi foto, nombre de usuario y una breve biografía",
        para: "mantener mi identidad digital actualizada y presentarme de forma profesional a otros miembros de la comunidad."
    });

    const [justifications, setJustifications] = useState([
        { id: 1, source: 'ai', text: 'La implementación de esta funcionalidad se alinea con las tendencias del mercado, lo que podría incrementar la adquisición de nuevos usuarios en un 10% y mejorar la percepción de la marca como líder en innovación.', value: 95 },
        { id: 2, source: 'user', text: 'Mejora la retención de usuarios al ofrecer una experiencia personalizada y moderna que aumenta la satisfacción.', value: 80 },
    ]);

    const handleStorySave = (field, value) => {
        setStory(prev => ({ ...prev, [field]: value }));
    };

    const handleUpdateJustification = (id, updated) => {
        setJustifications(justs => justs.map(j => j.id === id ? updated : j));
    };

    const handleAddJustification = () => {
        const newId = (justifications[justifications.length - 1]?.id || 0) + 1;
        setJustifications([...justifications, { id: newId, source: 'user', text: '', value: 50 }]);
    };

    const averageValue = justifications.length > 0 
        ? Math.round(justifications.reduce((sum, j) => sum + j.value, 0) / justifications.length) 
        : 0;

    function Header() {
        return (
            <header className="w-full p-1 md:p-4 font-sans">
                <style>{`.animate-story-label { animation: fadeIn 0.5s ease-out; } @keyframes fadeIn { 0% { opacity: 0; } 100% { opacity: 1; } }`}</style>
                <div className="w-full">
                    <span className="mb-6">
                        <h1 className="text-2xl font-bold text-steam-text">Dashboard de Refinamiento</h1>
                    </span>

                    <div className="bg-steam-blue-light p-4 rounded-xl shadow-sm border border-steam-blue mb-6 sticky top-4 z-20">
                        <div className="flex justify-between items-center gap-4">
                            <div className="flex items-center gap-4">
                                <Filter className="w-5 h-5 text-steam-text-muted" />
                                <span className="text-sm font-bold text-steam-text">Filtros:</span>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setFilter('all')} className={`px-3 py-1 text-sm rounded-full font-semibold transition-colors ${filter === 'all' ? 'bg-steam-accent text-steam-blue-dark' : 'bg-steam-blue text-steam-text hover:bg-steam-blue-light'}`}>Todas ({storyCounts.all})</button>
                                    <button onClick={() => setFilter('refining')} className={`px-3 py-1 text-sm rounded-full font-semibold transition-colors ${filter === 'refining' ? 'bg-steam-accent text-steam-blue-dark' : 'bg-steam-blue text-steam-text hover:bg-steam-blue-light'}`}>En Refinamiento ({storyCounts.refining})</button>
                                    <button onClick={() => setFilter('ready')} className={`px-3 py-1 text-sm rounded-full font-semibold transition-colors ${filter === 'ready' ? 'bg-steam-accent text-steam-blue-dark' : 'bg-steam-blue text-steam-text hover:bg-steam-blue-light'}`}>Listas ({storyCounts.ready})</button>
                                </div>
                            </div>
                            {selectedStoryInfo && showStoryLabel && (
                                <div className="flex items-center gap-2 bg-steam-accent/20 text-steam-accent text-sm font-semibold px-3 py-2 rounded-lg transition-colors hover:bg-steam-accent/30 cursor-pointer animate-story-label">
                                    <span className="font-bold">{selectedStoryInfo.epicKey}</span>
                                    <span className="text-steam-accent/60">&gt;</span>
                                    <Bookmark className="w-4 h-4" />
                                    <span className="font-bold">{selectedStoryInfo.key}:</span>
                                    <span>{selectedStoryInfo.title}</span>
                                    <button onClick={handleClearSelection} className="text-steam-accent hover:text-steam-accent-light ml-2">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div
                        className="relative transition-all duration-[800ms] max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                        style={{ height: isStacked ? `${(2 - 1) * 10 + 90}px` : 'auto' }}
                        onClick={() => { if (isStacked) handleClearSelection() }}
                    >
                        {renderedEpics.map((epic, index) => (
                            <EpicCard
                                key={epic.id}
                                epic={epic}
                                onStorySelect={handleSelectStory}
                                selectedStory={selectedStoryInfo}
                                isExpanded={expandedEpicId === epic.id}
                                onToggleExpand={() => handleToggleExpand(epic.id)}
                                isStacked={isStacked}
                                stackIndex={index}
                                isTopStack={isStacked && epic.key === selectedStoryInfo?.epicKey}
                                isDummy={epic.key === 'STACK-DUMMY'}
                            />
                        ))}
                    </div>
                </div>
            </header>
        );
    }

    function Main() {
        return (
            <main className="w-full p-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Columna Izquierda: La Historia de Usuario */}
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center justify-between pb-4 border-b border-steam-blue">
                            <div className="flex items-center gap-3">
                                <Bookmark className="w-6 h-6 text-steam-accent" />
                                <h1 className="text-2xl font-bold text-steam-text">Edición de perfil de usuario</h1>
                            </div>
                            <span className="bg-steam-blue text-steam-text rounded-md px-3 py-1 text-sm font-mono">PRO-235</span>
                        </div>
                        
                        {/* Historia de usuario con campos editables */}
                        <div className="flex flex-col gap-4 p-4 bg-steam-blue-light rounded-lg border border-steam-blue text-left">
                            <div className="flex items-start gap-4">
                                <span className="font-semibold text-steam-text-muted w-20 pt-1 text-sm">Como:</span>
                                <EditableText initialValue={story.como} onSave={(v) => handleStorySave('como', v)} placeholder="rol..." viewClassName="text-sm text-steam-text" />
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="font-semibold text-steam-text-muted w-20 pt-1 text-sm">Quiero:</span>
                                <EditableText initialValue={story.quiero} onSave={(v) => handleStorySave('quiero', v)} placeholder="acción..." viewClassName="text-sm text-steam-text" />
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="font-semibold text-steam-text-muted w-20 pt-1 text-sm">Para:</span>
                                <EditableText initialValue={story.para} onSave={(v) => handleStorySave('para', v)} placeholder="beneficio..." viewClassName="text-sm text-steam-text" />
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="text-sm font-bold text-steam-text mb-3">Criterios de Aceptación</h3>
                            <div className="space-y-3">
                                <AcceptanceCriterion id="PRY-419" type="bdd">
                                    <p><span className="font-semibold text-steam-text">Dado</span> que un usuario está en su página de perfil, <span className="font-semibold text-steam-text">cuando</span> hace clic en el botón "Subir foto", <span className="font-semibold text-steam-text">entonces</span> el sistema debe abrir el explorador de archivos para seleccionar una imagen.</p>
                                </AcceptanceCriterion>
                                <AcceptanceCriterion id="PRY-420" type="checklist">
                                    <p>El campo "nombre de usuario" debe tener una validación de máximo 50 caracteres.</p>
                                </AcceptanceCriterion>
                                <AcceptanceCriterion id="PRY-421" type="checklist">
                                    <p>La biografía del usuario no puede exceder los 300 caracteres.</p>
                                </AcceptanceCriterion>
                                <AcceptanceCriterion id="PRY-422" type="bdd">
                                    <p><span className="font-semibold text-steam-text">Dado</span> que un usuario ha subido una imagen no válida (ej. {'>'} 5MB), <span className="font-semibold text-steam-text">cuando</span> intenta guardar, <span className="font-semibold text-steam-text">entonces</span> se debe mostrar un mensaje de error específico debajo del campo de la foto.</p>
                                </AcceptanceCriterion>
                                <AcceptanceCriterion id="PRY-423" type="checklist">
                                    <p>Al guardar los cambios exitosamente, se debe mostrar una notificación "Toast" de éxito.</p>
                                </AcceptanceCriterion>
                            </div>
                        </div>
                    </div>

                    {/* Columna Derecha: Análisis de Valor */}
                    <div className="lg:pl-8">
                        <div className="flex items-center gap-2 mb-4">
                            <Gem className="w-5 h-5 text-steam-accent" />
                            <h2 className="text-xl font-bold text-steam-text">Análisis de Valor</h2>
                        </div>
                        <div className="border border-steam-blue rounded-xl p-6 space-y-6 bg-steam-blue-light">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold text-steam-text">Valor de Negocio Total</h3>
                                <PriorityTag value={averageValue} />
                            </div>
                            <div className="relative w-full h-4">
                                <div className="bg-steam-blue rounded-full h-full w-full absolute"></div>
                                <div className="bg-steam-accent h-full rounded-full absolute" style={{ width: `${averageValue}%` }}></div>
                                <div className="absolute inset-0 flex justify-center items-center">
                                    <span className="text-xs font-bold text-steam-blue-dark drop-shadow-sm">{averageValue} Pts.</span>
                                </div>
                            </div>
                            <div className="space-y-4 pt-2">
                                {justifications.filter(j => j.source === 'ai').map(just => (
                                    <BenefitJustification key={just.id} justification={just} onUpdate={handleUpdateJustification} />
                                ))}

                                <div className="space-y-2">
                                    <h4 className="text-xs font-bold text-steam-text">Justificación de Negocio</h4>
                                    {justifications.filter(j => j.source === 'user').map(just => (
                                        <BenefitJustification key={just.id} justification={just} onUpdate={handleUpdateJustification} />
                                    ))}
                                </div>

                                <button onClick={handleAddJustification} className="flex items-center justify-center w-full gap-2 p-2 text-sm font-semibold text-steam-text-muted border-2 border-dashed border-steam-blue-light rounded-lg hover:text-steam-accent hover:border-steam-accent hover:bg-steam-accent/10">
                                    <PlusCircle className="w-4 h-4" /> Añadir Justificación
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <div className="w-full flex flex-col font-sans h-screen overflow-hidden">
            <div className="grow overflow-scroll scrollbar">
                <Header />
                <Main />
            </div>
        </div>
    );
};

export default Diamon;
