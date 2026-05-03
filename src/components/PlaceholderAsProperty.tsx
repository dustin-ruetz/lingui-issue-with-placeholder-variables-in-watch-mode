import { Trans } from "@lingui/react/macro";

export const PlaceholderAsProperty = ({
	todoItems,
}: {
	todoItems: string[];
}) => <Trans>You have {todoItems.length} item(s) left to do.</Trans>;
