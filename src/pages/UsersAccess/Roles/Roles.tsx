import {
  useRolesByIdQuery,
  useRolesGroupQuery,
  useRoleDeleteMutation,
} from "store/userAccess/api";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button, Dropdown, Input, Select, Table } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { useModalApp } from "hooks/useModalApp";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { useCallback, useEffect } from "react";
import { DATE_FORMAT } from "constants/dates";
import { _debounce } from "utils/debounce";
import { ROUTES } from "constants/routes";

import dayjs from "dayjs";

const debounceSearch = _debounce();

const Roles: React.FC = () => {
  const navigate = useNavigate();
  const { modal } = useModalApp();
  const { t } = useTranslation("roles");

  const [searchParams, setSearchParams] = useSearchParams();
  const roleIdParam = searchParams.get("roleId");
  const searchParam = searchParams.get("search");

  const [deleteRole] = useRoleDeleteMutation();
  const { data: rolesGroup } = useRolesGroupQuery({});
  const { data: selectedRoles, isLoading } = useRolesByIdQuery(
    { id: Number(roleIdParam), name: searchParam },
    { skip: !roleIdParam }
  );

  useEffect(() => {
    if (!roleIdParam && rolesGroup?.data?.length) {
      searchParams.set("roleId", rolesGroup?.data[0].id);
      setSearchParams(searchParams);
    }
  }, [roleIdParam, rolesGroup, searchParams, setSearchParams]);

  const onDeleteRole = useCallback(
    (id: string) => {
      modal.confirm({
        okText: t("yes"),
        cancelText: t("no"),
        title: t("deleteRoleConfirmation"),
        onOk: async () => await deleteRole(id),
      });
    },
    [deleteRole, modal, t]
  );

  const onSelect = (id: string) => {
    if (id) {
      searchParams.set("roleId", id);
    } else {
      searchParams.delete("roleId");
    }

    searchParams.delete("page");
    setSearchParams(searchParams);
  };

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    debounceSearch(() => {
      if (value) {
        searchParams.set("search", value);
      } else {
        searchParams.delete("search");
      }

      searchParams.delete("page");
      setSearchParams(searchParams);
    });
  };

  const columns: ColumnsType<Omit<any, "children">> = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: t("name"), dataIndex: "name", key: "name" },
    {
      key: "createdAt",
      title: t("createdAt"),
      dataIndex: "createdAt",
      render: (date: string) => dayjs(date).format(DATE_FORMAT),
    },
    {
      title: "",
      width: 73,
      key: "actions",
      dataIndex: "id",
      render: (id: string) => (
        <Dropdown
          menu={{
            items: [
              {
                onClick: () => navigate(ROUTES.ROLE_DETAILS + "/" + id),
                label: t("edit"),
                key: "edit",
              },
              {
                onClick: () => onDeleteRole(id),
                label: t("delete"),
                key: "delete",
              },
            ],
          }}
          placement="bottomRight"
          trigger={["click"]}
        >
          <Button type="text">
            <EllipsisOutlined />
          </Button>
        </Dropdown>
      ),
    },
  ];

  return (
    <PageLayout
      extra={[
        <Select
          options={rolesGroup?.data?.map((item: any) => ({
            value: String(item.id),
            label: item.name,
          }))}
          placeholder={t("selectRole")}
          style={{ width: 300 }}
          value={roleIdParam}
          onChange={onSelect}
          variant="filled"
          key="select"
        />,

        <Input.Search
          placeholder={t("searchHere")}
          style={{ width: 400 }}
          onChange={onSearch}
          variant="filled"
          key="search"
        />,
      ]}
      onClickButton={() => navigate(ROUTES.ROLE_DETAILS)}
      buttonTitle={t("addNewRole")}
      title={t("title")}
    >
      <Table
        dataSource={
          selectedRoles?.data?.map((item: any) => ({
            id: item.id,
            key: item.id,
            name: item.name,
            createdAt: item.createdAt,
          })) || []
        }
        loading={isLoading}
        columns={columns}
      />
    </PageLayout>
  );
};

export default Roles;
