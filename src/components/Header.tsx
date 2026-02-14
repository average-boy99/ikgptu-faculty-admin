import { LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

const Header = () => {
  return (
    <header className="w-full">
      <div className="bg-primary flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="text-primary-foreground hover:bg-sidebar-accent" />
          <Separator orientation="vertical" className="h-8 bg-primary-foreground/20" />
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-primary-foreground rounded flex items-center justify-center shadow-sm">
              <span className="text-primary font-bold text-sm font-serif">PTU</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-primary-foreground text-base font-serif font-bold tracking-wide">
                IKGPTU Guest Faculty Management System
              </h1>
              <p className="text-primary-foreground/60 text-xs mt-0.5">
                I.K. Gujral Punjab Technical University, Jalandhar
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2.5 text-primary-foreground/90">
            <User className="h-4 w-4" />
            <span className="text-sm">Admin User</span>
            <Badge variant="outline" className="border-accent/60 text-accent text-[11px] px-2 py-0">
              Admin
            </Badge>
          </div>
          <Separator orientation="vertical" className="h-6 bg-primary-foreground/20 hidden sm:block" />
          <Button
            variant="ghost"
            size="sm"
            className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-sidebar-accent gap-1.5"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline text-sm">Logout</span>
          </Button>
        </div>
      </div>
      <div className="h-[3px] bg-accent w-full" />
    </header>
  );
};

export default Header;
