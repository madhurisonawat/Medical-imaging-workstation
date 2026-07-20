// src/components/Sidebar.jsx

import {
  newChatButtonStyle,
  sessionContainerStyle,
  sessionHeadingStyle,
  sessionItemStyle,
  sidebarStyle,
} from "../styles/styles";

const Sidebar = ({
  sessions,
  activeSessionId,
  setActiveSessionId,
  handleCreateNewChat,
  isProcessing,
}) => {
  return (
    <div style={sidebarStyle}>
      <button onClick={handleCreateNewChat} style={newChatButtonStyle}>
        ➕ New Chat Session
      </button>

      <div style={sessionContainerStyle}>
        <p style={sessionHeadingStyle}>Recent Interactions</p>

        {sessions.map((session) => (
          <div
            key={session.id}
            onClick={() => {
              if (!isProcessing) {
                setActiveSessionId(session.id);
              }
            }}
            style={sessionItemStyle(
              session.id === activeSessionId,
              isProcessing,
            )}
          >
            💬 {session.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
