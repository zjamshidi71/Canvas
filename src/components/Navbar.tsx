"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, loading: authLoading, signOut } = useAuth();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Admin email allowlist — must match the list in /admin/page.tsx
  const isAdmin = user && ["admin@canvas.art", "zjamshidi@mtroyal.ca"].includes(user.email ?? "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: "Discover" },
    { href: "/gallery", label: "Gallery" },
    { href: "/stories/the-weight-of-lightness", label: "Stories" },
  ];

  // Get display name from user metadata or fallback to email
  const displayName =
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Account";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        // Solid background when scrolled OR when the phone menu is open —
        // otherwise the open menu is see-through at the top of a page.
        scrolled || mobileOpen
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-serif text-2xl lg:text-3xl tracking-tight text-gallery-text hover:opacity-70 transition-opacity"
          >
            Canvas
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide uppercase transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-gallery-text"
                    : "text-gallery-muted hover:text-gallery-text"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/cart"
              className={`relative text-sm tracking-wide uppercase transition-colors duration-200 ${
                pathname === "/cart"
                  ? "text-gallery-text"
                  : "text-gallery-muted hover:text-gallery-text"
              }`}
            >
              Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-4 bg-gallery-text text-white text-[10px] font-sans font-medium w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* List Artwork — only visible when signed in */}
            {!authLoading && user && (
              <Link
                href="/artwork/new"
                className={`text-sm tracking-wide uppercase transition-colors duration-200 ${
                  pathname === "/artwork/new"
                    ? "text-gallery-text"
                    : "text-gallery-muted hover:text-gallery-text"
                }`}
              >
                List Artwork
              </Link>
            )}

            {/* My Listings — only visible when signed in */}
            {!authLoading && user && (
              <Link
                href="/dashboard"
                className={`text-sm tracking-wide uppercase transition-colors duration-200 ${
                  pathname === "/dashboard"
                    ? "text-gallery-text"
                    : "text-gallery-muted hover:text-gallery-text"
                }`}
              >
                My Listings
              </Link>
            )}

            {/* Admin — only visible to admin users */}
            {!authLoading && isAdmin && (
              <Link
                href="/admin"
                className={`text-sm tracking-wide uppercase transition-colors duration-200 ${
                  pathname === "/admin"
                    ? "text-gallery-text"
                    : "text-gallery-muted hover:text-gallery-text"
                }`}
              >
                Admin
              </Link>
            )}

            {/* Auth section */}
            {!authLoading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4 ml-2 pl-4 border-l border-gallery-border">
                    <span className="text-sm text-gallery-muted truncate max-w-[120px]">
                      {displayName}
                    </span>
                    <button
                      id="nav-signout"
                      onClick={() => signOut()}
                      className="text-xs uppercase tracking-widest text-gallery-muted hover:text-gallery-text transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className={`text-sm tracking-wide uppercase transition-colors duration-200 ml-2 pl-4 border-l border-gallery-border ${
                      pathname === "/login"
                        ? "text-gallery-text"
                        : "text-gallery-muted hover:text-gallery-text"
                    }`}
                  >
                    Sign In
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gallery-text"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden pb-6 border-t border-gallery-border">
            <div className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-wide uppercase ${
                    pathname === link.href
                      ? "text-gallery-text"
                      : "text-gallery-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/cart"
                className={`text-sm tracking-wide uppercase ${
                  pathname === "/cart"
                    ? "text-gallery-text"
                    : "text-gallery-muted"
                }`}
              >
                Cart {totalItems > 0 && `(${totalItems})`}
              </Link>

              {/* List Artwork — mobile, only when signed in */}
              {!authLoading && user && (
                <Link
                  href="/artwork/new"
                  className={`text-sm tracking-wide uppercase ${
                    pathname === "/artwork/new"
                      ? "text-gallery-text"
                      : "text-gallery-muted"
                  }`}
                >
                  List Artwork
                </Link>
              )}

              {/* My Listings — mobile, only when signed in */}
              {!authLoading && user && (
                <Link
                  href="/dashboard"
                  className={`text-sm tracking-wide uppercase ${
                    pathname === "/dashboard"
                      ? "text-gallery-text"
                      : "text-gallery-muted"
                  }`}
                >
                  My Listings
                </Link>
              )}

              {/* Admin — mobile, only for admin users */}
              {!authLoading && isAdmin && (
                <Link
                  href="/admin"
                  className={`text-sm tracking-wide uppercase ${
                    pathname === "/admin"
                      ? "text-gallery-text"
                      : "text-gallery-muted"
                  }`}
                >
                  Admin
                </Link>
              )}

              {/* Mobile Auth */}
              {!authLoading && (
                <div className="pt-3 mt-1 border-t border-gallery-border">
                  {user ? (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gallery-muted">
                        {displayName}
                      </span>
                      <button
                        onClick={() => signOut()}
                        className="text-xs uppercase tracking-widest text-gallery-muted hover:text-gallery-text transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/login"
                      className={`text-sm tracking-wide uppercase ${
                        pathname === "/login"
                          ? "text-gallery-text"
                          : "text-gallery-muted"
                      }`}
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
