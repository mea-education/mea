# Database scripts

Run these in the Supabase SQL Editor, in order, once each. Nothing in the website runs them.

| File | What it does |
| --- | --- |
| `01_remove_login_tables.sql` | Deletes the old `members` and `checklist_ticks` tables |
| `02_create_tables.sql` | Creates `universities`, `programs`, `university_programs` and `leads`, with access rules |
| `03_starting_data.sql` | Adds 23 programs and 43 universities. Safe to run again |
| `04_require_lead_fields.sql` | Makes phone, country and study level required for new leads. Safe to run again |

After running them, new leads appear in **Table Editor > leads**. Change a lead's `status` to
`contacted` or `closed` as you follow up.

To add or change universities and programs later, edit them in the Table Editor. The website
shows changes within a few minutes. Set `published` to false to hide a row.
