import React, { useState, useMemo } from 'react';
import { 
    ArrowRight, ChevronDown, Info, Building, Package, 
    Edit, FileText, Sparkles 
} from 'lucide-react';
import { 
    ideaDomains, productData, companies, colorMap, justificationTemplates 
} from './data';
import { 
    FormInput, FormTextarea, JustificationFields, useEditableField 
} from './shared';

function IdeaRegistrationForm() {
    const [currentStep, setCurrentStep] = useState(1);
    const { value: title, setValue: setTitle, handleKeyDown: titleKeyDown, handleFocus: titleFocus } = useEditableField('');
    const { value: summary, setValue: setSummary, handleKeyDown: summaryKeyDown, handleFocus: summaryFocus } = useEditableField('');
    const [selectedOrigin, setSelectedOrigin] = useState(null);
    const [expandedDomain, setExpandedDomain] = useState(null);
    const [selectedCompany, setSelectedCompany] = useState(null);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [justificationData, setJustificationData] = useState({});

    const handleSelectOrigin = (domain, type) => {
        const newOrigin = { 
            domain: domain.domain, 
            type: type.title, 
            color: domain.color, 
            icon: domain.icon, 
            description: type.description, 
            justificationType: type.justificationType 
        };
        setSelectedOrigin(selectedOrigin?.type === type.title ? null : newOrigin);
        setJustificationData({});
    };

    const handleSelectCompany = (company) => { 
        setSelectedCompany(selectedCompany === company ? null : company); 
        setSelectedProducts([]); 
    };

    const handleSelectProduct = (product) => { 
        setSelectedProducts(prev => prev.includes(product) ? prev.filter(p => p !== product) : [...prev, product]); 
    };

    const toggleDomain = (domainName) => { 
        setExpandedDomain(expandedDomain === domainName ? null : domainName); 
    };

    const handleJustificationChange = (e) => {
        setJustificationData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const isStep1ContinueEnabled = selectedProducts.length > 0 && title && summary && selectedOrigin;

    const isStep2ContinueEnabled = useMemo(() => {
        if (!selectedOrigin) return false;
        const template = justificationTemplates[selectedOrigin.justificationType];
        if (!template || template.fields.length === 0) return true;
        return template.fields.every(field => {
            const value = justificationData[field.id];
            return Array.isArray(value) ? value.length > 0 : value && String(value).trim() !== '';
        });
    }, [selectedOrigin, justificationData]);

    const goToNextStep = (step) => {
        if (step === 2 && isStep1ContinueEnabled) setCurrentStep(2);
    };

    const editStep = (step) => { setCurrentStep(step); };

    return (
        <div className="w-full bg-steam-blue-dark font-sans">
            <div className="mx-auto p-4 sm:p-2 lg:p-4">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-steam-text">Registrar Nueva Idea</h1>
                    <p className="text-sm text-steam-text-muted mt-1">Sigue los pasos para describir y justificar tu iniciativa.</p>
                </header>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Columna izquierda - Formulario */}
                    <div className="space-y-4">
                        {/* Step 1 */}
                        <div className={`transition-all duration-500 ease-in-out ${currentStep === 1 ? 'max-h-[1200px] opacity-100' : 'max-h-24 opacity-80'}`}>
                            {currentStep > 1 ? (
                                <div className="bg-steam-blue p-4 rounded-xl shadow-md border border-steam-blue-light flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-steam-accent text-white rounded-full w-8 h-8 shrink-0 flex items-center justify-center font-bold">1</div>
                                        <div>
                                            <span className="text-xs font-semibold text-steam-text-muted">Título</span>
                                            <h2 className="text-lg font-bold text-steam-text truncate">{title || "Describe tu Idea"}</h2>
                                        </div>
                                    </div>
                                    <button onClick={() => editStep(1)} className="text-steam-text-muted hover:text-steam-accent ml-4">
                                        <Edit size={18} />
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-steam-blue p-6 rounded-xl shadow-md border-l-4 border-steam-accent">
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-start">
                                            <h2 className="text-lg font-bold text-steam-text flex items-center gap-3">
                                                <div className="bg-steam-accent text-white rounded-full w-8 h-8 shrink-0 flex items-center justify-center font-bold">1</div>
                                                Registra tu idea
                                            </h2>
                                            <button className="text-steam-text-muted hover:text-steam-accent transition-colors duration-300" title="Asistencia IA">
                                                <Sparkles size={20} />
                                            </button>
                                        </div>
                                        
                                        <FormInput 
                                            id="title" 
                                            label="Título" 
                                            placeholder="Ej: Optimización del Flujo de Pago" 
                                            icon={FileText} 
                                            value={title} 
                                            onChange={(e) => setTitle(e.target.value)} 
                                            onKeyDown={titleKeyDown} 
                                            onFocus={titleFocus} 
                                        />
                                        
                                        <FormTextarea 
                                            id="summary" 
                                            label="Resumen Ejecutivo" 
                                            placeholder="Describe la idea en 1-2 frases." 
                                            icon={FileText} 
                                            value={summary} 
                                            onChange={(e) => setSummary(e.target.value)} 
                                            onKeyDown={summaryKeyDown} 
                                            onFocus={summaryFocus} 
                                        />
                                        
                                        <hr className="border-steam-blue-light" />
                                        
                                        <div>
                                            <h2 className="text-lg font-bold text-steam-text">Origen de la idea</h2>
                                            <div className="mt-2 flex flex-wrap gap-2 min-h-[40px]">
                                                {selectedOrigin ? (
                                                    <div className={`flex items-center gap-2 text-xs font-semibold rounded-full px-3 py-1 ${colorMap[selectedOrigin.color].bg} ${colorMap[selectedOrigin.color].text}`}>
                                                        <span>{selectedOrigin.type}</span>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center gap-2 text-sm text-steam-text-muted bg-steam-blue-light rounded-lg p-3 w-full">
                                                        <Info size={16} />
                                                        <span>Usa el panel de la derecha para clasificar.</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        
                                        {selectedOrigin && (
                                            <div className="space-y-6 pt-4 border-t border-dashed border-steam-blue-light">
                                                <div>
                                                    <h3 className="text-md font-bold text-steam-text flex items-center gap-2">
                                                        <Building size={18} /> Empresa
                                                    </h3>
                                                    <div className="flex flex-wrap gap-2 mt-2">
                                                        {companies.map(company => (
                                                            <button 
                                                                key={company} 
                                                                type="button" 
                                                                onClick={() => handleSelectCompany(company)} 
                                                                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                                                                    selectedCompany === company 
                                                                        ? 'bg-steam-accent text-white shadow' 
                                                                        : 'bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark'
                                                                }`}
                                                            >
                                                                {company}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                                
                                                {selectedCompany && (
                                                    <div>
                                                        <h3 className="text-md font-bold text-steam-text flex items-center gap-2">
                                                            <Package size={18} /> Producto(s)
                                                        </h3>
                                                        <div className="flex flex-wrap gap-2 mt-2">
                                                            {productData[selectedCompany].map(product => (
                                                                <button 
                                                                    key={product} 
                                                                    type="button" 
                                                                    onClick={() => handleSelectProduct(product)} 
                                                                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                                                                        selectedProducts.includes(product) 
                                                                            ? 'bg-steam-accent text-white shadow' 
                                                                            : 'bg-steam-blue-light text-steam-text hover:bg-steam-blue-dark'
                                                                    }`}
                                                                >
                                                                    {product}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="flex justify-end mt-6">
                                        <button 
                                            disabled={!isStep1ContinueEnabled} 
                                            onClick={() => goToNextStep(2)} 
                                            className={`text-white rounded-full p-3 shadow-lg transition-colors duration-300 ${
                                                isStep1ContinueEnabled 
                                                    ? 'bg-steam-accent hover:bg-steam-accent-dark' 
                                                    : 'bg-gray-300 cursor-not-allowed'
                                            }`} 
                                            title="Continuar"
                                        >
                                            <ArrowRight size={24} />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        {/* Step 2 */}
                        <div className={`transition-all duration-500 ease-in-out ${currentStep === 2 ? 'max-h-[1000px] opacity-100' : 'max-h-20 opacity-80'}`}>
                            <div className="bg-steam-blue p-6 rounded-xl shadow-md border border-steam-blue-light">
                                <h2 className="text-lg font-bold text-steam-text flex items-center gap-3">
                                    <div className={`rounded-full w-8 h-8 shrink-0 flex items-center justify-center font-bold ${
                                        currentStep === 2 ? 'bg-steam-accent text-white' : 'bg-steam-blue-light text-steam-text'
                                    }`}>
                                        2
                                    </div>
                                    Justificación de la Idea
                                </h2>
                                
                                {currentStep === 2 && (
                                    <>
                                        <div className="mt-6">
                                            <JustificationFields 
                                                type={selectedOrigin?.justificationType} 
                                                data={justificationData} 
                                                onChange={handleJustificationChange} 
                                            />
                                        </div>
                                        <div className="flex justify-end mt-6">
                                            <button 
                                                disabled={!isStep2ContinueEnabled} 
                                                className={`text-white rounded-full p-3 shadow-lg transition-colors duration-300 ${
                                                    isStep2ContinueEnabled 
                                                        ? 'bg-steam-accent hover:bg-steam-accent-dark' 
                                                        : 'bg-gray-300 cursor-not-allowed'
                                                }`} 
                                                title="Finalizar Registro"
                                            >
                                                <ArrowRight size={24} />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* Columna derecha - Dominios */}
                    <div className="space-y-4">
                        <div className={`transition-all duration-800 ease-in-out ${currentStep === 1 ? 'opacity-100 visible' : 'opacity-0 invisible h-0'}`}>
                            {ideaDomains.map((domain) => (
                                <div key={domain.domain} className="bg-steam-blue rounded-lg shadow-sm border border-steam-blue-light overflow-hidden">
                                    <button 
                                        type="button" 
                                        onClick={() => toggleDomain(domain.domain)} 
                                        className="w-full flex justify-between items-center p-4 text-left group hover:bg-steam-blue-light transition-colors duration-200"
                                    >
                                        <div className="flex items-center gap-4">
                                            <domain.icon 
                                                className={`w-6 h-6 transition-colors duration-200 ${
                                                    selectedOrigin?.domain === domain.domain 
                                                        ? 'text-steam-accent' 
                                                        : 'text-steam-text-muted group-hover:text-steam-accent'
                                                }`} 
                                                strokeWidth={2} 
                                            />
                                            <div>
                                                <p className="font-bold text-steam-text">{domain.domain}</p>
                                                <p className="text-xs text-steam-text-muted">{domain.description}</p>
                                            </div>
                                        </div>
                                        <ChevronDown className={`w-5 h-5 text-steam-text-muted transition-transform duration-300 ${
                                            expandedDomain === domain.domain ? 'rotate-180' : ''
                                        }`} />
                                    </button>
                                    
                                    <div className={`transition-[max-height,opacity] duration-800 ease-in-out overflow-hidden ${
                                        expandedDomain === domain.domain ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}>
                                        <div className="p-4 border-t border-steam-blue-light">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                {domain.types.map((type) => (
                                                    <button 
                                                        type="button" 
                                                        key={type.title} 
                                                        onClick={() => handleSelectOrigin(domain, type)} 
                                                        className={`p-3 text-left rounded-md text-sm transition-all duration-200 ${
                                                            selectedOrigin?.type === type.title 
                                                                ? 'bg-steam-accent/20 text-steam-accent font-semibold ring-2 ring-offset-1 border-steam-accent' 
                                                                : 'hover:bg-steam-blue-light hover:scale-[1.02] text-steam-text'
                                                        }`}
                                                    >
                                                        <p className="font-semibold">{type.title}</p>
                                                        <p className={`text-xs ${
                                                            selectedOrigin?.type === type.title ? 'text-steam-accent' : 'text-steam-text-muted'
                                                        }`}>
                                                            {type.description}
                                                        </p>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        {currentStep > 1 && selectedOrigin && (
                            <div className="bg-steam-blue rounded-lg shadow-sm border border-steam-blue-light p-4">
                                <div className="flex items-center gap-4">
                                    <selectedOrigin.icon className="w-8 h-8 text-steam-accent" strokeWidth={2} />
                                    <div>
                                        <p className="font-bold text-steam-text">{selectedOrigin.type}</p>
                                        <p className="text-xs text-steam-text-muted">{selectedOrigin.description}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default IdeaRegistrationForm;
