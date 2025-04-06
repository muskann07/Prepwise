import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { isAuthenticated } from "@/lib/actions/auth.action";
import { redirect } from "next/navigation";
import React from "react";

const RootLayout = async ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  const isUserAuthenticated = await isAuthenticated();

  if (!isUserAuthenticated) redirect("/sign-in");

  return (
    <>
      <div className="root-layout">
        <Navbar />
        {children}
      </div>
      <Footer />
    </>
  );
};

export default RootLayout;
