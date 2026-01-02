import { useDeleteProductMutation, useProductsQuery } from "store/products/api";
import { Button, Dropdown, Image, Space, Table, Typography } from "antd";
import { TableStatusColumn } from "components/shared/TableStatusColumn";
import { TableActionIcon } from "components/Icons/TableActionIcon";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useProvidersQuery } from "store/providers/api";
import { EllipsisOutlined } from "@ant-design/icons";
import { STATUS_OPTIONS } from "constants/product";
import type { ColumnsType } from "antd/es/table";
import { useModalApp } from "hooks/useModalApp";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { useCallback, useMemo } from "react";
import { UPLOAD_URL } from "constants/urls";
import { ROUTES } from "constants/routes";

const PAGE_LIMIT = 5;

const Products: React.FC = () => {
  const { t } = useTranslation("products");
  const { modal } = useModalApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 0);
  const navigate = useNavigate();

  const { data: providers } = useProvidersQuery({});
  const { data: products, isLoading } = useProductsQuery({
    limit: PAGE_LIMIT,
  });

  const [deleteProduct] = useDeleteProductMutation();

  const onDeleteProduct = useCallback(
    (id: number) => {
      modal.confirm({
        okText: t("yes"),
        cancelText: t("no"),
        title: t("deleteProductConfirmation"),
        onOk: async () => await deleteProduct(id),
      });
    },
    [deleteProduct, modal, t]
  );

  const providerNames = useMemo(() => {
    return Object.fromEntries(
      providers?.data.results.map(({ id, name }) => [id, name]) || []
    );
  }, [providers?.data.results]);

  const columns: ColumnsType<any> = [
    {
      title: t("nameLabel"),
      key: "name",
      render: (_: any, record: any) => (
        <Space>
          <Image
            width={28}
            height={28}
            src={`${UPLOAD_URL}/${record.image}`}
            style={{ verticalAlign: "top", objectFit: "contain" }}
          />
          <Typography.Text>{record.name}</Typography.Text>
        </Space>
      ),
    },
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Type",
      dataIndex: "providerId",
      key: "providerId",
      render: (id: number) => providerNames[id],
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
                onClick: () => navigate(ROUTES.PRODUCTS_DETAILS + "/" + id),
                label: t("edit"),
                key: "edit",
              },
              {
                onClick: () => onDeleteProduct(id),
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
      onClickButton={() => navigate(ROUTES.PRODUCTS_DETAILS)}
      buttonTitle={t("newProduct")}
      title={t("title")}
    >
      <Table
        dataSource={products?.data.results || []}
        columns={columns}
        loading={isLoading}
        rowKey="id"
        pagination={{
          total: products?.data.total || 0,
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

export default Products;
