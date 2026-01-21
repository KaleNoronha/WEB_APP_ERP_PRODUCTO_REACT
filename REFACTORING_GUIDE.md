# Guía de Refactorización del Proyecto

## Resumen de cambios realizados

### Fase 1: Componentes UI Reutilizables ✅
Creados en `src/components/ui/`:
- `Button.jsx` - Botón con variantes (primary, secondary, danger, ghost, outline)
- `IconButton.jsx` - Botón de solo icono con variantes
- `Card.jsx` - Contenedor con subcomponentes (Header, Body, Footer)
- `Modal.jsx` - Modal reutilizable con manejo de escape y backdrop
- `Badge.jsx` - Etiquetas/chips para estados
- `Input.jsx` - Campo de entrada con soporte para iconos y errores

**Uso:**
```jsx
import { Button, IconButton, Card, Modal, Badge, Input } from '@/components/ui';

<Button variant="primary" icon={Save}>Guardar</Button>
<IconButton icon={Trash2} variant="danger" />
<Badge variant="success">Activo</Badge>
```

### Fase 2: Eliminación de Duplicados ✅
- `DocReview.jsx`: 747 → 45 líneas
- `RevDocs.jsx`: 747 → 45 líneas
- Creado `src/components/shared/DocumentViewer/` con:
  - `DocumentViewer.jsx`
  - `DocumentSidebar.jsx`
  - `NotesPanel.jsx`

**Ahorro: ~1,400 líneas de código**

### Fase 3: Reorganización de Carpetas ✅
```
src/components/
├── ui/                 # Componentes UI reutilizables
├── layout/             # Layout principal (antes layouts/)
├── shared/             # Componentes compartidos entre módulos
├── common/             # Componentes comunes existentes
└── [módulos]/          # Componentes por módulo
```

### Fase 4: Archivos Grandes (Pendiente)
Archivos que necesitan división:

| Archivo | Líneas | Prioridad |
|---------|--------|-----------|
| DesgEst.jsx | 1279 | Alta |
| Testing.jsx | 1266 | Alta |
| AnalTec.jsx | 1243 | Alta |
| RIdeas.jsx | 799 | Media |
| SideNav.jsx | ~400 | Media |

## Recomendaciones para continuar

### 1. Dividir archivos grandes
Cada archivo grande debería dividirse en:
- Componentes pequeños en subcarpetas
- Hooks personalizados para lógica
- Constantes/datos en archivos separados

Ejemplo para `DesgEst.jsx`:
```
src/components/EvaluacionTecnica/DesgEst/
├── index.jsx           # Componente principal
├── TaskList.jsx        # Lista de tareas
├── TaskDetail.jsx      # Detalle de tarea
├── TaskFilters.jsx     # Filtros
├── useTaskState.js     # Hook de estado
└── constants.js        # Datos estáticos
```

### 2. Migrar a componentes UI
Reemplazar botones y elementos repetidos con los componentes UI:

```jsx
// Antes
<button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
  Guardar
</button>

// Después
<Button variant="primary">Guardar</Button>
```

### 3. Extraer hooks personalizados
Mover lógica de estado compleja a hooks:

```jsx
// src/hooks/useTaskManagement.js
export function useTaskManagement() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  // ... lógica
  return { tasks, filter, addTask, removeTask };
}
```

### 4. Mover datos estáticos
Los datos mock/estáticos deberían estar en:
```
src/data/
├── initiatives.js
├── projects.js
└── evaluations.js
```

## Comandos útiles

```bash
# Verificar que todo compila
npm run build

# Buscar imports rotos
npm run lint
```

## Próximos pasos sugeridos
1. Probar que la app funciona con los cambios actuales
2. Migrar gradualmente los botones a `<Button />`
3. Dividir `DesgEst.jsx` como ejemplo
4. Repetir con otros archivos grandes
