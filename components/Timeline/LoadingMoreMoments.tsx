const dotDelays = ["0ms", "150ms", "300ms"];

const LoadingMoreMoments = () => (
  <div
    role="status"
    aria-live="polite"
    className="flex flex-col items-center gap-3 py-10 font-archivo text-sm text-grey-moss-400"
  >
    <div className="flex gap-1.5">
      {dotDelays.map((delay) => (
        <span
          key={delay}
          className="size-1.5 animate-pulse rounded-full bg-grey-moss-400"
          style={{ animationDelay: delay }}
        />
      ))}
    </div>
    Loading older moments
  </div>
);

export default LoadingMoreMoments;
