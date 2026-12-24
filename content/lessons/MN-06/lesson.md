# Keep simple books

This is general education, not legal or tax advice. Rules change and differ by state; check the official pages linked below. Good bookkeeping does not require expensive software or an accounting degree. Under [IRS FS-2022-38](https://www.irs.gov/newsroom/know-the-difference-between-a-hobby-and-a-business), keeping complete and accurate books is one of the factors that shows you run a business rather than a hobby, and per [IRS IR-2025-107](https://irs.gov/newsroom/irs-issues-faqs-on-form-1099-k-threshold-under-the-one-big-beautiful-bill-dollar-limit-reverts-to-20000), your own records must capture all taxable income whether or not you receive a 1099-K. In this lesson, you will build a free offline spreadsheet ledger, organize receipts, and set up a short monthly routine.

## Set up your spreadsheet ledger

An offline spreadsheet such as **LibreOffice Calc** costs **$0**, works without an internet connection, and keeps your records under your control.

Create one sheet for the year with these nine columns:

1. **Date**: `YYYY-MM-DD` so rows sort cleanly.
2. **Description**: short plain note of what happened.
3. **Payer/Payee**: who paid you or who you paid.
4. **Category**: one consistent label from your category list.
5. **Income**: dollar amount received (leave blank for expenses).
6. **Expense**: dollar amount spent (leave blank for income).
7. **Platform/Account**: bank account, PayPal, Stripe, or platform name.
8. **Receipt file**: exact filename of the saved receipt or invoice.
9. **Notes**: business purpose (especially for mixed-use items).

If you prefer an online accounting app, **Wave's free Starter plan** is described in 2026 third-party reviews (such as [TechRepublic](https://www.techrepublic.com/article/wave-accounting-review/), not Wave's own pricing page) as offering unlimited invoices, estimates, manual bookkeeping records, and basic reports (income statement and balance sheet) for $0, while automatic bank imports, automated payment reminders, and removing Wave branding require the paid Pro plan (listed at $19/month in 2026 reviews, $16 in older reviews), and card payments cost about 2.9% + $0.60 each. Verify current features and prices on Wave's own site before signing up.

![Diagram of the 9-column creator spreadsheet ledger layout and monthly summary formulas](media/ledger-layout.svg)

## Use consistent income and expense categories

Using the same category names every month makes tax prep fast and lets you total each group with a single `SUMIFS` formula.

**Income categories:**

- `Ad revenue` (YouTube AdSense, Twitch ads)
- `Subs/Memberships` (Twitch subs, YouTube memberships, Patreon, Ko-fi memberships)
- `Tips/Donations` (Ko-fi donations, Super Chat, Super Thanks)
- `Sponsorship` (brand deals)
- `Affiliate` (tracked link commissions)
- `Merch` (print-on-demand or store sales)
- `Digital products` (templates, guides, overlays)

**Expense categories:**

- `Equipment` (camera, mic, lights — business-use share)
- `Software` (editing, streaming, or cloud tools)
- `Internet/Phone` (documented business-use share only)
- `Props/Supplies` (items used only for content)
- `Platform fees` (payment processing or platform cuts)
- `Contractors` (editors, thumbnail designers)
- `Travel/Mileage` (business travel)
- `Education` (courses or books for your creator work)

Note: per the [IRS simplified home office page](https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction), the regular home-office method requires full actual expense records, while the simplified method needs fewer records.

## Try a sample month in CSV

Here is a complete sample month you can paste directly into a spreadsheet (save it as `creator-ledger-sample.csv` and open it in LibreOffice Calc):

```csv
Date,Description,Payer/Payee,Category,Income,Expense,Platform/Account,Receipt file,Notes
2026-11-05,Monthly YouTube payout,Google AdSense,Ad revenue,85.40,,Checking,2026-11-05_adsense_85.40.pdf,October watch page ads
2026-11-10,USB microphone for desk,ExampleAudio,Equipment,,79.99,Checking,2026-11-10_exampleaudio_79.99.pdf,100% channel use
2026-11-12,Twitch creator payout,Twitch,Subs/Memberships,62.10,,Checking,2026-11-12_twitch_62.10.pdf,Subs and ads payout
2026-11-15,Video editor monthly plan,ExampleEdit,Software,,14.99,Checking,2026-11-15_exampleedit_14.99.pdf,Channel editing
2026-11-18,60-sec video integration,ExampleBrand,Sponsorship,150.00,,Checking,2026-11-18_examplebrand_150.00.pdf,Invoice #101 net 30
2026-11-22,Gear affiliate payout,ExampleStore,Affiliate,23.75,,PayPal,2026-11-22_examplestore_23.75.pdf,Description links
2026-11-22,PayPal transfer fee,PayPal,Platform fees,,4.50,PayPal,2026-11-22_paypal_4.50.pdf,Payout processing fee
```

Check the totals for this sample month:

1. **Total Income**: $85.40 + $62.10 + $150.00 + $23.75 = **$321.25**.
2. **Total Expenses**: $79.99 + $14.99 + $4.50 = **$99.48**.
3. **Net Profit**: $321.25 - $99.48 = **$221.77**.

## Save receipts and run a monthly routine

Receipts back up every deduction in your ledger. Keep them simple so you never fall behind:

1. **One folder per year**: create a folder such as `2026-Receipts` next to your spreadsheet and back it up.
2. **Consistent filenames**: name every receipt or payout statement `YYYY-MM-DD_vendor_amount.pdf` (for example, `2026-11-10_exampleaudio_79.99.pdf`).
3. **Write down business purpose**: for mixed-use purchases (like a phone or internet bill), note the business-use percentage in the `Notes` column.
4. **Separate checking account (practice tip)**: using a dedicated checking account for creator payouts and expenses makes your ledger match bank statements cleanly. This is a practical habit, not a legal requirement.
5. **Set money aside for taxes**: there is no single official set-aside percentage that fits every creator. Estimate your own percentage using the **MN-05** method (15.3% SE tax plus your expected federal and state income tax brackets, or IRS Form 1040-ES / a tax professional). As an **illustrative placeholder** at 25%, on **$221.77** net profit you would move `$221.77 x 0.25 = $55.44` into a separate savings **tax bucket**.

**How long to keep records** ([IRS: How long should I keep records?](https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records)): generally **3 years** after you file. Keep them **6 years** if you left out income worth more than 25% of the gross income on your return, **7 years** if you claim a bad debt or worthless securities loss, and **indefinitely** if you did not file or filed a fraudulent return. Employment tax records need at least **4 years**.

![Four-step monthly bookkeeping routine: log transactions, save receipts, check net profit, move tax bucket](media/monthly-bookkeeping-routine.svg)

## Common mistakes

- **Doing all your bookkeeping in April**: reconstructing 12 months of payouts and receipts takes hours and leads to missed expenses.
- **Skipping small payouts because no 1099 arrived**: every dollar of creator income belongs in your ledger.
- **Saving receipts as `invoice.pdf` or `scan1.jpg`**: undated filenames are impossible to match to your ledger later.
- **Guessing a random tax percentage forever**: a 25% or 30% rule of thumb is only a placeholder; recalculate with the MN-05 method or a tax pro as your profit grows.
- **Signing up for paid bookkeeping tools too early**: a free offline spreadsheet handles early creator volume with $0 recurring cost.

## Try it

Build your working ledger in 15 minutes for $0.

1. Open LibreOffice Calc (or any free spreadsheet app) and create the 9 columns listed in Step 1.
2. Copy the 7 sample CSV rows from Step 3 into your sheet and add `SUM` formulas for Income (`$321.25`), Expense (`$99.48`), and Net Profit (`$221.77`).
3. Add a small summary block below your ledger using `SUMIFS` to total each income and expense category.
4. Create a `2026-Receipts` folder on your computer and rename one real or sample invoice using `YYYY-MM-DD_vendor_amount.pdf`.
5. Put a 15-minute repeating reminder on the last day of each month to update your ledger, check net profit, and move your estimated tax set-aside.
