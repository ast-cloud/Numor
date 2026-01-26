"use client";

import { useUserContext } from "@/components/providers/UserProvider";


const CASettings = () => {

  const userContext = useUserContext();

  return (
    <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">CA Availability</h1>
        {/* Availability form or content goes here */}
        <p>Welcome, {userContext.user?.name}! Here you can update your availability.</p>
    </div>
  );
}
export default CASettings;