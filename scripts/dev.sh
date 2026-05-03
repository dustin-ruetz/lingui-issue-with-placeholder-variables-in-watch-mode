#!/bin/bash

set -o errexit
set -o nounset
set -o pipefail
set -o xtrace

# Initial extraction and compilation of messages ensures that all user-facing
# strings are available and up-to-date prior to building the application.
pnpm messages
# Use subshells to enable automatic extraction and compilation of messages on
# file save when in `watch` mode during local development.
(pnpm messages:extract --debounce 500 --watch) &
(pnpm messages:compile --debounce 1000 --watch) &
# Kill the above child processes when the script is terminated.
trap "pkill -P $$" EXIT INT

webpack serve --mode development
