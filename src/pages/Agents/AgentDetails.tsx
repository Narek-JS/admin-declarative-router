import {
  LinkedinOutlined,
  FileTextOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import {
  Typography,
  Avatar,
  Button,
  Select,
  Space,
  Image,
  Flex,
  Card,
} from "antd";
import { TableStatusColumn } from "components/shared/TableStatusColumn";
import { STATUS_OPTIONS, AGENTS_STATUS } from "constants/agents";
import { useAgentByIdQuery } from "store/agents/api";
import { Link, useParams } from "react-router-dom";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { UPLOAD_URL } from "constants/urls";

const AGENT_COMMISSION = "3.5% NGR";
const AGENT_GROUP = "Blue";

const AgentDetails: React.FC = () => {
  const { t } = useTranslation("agents");
  const { id } = useParams();

  const { data: agent } = useAgentByIdQuery({ id: Number(id) });
  const [status, setStatus] = useState<string>(
    agent?.data.status || AGENTS_STATUS.PENDING
  );

  useEffect(() => {
    if (agent?.data.status) setStatus(agent?.data.status);
  }, [agent?.data.status]);

  const renderStatusOption = (statusId: keyof typeof STATUS_OPTIONS) => (
    <span className="flex items-center gap-2">
      <span
        className="w-2.5 h-2.5 rounded-full inline-block"
        style={{ background: STATUS_OPTIONS?.[statusId]?.color }}
      />
      {t(`common:${STATUS_OPTIONS?.[statusId]?.label}`)}
    </span>
  );

  return (
    <PageLayout
      title={agent?.data.firstName + " " + agent?.data.lastName}
      extra={[
        <Select
          className="min-w-[150px]"
          optionLabelProp="label"
          onChange={setStatus}
          variant="filled"
          value={status}
          key="status"
        >
          {Object.entries(STATUS_OPTIONS).map(([key, statusObj]) => (
            <Select.Option
              label={t(`common:${statusObj.label}`)}
              value={key}
              key={key}
            >
              {renderStatusOption(key as keyof typeof STATUS_OPTIONS)}
            </Select.Option>
          ))}
        </Select>,
        <Button onClick={() => {}} type="primary" size="large">
          {t("save")}
        </Button>,
      ]}
      visibilityExtra={[
        <Flex vertical gap={18}>
          <Card variant="borderless" className="!w-[280px]">
            <div className="w-full flex items-center justify-between">
              <p className="font-bold">Passport</p>
              <Image
                width={60}
                height={48}
                src={`${UPLOAD_URL}/${agent?.data.photo}`}
                style={{ verticalAlign: "top", objectFit: "contain" }}
              />
            </div>
          </Card>
          <Card variant="borderless" className="!w-[280px]">
            <div className="w-full flex items-center justify-between">
              <p className="font-bold">Verification photo</p>
              <Image
                width={60}
                height={48}
                src={`${UPLOAD_URL}/${agent?.data.cv}`}
                style={{ verticalAlign: "top", objectFit: "contain" }}
              />
            </div>
          </Card>
        </Flex>,
      ]}
    >
      <div className="bg-white rounded-xl p-6 shadow-sm">
        {/* Top Section: Avatar + Status + Commission */}
        <Flex align="center" gap={18} className="!mb-6">
          <div className="w-[130px] h-[130px] rounded-full bg-[#FFEEEE] flex items-center justify-center">
            <Avatar
              src={agent?.data?.avatar || "https://i.pravatar.cc/100"}
              className="!bg-white"
              size={105}
            />
          </div>

          <Flex vertical justify="center" gap={8}>
            <div className="mb-3 ml-2">
              <TableStatusColumn
                statusId={agent?.data.status || "1"}
                statuses={STATUS_OPTIONS}
              />
            </div>
            <Flex align="center" gap={8}>
              <Image
                src="/images/argentFrame.png"
                preview={false}
                width={36}
                height={36}
              />
              <Flex vertical>
                <Typography.Text strong className="text-[15px] leading-tight">
                  {AGENT_COMMISSION}
                </Typography.Text>
                <Typography.Text className="text-[#5856D6] text-[15px] leading-tight">
                  {AGENT_GROUP}
                </Typography.Text>
              </Flex>
            </Flex>
          </Flex>
        </Flex>

        {/* Experience Section */}
        <div className="mb-6 text-[#262626]">
          <Typography.Title level={5} className="mb-3">
            Experience
          </Typography.Title>
          <Space>
            <Link to={agent?.data.linkedinUrl || ""} target="_blank">
              <Button
                icon={
                  <LinkedinOutlined className="!text-[#0076B2] !text-[18px] translate-y-0.5" />
                }
                className="!bg-white !border-[#D9D9D9] !rounded-xl !px-4 !h-[38px] flex items-center gap-2"
                size="middle"
              >
                <span className="text-[#262626] font-bold">linkedin</span>
              </Button>
            </Link>
            <a href={agent?.data.cv} download target="_self">
              <Button
                icon={
                  <FileTextOutlined
                    style={{ color: "#262626", fontSize: "16px" }}
                  />
                }
                size="middle"
                className="!bg-white !border-[#D9D9D9] !rounded-xl !px-4 !h-[38px] flex items-center gap-2"
              >
                <span className="text-[#262626] font-bold mr-2">CV</span>
                <DownloadOutlined className="!text-[#969699] !text-[18px]" />
              </Button>
            </a>
          </Space>
        </div>

        {/* Contact Section */}
        <div>
          <Typography.Title level={5} className="!mb-4">
            Contacts
          </Typography.Title>
          <Typography.Paragraph className="!mb-2 text-[#181818] text-[16px]">
            <span className="text-[14px] text-[#8F8F8F]">Phone:</span>{" "}
            <Link
              to={"tel:" + agent?.data?.phoneNumber}
              className="!text-[#181818]"
            >
              {agent?.data?.phoneNumber}
            </Link>
          </Typography.Paragraph>
          <Typography.Paragraph className="text-[#181818] text-[16px]">
            <span className="text-[14px] text-[#8F8F8F]">Email:</span>{" "}
            <Link
              to={"mailto:" + agent?.data?.email}
              className="!text-[#181818]"
            >
              {agent?.data?.email}
            </Link>
          </Typography.Paragraph>
        </div>
      </div>
    </PageLayout>
  );
};

export default AgentDetails;
