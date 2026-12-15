import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('ARJIMITRA ErrorBoundary caught:', error.name, errorInfo.componentStack);
    }
  }

  private handleReload = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                  Something went wrong
                </h2>
                <p className="text-xs text-slate-500">ARJIMITRA Citizen Guidance</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed break-words">
              {this.state.message.startsWith('{')
                ? 'A database permission or connectivity error occurred. Please ensure your account email is verified or continue in Guest mode.'
                : this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0B1E3D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16325C]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reload Portal</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
