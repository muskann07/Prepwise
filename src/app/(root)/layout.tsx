import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getCurrentUser, isAuthenticated } from "@/lib/actions/auth.action";
import { redirect } from "next/navigation";
import React from "react";

const RootLayout = async ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  const isUserAuthenticated = await isAuthenticated();
  const user = await getCurrentUser();

  if (!isUserAuthenticated) redirect("/sign-in");

  return (
    <>
      <Navbar user={user}/>
      <div className="root-layout">{children}</div>
      <Footer />
    </>
  );
};

export default RootLayout;
