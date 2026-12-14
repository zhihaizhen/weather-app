const Block = ({ className }: { className: string }) => (
  <div
    className={`animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800 ${className}`}
  />
)

const WeatherSkeleton = () => {
  return (
    <div className="flex flex-col gap-4">
      <Block className="h-64 w-full" />
      <Block className="h-40 w-full" />
      <Block className="h-80 w-full" />
    </div>
  )
}

export default WeatherSkeleton
