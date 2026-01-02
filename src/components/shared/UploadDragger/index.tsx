import type { DraggerProps } from "antd/es/upload/Dragger";
import type { RcFile } from "antd/es/upload/interface";
import { getAuthToken } from "utils/authToken";
import { Upload } from "antd";

const UploadDragger: React.FC<DraggerProps<RcFile>> = (props) => (
  <Upload.Dragger
    {...props}
    headers={{
      Authorization: `Bearer ${getAuthToken()}`,
      ...props.headers,
    }}
  />
);

export { UploadDragger };
