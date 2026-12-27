# When a statement is a snapshot

A fund statement says you own 12 units. Next month it says 14. Adding the two rows gives you 26 units. That small example explains the biggest decision in FolioPeak’s importer.

## Start with the meaning of a row

A purchase describes a change. A statement describes a position at a point in time. Both have dates and amounts, so it’s tempting to load them into one list and sum the column. Instead, I let a statement replace the known balance for that holding on its effective date.

A chart can now carry 12 units through January and switch to 14 in February. It still cannot tell us exactly when the extra units arrived. I leave that gap in the history.

## Give the user a chance to disagree

Before writing anything, the importer checks totals and separates exact matches from conflicting snapshots. Two different balances for the same holding on the same day deserve a closer look.

The preview also makes a limitation visible. A hand-entered asset may use a completely different name from the statement. I would rather have someone reconcile that pair than guess that two similar names refer to one holding.

## Make approval reversible

Approval writes the batch in one transaction. Keeping a batch identifier makes undo practical. If a file turns out to cover the wrong account, the user can identify which entries came from it without opening the original PDF again.
