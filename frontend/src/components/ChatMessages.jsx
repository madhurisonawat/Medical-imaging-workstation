// src/components/ChatMessages.jsx

import EmptyState from "./EmptyState";
import MessageBubble from "./MessageBubble";

import { messagesContainerStyle } from "../styles/styles";

const ChatMessages = ({ messages, liveResponse, chatEndRef }) => {
  const showEmptyState = messages.length === 0 && !liveResponse;

  return (
    <div style={messagesContainerStyle}>
      {showEmptyState && <EmptyState />}

      {messages.map((message, index) => (
        <MessageBubble
          key={index}
          role={message.role}
          content={message.content}
        />
      ))}

      {liveResponse && (
        <MessageBubble role="assistant" content={liveResponse} />
      )}

      <div ref={chatEndRef} />
    </div>
  );
};

export default ChatMessages;
