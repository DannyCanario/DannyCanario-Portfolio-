"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { failed: boolean };

export class SceneBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch() {
    // The 3D layer is decorative: if WebGL fails, the page keeps working.
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}
