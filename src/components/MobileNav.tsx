import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, Megaphone, BarChart3, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { icon: LayoutDashboard, path: "/dashboard", label: "Home" },
  { icon: Users, path: "/customers", label: "Customers" },
  { icon: Megaphone, path: "/campaigns", label: "Campaigns" },
  { icon: BarChart3, path: "/analytics", label: "Analytics" },
  { icon: Settings, path: "/settings", label: "Settings" },
];

export function MobileNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around h-14 border-t border-border bg-surface/95 backdrop-blur-md">
      {items.map((item) => {
        const active = location.pathname === item.path;
        return (
          <Link
            key={item.label}
            to={item.path}
            className={cn(
              "flex flex-col items-center gap-0.5 text-[10px] font-medium transition-colors",
              active ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
