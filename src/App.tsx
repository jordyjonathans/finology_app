import { persistor, store } from "@redux/store.ts";
import Routers from "@route/root.tsx";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@utils/request.ts";
import { ConfigProvider } from "antd";
import GlobalDialog from "components/globalDialog.tsx";
import RouterView from "components/routerView.tsx";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

function App() {
  return (
    <Provider store={store}>
      <ConfigProvider>
        <PersistGate persistor={persistor}>
          <QueryClientProvider client={queryClient}>
            <RouterView routers={Routers} />
            <GlobalDialog />
          </QueryClientProvider>
        </PersistGate>
      </ConfigProvider>
    </Provider>
  );
}

export default App;
