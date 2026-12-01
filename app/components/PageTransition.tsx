"use client";

import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";
  return (
    <div
      key={pathname}
      className={
        isLogin
          ? "login-transition flex min-h-0 min-w-0 flex-1 flex-col"
          : "animate-page-in flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
      }
    >
      {children}
    </div>
  );
}
