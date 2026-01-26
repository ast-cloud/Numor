import Sidebar from "@/components/Sidebar";
import DarkModeButton from "@/components/ui/darkmodebutton";
import { getLoggedInUser } from "@/lib/user";
import { UserProvider } from "@/components/providers/UserProvider";
import ProfileToggleForCAUsers from "@/components/ui/ProfileToggleForCAUsers";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const { theme, toggleTheme } = useTheme();
  const user = await getLoggedInUser();
  console.log("User in layout:", user);
  
  return (
    <UserProvider user={user}>
      <div className="min-h-screen bg-background flex relative">
        <div className="fixed top-0 left-0 h-screen z-40">
          <Sidebar />
        </div>
        <main className={`flex-1 min-w-0 overflow-x-hidden p-8 pt-20 transition-all duration-300 ml-64`}>
          {children}
        </main>
        <div className="absolute top-4 right-4 flex items-center gap-2 z-50">
          <ProfileToggleForCAUsers />
          {/* Dark Mode Toggle - Top Right */}
          <DarkModeButton />
        </div>
      </div>
    </UserProvider>
  );
}

