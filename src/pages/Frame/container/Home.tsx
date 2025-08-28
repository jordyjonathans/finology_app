import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import "@pages/Frame/component/home.css";
import FrameHeaderUI from "@pages/Frame/component/HeaderUI.tsx";
import FrameFooterUI from "@pages/Frame/component/FooterUI.tsx";

const homeConfig = {
  footerText: "Finology Test 2025 by Jordy",
};

const FrameHome: React.FC = () => {
  return (
    <Layout>
      <FrameHeaderUI />
      <Layout>
        <Layout className="admin-main">
          <Layout.Content className="admin-content">
            <Outlet />
          </Layout.Content>
          <FrameFooterUI text={homeConfig.footerText} />
        </Layout>
      </Layout>
    </Layout>
  );
};

export default FrameHome;
