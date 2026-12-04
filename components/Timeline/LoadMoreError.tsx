const LoadMoreError = ({ onRetry }: { onRetry: () => void }) => (
  <div role="alert" className="flex flex-col items-center gap-3 py-8 font-archivo">
    <p className="text-sm text-grey-moss-400">Couldn&apos;t load older moments.</p>
    <button
      type="button"
      onClick={onRetry}
      className="rounded-lg border border-grey-moss-900 px-4 py-2 text-sm text-grey-moss-900 transition-colors hover:bg-grey-moss-900 hover:text-white"
    >
      Try again
    </button>
  </div>
);

export default LoadMoreError;
