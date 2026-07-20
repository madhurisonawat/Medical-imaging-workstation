// src/components/ChatWorkspace.jsx

import { useEffect, useRef, useState } from "react";

import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import ChatMessages from "./ChatMessages";
import Sidebar from "./Sidebar";

import useChatSocket from "../hooks/useChatSocket";

import { rightPanelStyle, workspaceStyle } from "../styles/styles";

const ChatWorkspace = () => {
  // ----------------------------
  // Chat Sessions
  // ----------------------------

  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem("med_chat_sessions");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: "1",
            title: "New Chat Workspace",
            messages: [],
          },
        ];
  });

  const [activeSessionId, setActiveSessionId] = useState(
    () => sessions[0]?.id || "1",
  );

  // ----------------------------
  // Input
  // ----------------------------

  const [promptInput, setPromptInput] = useState("");

  // ----------------------------
  // Scroll
  // ----------------------------

  const chatEndRef = useRef(null);

  // ----------------------------
  // WebSocket Hook
  // ----------------------------

  const {
    liveResponse,
    isProcessing,
    sendPrompt,
    clearLiveResponse,
    setIsProcessing,
  } = useChatSocket({
    activeSessionId,
    setSessions,
  });

  // ----------------------------
  // Save Sessions
  // ----------------------------

  useEffect(() => {
    localStorage.setItem("med_chat_sessions", JSON.stringify(sessions));
  }, [sessions]);

  // ----------------------------
  // Auto Scroll
  // ----------------------------

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [sessions, liveResponse]);

  // ----------------------------
  // Active Session
  // ----------------------------

  const activeSession =
    sessions.find((session) => session.id === activeSessionId) || sessions[0];

  // ----------------------------
  // Create New Chat
  // ----------------------------

  const handleCreateNewChat = () => {
    const newSession = {
      id: Date.now().toString(),
      title: `Consultation ${sessions.length + 1}`,
      messages: [],
    };

    setSessions([newSession, ...sessions]);

    setActiveSessionId(newSession.id);

    setPromptInput("");

    clearLiveResponse();

    setIsProcessing(false);
  };

  // ----------------------------
  // Send Prompt
  // ----------------------------

  const handleDispatchPrompt = (event) => {
    event.preventDefault();

    if (!promptInput.trim()) return;

    if (isProcessing) return;

    const userText = promptInput;

    setPromptInput("");

    clearLiveResponse();

    setSessions((previousSessions) =>
      previousSessions.map((session) => {
        if (session.id !== activeSessionId) {
          return session;
        }

        const updatedTitle =
          session.messages.length === 0
            ? userText.substring(0, 24) + "..."
            : session.title;

        return {
          ...session,
          title: updatedTitle,
          messages: [
            ...session.messages,
            {
              role: "user",
              content: userText,
            },
          ],
        };
      }),
    );

    sendPrompt(userText);
  };

  return (
    <div style={workspaceStyle}>
      <Sidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        setActiveSessionId={setActiveSessionId}
        handleCreateNewChat={handleCreateNewChat}
        isProcessing={isProcessing}
      />

      <div style={rightPanelStyle}>
        <ChatHeader activeSession={activeSession} />

        <ChatMessages
          messages={activeSession?.messages || []}
          liveResponse={liveResponse}
          chatEndRef={chatEndRef}
        />

        <ChatInput
          promptInput={promptInput}
          setPromptInput={setPromptInput}
          handleDispatchPrompt={handleDispatchPrompt}
          isProcessing={isProcessing}
        />
      </div>
    </div>
  );
};

export default ChatWorkspace;
