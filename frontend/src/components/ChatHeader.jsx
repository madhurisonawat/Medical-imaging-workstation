// src/components/ChatHeader.jsx

import {
  headerStyle,
  headerSubtitleStyle,
  headerTitleStyle,
} from "../styles/styles";

const ChatHeader = ({ activeSession }) => {
  return (
    <div style={headerStyle}>
      <h3 style={headerTitleStyle}>Clinical Decision Workspace</h3>

      <p style={headerSubtitleStyle}>Active Session: {activeSession?.title}</p>
    </div>
  );
};

export default ChatHeader;
