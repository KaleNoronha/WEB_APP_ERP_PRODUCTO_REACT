import React, { useState } from 'react';
import { Edit2, X, ChevronUp, ChevronDown } from 'lucide-react';

const START_HOUR = 9;
const END_HOUR = 19;

/**
 * Componente modal para editar un evento.
 * Se muestra u oculta según el valor de `isOpen`.
 */
const EventEditModal = ({
  isOpen,
  onClose,
  editData,
  setEditData,
  onSave,
  style
}) => {
  // Si isOpen es falso, no renderiza nada.
  if (!isOpen) return null;

  const timeOptions = [];
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    timeOptions.push(`${h}:00`, `${h}:30`);
  }

  const handleSave = () => {
    // Calcula la duración total en horas.
    const totalDuration = (editData.hours || 0) + (editData.minutes || 0) / 60;
    // Llama a la función onSave con la duración calculada.
    onSave(totalDuration);
  };

  // Lógica para incrementar o decrementar horas y minutos, respetando los límites
  const handleHoursChange = (change) => {
    setEditData(prev => {
      const newHours = prev.hours + change;
      return {
        ...prev,
        // Valida que las horas no sean menores a 0 ni mayores a 8
        hours: Math.max(0, Math.min(8, newHours))
      };
    });
  };

  const handleMinutesChange = (change) => {
    setEditData(prev => {
      let newMinutes = prev.minutes + change;
      // Normaliza los minutos para que estén en el rango de 0-59
      if (newMinutes < 0) {
        newMinutes = 0;
      }
      if (newMinutes > 59) {
        newMinutes = 59;
      }
      return {
        ...prev,
        minutes: newMinutes
      };
    });
  };

  return (
    <div
      className="absolute bg-steam-blue-light border border-steam-blue shadow-xl rounded-xl p-4 z-20 w-80 backdrop-blur-sm"
      style={{
        left: style.left,
        top: style.top,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-steam-accent/20 rounded-lg flex items-center justify-center">
            <Edit2 size={16} className="text-steam-accent" />
          </div>
          <h4 className="text-base font-semibold text-steam-text">Editar Evento</h4>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-steam-text mb-2">Hora de inicio</label>
          <select
            value={editData.startTime}
            onChange={(e) => setEditData({ ...editData, startTime: e.target.value })}
            className="w-full text-sm p-3 rounded-lg focus:ring-2 focus:ring-steam-accent focus:border-steam-accent bg-steam-blue-dark text-steam-text border border-steam-blue"
          >
            {timeOptions.map(time => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-steam-text mb-2">Duración</label>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative flex items-center rounded-lg focus-within:ring-2 focus-within:ring-steam-accent">
              <input
                type="text"
                value={editData.hours}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 0;
                  setEditData({ ...editData, hours: Math.max(0, Math.min(8, value)) });
                }}
                className="w-full text-sm p-3 text-center focus:outline-none pr-12 rounded-lg bg-steam-blue-dark text-steam-text border border-steam-blue"
                placeholder="0"
              />
              <span className="absolute right-12 text-sm text-steam-text-muted">horas</span>
              <div className="flex flex-col h-full bg-steam-blue divide-y divide-steam-blue-light rounded-r-lg">
                <button
                  type="button"
                  onClick={() => handleHoursChange(1)}
                  className="p-1 text-steam-text-muted hover:bg-steam-blue-light transition-colors"
                >
                  <ChevronUp size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleHoursChange(-1)}
                  className="p-1 text-steam-text-muted hover:bg-steam-blue-light transition-colors"
                >
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>
            <div className="relative flex items-center rounded-lg focus-within:ring-2 focus-within:ring-steam-accent">
              <input
                type="text"
                value={editData.minutes}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 0;
                  setEditData({ ...editData, minutes: Math.max(0, Math.min(59, value)) });
                }}
                className="w-full text-sm p-3 text-center focus:outline-none pr-12 rounded-lg bg-steam-blue-dark text-steam-text border border-steam-blue"
                placeholder="0"
              />
              <span className="absolute right-12 text-sm text-steam-text-muted">min</span>
              <div className="flex flex-col h-full bg-steam-blue divide-y divide-steam-blue-light rounded-r-lg">
                <button
                  type="button"
                  onClick={() => handleMinutesChange(1)}
                  className="p-1 text-steam-text-muted hover:bg-steam-blue-light transition-colors"
                >
                  <ChevronUp size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMinutesChange(-1)}
                  className="p-1 text-steam-text-muted hover:bg-steam-blue-light transition-colors"
                >
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-2">
            {[15, 30, 60, 90, 120].map(mins => (
              <button
                key={mins}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setEditData({ ...editData, hours: Math.floor(mins / 60), minutes: mins % 60 });
                }}
                className="px-2 py-1 text-xs bg-steam-blue hover:bg-steam-blue-light text-steam-text rounded-md transition-colors"
              >
                {mins >= 60 ? `${Math.floor(mins / 60)}h${mins % 60 ? ` ${mins % 60}m` : ''}` : `${mins}m`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6 pt-4 border-t border-steam-blue">
        <button
          onClick={handleSave}
          className="bg-steam-accent hover:bg-steam-accent-dark text-steam-blue-dark px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          Guardar
        </button>
        <button
          onClick={onClose}
          className="px-4 py-2.5 border border-steam-blue hover:bg-steam-blue text-steam-text rounded-lg text-sm font-medium transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default EventEditModal;
