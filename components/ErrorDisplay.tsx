'use client';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorDisplay({ message, onRetry }: ErrorDisplayProps) {
  const isApiKeyError =
    message.toLowerCase().includes('api key') ||
    message.toLowerCase().includes('unauthorized') ||
    message.toLowerCase().includes('401');

  return (
    <div
      className="rounded-2xl border border-red-500/20 bg-red-500/8 backdrop-blur-xl p-6 space-y-4"
      role="alert"
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl" aria-hidden="true">⚠️</span>
        <div className="space-y-1.5">
          <p className="text-white font-semibold text-sm">
            {isApiKeyError ? 'API Key Required' : 'Failed to load weather'}
          </p>
          <p className="text-white/60 text-sm leading-relaxed">{message}</p>
          {isApiKeyError && (
            <p className="text-white/50 text-xs leading-relaxed mt-2 pt-2 border-t border-white/10">
              Add your <code className="bg-white/10 px-1 py-0.5 rounded text-white/80">OPENWEATHER_API_KEY</code>{' '}
              to <code className="bg-white/10 px-1 py-0.5 rounded text-white/80">.env.local</code> and
              subscribe to the{' '}
              <a
                href="https://openweathermap.org/api/one-call-4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
              >
                One Call API 4.0
              </a>
              .
            </p>
          )}
        </div>
      </div>

      {onRetry && !isApiKeyError && (
        <button
          onClick={onRetry}
          className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          Try again
        </button>
      )}
    </div>
  );
}
