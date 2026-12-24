#!/bin/sh
# This scripts loops through src/talks/{date} and builds each talk on each directory

set -eu

# Change cwd to project root
cd "$(dirname "$0")/../.."

# Filter directories that match src/talks/YYYY-MM-DD
DIRS=$(find src/talks -mindepth 1 -maxdepth 1 -type d | grep -E 'src/talks/[0-9]{4}-[0-9]{2}-[0-9]{2}')

echo "Buidling talks..."

# Loop through directories
for DIR in $DIRS; do
  echo "Processing: $DIR"

  # Extract date from directory
  DATE=$(echo "$DIR" | grep -Eo '[0-9]{4}-[0-9]{2}-[0-9]{2}')

  # Build talk, retrying because the PDF export is flaky
  TRIES=0
  until pnpm exec slidev build --base "/talks/$DATE/" --out "../../../dist/talks/$DATE" "src/talks/$DATE/slides.md"; do
    TRIES=$((TRIES + 1))
    [ "$TRIES" -lt 10 ] || exit 1
  done
done

echo "Done!"
