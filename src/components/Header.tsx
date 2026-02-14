import { Link } from "react-router-dom";
import { LogOut, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";

const Header = () => {
  return (
    <header className="w-full">
      <div className="bg-primary flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <SidebarTrigger className="text-primary-foreground hover:bg-sidebar-accent" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-foreground rounded-sm flex items-center justify-center">
              <span className="text-primary font-bold text-xs font-serif">PTU</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-primary-foreground text-lg font-serif font-bold leading-tight">
                IKGPTU Guest Faculty Management System
              </h1>
              <p className="text-primary-foreground/70 text-xs">
                I.K. Gujral Punjab Technical University, Jalandhar
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-primary-foreground">
            <User className="h-4 w-4" />
            <span className="text-sm">Admin User</span>
            <Badge variant="outline" className="border-accent text-accent text-xs">
              Admin
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary-foreground hover:bg-sidebar-accent gap-1"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline text-sm">Logout</span>
          </Button>
        </div>
      </div>
      <div className="h-1 bg-accent w-full" />
    </header>
  );
};

export default Header;
