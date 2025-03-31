import Navbar from "@/components/Navbar";
import React from "react";

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="root-layout">
      <Navbar />
      {children}
    </div>
  );
};

export default RootLayout;
