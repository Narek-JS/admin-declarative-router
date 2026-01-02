import { Button, Card, Switch, Typography } from "antd";
import type { ReactNode } from "react";

interface IPageLayout {
  onVisibilityChange?: (checked: boolean) => void;
  visibilityExtra?: Array<ReactNode>;
  visibilityChecked?: boolean;
  onClickButton?: () => void;
  children?: React.ReactNode;
  extra?: Array<ReactNode>;
  visibilityText?: string;
  buttonTitle?: string;
  title?: ReactNode;
}

const PageLayout: React.FC<IPageLayout> = ({
  onVisibilityChange,
  visibilityChecked,
  visibilityExtra,
  visibilityText,
  onClickButton,
  buttonTitle,
  children,
  title,
  extra,
}) => (
  <div className="flex flex-col gap-4 w-full h-full relative">
    <div className="flex flex-col w-full gap-4">
      {/* First row. Optional (Title, extra elements, add button) */}

      <div className="flex justify-between items-center w-full">
        {/* Page Title */}
        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-center gap-3">
            {title &&
              (typeof title === "string" ? (
                <Typography.Title style={{ fontSize: 24 }} className=" !mb-0">
                  {title}
                </Typography.Title>
              ) : (
                <div className="flex">{title}</div>
              ))}
          </div>
        </div>

        {/* print extra elements in first row if there is no add button */}
        {!buttonTitle && extra && (
          <div className="flex flex-1 flex-col gap-1">
            <div className="flex flex-wrap justify-end items-center gap-3">
              {extra.map((item, idx) => (
                <div key={idx}>{item}</div>
              ))}
            </div>
          </div>
        )}

        {/* Add button */}
        {buttonTitle && (
          <Button onClick={() => onClickButton?.()} type="primary" size="large">
            {buttonTitle}
          </Button>
        )}
      </div>

      {/* Print Extra under row if there is add button */}
      {buttonTitle && extra && (
        <div className="flex flex-wrap justify-end items-center gap-3">
          {extra.map((item, idx) => (
            <div key={idx}>{item}</div>
          ))}
        </div>
      )}
    </div>

    {/* Main content */}
    {visibilityText ? (
      <div className="flex w-full items-start gap-7">
        <Card
          style={{ boxShadow: "1px 2px 44px rgba(143, 143, 143, 0.1)" }}
          variant="borderless"
          className="!flex-1 overflow-auto"
        >
          {children}
        </Card>
        <Card
          style={{ boxShadow: "1px 2px 44px rgba(143, 143, 143, 0.1)" }}
          variant="borderless"
        >
          <div className="flex items-center justify-between gap-10">
            <span className="text-[16px] font-medium">{visibilityText}</span>
            <Switch
              checked={visibilityChecked}
              onChange={(checked) => {
                console.log("checked --> ", checked);
                onVisibilityChange?.(checked);
              }}
            />
          </div>
        </Card>
      </div>
    ) : visibilityExtra ? (
      <div className="flex w-full items-start gap-7">
        <Card
          style={{ boxShadow: "1px 2px 44px rgba(143, 143, 143, 0.1)" }}
          variant="borderless"
          className="!flex-1 overflow-auto"
        >
          {children}
        </Card>
        <Card
          style={{ boxShadow: "1px 2px 44px rgba(143, 143, 143, 0.1)" }}
          variant="borderless"
        >
          {visibilityExtra.map((item, idx) => (
            <div key={idx}>{item}</div>
          ))}
        </Card>
      </div>
    ) : (
      children
    )}
  </div>
);

export { PageLayout };
