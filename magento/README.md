# BestPrice 360º for Magento 2

| Version | Magento | PHP | Download |
|---|---|---|---|
| 1.1.1 | 2.4.6 – 2.4.9, Mage-OS | 8.1 – 8.5 | [magento_bestprice_bestpriceanalytics_2.x-1.1.1.zip](https://www.bestprice.gr/public/360-plugins/magento/2.x/magento_bestprice_bestpriceanalytics_2.x-1.1.1.zip) |

Magento 1, an older Magento 2, or no access to the server? See [Install without the module](#install-without-the-module).

> [!IMPORTANT]
> **Upgrading from 1.0.x or 1.1.0?** Your settings are kept. For **configurable and grouped products** the module now sends the **variation that was bought**, not the parent product. Check that your BestPrice XML feed lists the variations with the same ID or SKU.

---

## Installation

Steps 2 and 3 need access to your server (SSH). If you don't have it, ask your developer or hosting provider.

1. Download the zip from the table above.
2. In your Magento root folder, create `app/code/BestPrice/BestPriceAnalytics` and extract the zip into it, so that `registration.php` is at `app/code/BestPrice/BestPriceAnalytics/registration.php`. When upgrading, replace the old files.
3. From the Magento root folder run:

   ```sh
   bin/magento module:enable BestPrice_BestPriceAnalytics
   bin/magento setup:upgrade
   bin/magento cache:flush
   ```

   In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy` before `cache:flush`.

## Settings

In the Magento admin go to **Stores > Configuration > BestPrice > BestPrice 360º**, fill in the settings and click **Save Config**. Use the scope switcher (top left) to set different values per website or store view.

If a field is greyed out, untick **Use system value** next to it.

Your store's **Base Currency** must be **Euro**: order amounts are sent in the base currency.

| Setting | What to enter |
|---|---|
| Enabled | **Yes** |
| BestPrice 360º ID | Your BestPrice 360 key (e.g. `BP-XXXXX-XXXXXXXXXX`), from [merchants.bestprice.gr/account/360](https://merchants.bestprice.gr/account/360). |
| Select Feed Id | Product ID or Product SKU: the same field you use as the product ID in your BestPrice XML feed (default: Product ID). For configurable and grouped products, the variation that was bought is sent. |

After saving, if Magento reports an invalid cache, go to **System > Cache Management** and click **Flush Magento Cache**.

If **Enabled** is **No** or the **BestPrice 360º ID** is empty, nothing is added to your store and no orders are sent.

## Check that it works

1. Open any page of your store, view the page source and search for `360.bestprice.gr/360.js`.
2. Place a test order and complete the checkout.
3. Check that the order appears in your account at [merchants.bestprice.gr](https://merchants.bestprice.gr).

## Troubleshooting

| Problem | What to check |
|---|---|
| The script is not in the page source | **Enabled** is **Yes** and the **BestPrice 360º ID** is set for this store view; flush the cache. |
| The script is there, but orders do not arrive | The payment method must return the customer to the Magento order success page. Errors are written to `var/log/system.log` (lines starting with `BestPrice 360º`). |
| Wrong products in BestPrice | **Select Feed Id** must match the product ID field of your XML feed. |

## Install without the module

For **Magento 1**, Magento 2 versions older than 2.4.6, or stores where you cannot install a module.

This works only if your order success page already sends the order to **Google Analytics 4** (`dataLayer` `purchase` event) or **Skroutz Analytics** (`addOrder` / `addItem`), with the same product IDs as your BestPrice feed. BestPrice 360 reads the order from there.

1. Add the BestPrice 360 snippet to **all pages, including the order success page**, through Google Tag Manager (Custom HTML tag, All Pages) or **Content > Design > Configuration > HTML Head**. Copy the snippet from the [general instructions](../README.md#snippet).
2. Magento 1 with an RWD theme: use the `bpa` version of the snippet ([why](../README.md#snippet)).
3. Magento 2.4.7 or later: allow `*.bestprice.gr` and `bestprice.gr` in your Content Security Policy (`script-src`, `connect-src`, `frame-src`, `img-src`, `style-src`).

For Magento 2.4.6 and later we recommend the module: it lets you choose the Feed Id and works with the checkout CSP out of the box.

## Uninstall

Run `bin/magento module:disable BestPrice_BestPriceAnalytics`, delete `app/code/BestPrice/BestPriceAnalytics`, then run `bin/magento setup:upgrade` and `bin/magento cache:flush`.

---

## Changelog

**1.1.1**

- Supports Magento 2.4.6 to 2.4.9 and Mage-OS, with PHP 8.1 to 8.5.
- Orders are recorded correctly also when a product name contains a line break or quotes (in 1.0.6 such orders could be lost).
- For configurable and grouped products, the variation that was bought is sent (previously the parent product).
- Prices are sent after discounts, so the order total matches.
- Works with the strict Content Security Policy of the Magento 2.4.7+ checkout.

**1.1.0** — PHP 8.1–8.4, CSP whitelist, payment method reporting, default Feed Id setting.

**1.0.6** — Previous release.
