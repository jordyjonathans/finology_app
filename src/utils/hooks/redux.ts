import { useMemo } from "react";

import { useDispatch, TypedUseSelectorHook, useSelector } from "react-redux";

import { AppDispatch, RootState } from "@redux/store.ts";
import { default as isEqual } from "fast-deep-equal";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
const useAppDispatch: () => AppDispatch = useDispatch;
const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useRedux = <Selected = unknown>(
  selectorFn: (state: RootState) => Selected
): [selector: typeof selector, dispatch: AppDispatch] => {
  const dispatch = useAppDispatch();
  const selector = useAppSelector(selectorFn, {
    equalityFn: isEqual,
  });

  return useMemo(() => [{ ...selector }, dispatch], [dispatch, selector]);
};
