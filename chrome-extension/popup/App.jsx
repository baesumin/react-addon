// popup/App.jsx
import React, { useState, useEffect, useRef } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [portalData, setPortalData] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Vue.js 포탈과의 연결 상태 확인
    checkPortalConnection();

    // 메시지 리스너 등록
    chrome.runtime.onMessage.addListener(handleMessage);

    return () => {
      chrome.runtime.onMessage.removeListener(handleMessage);
    };
  }, []);

  useEffect(() => {
    // 메시지가 추가될 때마다 스크롤을 아래로
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const checkPortalConnection = async () => {
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (tab.url && tab.url.includes("localhost:3000")) {
        setIsConnected(true);
        // Vue.js 포탈에 연결 신호 전송
        chrome.tabs.sendMessage(tab.id, {
          type: "ADDON_READY",
          source: "react-addon",
        });

        // 초기 환영 메시지
        setMessages([
          {
            role: "assistant",
            content: "안녕하세요! 무엇을 도와드릴까요?",
            timestamp: Date.now(),
          },
        ]);
      }
    } catch (error) {
      console.error("포탈 연결 실패:", error);
    }
  };

  const handleMessage = (message, sender, sendResponse) => {
    if (message.type === "AI_RESPONSE") {
      // AI 응답 받기
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: message.data.text,
          timestamp: Date.now(),
          action: message.data.action, // 페이지 이동 등의 액션
        },
      ]);

      // 액션이 있으면 실행
      if (message.data.action) {
        executeAction(message.data.action);
      }
    } else if (message.type === "PORTAL_DATA") {
      // Vue 포탈 데이터 받기
      setPortalData(message.data);
      console.log("포탈 데이터 수신:", message.data);
    }
  };

  const executeAction = async (action) => {
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      // Vue 포탈에 액션 전송
      chrome.tabs.sendMessage(tab.id, {
        type: "NAVIGATE",
        data: action,
      });
    } catch (error) {
      console.error("액션 실행 실패:", error);
    }
  };

  const sendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      role: "user",
      content: inputValue,
      timestamp: Date.now(),
    };

    // 사용자 메시지 추가
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      // Background script로 AI 처리 요청 (포탈 데이터 포함)
      chrome.runtime.sendMessage({
        type: "PROCESS_AI_QUERY",
        data: {
          message: inputValue,
          portalData: portalData,
          conversationHistory: messages,
        },
      });
    } catch (error) {
      console.error("메시지 전송 실패:", error);
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "죄송합니다. 메시지 전송 중 오류가 발생했습니다.",
          timestamp: Date.now(),
        },
      ]);
    }
  };

  return (
    <div className="ai-agent-popup">
      <div className="header">
        <h2>🤖 AI Agent</h2>
        <div className="connection-status">
          {isConnected ? (
            <span className="connected">● 연결됨</span>
          ) : (
            <span className="disconnected">● 연결 안됨</span>
          )}
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            <div className="message-content">{msg.content}</div>
            <div className="message-time">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message assistant">
            <div className="message-content typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-area">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="메시지를 입력하세요..."
          onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
          disabled={!isConnected || isLoading}
        />
        <button
          onClick={sendMessage}
          disabled={!isConnected || isLoading || !inputValue.trim()}
        >
          전송
        </button>
      </div>
    </div>
  );
}

export default App;
