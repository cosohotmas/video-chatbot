import { useState, useEffect, useRef } from 'react';

interface Message {
  id: string;
  role: 'user' | 'bot' | 'error';
  content: string;
  videoUrl?: string;
  optimizedPrompt?: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      if (!response.ok) {
        throw new Error('서버 응답 오류');
      }

      const data = await response.json();

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: data.response || '영상 생성 요청을 처리했습니다.',
        videoUrl: data.videoUrl,
        optimizedPrompt: data.optimizedPrompt,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'error',
        content: '영상 생성 중 오류가 발생했습니다. 다시 시도해 주세요.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>영상을 만들고 싶은 내용을 입력해 주세요.</p>
            <p style={{ fontSize: '0.85rem', marginTop: '4px', opacity: 0.7 }}>
              예: "초등학생을 위한 '물의 순환' 애니메이션 영상, 1분"
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.role}`}
            >
              {msg.content}
              {msg.role === 'bot' && (
                <div className="video-result" style={{ marginTop: '8px' }}>
                  {msg.optimizedPrompt && (
                    <div style={{ marginBottom: '8px' }}>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px' }}>
                        🎯 최적화된 영상 프롬프트
                      </p>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <input
                          type="text"
                          value={msg.optimizedPrompt}
                          readOnly
                          style={{
                            flex: 1,
                            padding: '6px 10px',
                            border: '1px solid #cbd5e1',
                            borderRadius: '6px',
                            fontSize: '0.8rem',
                            background: '#f8fafc',
                          }}
                        />
                        <button
                          onClick={() => {
                            copyToClipboard(msg.optimizedPrompt ?? '');
                          }}
                          style={{
                            padding: '6px 12px',
                            background: '#4f46e5',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '6px',
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                          }}
                        >
                          복사
                        </button>
                      </div>
                      {msg.videoUrl && (
                        <p style={{ fontSize: '0.8rem', marginTop: '6px', color: '#64748b' }}>
                          위 프롬프트를 복사해 <a href={msg.videoUrl} target="_blank" rel="noopener noreferrer">Runway 웹 무료 플랜</a>에 붙여넣어 영상을 생성하세요.
                        </p>
                      )}
                    </div>
                  )}
                  {!msg.optimizedPrompt && msg.videoUrl && (
                    <p style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      <a href={msg.videoUrl} target="_blank" rel="noopener noreferrer">Runway 웹에서 영상 생성하기</a>
                    </p>
                  )}
                </div>
              )}
            </div>
          ))
        )}
        {isLoading && (
          <div className="message bot">생성 중입니다...</div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form className="input-area" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="영상을 만들고 싶은 내용을 입력하세요..."
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          전송
        </button>
      </form>
    </div>
  );
} // PR 1: 챗봇 UI 프로토타입 / PR 3: Runway 웹 링크 제공
