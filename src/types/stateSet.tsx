import type { Dispatch, SetStateAction } from "react";
export type stateSet<T> = [T, Dispatch<SetStateAction<T>>];
