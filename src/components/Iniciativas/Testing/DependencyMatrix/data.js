// Datos para la Matriz de Dependencias con React Flow

export const epicLanes = [
    { id: 'epic-1', name: 'Optimización del Carrito', color: '#3B82F6', bgColor: 'bg-blue-500' },
    { id: 'epic-2', name: 'Proceso de Checkout', color: '#22C55E', bgColor: 'bg-green-500' },
    { id: 'epic-3', name: 'Integración de Pagos', color: '#EAB308', bgColor: 'bg-yellow-500' },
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
];

// Genera nodos iniciales para React Flow
export const generateInitialNodes = () => {
    const nodes = [];
    let storyCount = 0;
    
    epicLanes.forEach((epic, epicIndex) => {
        const storiesInEpic = Math.floor(Math.random() * 3) + 3;
        for (let i = 0; i < storiesInEpic && storyCount < shoppingCartStories.length; i++) {
            const storyId = `CART-${101 + storyCount}`;
            nodes.push({
                id: storyId,
                type: 'storyCard',
                position: { 
                    x: 80 + (i % 4) * 260, 
                    y: 40 + epicIndex * 200 + Math.floor(i / 4) * 100 
                },
                data: { 
                    label: shoppingCartStories[storyCount],
                    storyId,
                    epicId: epic.id,
                    epicColor: epic.color,
                },
            });
            storyCount++;
        }
    });
    
    return nodes;
};

// Dependencias iniciales como edges de React Flow
export const initialEdges = [
    { id: 'e1', source: 'CART-101', target: 'CART-106', type: 'dependency', data: { depType: 'logical' } },
    { id: 'e2', source: 'CART-108', target: 'CART-111', type: 'dependency', data: { depType: 'technological' } },
    { id: 'e3', source: 'CART-108', target: 'CART-112', type: 'dependency', data: { depType: 'technological' } },
    { id: 'e4', source: 'CART-107', target: 'CART-108', type: 'dependency', data: { depType: 'logical' } },
    { id: 'e5', source: 'CART-107', target: 'CART-112', type: 'dependency', data: { depType: 'logical' } },
];
