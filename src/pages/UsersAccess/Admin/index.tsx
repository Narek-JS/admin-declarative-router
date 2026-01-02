import { useTranslation } from "react-i18next";

const Admin: React.FC = () => {
  const { t } = useTranslation("admin");
  return <div>{t("title")}</div>;
};

export default Admin;
