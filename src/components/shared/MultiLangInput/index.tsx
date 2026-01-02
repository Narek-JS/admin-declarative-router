import { useTranslation } from "react-i18next";
import { Input, Form } from "antd";

type Props = {
  name: string;
  label?: string;
  required?: boolean;
  isTextArea?: boolean;
};

const languages = [
  { key: "en", label: "en" },
  { key: "hy", label: "hy" },
];

const MultiLangInput: React.FC<Props> = ({
  name,
  label = "",
  required = false,
  isTextArea = false,
}) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      {languages.map(({ key }) => (
        <Form.Item
          key={key}
          name={[name, key]}
          label={`${label} (${key})`}
          rules={
            required
              ? [{ required: true, message: t("form:field_is_required") }]
              : []
          }
        >
          {isTextArea ? (
            <Input.TextArea placeholder={label} variant="filled" />
          ) : (
            <Input placeholder={label} variant="filled" />
          )}
        </Form.Item>
      ))}
    </div>
  );
};

export { MultiLangInput };
