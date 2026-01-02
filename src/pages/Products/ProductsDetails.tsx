import {
  Typography,
  Divider,
  Button,
  Select,
  Input,
  Space,
  Form,
  App,
} from "antd";
import {
  PRODUCT_CURRENCIES,
  PRODUCT_COUNTRIES,
  PRODUCT_LANGUAGES,
  PRODUCT_STATUS,
} from "constants/product";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useLazyProductByIdQuery,
} from "store/products/api";
import { ArrowLeftOutlined, UploadOutlined } from "@ant-design/icons";
import { Link, useNavigate, useParams } from "react-router-dom";
import { UploadDragger } from "components/shared/UploadDragger";
import { formatUploadFieldValue } from "utils/uploadFiles";
import { useCategoriesQuery } from "store/categories/api";
import { TextEditor } from "components/shared/TextEditor";
import { useProvidersQuery } from "store/providers/api";
import { PageLayout } from "components/shared";
import { useTranslation } from "react-i18next";
import { useWatch } from "antd/es/form/Form";
import { UPLOAD_URL } from "constants/urls";
import { ROUTES } from "constants/routes";
import { useEffect } from "react";

const { Title } = Typography;

const ProductsDetails: React.FC = () => {
  const navigate = useNavigate();

  const { t } = useTranslation("products");
  const { message } = App.useApp();
  const { id } = useParams();

  const { data: providers } = useProvidersQuery({});
  const { data: categories } = useCategoriesQuery({});

  const [getProduct] = useLazyProductByIdQuery();
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [form] = Form.useForm();

  const isEdit = Boolean(id);

  useEffect(() => {
    if (id) {
      getProduct({ id: Number(id) }).then((res) => {
        const product = res.data?.data;

        if (product) {
          form.setFieldsValue({
            ...product,
            image: formatUploadFieldValue(product.image),
            icon: formatUploadFieldValue(product.icon),
          });
        }
      });
    }
  }, [getProduct, form, id]);

  const onFinish = async (values: any) => {
    const uploadedImage = values?.image?.[0];
    const uploadedIcon = values?.icon?.[0];

    const image = uploadedImage?.response?.data?.image?.[0];
    const icon = uploadedIcon?.response?.data?.image?.[0];
    if (!image || !icon) {
      return message.error(t("common:upload_failed"));
    }

    const body = {
      ...values,
      qtp: Number(values.qtp),
      image,
      icon,
    };

    try {
      const res = isEdit
        ? await updateProduct({
            ...body,
            countries: values?.countries?.map((v: any) => Number(v)),
            languages: values?.languages?.map((v: any) => Number(v)),
            currencies: values?.currencies?.map((v: any) => Number(v)),
          })
        : await createProduct({
            ...body,
            status: values.status || PRODUCT_STATUS.INACTIVE,
          });

      if (Array.isArray((res as any)?.error?.data?.errors)) {
        return form.setFields(
          (res as any).error.data?.errors.map((field: any) => ({
            name: field?.property,
            errors: field?.errors,
          }))
        );
      }

      navigate(ROUTES.PRODUCTS);
    } catch {
      message.error("createFailed");
    }
  };

  const status = useWatch("status", form);

  return (
    <PageLayout
      visibilityText="Product Visibility"
      onVisibilityChange={(checked) => {
        if (checked) {
          form.setFieldValue("status", PRODUCT_STATUS.ACTIVE);
        } else {
          form.setFieldValue("status", PRODUCT_STATUS.INACTIVE);
        }
      }}
      visibilityChecked={status === PRODUCT_STATUS.ACTIVE}
      title={
        <Space align="center" size={14}>
          <Link to={ROUTES.PRODUCTS} className="!text-[#000] text-[20px]">
            <ArrowLeftOutlined />
          </Link>
          <Typography.Title style={{ fontSize: 24 }} className="!mb-0">
            New Product
          </Typography.Title>
        </Space>
      }
      extra={[
        <Space>
          <Button type="default" onClick={() => navigate(ROUTES.PRODUCTS)}>
            Cancel
          </Button>
          <Button type="primary" onClick={() => form.submit()}>
            Publish
          </Button>
        </Space>,
      ]}
    >
      <Form form={form} onFinish={onFinish} layout="vertical">
        <Form.Item name="status" noStyle>
          <Input hidden />
        </Form.Item>
        <Title level={5} className="!mb-10">
          Details
        </Title>
        <Form.Item
          rules={[{ required: true, message: "Please enter product name" }]}
          label="Name"
          name="name"
        >
          <Input placeholder="Name" variant="filled" />
        </Form.Item>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              allowClear
              variant="filled"
              showSearch={false}
              placeholder={t("providerPlaceholder")}
            />
          </Form.Item>
          <Form.Item
            rules={[{ required: true }]}
            label={t("categoryLabel")}
            name="categoryId"
          >
            <Select
              options={categories?.data.results.map((category) => ({
                value: category.id,
                label: category.name,
              }))}
              allowClear
              variant="filled"
              showSearch={false}
              placeholder={t("categoryPlaceholder")}
            />
          </Form.Item>
        </div>
        <Form.Item
          label={t("shortDescriptionLabel")}
          name="shortDescription"
          rules={[{ required: true }]}
        >
          <Input.TextArea rows={3} placeholder="Text" variant="filled" />
        </Form.Item>
        <Form.Item label="Full Description" name="description">
          <TextEditor />
        </Form.Item>

        <Divider className="!my-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item label={t("countriesLabel")} name="countries">
            <Select
              allowClear
              mode="multiple"
              variant="filled"
              placeholder={t("countriesPlaceholder")}
              options={Object.entries(PRODUCT_COUNTRIES).map(
                ([label, value]) => ({ value, label })
              )}
            />
          </Form.Item>

          <Form.Item label={t("languagesLabel")} name="languages">
            <Select
              allowClear
              mode="multiple"
              variant="filled"
              placeholder={t("languagesPlaceholder")}
              options={Object.entries(PRODUCT_LANGUAGES).map(
                ([label, value]) => ({ value, label })
              )}
            />
          </Form.Item>
        </div>

        <Form.Item label={t("currenciesLabel")} name="currencies">
          <Select
            allowClear
            mode="multiple"
            variant="filled"
            placeholder={t("currenciesPlaceholder")}
            options={Object.entries(PRODUCT_CURRENCIES).map(
              ([label, value]) => ({ value, label })
            )}
          />
        </Form.Item>

        <Title level={5} className="!mb-7">
          Media
        </Title>
        <Form.Item
          name="image"
          valuePropName="fileList"
          className="max-w-[160px]"
          rules={[{ required: true }]}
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
          label="Logo"
          name="icon"
          valuePropName="fileList"
          getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
          className="max-w-[160px]"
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item label={t("qtpLabel")} name="qtp">
            <Input
              placeholder={t("qtpPlaceholder")}
              variant="filled"
              type="number"
              suffix="%"
            />
          </Form.Item>
          <Form.Item label={t("urlLabel")} name="url">
            <Input placeholder={t("urlPlaceholder")} variant="filled" />
          </Form.Item>
        </div>
      </Form>
    </PageLayout>
  );
};

export default ProductsDetails;
