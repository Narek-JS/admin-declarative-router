import { DashboardLanguageSwitcher } from "components/LanguageSwitcher";
import { Layout } from "antd";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import React from "react";

const routeToSidebarKey: Record<string, string> = {
  "/": "dashboard",
  "/commission": "commission",
  "/lessons": "lessons",
  "/providers": "providers",
  "/products": "products",
  "/categories": "category",
  "/events": "events",
  "/roles": "roles",
  "/users": "users",
  "/admin": "admin",
};

const Header: React.FC = () => {
  const location = useLocation();
  const { t } = useTranslation("sidebar");

  // Find the matching route key for the current path
  const currentPath =
    Object.keys(routeToSidebarKey).find(
      (route) => location.pathname === route
    ) || "/";
  const pageName = t(routeToSidebarKey[currentPath]);

  return (
    <Layout.Header>
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-xs text-gray-400 font-medium">
            Pages /{" "}
            <span className="text-gray-600 font-semibold">{pageName}</span>
          </span>
        </div>
        <div className="flex items-center gap-8">
          <DashboardLanguageSwitcher />
          {/* <Notifications className="max-w-[32px] max-h-[35px] cursor-pointer" /> */}
        </div>
      </div>
    </Layout.Header>
  );
};

export { Header };
