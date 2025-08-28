import { Dropdown, Layout, Space, MenuProps } from "antd";
import { UserOutlined } from "@ant-design/icons";
import imageLogo from "@assets/imageLogo.svg";

const FrameHeaderUI = () => {
  const menuItems: MenuProps["items"] = [];

  return (
    <Layout.Header className="admin-header">
      <div className="admin-header-nav">
        <div className="admin-header-left">
          <div className="admin-header-logo">
            <a href="/" className="logo-link">
              <img src={imageLogo} alt="Finology Logo" />
            </a>
          </div>
        </div>
        <div className="admin-header-right">
          <Dropdown menu={{ items: menuItems }}>
            <span className="admin-header-action">
              <Space>
                <UserOutlined />
              </Space>
            </span>
          </Dropdown>
        </div>
      </div>
    </Layout.Header>
  );
};

export default FrameHeaderUI;
