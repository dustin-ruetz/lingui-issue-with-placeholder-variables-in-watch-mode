import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";

import { PlaceholderAsProperty } from "./components/PlaceholderAsProperty.tsx";
import { PlaceholderAsVariable } from "./components/PlaceholderAsVariable.tsx";

export const App = () => {
	return (
		<I18nProvider i18n={i18n}>
			<main>
				<p>
					<PlaceholderAsVariable todoItems={0} />
				</p>
				<p>
					<PlaceholderAsProperty todoItems={["one", "two", "three"]} />
				</p>
			</main>
		</I18nProvider>
	);
};
