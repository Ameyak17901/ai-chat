import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { sidebarGroup1Content } from "@/constants/sidebar";

export const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader className="text-xl text-center">Settings</SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarGroup1Content.map((item) => (
                <SidebarMenuButton key={item.id}>
                  <item.icon />
                  {item.title}
                </SidebarMenuButton>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
};
