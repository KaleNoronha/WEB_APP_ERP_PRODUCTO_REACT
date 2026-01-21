import React, { useState } from 'react';
// import { invoke } from '@forge/bridge';
import { Edit2, X } from 'lucide-react';
import EventEditModal from './EventEditModal';

const START_HOUR = 9;
const END_HOUR = 19;

const ScheduledTaskItem = ({ task, time, dispatch, currentUser, getUserEmail, style }) => {
  const [isCreating, setIsCreating] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    startTime: time,
    hours: Math.floor(task.duration || 1),
    minutes: Math.round((((task.duration || 1) % 1) * 60) || 0),
  });
  const duration = task.duration || 1;

  const handleDragStart = (e) => {
    e.dataTransfer.setData('subtaskId', task.id);
    e.dataTransfer.setData('source', 'agenda');
    e.dataTransfer.setData('time', time);
    e.dataTransfer.setData('taskText', task.text);
    e.dataTransfer.setData('duration', duration.toString());
    e.dataTransfer.effectAllowed = 'move';
  };



  const handleCreateEvent = async (e) => {
    e.stopPropagation();
    setIsCreating(true);
    try {
      const result = await invoke('createCalendarEvent', { taskText: task.text, time });
      if (result.success) {
        console.log('✅ Evento creado:', result.event);
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (err) {
      console.error(err);
      alert('Error al crear el evento');
    } finally {
      setIsCreating(false);
    }
  };

  const handleRemoveEvent = async (e) => {
    e.stopPropagation();
    setIsRemoving(true);
    try {
      const userEmail = await getUserEmail(currentUser);
      const result = await invoke('removeCalendarEvent', { taskText: task.text, time, userEmail });
      if (result.success) {
        dispatch({ type: 'UNSCHEDULE_TASK', payload: { id: task.id, time } });
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (err) {
      console.error(err);
      alert('Error al eliminar el evento');
    } finally {
      setIsRemoving(false);
    }
  };

  const handleEditEvent = (e) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleSaveEdit = async (totalDuration) => {
    try {
      const userEmail = await getUserEmail(currentUser);
      const result = await invoke('updateCalendarEvent', {
        taskText: task.text,
        oldTime: time,
        newTime: editData.startTime,
        duration: totalDuration,
        userEmail
      });
      if (result.success) {
        dispatch({
          type: 'UPDATE_SCHEDULED_TASK',
          payload: {
            id: task.id,
            oldTime: time,
            newTime: editData.startTime,
            duration: totalDuration
          }
        });
      } else {
        alert(`Error: ${result.error}`);
      }
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert('Error al actualizar el evento');
      setIsEditing(false);
    }
  };



  return (
    <>
      <div
        className="group absolute box-border rounded-md shadow-sm bg-steam-accent/20 border border-steam-accent/50 overflow-hidden"
        style={{ ...style, zIndex: 10, minHeight: 24 }}
      >
        {/* Barra de color izquierda */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-steam-accent" />

        {/* Contenido */}
        <div 
          className="pl-2 pr-7 py-1 text-[12px] text-steam-text leading-4 cursor-pointer relative z-10"
          onClick={handleEditEvent}
        >
          <div className="font-semibold truncate">{time} · {task.text}</div>
        </div>

        {/* Drag handle */}
        <div
          draggable="true"
          onDragStart={handleDragStart}
          className="absolute inset-0 z-0 cursor-move"
          aria-label={`Mover ${task.text}`}
        />

        {/* Toolbar on-hover */}
        <div className="absolute right-1 top-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEditEvent(e);
            }}
            title="Editar evento"
            className="p-1 rounded hover:bg-steam-blue/70 relative z-30"
          >
            <Edit2 size={12} className="text-steam-text" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveEvent(e);
            }}
            disabled={isRemoving}
            title="Eliminar"
            className="p-1 rounded hover:bg-steam-blue/70 relative z-30"
          >
            <X size={12} className={isRemoving ? 'text-steam-text-muted' : 'text-steam-text'} />
          </button>
        </div>
      </div>
      
      <EventEditModal
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        editData={editData}
        setEditData={setEditData}
        onSave={handleSaveEdit}
        style={style}
      />
    </>
  );
};

export default ScheduledTaskItem;
