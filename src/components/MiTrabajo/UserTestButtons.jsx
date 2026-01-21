import { useState } from 'react';
// import { invoke } from '@forge/bridge';

export default function UserTestButtons({ onUserChange, currentUser, isLoading }) {
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [projectsResult, setProjectsResult] = useState(null);

  const users = [
    { name: 'Miguel Laurente', id: '5f6ccdef4609300077c09781' },
    { name: 'Edinsson Lazaro', id: '5dee62d47dc0360ecd020941' },
    { name: 'Sebastian Garro', id: '712020:1bc8ce21-d853-47b9-9b96-06ec6ad31e03' },
    { name: 'Jhonathan Iberico', id: '60edc3784257a90070adbcec' },
    { name: 'Luis Rivas', id: '61816543327da40069951de4' }
  ];

  const testJiraConnection = async () => {
    console.log('🧪 [TEST-JIRA] Probando conexión con Jira...');
    try {
      const result = await invoke('getMyWorkTasks', {
        assigneeId: currentUser,
        fields: ['summary', 'status']
      });
      
      console.log('🧪 [TEST-JIRA] Resultado de prueba:', result);
      alert(`Prueba Jira: ${result.success ? '✅ Éxito' : '❌ Error'} - ${result.success ? `${result.tasks?.length || 0} tareas` : result.error}`);
    } catch (error) {
      console.error('🧪 [TEST-JIRA] Error:', error);
      alert(`Prueba Jira: ❌ Error - ${error.message}`);
    }
  };

  const testJiraWithJQL = async () => {
    console.log('🔍 [TEST-JQL] Probando getUserProfile...');
    try {
      const result = await invoke('getUserProfile', { userId: currentUser });
      console.log('🔍 [TEST-JQL] Profile result:', result);
      
      if (result.success && result.user) {
        const displayName = result.user.displayName;
        const accountId = result.user.accountId;
        console.log('🔍 [TEST-JQL] User info - Name:', displayName, 'AccountId:', accountId);
        alert(`Profile: ✅ Name: ${displayName} | AccountId: ${accountId}`);
      } else {
        alert(`Profile: ❌ Error - ${result.error}`);
      }
    } catch (error) {
      console.error('🔍 [TEST-JQL] Error:', error);
      alert(`Profile: ❌ Error - ${error.message}`);
    }
  };

  const testActiveProjects = async () => {
    console.log('📋 [TEST-PROJECTS] Probando getActiveProjects...');
    setProjectsLoading(true);
    const startTime = Date.now();

    try {
      const result = await invoke('getActiveProjects', { pageSize: 50, maxConcurrent: 5 });
      const endTime = Date.now();
      const duration = endTime - startTime;

      setProjectsResult({
        success: result.success,
        duration: `${duration}ms`,
        projectCount: result.projects?.length || 0,
        error: result.error
      });

      console.log('📋 [TEST-PROJECTS] Resultado getActiveProjects:', result);
    } catch (error) {
      const endTime = Date.now();
      const duration = endTime - startTime;

      setProjectsResult({
        success: false,
        duration: `${duration}ms`,
        projectCount: 0,
        error: error.message
      });

      console.error('📋 [TEST-PROJECTS] Error en getActiveProjects:', error);
    } finally {
      setProjectsLoading(false);
    }
  };

  return (
    <div className="bg-steam-blue-light border border-steam-blue rounded-lg p-4 mb-6">
      <h3 className="text-sm font-semibold text-steam-accent mb-2">🧪 Modo Prueba - Cambiar Usuario:</h3>
      <div className="flex gap-2 mb-4">
        {users.map(user => (
          <button
            key={user.id}
            onClick={() => onUserChange(user.id)}
            disabled={isLoading}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${currentUser === user.id
              ? 'bg-steam-accent text-steam-blue-dark'
              : 'bg-steam-blue text-steam-text border border-steam-blue-light hover:bg-steam-blue-dark'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading && currentUser === user.id ? 'Cargando...' : user.name}
          </button>
        ))}
      </div>
      
      <div className="flex gap-2 mt-4">
        <button
          onClick={testJiraConnection}
          className="px-3 py-2 text-sm font-medium rounded-md bg-steam-accent text-steam-blue-dark hover:bg-steam-accent-dark transition-colors"
        >
          🧪 API Jira
        </button>
        <button
          onClick={testJiraWithJQL}
          className="px-3 py-2 text-sm font-medium rounded-md bg-steam-accent text-steam-blue-dark hover:bg-steam-accent-dark transition-colors"
        >
          🔍 Ver Perfil
        </button>
        <button
          onClick={testActiveProjects}
          disabled={projectsLoading}
          className="px-3 py-2 text-sm font-medium rounded-md bg-steam-green text-white hover:bg-steam-green-dark transition-colors disabled:opacity-50"
        >
          {projectsLoading ? 'Probando...' : '📋 Proyectos'}
        </button>
      </div>
      
      {projectsResult && (
        <div className={`mt-2 p-2 rounded text-xs ${
          projectsResult.success ? 'bg-steam-green/20 text-steam-green-light' : 'bg-red-900/20 text-red-400'
        }`}>
          <strong>Resultado:</strong> {projectsResult.success ? '✅' : '❌'} | 
          <strong>Duración:</strong> {projectsResult.duration} | 
          <strong>Proyectos:</strong> {projectsResult.projectCount}
          {projectsResult.error && <div><strong>Error:</strong> {projectsResult.error}</div>}
        </div>
      )}
    </div>
  );
}
