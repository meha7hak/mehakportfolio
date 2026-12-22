import { Component } from "react";
import { MotionConfig } from "framer-motion";
import Homepage from "./pages/Homepage";

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: "2rem",
            background: "var(--ivory, #F4EEE8)",
            color: "var(--ink, #171315)",
            fontFamily: "var(--font-body, system-ui, sans-serif)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              maxWidth: "560px",
              padding: "2rem",
              background: "var(--ivory-soft, #FAF7F3)",
              border: "2px solid #171315",
              boxShadow: "6px 6px 0px #35101F",
            }}
          >
            <h1 style={{ marginBottom: "0.75rem", fontSize: "1.8rem" }}>
              Something went wrong
            </h1>
            <p style={{ marginBottom: "1rem", color: "#4C4246" }}>
              Please refresh the page to reload the portfolio.
            </p>
            <pre
              style={{
                padding: "0.9rem",
                background: "#EAE2DD",
                border: "1.5px solid #171315",
                overflow: "auto",
                textAlign: "left",
                fontSize: "0.82rem",
              }}
            >
              {this.state.error?.message ?? String(this.state.error)}
            </pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <Homepage />
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
