// Datos iniciales para el módulo de Testing

export const initialEpicsData = [
    {
        id: 'epic-1',
        key: 'EPIC-001',
        title: 'Q1 - Migración a Arquitectura Cloud',
        stories: [
            { id: 'hu-101', key: 'HU-101', title: 'Edición de perfil de usuario', refinementProgress: 100 },
            { id: 'hu-102', key: 'HU-102', title: 'Dashboard de métricas de uso', refinementProgress: 75 },
            { id: 'hu-103', key: 'HU-103', title: 'Configuración de notificaciones', refinementProgress: 40 },
        ],
    },
    {
        id: 'epic-2',
        key: 'EPIC-002',
        title: 'Q1 - Nuevo Módulo de Reportes Financieros',
        stories: [
            { id: 'hu-201', key: 'HU-201', title: 'Generación de reporte de ventas mensual', refinementProgress: 90 },
            { id: 'hu-202', key: 'HU-202', title: 'Exportar reporte a PDF y Excel', refinementProgress: 60 },
            { id: 'hu-203', key: 'HU-203', title: 'Filtros dinámicos por fecha y producto', refinementProgress: 0 },
        ],
    },
    {
        id: 'epic-3',
        key: 'EPIC-003',
        title: 'Q2 - Integración con Pasarela de Pagos Internacional',
        stories: [
            { id: 'hu-301', key: 'HU-301', title: 'Soporte para pagos con tarjeta de crédito', refinementProgress: 25 },
            { id: 'hu-302', key: 'HU-302', title: 'Manejo de múltiples monedas', refinementProgress: 10 },
            { id: 'hu-303', key: 'HU-303', title: 'Notificaciones de pago en tiempo real', refinementProgress: 0 },
        ],
    },
    {
        id: 'epic-4',
        key: 'EPIC-004',
        title: 'Q2 - Rediseño del Proceso de Onboarding',
        stories: [
            { id: 'hu-401', key: 'HU-401', title: 'Asistente de bienvenida interactivo', refinementProgress: 100 },
            { id: 'hu-402', key: 'HU-402', title: 'Validación de documentos con IA', refinementProgress: 50 },
            { id: 'hu-403', key: 'HU-403', title: 'Checklist de progreso para el usuario', refinementProgress: 80 },
        ],
    },
    {
        id: 'epic-5',
        key: 'EPIC-005',
        title: 'Q3 - Gamificación de la Experiencia de Usuario',
        stories: [
            { id: 'hu-501', key: 'HU-501', title: 'Sistema de puntos y recompensas', refinementProgress: 15 },
            { id: 'hu-502', key: 'HU-502', title: 'Insignias por logros y metas', refinementProgress: 0 },
            { id: 'hu-503', key: 'HU-503', title: 'Ranking de usuarios mensual', refinementProgress: 0 },
        ],
    },
];

export const initialEpics = [
    { id: 'epic-1', name: 'Optimización del Carrito', color: 'border-blue-500', bgColor: 'bg-blue-500' },
    { id: 'epic-2', name: 'Proceso de Checkout', color: 'border-green-500', bgColor: 'bg-green-500' },
    { id: 'epic-3', name: 'Integración de Pagos', color: 'border-yellow-500', bgColor: 'bg-yellow-500' },
];

export const shoppingCartStories = [
    "Implementar cálculo de envío en tiempo real",
    "Añadir opción de 'Guardar para después'",
    "Permitir edición de cantidad de productos",
    "Mostrar resumen de compra actualizado",
    "Aplicar cupones de descuento",
    "Validar stock antes de proceder al pago",
    "Mejorar la interfaz de la página de pago",
    "Integrar pasarela de pago con Stripe",
    "Guardar dirección de envío predeterminada",
    "Enviar correo de confirmación de compra",
    "Permitir pago con PayPal",
    "Generar factura en PDF después de la compra",
    "Implementar 'Guest Checkout'",
    "Añadir campos de dirección de facturación",
    "Mostrar indicador de carga al procesar pago",
];

export const generateInitialUserStories = () => {
    const stories = {};
    let storyCount = 0;
    initialEpics.forEach((epic, epicIndex) => {
        const storiesInEpic = Math.floor(Math.random() * 3) + 3;
        for (let i = 0; i < storiesInEpic; i++) {
            if (storyCount >= shoppingCartStories.length) continue;
            const storyId = `CART-${101 + storyCount}`;
            stories[storyId] = {
                id: storyId,
                name: shoppingCartStories[storyCount],
                epicId: epic.id,
                x: 200 + (i % 4) * 260,
                y: 100 + epicIndex * 260 + Math.floor(i / 4) * 100,
            };
            storyCount++;
        }
    });
    return stories;
};

export const MOCK_DATA = {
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
        'ACSV2-102': {
            id: 'ACSV2-102',
            title: 'Checkout express para usuarios registrados',
            summary: 'Como usuario registrado, quiero un checkout express para no tener que introducir mis datos cada vez.',
            lambdas: ['L-003'],
            acceptanceCriteria: []
        },
        'ACSV2-201': {
            id: 'ACSV2-201',
            title: 'Implementar validación de campos en tiempo real',
            summary: 'Como usuario, quiero que los campos del formulario se validen en tiempo real para corregir errores al instante.',
            lambdas: [],
            acceptanceCriteria: []
        },
    },
    lambdas: {
        'L-001': { id: 'L-001', name: 'updateUserProfile', status: 'Aprobado', product: 'TransactionKey' },
        'L-002': { id: 'L-002', name: 'sendProfileUpdateEmail', status: 'En revisión', product: 'TransactionKey' },
        'L-003': { id: 'L-003', name: 'handlePasswordChangeRequest', status: 'Borrador', product: 'TransactionKey' },
    }
};
