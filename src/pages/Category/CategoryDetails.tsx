import {
  Typography,
  message,
  Select,
  Input,
  Space,
  Form,
  Col,
  Row,
} from "antd";
import {
  useCreateCategoryMutation,
  useLazyCategoryByIdQuery,
  useUpdateCategoryMutation,
} from "store/categories/api";
import type { CreateCategoryRequest } from "store/categories/types";
import { Link, useNavigate, useParams } from "react-router-dom";
import { TextEditor } from "components/shared/TextEditor";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { STATUS_OPTIONS } from "constants/provider";
import { useModalApp } from "hooks/useModalApp";
import { useTranslation } from "react-i18next";
import { PageLayout } from "components/shared";
import { useCallback, useEffect } from "react";
import { ROUTES } from "constants/routes";

const CategoryDetails: React.FC = () => {
  const navigate = useNavigate();

  const { id } = useParams();
  const [form] = Form.useForm();
  const isEdit = Boolean(id);

  const { notifySuccess } = useModalApp();
  const { t } = useTranslation("categories");

  const [getCategory] = useLazyCategoryByIdQuery();
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();

  useEffect(() => {
    if (id) {
      getCategory({ id: Number(id) }).then((res) => {
        const category = res.data?.data;

        if (category) {
          form.setFieldsValue(category);
        }
      });
    }
  }, [form, getCategory, id]);

  const onFinish = useCallback(
    async (values: CreateCategoryRequest) => {
      try {
        const res = isEdit
          ? await updateCategory({ ...values, id: +id! })
          : await createCategory(values);

        console.log("res --> ", res);

        notifySuccess("create", { onOk: () => navigate(-1) });
      } catch {
        message.error(t(`common:${id ? "update" : "create"}_failed`));
      }
    },
    [createCategory, id, isEdit, navigate, notifySuccess, t, updateCategory]
  );

  return (
    <PageLayout
      title={
        <Space align="center" size={14}>
          <Link to={ROUTES.CATEGORIES} className="!text-[#000] text-[20px]">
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
      <Form form={form} onFinish={onFinish} layout="vertical" size="large">
        <Row gutter={16}>
          <Col sm={12}>
            <Form.Item
              rules={[{ required: true }]}
              label={t("name")}
              name="name"
            >
              <Input placeholder={t("enterName")} variant="filled" />
            </Form.Item>
          </Col>
          <Col sm={12}>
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
          </Col>
        </Row>
        <Form.Item name="shortDescription" label={t("shortDescription")}>
          <Input.TextArea
            placeholder={t("shortDescriptionPlaceholder")}
            variant="filled"
          />
        </Form.Item>

        <Form.Item label={t("description")} name="description">
          <TextEditor />
        </Form.Item>
      </Form>
    </PageLayout>
  );
};

export default CategoryDetails;
