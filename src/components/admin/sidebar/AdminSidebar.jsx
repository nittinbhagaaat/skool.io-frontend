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
import { schoolMenuItems } from "@/utils/schoolNavigation";

const getFilteredMenuItems = () => {
  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  if (!user) return [];

  // School Admin has full access to all items
  if (user.role === "SCHOOL") return schoolMenuItems;

  // For Operators, filter items based on permissions
  if (user.role === "OPERATOR") {
    const permissions = user.permissions || {};

    return schoolMenuItems
      .map((item) => {
        // Clone the item to avoid mutating global array
        const newItem = { ...item };

        // Handle subItems filtering
        if (newItem.subItems && newItem.subItems.length > 0) {
          newItem.subItems = newItem.subItems.filter((subItem) => {
            const path = subItem.url.toLowerCase();

            // Ignore operators management for operators
            if (path.includes("/user-management/operators")) return false;

            if (path.includes("/user-management/students")) return permissions.students?.read;
            if (path.includes("/user-management/teachers")) return permissions.teachers?.read;

            if (path.includes("/frontdesk")) return permissions.frontdesk?.read;
            if (path.includes("/hr")) return permissions.hr?.read;
            
            if (path.includes("/accounts/income")) return permissions.accounts?.read;
            if (path.includes("/accounts/expense")) return permissions.accounts?.read;
            if (path.includes("/accounts/fees")) return permissions.accounts?.read;
            if (path.includes("/accounts/payroll")) return permissions.accounts?.read;
            if (path.includes("/accounts")) return permissions.accounts?.read;

            if (path.includes("/academics")) return permissions.academics?.read;
            
            if (path.includes("/students/active")) return permissions.students?.read;
            if (path.includes("/students/inactive")) return permissions.students?.read;
            if (path.includes("/students/withdrawn")) return permissions.students?.read;
            if (path.includes("/students/passout")) return permissions.students?.read;
            if (path.includes("/students/transferred")) return permissions.students?.read;

            if (path.includes("/teachers/active")) return permissions.teachers?.read;
            if (path.includes("/teachers/inactive")) return permissions.teachers?.read;

            if (path.includes("/attendance")) return permissions.attendance?.read;
            if (path.includes("/timetable")) return permissions.timetable?.read;
            if (path.includes("/results")) return permissions.results?.read;
            if (path.includes("/transport")) return permissions.transport?.read;
            if (path.includes("/certificates")) return permissions.certificates?.read;
            if (path.includes("/id-cards")) return permissions.idCards?.read;
            if (path.includes("/reports")) return permissions.reports?.read;

            // Settings is reserved for School Admin
            if (path.includes("/settings")) return false;

            return true;
          });
        }

        // If the menu item has sub-items but none are permitted, hide the parent item!
        if (item.subItems && item.subItems.length > 0 && newItem.subItems.length === 0) {
          return null;
        }

        // Hide main dashboard or specific menus
        if (item.title === "Settings") {
          return null; // Hide Settings completely from Operator
        }

        return newItem;
      })
      .filter(Boolean);
  }

  return [];
};

export function AdminSidebar() {
  const [openItem, setOpenItem] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, setOpenMobile } = useSidebar();
  const { theme, logoUrl } = useTheme();

  const primaryBg = getPrimaryColor(theme);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const displayName = user.role === "OPERATOR" ? user.name : "Admin";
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

      <SidebarFooter className="p-6 bg-white border-t border-gray-200">
        {/* <div className="text-center mb-3">
          <span className="text-sm font-medium text-gray-700">Admin Panel</span>
          <span className="block text-xs text-red-700 font-semibold">v1.0</span>
        </div> */}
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
