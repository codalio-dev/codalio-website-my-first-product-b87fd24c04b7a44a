import { useState, useEffect } from "react";
import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import { Flame, ShieldAlert, Sparkles, Sun, Moon, Menu, ArrowUpRight, Layers, Code2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";

export default function Layout() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    const saved = window.localStorage.getItem("dragon-media-theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      window.localStorage.setItem("dragon-media-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      window.localStorage.setItem("dragon-media-theme", "light");
    }
  };

  const navItems = [
    { to: "/", label: "Studio Home", icon: Layers },
    { to: "/in-x-s", label: "In X S (18+)", icon: ShieldAlert },
    { to: "/dragamon", label: "Dragamon", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-200">
      <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-sm group-hover:scale-105 transition-transform">
              <Flame className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-lg tracking-tight text-foreground">
                  Dragon Media
                </span>
                <span className="sr-only">My First Product</span>
                <Badge variant="outline" className="hidden sm:inline-flex text-xs font-medium border-primary/30 text-primary">
                  Independent Studio
                </Badge>
              </div>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                We Own Our Products • Not an Agency
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="rounded-lg text-muted-foreground hover:text-foreground"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <Button asChild size="sm" className="hidden sm:inline-flex font-medium">
              <a href="/#creator-economics">
                90% Creator Keep
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
              </a>
            </Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-card text-card-foreground">
                <SheetHeader className="text-left">
                  <SheetTitle className="flex items-center gap-2 font-heading">
                    <Flame className="h-5 w-5 text-primary" />
                    Dragon Media
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col gap-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === "/"}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          }`
                        }
                      >
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </NavLink>
                    );
                  })}
                  <Separator className="my-3" />
                  <Button asChild className="w-full justify-center">
                    <a href="/#press-contact" onClick={() => setMobileOpen(false)}>
                      Press & Creator Inquiry
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full min-w-0 px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-card text-card-foreground mt-12">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
                  <Flame className="h-4 w-4" />
                </div>
                <span className="font-heading font-bold text-lg text-foreground">
                  Dragon Media
                </span>
                <Badge variant="secondary" className="text-xs">
                  100% Proprietary
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                Dragon Media owns its products instead of building for clients. We design, build, and operate our own apps—from our 18+ creator ecosystem{" "}
                <strong className="text-foreground font-medium">In X S</strong> (built ~95% by our founder) to our family-friendly dragon game{" "}
                <strong className="text-foreground font-medium">Dragamon</strong>.
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                <Code2 className="h-4 w-4 text-primary" />
                <span>Zero agency bloat • 90% creator payouts • Dual independent worlds</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-foreground">
                Our Products
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/in-x-s" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
                    In X S (18+ Social & Creator App)
                  </Link>
                </li>
                <li>
                  <Link to="/dragamon" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
                    Dragamon (All-Ages Dragon Game)
                  </Link>
                </li>
                <li>
                  <a href="/#creator-economics" className="text-muted-foreground hover:text-primary transition-colors">
                    90% vs 80% Creator Payouts
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-foreground">
                Studio Facts (Yelp & Press Summary)
              </h3>
              <div className="rounded-xl bg-muted/70 p-4 text-xs text-muted-foreground space-y-1.5 border border-border">
                <p>• <strong className="text-foreground">Not an agency:</strong> We only build and run our own apps.</p>
                <p>• <strong className="text-foreground">Founder-built:</strong> ~95% of In X S coded by one founder.</p>
                <p>• <strong className="text-foreground">5-in-1 In X S suite:</strong> Radar & 3D Map, Live Rooms, AI Scene Writer, Raw XS Video & Biometric Wallet.</p>
                <p>• <strong className="text-foreground">Creator-first:</strong> In X S takes 10% (creators keep 90%) vs 20% at OnlyFans & JustForFans.</p>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Dragon Media. All proprietary rights reserved. My First Product showcase.</p>
            <div className="flex items-center gap-4">
              <span>Strict Audience Separation: In X S (18+ Only) | Dragamon (Family Friendly)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
