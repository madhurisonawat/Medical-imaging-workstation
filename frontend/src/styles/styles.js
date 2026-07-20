// src/styles/styles.js

export const workspaceStyle = {
  display: "flex",
  height: "85vh",
  maxWidth: "1100px",
  margin: "40px auto",
  background: "#0d0d0f",
  borderRadius: "16px",
  boxShadow: "0 20px 25px -5px rgba(0,0,0,0.7)",
  fontFamily: "system-ui, -apple-system, sans-serif",
  overflow: "hidden",
  border: "1px solid #27272a",
};

// ================= Sidebar =================

export const sidebarStyle = {
  width: "260px",
  background: "#141416",
  borderRight: "1px solid #27272a",
  display: "flex",
  flexDirection: "column",
  padding: "16px",
};

export const newChatButtonStyle = {
  width: "100%",
  padding: "12px",
  background: "transparent",
  color: "#e4e4e7",
  border: "1px dashed #4f46e5",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: 500,
  fontSize: "14px",
  marginBottom: "20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
};

export const sessionContainerStyle = {
  flexGrow: 1,
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

export const sessionHeadingStyle = {
  fontSize: "12px",
  color: "#71717a",
  margin: "0 0 4px 4px",
};

export const sessionItemStyle = (active, disabled) => ({
  padding: "10px 14px",
  borderRadius: "6px",
  background: active ? "#27272a" : "transparent",
  color: active ? "#fff" : "#a1a1aa",
  cursor: disabled ? "not-allowed" : "pointer",
  fontSize: "13px",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

// ================= Main Workspace =================

export const rightPanelStyle = {
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
  background: "#0d0d0f",
};

// ================= Header =================

export const headerStyle = {
  padding: "20px 24px",
  borderBottom: "1px solid #27272a",
  background: "#141416",
};

export const headerTitleStyle = {
  margin: 0,
  fontSize: "18px",
  color: "#f4f4f5",
};

export const headerSubtitleStyle = {
  margin: "2px 0 0 0",
  fontSize: "12px",
  color: "#71717a",
};

// ================= Chat Area =================

export const messagesContainerStyle = {
  flexGrow: 1,
  padding: "24px",
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

export const emptyStateStyle = {
  margin: "auto",
  textAlign: "center",
  color: "#71717a",
  maxWidth: "400px",
};

export const emptyIconStyle = {
  fontSize: "24px",
  margin: "0 0 8px 0",
};

export const emptyTextStyle = {
  fontSize: "14px",
  fontStyle: "italic",
  lineHeight: "1.5",
};

// ================= Message =================

export const messageBubbleStyle = (role) => ({
  alignSelf: role === "user" ? "flex-end" : "flex-start",
  maxWidth: "75%",
  padding: "12px 16px",
  borderRadius: "12px",
  background: role === "user" ? "#4f46e5" : "#18181b",
  color: "#f4f4f5",
  fontSize: "14px",
  whiteSpace: "pre-wrap",
  border: role === "user" ? "none" : "1px solid #27272a",
});

// ================= Input =================

export const inputContainerStyle = {
  padding: "20px 24px",
  borderTop: "1px solid #27272a",
  background: "#141416",
};

export const formStyle = {
  display: "flex",
  gap: "12px",
};

export const inputStyle = {
  flexGrow: 1,
  padding: "14px 18px",
  borderRadius: "8px",
  border: "1px solid #27272a",
  background: "#0d0d0f",
  color: "#fff",
  fontSize: "14px",
  outline: "none",
};

export const buttonStyle = (disabled) => ({
  padding: "14px 28px",
  borderRadius: "8px",
  background: disabled ? "#27272a" : "#4f46e5",
  color: "#fff",
  cursor: disabled ? "not-allowed" : "pointer",
  border: "none",
  fontWeight: 500,
  fontSize: "14px",
});
