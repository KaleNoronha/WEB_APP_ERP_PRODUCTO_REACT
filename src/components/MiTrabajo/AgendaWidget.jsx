import React, { useMemo, useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
// import { invoke } from '@forge/bridge';
import ScheduledTaskItem from './ScheduledTaskItem';

const START_HOUR = 8;
const END_HOUR = 23;
const PX_PER_HOUR = 60;
const PX_PER_MIN = PX_PER_HOUR / 60;
const TIME_GUTTER_PX = 48;
const INSET_PX = 8;
const GUTTER_PX = 6;

const colorPalette = [
  { bg: 'bg-steam-accent/20', border: 'border-steam-accent/50', text: 'text-steam-accent', hoverBorder: 'hover:border-steam-accent' },
  { bg: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-800', hoverBorder: 'hover:border-blue-500' },
  { bg: 'bg-steam-green/20', border: 'border-steam-green/50', text: 'text-steam-green-light', hoverBorder: 'hover:border-steam-green' },
  { bg: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-800', hoverBorder: 'hover:border-purple-500' },
  { bg: 'bg-teal-100', border: 'border-teal-300', text: 'text-teal-800', hoverBorder: 'hover:border-teal-500' },
  { bg: 'bg-pink-100', border: 'border-pink-300', text: 'text-pink-800', hoverBorder: 'hover:border-pink-500' },
];

const toMinFromStart = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return (h - START_HOUR) * 60 + (m || 0);
};

const hours = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i);
const totalMinutes = (END_HOUR - START_HOUR) * 60;
const totalHeight = totalMinutes * PX_PER_MIN;

function layoutEvents(rawEvents) {
  const evs = [...rawEvents].sort((a, b) => {
    const sa = toMinFromStart(a.start), sb = toMinFromStart(b.start);
    if (sa !== sb) return sa - sb;
    const fa = sa + a.durationMin, fb = sb + b.durationMin;
    return fa - fb;
  });

  const groups = [];
  let cols = [];
  let lastEnd = -1;

  for (const e of evs) {
    const s = toMinFromStart(e.start);
    const f = s + e.durationMin;

    if (lastEnd >= 0 && s >= lastEnd) {
      groups.push(cols);
      cols = [];
      lastEnd = -1;
    }

    let placed = false;
    for (const c of cols) {
      const last = c[c.length - 1];
      const ls = toMinFromStart(last.start), lf = ls + last.durationMin;
      if (lf <= s) {
        c.push(e);
        placed = true;
        break;
      }
    }
    if (!placed) cols.push([e]);
    if (f > lastEnd) lastEnd = f;
  }
  if (cols.length > 0) {
    groups.push(cols);
  }

  const laid = [];
  for (const g of groups) {
    const colCount = g.length;
    g.forEach((col, colIdx) => {
      col.forEach((e) => {
        let colSpan = 1;
        for (let i = colIdx + 1; i < g.length; i++) {
          const col2 = g[i];
          const s = toMinFromStart(e.start);
          const f = s + e.durationMin;
          const collide = col2.some((x) => {
            const xs = toMinFromStart(x.start), xf = xs + x.durationMin;
            return !(xf <= s || f <= xs);
          });
          if (collide) break;
          colSpan += 1;
        }
        laid.push({ ...e, colIndex: colIdx, colCount, colSpan });
      });
    });
  }

  return laid;
}

export default function App({ agenda = {}, dispatch = () => {}, currentUser = {}, getUserEmail = () => '', calendarLoading = false }) {
  const [currentTimeTop, setCurrentTimeTop] = React.useState(null);
  const [dragOverSlot, setDragOverSlot] = React.useState(null);

  const handleDragOver = (e, time) => {
    e.preventDefault();
    console.log('👀 [DRAG] DragOver:', time);
    setDragOverSlot(time);
  };
  
  const handleDragLeave = () => {
    console.log('👀 [DRAG] DragLeave');
    setDragOverSlot(null);
  };

  const handleDrop = async (e, time) => {
    e.preventDefault();
    console.log('👀 [DRAG] Drop started at:', time);
    
    const subtaskId = e.dataTransfer.getData("subtaskId");
    const source = e.dataTransfer.getData("source");
    const taskText = e.dataTransfer.getData("taskText");
    const estimatedTime = e.dataTransfer.getData("estimatedTime");
    const fromTime = e.dataTransfer.getData("time");

    console.log('🎯 [DRAG] Drop data:', { subtaskId, source, taskText, estimatedTime, time, fromTime });

    if (source === "panel-subtask") {
      let duration = 1; // Default 1 hour
      
      if (estimatedTime && estimatedTime !== 'undefined') {
        // Parse estimated time (e.g., "2h", "30m", "1h 30m")
        const timeMatch = estimatedTime.match(/(\d+)h?\s*(\d+)?m?/);
        if (timeMatch) {
          const hours = parseInt(timeMatch[1]) || 0;
          const minutes = parseInt(timeMatch[2]) || 0;
          duration = hours + (minutes / 60);
        }
      } else {
        // Ask for duration if no estimated time
        const userInput = prompt(`No hay tiempo estimado para "${taskText}".\n\nIngresa la duración (ejemplos: "2h", "30m", "1h 30m"):`);
        if (!userInput) {
          setDragOverSlot(null);
          return;
        }
        
        const timeMatch = userInput.match(/(\d+)h?\s*(\d+)?m?/);
        if (timeMatch) {
          const hours = parseInt(timeMatch[1]) || 0;
          const minutes = parseInt(timeMatch[2]) || 0;
          duration = hours + (minutes / 60);
        }
      }
      
      console.log('✅ [DRAG] Scheduling subtask with duration:', duration);
      
      // Add to agenda
      dispatch({ type: 'SCHEDULE_TASK', payload: { id: subtaskId, time, taskText, source, duration } });
      
      // Create calendar event
      try {
        const userEmail = await getUserEmail(currentUser);
        const result = await invoke('createCalendarEvent', {
          taskText,
          time,
          duration,
          userEmail
        });
        
        if (result.success) {
          console.log('✅ [CALENDAR] Event created:', result.event);
        } else {
          console.error('❌ [CALENDAR] Error:', result.error);
        }
      } catch (error) {
        console.error('❌ [CALENDAR] Error creating event:', error);
      }
    } else if (source === "agenda") {
      // Moving existing event
      const duration = parseFloat(e.dataTransfer.getData("duration")) || 1;
      
      console.log('🔄 [DRAG] Moving existing event from', fromTime, 'to', time);
      
      try {
        const userEmail = await getUserEmail(currentUser);
        const result = await invoke('updateCalendarEvent', {
          taskText,
          oldTime: fromTime,
          newTime: time,
          duration,
          userEmail
        });
        
        if (result.success) {
          console.log('✅ [CALENDAR] Event moved successfully');
          console.log('🚀 [DISPATCH] Calling MOVE_SCHEDULED_TASK with:', { id: subtaskId, oldTime: fromTime, newTime: time });
          dispatch({
            type: 'MOVE_SCHEDULED_TASK',
            payload: {
              id: subtaskId,
              oldTime: fromTime,
              newTime: time
            }
          });
          console.log('✅ [DISPATCH] MOVE_SCHEDULED_TASK dispatched');
        } else {
          console.error('❌ [CALENDAR] Error moving event:', result.error);
          alert(`Error al mover evento: ${result.error}`);
        }
      } catch (error) {
        console.error('❌ [CALENDAR] Error moving event:', error);
        alert('Error al mover el evento');
      }
    } else {
      console.log('❌ [DRAG] Invalid source:', source);
    }
    setDragOverSlot(null);
  };

  React.useEffect(() => {
    const updateCurrentTimeLine = () => {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      if (currentHour >= START_HOUR && currentHour < END_HOUR) {
        const minutesFromStart = (currentHour - START_HOUR) * 60 + currentMinute;
        setCurrentTimeTop(minutesFromStart * PX_PER_MIN);
      } else {
        setCurrentTimeTop(null);
      }
    };

    updateCurrentTimeLine();
    const intervalId = setInterval(updateCurrentTimeLine, 60000);
    return () => clearInterval(intervalId);
  }, []);

  const events = useMemo(() => {
    const result = Object.entries(agenda || {}).flatMap(([time, tasks]) =>
      (tasks || []).map(t => {
        const durationMin = Math.max(1, Math.round((t.duration || 1) * 60));
        console.log(`📊 [AGENDA-DEBUG] Evento: ${t.text}, Duración original: ${t.duration}h, Duración en minutos: ${durationMin}`);
        return {
          id: t.id,
          title: t.text,
          start: time,
          durationMin
        };
      })
    );
    console.log('📊 [AGENDA-DEBUG] Eventos procesados:', result);
    return result;
  }, [agenda]);

  const laidOut = useMemo(() => layoutEvents(events), [events]);

  return (
    <div className="bg-steam-blue-light rounded-xl shadow-lg p-4 sm:p-6 border border-steam-blue w-full max-w-4xl mx-auto font-sans">
      <h3 className="text-xl font-bold text-steam-text flex items-center mb-6">
        <Calendar className="w-6 h-6 mr-3 text-steam-accent" />
        Agenda del Día
        {calendarLoading && (
          <div className="ml-3 flex items-center text-sm text-steam-accent">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-steam-accent border-t-transparent mr-2"></div>
            <span className="animate-pulse">Sincronizando...</span>
          </div>
        )}
      </h3>

      {calendarLoading && (
        <div className="mb-6 space-y-3">
          {/* Skeleton para eventos del calendario */}
          {[9, 11, 14, 16].map((hour) => (
            <div key={hour} className="relative">
              <div className="absolute left-0 w-12 text-xs text-gray-400 animate-pulse">
                <div className="h-3 bg-gray-200 rounded w-8"></div>
              </div>
              <div className="ml-16 animate-pulse">
                <div className="bg-linear-to-r from-steam-accent/20 to-steam-accent/10 border border-steam-accent/30 rounded-lg p-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-steam-accent/30 rounded w-3/4"></div>
                      <div className="h-3 bg-steam-accent/20 rounded w-1/2"></div>
                    </div>
                    <div className="w-2 h-2 bg-steam-accent/50 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!calendarLoading && (
        <div className="relative -mx-4 sm:-mx-6">
        <div className="relative" style={{ height: totalHeight }}>
          {hours.map((h) => {
            const y = (h - START_HOUR) * PX_PER_HOUR;
            const yHalf = y + (PX_PER_HOUR / 2);
            const timeSlot = `${h}:00`;
            return (
              <React.Fragment key={h}>
                <div
                  className={`absolute transition-colors ${dragOverSlot === timeSlot ? 'bg-steam-accent/10' : ''}`}
                  style={{ top: y, left: TIME_GUTTER_PX, right: 0, height: PX_PER_HOUR, borderTop: '1px solid #2a475e', zIndex: 5 }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleDragOver(e, timeSlot);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleDragLeave();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleDrop(e, timeSlot);
                  }}
                />
                <div
                  className="absolute text-steam-text-muted text-xs"
                  style={{ top: y - 7, left: 0, width: TIME_GUTTER_PX, textAlign: 'right', paddingRight: 8 }}
                >
                  {`${h}:00`}
                </div>
                {h < END_HOUR && (
                  <div
                    className="absolute"
                    style={{ top: yHalf, left: TIME_GUTTER_PX, right: 0, height: 0, borderTop: '1px dashed #2a475e' }}
                  />
                )}
              </React.Fragment>
            );
          })}

          <div
            className="absolute bg-steam-blue"
            style={{
              left: TIME_GUTTER_PX,
              right: 0,
              top: (13 - START_HOUR) * PX_PER_HOUR,
              height: PX_PER_HOUR
            }}
          />

          {currentTimeTop !== null && (
            <div className="absolute" style={{ top: currentTimeTop, left: TIME_GUTTER_PX, right: 0, zIndex: 10 }}>
              <div className="relative h-0">
                <div className="absolute -left-1 -top-1 w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="absolute h-px bg-red-500 w-full"></div>
              </div>
            </div>
          )}

          <div
            className="absolute top-0"
            style={{ left: TIME_GUTTER_PX + INSET_PX, right: INSET_PX, bottom: 0 }}
          >
            {laidOut.map(item => {
              const top = toMinFromStart(item.start) * PX_PER_MIN;
              const height = Math.max(24, item.durationMin * PX_PER_MIN - 2);
              const width = `calc((100% - ${(item.colCount - 1) * GUTTER_PX}px) / ${item.colCount} * ${item.colSpan} + ${(item.colSpan - 1) * GUTTER_PX}px)`;
              const left = `calc(${(100 / item.colCount) * item.colIndex}% + ${GUTTER_PX * item.colIndex}px)`;
              const colors = colorPalette[parseInt(item.id, 10) % colorPalette.length];

              return (
                <ScheduledTaskItem
                  key={item.id}
                  task={{ id: item.id, text: item.title, duration: item.durationMin / 60 }}
                  time={item.start}
                  dispatch={dispatch}
                  currentUser={currentUser}
                  getUserEmail={getUserEmail}
                  style={{ position: 'absolute', top, height, left, width, zIndex: 1 }}
                  colors={colors}
                />
              );
            })}
          </div>
        </div>
        </div>
      )}
    </div>
  );
}