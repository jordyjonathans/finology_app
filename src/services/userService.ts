import { UserData } from "@services/userHelper.ts";
import { ModuleKeys, SubModuleKeys } from "@utils/helper.ts";
import { useQuery } from "@utils/hooks/requestHooks.ts";
import { fetchData } from "@utils/request.ts";

export const useFetchUserList = () =>
  useQuery<UserData[]>(
    [ModuleKeys.MAIN, SubModuleKeys.MAIN.USER, "LIST"],
    async ({ signal }) =>
      fetchData<UserData[]>({
        uri: "users",
        signal,
        overrideError: false,
      })
  );
