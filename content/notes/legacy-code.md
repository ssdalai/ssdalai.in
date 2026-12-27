# My first hour in a legacy codebase

A small order-management app makes a surprisingly good reading exercise. Start with a ticket about the quantity of a product. Where would you look first?

## Follow a single order

I start at the route that receives the order. I write down the fields it reads and where the result goes. In a project like ShopLedger, it’s worth opening the products and reports routes next. Both may depend on a choice made much earlier in the flow.

## Capture a tiny example

Take a product with ten units in stock. Place an order for three. Check the saved order, the remaining quantity and the report. Then repeat with an invalid product.

The second case is where I look for partial writes. Did the order appear even though the stock update failed? A reproducible example makes a much better starting point for a fix than a broad rewrite of the route.

## Leave a map

I keep the example with the test. The next person can see why the route and the report need to agree, even if the original ticket has disappeared.
