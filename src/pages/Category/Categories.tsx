import {
  useCategoriesQuery,
  useDeleteCategoryMutation,
} from "store/categories/api";
import { TableStatusColumn } from "components/shared/TableStatusColumn";
import { TableActionIcon } from "components/Icons/TableActionIcon";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button, Dropdown, Flex, Input, Table } from "antd";
import { STATUS_OPTIONS } from "constants/categories";
import { EllipsisOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { useModalApp } from "hooks/useModalApp";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { _debounce } from "utils/debounce";
import { ROUTES } from "constants/routes";
import { useCallback } from "react";

const debounceSearch = _debounce();

const PAGE_LIMIT = 5;

const Categories: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation("categories");
  const { modal } = useModalApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 0);
  const searchValue = searchParams.get("q") || "";

  const [deleteCategory] = useDeleteCategoryMutation();
  const { data: categories, isLoading } = useCategoriesQuery({
    name: searchValue || "",
    limit: PAGE_LIMIT,
    page,
  });

  const onDeleteCategory = useCallback(
    (id: number) => {
      modal.confirm({
        okText: t("yes"),
        cancelText: t("no"),
        title: t("deleteCategoryConfirmation"),
        onOk: async () => await deleteCategory(id),
      });
    },
    [deleteCategory, modal, t]
  );

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    debounceSearch(() => {
      if (value) {
        searchParams.set("q", value);
      } else {
        searchParams.delete("q");
      }

      setSearchParams(searchParams);
    });
  };

  const columns: ColumnsType<Omit<any, "children">> = [
    {
      title: t("nameLabel"),
      dataIndex: "name",
      key: "name",
      width: 350,
      render: (name: string) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-[#E8FFF3] flex items-center justify-center font-semibold text-[#0BB783] text-base uppercase">
            {name?.[0] || "-"}
          </div>
          <span>{name}</span>
        </div>
      ),
    },
    {
      width: 200,
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: t("status"),
      dataIndex: "status",
      key: "status",
      render: (id: keyof typeof STATUS_OPTIONS) => (
        <TableStatusColumn statusId={Number(id)} statuses={STATUS_OPTIONS} />
      ),
    },

    {
      title: <TableActionIcon />,
      width: 73,
      key: "actions",
      dataIndex: "id",
      render: (id: number) => (
        <Dropdown
          menu={{
            items: [
              {
                onClick: () => navigate(ROUTES.CATEGORY_DETAILS + "/" + id),
                label: t("edit"),
                key: "edit",
              },
              {
                onClick: () => onDeleteCategory(id),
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
      onClickButton={() => navigate(ROUTES.CATEGORY_DETAILS)}
      buttonTitle={t("addNewCategory")}
      title={t("title")}
      extra={[
        <Flex key="extra" align="center" gap={16}>
          <Input.Search
            placeholder={t("searchHere")}
            style={{ width: 400 }}
            onChange={onSearch}
            variant="filled"
            key="search"
          />
        </Flex>,
      ]}
    >
      <Table
        dataSource={categories?.data.results || []}
        loading={isLoading}
        columns={columns}
        rowKey="id"
        pagination={{
          total: categories?.data.total || 0,
          current: page + 1,
          pageSize: PAGE_LIMIT,
          showSizeChanger: false,
          onChange: (p) => {
            searchParams.set("page", `${p - 1}`);
            setSearchParams(searchParams);
          },
        }}
      />
    </PageLayout>
  );
};

export default Categories;
