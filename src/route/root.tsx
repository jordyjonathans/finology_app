import Error404 from "@pages/Error/Error404.tsx";
import FrameHome from "@pages/Frame/index.ts";
import Main from "@pages/Main/index.ts";
import { IRouter } from "components/routerView.tsx";

const Routers: IRouter[] = [
  {
    path: "/home",
    key: "home",
    component: <FrameHome />,
  },
  {
    path: "/",
    key: "index",
    component: <FrameHome />,
    children: [
      {
        index: true,
        key: "main",
        component: <Main />,
      },
      {
        path: "*",
        key: "error_404",
        component: <Error404 />,
      },
    ],
  },
];

export default Routers;
