// src/components/MessageBubble.jsx

import { messageBubbleStyle } from "../styles/styles";

const MessageBubble = ({ role, content }) => {
  return <div style={messageBubbleStyle(role)}>{content}</div>;
};

export default MessageBubble;
