import React from "react";
import NavLink from './(nav-link)/nav-link';
import mainHeaderStyles from "./main-header.module.css";

export default function MainHeaderItems() {
  const navRoutes = [
    { href: "/meals", title: "Meals Page" },
    { href: "/community", title: "Community Page" },
  ];

  return (
    <ul className={mainHeaderStyles.mainHeaderNav}>
      {navRoutes.map((navRoute) => (
        <li key={navRoute.href} className={mainHeaderStyles.mainHeaderItems}>
        <NavLink href={navRoute.href}>{navRoute.title}</NavLink>
        </li>
      ))}
    </ul>
  );
}
