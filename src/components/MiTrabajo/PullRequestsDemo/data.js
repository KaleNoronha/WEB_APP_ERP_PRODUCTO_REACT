// Datos simulados que vendrían de las APIs
export const prData = {
    title: '[PROY-123] Implementar login con Google',
    author: 'Juan Pérez',
    status: 'ABIERTO',
    sourceBranch: 'feature/PROY-123-implementar-login-google',
    targetBranch: 'develop',
    jiraTicket: 'PROY-123',
    jiraLink: 'https://jira.example.com/browse/PROY-123',
    problemDescription: 'Como usuario de la plataforma, quiero poder registrarme e iniciar sesión utilizando mi cuenta de Google para agilizar mi acceso.',
    reviewers: [
        { name: 'Maria Rodriguez', status: 'PENDIENTE', role: 'Tech Lead' },
        { name: 'Carlos Fernandez', status: 'PENDIENTE', role: 'Experto en Seguridad' },
    ],
    ciStatus: 'SUCCESS',
    metrics: {
        time: {
            branchCreation: '25/09/2024 09:15',
            prCreation: '25/09/2024 14:40',
            firstReview: '25/09/2024 16:05',
            merge: null,
            timeToOpen: '5h 25m',
            reviewLag: '1h 25m',
            leadTime: 'N/A',
        },
        volume: {
            commits: 5,
            linesAdded: 250,
            linesDeleted: 45,
            filesChanged: 12,
        },
        quality: {
            comments: 3,
            reviewCycles: 1,
            changeRequests: 0,
        },
    },
};

export const checkLabels = {
    unit: 'Pruebas unitarias añadidas/actualizadas.',
    integration: 'Pruebas de integración superadas.',
    manual: 'Probado manualmente en entorno local.',
};
