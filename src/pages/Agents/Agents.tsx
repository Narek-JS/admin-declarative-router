import { TableStatusColumn } from "components/shared/TableStatusColumn";
import { TableActionIcon } from "components/Icons/TableActionIcon";
import { Link, useSearchParams } from "react-router-dom";
import { Flex, Pagination, Avatar, Image } from "antd";
import { STATUS_OPTIONS } from "constants/agents";
import { useAgentsQuery } from "store/agents/api";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { ROUTES } from "constants/routes";

const AGENT_COMMISSION = "3.5% NGR";
const AGENT_GROUP = "Blue";
const PAGE_SIZE = 10;

const Agents: React.FC = () => {
  const { t } = useTranslation("agents");
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 0);
  const search = searchParams.get("name") || "";

  const { data } = useAgentsQuery({ name: search, page, limit: PAGE_SIZE });
  const agents = data?.data.results || [];
  const total = data?.data.total || 0;

  return (
    <PageLayout
      title={t("title")}
      extra={[
        <Flex
          className="w-full justify-between"
          key="search-filter"
          align="center"
          gap={16}
        >
          <TableActionIcon />
        </Flex>,
      ]}
    >
      <div
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          marginBottom: 32,
          display: "grid",
          gap: 24,
        }}
      >
        {agents.map((agent) => (
          <div
            className="bg-[#F8F9FB] rounded-xl p-6 flex flex-col items-center shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
            key={agent.id}
          >
            <Avatar
              src={agent?.avatar || "/images/avatar.jpg"}
              className="mb-4"
              size={64}
            />
            <div className="font-semibold text-lg mb-1">
              {agent.firstName} {agent.lastName}
            </div>
            <div className="mb-3">
              <TableStatusColumn
                statusId={agent.status || "1"}
                statuses={STATUS_OPTIONS}
              />
            </div>
            <div className="flex items-center gap-2.5 mb-3.5">
              <Image
                src="/images/argentFrame.png"
                preview={false}
                height={36}
                width={36}
              />
              <div>
                <div className="text-[15px] font-medium">
                  {AGENT_COMMISSION}
                </div>
                <div className="text-[#5856D6] font-medium text-[15px]">
                  {AGENT_GROUP}
                </div>
              </div>
            </div>
            <Link
              className="flex justify-center items-center h-[34px] w-full font-semibold text-base !bg-[#22252A] !text-white rounded-lg"
              to={ROUTES.AGENT_DETAILS + "/" + agent.id}
              type="default"
            >
              View
            </Link>
          </div>
        ))}
      </div>
      <Flex justify="end">
        <Pagination
          showSizeChanger={false}
          pageSize={PAGE_SIZE}
          current={page + 1}
          className="mt-4"
          total={total}
          onChange={(p) => {
            searchParams.set("page", `${p - 1}`);
            setSearchParams(searchParams);
          }}
        />
      </Flex>
    </PageLayout>
  );
};

export default Agents;
