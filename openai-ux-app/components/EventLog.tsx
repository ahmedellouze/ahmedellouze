"use client";

import { Event } from '@/types';

interface EventLogProps {
  events: Event[];
}

export default function EventLog({ events }: EventLogProps) {
  return (
    <div className="h-full flex flex-col bg-gray-900">
      <div className="border-b border-gray-800 px-4 py-3">
        <h2 className="text-sm font-semibold text-white">Event Log</h2>
        <p className="text-xs text-gray-500 mt-1">Real-time API events</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {events.length === 0 ? (
          <div className="text-center text-gray-500 text-sm py-8">
            No events yet
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="rounded-lg bg-gray-800 border border-gray-700 p-3 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-medium px-2 py-1 rounded ${
                  event.type === 'client' 
                    ? 'bg-blue-900/50 text-blue-400' 
                    : 'bg-purple-900/50 text-purple-400'
                }`}>
                  {event.type}
                </span>
                <span className="text-xs text-gray-500">
                  {event.timestamp.toLocaleTimeString()}
                </span>
              </div>
              
              <div className="text-xs text-gray-300 font-medium mb-2">
                {event.event}
              </div>
              
              <pre className="text-xs text-gray-400 overflow-x-auto bg-gray-950 rounded p-2 max-h-32 overflow-y-auto">
                {JSON.stringify(event.data, null, 2)}
              </pre>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
