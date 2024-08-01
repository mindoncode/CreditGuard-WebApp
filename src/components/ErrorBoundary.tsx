import React, { type ErrorInfo, type ReactNode, Component } from 'react';

import Error from '../pages/Error';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
    };
  }

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {}

  public render() {
    const { hasError } = this.state;
    const { children } = this.props;
    if (hasError) {
      return <Error code={500} />;
    }

    return children;
  }
}

export default ErrorBoundary;
