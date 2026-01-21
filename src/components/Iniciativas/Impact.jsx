import React, { useState, useMemo, useEffect } from 'react';
import { ChevronRight, ChevronDown, Server, Blocks, AppWindow, Workflow, Dot, Package, Package2, Sparkles, Layers, Link, Plus, CheckCircle, ClipboardList, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import ModalIa from './ImpactAnalysisAssistantModal';

// --- MOCK DATA (LEFT PANEL) ---
const impactData = {
    applications: [
        { id: 'app-crm', name: 'Sistema de Ventas (CRM)', product: 'Vpayment', impact: 'Alto' },
        { id: 'app-ecom', name: 'Plataforma E-commerce', product: 'TransacionKey', impact: 'Medio' },
        { id: 'app-erp', name: 'ERP Corporativo', product: 'Vpayment', impact: 'Bajo' },
        { id: 'app-log', name: 'Sistema de Logística', product: 'TransacionKey', impact: 'Alto' },
    ],
    modules: [
        { id: 'mod-clients', name: 'Gestión de Clientes', product: 'Vpayment', impact: 'Medio' },
        { id: 'mod-catalog', name: 'Catálogo de Productos', product: 'TransacionKey', impact: 'Bajo' },
        { id: 'mod-payments', name: 'Procesamiento de Pagos', product: 'Vpayment', impact: 'Alto' },
        { id: 'mod-inventory', name: 'Control de Inventario', product: 'TransacionKey', impact: 'Medio' },
    ],
    services: [
        { id: 'serv-auth', name: 'API de Autenticación', product: 'Vpayment', impact: 'Alto' },
        { id: 'serv-notif', name: 'Servicio de Notificaciones', product: 'TransacionKey', impact: 'Bajo' },
        { id: 'serv-search', name: 'Motor de Búsqueda', product: 'Vpayment', impact: 'Medio' },
        { id: 'serv-billing', name: 'Lambda de Facturación', product: 'TransacionKey', impact: 'Alto' },
    ],
    processes: [
        { id: 'proc-onboard', name: 'Onboarding de Nuevo Cliente', product: 'Vpayment', impact: 'Bajo' },
        { id: 'proc-returns', name: 'Proceso de Devolución', product: 'TransacionKey', impact: 'Medio' },
        { id: 'proc-closing', name: 'Cierre de Mes Contable', product: 'Vpayment', impact: 'Alto' },
        { id: 'proc-reports', name: 'Generación de Reportes de Venta', product: 'TransacionKey', impact: 'Bajo' },
    ],
};

// --- MOCK DATA (RIGHT PANEL - EXPANDED) ---
const fullImpactData = {
    'app-crm': { title: 'Aplicación: Sistema de Ventas (CRM)', product: 'Vpayment', tags: ['ACSV2-101'], impactLevel: 'ALTO', changeType: 'MODIFICACIÓN', effort: 'L', description: 'La iniciativa impacta directamente el CRM al requerir que los agentes de ventas puedan registrar y procesar pagos realizados con Yape/Plin.', requirements: ['Añadir campos para Yape/Plin en formulario de pago.', 'Integrar con API de `Procesamiento de Pagos`.', 'Actualizar reportes de ventas.'], dependencies: { dependsOn: ['`Módulo: Procesamiento de Pagos` debe estar actualizado.'], impacts: ['El `Proceso: Cierre de Mes Contable` necesitará nuevos datos.'] }, references: [{ text: 'Documentación CRM', url: '#' }] },
    'mod-payments': { title: 'Módulo: Procesamiento de Pagos', product: 'Vpayment', tags: ['ACSV2-101', 'ACSV2-521'], impactLevel: 'ALTO', changeType: 'MODIFICACIÓN', effort: 'L', description: 'La iniciativa requiere integrar la API del nuevo proveedor de pago (Yape/Plin) dentro de la lógica de este módulo.', requirements: ['Añadir Yape/Plin a la enumeración de `PaymentMethod`.', 'Crear un nuevo `PaymentProvider` para la nueva API.', 'Modificar `processPayment` para el nuevo proveedor.'], dependencies: { dependsOn: ['Definición del contrato de la API del `Servicio: notificaciones`.', 'Componente UI de Checkout disponible.', 'Pruebas de estrés de la API completadas.'], impacts: ['El `Proceso: Reembolso de Orden` deberá ser actualizado.', 'El `Servicio: Logging` registrará nuevas métricas.'] }, references: [{ text: 'Documentación del Módulo', url: '#' }, { text: 'Contrato de la API', url: '#' }] },
    'serv-auth': { title: 'Servicio: API de Autenticación', product: 'Vpayment', tags: ['ACSV2-101'], impactLevel: 'ALTO', changeType: 'MODIFICACIÓN', effort: 'L', description: 'Los pagos con Yape/Plin requieren validaciones adicionales de identidad y vinculación de cuentas para cumplir con normativas de seguridad.', requirements: ['Implementar validación de número de teléfono.', 'Integrar verificación de identidad con proveedores externos.', 'Configurar flujos de autenticación por método de pago.'], dependencies: { dependsOn: ['Contratos de API con Yape y Plin definidos.'], impacts: ['`Proceso: Verificación de Usuario` completamente rediseñado.'] }, references: [{ text: 'Especificaciones de Seguridad', url: '#' }] },
    'proc-closing': { title: 'Proceso: Cierre de Mes Contable', product: 'Vpayment', tags: ['FIN-2024'], impactLevel: 'ALTO', changeType: 'MODIFICACIÓN', effort: 'M', description: 'El proceso de cierre contable debe ser modificado para incluir las nuevas transacciones y comisiones generadas por Yape/Plin.', requirements: ['Crear nuevas cuentas contables para los proveedores.', 'Ajustar el cálculo de impuestos y comisiones.', 'Generar reportes de conciliación automáticos.'], dependencies: { dependsOn: ['`Módulo: Procesamiento de Pagos` debe generar eventos de transacción.'], impacts: ['El Dashboard Financiero mostrará nuevas métricas.'] }, references: [{ text: 'Normativa Contable', url: '#' }] },
};


// --- REUSABLE COMPONENTS (SHARED) ---
const DetailAccordionSection = ({ title, children, isOpen, onToggle, onSparklesClick }) => {
    const handleSparklesClick = (e) => {
        e.stopPropagation();
        onSparklesClick();
    };

    return (
        <div className="border-b border-steam-blue-light">
            <button onClick={onToggle} className="w-full flex items-center justify-between p-4 text-left transition-colors duration-200 hover:bg-steam-blue-light">
                <h3 className="font-bold text-steam-text">{title}</h3>
                <div className="flex items-center gap-4">
                    <Sparkles 
                        className="w-5 h-5 text-steam-text-muted transition-colors duration-200 hover:text-steam-accent cursor-pointer" 
                        onClick={handleSparklesClick}
                    />
                    {isOpen ? <ChevronDown className="w-5 h-5 text-steam-text" /> : <ChevronRight className="w-5 h-5 text-steam-text-muted" />}
                </div>
            </button>
            <div className={`grid overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="p-4 bg-steam-blue">{children}</div>
                </div>
            </div>
        </div>
    );
};


// --- LEFT PANEL COMPONENTS ---

const ImpactLabel = ({ impact }) => {
    const impactStyles = { Alto: 'bg-red-100 text-red-800', Medio: 'bg-amber-100 text-amber-800', Bajo: 'bg-green-100 text-green-800' };
    return <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${impactStyles[impact]}`}>{impact}</span>;
};

const AccordionCard = ({ title, icon: Icon, children, isOpen, onToggle }) => (
    <div className="bg-steam-blue rounded-lg shadow-sm border border-l-4 border-l-steam-accent mb-2 overflow-hidden">
        <button onClick={onToggle} className="w-full flex items-center justify-between p-3 text-left transition-colors duration-300 hover:bg-steam-blue-light">
            <div className="flex items-center"><Icon className="w-5 h-5 mr-3 text-steam-text-muted" /><span className="font-bold text-steam-text">{title}</span></div>
            {isOpen ? <ChevronDown className="w-5 h-5 text-steam-accent" /> : <ChevronRight className="w-5 h-5 text-steam-text-muted" />}
        </button>
        <div className={`grid overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="overflow-hidden"><div className="p-2 bg-steam-blue border-t border-steam-blue-light">{children}</div></div>
        </div>
    </div>
);

const FilterItem = ({ item, category, isSelected, onSelect }) => {
    const ProductIcon = item.product === 'Vpayment' ? Package : Package2;
    return (
        <button onClick={() => onSelect(category, item)} className={`w-full flex items-center p-2 rounded-md text-left transition-colors duration-150 space-x-3 ${isSelected ? 'bg-steam-accent/10' : 'text-steam-text hover:bg-steam-blue-light'}`}>
            <ProductIcon className="w-4 h-4 text-steam-text-muted flex-shrink-0" />
            <span className={`flex-1 text-sm ${isSelected ? 'font-semibold text-steam-accent' : ''}`}>{item.name}</span>
            <ImpactLabel impact={item.impact} />
        </button>
    );
};

const ProductTag = ({ text, color, icon: Icon }) => {
    const colorClasses = { purple: 'bg-purple-100 text-purple-800', green: 'bg-green-100 text-green-800' };
    return (
        <div className={`flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${colorClasses[color]}`}>
            {Icon && <Icon className="w-3.5 h-3.5 mr-1.5" />}
            {text}
        </div>
    );
};

const FilterPanel = ({ selectedItem, handleSelectionChange, onSparklesClick }) => {
    const [openSection, setOpenSection] = useState('applications');
    const handleToggleSection = (sectionId) => setOpenSection(prev => (prev === sectionId ? null : sectionId));
    const sections = [
        { id: 'applications', title: 'Aplicaciones', icon: AppWindow, data: impactData.applications },
        { id: 'modules', title: 'Módulos', icon: Blocks, data: impactData.modules },
        { id: 'services', title: 'Servicios/Componentes', icon: Server, data: impactData.services },
        { id: 'processes', title: 'Procesos', icon: Workflow, data: impactData.processes },
    ];

    return (
        <div className="overflow-hidden flex flex-col h-full bg-steam-blue rounded-xl shadow-md border border-steam-blue-light">
            <div className="p-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-xl font-bold text-steam-text mb-3">Impactos</h2>
                        <div className="flex space-x-2">
                            <ProductTag text="Vpayment" color="purple" icon={Package} />
                            <ProductTag text="TransacionKey" color="green" icon={Package2} />
                        </div>
                    </div>
                    <button 
                        className="text-steam-text-muted hover:text-steam-accent transition-colors duration-200"
                        onClick={onSparklesClick}
                    >
                        <Sparkles className="w-6 h-6" />
                    </button>
                </div>
            </div>
            <div className="overflow-y-auto p-2">
                {sections.map(section => (
                    <AccordionCard key={section.id} title={section.title} icon={section.icon} isOpen={openSection === section.id} onToggle={() => handleToggleSection(section.id)}>
                        <div className="space-y-1">
                            {section.data.map(item => <FilterItem key={item.id} item={item} category={section.id} isSelected={selectedItem.id === item.id} onSelect={handleSelectionChange} />)}
                        </div>
                    </AccordionCard>
                ))}
            </div>
        </div>
    );
};

// --- RIGHT PANEL COMPONENTS ---

const EditableField = ({ value, onSave, isEditing, setIsEditing, placeholder, rows = 3 }) => {
    const [currentValue, setCurrentValue] = useState(value || '');
    const textareaRef = React.useRef(null);

    React.useEffect(() => {
        setCurrentValue(value || '');
    }, [value]);

    React.useEffect(() => {
        if (isEditing && textareaRef.current) {
            textareaRef.current.focus();
            textareaRef.current.select();
        }
    }, [isEditing]);

    const handleSave = () => {
        onSave(currentValue);
        setIsEditing(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            handleSave();
        }
        if (e.key === 'Escape') {
            setCurrentValue(value || ''); // Revert changes
            setIsEditing(false);
        }
    };

    if (isEditing) {
        return (
            <textarea
                ref={textareaRef}
                value={currentValue}
                onChange={(e) => setCurrentValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleSave}
                className="mt-1 text-sm text-steam-text p-3 bg-steam-blue-light rounded-md border border-steam-accent w-full focus:outline-none focus:ring-2 focus:ring-steam-accent/50"
                rows={rows}
                placeholder={placeholder}
            />
        );
    }

    return (
        <div onClick={() => setIsEditing(true)} className="mt-1 text-sm text-steam-text p-3 bg-steam-blue-light rounded-md border border-steam-blue hover:border-steam-accent cursor-pointer min-h-[4rem]">
            {value || <span className="text-steam-text-muted">{placeholder}</span>}
        </div>
    );
};


const DetailPanel = ({ selectedItem, onSparklesClick }) => {
    const [openSection, setOpenSection] = useState('general');
    const [editableData, setEditableData] = useState(null);
    const [editingState, setEditingState] = useState({ description: false, requirements: null, dependencies: null });
    const [activeHeaderTags, setActiveHeaderTags] = useState([]);
    const [selectedDependencies, setSelectedDependencies] = useState([]);

    const selectedData = selectedItem.id ? fullImpactData[selectedItem.id] : null;

    React.useEffect(() => {
        setOpenSection('general');
        setEditableData(selectedData ? { ...selectedData } : null);
        setEditingState({ description: false, requirements: null, dependencies: null });
        setActiveHeaderTags([]);
        setSelectedDependencies([]);
    }, [selectedItem.id, selectedData]);

    const handleToggleSection = (section) => setOpenSection(prev => prev === section ? null : section);

    const handleFieldSave = (field, value) => setEditableData(prev => ({ ...prev, [field]: value }));

    const handleRequirementSave = (index, newValue) => {
        const newRequirements = [...editableData.requirements];
        newRequirements[index] = newValue;
        setEditableData(prev => ({ ...prev, requirements: newRequirements }));
    };

    const handleToggleHeaderTag = (tagName) => {
        setActiveHeaderTags(prev => prev.includes(tagName) ? prev.filter(t => t !== tagName) : [...prev, tagName]);
    };

    const handleToggleDependency = (depName) => {
        setSelectedDependencies(prev => prev.includes(depName) ? prev.filter(d => d !== depName) : [...prev, depName]);
    };

    const renderEditableList = (type, originalItems = [], icon, isSelectable = false) => {
        return (
            <div className="space-y-2">
                {originalItems.map((item, index) => {
                    const isEditing = editingState.requirements === index && type === 'requirements';
                    const isSelected = isSelectable && selectedDependencies.includes(item);

                    if (isEditing) {
                        return <EditableField key={index} value={item} onSave={(newValue) => { handleRequirementSave(index, newValue); setEditingState(prev => ({ ...prev, requirements: null })); }} isEditing={true} setIsEditing={() => setEditingState(prev => ({ ...prev, requirements: null }))} placeholder="Describe el requisito..." rows={2} />
                    }

                    return (
                        <div key={index} className={`flex items-start gap-3 p-2 rounded-md cursor-pointer transition-colors duration-200 ${isSelected ? 'bg-steam-accent/20 border border-steam-accent' : 'hover:bg-steam-blue-light'}`} onClick={() => {
                            if (type === 'requirements') setEditingState(prev => ({ ...prev, requirements: index }));
                            if (isSelectable) handleToggleDependency(item);
                        }}>
                            {React.createElement(icon, { className: `w-5 h-5 mt-0.5 flex-shrink-0 ${isSelected ? 'text-steam-accent' : 'text-steam-text-muted'}` })}
                            <p className={`text-sm ${isSelected ? 'font-semibold text-steam-accent' : 'text-steam-text'}`}>{item}</p>
                        </div>
                    );
                })}
                <button className="flex items-center gap-2 p-2 text-sm text-steam-text-muted hover:text-steam-accent w-full rounded-md hover:bg-steam-accent/10 transition-colors">
                    <Plus size={16} /> Añadir
                </button>
            </div>
        );
    };

    const SelectableHeaderTag = ({ text, tagName }) => {
        const isActive = activeHeaderTags.includes(tagName);
        return (
            <button onClick={() => handleToggleHeaderTag(tagName)} className={`px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 ${isActive ? 'bg-steam-accent text-white shadow-sm' : 'bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark'}`}>
                {text}
            </button>
        );
    };

    const ImpactPill = ({ text }) => {
        if (!text) return null;
        const styles = { ALTO: 'bg-red-100 text-red-800', MEDIO: 'bg-amber-100 text-amber-800', BAJO: 'bg-green-100 text-green-800' };
        const textUpper = text.toUpperCase();
        return (
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full font-semibold text-sm ${styles[textUpper]}`}>
                {text}
            </div>
        );
    };

    if (!editableData) {
        return (
            <div className="bg-steam-blue rounded-xl shadow-md border border-steam-blue-light h-full flex flex-col justify-center items-center text-center p-6">
                <Layers size={48} className="text-steam-text-muted mb-4" />
                <h3 className="text-xl font-bold text-steam-text">Selecciona un elemento</h3>
                <p className="text-steam-text-muted">Elige un ítem del panel de Impactos para ver sus detalles.</p>
            </div>
        );
    }

    return (
        <div className="bg-steam-blue rounded-xl shadow-md border border-steam-blue-light h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-steam-blue-light">
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-2xl font-bold text-steam-text">{editableData.title}</h2>
                    <div className="flex items-center gap-2">
                        {editableData.impactLevel === 'ALTO' && 
                            <Sparkles 
                                onClick={onSparklesClick}
                            />
                        }
                        <ImpactPill text={editableData.impactLevel} />
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <SelectableHeaderTag text={editableData.changeType} tagName="changeType" />
                    {editableData.effort && <SelectableHeaderTag text={`Esfuerzo: ${editableData.effort}`} tagName="effort" />}
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-grow overflow-y-auto bg-steam-blue">
                <DetailAccordionSection title="Información General" isOpen={openSection === 'general'} onToggle={() => handleToggleSection('general')} onSparklesClick={onSparklesClick}>
                    <div>
                        <label className="text-sm font-semibold text-steam-text-muted">Descripción Funcional</label>
                        <EditableField
                            value={editableData.description}
                            onSave={(newValue) => handleFieldSave('description', newValue)}
                            isEditing={editingState.description}
                            setIsEditing={(isEditing) => setEditingState(prev => ({ ...prev, description: isEditing }))}
                            placeholder="Añade una descripción funcional..."
                        />
                    </div>
                </DetailAccordionSection>

                <DetailAccordionSection title="Requisitos Funcionales" isOpen={openSection === 'reqs'} onToggle={() => handleToggleSection('reqs')} onSparklesClick={onSparklesClick}>
                    {renderEditableList('requirements', editableData.requirements, ClipboardList)}
                </DetailAccordionSection>

                <DetailAccordionSection title="Dependencias" isOpen={openSection === 'deps'} onToggle={() => handleToggleSection('deps')} onSparklesClick={onSparklesClick}>
                    <div className="space-y-4">
                        {renderEditableList('impacts', editableData.dependencies?.impacts, ArrowUpRight, true)}
                        {renderEditableList('dependsOn', editableData.dependencies?.dependsOn, ArrowDownLeft, true)}
                    </div>
                </DetailAccordionSection>

                <DetailAccordionSection title="Documentación" isOpen={openSection === 'refs'} onToggle={() => handleToggleSection('refs')} onSparklesClick={onSparklesClick}>
                    <div className="flex flex-wrap gap-2">
                        {(editableData.references || []).map((ref, index) => (
                            <a key={index} href={ref.url} className="inline-flex items-center px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md font-medium text-sm hover:bg-gray-300 hover:text-blue-600 transition-colors">
                                <Link size={14} className="mr-2" /> {ref.text}
                            </a>
                        ))}
                        <button className="inline-flex items-center justify-center w-8 h-8 bg-gray-200 text-gray-600 rounded-full hover:bg-steam-accent hover:text-white transition-colors">
                            <Plus size={16} />
                        </button>
                    </div>
                </DetailAccordionSection>
            </div>
            {/* Footer */}
            <div className="p-4 border-t border-steam-blue-light bg-steam-blue flex justify-end gap-3">
                <button className="px-4 py-2 rounded-md bg-steam-blue-light text-steam-text font-semibold hover:bg-steam-blue-dark transition-colors">Cancelar</button>
                <button className="px-4 py-2 rounded-md bg-steam-blue-dark text-steam-text font-semibold hover:bg-steam-blue-light transition-colors">Enviar a Revisión</button>
                <button className="px-4 py-2 rounded-md bg-steam-accent text-white font-semibold hover:bg-steam-accent-dark transition-colors">Guardar</button>
            </div>
        </div>
    );
};

// --- MAIN APP COMPONENT ---
export default function AIP({ onVerticalTabChange }) {
    // Este componente no tiene navegación vertical interna
    // pero puede comunicar estados si es necesario
    useEffect(() => {
        // Resetear el tab vertical cuando se monta este componente
        if (onVerticalTabChange) {
            onVerticalTabChange(null);
        }
    }, [onVerticalTabChange]);
    const [selectedItem, setSelectedItem] = useState({ id: 'mod-payments', category: 'modules' });
    const [showModal, setShowModal] = useState(false);

    const handleSelectionChange = (category, item) => {
        setSelectedItem(prev => (prev.id === item.id ? { id: null, category: null } : { id: item.id, category: category }));
    };

    const handleShowModal = () => {
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
    };

    return (
        <div className="bg-steam-blue-dark max-h-full pt-2 px-2 font-sans">
            <div>
                <header className="mb-6">
                    <h1 className="text-2xl font-bold text-steam-text">Análisis de Impacto de la Iniciativa</h1>
                </header>
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ height: 'calc(100vh - 120px)' }}>
                    <div className="lg:col-span-1">
                        <FilterPanel
                            selectedItem={selectedItem}
                            handleSelectionChange={handleSelectionChange}
                            onSparklesClick={handleShowModal}
                        />
                    </div>
                    <div className="lg:col-span-2">
                        <DetailPanel selectedItem={selectedItem} onSparklesClick={handleShowModal} />
                    </div>
                </main>
            </div>
            
            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <div className="flex justify-center w-full">
                        <ModalIa onClose={handleCloseModal} />
                    </div>
                </div>
            )}
        </div>
    );
}
