import { useDeleteLessonMutation, useLessonsQuery } from "store/lessons/api";
import { TableStatusColumn } from "components/shared/TableStatusColumn";
import { TableActionIcon } from "components/Icons/TableActionIcon";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button, Dropdown, Image, Table } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";
import { STATUS_OPTIONS } from "constants/lessons";
import type { ColumnsType } from "antd/es/table";
import { useModalApp } from "hooks/useModalApp";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { UPLOAD_URL } from "constants/urls";
import { ROUTES } from "constants/routes";
import { useCallback } from "react";

const PAGE_LIMIT = 5;

const Lessons: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation("lessons");
  const { modal } = useModalApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 0);

  const [deleteLesson] = useDeleteLessonMutation();
  const { data: lessons, isLoading } = useLessonsQuery({
    limit: PAGE_LIMIT,
    page,
  });

  const onDeleteLesson = useCallback(
    (id: number) => {
      modal.confirm({
        okText: t("yes"),
        cancelText: t("no"),
        title: t("deleteLessonConfirmation"),
        onOk: async () => await deleteLesson(id),
      });
    },
    [deleteLesson, modal, t]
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
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: t("nameLabel"),
      dataIndex: "name",
      key: "name",
    },

    {
      title: t("status"),
      dataIndex: "status",
      key: "status",
      render: (id: keyof typeof STATUS_OPTIONS) => (
        <TableStatusColumn
          statusId={Number(id) || "1"}
          statuses={STATUS_OPTIONS}
        />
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
                onClick: () => navigate(ROUTES.LESSONS_DETAILS + "/" + id),
                label: t("edit"),
                key: "edit",
              },
              {
                onClick: () => onDeleteLesson(id),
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
      onClickButton={() => navigate(ROUTES.LESSONS_DETAILS)}
      buttonTitle={t("newLessons")}
      title={t("title")}
    >
      <Table
        dataSource={lessons?.data.results || []}
        loading={isLoading}
        columns={columns}
        rowKey="id"
        pagination={{
          current: page + 1,
          pageSize: PAGE_LIMIT,
          showSizeChanger: false,
          total: lessons?.data.total || 0,
          onChange: (p) => {
            searchParams.set("page", `${p - 1}`);
            setSearchParams(searchParams);
          },
        }}
      />
    </PageLayout>
  );
};

export default Lessons;
