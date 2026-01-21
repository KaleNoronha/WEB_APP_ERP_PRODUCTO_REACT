import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Sparkles, Trash2, GripVertical, User, Plus, Undo2, BarChartHorizontal, X } from 'lucide-react';

// --- Componente Reutilizable: Textarea con Auto-ajuste ---
const AutoResizingTextarea = ({ value, onChange, onBlur, onKeyDown, placeholder }) => {
    const textareaRef = useRef(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [value]);

    useEffect(() => {
        if (textareaRef.current) {
            const length = value.length;
            textareaRef.current.focus();
            textareaRef.current.setSelectionRange(length, length);
        }
    }, []);

    return (
        <textarea
            ref={textareaRef}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            onKeyDown={onKeyDown}
            placeholder={placeholder || "Escribe aquí..."}
            className="w-full p-1 text-sm border-none rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-steam-accent text-steam-text bg-steam-blue-light"
            rows={1}
        />
    );
};

// --- Componente Modal para Edición con IA ---
const AIEditModal = ({ isOpen, onClose, onApply, initialText }) => {
    const [text, setText] = useState('');

    useEffect(() => {
        if (isOpen) {
            setText(initialText);
        }
    }, [isOpen, initialText]);

    if (!isOpen) return null;

    const handleGenerate = () => {
        const suggestion = `Dado que un usuario ha iniciado sesión con el rol de "editor"\nY el artículo está en estado "borrador"\nCuando el usuario presiona el botón "Publicar"\nEntonces el estado del artículo debe cambiar a "publicado"\nY se debe registrar un evento de publicación en el log de auditoría.`;
        setText(suggestion);
    };

    const handleApply = () => {
        onApply(text);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-steam-blue-dark/90 z-50 flex items-center justify-center p-4">
            <div className="bg-steam-blue rounded-xl shadow-2xl w-full max-w-2xl p-6 relative animate-fade-in-scale border border-steam-blue-light">
                <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-steam-blue-light">
                    <X size={20} className="text-steam-text-muted" />
                </button>
                <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="text-steam-accent" size={24} />
                    <h2 className="text-xl font-bold text-steam-text">Asistente IA para Criterios</h2>
                </div>
                <p className="text-sm text-steam-text-muted mb-4">
                    Edita el criterio existente o genera uno nuevo. Usa las palabras clave "Dado", "Cuando" y "Entonces" para estructurar el escenario.
                </p>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full h-48 p-3 border border-steam-blue-light rounded-lg text-sm focus:ring-2 focus:ring-steam-accent focus:outline-none text-steam-text bg-steam-blue-light"
                    placeholder="Describe el comportamiento esperado..."
                />
                <div className="flex justify-end gap-3 mt-6">
                    <button onClick={handleGenerate} className="bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark px-4 py-2 rounded-lg font-semibold transition-colors">
                        Generar Sugerencia
                    </button>
                    <button onClick={handleApply} className="bg-steam-accent text-white hover:bg-steam-accent-dark px-4 py-2 rounded-lg font-semibold transition-colors">
                        Aplicar Cambios
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- Componente Principal: Panel de Criterios BDD ---
const BDDCriteriaPanel = ({ criteria, setCriteria, setDeletedCriteria, exitingItems, setExitingItems }) => {
    const [editingId, setEditingId] = useState(null);
    const [editingValue, setEditingValue] = useState('');
    const [isAdding, setIsAdding] = useState(false);
    const [draggingId, setDraggingId] = useState(null); // ID del item arrastrado

    const startEditing = (id, value) => {
        setEditingId(id);
        setEditingValue(value);
    };

    const handleEditChange = (e) => setEditingValue(e.target.value);

    const saveEdit = () => {
        if (!editingId) return;
        const [id, ...path] = editingId.split('.');
        
        setCriteria(prev => prev.map(c => {
            if (c.id === id) {
                const newCriterion = JSON.parse(JSON.stringify(c));
                let currentPart = newCriterion;
                if (path.length > 1) {
                   for (let i = 0; i < path.length - 1; i++) { currentPart = currentPart[path[i]]; }
                    currentPart[path[path.length - 1]] = editingValue;
                } else {
                    newCriterion[path[0]] = editingValue;
                }
                return newCriterion;
            }
            return c;
        }));
        setEditingId(null);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); saveEdit(); }
        if (e.key === 'Escape') { setEditingId(null); }
    };

    const addAndClause = (criterionId, clause) => {
        setCriteria(prev => prev.map(c => {
            if (c.id === criterionId) {
                const newCriterion = JSON.parse(JSON.stringify(c));
                if (newCriterion.content[clause].and === null) {
                    newCriterion.content[clause].and = '';
                    startEditing(`${c.id}.content.${clause}.and`, '');
                }
                return newCriterion;
            }
            return c;
        }));
    };
    
    const deleteAndClause = (e, criterionId, clause) => {
        e.stopPropagation();
        setCriteria(prev => prev.map(c => {
            if (c.id === criterionId) {
                const newCriterion = JSON.parse(JSON.stringify(c));
                newCriterion.content[clause].and = null;
                return newCriterion;
            }
            return c;
        }));
    };

    const moveToTrash = (e, criterionId) => {
        e.stopPropagation();
        setExitingItems(prev => [...prev, criterionId]);
        setTimeout(() => {
            const itemToMove = criteria.find(c => c.id === criterionId);
            if (itemToMove) {
                setDeletedCriteria(prev => [...prev, itemToMove]);
                setCriteria(prev => prev.filter(c => c.id !== criterionId));
                setExitingItems(prev => prev.filter(id => id !== criterionId));
            }
        }, 600);
    };

    const handleAddNewManual = () => {
        const newId = `bdd-${Date.now()}`;
        const newCriterion = {
            id: newId,
            title: '',
            content: { given: { main: '', and: null }, when: { main: '', and: null }, then: { main: '', and: null } },
            isEntering: true,
        };
        setCriteria(prev => [...prev, newCriterion]);
        setIsAdding(false);
        startEditing(`${newId}.title`, '');
    };

    // CORRECCIÓN: Lógica de arrastre mejorada
    const handleDragStart = (e, id) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', id);
        setDraggingId(id);
    };

    const handleDragEnter = (e, targetId) => {
        e.preventDefault();
        if (!draggingId || draggingId === targetId) return;

        const newCriteria = [...criteria];
        const draggingIndex = newCriteria.findIndex(item => item.id === draggingId);
        const targetIndex = newCriteria.findIndex(item => item.id === targetId);

        if (draggingIndex === -1 || targetIndex === -1) return;

        const [draggedItem] = newCriteria.splice(draggingIndex, 1);
        newCriteria.splice(targetIndex, 0, draggedItem);
        
        setCriteria(newCriteria);
    };

    const handleDragEnd = () => {
        setDraggingId(null);
    };


    const renderClause = (criterion, clause, label) => {
        const data = criterion.content[clause];
        const isEditingMain = editingId === `${criterion.id}.content.${clause}.main`;
        const isEditingAnd = editingId === `${criterion.id}.content.${clause}.and`;
        const mainPlaceholder = `[condición de ${label.toLowerCase()}]`;
        const andPlaceholder = "[y la condición adicional...]";

        return (
            <div className="flex flex-col gap-1 text-sm">
                <div className="group/clause flex items-start gap-3">
                    <span className="font-bold text-steam-text-muted w-16 text-right pt-1">{label}</span>
                    <div className="flex-1">
                        {isEditingMain ? <AutoResizingTextarea value={editingValue} onChange={handleEditChange} onBlur={saveEdit} onKeyDown={handleKeyDown} placeholder={mainPlaceholder} />
                        : <p onClick={() => startEditing(`${criterion.id}.content.${clause}.main`, data.main)} className="text-steam-text p-1 rounded-md cursor-pointer hover:bg-steam-blue hover:ring-1 hover:ring-steam-accent min-h-[28px]">{data.main || <span className="text-steam-text-muted">{mainPlaceholder}</span>}</p>}
                    </div>
                    <div className="w-8 h-8 flex items-center justify-center opacity-0 group-hover/clause:opacity-100 transition-opacity">
                        {data.and === null && <button onClick={() => addAndClause(criterion.id, clause)} className="p-1 rounded-full hover:bg-steam-accent/10 text-steam-text-muted hover:text-steam-accent" aria-label={`Añadir cláusula Y a ${label}`}><Plus size={14} /></button>}
                    </div>
                </div>
                {data.and !== null && (
                    <div className="group/and-clause flex items-start gap-3">
                        <span className="font-bold text-steam-text-muted w-16 text-right pt-1">Y</span>
                        <div className="flex-1">
                            {isEditingAnd ? <AutoResizingTextarea value={editingValue} onChange={handleEditChange} onBlur={saveEdit} onKeyDown={handleKeyDown} placeholder={andPlaceholder} />
                            : <p onClick={() => startEditing(`${criterion.id}.content.${clause}.and`, data.and)} className="text-steam-text p-1 rounded-md cursor-pointer hover:bg-steam-blue hover:ring-1 hover:ring-steam-accent min-h-[28px]">{data.and || <span className="text-steam-text-muted">{andPlaceholder}</span>}</p>}
                        </div>
                        <div className="w-8 h-8 flex items-center justify-center opacity-0 group-hover/and-clause:opacity-100 transition-opacity">
                            <button onClick={(e) => deleteAndClause(e, criterion.id, clause)} className="p-1 rounded-full hover:bg-red-100 text-steam-text-muted hover:text-red-500" aria-label={`Eliminar cláusula Y de ${label}`}><Trash2 size={14} /></button>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="bg-steam-blue p-4 sm:p-6 rounded-xl shadow-md border border-steam-blue-light">
            <div className="flex flex-col gap-4">
                {criteria.map((c) => {
                    const isExiting = exitingItems.includes(c.id);
                    const isDragging = draggingId === c.id;
                    const animationClass = c.isEntering ? 'animate-slide-up-fade-in' : isExiting ? 'animate-slide-down-fade-out' : '';
                    const draggingClasses = isDragging ? 'opacity-50' : 'opacity-100';

                    return (
                        <div 
                            key={c.id} 
                            draggable
                            onDragStart={(e) => handleDragStart(e, c.id)}
                            onDragEnter={(e) => handleDragEnter(e, c.id)}
                            onDragEnd={handleDragEnd}
                            onDragOver={(e) => e.preventDefault()}
                            className={`group bg-steam-blue-light rounded-lg border border-steam-blue shadow-sm hover:bg-steam-blue-dark transition-all duration-300 border-l-4 border-l-green-500 flex items-start gap-3 p-3 ${animationClass} ${draggingClasses}`}
                        >
                            <div className="shrink-0 pt-2 text-green-500 cursor-grab">
                               <GripVertical size={18} className="hidden group-hover:block text-green-600" />
                               <BarChartHorizontal size={18} className="block group-hover:hidden" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex-1">
                                        {editingId === `${c.id}.title` ? <AutoResizingTextarea value={editingValue} onChange={handleEditChange} onBlur={saveEdit} onKeyDown={handleKeyDown} placeholder="Título del criterio..."/>
                                        : <h3 onClick={() => startEditing(`${c.id}.title`, c.title)} className="font-bold text-steam-text cursor-pointer p-1 hover:bg-steam-blue hover:ring-1 hover:ring-steam-accent rounded-md min-h-[28px]">{c.title || <span className="text-steam-text-muted font-normal">Título del criterio...</span>}</h3>}
                                    </div>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pt-1">
                                        <button onClick={() => window.dispatchEvent(new CustomEvent('open-ai-modal', { detail: { id: c.id } }))} className="p-2 rounded-full hover:bg-steam-accent/10 text-steam-text-muted hover:text-steam-accent" aria-label="Sugerir con IA"><Sparkles size={16} /></button>
                                        <button onClick={(e) => moveToTrash(e, c.id)} className="p-2 rounded-full hover:bg-red-100 text-steam-text-muted hover:text-red-500" aria-label="Mover a la papelera"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    {renderClause(c, 'given', 'Dado')}
                                    {renderClause(c, 'when', 'Cuando')}
                                    {renderClause(c, 'then', 'Entonces')}
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div className="mt-4">
                    {!isAdding ? <button onClick={() => setIsAdding(true)} className="w-full border-2 border-dashed border-steam-blue-light rounded-lg p-3 text-steam-text-muted hover:border-steam-accent hover:text-steam-accent transition-all flex items-center justify-center gap-2"><Plus size={18}/> Agregar Criterio</button>
                    : <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button onClick={handleAddNewManual} className="bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark rounded-lg p-3 flex items-center justify-center gap-2 transition-transform duration-300 transform hover:scale-105"><User size={16}/> Agregar yo mismo</button>
                        <button onClick={() => window.dispatchEvent(new CustomEvent('open-ai-modal', { detail: { id: 'new-ai' } }))} className="bg-steam-accent/20 text-steam-accent-dark hover:bg-steam-accent/30 rounded-lg p-3 flex items-center justify-center gap-2 transition-transform duration-300 transform hover:scale-105"><Sparkles size={16}/> Agregar con IA</button>
                      </div>}
                </div>
            </div>
        </div>
    );
};

// --- Panel de Papelera ---
const TrashPanel = ({ deletedCriteria, setDeletedCriteria, setCriteria, exitingItems, setExitingItems }) => {
    if (deletedCriteria.length === 0) return null;

    const restoreFromTrash = (e, criterionId) => {
        e.stopPropagation();
        const itemToRestore = deletedCriteria.find(c => c.id === criterionId);
        if (itemToRestore) {
            setExitingItems(prev => [...prev, criterionId]);
            setTimeout(() => {
                setCriteria(prev => [...prev, { ...itemToRestore, isEntering: true }]);
                setDeletedCriteria(prev => prev.filter(c => c.id !== criterionId));
                setExitingItems(prev => prev.filter(id => id !== criterionId));
            }, 300);
        }
    };

    const deletePermanently = (e, criterionId) => {
        e.stopPropagation();
        setExitingItems(prev => [...prev, criterionId]);
        setTimeout(() => {
            setDeletedCriteria(prev => prev.filter(c => c.id !== criterionId));
            setExitingItems(prev => prev.filter(id => id !== criterionId));
        }, 300);
    };

    return (
        <div className="bg-steam-blue p-4 sm:p-6 rounded-xl shadow-md border border-steam-blue-light">
            <div className="flex flex-col gap-3">
                {deletedCriteria.map(c => {
                    const isExiting = exitingItems.includes(c.id);
                    return (
                        <div key={c.id} className={`group bg-steam-blue-light opacity-80 hover:opacity-100 rounded-lg p-3 flex justify-between items-center transition-opacity ${isExiting ? 'animate-fade-out' : ''}`}>
                            <div className="flex items-center gap-3 flex-1">
                                <BarChartHorizontal size={18} className="text-steam-text-muted shrink-0" />
                                <span className="text-steam-text-muted line-through">{c.title}</span>
                            </div>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={(e) => restoreFromTrash(e, c.id)} className="p-2 rounded-full hover:bg-steam-accent/10 text-steam-text-muted hover:text-steam-accent" aria-label="Restaurar criterio"><Undo2 size={16} /></button>
                                <button onClick={(e) => deletePermanently(e, c.id)} className="p-2 rounded-full hover:bg-red-100 text-steam-text-muted hover:text-red-500" aria-label="Eliminar permanentemente"><Trash2 size={16} /></button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// --- Componente de exportación para integración ---
const App = () => {
    const [criteria, setCriteria] = useState([
        { id: 'bdd-1', title: 'El usuario debe confirmar la eliminación para proceder.', content: { given: { main: 'que el usuario está en la página "Configuración de Cuenta"', and: 'hace clic en el botón "Eliminar Cuenta"' }, when: { main: 'se muestra el modal de confirmación y hace clic en "Sí, eliminar"', and: null }, then: { main: 'su cuenta debe ser marcada como inactiva en la base de datos.', and: null }}},
        { id: 'bdd-2', title: 'El usuario puede cancelar el proceso de eliminación.', content: { given: { main: 'que el modal de confirmación de eliminación está visible', and: null }, when: { main: 'el usuario hace clic en el botón "Cancelar"', and: null }, then: { main: 'el modal debe cerrarse', and: 'la interfaz debe volver a su estado anterior sin cambios.' }}},
    ]);
    const [deletedCriteria, setDeletedCriteria] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalConfig, setModalConfig] = useState({ id: null, initialText: '' });
    const [exitingItems, setExitingItems] = useState([]);

    const criteriaRef = useRef(criteria);
    criteriaRef.current = criteria;

    const handleAIOpen = useCallback(({ detail }) => {
        const { id } = detail;
        const currentCriteria = criteriaRef.current;
        
        if (id.startsWith('new')) {
            setModalConfig({ id, initialText: id === 'new-ai' ? 'Generar un criterio para...' : '' });
        } else {
            const criterion = currentCriteria.find(c => c.id === id);
            if (criterion) {
                const text = [
                    `Dado que ${criterion.content.given.main || ''}`,
                    criterion.content.given.and ? `Y ${criterion.content.given.and}` : '',
                    `Cuando ${criterion.content.when.main || ''}`,
                    criterion.content.when.and ? `Y ${criterion.content.when.and}` : '',
                    `Entonces ${criterion.content.then.main || ''}`,
                    criterion.content.then.and ? `Y ${criterion.content.then.and}` : '',
                ].filter(Boolean).join('\n');
                setModalConfig({ id, initialText: text });
            }
        }
        setIsModalOpen(true);
    }, []);

    const parseBddText = (text) => {
        const content = { given: { main: '', and: null }, when: { main: '', and: null }, then: { main: '', and: null }};
        const lines = text.split('\n');
        let currentClause = null;

        lines.forEach(line => {
            const lowerLine = line.toLowerCase();
            if (lowerLine.startsWith('dado que')) { currentClause = 'given'; line = line.substring(9).trim(); }
            else if (lowerLine.startsWith('cuando')) { currentClause = 'when'; line = line.substring(7).trim(); }
            else if (lowerLine.startsWith('entonces')) { currentClause = 'then'; line = line.substring(9).trim(); }
            else if (lowerLine.startsWith('y')) { line = line.substring(2).trim(); }

            if (currentClause) {
                if (!content[currentClause].main) { content[currentClause].main = line; } 
                else if (content[currentClause].and === null) { content[currentClause].and = line; }
            }
        });
        return content;
    };

    const handleAIApply = (newText) => {
        const { id } = modalConfig;
        const newContent = parseBddText(newText);
        
        if (id.startsWith('new')) {
            const newId = `bdd-${Date.now()}`;
            const newCriterion = { id: newId, title: 'Nuevo criterio generado por IA', content: newContent, isEntering: true };
            setCriteria(prev => [...prev, newCriterion]);
        } else {
            setCriteria(prev => prev.map(c => c.id === id ? { ...c, content: newContent } : c));
        }
    };

    useEffect(() => {
        window.addEventListener('open-ai-modal', handleAIOpen);
        return () => window.removeEventListener('open-ai-modal', handleAIOpen);
    }, [handleAIOpen]);

    useEffect(() => {
        const enteringItems = criteria.filter(c => c.isEntering);
        if (enteringItems.length > 0) {
            const timer = setTimeout(() => {
                setCriteria(prev => prev.map(c => c.isEntering ? { ...c, isEntering: false } : c));
            }, 600);
            return () => clearTimeout(timer);
        }
    }, [criteria]);

    return (
        <>
            <style>{`
                @keyframes slide-down-fade-out { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(20px); } }
                .animate-slide-down-fade-out { animation: slide-down-fade-out 600ms ease-out forwards; }
                @keyframes slide-up-fade-in { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                .animate-slide-up-fade-in { animation: slide-up-fade-in 600ms ease-out forwards; }
                @keyframes fade-in-scale { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
                .animate-fade-in-scale { animation: fade-in-scale 300ms ease-out forwards; }
                @keyframes fade-out { from { opacity: 1; } to { opacity: 0; } }
                .animate-fade-out { animation: fade-out 300ms ease-out forwards; }
            `}</style>
            <div className="w-full sm:p-1 flex items-start justify-center bg-steam-blue">
                <div className="w-full flex flex-col gap-8">
                    <BDDCriteriaPanel 
                        criteria={criteria}
                        setCriteria={setCriteria}
                        setDeletedCriteria={setDeletedCriteria}
                        exitingItems={exitingItems}
                        setExitingItems={setExitingItems}
                    />
                    <TrashPanel 
                        deletedCriteria={deletedCriteria}
                        setCriteria={setCriteria}
                        setDeletedCriteria={setDeletedCriteria}
                        exitingItems={exitingItems}
                        setExitingItems={setExitingItems}
                    />
                </div>
                <AIEditModal 
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onApply={handleAIApply}
                    initialText={modalConfig.initialText}
                />
            </div>
        </>
    );
};

export default App;
