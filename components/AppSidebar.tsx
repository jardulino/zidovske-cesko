import { Calendar, Home, Inbox, Search, Settings, Box } from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { categories } from "@/app/utils";

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarTrigger />
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Objekty</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {categories.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <div className="flex flex-row justify-between items-stretch">
                                            <Label
                                                htmlFor={`menu-${item.category}`}
                                                className="grow flex flex-row flex-nowrap"
                                            >
                                                {item?.icon ? (
                                                    <div className="text-xs">
                                                        <item.icon className="flex-nowrap text-xs" />
                                                    </div>
                                                ) : (
                                                    <div className="text-xs">
                                                        <Box className="flex-nowrap text-xs" />
                                                    </div>
                                                )}
                                                {item.title}
                                            </Label>
                                            <Switch
                                                id={`menu-${item.category}`}
                                                type="button"
                                            />
                                        </div>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}
