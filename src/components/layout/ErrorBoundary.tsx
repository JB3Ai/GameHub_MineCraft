import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#111C16] text-[#F4F8F5] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl bg-[#20372A] border border-[#2F4F3D] p-8 text-center">
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="mt-3 text-sm text-[#C5D6CB]">
              An unexpected error interrupted this page. Return to the GameHub homepage to continue.
            </p>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2DAE6D] text-[#0B1D13] font-semibold text-sm"
            >
              Return Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
