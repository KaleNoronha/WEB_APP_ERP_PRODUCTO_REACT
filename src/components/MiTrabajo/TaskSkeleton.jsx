export default function TaskSkeleton() {
  return (
    <div className="bg-steam-blue-light rounded-xl shadow-md border border-steam-blue border-l-4 border-l-steam-accent animate-pulse">
      <div className="p-6 bg-steam-blue rounded-t-xl">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="h-6 bg-steam-accent/30 rounded w-3/4 mb-3"></div>
            <div className="h-4 bg-steam-accent/20 rounded w-1/2"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 bg-steam-accent/30 rounded-full w-20"></div>
            <div className="h-8 w-8 bg-steam-accent/30 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
