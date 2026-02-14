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
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Faculty Records", url: "/faculty", icon: Users },
  { title: "Add Faculty", url: "/add-faculty", icon: UserPlus },
  { title: "Bulk Upload", url: "/bulk-upload", icon: Upload },
  { title: "Reports", url: "/reports", icon: FileText },
  { title: "Audit Logs", url: "/audit-logs", icon: ClipboardList },
  { title: "User Management", url: "/user-management", icon: ShieldCheck },
  { title: "Backup", url: "/backup", icon: Database },
];

const AppSidebar = () => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarContent className="bg-primary pt-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      end={item.url === "/"}
                      className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground px-3 py-2.5"
                      activeClassName="bg-sidebar-accent text-accent font-semibold"
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default AppSidebar;
