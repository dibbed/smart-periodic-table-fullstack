# Start here: Smart Periodic Table

## Who this is for

Persian-speaking chemistry learners, teachers and developers interested in visual educational interfaces.

## Three practical use cases

1. Find an element by symbol or name, and compare properties of two elements.
2. Explore the illustrative shell model and temperature slider with scientific limitations in mind.
3. Practice factual questions or inspect the full-stack implementation using the same React UI.

## First experience

Open the [public static demo](https://dibbed.github.io/smart-periodic-table-fullstack/) in a browser. No installation or database server is needed. The [source quickstart](../README.md#quickstart) describes the separate Express/SQLite runtime.

### Find gold with the keyboard

1. Press `/` to focus the search field (جستجوی عنصر). Type `79`, the atomic number of gold.
2. Press Tab until the **Au** suggestion has focus, then Enter. Look for **Gold** and **79** in the details.
3. To browse all elements again, return to the search field and clear it. On a narrow screen, scroll horizontally inside the table to see more columns.

At 390 px in Chrome, choosing gold updated the details but left its cell outside the visible part of the grid. Check the details to confirm your selection.

### یافتن طلا با صفحه‌کلید

1. کلید `/` را بزنید تا کادر جستجوی عنصر فعال شود. عدد اتمی طلا یعنی `79` را وارد کنید.
2. با کلید Tab به پیشنهاد **Au** بروید و Enter را بزنید. در بخش جزئیات، نام **Gold** و عدد **79** را بررسی کنید.
3. برای نمایش دوبارهٔ همهٔ عناصر، کادر جستجو را خالی کنید. در صفحه‌های کوچک، برای دیدن ستون‌های دیگر داخل جدول به صورت افقی پیمایش کنید.

در مرورگر Chrome با عرض ۳۹۰ پیکسل، جزئیات طلا نمایش داده شد ولی خانهٔ آن در بخش قابل مشاهدهٔ جدول نبود. برای تأیید انتخاب، جزئیات را بررسی کنید.

## Where it fits

Use authoritative chemistry references for numerical properties. This project supplies interactive educational presentation, not a validated quantum or thermodynamic simulator; unknown and predicted properties are explicitly limited.

| Reference project | Scope stated in its documentation |
| --- | --- |
| [IUPAC periodic table](https://iupac.org/what-we-do/periodic-table-of-elements/) | Reference source for recognized elements and nomenclature |
| [Smart Periodic Table](../README.md) | Persian educational interface and schematic interactions |

Documentation-based comparison, reviewed 2026-12-07; no comparative latency, quality or security tests were run.

## Inspectable evidence

[Live desktop screenshot](media/live-desktop.png), [mobile screenshot](media/live-mobile.png), [data and scientific limits](DATA_AND_SCIENCE.md), [browser tests](../tests/browser/app.spec.cjs).

## Feedback

[Report installation friction or a reproducible issue](https://github.com/dibbed/smart-periodic-table-fullstack/issues/new/choose). Include OS, version, minimal reproduction and expected versus actual behavior. Never include API keys, personal data or production backups.
