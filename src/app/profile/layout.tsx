// app/profile/layout.tsx

import ProfileSidebar from "../_components/ProfileSidebar/ProfileSidebar";


export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <section className="bg-linear-to-r from-green-500 to-green-400 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 text-sm text-white/80">Home / My Account</nav>
          <h1 className="text-3xl font-bold text-white">My Account</h1>
          <p className="text-white/90">Manage your addresses and account settings</p>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row">
        <aside className="md:w-64 md:shrink-0">
          <ProfileSidebar />
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}