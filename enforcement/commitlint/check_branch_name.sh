#!/bin/sh
# Check one branch name.
# Usage: check_branch_name.sh [name]
# An empty name is not a pull request. That name passes.
# A dependabot/* name passes. Dependabot chooses that name.
# ai, claude, codex, copilot and cursor are Conventional Branch 1.1.0 agent
# prefixes. agy and gemini are documented custom agent types (GIT-013). These
# seven are the agent prefixes that tools/sd_path_guard.py guards (SDR-030).

set -eu

if [ "$#" -gt 0 ]; then
  name=$1
else
  name=${GITHUB_HEAD_REF:-}
fi

if [ -z "${name}" ]; then
  exit 0
fi

case ${name} in
  dependabot/*)
    exit 0
    ;;
esac

pattern='^(feat|fix|chore|docs|release|hotfix|ai|claude|codex|copilot|cursor|agy|gemini|standards)/[a-z0-9]+([.-][a-z0-9]+)*$'

if printf '%s\n' "${name}" | grep -Eq -- "${pattern}"; then
  exit 0
fi

printf 'bad branch name: %s\n' "${name}" >&2
exit 1
