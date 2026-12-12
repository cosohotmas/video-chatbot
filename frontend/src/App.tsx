import { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import './index.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 영상 생성 챗봇</h1>
        <p className="subtitle">텍스트로 영상을 요청하세요</p>
      </header>
      <main className="app-main">
        <ChatInterface />
      </main>
    </div>
  );
}

export default App;