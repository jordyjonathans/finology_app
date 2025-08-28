export enum ModuleKeys {
  MAIN = "MAIN",
}

export const SubModuleKeys = {
  MAIN: {
    USER: "USER",
  },
};

export const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
