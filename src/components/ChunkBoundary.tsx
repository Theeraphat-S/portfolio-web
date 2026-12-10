import React from "react";

interface ChunkBoundaryProps {
  children: React.ReactNode;
  onError?: (error: unknown) => void;
}

interface ChunkBoundaryState {
  failed: boolean;
}

export class ChunkBoundary extends React.Component<
  ChunkBoundaryProps,
  ChunkBoundaryState
> {
  state: ChunkBoundaryState = { failed: false };

  static getDerivedStateFromError(): ChunkBoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    this.props.onError?.(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default ChunkBoundary;
