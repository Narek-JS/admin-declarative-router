import {
  Typography,
  Dropdown,
  Button,
  // Switch,
  Image,
  Input,
  Space,
  Table,
  Flex,
  Switch,
} from "antd";
import {
  useDeleteProviderMutation,
  useProvidersQuery,
  useUpdateProviderStatusMutation,
} from "store/providers/api";
import { TableStatusColumn } from "components/shared/TableStatusColumn";
import { TableActionIcon } from "components/Icons/TableActionIcon";
import { useNavigate, useSearchParams } from "react-router-dom";
import { EllipsisOutlined } from "@ant-design/icons";
import { PROVIDER_STATUS, STATUS_OPTIONS } from "constants/provider";
import type { ColumnsType } from "antd/es/table";
import { useModalApp } from "hooks/useModalApp";
import { useTranslation } from "react-i18next";
import { PageLayout } from "components/shared";
import { UPLOAD_URL } from "constants/urls";
import { _debounce } from "utils/debounce";
import { ROUTES } from "constants/routes";
import { useCallback } from "react";

const debounceSearch = _debounce();

const PAGE_LIMIT = 5;

const Providers = () => {
  const { t } = useTranslation("providers");
  const { modal } = useModalApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 0);
  const searchValue = searchParams.get("q") || "";
  const navigate = useNavigate();

  const [updateProviderStatus] = useUpdateProviderStatusMutation();
  const [deleteProvider] = useDeleteProviderMutation();
  const { data: providers } = useProvidersQuery({
    name: searchValue || "",
    limit: PAGE_LIMIT,
    page,
  });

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

  const onDeleteProvider = useCallback(
    (id: string) => {
      modal.confirm({
        okText: t("yes"),
        cancelText: t("no"),
        title: t("deleteProviderConfirmation"),
        onOk: async () => await deleteProvider(id),
      });
    },
    [deleteProvider, modal, t]
  );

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
      title: t("status"),
      dataIndex: "status",
      key: "asdasd",
      render: (id: keyof typeof STATUS_OPTIONS) => (
        <TableStatusColumn statusId={Number(id)} statuses={STATUS_OPTIONS} />
      ),
    },
    {
      title: t("visibility"),
      dataIndex: "status",
      key: "status",
      render: (status, record) => {
        return (
          <Switch
            defaultChecked={status === PROVIDER_STATUS.ACTIVE}
            onChange={async (checked) => {
              await updateProviderStatus({
                id: record.id,
                status: checked
                  ? PROVIDER_STATUS.ACTIVE
                  : PROVIDER_STATUS.INACTIVE,
              });
            }}
          />
        );
      },
    },
    {
      title: <TableActionIcon />,
      width: 73,
      key: "actions",
      dataIndex: "id",
      render: (id: string) => (
        <Dropdown
          menu={{
            items: [
              {
                onClick: () => navigate(ROUTES.PROVIDERS_DETAILS + "/" + id),
                label: t("edit"),
                key: "edit",
              },
              {
                onClick: () => onDeleteProvider(id),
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
      title={t("title")}
      buttonTitle={t("addProvider")}
      onClickButton={() => navigate(ROUTES.PROVIDERS_DETAILS)}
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
        dataSource={providers?.data.results || []}
        columns={columns}
        loading={false}
        rowKey="id"
        pagination={{
          total: providers?.data.total || 0,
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

export default Providers;
