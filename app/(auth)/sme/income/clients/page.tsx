"use client";
import { useRouter } from "next/navigation";
import ClientsView from "@/components/ClientsView";

const Clients = () => {
  const router = useRouter();
  return <ClientsView onBack={() => router.push("/income")} />;
};

export default Clients;
