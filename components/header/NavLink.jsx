"use client";

import Link from "next/link";
import { usePathname } from "next/navigation"; // only in client-side component

import classes from "./NavLink.module.css";

// supports special styling when the Link is active
export default function NavLink({ href, children }) {
  console.log("NavLink - rendering...");
  const path = usePathname();

  const className = classes.link + " " + (href === path ? classes.active : "");

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
