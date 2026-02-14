import {
  LayoutDashboard,
  Users,
  UserPlus,
  Upload,
  FileText,
  ClipboardList,
  ShieldCheck,
  Database,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

const mainNav = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Faculty Records", url: "/faculty", icon: Users },
  { title: "Add Faculty", url: "/add-faculty", icon: UserPlus },
  { title: "Bulk Upload", url: "/bulk-upload", icon: Upload },
];

const adminNav = [
  { title: "Reports", url: "/reports", icon: FileText },
  { title: "Audit Logs", url: "/audit-logs", icon: ClipboardList },
  { title: "User Management", url: "/user-management", icon: ShieldCheck },
  { title: "Backup", url: "/backup", icon: Database },
];

const NavSection = ({ items, label }: { items: typeof mainNav; label: string }) => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <SidebarGroup>
      {!collapsed && (
        <SidebarGroupLabel className="text-[11px] uppercase tracking-widest text-muted-foreground/70 font-sans font-semibold px-4 mb-1">
          {label}
        </SidebarGroupLabel>
      )}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild tooltip={item.title}>
                <NavLink
                  to={item.url}
                  end={item.url === "/"}
                  className="text-foreground/70 hover:bg-muted hover:text-foreground px-4 py-2.5 rounded-none transition-colors"
                  activeClassName="bg-accent/15 text-primary font-semibold border-l-[3px] border-l-accent"
                >
                  <item.icon className="h-[18px] w-[18px] shrink-0" />
                  <span className="text-[13px]">{item.title}</span>
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

const AppSidebar = () => {
  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarContent className="bg-card pt-4">
        <NavSection items={mainNav} label="Navigation" />
        <div className="px-4 my-1">
          <Separator className="bg-border" />
        </div>
        <NavSection items={adminNav} label="Administration" />
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
