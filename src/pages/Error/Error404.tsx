import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";

const Error404 = () => {
  const navigate = useNavigate();
  return (
    <>
      <Result
        status="404"
        title="404"
        subTitle="Page Not Found！"
        extra={
          <Button
            type="primary"
            onClick={() => {
              navigate("/");
            }}
          >
            OK
          </Button>
        }
      />
    </>
  );
};

export default Error404;
