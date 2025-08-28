import {
  dismissGlobalDialog,
  GlobalDialogTypes,
} from "@redux/slices/globaDialogSlice.ts";
import { useRedux } from "@utils/hooks/redux.ts";
import { Modal, Button } from "antd";
import { memo, useCallback, useEffect, useMemo } from "react";
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";

const GlobalDialog: React.FC = () => {
  const [
    {
      buttonNeutralText,
      buttonPositiveText,
      type,
      message,
      onButtonNeutralPress,
      onButtonPositivePress,
      show,
    },
    dispatch,
  ] = useRedux((state) => state.GlobalDialog);

  useEffect(() => {
    if (show && !!type) {
      switch (type) {
        case GlobalDialogTypes.Confirmation:
        case GlobalDialogTypes.Error:
        case GlobalDialogTypes.Info:
        case GlobalDialogTypes.Success:
          if (!message) dispatch(dismissGlobalDialog());
          break;
        default:
          break;
      }
    }
  }, [dispatch, message, show, type]);

  const handleOnButtonNeutralPress = useCallback(() => {
    onButtonNeutralPress?.();

    dispatch(dismissGlobalDialog());
  }, [dispatch, onButtonNeutralPress]);

  const handleOnButtonPositivePress = useCallback(() => {
    onButtonPositivePress?.();

    dispatch(dismissGlobalDialog());
  }, [dispatch, onButtonPositivePress]);

  const buttonNeutral = useMemo(() => {
    switch (type) {
      case GlobalDialogTypes.Confirmation:
        return (
          <Button onClick={() => handleOnButtonNeutralPress()}>
            {buttonNeutralText || "Cancel"}
          </Button>
        );
      default:
        return undefined;
    }
  }, [buttonNeutralText, handleOnButtonNeutralPress, type]);

  const buttonPositive = useMemo(
    () => (
      <Button onClick={() => handleOnButtonPositivePress()}>
        {buttonPositiveText || "OK"}
      </Button>
    ),
    [buttonPositiveText, handleOnButtonPositivePress]
  );

  const icon = useMemo(() => {
    switch (type) {
      case GlobalDialogTypes.Success:
        return {
          icon: <CheckCircleOutlined style={{ color: "#52c41a" }} />,
          color: "#52c41a",
          title: "Success",
        };
      case GlobalDialogTypes.Error:
        return {
          icon: <CloseCircleOutlined style={{ color: "#ff4d4f" }} />,
          color: "#ff4d4f",
          title: "Error",
        };
      case GlobalDialogTypes.Info:
      case GlobalDialogTypes.Confirmation:
        return {
          icon: <InfoCircleOutlined style={{ color: "#1890ff" }} />,
          color: "#1890ff",
          title:
            type === GlobalDialogTypes.Info ? "Information" : "Confirmation",
        };
      default:
        return { icon: null, color: "#000" };
    }
  }, [type]);

  return type === GlobalDialogTypes.Loading ? (
    <Modal
      open={!!(show && !!type)}
      closeIcon={false}
      maskClosable={false}
      centered
      footer={null}
      width={260}
      wrapClassName="modal-loading"
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: 24,
          backgroundColor: "transparent",
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 16, color: "#1f1f1f" }}>
          Loading...
        </span>
      </div>
    </Modal>
  ) : (
    <Modal
      open={!!(show && !!type)}
      closeIcon={false}
      maskClosable={false}
      centered
      width={480}
      title={
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "grid",
              placeItems: "center",
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: `${icon.color}1A`,
            }}
          >
            {icon.icon}
          </div>
          <span style={{ fontWeight: 600, fontSize: 16, color: "#1f1f1f" }}>
            {icon.title}
          </span>
        </div>
      }
      footer={
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          {buttonNeutral}
          <span
            style={{
              filter: icon.color === "#ff4d4f" ? "saturate(1.2)" : "none",
            }}
          >
            {buttonPositive}
          </span>
        </div>
      }
    >
      <div
        style={{
          display: "flex",
          padding: "8px 4px",
        }}
      >
        <span>{message}</span>
      </div>
    </Modal>
  );
};

export default memo(GlobalDialog);
