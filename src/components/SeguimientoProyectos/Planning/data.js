// Datos de Épicas
export const epicsData = [
    { key: 'EPIC-001', description: 'Mejorar la experiencia de compra.' },
    { key: 'EPIC-002', description: 'Optimizar rendimiento del dashboard.' },
    { key: 'EPIC-003', description: 'Facilitar acceso y registro.' },
    { key: 'EPIC-004', description: 'Analítica y Reportes de Usuario.' },
    { key: 'EPIC-005', description: 'Seguridad y Cumplimiento Normativo.' },
];

// Datos de Objetivos Propuestos
export const proposedObjectives = [
    {
        id: 1,
        title: "Incrementar la tasa de conversión en el checkout",
        description: "Reducir la fricción en el proceso de pago para que más usuarios completen sus compras.",
        epic: "EPIC-001",
        po: { name: "Ricardo Quintero", initials: "RQ" },
        value: "80 pts",
        status: { name: 'Propuesto' },
        qualifications: {
            specific: 'met',
            measurable: 'Se medirá con el ratio de compras finalizadas vs. carritos iniciados.',
            achievable: 'not-met',
            relevant: 'Impacto directo en los ingresos del Q3.',
            timeBound: 'Requiere investigación, no se completa en este Sprint.'
        }
    },
    {
        id: 2,
        title: "Mejorar la velocidad de carga del dashboard",
        description: "Optimizar las consultas y el renderizado para una experiencia de usuario más fluida.",
        epic: "EPIC-002",
        po: { name: "Ricardo Quintero", initials: "RQ" },
        value: "50 pts",
        status: { name: 'Propuesto' },
        qualifications: {
            specific: 'met',
            measurable: 'Reducir el LCP (Largest Contentful Paint) a menos de 2.5s.',
            achievable: 'met',
            relevant: 'Mejora la retención de usuarios clave.',
            timeBound: 'Estimado para completarse dentro del Sprint.'
        }
    },
];

// Datos de Objetivos Comprometidos
export const committedObjectives = [
    {
        id: 3,
        title: "Implementar el login social con Google",
        description: "Permitir a los usuarios registrarse e iniciar sesión con un solo clic.",
        epic: "EPIC-003",
        po: { name: "Ricardo Quintero", initials: "RQ" },
        value: "30 pts",
        status: { name: 'Comprometido' },
        qualifications: {
            specific: 'met',
            measurable: 'Tasa de adopción del nuevo método de login.',
            achievable: 'met',
            relevant: 'Reduce la barrera de entrada para nuevos usuarios.',
            timeBound: 'Se completará dentro del Sprint.'
        }
    },
];

// Datos iniciales de Historias de Usuario
export const initialStoriesData = [
    { key: 'HU-123', name: 'Visualizar perfil de usuario', status: 'Lista', priority: 'Alta', points: 8, po: { name: 'Ricardo Quintero', initials: 'RQ' }, epicKey: 'EPIC-003', description: { role: 'usuario', action: 'ver mi perfil', benefit: 'editar mi info' }, acceptanceCriteria: ['Mostrar nombre y email.'], assignee: 'Ana Torres', creationDate: '2025-07-01', context: { company: 'ACME Corp', businessUnit: 'Retail', product: 'E-commerce Web', serviceType: 'Frontend', application: 'User Profile' } },
    { key: 'HU-124', name: 'Implementar búsqueda de productos', status: 'Draft', priority: 'Alta', points: 13, po: { name: 'RQ' }, epicKey: 'EPIC-001', description: { role: 'cliente', action: 'buscar productos', benefit: 'encontrarlos rápido' }, acceptanceCriteria: ['Campo de búsqueda en cabecera.'], assignee: 'Por asignar', creationDate: '2025-07-02', context: { company: 'ACME Corp', businessUnit: 'Retail', product: 'E-commerce Web', serviceType: 'Backend', application: 'Search Service' } },
    { key: 'HU-125', name: 'Añadir producto al carrito', status: 'En Revisión QA', priority: 'Media', points: 5, po: { name: 'RQ' }, epicKey: 'EPIC-001', description: { role: 'cliente', action: 'añadir al carrito', benefit: 'comprar después' }, acceptanceCriteria: ['Botón debe estar visible.'], assignee: 'Carlos Luna', creationDate: '2025-07-03', context: { company: 'ACME Corp', businessUnit: 'Retail', product: 'E-commerce Web', serviceType: 'Frontend', application: 'Shopping Cart' } },
    { key: 'HU-126', name: 'Refinar proceso de checkout', status: 'En elaboración', priority: 'Alta', points: 21, po: { name: 'RQ' }, epicKey: 'EPIC-001', description: { role: 'cliente', action: 'pagar con un click', benefit: 'ahorrar tiempo' }, acceptanceCriteria: ['Integrar pasarela de pago.'], assignee: 'Sofía Pérez', creationDate: '2025-07-04', context: { company: 'ACME Corp', businessUnit: 'Retail', product: 'E-commerce Web', serviceType: 'Backend', application: 'Payment Gateway' } },
    { key: 'HU-127', name: 'Migrar a nuevo sistema de auth', status: 'Desestimada', priority: 'Baja', points: 3, po: { name: 'RQ' }, epicKey: 'EPIC-005', description: { role: 'admin', action: 'migrar usuarios', benefit: 'mejorar seguridad' }, acceptanceCriteria: ['Aprobar plan de migración.'], assignee: 'Equipo Infra', creationDate: '2025-07-05', context: { company: 'ACME Corp', businessUnit: 'Plataforma', product: 'Core Services', serviceType: 'Seguridad', application: 'Authentication' } },
    { key: 'HU-128', name: 'Generar reporte de ventas mensual', status: 'Lista', priority: 'Media', points: 8, po: { name: 'RQ' }, epicKey: 'EPIC-004', description: { role: 'gerente', action: 'ver reporte de ventas', benefit: 'tomar decisiones' }, acceptanceCriteria: ['Debe exportar a PDF.'], assignee: 'Luis Rojas', creationDate: '2025-07-06', context: { company: 'ACME Corp', businessUnit: 'BI', product: 'Analytics', serviceType: 'Reporting', application: 'Sales Dashboard' } },
    { key: 'HU-129', name: 'Notificaciones push para ofertas', status: 'Draft', priority: 'Media', points: 5, po: { name: 'RQ' }, epicKey: 'EPIC-001', description: { role: 'usuario', action: 'recibir notificaciones', benefit: 'no perderme ofertas' }, acceptanceCriteria: ['Configurar permiso de notificaciones.'], assignee: 'Por asignar', creationDate: '2025-07-07', context: { company: 'ACME Corp', businessUnit: 'Retail', product: 'Mobile App', serviceType: 'Mobile', application: 'Notifications' } },
    { key: 'HU-130', name: 'Integrar con sistema de tickets', status: 'En elaboración', priority: 'Baja', points: 13, po: { name: 'RQ' }, epicKey: 'EPIC-002', description: { role: 'soporte', action: 'crear ticket desde la app', benefit: 'agilizar soporte' }, acceptanceCriteria: ['Conectar con API de Zendesk.'], assignee: 'Equipo Core', creationDate: '2025-07-08', context: { company: 'ACME Corp', businessUnit: 'Plataforma', product: 'Core Services', serviceType: 'Integraciones', application: 'Support System' } },
    { key: 'HU-131', name: 'Crear landing page para nueva campaña', status: 'Lista', priority: 'Alta', points: 5, po: { name: 'RQ' }, epicKey: 'EPIC-002', description: { role: 'marketing', action: 'tener una landing page', benefit: 'captar leads' }, acceptanceCriteria: ['Debe ser responsive.'], assignee: 'Laura Gil', creationDate: '2025-07-09', context: { company: 'ACME Corp', businessUnit: 'Marketing', product: 'Website', serviceType: 'Frontend', application: 'Campaigns' } },
    { key: 'HU-132', name: 'Optimizar imágenes de productos', status: 'En Revisión QA', priority: 'Baja', points: 3, po: { name: 'RQ' }, epicKey: 'EPIC-002', description: { role: 'dev', action: 'comprimir imágenes', benefit: 'mejorar la carga' }, acceptanceCriteria: ['Usar formato WebP.'], assignee: 'Carlos Luna', creationDate: '2025-07-10', context: { company: 'ACME Corp', businessUnit: 'Retail', product: 'E-commerce Web', serviceType: 'Performance', application: 'Media Optimizer' } },
    { key: 'HU-133', name: 'Añadir autenticación de dos factores', status: 'Draft', priority: 'Alta', points: 8, po: { name: 'RQ' }, epicKey: 'EPIC-005', description: { role: 'usuario', action: 'activar 2FA', benefit: 'aumentar la seguridad' }, acceptanceCriteria: ['Soportar apps de autenticación.'], assignee: 'Equipo Infra', creationDate: '2025-07-11', context: { company: 'ACME Corp', businessUnit: 'Plataforma', product: 'Core Services', serviceType: 'Seguridad', application: 'Authentication' } },
    { key: 'HU-134', name: 'Implementar modo oscuro', status: 'En elaboración', priority: 'Media', points: 5, po: { name: 'RQ' }, epicKey: 'EPIC-003', description: { role: 'usuario', action: 'activar modo oscuro', benefit: 'reducir fatiga visual' }, acceptanceCriteria: ['Debe haber un toggle en configuración.'], assignee: 'Ana Torres', creationDate: '2025-07-12', context: { company: 'ACME Corp', businessUnit: 'Retail', product: 'E-commerce Web', serviceType: 'Frontend', application: 'UI/UX' } },
];

// Orden de estados para ordenar historias
export const statusOrder = ['Lista', 'En Revisión QA', 'En elaboración', 'Draft'];

// Opciones del menú de Sprint Planning
export const sprintPlanningOptions = [
    { label: "Valor y Objetivos", value: 'valor_objetivos' },
    { label: "Product Backlog", value: 'product_backlog' },
    { label: "Desglose de Tareas", value: 'desglose_tareas' },
    { label: "Riesgos y Dependencias", value: 'riesgos_dependencias' },
];

// Lista de posibles asignados
export const possibleAssignees = ['Ana Torres', 'Carlos Luna', 'Sofía Pérez', 'Luis Rojas', 'Laura Gil', 'Por asignar'];
