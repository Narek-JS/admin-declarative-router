import {
  useCreateLessonMutation,
  useUpdateLessonMutation,
  useLazyLessonByIdQuery,
} from "store/lessons/api";
import { ArrowLeftOutlined, UploadOutlined } from "@ant-design/icons";
import { Typography, message, Select, Space, Form, Input } from "antd";
import { Link, useNavigate, useParams } from "react-router-dom";
import { UploadDragger } from "components/shared/UploadDragger";
import { PageLayout } from "components/shared";
import { formatUploadFieldValue } from "utils/uploadFiles";
import { TextEditor } from "components/shared/TextEditor";
import { useProvidersQuery } from "store/providers/api";
import { STATUS_OPTIONS } from "constants/lessons";
import { useModalApp } from "hooks/useModalApp";
import { useTranslation } from "react-i18next";
import { useCallback, useEffect } from "react";
import { UPLOAD_URL } from "constants/urls";
import { ROUTES } from "constants/routes";

const { Title } = Typography;

const LessonsDetails: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const { t } = useTranslation("lessons");
  const { id } = useParams();

  const { data: providers } = useProvidersQuery({});

  const [updateLesson] = useUpdateLessonMutation();
  const [createLesson] = useCreateLessonMutation();
  const [getLesson] = useLazyLessonByIdQuery();
  const { notifySuccess } = useModalApp();

  const isEdit = Boolean(id);

  useEffect(() => {
    if (id) {
      getLesson({ id: Number(id) }).then((res) => {
        const lesson = res.data?.data;
        if (lesson) {
          form.setFieldsValue({
            ...lesson,
            image: formatUploadFieldValue(lesson.image),
            video: formatUploadFieldValue(lesson.video),
          });
        }
      });
    }
  }, [form, getLesson, id]);

  const onFinish = useCallback(
    async (values: any) => {
      const uploadedImage = values?.image?.[0];
      const image = uploadedImage?.response?.data?.fileName;
      const uploadedVideo = values?.video?.[0];
      const video = uploadedVideo?.response?.data?.fileName;
      const finalImage = image || (isEdit ? values?.image?.[0]?.name : null);
      const finalVideo = video || (isEdit ? values?.video?.[0]?.name : null);
      if (!finalImage) {
        return message.error(t("common:upload_failed"));
      }
      const body = {
        ...values,
        image: finalImage,
        video: finalVideo,
      };
      try {
        if (isEdit) {
          await updateLesson({ ...body, id: +id! });
        } else {
          await createLesson(body);
        }
        notifySuccess("create", { onOk: () => navigate(-1) });
      } catch {
        message.error(t(`common:${id ? "update" : "create"}_failed`));
      }
    },
    [createLesson, id, isEdit, navigate, notifySuccess, t, updateLesson]
  );

  return (
    <PageLayout
      title={
        <Space align="center" size={14}>
          <Link to={ROUTES.LESSONS} className="!text-[#000] text-[20px]">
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
          rules={[{ required: true }]}
          label={t("providerLabel")}
          name="providerId"
        >
          <Select
            options={providers?.data.results.map((provider) => ({
              value: provider.id,
              label: provider.name,
            }))}
            placeholder={t("providerPlaceholder")}
            showSearch={false}
            variant="filled"
            allowClear
          />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item name="name" label={t("name")} rules={[{ required: true }]}>
            <Input placeholder={t("name")} variant="filled" />
          </Form.Item>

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
              placeholder={t("common:select_status")}
              showSearch={false}
              variant="filled"
              allowClear
            />
          </Form.Item>
        </div>

        <Form.Item label={t("description")} name="description">
          <TextEditor />
        </Form.Item>

        <div className="flex gap-4">
          <Form.Item
            rules={[{ required: true, message: t("common:upload_failed") }]}
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            className="min-w-[160px] max-w-[160px]"
            valuePropName="fileList"
            label={t("image")}
            name="image"
          >
            <UploadDragger
              accept=".jpg,.jpeg,.png,.mp4"
              action={UPLOAD_URL}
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

          <Form.Item
            rules={[{ required: true, message: t("common:upload_failed") }]}
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            className="min-w-[160px] max-w-[160px]"
            valuePropName="fileList"
            label={t("video")}
            name="video"
          >
            <UploadDragger
              accept=".jpg,.jpeg,.png,.mp4"
              action={UPLOAD_URL}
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
        </div>
      </Form>
    </PageLayout>
  );
};

export default LessonsDetails;
