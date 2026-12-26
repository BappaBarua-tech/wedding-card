import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFF9F0] text-[#24211E] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full border border-[#D6B879]/50 bg-[#FFF9F0] p-10 text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-4">
              Momentary Pause
            </p>
            <h1 className="font-serif text-3xl text-[#123C32] mb-4">
              We encountered an unexpected interruption
            </h1>
            <p className="text-sm text-[#24211E]/75 leading-relaxed mb-8">
              Please refresh the page to return to the wedding invitation.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#123C32] text-[#FFF9F0] text-xs uppercase tracking-[0.22em] hover:bg-[#0B2620] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
