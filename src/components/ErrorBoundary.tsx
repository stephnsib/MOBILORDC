import React from 'react';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Mobilo Error Boundary caught:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[300px] flex items-center justify-center p-6 bg-[#F8FAF8]">
          <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-3xl p-6 shadow-xl text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl">error_outline</span>
            </div>
            <h3 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] mb-2">
              Une anomalie d'affichage est survenue
            </h3>
            <p className="text-xs text-[#64748B] mb-5 leading-relaxed">
              Le composant a rencontré un problème inattendu. Cliquez ci-dessous pour recharger cette section sans perdre vos données.
            </p>
            <div className="flex gap-3 w-full">
              <button
                onClick={this.handleReset}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#16A34A] text-white font-bold text-xs hover:bg-[#15803D] transition-colors cursor-pointer"
              >
                Réessayer
              </button>
              <button
                onClick={() => window.location.reload()}
                className="py-2.5 px-4 rounded-xl bg-[#F1F5F9] text-[#475569] font-bold text-xs hover:bg-[#E2E8F0] transition-colors cursor-pointer"
              >
                Actualiser la page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

