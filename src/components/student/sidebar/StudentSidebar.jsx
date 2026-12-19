import { useState } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { studentMenuItems } from "@/utils/studentNavigation";

export function StudentSidebar() {
  const [openItem, setOpenItem] = useState(null);
  const location = useLocation();
  const { isMobile, setOpenMobile } = useSidebar();
  const navigate = useNavigate();
  const { theme, logoUrl } = useTheme();

  const primaryBg = getPrimaryColor(theme);

  const handleMenuClick = (url) => {
    navigate(url);
    if (isMobile) setOpenMobile(false);
  };

  const toggleItem = (index) => {
    setOpenItem((prev) => (prev === index ? null : index));
  };

  // Check if current path matches exactly (for Dashboard)
  const isExactPath = (path) => {
    if (path === "/student") {
      return location.pathname === path || location.pathname === "/student/";
    }
  };

  const isPathActive = (path) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  const getActiveSubItemUrl = (subItems = []) => {
    const matched = subItems
      .filter((sub) => isPathActive(sub.url))
      .sort((a, b) => b.url.length - a.url.length);
    return matched[0]?.url || null;
  };

  return (
    <Sidebar className="w-64 h-screen bg-white border-r border-gray-200">
      <SidebarHeader 
        className="py-6 px-6 border-b border-black/10 flex flex-col items-center justify-center gap-2"
        style={{ backgroundColor: primaryBg }}
      >
        {logoUrl ? (
          <img src={logoUrl} alt="School Logo" className="h-10 max-w-[140px] object-contain rounded bg-white/10 p-1" />
        ) : null}
        <h1 className="text-xl font-bold text-white text-center">
          Hello, Student
        </h1>
      </SidebarHeader>

      <SidebarContent className="p-3 bg-white">
        <SidebarMenu className="space-y-1">
          {studentMenuItems.map((item, index) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;

            // Fixed active state logic
            const isActive = hasSubItems
              ? item.subItems.some((subItem) => isPathActive(subItem.url))
              : isExactPath("/student"); // Only exact match for Dashboard

            const isOpen = openItem === index;

            return (
              <Collapsible
                key={index}
                open={isOpen}
                onOpenChange={() => toggleItem(index)}
              >
                <CollapsibleTrigger asChild>
                  <SidebarMenuItem>
                    {/* If item has no sub-items (Dashboard), wrap in Link */}
                    {!hasSubItems ? (
                      <div
                        onClick={() => handleMenuClick("/student")}
                        className="block cursor-pointer"
                      >
                        <SidebarMenuButton
                          className={`cursor-pointer group flex items-center justify-between w-full px-4 py-3 text-gray-700 rounded-lg border-l-4 transition-all duration-200 ease-in-out hover:bg-gray-50 hover:border-gray-500 hover:text-gray-900 focus-visible:bg-gray-50 focus-visible:border-red-700 focus-visible:text-gray-900
                            ${
                              isActive
                                ? "bg-red-50 border-red-700 text-gray-900"
                                : "border-transparent"
                            }
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <item.icon
                              className={`h-5 w-5 transition-colors duration-200 ${
                                isActive
                                  ? "text-red-700"
                                  : "text-gray-600 group-hover:text-red-700"
                              }`}
                            />
                            <span className="font-medium text-sm">
                              {item.title}
                            </span>
                          </div>
                        </SidebarMenuButton>
                      </div>
                    ) : (
                      <SidebarMenuButton
                        className={`cursor-pointer group flex items-center justify-between w-full px-4 py-3 text-gray-700 rounded-lg border-l-4 transition-all duration-200 ease-in-out hover:bg-gray-50 hover:border-gray-500 hover:text-gray-900 focus-visible:bg-gray-50 focus-visible:border-red-700 focus-visible:text-gray-900
                          ${
                            isActive
                              ? "bg-red-50 border-red-700 text-gray-900"
                              : "border-transparent"
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <item.icon
                            className={`h-5 w-5 transition-colors duration-200 ${
                              isActive
                                ? "text-red-700"
                                : "text-gray-600 group-hover:text-red-700"
                            }`}
                          />
                          <span className="font-medium text-sm">
                            {item.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 transition-all duration-200 ${
                            isActive
                              ? "text-red-700"
                              : "text-gray-500 group-hover:text-red-700"
                          } ${isOpen ? "rotate-180" : "rotate-0"}`}
                        />
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                </CollapsibleTrigger>

                {hasSubItems && (
                  <CollapsibleContent className="transition-all duration-200 ease-in-out">
                    <SidebarMenuSub className="ml-8 mt-1 space-y-1 pb-2">
                      {(() => {
                        const activeSubUrl = getActiveSubItemUrl(item.subItems);
                        return item.subItems.map((subItem, subIndex) => {
                          const isSubActive = subItem.url === activeSubUrl;

                        return (
                          <SidebarMenuSubItem key={subIndex}>
                            <div
                              onClick={() => handleMenuClick(subItem.url)}
                              className="block cursor-pointer"
                            >
                              <div
                                className={`px-4 py-2.5 text-xs rounded-md transition-all duration-200 ease-in-out hover:bg-gray-100 hover:text-gray-900 hover:translate-x-1
                                  ${
                                    isSubActive
                                      ? "bg-red-50 text-red-700 border-l-2 border-red-700"
                                      : "text-gray-600"
                                  }
                                `}
                              >
                                <div className="flex items-center gap-2">
                                  <div
                                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                                      isSubActive ? "bg-red-700" : "bg-gray-400"
                                    }`}
                                  ></div>
                                  {subItem.title}
                                </div>
                              </div>
                            </div>
                          </SidebarMenuSubItem>
                        );
                      });
                      })()}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                )}
              </Collapsible>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4 bg-white border-t border-gray-200">
        <div className="text-center mb-3">
          <span className="text-sm font-medium text-gray-700">
            Student Panel
          </span>
          <span className="block text-xs text-red-700 font-semibold">v1.0</span>
        </div>
        <Button
          variant="outline"
          className="w-full border-red-700 text-red-700 hover:bg-red-700 hover:text-white transition-all duration-200 font-medium"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            return navigate("/");
          }}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
