"use client";

import React, { useState, useEffect } from 'react';
import vapi from '@/lib/vapi-sdk';
import { Button } from '@/components/ui/button';
import Lottie from 'lottie-react';
import soundwaves from '@/public/soundwaves.json';
import { Companion } from './CompanionCard';

interface CompanionComponentProps {
  companion: Companion;
}

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const CompanionComponent: React.FC<CompanionComponentProps> = ({ companion }) => {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isAISpeaking, setIsAISpeaking] = useState(false);
  const [transcript, setTranscript] = useState<Message[]>([]);

  useEffect(() => {
    const onCallStart = () => {
      setIsSessionActive(true);
    };

    const onCallEnd = () => {
      setIsSessionActive(false);
    };

    const onSpeechStart = () => {
      setIsAISpeaking(true);
    };

    const onSpeechEnd = () => {
      setIsAISpeaking(false);
    };

    const onMessage = (message: any) => {
      setTranscript((prev) => [...prev, { role: message.role, content: message.message }]);
    };

    vapi.on('call-start', onCallStart);
    vapi.on('call-end', onCallEnd);
    vapi.on('speech-start', onSpeechStart);
    vapi.on('speech-end', onSpeechEnd);
    vapi.on('message', onMessage);

    return () => {
      vapi.off('call-start', onCallStart);
      vapi.off('call-end', onCallEnd);
      vapi.off('speech-start', onSpeechStart);
      vapi.off('speech-end', onSpeechEnd);
      vapi.off('message', onMessage);
    };
  }, []);

  const handleCallStart = () => {
    vapi.start({
      model: {
        provider: "openai",
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: `You are ${companion.name}, a knowledgeable and engaging companion focused on ${companion.subject}. Your goal is to discuss ${companion.topic} in a ${companion.style} manner. Keep your responses concise and engaging.`,
          },
        ],
      },
      voice: companion.voice === 'male' ? 'jason' : 'sarah', // Example voices
      firstMessage: `Hello! I am ${companion.name}. Are you ready to dive into the world of ${companion.subject}?`,
    });
  };

  const handleCallEnd = () => {
    vapi.stop();
  };

  return (
    <div className="p-4 border rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Conversation with {companion.name}</h2>
        <div>
          {!isSessionActive ? (
            <Button onClick={handleCallStart}>Start Session</Button>
          ) : (
            <Button onClick={handleCallEnd} variant="destructive">End Session</Button>
          )}
        </div>
      </div>

      {isAISpeaking && (
        <div className="w-48 h-48 mx-auto">
          <Lottie animationData={soundwaves} />
        </div>
      )}

      <div className="space-y-4 h-96 overflow-y-auto p-4 bg-gray-50 rounded-md">
        {transcript.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-2 rounded-lg ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
              <p><strong>{msg.role === 'user' ? 'You' : companion.name}:</strong> {msg.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanionComponent;
