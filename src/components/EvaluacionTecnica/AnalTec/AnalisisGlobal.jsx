import React, { useState } from 'react';
import { 
    Globe, Activity, Layers, Link, GitBranch,
    ThumbsUp, ThumbsDown, RefreshCw, Sparkles,
    Blocks, Cable, Database, ShieldCheck, Zap, BarChart3
} from 'lucide-react';
import { impactStyles, legendItems } from './data';
import { ApplicationPill, EditableDescription, Legends } from './shared';
import { AsistenteIaModal } from './AsistenteIaModal';

function AnalisisGlobal() {
    const [diagnostico, setDiagnostico] = useState(
        `El sistema requiere la integración de una nueva pasarela de pagos (Stripe), lo que impacta directamente en el flujo de checkout. Las pruebas de carga iniciales indican que la arquitectura actual podría no soportar picos de más de 5,000 usuarios concurrentes sin degradación del servicio, sugiriendo la necesidad de un escalado horizontal. Adicionalmente, se ha identificado que la implementación de OAuth 2.0 en la capa de autenticación presenta vulnerabilidades potenciales que deben ser auditadas y corregidas.`
    );
    const [applications, setApplications] = useState([
        { key: "checkout", label: "checkout-service", text: "Impacto crítico. Requiere una refactorización mayor para desacoplar la lógica de pago existente y crear una interfaz agnóstica que permita la integración de múltiples pasarelas. Se debe modificar el modelo de datos para almacenar identificadores de transacción de Stripe y actualizar todos los endpoints relacionados con la confirmación y reembolso de pagos.", impact: "alto", icon: Blocks },
        { key: "payment-gw", label: "payment-gateway-api", text: "Se debe desarrollar un nuevo módulo para encapsular el SDK de Stripe. Esto incluye la implementación de métodos para crear, confirmar y cancelar pagos, así como la gestión de webhooks para notificaciones asíncronas. La seguridad es primordial, asegurando que las claves de API se gestionen a través de AWS Secrets Manager.", impact: "medio", icon: Cable },
        { key: "user-db", label: "users-db", text: "Se necesita añadir una nueva tabla para asociar los clientes de Stripe con los usuarios del sistema. Se debe evaluar el impacto en el rendimiento de las consultas existentes y considerar la creación de nuevos índices para optimizar el acceso a los datos de pago.", impact: "medio", icon: Database },
        { key: "auth-service", label: "auth-service", text: "El flujo de autenticación debe ser auditado para corregir posibles vulnerabilidades en la implementación de 'refresh tokens'. Aunque no está directamente relacionado con la pasarela de pago, es una tarea de alta prioridad que debe abordarse en paralelo.", impact: "alto", icon: ShieldCheck },
        { key: "notification-lambda", label: "notification-lambda", text: "Se requiere una modificación menor para añadir un nuevo tipo de evento que notifique al usuario cuando un pago a través de Stripe ha sido procesado exitosamente. No se anticipan cambios en la lógica principal.", impact: "bajo", icon: Zap },
        { key: "analytics-pipeline", label: "analytics-pipeline", text: "El pipeline de datos debe ser actualizado para ingestar los nuevos eventos de transacción de Stripe. Esto permitirá que el equipo de negocio genere reportes de ventas precisos y monitoree el rendimiento de la nueva pasarela.", impact: "medio", icon: BarChart3 },
    ]);
    const [dependencies, setDependencies] = useState([
        { key: "oauth", label: "Autenticación OAuth 2.0", text: "Crítico para la seguridad del usuario. Una falla aquí compromete todo el sistema. Requiere monitoreo constante y auditorías de seguridad periódicas.", impact: "alto", type: "Externa" },
        { key: "tokenization", label: "Sistema de tokenización de tarjetas", text: "Componente esencial para el cumplimiento de PCI-DSS. Su correcta operación es vital para procesar pagos de forma segura.", impact: "alto", type: "Externa" },
        { key: "stripe-sdk", label: "SDK de Stripe", text: "Dependencia directa para la nueva pasarela de pagos. Cambios en su API pueden requerir actualizaciones en nuestro 'payment-gateway-api'.", impact: "medio", type: "Externa" },
        { key: "aws-sdk", label: "SDK de AWS", text: "Utilizado para la gestión de secretos (Secrets Manager) y otros servicios. Es una dependencia estable pero fundamental para la infraestructura.", impact: "bajo", type: "Interna" },
    ]);

    const [activeAppKey, setActiveAppKey] = useState("checkout");
    const [selectedDependencyKey, setSelectedDependencyKey] = useState(null);
    const [isIaModalOpen, setIsIaModalOpen] = useState(false);
    const [modalContext, setModalContext] = useState({});

    const activeApp = applications.find((app) => app.key === activeAppKey);
    const activeDependency = dependencies.find((dep) => dep.key === selectedDependencyKey);

    const handleSaveAppText = (newText) => {
        setApplications(prevApps => prevApps.map(app => app.key === activeAppKey ? { ...app, text: newText } : app));
    };

    const handleSaveDependencyText = (newText) => {
        setDependencies(prevDeps => prevDeps.map(dep => dep.key === selectedDependencyKey ? { ...dep, text: newText } : dep));
    };

    const toggleDependencyImpact = (key) => {
        setDependencies((prevDeps) =>
            prevDeps.map((dep) => {
                if (dep.key !== key) return dep;
                const impacts = ["bajo", "medio", "alto"];
                const currentIdx = impacts.indexOf(dep.impact);
                const nextIdx = (currentIdx + 1) % impacts.length;
                return { ...dep, impact: impacts[nextIdx] };
            })
        );
    };

    const handleOpenIaModal = (contextType, data) => {
        let context = {};
        const genericSuggestions = [
            "Resume el impacto en 50 palabras.",
            "Explica el impacto en un tono más técnico.",
            "¿Cuál es el riesgo principal asociado?",
        ];

        switch (contextType) {
            case 'app':
                context = {
                    title: `Análisis de Impacto: ${data.label}`,
                    suggestions: [`¿Cómo afecta ${data.label} al rendimiento?`, `Genera 3 casos de prueba para ${data.label}.`, ...genericSuggestions.slice(2)],
                    onApply: (action, text) => {
                        if (action === 'reemplazar') handleSaveAppText(text);
                        if (action === 'añadir') handleSaveAppText(`${data.text}\n\n${text}`);
                    }
                };
                break;
            case 'dependency':
                context = {
                    title: `Análisis de Impacto: ${data.label}`,
                    suggestions: [`Define la dependencia con ${data.label}.`, `¿Qué sistemas consumen ${data.label}?`, ...genericSuggestions.slice(2)],
                    onApply: (action, text) => {
                        const newText = action === 'reemplazar' ? text : `${data.text}\n\n${text}`;
                        setDependencies(prevDeps => prevDeps.map(dep => dep.key === data.key ? { ...dep, text: newText } : dep));
                    }
                };
                break;
            default:
                context = {
                    title: 'Análisis de Impacto: Diagnóstico General',
                    suggestions: genericSuggestions,
                    onApply: (action, text) => {
                        if (action === 'reemplazar') setDiagnostico(text);
                        if (action === 'añadir') setDiagnostico(prev => `${prev}\n\n${text}`);
                    }
                };
        }
        setModalContext(context);
        setIsIaModalOpen(true);
    };

    return (
        <>
            <div className="w-full h-full bg-steam-blue-dark font-sans text-steam-text">
                <div className="py-2">
                    <header className="mb-8 flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-steam-text flex items-center gap-3">
                            <Globe size={28} className="text-steam-accent" />
                            Análisis General de Impacto
                        </h1>
                    </header>

                    <main className="flex flex-col gap-8">
                        {/* Diagnóstico Técnico General */}
                        <div className="w-full">
                            <div className="bg-steam-blue rounded-xl shadow-md border-l border-b border-steam-blue-light p-6">
                                <div className="flex items-center justify-between border-b border-steam-blue-light pb-3 mb-4">
                                    <div className="flex items-center gap-3">
                                        <Activity size={20} className="text-steam-accent" />
                                        <h2 className="text-lg font-bold text-steam-text">Diagnóstico Técnico General</h2>
                                    </div>
                                    <button onClick={() => handleOpenIaModal('global')} aria-label="Abrir asistente de IA">
                                        <Sparkles size={20} className="text-steam-text-muted cursor-pointer hover:text-steam-accent transition-colors duration-300" />
                                    </button>
                                </div>
                                <EditableDescription initialValue={diagnostico} onSave={setDiagnostico} />
                                <div className="flex gap-4 pt-4 mt-4 border-t border-steam-blue-light">
                                    <button aria-label="Aprobar" className="text-steam-text-muted hover:text-steam-accent rounded-full"><ThumbsUp size={18} /></button>
                                    <button aria-label="Rechazar" className="text-steam-text-muted hover:text-steam-accent rounded-full"><ThumbsDown size={18} /></button>
                                    <button aria-label="Regenerar" className="text-steam-text-muted hover:text-steam-accent rounded-full"><RefreshCw size={18} /></button>
                                </div>
                            </div>
                        </div>

                        {/* Aplicaciones y Dependencias */}
                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Aplicaciones Impactadas */}
                            <div className="w-full lg:w-2/3">
                                <div className="bg-steam-blue rounded-xl shadow-md border-l border-b border-steam-blue-light p-6 h-full flex flex-col">
                                    <div className="grow">
                                        <div className="flex items-center justify-between border-b border-steam-blue-light pb-3 mb-4">
                                            <div className="flex items-center gap-3">
                                                <Layers size={20} className="text-steam-accent" />
                                                <h2 className="text-lg font-bold text-steam-text">Aplicaciones Impactadas</h2>
                                            </div>
                                            <button onClick={() => handleOpenIaModal('app', activeApp)} disabled={!activeApp} className="disabled:opacity-50 disabled:cursor-not-allowed">
                                                <Sparkles size={20} className="text-steam-text-muted cursor-pointer hover:text-steam-accent" />
                                            </button>
                                        </div>
                                        <p className="text-sm text-steam-text-muted mb-4">Seleccione una aplicación para ver su detalle:</p>
                                        <div className="flex flex-wrap gap-x-3 gap-y-3">
                                            {applications.map((app) => (
                                                <ApplicationPill key={app.key} app={app} isActive={activeAppKey === app.key} onClick={() => setActiveAppKey(app.key)} />
                                            ))}
                                        </div>
                                        {activeApp && (
                                            <div className="mt-5 p-4 bg-steam-blue-light rounded-lg border border-steam-blue-light">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="text-sm font-bold text-steam-text flex items-center gap-2">
                                                        <activeApp.icon size={14} className="text-steam-text-muted" />{activeApp.label}
                                                    </h3>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${impactStyles[activeApp.impact]}`}>{activeApp.impact}</span>
                                                </div>
                                                <EditableDescription initialValue={activeApp.text} onSave={handleSaveAppText} textClassName="text-xs" />
                                            </div>
                                        )}
                                    </div>
                                    <Legends items={legendItems} />
                                </div>
                            </div>

                            {/* Dependencias */}
                            <div className="w-full lg:w-1/3">
                                <div className="bg-steam-blue rounded-xl shadow-md border-l border-b border-steam-blue-light p-6 h-full">
                                    <div className="flex items-center justify-between border-b border-steam-blue-light pb-3 mb-4">
                                        <div className="flex items-center gap-3">
                                            <GitBranch size={20} className="text-steam-accent" />
                                            <h2 className="text-lg font-bold text-steam-text">Dependencias</h2>
                                        </div>
                                        <button onClick={() => handleOpenIaModal('dependency', activeDependency)} disabled={!activeDependency} className="disabled:opacity-50 disabled:cursor-not-allowed">
                                            <Sparkles size={20} className="text-steam-text-muted cursor-pointer hover:text-steam-accent" />
                                        </button>
                                    </div>
                                    <ul className="text-sm text-steam-text-muted space-y-2">
                                        {dependencies.map((dep) => (
                                            <li key={dep.key} onClick={() => setSelectedDependencyKey(dep.key)} className={`p-2 rounded-md cursor-pointer ${selectedDependencyKey === dep.key ? 'bg-steam-accent/20' : 'hover:bg-steam-blue-light'}`}>
                                                <div className="flex items-center gap-3">
                                                    <Link size={16} className="text-steam-text-muted shrink-0" />
                                                    <span>{dep.label}</span>
                                                </div>
                                                <div className="flex mt-3">
                                                    <span className="text-xs bg-steam-blue-light text-steam-text px-1.5 py-0.5 rounded-md font-medium">{dep.type}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                    {activeDependency && (
                                        <div className="mt-5 p-4 bg-steam-blue-light rounded-lg border border-steam-blue-light">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-sm font-bold text-steam-text">{activeDependency.label}</h3>
                                                <button
                                                    onClick={() => toggleDependencyImpact(activeDependency.key)}
                                                    className={`px-3 py-1 rounded-full text-xs font-medium shadow-sm ${impactStyles[activeDependency.impact]}`}
                                                >
                                                    {activeDependency.impact}
                                                </button>
                                            </div>
                                            <EditableDescription
                                                initialValue={activeDependency.text}
                                                onSave={handleSaveDependencyText}
                                                textClassName="text-xs"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
            <AsistenteIaModal isOpen={isIaModalOpen} onClose={() => setIsIaModalOpen(false)} context={modalContext} />
        </>
    );
}

export default AnalisisGlobal;
