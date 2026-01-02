import {
  useCreateProviderMutation,
  useUpdateProviderMutation,
  useLazyProviderByIdQuery,
} from "store/providers/api";
import { ArrowLeftOutlined, UploadOutlined } from "@ant-design/icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import { UploadDragger } from "components/shared/UploadDragger";
import { formatUploadFieldValue } from "utils/uploadFiles";
import { App, Avatar, Form, Input, Select, Space, Typography } from "antd";
import { TextEditor } from "components/shared/TextEditor";
import { useGetCountriesQuery } from "store/lookup/api";
import { PROVIDER_STATUS } from "constants/provider";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { useWatch } from "antd/es/form/Form";
import { UPLOAD_URL } from "constants/urls";
import { ROUTES } from "constants/routes";
import { useEffect } from "react";

const ProvidersDetails: React.FC = () => {
  const navigate = useNavigate();

  const { t } = useTranslation("providers");
  const { message } = App.useApp();
  const { id } = useParams();

  const [form] = Form.useForm();
  const [getProvider] = useLazyProviderByIdQuery();
  const [updateProvider] = useUpdateProviderMutation();
  const [createProvider] = useCreateProviderMutation();

  const { data: countries } = useGetCountriesQuery();

  const isEdit = Boolean(id);

  useEffect(() => {
    if (id) {
      getProvider({ id: Number(id) }).then((res) => {
        const provider = res.data?.data;
        if (provider) {
          form.setFieldsValue({
            ...provider,
            image: formatUploadFieldValue(provider.image),
          });
        }
      });
    }
  }, [getProvider, form, id]);

  const onFinish = async (values: any) => {
    const uploadedFile = values?.image?.[0];
    const image = uploadedFile?.response?.data?.fileName;

    if (!image) {
      return message.error(t("common:upload_failed"));
    }
    try {
      const res = isEdit
        ? await updateProvider({
            ...values,
            image,
            id: +id!,
          })
        : await createProvider({
            ...values,
            status: values?.status || PROVIDER_STATUS.INACTIVE,
            image,
          });
      if (Array.isArray((res as any)?.error?.data?.errors)) {
        return form.setFields(
          (res as any).error.data?.errors.map((field: any) => ({
            name: field?.property,
            errors: field?.errors,
          }))
        );
      }
      navigate(ROUTES.PROVIDERS);
    } catch {
      message.error(t(isEdit ? "updateFailed" : "createFailed"));
    }
  };

  const status = useWatch("status", form);

  return (
    <PageLayout
      visibilityText={t("providerVisibility")}
      onVisibilityChange={(checked) => {
        if (checked) {
          form.setFieldValue("status", PROVIDER_STATUS.ACTIVE);
        } else {
          form.setFieldValue("status", PROVIDER_STATUS.INACTIVE);
        }
      }}
      visibilityChecked={status === PROVIDER_STATUS.ACTIVE}
      title={
        <Space align="center" size={14}>
          <Link to={ROUTES.PROVIDERS} className="!text-[#000] text-[20px]">
            <ArrowLeftOutlined />
          </Link>
          <Typography.Title style={{ fontSize: 24 }} className="!mb-0">
            {t(`${id ? "edit" : "create"}-provider`)}
          </Typography.Title>
        </Space>
      }
      buttonTitle={t(isEdit ? "update" : "create")}
      onClickButton={() => form.submit()}
    >
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Form.Item name="status" noStyle>
          <Input hidden />
        </Form.Item>

        <Form.Item name="name" label={t("name")} rules={[{ required: true }]}>
          <Input placeholder={t("name")} variant="filled" />
        </Form.Item>

        <Form.Item
          name="email"
          label={t("email")}
          rules={[{ required: true, message: t("emailRequired") }]}
        >
          <Input placeholder={t("emailPlaceholder")} variant="filled" />
        </Form.Item>

        <Form.Item
          name="link"
          label={t("link")}
          rules={[{ required: true, message: t("linkRequired") }]}
        >
          <Input placeholder={t("linkPlaceholder")} variant="filled" />
        </Form.Item>

        <Form.Item
          name="shortDescription"
          label={t("shortDescription")}
          rules={[{ required: true, message: t("shortDescriptionRequired") }]}
        >
          <Input.TextArea
            placeholder={t("shortDescriptionPlaceholder")}
            variant="filled"
          />
        </Form.Item>

        <Form.Item label={t("fullDescription")} name="additionalInfo">
          <TextEditor />
        </Form.Item>

        <Form.Item
          name="image"
          valuePropName="fileList"
          className="max-w-[160px]"
          label={t("imageLabel")}
          rules={[{ required: true, message: t("imageRequired") }]}
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
        >
          <UploadDragger
            name="file"
            listType="picture"
            accept=".jpg,.jpeg,.png"
            action={UPLOAD_URL}
          >
            <p className="ant-upload-drag-icon">
              <UploadOutlined />
            </p>
            <p className="ant-upload-text">Choose a file</p>
            <p className="ant-upload-hint text-sm text-gray-500">
              JPEG, PNG and MP4 formats.
            </p>
          </UploadDragger>
        </Form.Item>

        <Form.Item
          rules={[{ required: true, message: t("certificatesRequired") }]}
          label={t("certificates")}
          name="certificates"
        >
          <Select
            mode="multiple"
            optionLabelProp="label"
            placeholder={t("certificatesPlaceholder")}
            optionRender={(option) => {
              const country = countries?.data.results.find(
                (c) => c.id === option.value
              );
              return (
                <Space>
                  <Avatar shape="square" size={20} src={country?.flag} />
                  <Typography.Text>{country?.name}</Typography.Text>
                </Space>
              );
            }}
            options={countries?.data.results.map((country) => ({
              value: country.id,
              label: country.name,
            }))}
          />
        </Form.Item>
      </Form>
    </PageLayout>
  );
};

export default ProvidersDetails;
