# BestPrice 360º for Magento 2

| Magento | Module | Download |
|---|---|---|
| 2.4.6 – 2.4.9 and Mage-OS (PHP 8.1–8.5) | BestPrice_BestPriceAnalytics 1.1.1 | [magento_bestprice_bestpriceanalytics_2.x-1.1.1.zip](https://www.bestprice.gr/public/360-plugins/magento/2.x/magento_bestprice_bestpriceanalytics_2.x-1.1.1.zip) |

Requirements: Magento Open Source / Adobe Commerce 2.4.6 or later (or Mage-OS), PHP 8.1–8.5, and **Euro** as the store base currency. See the [changelog](#changelog) for what is new in `v1.1.1`.

---

## Installation

The module is installed from the server, with access to the store files and the Magento command line.

1. Download [magento_bestprice_bestpriceanalytics_2.x-1.1.1.zip](https://www.bestprice.gr/public/360-plugins/magento/2.x/magento_bestprice_bestpriceanalytics_2.x-1.1.1.zip). If you are upgrading, replace the files of the previous version in `app/code/BestPrice/BestPriceAnalytics`; your settings are kept.
2. In your Magento root folder create the folder `app/code/BestPrice/BestPriceAnalytics` and extract the contents of the zip into it, so that `registration.php` is at `app/code/BestPrice/BestPriceAnalytics/registration.php`.
3. From the Magento root folder run:

   ```sh
   bin/magento module:enable BestPrice_BestPriceAnalytics
   bin/magento setup:upgrade
   bin/magento cache:flush
   ```

   If your store runs in production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy` before `cache:flush`.
4. In the Magento admin go to **Stores >> Configuration >> BestPrice >> BestPrice 360º**, fill in the [settings](#settings) and click **Save Config**.

## Settings

| Setting | What to enter |
|---|---|
| Enabled | **Yes** |
| BestPrice 360º ID | Your BestPrice 360 key (e.g. `BP-XXXXX-XXXXXXXXXX`). You can find it [here](https://merchants.bestprice.gr/account/360). |
| Select Feed Id | The product field you use as the product ID in your BestPrice XML feed: Product ID or Product SKU (defaults to Product ID). It must be the same field as in the feed. |

If **Enabled** is **No**, or **BestPrice 360º ID** is empty, the tracking script is not added to your store and no orders are sent to BestPrice 360º.

---

## Lightweight quick-install via GTM or existing Skroutz Analytics (Magento 1, Magento 2 & Hyvä)

If you run **Magento 1**, a **Hyvä** storefront, or cannot deploy a Composer/PHP module right away, and your checkout success page **already** emits either:

- **Google Analytics 4 (`dataLayer`)** `purchase` ecommerce events (e.g. via GTM, Hyvä, WeltPixel, Mageplaza GTM), **or**
- **Skroutz Analytics** (`skroutz_analytics` / `sa`) `addOrder` + `addItem` calls

with product IDs matching your BestPrice XML feed, BestPrice 360 automatically reads the completed order from those signals once the base loader snippet is present:

1. Deploy the base BestPrice 360 snippet (replacing `BESTPRICE_360_KEY_HERE` with your key from [merchants.bestprice.gr/account/360](https://merchants.bestprice.gr/account/360)) on **all pages including the checkout success page** — via a **Google Tag Manager** Custom HTML tag (All Pages trigger) or **Magento Admin >> Content >> Design >> Configuration >> HTML Head / Footer**:

   ```html
   <script>
   (function (a, b, c, d, s) {a.__bp360 = c;a[c] = a[c] || function (){(a[c].q = a[c].q || []).push(arguments);};
   s = b.createElement('script'); s.async = true; s.src = d; s.charset = 'utf-8'; (b.body || b.head).appendChild(s);})
   (window, document, 'bp', 'https://360.bestprice.gr/360.js');

   bp('connect', 'BESTPRICE_360_KEY_HERE');
   </script>
   ```

2. **Magento 1 (RWD themes):** RWD defines a global `bp` object for responsive breakpoints. Use `bpa` instead of `bp` in the snippet above (see [Global `bp` variable conflict](../README.md#snippet)).
3. **Magento 2.4.7+ strict CSP:** If you install via GTM or admin scripts instead of the module, ensure `*.bestprice.gr` and `bestprice.gr` are allowed in your Content Security Policy (`script-src`, `connect-src`, `frame-src`, `img-src`, `style-src`).

> [!NOTE]
> For Magento 2 stores, the module above is still recommended when possible because it ships the CSP whitelist, explicit feed-ID selection, and direct payment-method reporting out of the box.

---

## Changelog

**1.1.1**

- Supports Magento 2.4.6 to 2.4.9 and Mage-OS, with PHP 8.1 to 8.5.
- Orders are recorded correctly also when a product name contains a line break or quotes (in 1.0.6 such orders could be lost).
- For configurable products, the variation that was bought is sent.
- Prices are sent after discounts, so the order total matches.
- Works with the strict Content Security Policy of the Magento 2.4.7+ checkout.

**1.1.0** — PHP 8.1–8.4, CSP whitelist, payment method reporting, default Feed Id setting.

**1.0.6** — Previous release.
