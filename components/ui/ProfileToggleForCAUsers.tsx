"use client";
import { useUserContext } from "@/components/providers/UserProvider";
import { useRouter } from "next/navigation";

export default function ProfileToggleForCAUsers() {

  const { user, activeUserRole, setActiveUserRole } = useUserContext();
  const router = useRouter();

  const handleSwitchToRegular = () => {
    setActiveUserRole("SME_USER");
    router.push("/sme/dashboard");
  };

  const handleSwitchToCA = () => {
    setActiveUserRole("CA_USER");
    router.push("/ca/dashboard");
  };


    return (
        <>
            {user?.role === "CA_USER" && (
            <div className="flex items-center bg-muted rounded-full p-0.5">
                <button
                onClick={handleSwitchToRegular}
                className={`px-2 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                    activeUserRole === "SME_USER"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                >
                Regular
                </button>
                <button
                onClick={handleSwitchToCA}
                className={`px-2 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                    activeUserRole === "CA_USER"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                >
                CA
                </button>
            </div>
            )}
        </>

    )


}