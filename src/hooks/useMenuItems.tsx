import {
  UsergroupDeleteOutlined,
  UsergroupAddOutlined,
  AppstoreAddOutlined,
  ControlOutlined,
  IdcardOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import {
  // CommissionIcon,
  // DashboardIcon,
  LessonsIcon,
  ProductsIcon,
} from "components/Icons";
import type { ItemType, MenuItemType } from "antd/es/menu/interface";
import { useTranslation } from "react-i18next";
import { ROUTES } from "constants/routes";
import { useMemo } from "react";

type MenuItems = Array<ItemType<MenuItemType>>;
type ReturnT = { menuItems: MenuItems; menuItemsLoading: boolean };

const useMenuItems = (): ReturnT => {
  const { t } = useTranslation("sidebar");

  const items = useMemo<MenuItems>(() => {
    return [
      // {
      //   key: ROUTES.DASHBOARD,
      //   icon: <DashboardIcon />,
      //   label: t("dashboard"),
      // },
      // {
      //   key: ROUTES.COMMISSION,
      //   icon: <CommissionIcon />,
      //   label: t("commission"),
      // },
      {
        key: ROUTES.LESSONS,
        icon: <LessonsIcon />,
        label: t("lessons"),
      },
      {
        key: ROUTES.PROVIDERS,
        icon: <TeamOutlined />,
        label: t("providers"),
      },
      {
        key: ROUTES.PRODUCTS,
        icon: <ProductsIcon />,
        label: t("products"),
      },
      {
        key: ROUTES.CATEGORIES,
        icon: <AppstoreAddOutlined />,
        label: t("category"),
      },
      {
        key: ROUTES.EVENTS,
        icon: <LessonsIcon />,
        label: t("events"),
      },
      {
        key: "users_access",
        icon: <UsergroupAddOutlined />,
        label: t("usersAccess"),
        children: [
          {
            key: ROUTES.ROLES,
            icon: <ControlOutlined />,
            label: t("roles"),
          },
          {
            key: ROUTES.USERS,
            icon: <UsergroupDeleteOutlined />,
            label: t("users"),
          },
          {
            key: ROUTES.ADMIN,
            icon: <IdcardOutlined />,
            label: t("admin"),
          },
        ],
      },
    ];
  }, [t]);

  return { menuItems: items, menuItemsLoading: false };
};

export { useMenuItems };
