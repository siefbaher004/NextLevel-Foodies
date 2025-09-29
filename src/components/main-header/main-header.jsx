import React from "react";
import Link from "next/link";
import Image from "next/image";
import appLogo from "@/assets/logo.png";
import mainHeaderStyles from "./main-header.module.css";
import MainHeaderItems from "./main-header-items";
import MainHeaderBackground from "./main-header-background";

export default function MainHeader() {
  return (
    <header>
      <nav className={mainHeaderStyles.mainHeaderNav}>
        <Link href="/" className={mainHeaderStyles.logo}>
          <Image src={appLogo} alt="The Foodies logo" priority />
          <h1>The Foodies</h1>
        </Link>
        <MainHeaderItems />
      </nav>
      <MainHeaderBackground />
    </header>
  );
}
