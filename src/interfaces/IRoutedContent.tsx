import type { Dispatch, SetStateAction } from "react";

export default interface IRoutedContent {
	changeCurrentSection: Dispatch<SetStateAction<number>>;
}