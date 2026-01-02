import { UPLOAD_URL } from "constants/urls";

const formatUploadFieldValue = (filenames: string | Array<string>) => {
  const files = Array.isArray(filenames) ? filenames : [filenames];

  return files.map((fileName) => ({
    uid: fileName,
    name: fileName,
    status: "done",
    url: `${UPLOAD_URL}/${fileName}`,
    response: {
      status: "SUCCESS",
      data: { image: [fileName] },
    },
  }));
};

export { formatUploadFieldValue };
