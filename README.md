# Sales sheet to insights

Upload a sales sheet and see who your best customers are, who is slipping away and three things to do next.

**Try it live:** [sales-sheet-insights.vercel.app](https://sales-sheet-insights.vercel.app)

## The business question

Most small businesses keep a list of sales, but the list doesn't say who to call this week. This tool answers three questions:

1. Which customers bring in most of the money?
2. Who used to buy often and has gone quiet?
3. What should the owner do first?

## What you get

- **The main finding**, such as "17 of your 84 customers bring in 72% of sales"
- **Three next steps**, each with names or numbers from the sheet
- **Sales for each month**, week or year, depending on how long the sheet covers
- **Customer groups:** Champions, Loyal, New, At-Risk and Lost
- **Best customers and best sellers**, with a button to copy any group's names

It opens with a made-up spice shop, so you can try it without a file.

## How it works

The groups use RFM, a common way to sort customers by three facts: how **r**ecently they bought, how **f**requently they buy and how much **m**oney they spent.

| Group | Rule |
|---|---|
| Champions | Recent, 3 or more orders, and in the top quarter by spend |
| Loyal | Recent, 2 or more orders |
| New | Recent, 1 order |
| At-Risk | Quiet for longer than the late limit |
| Lost | Quiet for longer than twice the late limit |

**The late limit fits each business.** For every repeat customer, the tool takes the average wait between purchases. The middle value across those customers is the usual wait. Twice that, rounded up to the next 5 days, is late. A cafe supplier and a furniture shop get different limits, and the owner can type their own.

**What a step could bring** is each customer's average order, added up and divided by how many are expected to say yes. The starting guess is 1 in 5, and it can be changed.

## What I would tell the sample shop

1. Call Paper Boat Cafe and The Lunch Room first. They are the biggest of the 13 customers slipping away.
2. Find out why Tea masala fell 74% in the last 90 days.
3. Message the 12 new customers before their first order goes cold.

## Your data

The sheet is read in your browser and is not uploaded. When the site is hosted with the included `vercel.json`, the browser also blocks the page from sending data anywhere.

It reads `.csv`, `.tsv` and `.xlsx`. Rows it can't use are counted and listed, never dropped silently.

## Limits

- It shows what happened, not why.
- It doesn't know about profit, only sales.
- Two customers with the same name are treated as one.
- Older `.xls` files and files with a password need to be saved as `.xlsx` or `.csv` first.

## How it was made

Built with AI tools, which wrote the code. It is plain HTML, CSS and JavaScript with no libraries. The formulas are all in `calc.js`.

- Try it on your computer: open `index.html`
- Check the sums: `node --test tests/*.js`
- Make the sample again: `node sample/make-sample.js`

The sample is made up. No real shop or customer is in it.
