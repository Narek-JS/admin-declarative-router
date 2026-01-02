import { useGetAllUsersQuery } from "store/users/api";
import { useSearchParams } from "react-router-dom";
import { Avatar, Flex, Input, Table } from "antd";
import { UserOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { DATE_FORMAT } from "constants/dates";
import { _debounce } from "utils/debounce";
import dayjs from "dayjs";

const debounceSearch = _debounce();

const Users: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParam = searchParams.get("search");

  const { t } = useTranslation("users");

  const { data: users } = useGetAllUsersQuery({
    name: searchParam || "",
  });

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    debounceSearch(() => {
      if (value) {
        searchParams.set("search", value);
      } else {
        searchParams.delete("search");
      }

      setSearchParams(searchParams);
    });
  };

  const columns: ColumnsType<any> = [
    {
      title: t("avatar"),
      dataIndex: "avatar",
      key: "avatar",
      width: 80,
      align: "center",
      render: (avatar) => <Avatar src={avatar} icon={<UserOutlined />} />,
    },
    {
      title: t("fullName"),
      key: "fullName",
      render: (_, record) => `${record.firstName} ${record.lastName}`,
    },
    {
      title: t("email"),
      dataIndex: "email",
      key: "email",
    },
    {
      title: t("createdAt"),
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) => dayjs(date).format(DATE_FORMAT),
    },
  ];

  return (
    <PageLayout
      title={t("users")}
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
        dataSource={users?.data.results || []}
        columns={columns}
        loading={false}
        rowKey="id"
      />
    </PageLayout>
  );
};

export default Users;
