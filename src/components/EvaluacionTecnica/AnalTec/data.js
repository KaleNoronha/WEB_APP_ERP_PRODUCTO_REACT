import {
    CloudCog, Server, Database, Cable, ShieldCheck, Users,
    Component as LucideComponent, Blocks, Zap, BarChart3
} from 'lucide-react';

// Estilos de botones y UI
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
        main: 'w-full bg-white flex',
        pageContainer: 'w-full flex items-center justify-center font-sans',
    },
    typography: {
        h1: 'text-2xl font-bold text-gray-800',
        p: 'text-sm text-gray-600',
    }
};

// Estilos de impacto
export const impactStyles = {
    alto: "bg-steam-accent text-white",
    medio: "bg-steam-accent/20 text-steam-accent-dark",
    bajo: "bg-gray-100 text-gray-600",
};

// Todas las aplicaciones disponibles
export const initialAllApplications = {
    'auth-lambda': { name: 'auth-lambda', type: 'Lambda', icon: CloudCog },
    'checkout-service': { name: 'checkout-service', type: 'Microservicio', icon: Server },
    'payment-gateway': { name: 'payment-gateway', type: 'Microservicio', icon: Server },
    'user-db': { name: 'user-db', type: 'Base de Datos', icon: Database },
    'frontend-core': { name: 'frontend-core', type: 'Frontend', icon: LucideComponent },
    'api-gateway': { name: 'api-gateway', type: 'API Gateway', icon: Cable },
    'pci-compliance-module': { name: 'pci-compliance-module', type: 'Seguridad', icon: ShieldCheck },
    'user-profile-service': { name: 'user-profile-service', type: 'Microservicio', icon: Users },
    'cart-api': { name: 'cart-api', type: 'API', icon: Cable },
};

// Datos de impacto por historia de usuario
export const initialStoryImpactData = {
    'us-001': {
        impactLevel: 'Bajo',
        impactDescription: 'Optimización menor del flujo de checkout para mejorar la performance.',
        impactedApps: [
            { ...initialAllApplications['checkout-service'], impact: 'low', analysis: 'Ajuste simple en la lógica del método `processOrder`.' },
            { ...initialAllApplications['frontend-core'], impact: 'low', analysis: 'Actualización de estilos menores en el botón de confirmación.' },
        ],
        dependencies: [
            { ...initialAllApplications['cart-api'], impact: 'low', analysis: 'Se consume el endpoint `getCartSummary` sin necesidad de cambios.' },
        ],
        newComponents: []
    },
    'us-003': {
        impactLevel: 'Medio',
        impactDescription: 'Introduce la funcionalidad de pago con un clic para usuarios registrados.',
        impactedApps: [
            { ...initialAllApplications['user-profile-service'], impact: 'medium', analysis: 'Se debe crear un nuevo endpoint GET /payments para recuperar los métodos de pago guardados por el usuario. La implementación debe seguir los patrones de seguridad y logging existentes para asegurar la trazabilidad.' },
            { ...initialAllApplications['user-db'], impact: 'medium', analysis: 'Requiere una migración de base de datos para añadir la tabla `SavedPaymentMethods`. Esta tabla almacenará los tokens de pago (no datos de tarjeta reales) y tendrá una relación directa con la tabla de usuarios.' },
            { ...initialAllApplications['frontend-core'], impact: 'low', analysis: 'Se añade un nuevo componente para mostrar y seleccionar las tarjetas guardadas.' },
        ],
        dependencies: [
            { ...initialAllApplications['auth-lambda'], impact: 'low', analysis: 'La lambda de autenticación debe actualizar su política para conceder permisos al nuevo endpoint.' },
        ],
        newComponents: [
            { id: 'nc-1', name: 'PaymentMethodSelector', type: 'Frontend', description: 'Un componente de React que muestra una lista de tarjetas guardadas y permite al usuario seleccionar una o añadir una nueva.' }
        ]
    },
    'us-006': {
        impactLevel: 'Alto',
        impactDescription: 'Implementación de validaciones de formulario asíncronas en tiempo real.',
        impactedApps: [
            { ...initialAllApplications['frontend-core'], impact: 'high', analysis: 'Este cambio exige una refactorización profunda del manejador de estado de los formularios. Se reemplazará la librería actual por una solución basada en hooks a medida, diseñada para gestionar un flujo de validación complejo y asíncrono. El riesgo es alto, ya que afectará a todos los formularios de la aplicación y demanda un plan de regresión completo.' },
            { name: 'validation-lambda', type: 'Lambda', icon: CloudCog, impact: 'high', analysis: 'Se crea una nueva función Lambda serverless desde cero. Esta pieza de arquitectura orquestará validaciones contra servicios de terceros (ej. consulta de RUC). Su diseño debe ser altamente escalable y resiliente para no convertirse en un cuello de botella bajo alta carga.' },
            { ...initialAllApplications['api-gateway'], impact: 'medium', analysis: 'Se configura una nueva ruta /validate con integración Lambda Proxy. Es crucial prestar atención a la configuración de CORS y a la limitación de velocidad (throttling) para prevenir ataques de denegación de servicio.' },
        ],
        dependencies: [
            { ...initialAllApplications['user-db'], impact: 'medium', analysis: 'Las validaciones de unicidad generarán consultas de lectura intensivas. Se debe analizar el impacto en la performance de la base de datos y considerar la creación de nuevos índices para optimizar las búsquedas.' },
        ],
        newComponents: [
            { id: 'nc-2', name: 'useFormValidation', type: 'Hook (Frontend)', description: 'Un hook de React personalizado que encapsula la lógica de estado para validaciones de campo, incluyendo estados de carga y error.' },
            { id: 'nc-3', name: 'validation-lambda', type: 'Lambda', description: 'Una función serverless que recibe un valor y un tipo de validación, y retorna un booleano. Se integra con APIs externas para validaciones complejas.' }
        ]
    },
    'us-007': {
        impactLevel: 'Alto',
        impactDescription: 'Implementa la funcionalidad para guardar datos de tarjeta de crédito de forma segura.',
        impactedApps: [
            { ...initialAllApplications['payment-gateway'], impact: 'high', analysis: 'El núcleo de esta HU. Requiere una integración delicada y directa con el SDK del proveedor de pagos para la tokenización segura de tarjetas. El proceso debe ser atómico y manejar fallos de red de forma robusta para evitar estados inconsistentes o cobros duplicados, lo que representa un riesgo financiero directo.' },
            { ...initialAllApplications['checkout-service'], impact: 'medium', analysis: 'El flujo de pago se modifica para incluir una bifurcación lógica: ¿el usuario desea guardar la tarjeta? Esta decisión debe registrarse y el token resultante debe asociarse al perfil del usuario, todo dentro de una única transacción para garantizar la integridad de los datos.' },
        ],
        dependencies: [
            { ...initialAllApplications['pci-compliance-module'], impact: 'high', analysis: 'Absolutamente crítico. Toda la comunicación desde el frontend hasta el `payment-gateway` debe ser canalizada y sanitizada por este módulo. Se deben generar y registrar logs de auditoría detallados para cada paso del proceso de tokenización, asegurando el cumplimiento estricto de PCI DSS.' },
            { ...initialAllApplications['auth-lambda'], impact: 'high', analysis: 'La política de seguridad se endurece drásticamente. El acceso a esta funcionalidad requerirá no solo un token JWT válido, sino un segundo factor de autenticación (MFA) si el usuario lo tiene habilitado. La lambda debe ser capaz de iniciar y validar este flujo MFA, añadiendo complejidad al proceso.' },
        ],
        newComponents: []
    },
    'us-008': {
        impactLevel: 'Bajo',
        impactDescription: 'Añadir un resumen del pedido antes de la confirmación final.',
        impactedApps: [
            { ...initialAllApplications['frontend-core'], impact: 'low', analysis: 'Creación de un nuevo componente modal de React para mostrar el resumen.' },
        ],
        dependencies: [
            { ...initialAllApplications['cart-api'], impact: 'low', analysis: 'Se utiliza el endpoint `getCartSummary` existente sin ninguna modificación.' },
        ],
        newComponents: [
            { id: 'nc-4', name: 'OrderSummaryModal', type: 'Frontend', description: 'Un componente modal que muestra los detalles de un pedido antes de la confirmación final.' }
        ]
    },
};

// Datos de épicas
export const epicsData = [
    {
        id: 'epic-1',
        displayId: 'EPIC-001',
        title: 'Mejora de Experiencia de Checkout',
        userStories: [
            { id: 'us-001', displayId: 'HU-001', text: 'Optimización del flujo de checkout', isBlocked: false },
            { id: 'us-003', displayId: 'HU-002', text: 'Checkout express para usuarios registrados', isBlocked: false },
            { id: 'us-006', displayId: 'HU-003', text: 'Implementar validación de campos en tiempo real', isBlocked: true },
            { id: 'us-007', displayId: 'HU-004', text: 'Añadir opción de "recordar datos de tarjeta"', isBlocked: false },
            { id: 'us-008', displayId: 'HU-005', text: 'Mostrar resumen de pedido antes de confirmar', isBlocked: false },
        ],
    },
    { id: 'epic-2', displayId: 'EPIC-002', title: 'Integración de Pagos Móviles', userStories: [] },
    { id: 'epic-3', displayId: 'EPIC-003', title: 'Notificaciones en Tiempo Real', isCompleted: true, userStories: [] },
];

// Items de leyenda para análisis global
export const legendItems = [
    { icon: Blocks, label: "Microservicio (ECS)" },
    { icon: Cable, label: "API Gateway" },
    { icon: Database, label: "Base de Datos (RDS)" },
    { icon: ShieldCheck, label: "Servicio de Seguridad (IAM)" },
    { icon: Zap, label: "Función Lambda" },
    { icon: BarChart3, label: "Pipeline de Analítica" },
];
