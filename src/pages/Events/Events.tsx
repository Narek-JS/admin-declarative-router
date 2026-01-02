import { useDeleteEventMutation, useEventsQuery } from "store/events/api";
import { TableStatusColumn } from "components/shared/TableStatusColumn";
import { TableActionIcon } from "components/Icons/TableActionIcon";
import { Button, Dropdown, Flex, Image, Input, Table } from "antd";
import { useNavigate, useSearchParams } from "react-router-dom";
import { EllipsisOutlined } from "@ant-design/icons";
import { STATUS_OPTIONS } from "constants/events";
import type { ColumnsType } from "antd/es/table";
import { useModalApp } from "hooks/useModalApp";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { UPLOAD_URL } from "constants/urls";
import { cutWordToEtc } from "utils/string";
import { _debounce } from "utils/debounce";
import { ROUTES } from "constants/routes";
import { useCallback } from "react";

const debounceSearch = _debounce();

const PAGE_LIMIT = 5;

const Events: React.FC = () => {
  const navigate = useNavigate();
  const { modal } = useModalApp();
  const { t } = useTranslation("events");

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 0);
  const searchValue = searchParams.get("q") || "";

  const [deleteEvent] = useDeleteEventMutation();
  const { data: events, isLoading } = useEventsQuery({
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

  const onDeleteEvent = useCallback(
    (id: number) => {
      modal.confirm({
        okText: t("yes"),
        cancelText: t("no"),
        title: t("deleteEventConfirmation"),
        onOk: async () => await deleteEvent(id),
      });
    },
    [deleteEvent, modal, t]
  );

  const columns: ColumnsType<Omit<any, "children">> = [
    {
      title: t("imageLabel"),
      key: "image",
      render: (_: any, record: any) => (
        <Image
          width={28}
          height={28}
          src={`${UPLOAD_URL}/${record.image}`}
          style={{ verticalAlign: "top", objectFit: "contain" }}
        />
      ),
    },
    {
      title: t("nameLabel"),
      dataIndex: "title",
      key: "title",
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
      title: t("descriptionLabel"),
      dataIndex: "shortDescription",
      key: "shortDescription",
      render: (value) => cutWordToEtc(value, 20),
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
                onClick: () => navigate(ROUTES.EVENTS_DETAILS + "/" + id),
                label: t("edit"),
                key: "edit",
              },
              {
                onClick: () => onDeleteEvent(id),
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
      onClickButton={() => navigate(ROUTES.EVENTS_DETAILS)}
      buttonTitle={t("newEvents")}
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
        dataSource={events?.data.results || []}
        loading={isLoading}
        columns={columns}
        rowKey="id"
        pagination={{
          current: page + 1,
          pageSize: PAGE_LIMIT,
          showSizeChanger: false,
          total: events?.data.total || 0,
          onChange: (p) => {
            searchParams.set("page", `${p - 1}`);
            setSearchParams(searchParams);
          },
        }}
      />
    </PageLayout>
  );
};

export default Events;
