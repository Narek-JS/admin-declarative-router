import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Button, Image, Layout, Menu } from "antd";
import { useMenuItems } from "hooks/useMenuItems";
import { PlusOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { UserCard } from "components/UserCard";
import { ROUTES } from "constants/routes";

const Sidebar: React.FC = () => {
  const { menuItems } = useMenuItems();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Layout.Sider
      className="p-5 rounded-tr-2xl rounded-br-2xl"
      trigger={null}
      collapsible
      width={260}
    >
      <div className="flex flex-col h-[calc(100vh-52px)]">
        <NavLink to="/">
          <Image
            src="/images/logo.png"
            preview={false}
            height={42}
            alt="Logo"
          />
        </NavLink>

        <div className="flex-auto overflow-auto my-3">
          <Menu
            selectedKeys={[location.pathname]}
            onClick={(e) => navigate(e.key)}
            items={menuItems}
            mode="inline"
            theme="dark"
          />

          <Button
            onClick={() => navigate(ROUTES.AGENTS)}
            icon={<PlusOutlined />}
            type="primary"
            block
          >
            {t("common:agent")}
          </Button>
        </div>

        <UserCard />
      </div>
    </Layout.Sider>
  );
};

export { Sidebar };
