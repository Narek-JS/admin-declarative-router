import {
  Button,
  Checkbox,
  Col,
  Form,
  Image,
  Input,
  Row,
  Select,
  Space,
  Switch,
  Typography,
} from "antd";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";

const { Title } = Typography;

const Commission: React.FC = () => {
  const { t } = useTranslation("commission");
  const [form] = Form.useForm();

  const productOptions = [
    {
      label: "PopOk Gaming",
      value: "popok",
      icon: "/images/commissions/popok.png",
    },
    {
      label: "Pascal Gaming",
      value: "pascal",
      icon: "/images/commissions/pascal.png",
    },
  ];

  return (
    <PageLayout
      title={t("title")}
      extra={[
        <Space>
          <Button type="default">{t("cancel")}</Button>
          <Button type="primary">{t("saveChanges")}</Button>
        </Space>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Title level={5} className="!mb-10">
          {t("settings")}
        </Title>

        <Form.Item name="products" label={t("product")}>
          <Checkbox.Group>
            <Row gutter={[0, 12]} className="pt-2 pb-8">
              {productOptions.map((product) => (
                <Col span={24} key={product.value}>
                  <div
                    className="flex justify-between items-center"
                    style={{ background: "#fff" }}
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={product.icon}
                        alt={product.label}
                        width={24}
                        height={24}
                        preview={false}
                        style={{ borderRadius: 6 }}
                      />
                      <Typography.Text>{product.label}</Typography.Text>
                    </div>
                    <Checkbox value={product.value} />
                  </div>
                </Col>
              ))}
            </Row>
          </Checkbox.Group>
        </Form.Item>

        <Form.Item
          className="!max-w-[483px]"
          label={t("baseCommission")}
          name="baseCommission"
        >
          <Input
            variant="filled"
            placeholder={t("number")}
            type="number"
            suffix={t("percentSymbol")}
          />
        </Form.Item>

        <Form.Item name="performanceBonuses" valuePropName="checked">
          <div className="flex flex-col gap-1.5 max-w-fit">
            <div className="flex justify-between items-center">
              <Typography.Text strong>
                {t("performanceBonuses")}
              </Typography.Text>
              <Switch />
            </div>
            <Typography.Text type="secondary" className="!text-[12px]">
              {t("performanceBonusesExample")}
            </Typography.Text>
          </div>
        </Form.Item>

        <div className="max-w-[483px] mb-[24px]">
          <p className="font-semibold text-sm mb-2">{t("tieredStructure")}</p>

          <div className="rounded-xl border border-gray-200 overflow-hidden text-sm">
            {/* Header */}
            <div className="grid grid-cols-2 bg-white text-gray-700 font-medium border-b border-gray-200">
              <div className="py-2.5 px-4">{t("sales")}</div>
              <div className="py-2.5 px-4">{t("commission")}</div>
            </div>

            {/* Row 1 */}
            <div className="grid grid-cols-2 bg-gray-50">
              <div className="py-2.5 px-4 flex items-center gap-2">
                <span>{t("first")}</span>
                <span>0</span>
              </div>
              <div className="py-2.5 px-4 flex items-center gap-2">
                <span>0</span>
                <span>{t("percentSymbol")}</span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-2 bg-gray-50">
              <div className="py-2.5 px-4 flex items-center gap-2">
                <span>{t("next")}</span>
                <span>0</span>
              </div>
              <div className="py-2.5 px-4 flex items-center gap-2">
                <span>0</span>
                <span>{t("percentSymbol")}</span>
              </div>
            </div>
          </div>

          {/* Info text */}
          <p className="text-gray-400 text-xs mt-2">
            {t("tieredStructureExample")}
          </p>
        </div>

        <Form.Item
          className="!max-w-[483px]"
          label={t("maxMonthlyPayout")}
          name="maxMonthlyPayout"
        >
          <Input variant="filled" placeholder={t("number")} type="number" />
        </Form.Item>

        <div className="max-w-[982px] w-full flex items-center gap-4">
          <Form.Item
            className="w-full"
            label={t("paymentFrequency")}
            name="paymentFrequency"
          >
            <Select placeholder={t("selectType")} variant="filled">
              <Select.Option value="weekly-1">{t("weekly1")}</Select.Option>
              <Select.Option value="weekly-2">{t("weekly2")}</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item className="w-full" label={t("currency")} name="currency">
            <Select placeholder={t("selectType")} variant="filled">
              <Select.Option value="USD">{t("usd")}</Select.Option>
              <Select.Option value="AMD">{t("amd")}</Select.Option>
            </Select>
          </Form.Item>
        </div>
      </Form>
    </PageLayout>
  );
};

export default Commission;
