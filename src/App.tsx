import React from 'react';
import { BioQuestLanding } from './components/BioQuestLanding';
export type Message = {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
};
export function App() {
  return <BioQuestLanding />;
}