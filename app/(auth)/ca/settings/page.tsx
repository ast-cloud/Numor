"use client";

import { useUserContext } from "@/components/providers/UserProvider";


const CASettings = () => {

  const userContext = useUserContext();

  return (
    <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">CA Settings</h1>
        {/* Settings form or content goes here */}
        <p>Welcome, {userContext.user?.name}! Here you can update your settings.</p>
    </div>
  );
}
export default CASettings;