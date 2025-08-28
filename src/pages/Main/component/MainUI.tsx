import {
  dismissLoading,
  GlobalDialogTypes,
  showGlobalDialog,
  showLoading,
} from "@redux/slices/globaDialogSlice.ts";
import { UserData, UserDataColumn } from "@services/userHelper.ts";
import { delay } from "@utils/helper.ts";
import { useRedux } from "@utils/hooks/redux.ts";
import { Card, Col, Row, Space, Table, Input, Select, Button } from "antd";
import { BaseOptionType } from "antd/es/select/index.js";

interface MainUIProps {
  userList: Nullable<UserData[]>;
  isLoading: boolean;
  searchText: string;
  selectedCompany: string;
  selectedCity: string;
  onHandleSearchTextChange: (value: string) => void;
  onHandleCompanyChange: (value: string) => void;
  onHandleCityChange: (value: string) => void;
  companyOptions?: BaseOptionType[];
  cityOptions?: BaseOptionType[];
}

const cardStyle: React.CSSProperties = {
  marginBottom: 16,
};

const MainUI: React.FC<MainUIProps> = (props) => {
  const [, dispatch] = useRedux(() => {});
  return (
    <div style={{ padding: "20px" }}>
      <div className="panel-body">
        <Row gutter={[24, 24]} justify="center">
          <Col flex="auto">
            <Card
              title={
                <Space
                  direction="vertical"
                  style={{ width: "100%" }}
                  size="large"
                >
                  <div
                    style={{
                      fontSize: "18px",
                      fontWeight: "600",
                      color: "#1f1f1f",
                    }}
                  >
                    Users List
                  </div>
                  <div style={{ paddingBottom: "8px" }}>
                    <Space size="middle">
                      <Input.Search
                        placeholder="Search by username or email..."
                        allowClear
                        value={props.searchText}
                        onChange={(e) =>
                          props.onHandleSearchTextChange(e.target.value)
                        }
                        style={{ width: 300 }}
                        size="large"
                      />
                      <Select
                        placeholder="Filter by company"
                        allowClear
                        value={props.selectedCompany || ""}
                        onChange={props.onHandleCompanyChange}
                        style={{ width: 200 }}
                        options={props.companyOptions}
                        size="large"
                      />
                      <Select
                        placeholder="Filter by city"
                        allowClear
                        value={props.selectedCity || ""}
                        onChange={props.onHandleCityChange}
                        style={{ width: 200 }}
                        options={props.cityOptions}
                        size="large"
                      />
                      <Button
                        onClick={async () => {
                          dispatch(
                            showGlobalDialog({
                              type: GlobalDialogTypes.Confirmation,
                              message: "Try Confirmation",
                              buttonPositiveText: "Confirm",
                              onButtonPositivePress: () => {},
                            })
                          );
                          dispatch(
                            showGlobalDialog({
                              type: GlobalDialogTypes.Success,
                              message: "Try Success",
                              onButtonPositivePress: () => {},
                            })
                          );
                          dispatch(
                            showGlobalDialog({
                              type: GlobalDialogTypes.Error,
                              message: "Try Error",
                              onButtonPositivePress: () => {},
                            })
                          );
                        }}
                      >
                        Try Popups
                      </Button>
                      <Button
                        onClick={async () => {
                          dispatch(showLoading());
                          await delay(5000);
                          dispatch(dismissLoading());
                        }}
                      >
                        Try Loading (5s)
                      </Button>
                    </Space>
                  </div>
                </Space>
              }
              style={cardStyle}
            >
              <Table
                rowKey={"id"}
                dataSource={props.userList || []}
                columns={UserDataColumn}
                pagination={false}
                scroll={{ x: "max-content" }}
                loading={props.isLoading}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default MainUI;
