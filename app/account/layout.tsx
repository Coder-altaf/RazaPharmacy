import AccountSidebar from "@/components/account/AccountSidebar";

export default function AccountLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Account Header */}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-green-700">
            Mediheal Pharmacy
          </p>

          <h1 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            My Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your profile, orders and account settings.
          </p>
        </div>

        {/* Account Layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="min-w-0">
            <AccountSidebar />
          </aside>

          {/* Page Content */}
          <section className="min-w-0">{children}</section>
        </div>
      </div>
    </main>
  );
}
