"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { clearSession } from "@/lib/api";

export default function Header() {
  const [name, setName] = useState(null);
  const [role, setRole] = useState(null);
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    setName(localStorage.getItem("name"));
    setRole(localStorage.getItem("role"));
  }, [path]);

  function logout() {
    clearSession();
    setName(null);
    router.push("/");
  }

  return (
    <header className="site">
      <div className="wrap">
        <Link href="/" className="brand">
          MGM College, Udupi <span className="sub">Examination Portal</span>
        </Link>
        {name ? (
          <div>
            <Link href={role === "admin" ? "/admin" : "/dashboard"} style={{ marginRight: ".8rem" }}>{name}</Link>
            <button className="btn ghost small" onClick={logout}>Log out</button>
          </div>
        ) : (
          <Link className="btn ghost small" href="/login">Login</Link>
        )}
      </div>
    </header>
  );
}
