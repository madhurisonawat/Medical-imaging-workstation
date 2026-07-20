// src/components/ChatInput.jsx

import {
  buttonStyle,
  formStyle,
  inputContainerStyle,
  inputStyle,
} from "../styles/styles";

const ChatInput = ({
  promptInput,
  setPromptInput,
  handleDispatchPrompt,
  isProcessing,
}) => {
  return (
    <div style={inputContainerStyle}>
      <form onSubmit={handleDispatchPrompt} style={formStyle}>
        <input
          type="text"
          value={promptInput}
          onChange={(e) => setPromptInput(e.target.value)}
          placeholder="Describe symptoms..."
          disabled={isProcessing}
          style={inputStyle}
        />

        <button
          type="submit"
          disabled={isProcessing}
          style={buttonStyle(isProcessing)}
        >
          {isProcessing ? "Streaming..." : "Query"}
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
