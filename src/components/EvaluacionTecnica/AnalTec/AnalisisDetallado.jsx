import React, { useState } from 'react';
import { Layers, GitBranch, Sparkles, Component as LucideComponent } from 'lucide-react';
import { epicsData, initialStoryImpactData } from './data';
import { 
    EditableDescriptionAD, Legend, ImpactTag, ImpactLevelTag, 
    EpicCard, NewComponentCard, InteractiveAddButton 
} from './shared';
import { AssistantModal, ConfirmationModal } from './AssistantModal';

function AnalisisDetallado() {
    const [openEpicId, setOpenEpicId] = useState(epicsData[0].id);
    const [selectedStoryId, setSelectedStoryId] = useState(null);
    const [selectedComponentId, setSelectedComponentId] = useState(null);
    const [editingComponentId, setEditingComponentId] = useState(null);
    const [deletingComponentId, setDeletingComponentId] = useState(null);
    const [impactData, setImpactData] = useState(initialStoryImpactData);
    const [isAssistantOpen, setIsAssistantOpen] = useState(false);
    const [assistantContext, setAssistantContext] = useState(null);

    const handleSelectStory = (storyId) => {
        setSelectedStoryId(prevId => {
            const newId = prevId === storyId ? null : storyId;
            setSelectedComponentId(null);
            setEditingComponentId(null);
            return newId;
        });
    };

    const handleSelectComponent = (componentId) => {
        setSelectedComponentId(prevId => prevId === componentId ? null : componentId);
    };

    const handleDescriptionSave = (storyId, componentName, newText, action = 'reemplazar') => {
        setImpactData(prevData => {
            const newData = { ...prevData };
            const story = { ...newData[storyId] };
            if (!story) return prevData;

            const allComponents = [...story.impactedApps, ...story.dependencies, ...story.newComponents];
            const componentToUpdate = allComponents.find(c => c.name === componentName);

            if (componentToUpdate) {
                const updateAnalysis = (list) => list.map(c => c.name === componentName ? { ...c, analysis: action === 'reemplazar' ? newText : (c.analysis || c.description || '') + '\n' + newText } : c);
                if (story.impactedApps.some(c => c.name === componentName)) story.impactedApps = updateAnalysis(story.impactedApps);
                else if (story.dependencies.some(c => c.name === componentName)) story.dependencies = updateAnalysis(story.dependencies);
            } else {
                story.impactDescription = action === 'reemplazar' ? newText : story.impactDescription + '\n' + newText;
            }

            newData[storyId] = story;
            return newData;
        });
    };

    const handleAddNewComponent = (storyId, newComponentData) => {
        setImpactData(prevData => {
            const newData = { ...prevData };
            const story = { ...newData[storyId] };
            if (!story) return prevData;
            const newComponent = { ...newComponentData, id: `nc-${Date.now()}` };
            story.newComponents = [...story.newComponents, newComponent];
            newData[storyId] = story;
            setEditingComponentId(newComponent.id);
            return newData;
        });
    };

    const handleUpdateNewComponent = (storyId, componentId, updatedData) => {
        setImpactData(prevData => {
            const newData = { ...prevData };
            const story = { ...newData[storyId] };
            if (!story) return prevData;
            story.newComponents = story.newComponents.map(c => c.id === componentId ? { ...c, ...updatedData } : c);
            newData[storyId] = story;
            return newData;
        });
        setEditingComponentId(null);
    };

    const handleDeleteNewComponent = (storyId, componentId) => {
        setImpactData(prevData => {
            const newData = { ...prevData };
            const story = { ...newData[storyId] };
            if (!story) return prevData;
            story.newComponents = story.newComponents.filter(c => c.id !== componentId);
            newData[storyId] = story;
            return newData;
        });
        setDeletingComponentId(null);
    };

    const handleOpenAssistant = () => {
        if (!selectedStoryId) return;

        const story = impactData[selectedStoryId];
        if (!story) return;

        const allComponents = [...story.impactedApps, ...story.dependencies, ...story.newComponents];
        const selectedComponent = allComponents.find(c => c.id === selectedComponentId || c.name === selectedComponentId);

        if (selectedComponent) {
            setAssistantContext({ name: selectedComponent.name, type: selectedComponent.type || 'Nuevo Componente', id: selectedComponent.id || selectedComponent.name });
        } else {
            setAssistantContext({ name: 'Descripción General', type: 'default', id: 'impactDescription' });
        }
        setIsAssistantOpen(true);
    };

    const handleAssistantAction = (actionType, newText) => {
        if (assistantContext.id === 'new-component-ai') {
            const [name, ...descParts] = newText.split(':');
            const description = descParts.join(':').trim();
            handleAddNewComponent(selectedStoryId, { name: name.replace("Respuesta refinada para 'Nuevo Componente'", "").trim(), type: 'Sugerencia IA', description });
        } else if (actionType === 'reemplazar' || actionType === 'añadir') {
            handleDescriptionSave(selectedStoryId, assistantContext.id, newText, actionType);
        }
        setIsAssistantOpen(false);
    };

    const currentImpactData = selectedStoryId ? impactData[selectedStoryId] : null;
    const selectedAppData = currentImpactData?.impactedApps.find(c => c.name === selectedComponentId);
    const selectedDepData = currentImpactData?.dependencies.find(c => c.name === selectedComponentId);

    const impactDescription = selectedAppData?.analysis || (selectedComponentId === null ? currentImpactData?.impactDescription : '');
    const dependencyDescription = selectedDepData?.analysis;

    return (
        <div className="bg-steam-blue-dark p-6 font-sans w-full">
            <AssistantModal 
                isOpen={isAssistantOpen} 
                onClose={() => setIsAssistantOpen(false)} 
                context={assistantContext} 
                onAction={handleAssistantAction} 
            />
            <ConfirmationModal
                isOpen={!!deletingComponentId}
                onCancel={() => setDeletingComponentId(null)}
                onConfirm={() => handleDeleteNewComponent(selectedStoryId, deletingComponentId)}
                title="Confirmar Borrado"
                message="¿Estás seguro de que quieres eliminar este componente? Esta acción no se puede deshacer."
            />
            <div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ height: 'calc(100vh - 48px)' }}>
                    {/* Épicas del Proyecto */}
                    <div className="bg-steam-blue rounded-xl shadow-md border-l border-b border-steam-blue-light p-6 overflow-y-auto">
                        <h2 className="text-xl font-bold text-steam-text mb-6">Épicas del Proyecto</h2>
                        {epicsData.map(epic => (
                            <EpicCard 
                                key={epic.id} 
                                epic={epic} 
                                isOpen={openEpicId === epic.id} 
                                onToggle={() => setOpenEpicId(epic.id)} 
                                selectedStoryId={selectedStoryId} 
                                onSelectStory={handleSelectStory} 
                            />
                        ))}
                    </div>

                    {/* Aplicaciones Impactadas */}
                    <div className="bg-steam-blue rounded-xl shadow-md border-l border-b border-steam-blue-light p-6 flex flex-col overflow-y-auto">
                        <div className="grow">
                            <div className="flex justify-between items-center mb-6 group">
                                <h2 className="text-xl font-bold text-steam-text inline-flex items-center gap-2">
                                    <Layers className="w-5 h-5 text-steam-text-muted" />Aplicaciones Impactadas
                                </h2>
                                <button onClick={handleOpenAssistant} disabled={!selectedStoryId} className="disabled:opacity-40 disabled:cursor-not-allowed text-steam-text-muted hover:text-steam-accent transition-colors">
                                    <Sparkles className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6 min-h-[28px]">
                                {currentImpactData ? currentImpactData.impactedApps.map(app => (
                                    <ImpactTag key={app.name} {...app} isSelected={selectedComponentId === app.name} onSelect={() => handleSelectComponent(app.name)} />
                                )) : <p className="text-xs text-steam-text-muted">Seleccione una historia de usuario.</p>}
                            </div>

                            <div className="mb-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <h3 className="text-lg font-bold text-steam-text">Impacto:</h3>
                                    <ImpactLevelTag level={currentImpactData?.impactLevel} />
                                </div>
                                <div className="bg-steam-blue-light rounded-lg p-1 border border-steam-blue-light min-h-[80px]">
                                    <EditableDescriptionAD
                                        value={impactDescription || ''}
                                        onSave={(newText) => handleDescriptionSave(selectedStoryId, selectedComponentId || 'impactDescription', newText)}
                                        placeholder={currentImpactData ? 'Haga clic para editar la descripción...' : 'Seleccione una historia de usuario.'}
                                    />
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-steam-text mb-3 inline-flex items-center gap-2">
                                    <GitBranch className="w-5 h-5 text-steam-text-muted" />Dependencias
                                </h3>
                                <div className="flex flex-wrap gap-2 mb-3 min-h-[28px]">
                                    {currentImpactData && currentImpactData.dependencies.length > 0 ? currentImpactData.dependencies.map(dep => (
                                        <ImpactTag key={dep.name} {...dep} isSelected={selectedComponentId === dep.name} onSelect={() => handleSelectComponent(dep.name)} />
                                    )) : <p className="text-xs text-steam-text-muted">{currentImpactData ? 'No hay dependencias para esta historia.' : 'Seleccione una historia.'}</p>}
                                </div>
                                <div className="bg-steam-blue-light rounded-lg p-1 border border-steam-blue-light min-h-[50px]">
                                    <EditableDescriptionAD
                                        value={dependencyDescription || ''}
                                        onSave={(newText) => handleDescriptionSave(selectedStoryId, selectedComponentId, newText)}
                                        placeholder={currentImpactData && currentImpactData.dependencies.length > 0 ? 'Haga clic para editar...' : 'No hay detalles de dependencias.'}
                                    />
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-steam-text mb-3 inline-flex items-center gap-2">
                                    <LucideComponent className="w-5 h-5 text-steam-text-muted" />Nuevos Componentes
                                </h3>
                                <div className="space-y-2">
                                    {currentImpactData && currentImpactData.newComponents.map(comp => (
                                        <NewComponentCard
                                            key={comp.id}
                                            component={comp}
                                            isSelected={selectedComponentId === comp.id}
                                            onSelect={() => handleSelectComponent(comp.id)}
                                            isEditing={editingComponentId === comp.id}
                                            onDoubleClick={() => setEditingComponentId(comp.id)}
                                            onSave={(id, updatedData) => handleUpdateNewComponent(selectedStoryId, id, updatedData)}
                                            onDelete={(id) => setDeletingComponentId(id)}
                                        />
                                    ))}
                                </div>
                                {currentImpactData && (
                                    <InteractiveAddButton
                                        onAddManual={() => handleAddNewComponent(selectedStoryId, { name: `NuevoComponente`, type: 'Manual', description: 'Añade una descripción...' })}
                                        onAddWithAI={() => {
                                            setAssistantContext({ name: 'Nuevo Componente', type: 'Asistente IA', id: 'new-component-ai' });
                                            setIsAssistantOpen(true);
                                        }}
                                    />
                                )}
                            </div>
                        </div>
                        <Legend />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AnalisisDetallado;
