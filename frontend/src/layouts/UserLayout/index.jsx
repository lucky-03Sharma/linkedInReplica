"use client";

import NavbarComponent from "@/components/navbar";

export default function UserLayout({ children }) {
  return (
    <div>
        <NavbarComponent/>
      {children}
    </div>
  );
}