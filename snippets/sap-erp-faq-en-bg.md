# SAP / ERP FAQ answer: find and replace

Apply in `index.html` (English) and `bg/index.html` (Bulgarian). Each page carries the answer twice: once in the visible FAQ and once in the JSON-LD `FAQPage` block in `<head>`. Replace both.

## English (`index.html`)

Find (appears twice):

```
There is no ready-made SAP connector. Lists and reports export to CSV, so your team can move data into other systems.
```

Replace with:

```
Ready-made SAP and ERP connectors are in development. Today an API key can be issued for read-only JSON access to the V3 and Orders data, so your ERP can sync what it needs. Lists and reports also export to CSV.
```

Optional: rename the question from `Does it connect to SAP?` to `Does it connect to SAP and other ERP systems?` in both places.

## Bulgarian (`bg/index.html`)

Find the answer to the SAP question (search for `SAP`) in the visible FAQ and in the JSON-LD block, and replace it with:

```
Готови конектори за SAP и други ERP системи са в процес на разработка. Още сега може да се издаде API ключ за достъп само за четене в JSON формат до данните на V3 и Orders, така че вашата ERP система да синхронизира нужното. Списъците и отчетите се експортират и в CSV.
```
