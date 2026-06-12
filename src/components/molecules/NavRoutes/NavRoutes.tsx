import { Route, Routes } from "react-router-dom";

import Foreword from "../../organisms/Foreword";
import GetStarted from "../../organisms/GetStarted";
import Synopsis from "../../organisms/Synopsis";

import type IRoutedContent from "../../../interfaces/IRoutedContent";

export default function NavRoutes(props: IRoutedContent) {
	const { changeCurrentSection } = props;

	return (
		<Routes>
			<Route
				path="/"
				element={
					<Synopsis changeCurrentSection={changeCurrentSection} />
				}
			/>
			<Route
				path="/get-started"
				element={
					<GetStarted changeCurrentSection={changeCurrentSection} />
				}
			/>
			<Route
				path="/foreword"
				element={
					<Foreword changeCurrentSection={changeCurrentSection} />
				}
			/>
		</Routes>
	);
}
