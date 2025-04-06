import Image from "next/image";
import Link from "next/link";
import React from "react";

function Navbar() {
  return (
    <nav className="">
      <Link href={"/"} className="flex items-center gap-2">
        <Image src="/logo.svg" width={38} height={32} alt="Logo" />
        <h2>
          Nex<span className="text-blue-800">Prep</span>
        </h2>
      </Link>
    </nav>
  );
}

export default Navbar;