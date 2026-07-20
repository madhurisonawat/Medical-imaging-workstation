// src/components/EmptyState.jsx

import {
  emptyIconStyle,
  emptyStateStyle,
  emptyTextStyle,
} from "../styles/styles";

const EmptyState = () => {
  return (
    <div style={emptyStateStyle}>
      <p style={emptyIconStyle}>🩺</p>

      <p style={emptyTextStyle}>
        Describe clinical symptoms. Medical Assitant bot will help you to
        evaluate required checkups.
      </p>
    </div>
  );
};

export default EmptyState;
