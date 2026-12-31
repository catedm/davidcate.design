import React from "react";
import { Link, useLocation } from "react-router-dom";
import { SiteNavBar } from "../styles";

// `within` matches the pages that belong to each link.
const LINKS = [
  { to: "/", label: "David Cate", within: /^\/$/ },
  { to: "/work", label: "Work", within: /^\/(work|visual-design)/ },
  { to: "/portfolio", label: "Projects", within: /^\/portfolio/ },
  { to: "/resume", label: "Resume", within: /^\/resume/, main: true },
];

// Stays in place while the pages under it change.
const SiteNav = () => {
  const { pathname } = useLocation();
  const current = (to, within) => {
    if (pathname === to) return "page";
    return within.test(pathname) ? "true" : undefined;
  };
  return (
    <SiteNavBar aria-label="Site">
      {LINKS.map(({ to, label, within, main }) => (
        <Link key={to} to={to} aria-current={current(to, within)} data-main={main}>
          {label}
        </Link>
      ))}
    </SiteNavBar>
  );
};

export { SiteNav };
