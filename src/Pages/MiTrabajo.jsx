import React, { useState, useEffect, useReducer } from 'react';
import { Sun, FileText, BookOpen, BrainCircuit, GitBranch } from 'lucide-react';
// import { invoke } from '@forge/bridge';
import { Tabs } from '../components/common';
import {
  TaskPanel,
  TaskCreationWidget,
  AgendaWidget,
  PriorityAlertBanner,
  PullRequestsDemo,
  UserTestButtons,
  TaskSkeleton
} from '../components/MiTrabajo';

// --- Lógica del Reducer y Estado Inicial ---
const initialState = {
  taskData: {
    id: 'TK-1234', title: 'Implementar API de pagos', description: 'Integración con el nuevo proveedor de pagos y actualización del flujo de checkout para incluir métodos de pago alternativos como billeteras digitales.', huTicket: 'HU-452', huName: 'Gateway de Pagos V2',
    subtasks: [
      { id: 'ST-1001', text: 'Configurar credenciales', status: 'Finalizada', estimatedTime: '30m', completedDate: '02/08/2025' },
      { id: 'ST-1002', text: 'Endpoints de autorización', status: 'Finalizada', estimatedTime: '1h', completedDate: '02/08/2025' },
      { id: 'ST-1003', text: 'Componente de checkout', status: 'En Curso', estimatedTime: '2h', description: 'Crear formulario de pago y lógica de validación frontend...', assignee: 'E. Jefferson', startDate: '03/08/2025', branchDateTime: '03/08 09:15 AM', commitDateTime: '03/08 10:30 AM', loggedTimeToday: 35, loggedTimeTotal: 105 },
      { id: 'ST-1006', text: 'Validación de tarjeta (Luhn)', status: 'Por Hacer', estimatedTime: '45m', parentId: 'ST-1003', planned: false },
      { id: 'ST-1007', text: 'Implementar feedback de errores', status: 'Por Hacer', estimatedTime: '30m', parentId: 'ST-1003', planned: false },
      { id: 'ST-1004', text: 'Manejo de errores', status: 'Por Hacer', estimatedTime: '1h', planned: false },
      { id: 'ST-1005', text: 'Testing de integración', status: 'Por Hacer', estimatedTime: '1h 30m', planned: false },
    ]
  },
  agenda: {}
};

function formatMinutesToTime(minutes) {
  if (minutes < 0) minutes = 0;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  let result = '';
  if (hours > 0) result += `${hours}h `;
  if (mins > 0 || hours === 0) result += `${mins}m`;
  return result.trim();
}

function reducer(state, action) {
  console.log('🔧 [REDUCER] Action received:', action.type, action.payload);
  switch (action.type) {
    case 'LOG_TIME': {
      const { id, minutes } = action.payload;
      return {
        ...state,
        taskData: {
          ...state.taskData,
          subtasks: state.taskData.subtasks.map(st =>
            st.id === id
              ? {
                ...st,
                loggedTimeToday: st.loggedTimeToday + minutes,
                loggedTimeTotal: st.loggedTimeTotal + minutes,
              }
              : st
          )
        }
      };
    }
    case 'SCHEDULE_TASK': {
      const { id, time, taskText, source } = action.payload;
      console.log('🔄 SCHEDULE_TASK reducer:', { id, time, taskText, source });
      const newAgenda = { ...state.agenda };
      if (!newAgenda[time]) newAgenda[time] = [];
      if (!newAgenda[time].find(task => task.id === id)) {
        newAgenda[time].push({
          id,
          text: taskText || id,
          duration: action.payload.duration || 1,
          isFromSubtask: source === 'panel-subtask'
        });
        console.log('✅ Task added to agenda:', newAgenda[time]);
      } else {
        console.log('⚠️ Task already exists in slot');
      }
      return {
        ...state,
        agenda: newAgenda
      };
    }
    case 'UNSCHEDULE_TASK': {
      const { id, time } = action.payload;
      const newAgenda = { ...state.agenda };
      if (newAgenda[time]) {
        newAgenda[time] = newAgenda[time].filter(task => task.id !== id);
      }
      return {
        ...state,
        agenda: newAgenda
      };
    }
    case 'UPDATE_SCHEDULED_TASK': {
      const { id, oldTime, newTime, duration } = action.payload;
      const newAgenda = { ...state.agenda };
      let taskToUpdate = null;

      if (newAgenda[oldTime]) {
        taskToUpdate = newAgenda[oldTime].find(task => task.id === id);
        newAgenda[oldTime] = newAgenda[oldTime].filter(task => task.id !== id);
      }

      if (taskToUpdate) {
        taskToUpdate.duration = duration;
        if (!newAgenda[newTime]) newAgenda[newTime] = [];
        newAgenda[newTime].push(taskToUpdate);
      }

      return { ...state, agenda: newAgenda };
    }
    case 'MOVE_SCHEDULED_TASK': {
      const { id, oldTime, newTime } = action.payload;
      console.log('🔄 [REDUCER] MOVE_SCHEDULED_TASK:', { id, oldTime, newTime });
      console.log('🔄 [REDUCER] Current agenda:', state.agenda);

      const newAgenda = { ...state.agenda };
      let taskToMove = null;

      if (newAgenda[oldTime]) {
        taskToMove = newAgenda[oldTime].find(task => task.id === id);
        console.log('🔄 [REDUCER] Task found:', taskToMove);
        newAgenda[oldTime] = newAgenda[oldTime].filter(task => task.id !== id);
        if (newAgenda[oldTime].length === 0) {
          delete newAgenda[oldTime];
        }
      } else {
        console.log('❌ [REDUCER] No tasks found at oldTime:', oldTime);
      }

      if (taskToMove) {
        if (!newAgenda[newTime]) newAgenda[newTime] = [];
        newAgenda[newTime].push(taskToMove);
        console.log('✅ [REDUCER] Task moved to:', newTime);
      } else {
        console.log('❌ [REDUCER] No task to move');
      }

      console.log('🔄 [REDUCER] New agenda:', newAgenda);
      return { ...state, agenda: newAgenda };
    }
    case 'CLEAR_AGENDA': {
      return { ...state, agenda: {} };
    }
    case 'DELETE_SUBTASK': {
      return {
        ...state,
        taskData: {
          ...state.taskData,
          subtasks: state.taskData.subtasks.filter(st => st.id !== action.payload.id)
        }
      };
    }
    case 'START_SUBTASK': {
      const newSubtasks = state.taskData.subtasks.map(st => {
        if (st.status === 'En Curso') return { ...st, status: 'Por Hacer' };
        if (st.id === action.payload.id) return { ...st, status: 'En Curso' };
        return st;
      });
      return {
        ...state,
        taskData: { ...state.taskData, subtasks: newSubtasks }
      };
    }
    default:
      return state;
  }
}

// --- Componente principal del Dashboard ---
export default function MiTrabajoPage() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [activeTab, setActiveTab] = useState('pullrequests');
  const [currentUser, setCurrentUser] = useState('5f6ccdef4609300077c09781');
  const [isLoading, setIsLoading] = useState(false);
  const [jiraTasks, setJiraTasks] = useState([]);
  const [calendarLoading, setCalendarLoading] = useState(false);

  // Función para obtener email del usuario desde Jira API
  const getUserEmail = async (userId) => {
    console.log('👤 [getUserEmail] Solicitando perfil para userId:', userId);
    try {
      const result = await invoke('getUserProfile', { userId });
      console.log('👤 [getUserEmail] Respuesta completa del backend:', JSON.stringify(result, null, 2));

      if (result.success && result.user && result.user.emailAddress) {
        console.log('✅ [getUserEmail] Email encontrado:', result.user.emailAddress);
        return String(result.user.emailAddress);
      } else if (result.success && result.user && result.user.displayName) {
        const emailMap = {
          'Miguel Laurente': 'miguel.laurente@alignet.com',
          'Edinsson Lazaro': 'edisson.lazaro@alignet.com',
          'Sebastian Garro': 'sebastian.garro@alignet.com',
          'Jhonathan Iberico': 'jhonathan.iberico@alignet.com',
          'Luis Rivas': 'luis.rivas@alignet.com'
        };
        const fallbackEmail = emailMap[result.user.displayName] || 'miguel.laurente@alignet.com';
        console.warn('⚠️ [getUserEmail] Email no disponible, usando fallback basado en displayName:', fallbackEmail);
        return String(fallbackEmail);
      } else {
        console.warn('⚠️ [getUserEmail] No se pudo obtener email del usuario. Usando fallback por defecto.');
        return 'miguel.laurente@alignet.com';
      }
    } catch (error) {
      console.error('❌ [getUserEmail] Error obteniendo email del usuario:', error);
      return 'miguel.laurente@alignet.com';
    }
  };

  // Función para mapear issues de Jira a estructura de Task
  const mapJiraIssueToTask = (issue) => {
    const issueType = issue.rawFields?.issuetype?.name || '';
    const isSoftwareTask = issueType === 'Tarea Software' || issueType === 'Software/Sistema';
    const customField16890 = issue.rawFields?.customfield_16890;

    console.log(`🔍 [REPOSITORY-FIELD] Tarea ${issue.id}: customfield_16890="${customField16890}" - isSoftwareTask=${isSoftwareTask}`);

    return {
      id: issue.id,
      title: issue.title,
      description: issue.description,
      huTicket: issue.rawFields?.parent?.key || 'HU-XXX',
      huName: issue.rawFields?.parent?.fields?.summary || 'Historia de Usuario',
      repositoryName: isSoftwareTask ? (customField16890 || 'q-delivery-webfront-mvp') : null,
      status: issue.status || 'En Curso',
      issueType: issueType,
      subtasks: []
    };
  };

  // Función para obtener subtasks de una tarea
  const fetchSubtasks = async (parentIssueId) => {
    try {
      console.log('🔍 Fetching subtasks for:', parentIssueId);
      const result = await invoke('getSubtasks', { parentIssueId });
      console.log('📋 Subtasks result:', result);
      return result.success ? result.subtasks : [];
    } catch (error) {
      console.error('Error fetching subtasks:', error);
      return [];
    }
  };

  // Función para obtener ramas de Bitbucket
  const fetchBranches = async (repositoryName) => {
    try {
      const result = await invoke('getBranches', { repositoryName });
      return result.success ? result.branches : [];
    } catch (error) {
      console.error('Error fetching branches:', error);
      return [];
    }
  };

  // Función para obtener tareas de Jira
  const fetchJiraTasks = async (assigneeId) => {
    console.log('🔍 [FETCH-JIRA-TASKS] Iniciando obtención de tareas para assigneeId:', assigneeId);
    
    if (!assigneeId) {
      console.error('❌ [FETCH-JIRA-TASKS] Error: assigneeId es undefined o vacío');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    
    try {
      const result = await invoke('getMyWorkTasks', {
        assigneeId,
        fields: ['summary', 'description', 'parent', 'status', 'customfield_10891', 'issuetype', 'customfield_16890']
      });

      console.log('📡 [FETCH-JIRA-TASKS] Respuesta completa:', result);

      if (result.success && result.tasks?.length > 0) {
        const tasksWithSubtasks = await Promise.all(
          result.tasks.map(async (task) => {
            const mappedTask = mapJiraIssueToTask(task);
            const subtasks = await fetchSubtasks(task.id);
            const branches = mappedTask.repositoryName ? await fetchBranches(mappedTask.repositoryName) : [];
            return { ...mappedTask, subtasks, branches };
          })
        );
        
        setJiraTasks(tasksWithSubtasks);
        console.log('✅ [FETCH-JIRA-TASKS] Tareas procesadas:', tasksWithSubtasks.length);
      } else {
        console.warn('⚠️ [FETCH-JIRA-TASKS] No se encontraron tareas. Resultado:', result);
        setJiraTasks([]);
      }
    } catch (error) {
      console.error('❌ [FETCH-JIRA-TASKS] Error:', error);
      setJiraTasks([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Función para cargar eventos del calendario
  const loadCalendarEventsToAgenda = async (userEmailOrId) => {
    console.log('🗓️ [CALENDAR-DYNAMIC] Iniciando consulta de eventos para:', userEmailOrId);
    setCalendarLoading(true);

    if (!userEmailOrId) {
      console.error('🗓️ [CALENDAR-DYNAMIC] Error: userEmailOrId es undefined');
      setCalendarLoading(false);
      return;
    }

    try {
      const userEmail = userEmailOrId.includes('@') ? userEmailOrId : await getUserEmail(userEmailOrId);
      console.log('🗓️ [CALENDAR-DYNAMIC] Email del usuario:', userEmail);

      const today = new Date();
      const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

      const result = await invoke('getCalendarEvents', {
        userEmail: userEmail,
        startDateTime: startOfDay.toISOString(),
        endDateTime: endOfDay.toISOString()
      });

      console.log('🗓️ [CALENDAR-DYNAMIC] Respuesta del backend:', result);

      if (result.success && result.events.length > 0) {
        console.log(`🗓️ [CALENDAR-DYNAMIC] Agregando ${result.events.length} eventos a la agenda:`);
        result.events.forEach(event => {
          const startTime = new Date(event.start.dateTime);
          const endTime = new Date(event.end.dateTime);

          const durationMs = endTime.getTime() - startTime.getTime();
          const durationMinutes = Math.round(durationMs / (1000 * 60));
          const durationHours = durationMinutes / 60;

          const localTime = new Date(startTime.getTime() - (5 * 60 * 60 * 1000));
          const startHour = localTime.getHours();
          const startMinute = localTime.getMinutes();

          const timeSlot = `${startHour}:${startMinute.toString().padStart(2, '0')}`;
          dispatch({
            type: 'SCHEDULE_TASK',
            payload: {
              id: `cal-${event.id}`,
              time: timeSlot,
              taskText: event.subject,
              duration: durationHours
            }
          });
        });
        console.log('🗓️ [CALENDAR-DYNAMIC] Eventos agregados exitosamente a la agenda');
      } else {
        console.log('🗓️ [CALENDAR-DYNAMIC] No hay eventos para agregar a la agenda');
      }
    } catch (error) {
      console.error('🗓️ [CALENDAR-DYNAMIC] Error:', error);
    } finally {
      setCalendarLoading(false);
    }
  };

  // Función para obtener contexto de Forge
  const getForgeContext = async () => {
    try {
      const result = await invoke('getForgeContext');
      console.log('🔍 [FORGE-CONTEXT] ===== CONTEXTO COMPLETO DE FORGE =====');
      console.log('🔍 [FORGE-CONTEXT] Respuesta completa:', JSON.stringify(result, null, 2));

      if (result.success) {
        console.log('✅ [FORGE-CONTEXT] Éxito obteniendo contexto');
        console.log('🌍 [FORGE-CONTEXT] Site URL:', result.context?.siteUrl);
        console.log('🆔 [FORGE-CONTEXT] Cloud ID:', result.context?.cloudId);
        console.log('👤 [FORGE-CONTEXT] Account ID:', result.context?.accountId);
        console.log('👥 [FORGE-CONTEXT] Principal Account ID:', result.context?.principalAccountId);
        console.log('📧 [FORGE-CONTEXT] User Email:', result.context?.userEmail);
        console.log('📱 [FORGE-CONTEXT] Install Context:', result.context?.installContext);
        console.log('📄 [FORGE-CONTEXT] Full Context Keys:', Object.keys(result.context || {}));
      } else {
        console.error('❌ [FORGE-CONTEXT] Error en la respuesta:', result.error);
      }

      console.log('🔍 [FORGE-CONTEXT] ===== FIN CONTEXTO FORGE =====');
    } catch (error) {
      console.error('❌ [FORGE-CONTEXT] Error obteniendo contexto:', error);
    }
  };

  // Manejar cambio de usuario
  const handleUserChange = async (userId) => {
    console.log('🔄 [USER-CHANGE] Iniciando cambio de usuario a:', userId);
    
    if (!userId) {
      console.error('❌ [USER-CHANGE] Error: userId es undefined o vacío');
      return;
    }

    setCurrentUser(userId);
    dispatch({ type: 'CLEAR_AGENDA' });
    
    console.log('⚡ [USER-CHANGE] Iniciando carga inmediata de calendario y tareas...');
    
    setCalendarLoading(true);
    
    Promise.all([
      fetchJiraTasks(userId),
      getUserEmail(userId).then(userEmail => {
        if (userEmail && userEmail !== 'undefined') {
          console.log('📅 [USER-CHANGE] Cargando eventos del calendario para:', userEmail);
          return loadCalendarEventsToAgenda(userEmail);
        } else {
          console.error('❌ [USER-CHANGE] No se pudo obtener email válido para el usuario:', userId);
          setCalendarLoading(false);
        }
      })
    ]);
    
    console.log('✅ [USER-CHANGE] Cambio de usuario iniciado');
  };

  // Cargar tareas y eventos al montar el componente
  useEffect(() => {
    console.log('🚀 [APP] Componente montado - Cargando datos iniciales...');
    
    setCalendarLoading(true);
    
    const loadInitialData = async () => {
      Promise.all([
        getForgeContext(),
        fetchJiraTasks(currentUser),
        getUserEmail(currentUser).then(userEmail => {
          if (userEmail) {
            return loadCalendarEventsToAgenda(userEmail);
          } else {
            setCalendarLoading(false);
          }
        })
      ]);
    };
    
    loadInitialData();
  }, []);

  const navItems = [
    { id: 'pullrequests', label: 'Pull Requests(demo)', icon: GitBranch },
    { id: 'dashboard', label: 'Dashboard del Día', icon: Sun },
    { id: 'pendientes', label: 'Mis Pendientes', icon: FileText },
    { id: 'capacitaciones', label: 'Mis Capacitaciones', icon: BookOpen },
    { id: 'skills', label: 'Mis Skills', icon: BrainCircuit }
  ];

  const formattedTaskData = {
    ...state.taskData,
    subtasks: state.taskData.subtasks.map(st => ({
      ...st,
      loggedTimeToday: formatMinutesToTime(st.loggedTimeToday),
      loggedTimeTotal: formatMinutesToTime(st.loggedTimeTotal)
    }))
  };

  return (
    <div className="bg-steam-blue-dark min-h-screen pt-8">
      <PriorityAlertBanner title="¡Tickets de Soporte Prioritarios!" />
      <main>
        <Tabs tabs={navItems} activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="p-8">
          <UserTestButtons
            onUserChange={handleUserChange}
            currentUser={currentUser}
            isLoading={isLoading}
          />

          {activeTab === 'pullrequests' ? (
            <PullRequestsDemo />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 space-y-6">
                {isLoading ? (
                  <>
                    <TaskSkeleton />
                    <TaskSkeleton />
                    <TaskSkeleton />
                    <TaskSkeleton />
                    <TaskSkeleton />
                    <TaskSkeleton />
                    <TaskSkeleton />
                    <TaskSkeleton />
                  </>
                ) : (
                  jiraTasks.length > 0 ? (
                    jiraTasks.map((task) => (
                      <TaskPanel
                        key={task.id}
                        task={task}
                        dispatch={dispatch}
                        isCollapsed={true}
                      />
                    ))
                  ) : (
                    <TaskPanel task={formattedTaskData} dispatch={dispatch} isCollapsed={false} />
                  )
                )}
              </div>
              <div className="lg:col-span-2 sticky top-8 self-start h-fit">
                <AgendaWidget 
                  agenda={state.agenda} 
                  dispatch={dispatch} 
                  currentUser={currentUser} 
                  getUserEmail={getUserEmail}
                  calendarLoading={calendarLoading}
                />
              </div>
            </div>
          )}
        </div>
      </main>

      <TaskCreationWidget currentUser={currentUser} />
    </div>
  );
}
