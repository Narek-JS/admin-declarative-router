import {
  DatePicker,
  Typography,
  message,
  Select,
  Input,
  Space,
  Form,
} from "antd";
import {
  useCreateEventMutation,
  useUpdateEventMutation,
  useLazyEventByIdQuery,
} from "store/events/api";
import { ArrowLeftOutlined, UploadOutlined } from "@ant-design/icons";
import { STATUS_OPTIONS, TYPES_OPTIONS } from "constants/events";
import { Link, useNavigate, useParams } from "react-router-dom";
import { UploadDragger } from "components/shared/UploadDragger";
import { formatUploadFieldValue } from "utils/uploadFiles";
import { useModalApp } from "hooks/useModalApp";
import { useTranslation } from "react-i18next";
import { PageLayout } from "components/shared";
import { useCallback, useEffect } from "react";
import { UPLOAD_URL } from "constants/urls";
import { ROUTES } from "constants/routes";
import dayjs from "dayjs";

const { Title } = Typography;

const EventsDetails: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const { t } = useTranslation("events");
  const { id } = useParams();

  const [updateEvent] = useUpdateEventMutation();
  const [createEvent] = useCreateEventMutation();
  const [getEvent] = useLazyEventByIdQuery();
  const { notifySuccess } = useModalApp();

  const isEdit = Boolean(id);

  useEffect(() => {
    if (id) {
      getEvent({ id: Number(id) }).then((res) => {
        const event = res.data?.data;

        if (event) {
          form.setFieldsValue({
            ...event,
            startDate: event.startDate ? dayjs(event.startDate) : undefined,
            endDate: event.endDate ? dayjs(event.endDate) : undefined,
            image: formatUploadFieldValue(event.image),
          });
        }
      });
    }
  }, [form, getEvent, id]);

  const onFinish = useCallback(
    async (values: any) => {
      const uploadedImage = values?.image?.[0];
      const image = uploadedImage?.response?.data?.image?.[0];

      const finalImage = image || (isEdit ? values?.image?.[0]?.name : null);

      if (!finalImage) {
        return message.error(t("common:upload_failed"));
      }

      const body = {
        ...values,
        image: finalImage,
        startDate: values.startDate?.format("YYYY-MM-DD"),
        endDate: values.endDate?.format("YYYY-MM-DD"),
      };

      try {
        const res = isEdit
          ? await updateEvent({ ...body, id: +id! })
          : await createEvent(body);

        console.log("res --> ", res);

        notifySuccess("create", { onOk: () => navigate(-1) });
      } catch {
        message.error(t(`common:${id ? "update" : "create"}_failed`));
      }
    },
    [createEvent, id, isEdit, navigate, notifySuccess, t, updateEvent]
  );

  return (
    <PageLayout
      title={
        <Space align="center" size={14}>
          <Link to={ROUTES.EVENTS} className="!text-[#000] text-[20px]">
            <ArrowLeftOutlined />
          </Link>
          <Typography.Title style={{ fontSize: 24 }} className="!mb-0">
            {t(`${id ? "update" : "create"}-title`)}
          </Typography.Title>
        </Space>
      }
      buttonTitle={t(`${id ? "update" : "create"}-button`)}
      onClickButton={() => form.submit()}
    >
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Title level={5} className="!mb-10">
          {t("details")}
        </Title>

        <Form.Item
          rules={[{ required: true, message: t("nameRequired") }]}
          label={t("name")}
          name="title"
        >
          <Input placeholder={t("namePlaceholder")} variant="filled" />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            rules={[{ required: true, message: t("startDateRequired") }]}
            label={t("startDate")}
            name="startDate"
          >
            <DatePicker className="w-full" variant="filled" />
          </Form.Item>

          <Form.Item
            rules={[{ required: true, message: t("endDateRequired") }]}
            label={t("endDate")}
            name="endDate"
          >
            <DatePicker className="w-full" variant="filled" />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            rules={[{ required: true, message: t("addressRequired") }]}
            label={t("address")}
            name="address"
          >
            <Input placeholder={t("addressPlaceholder")} variant="filled" />
          </Form.Item>
          <Form.Item label={t("organizerName")} name="organizerName">
            <Input
              placeholder={t("organizerNamePlaceholder")}
              variant="filled"
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            rules={[{ required: true }]}
            label={t("common:status")}
            name="status"
          >
            <Select
              options={Object.entries(STATUS_OPTIONS).map(
                ([value, { label }]) => ({
                  value: value,
                  label: t(`common:${label}`),
                })
              )}
              allowClear
              variant="filled"
              showSearch={false}
              placeholder={t("common:select_status")}
            />
          </Form.Item>
          <Form.Item label={t("common:type")} name="type">
            <Select
              options={Object.entries(TYPES_OPTIONS).map(
                ([value, { label }]) => ({
                  value: value,
                  label: t(`common:${label}`),
                })
              )}
              allowClear
              variant="filled"
              showSearch={false}
              placeholder={t("common:select_type")}
            />
          </Form.Item>
        </div>

        <Form.Item label={t("shortDescription")} name="shortDescription">
          <Input.TextArea
            placeholder={t("shortDescriptionPlaceholder")}
            variant="filled"
            maxLength={200}
            showCount
            rows={3}
          />
        </Form.Item>

        <Form.Item
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          className="max-w-[160px]"
          valuePropName="fileList"
          label={t("photo")}
          name="image"
          rules={[{ required: true, message: t("common:upload_failed") }]}
        >
          <UploadDragger
            action={UPLOAD_URL}
            accept=".jpg,.jpeg,.png,.mp4"
            listType="picture"
            name="file"
          >
            <p className="ant-upload-drag-icon">
              <UploadOutlined />
            </p>
            <p className="ant-upload-text">{t("chooseFile")}</p>
            <p className="ant-upload-hint text-sm text-gray-500">
              {t("fileFormats")}
            </p>
          </UploadDragger>
        </Form.Item>
      </Form>
    </PageLayout>
  );
};

export default EventsDetails;
