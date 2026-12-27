# From wavelets to backend systems

An ECG trace looks very different from a spreadsheet of bond payments. Both projects gave me a reason to think carefully about which details survive when data changes shape.

## A signal at several scales

In electrical engineering I used wavelets to decompose ECG signals. Statistics from a short, fast-changing component can tell a different story from the same statistics taken across the whole recording. The representation determines what the next step can see.

## A ledger over time

When I work on an importer, I have a similar choice. Saving just the latest balance makes a dashboard easy to build. It also removes the history I need to explain what changed last month.

That is why I keep coming back to dated snapshots and the identity of the original batch. When a total surprises me, I want to follow the path back to the input that changed it.
