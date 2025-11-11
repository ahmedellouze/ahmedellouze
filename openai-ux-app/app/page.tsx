"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import ChatPanel from '@/components/ChatPanel';
import ConfigPanel from '@/components/ConfigPanel';
import EventLog from '@/components/EventLog';
import { Message, Event, ConversationConfig } from '@/types';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [config, setConfig] = useState<ConversationConfig>({
    model: 'gpt-4',
    temperature: 0.7,
    maxTokens: 2048,
    voice: 'alloy',
  });

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const clientEvent: Event = {
      id: Date.now().toString(),
      type: 'client',
      event: 'message.send',
      timestamp: new Date(),
      data: {
        content,
        model: config.model,
        temperature: config.temperature,
      },
    };
    setEvents((prev) => [clientEvent, ...prev]);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `This is a demo response to: "${content}". In a real implementation, this would connect to the OpenAI API using the Realtime API with WebRTC for low-latency voice and text interactions.`,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);

      const serverEvent: Event = {
        id: (Date.now() + 1).toString(),
        type: 'server',
        event: 'message.received',
        timestamp: new Date(),
        data: {
          content: assistantMessage.content,
          tokens: 150,
          model: config.model,
        },
      };
      setEvents((prev) => [serverEvent, ...prev]);
    }, 1000);
  };

  const handleConfigChange = (newConfig: ConversationConfig) => {
    setConfig(newConfig);
    
    const configEvent: Event = {
      id: Date.now().toString(),
      type: 'client',
      event: 'config.update',
      timestamp: new Date(),
      data: { ...newConfig },
    };
    setEvents((prev) => [configEvent, ...prev]);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 border-r border-gray-800 flex flex-col">
          <div className="flex-1 overflow-hidden">
            <ConfigPanel config={config} onConfigChange={handleConfigChange} />
          </div>
        </aside>

        <main className="flex-1 overflow-hidden">
          <ChatPanel messages={messages} onSendMessage={handleSendMessage} />
        </main>

        <aside className="w-96 border-l border-gray-800 flex flex-col">
          <div className="flex-1 overflow-hidden">
            <EventLog events={events} />
          </div>
        </aside>
      </div>
    </div>
  );
}
