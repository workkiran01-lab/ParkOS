import { friendlyError } from '@/lib/errors'

type ErrorFallbackProps = {
  // Route loaders and components can throw anything, not only Error.
  error: unknown
}

const FALLBACK_MESSAGE = 'An unexpected error occurred. Please try again.'

export function ErrorFallback({ error }: ErrorFallbackProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-3xl font-bold tracking-tight">
        Something went wrong
      </h1>
      <p className="max-w-md text-center text-sm text-gray-500">
        {friendlyError(error, FALLBACK_MESSAGE)}
      </p>
      <button
        type="button"
        onClick={() => window.location.assign('/')}
        className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
      >
        Back to home
      </button>
    </main>
  )
}
