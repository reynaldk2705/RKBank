
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-screen w-full justify-between font-inter">
      {children}
      <div className="auth-asset">
        <div className="relative flex h-full w-full max-w-[520px] flex-col justify-end overflow-hidden rounded-l-2xl bg-[#102a43] p-10 text-white">
          <div className="absolute right-[-80px] top-[-80px] size-64 rounded-full border-[32px] border-[#2cb67d]/30" />
          <div className="absolute bottom-24 left-[-70px] size-48 rounded-full border-[24px] border-[#ffd166]/20" />
          <p className="relative mb-4 text-14 font-semibold uppercase tracking-[0.18em] text-[#9ec5fe]">
            Private banking
          </p>
          <h2 className="relative max-w-md text-36 font-bold leading-tight">
            Your finances, clearly in view.
          </h2>
          <p className="relative mt-5 max-w-md text-16 leading-7 text-blue-100">
            Manage connected accounts, review activity, and move money securely with RKBank.
          </p>
        </div>
      </div>
    </main>
  );
}
