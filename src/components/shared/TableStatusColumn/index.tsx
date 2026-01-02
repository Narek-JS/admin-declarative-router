import { useTranslation } from "react-i18next";

export interface ITableStatusColumnProps {
  statusId: number | string;
  statuses: Record<string, { label: string; color: string }>;
}

const TableStatusColumn = ({ statusId, statuses }: ITableStatusColumnProps) => {
  const { t } = useTranslation();

  const status = statuses[statusId];

  return (
    <div className="flex items-center gap-2">
      <span
        className="w-2.5 h-2.5 rounded-full"
        style={{ backgroundColor: status.color }}
      ></span>
      <span className="text-sm font-medium text-gray-800">
        {t(`common:${status.label}`)}
      </span>
    </div>
  );
};

export { TableStatusColumn };
