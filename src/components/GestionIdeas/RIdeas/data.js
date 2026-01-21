import {
    Globe, Briefcase, Puzzle, Code, Rocket,
    FileText, Calendar, AlertTriangle, Users, Link as LinkIcon,
    BarChart3, DollarSign, Wrench, Shield, Target, Sparkles
} from 'lucide-react';

// Estilos de UI
export const styles = {
    button: {
        base: 'relative flex items-center justify-center rounded-lg transition-all duration-300 ease-in-out',
        inactive: 'w-11 h-11 bg-gray-200 text-gray-700 hover:bg-gray-300',
        active: 'w-12 h-12 bg-steam-accent text-white shadow-xl transform scale-110',
        focus: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-steam-accent',
    },
    tooltip: {
        container: 'absolute right-14 bg-gray-800 text-white text-xs px-3 py-2 rounded-md whitespace-nowrap z-30 shadow-lg',
        arrow: 'absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-gray-800 rotate-45',
    },
    panel: {
        main: 'w-full max-h-full bg-white rounded-xl flex',
    },
    typography: {
        h1: 'text-2xl font-bold text-gray-800',
        p: 'text-sm text-gray-600',
    }
};

// Dominios de ideas
export const ideaDomains = [
    {
        domain: "Origen Externo",
        description: "Impulsos generados por el entorno.",
        icon: Globe,
        color: "blue",
        types: [
            { title: "Mandato Regulatorio/Legal", description: "Impuesto por leyes o normativas.", justificationType: 'Mandate' },
            { title: "Necesidad Explícita de Cliente", description: "Solicitud directa y formal de un cliente.", justificationType: 'CustomerNeed' },
            { title: "Feedback Agregado de Clientes", description: "Patrones identificados desde retroalimentación.", justificationType: 'Feedback' },
            { title: "Análisis Competitivo", description: "Reacción a acciones de un competidor.", justificationType: 'Generic' },
            { title: "Tendencia de Mercado", description: "Adaptación a un cambio en el sector.", justificationType: 'Generic' },
            { title: "Requerimiento de Partner/Alianza", description: "Un socio comercial requiere un cambio.", justificationType: 'Mandate' },
        ],
    },
    {
        domain: "Origen Interno - Negocio",
        description: "Iniciativas 'top-down' de la estrategia.",
        icon: Briefcase,
        color: "green",
        types: [
            { title: "Iniciativa Estratégica Corporativa", description: "Derivada directamente de los OKRs.", justificationType: 'BusinessValue' },
            { title: "Expansión de Negocio", description: "Para entrar a nuevos mercados.", justificationType: 'BusinessValue' },
            { title: "Iniciativa de Marketing y Ventas", description: "Para apoyar una campaña o facilitar ventas.", justificationType: 'BusinessValue' },
            { title: "Optimización de Eficiencia Operativa", description: "Para reducir costos o automatizar tareas.", justificationType: 'BusinessValue' },
            { title: "Generación de Nuevos Ingresos", description: "Para crear una nueva fuente de ingresos.", justificationType: 'BusinessValue' },
        ],
    },
    {
        domain: "Origen Interno - Producto",
        description: "Ideas 'bottom-up' del uso del producto.",
        icon: Puzzle,
        color: "yellow",
        types: [
            { title: "Corrección de Problema (Bug)", description: "Solucionar un comportamiento incorrecto.", justificationType: 'Problem' },
            { title: "Mejora Funcional Incremental", description: "Añadir o mejorar una funcionalidad.", justificationType: 'Generic' },
            { title: "Mejora de Experiencia de Usuario (UX)", description: "Rediseñar un flujo para hacerlo intuitivo.", justificationType: 'Generic' },
            { title: "Análisis de Datos de Uso", description: "Hipótesis generada desde datos.", justificationType: 'Generic' },
            { title: "Feedback de Equipos Internos", description: "Ideas de equipos en contacto con clientes.", justificationType: 'Feedback' },
        ],
    },
    {
        domain: "Origen Interno - Tecnología",
        description: "Iniciativas para la salud de la plataforma.",
        icon: Code,
        color: "gray",
        types: [
            { title: "Pago de Deuda Técnica", description: "Refactorizar para mejorar mantenibilidad.", justificationType: 'Technical' },
            { title: "Modernización de Plataforma", description: "Migrar a tecnologías más modernas.", justificationType: 'Technical' },
            { title: "Mejora de Arquitectura/Escalabilidad", description: "Para soportar un mayor volumen.", justificationType: 'Technical' },
            { title: "Mejora de Seguridad", description: "Fortalecer proactivamente las defensas.", justificationType: 'Technical' },
            { title: "Optimización de Infraestructura/DevOps", description: "Mejorar herramientas y procesos.", justificationType: 'Technical' },
        ],
    },
    {
        domain: "Origen Futuro",
        description: "Ideas de alto riesgo y exploración.",
        icon: Rocket,
        color: "purple",
        types: [
            { title: "Investigación y Desarrollo (I+D)", description: "Investigar una nueva tecnología.", justificationType: 'Generic' },
            { title: "Prueba de Concepto (PoC)", description: "Construir un prototipo para validar hipótesis.", justificationType: 'Generic' },
            { title: "Innovación Disruptiva (Moonshot)", description: "Ideas audaces que transforman el negocio.", justificationType: 'Generic' },
        ],
    },
];

// Datos de productos
export const productData = { 
    Alignet: ["ACS", "3DS", "VPayment", "TransactionKey", "Flotas"], 
    Bizlinks: ["PSE", "OSE", "RecepcionFE"], 
    Organizacion: ["Digitalizacion", "Procesos", "SDLC"] 
};

export const companies = Object.keys(productData);

// Mapa de colores
export const colorMap = { 
    blue: { border: 'border-blue-500', bg: 'bg-blue-100', text: 'text-blue-800' }, 
    green: { border: 'border-green-500', bg: 'bg-green-100', text: 'text-green-800' }, 
    yellow: { border: 'border-yellow-500', bg: 'bg-yellow-100', text: 'text-yellow-800' }, 
    gray: { border: 'border-gray-500', bg: 'bg-gray-100', text: 'text-gray-800' }, 
    purple: { border: 'border-purple-500', bg: 'bg-purple-100', text: 'text-purple-800' } 
};

// Templates de justificación
export const justificationTemplates = {
    Mandate: { 
        fields: [
            { id: 'mandateSource', label: 'Fuente del Mandato', placeholder: 'Ej: Ley N°, Circular del Banco Central', icon: LinkIcon, type: 'text' }, 
            { id: 'mandateDeadline', label: 'Fecha Límite de Cumplimiento', placeholder: 'dd/mm/yyyy', icon: Calendar, type: 'date' }, 
            { id: 'mandateConsequences', label: 'Consecuencias del No Cumplimiento', icon: AlertTriangle, type: 'multiselect', options: ['Multas Económicas', 'Riesgo Legal', 'Suspensión de Operaciones', 'Impacto Reputacional'] }
        ] 
    },
    CustomerNeed: { 
        fields: [
            { id: 'customerName', label: 'Cliente Solicitante', placeholder: 'Nombre del cliente y contacto', icon: Users, type: 'text' }, 
            { id: 'customerNeed', label: 'Problema o Necesidad del Cliente', placeholder: 'Descripción con las palabras del cliente', icon: FileText, type: 'textarea' }, 
            { id: 'customerImpact', label: 'Impacto de No Hacerlo', placeholder: 'Ej: Riesgo para la relación comercial', icon: AlertTriangle, type: 'text' }
        ] 
    },
    Feedback: { 
        fields: [
            { id: 'feedbackPattern', label: 'Patrón Identificado', placeholder: 'Resumen del problema o sugerencia', icon: FileText, type: 'textarea' }, 
            { id: 'feedbackEvidence', label: 'Fuentes de Evidencia', placeholder: 'Enlaces a tickets, encuestas, etc.', icon: LinkIcon, type: 'text' }, 
            { id: 'feedbackVolume', label: 'Volumen de Impacto', placeholder: 'Número de clientes o usuarios afectados', icon: Users, type: 'text' }
        ] 
    },
    BusinessValue: { 
        fields: [
            { id: 'businessObjective', label: 'Objetivo Estratégico (OKR)', placeholder: '¿A qué objetivo de la compañía contribuye?', icon: Target, type: 'text' }, 
            { id: 'businessKpi', label: 'Métrica Clave (KPI) a Impactar', placeholder: 'Ej: Aumentar la Tasa de Retención', icon: BarChart3, type: 'text' }, 
            { id: 'businessRevenue', label: 'Proyección de Ingresos / Ahorro', placeholder: 'Estimación cuantitativa del beneficio', icon: DollarSign, type: 'text' }
        ] 
    },
    Problem: { 
        fields: [
            { id: 'problemDescription', label: 'Descripción del Problema', placeholder: 'Comportamiento actual vs. esperado', icon: FileText, type: 'textarea' }, 
            { id: 'problemReproduce', label: 'Pasos para Reproducirlo', placeholder: 'Guía para que un dev pueda ver el error', icon: Wrench, type: 'textarea' }, 
            { id: 'problemImpact', label: 'Impacto en el Usuario', placeholder: 'Ej: Bloqueante, molesto, menor', icon: AlertTriangle, type: 'text' }
        ] 
    },
    Technical: { 
        fields: [
            { id: 'techLocation', label: 'Ubicación del Problema', placeholder: '¿En qué parte del código o sistema reside?', icon: Code, type: 'text' }, 
            { id: 'techRisk', label: 'Riesgo Técnico', placeholder: 'Ej: Lentitud, riesgo de fallos', icon: Shield, type: 'textarea' }, 
            { id: 'techBenefit', label: 'Beneficio a Futuro', placeholder: '¿Qué se podrá hacer más rápido o seguro?', icon: Sparkles, type: 'textarea' }
        ] 
    },
    Generic: { fields: [] }
};

// Estado inicial para ScopeDefinitionForm
export const initialScopeState = {
    included: {
        active: [
            { id: crypto.randomUUID(), text: 'Autenticación de usuarios con correo y contraseña.' },
            { id: crypto.randomUUID(), text: 'Dashboard principal con métricas clave.' },
        ],
        trash: [{ id: crypto.randomUUID(), text: 'Página de perfil de usuario.' }],
    },
    excluded: {
        active: [
            { id: crypto.randomUUID(), text: 'Integración con redes sociales (Facebook, Google).' },
            { id: crypto.randomUUID(), text: 'Módulo de e-commerce.' },
        ],
        trash: [],
    },
    editingItem: null,
    aiModal: { isOpen: false, mode: null, item: null },
    animating: {
        toTrash: null,
        purging: null,
        restoring: null,
        enteringTrash: null,
    }
};
