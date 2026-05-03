import { Trans } from "@lingui/react/macro";

export const PlaceholderAsVariable = ({ todoItems }: { todoItems: number }) => (
	<Trans>You have {todoItems} item(s) left to do.</Trans>
);
