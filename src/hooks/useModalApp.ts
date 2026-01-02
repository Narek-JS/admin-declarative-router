import type { HookAPI } from "antd/es/modal/useModal";
import type { ModalFuncProps } from "antd";

import { useTranslation } from "react-i18next";
import { useCallback } from "react";
import { App } from "antd";

type Action = "create" | "update";

type Notify = (action: Action, options?: ModalFuncProps) => void;
type ReturnT = { modal: HookAPI; notifySuccess: Notify };

const useModalApp = (): ReturnT => {
  const { t } = useTranslation();
  const { modal } = App.useApp();

  const notifySuccess = useCallback<Notify>(
    (action, options) => {
      modal.success({
        title: t("common:success"),
        content: t(`common:${action}_success`),
        ...options,
      });
    },
    [modal, t]
  );

  return { modal, notifySuccess };
};

export { useModalApp };
