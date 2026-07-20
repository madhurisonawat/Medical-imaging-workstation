// src/hooks/useChatSocket.js

import { useEffect, useRef, useState } from "react";

const isProd = import.meta["env"]?.PROD;
const SOCKET_URL = isProd
  ? "wss://medical-imaging-workstation-production.up.railway.app/ws/chat"
  : "ws://localhost:8000/ws/chat";

const useChatSocket = ({ activeSessionId, setSessions }) => {
  const socketRef = useRef(null);

  const liveResponseRef = useRef("");

  const [liveResponse, setLiveResponse] = useState("");

  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const socket = new WebSocket(SOCKET_URL);

    socketRef.current = socket;

    socket.onopen = () => {
      console.log("✅ WebSocket Connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "token") {
        setLiveResponse((prev) => {
          const updated = prev + data.content;

          liveResponseRef.current = updated;

          return updated;
        });
      }

      if (data.type === "status" && data.content === "[DONE]") {
        const completeResponse = liveResponseRef.current;

        setSessions((previousSessions) =>
          previousSessions.map((session) => {
            if (session.id !== activeSessionId) {
              return session;
            }

            return {
              ...session,
              messages: [
                ...session.messages,
                {
                  role: "assistant",
                  content: completeResponse,
                },
              ],
            };
          }),
        );

        liveResponseRef.current = "";

        setLiveResponse("");

        setIsProcessing(false);
      }
    };

    socket.onerror = (error) => {
      console.error("WebSocket Error:", error);
    };

    socket.onclose = () => {
      console.log("❌ WebSocket Closed");
    };

    return () => {
      socket.close();
    };
  }, [activeSessionId, setSessions]);

  const sendPrompt = (prompt) => {
    if (!socketRef.current) return;

    if (socketRef.current.readyState !== WebSocket.OPEN) {
      return;
    }

    liveResponseRef.current = "";

    setLiveResponse("");

    setIsProcessing(true);

    socketRef.current.send(prompt);
  };

  const clearLiveResponse = () => {
    liveResponseRef.current = "";
    setLiveResponse("");
  };

  return {
    liveResponse,
    isProcessing,
    sendPrompt,
    clearLiveResponse,
    setIsProcessing,
  };
};

export default useChatSocket;
