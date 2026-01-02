import {
  Typography,
  Checkbox,
  message,
  Select,
  Input,
  Space,
  Card,
  Form,
  Col,
  Row,
} from "antd";
import {
  useRolePermissionsByIdQuery,
  useRolePermissionsQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useRolesGroupQuery,
} from "store/userAccess/api";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ROUTE_BY_SECTION_ID } from "constants/permissions";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { checkPermission } from "utils/permissions";
import { useModalApp } from "hooks/useModalApp";
import { useTranslation } from "react-i18next";
import { PageLayout } from "components/shared";
import { ROUTES } from "constants/routes";

interface RolePermissionValue {
  name: "READ" | "CREATE" | "UPDATE" | "DELETE";
  active: boolean;
  value: string;
  id: number;
}

interface RolePermission {
  values: RolePermissionValue[];
  section: number;
  route: string;
  name: number;
  id: number;
}

const RolesDetails: React.FC = () => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { notifySuccess } = useModalApp();

  const [roleId, setRoleId] = useState();
  const [values, setValues] = useState<Record<string, number>>({});

  const { data: rolesGroup } = useRolesGroupQuery({});
  const { data: permissions } = useRolePermissionsQuery(
    { name: rolesGroup?.data?.find((role: any) => role.id === roleId)?.name },
    { skip: !roleId || !rolesGroup?.data }
  );

  const { data: rolePermissions } = useRolePermissionsByIdQuery(
    { id: Number(id) },
    { skip: !id }
  );

  const [createRole] = useCreateRoleMutation();
  const [updateRole] = useUpdateRoleMutation();

  const { t: permissionsT } = useTranslation("permissions");
  const { t } = useTranslation("roleDetails");

  useEffect(() => {
    if (rolePermissions?.data) {
      form.setFieldsValue({
        name: rolePermissions?.data?.name,
        roleId: rolePermissions?.data?.parentId,
      });
      setRoleId(rolePermissions?.data?.parentId);

      const initialValues = rolePermissions?.data?.rolePermissions.reduce(
        (acc: Record<string, number>, permission: any) => {
          const { permissionId, value } = permission;
          acc[permissionId] = (acc[permissionId] || 0) + value;
          return acc;
        },
        {}
      );

      setValues(initialValues);
    }
  }, [rolePermissions, form]);

  const onFinish = useCallback(
    async (data: Record<string, string>) => {
      const payload = { name: data.name, parentId: data.roleId, values };

      try {
        if (id) {
          await updateRole({ id: Number(id), ...payload });

          return notifySuccess("update", { onOk: () => navigate(-1) });
        }

        await createRole(payload);
        notifySuccess("create", { onOk: () => navigate(-1) });
      } catch {
        message.error(t(`common:${id ? "update" : "create"}_failed`));
      }
    },
    [values, id, createRole, notifySuccess, t, updateRole, navigate]
  );

  const onChangePermission = (
    permission: RolePermission,
    checked: boolean,
    value: number
  ) => {
    const { id } = permission;

    setValues((prev) => {
      const current = prev[id] || 0;
      const result = checked ? current + value : current - value;

      if (!result) {
        delete prev[id];

        return { ...prev };
      }

      return { ...prev, [id]: result };
    });
  };

  return (
    <PageLayout
      title={
        <Space align="center" size={14}>
          <Link to={ROUTES.ROLES} className="!text-[#000] text-[20px]">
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
              label={t("role")}
              name="roleId"
            >
              <Select
                options={rolesGroup?.data?.map((item: any) => ({
                  label: item.name,
                  value: item.id,
                }))}
                placeholder={t("selectRole")}
                onChange={setRoleId}
                variant="filled"
                value={roleId}
                key="select"
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>

      {!!roleId && !!permissions?.data?.length && (
        <Row gutter={[16, 16]} align="stretch">
          {permissions?.data.map((permission: any) => (
            <Col span={8} key={permission.id}>
              <Card title={permissionsT(ROUTE_BY_SECTION_ID[permission.name])}>
                <Row gutter={[0, 12]}>
                  {permission.values.map((permissionActions: any) => (
                    <Col span={24} key={permissionActions.id}>
                      <Checkbox
                        checked={checkPermission(
                          Number(permissionActions.value),
                          values[permission.id]
                        )}
                        onChange={(e) =>
                          onChangePermission(
                            permission,
                            e.target.checked,
                            Number(permissionActions.value)
                          )
                        }
                      >
                        {permissionsT(permissionActions.name.toLowerCase())}
                      </Checkbox>
                    </Col>
                  ))}
                </Row>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </PageLayout>
  );
};

export default RolesDetails;
