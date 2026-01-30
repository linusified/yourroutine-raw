import { AppDispatch, RootState } from "$/store/slice";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
// export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
export const useAppDispatch: () => AppDispatch = useDispatch;