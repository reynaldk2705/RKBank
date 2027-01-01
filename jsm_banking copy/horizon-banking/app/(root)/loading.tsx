export default function DashboardLoading() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
        <div className="relative size-12">
          <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-blue-600" />
        </div>
        <p className="text-14 font-medium text-gray-600">Loading RKBank...</p>
      </div>
    </main>
  );
}
