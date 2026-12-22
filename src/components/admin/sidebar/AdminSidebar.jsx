import { useEffect, useState } from "react";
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
import PortalSwitch from "@/components/common/PortalSwitch";
import { schoolMenuItems } from "@/utils/schoolNavigation";
import {
  filterOperatorMenuItems,
  getEffectiveOperatorPermissions,
  isEffectiveOperator,
} from "@/utils/operatorPermissions";

const getFilteredMenuItems = () => {
  let user = null;
  try {
    const userString = localStorage.getItem("user");
    user = userString ? JSON.parse(userString) : null;
  } catch {
    user = null;
  }

  if (!user) return [];

  // School Admin has full access to all items
  if (user.role === "SCHOOL") return schoolMenuItems;

  // For Operators & dual Teacher-Operators, filter items based on granted permissions
  if (isEffectiveOperator(user)) {
    return filterOperatorMenuItems(getEffectiveOperatorPermissions(user), {
      basePath: "/school",
      includeDashboard: true,
    });
  }

  return [];
};

export function AdminSidebar() {
  const [openItem, setOpenItem] = useState(null);
  const [syncVersion, setSyncVersion] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, setOpenMobile } = useSidebar();
  const { theme, logoUrl } = useTheme();

  useEffect(() => {
    const handleSync = () => setSyncVersion((v) => v + 1);
    window.addEventListener("user-permissions-updated", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("user-permissions-updated", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  void syncVersion;

  const primaryBg = getPrimaryColor(theme);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const displayName = isEffectiveOperator(user) ? user.name : "Admin";
  const filteredMenuItems = getFilteredMenuItems();

  const handleMenuClick = (url) => {
    navigate(url);
    if (isMobile) setOpenMobile(false);
  };

  const toggleItem = (index) => {
    setOpenItem((prev) => (prev === index ? null : index));
  };

  // Check if current path matches exactly (for Dashboard)
  const isExactPath = (path) => {
    if (path === "/school") {
      return location.pathname === path || location.pathname === "/school/";
    }
  };

  // Check if current path starts with the path (for sub-items)
  const isPathActive = (path) => {
    return location.pathname === path || location.pathname === path + "/";
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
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
          Hello, {displayName}
        </h1>
      </SidebarHeader>

      <SidebarContent className="p-3 bg-white">
        <SidebarMenu className="space-y-1">
          {filteredMenuItems.map((item, index) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;

            // Fixed active state logic
            const isActive = hasSubItems
              ? item.subItems.some((subItem) => isPathActive(subItem.url))
              : isExactPath("/school"); // Only exact match for Dashboard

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
                        onClick={() => handleMenuClick("/school")}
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
                    <SidebarMenuSub className="ml-2 mt-1 space-y-1 pb-2">
                      {item.subItems.map((subItem, subIndex) => {
                        const isSubActive = isPathActive(subItem.url);

                        return (
                          <SidebarMenuSubItem key={subIndex}>
                            <div
                              onClick={() => handleMenuClick(subItem.url)}
                              className="block cursor-pointer"
                            >
                              <div
                                className={`px-4 py-2.5  text-xs rounded-md transition-all duration-200 ease-in-out hover:bg-gray-100 hover:text-gray-900 hover:translate-x-1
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
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                )}
              </Collapsible>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4 sm:p-5 bg-white border-t border-gray-200 space-y-2.5">
        <PortalSwitch variant="sidebar" />
        <Button
          variant="outline"
          className="w-full border-red-700 text-red-700 hover:bg-red-700 hover:text-white! transition-all duration-200 font-medium"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
