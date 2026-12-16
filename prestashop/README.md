# BestPrice 360º for PrestaShop

Download the module that matches your PrestaShop version:

| PrestaShop | Module | Version | Download |
|---|---|---|---|
| 1.7.x, 8.x, 9.x (up to 9.2) | `bestprice360` | 1.1.1 | [prestashop_bestprice360-unified-1.1.1.zip](https://www.bestprice.gr/public/360-plugins/prestashop/unified/prestashop_bestprice360-unified-1.1.1.zip) |
| 1.6.x | `bestpriceanalytics` | 1.0.6 | [prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip](https://www.bestprice.gr/public/360-plugins/prestashop/prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip) (see [PrestaShop 1.6](#prestashop-16)) |

One `bestprice360` zip works on PrestaShop 1.7, 8 and 9. There is no separate package per version.

## Requirements

| PrestaShop | PHP versions tested |
|---|---|
| 1.7.8 | 7.1, 7.4 |
| 8.2 | 7.2, 8.1 |
| 9.2 | 8.1, 8.5 |

- The module declares support for PrestaShop 1.7.0 and later. It is tested on 1.7.8 and later.
- Use the PHP version that your PrestaShop version supports.
- Your BestPrice Tracking ID is linked to your shop's domain. Install the module on the shop that uses that domain. On another domain (for example a staging copy), orders are not recorded and no error is shown.

## Settings

| Setting | What to enter |
|---|---|
| Enable BestPrice 360º | Turns the tracking script and order tracking on or off. |
| BestPrice Tracking ID | Your Tracking ID, in the format `BP-XXXXX-XXXXXXXXXX`. You can find it [here](https://merchants.bestprice.gr/account/360). Required: the settings are not saved without it. |
| BestPrice Feed ID | The product field used as the product ID in your BestPrice XML feed: Product ID, Reference, EAN13, ISBN or UPC. If a product has no value in that field, its Product ID is sent instead. |
| Enable BestPrice Product Badge | Optional. Shows the BestPrice Product Badge on your product pages, when your price is the best on BestPrice. More about the Product Badge [here](https://merchants.bestprice.gr/account/pbadge). |
| BestPrice Merchant ID | Needed for the Product Badge. It is the number in `data-mid` of the Product Badge code [here](https://merchants.bestprice.gr/account/pbadge). |

## PrestaShop 1.7, 8 and 9

### Installation

1. Download [prestashop_bestprice360-unified-1.1.1.zip](https://www.bestprice.gr/public/360-plugins/prestashop/unified/prestashop_bestprice360-unified-1.1.1.zip). Do not unzip it.
2. In the PrestaShop admin, go to **Modules > Module Manager** and click **Upload a module**.
3. Select the zip. When the upload finishes, click **Configure**.
4. Enter your settings, set **Enable BestPrice 360º** to **Yes**, and click **Save**. There are two **Save** buttons; either one saves all settings.
5. Clear the cache (see [After installing or updating](#after-installing-or-updating)).

### Updating from 1.1.0 to 1.1.1

1. Download [prestashop_bestprice360-unified-1.1.1.zip](https://www.bestprice.gr/public/360-plugins/prestashop/unified/prestashop_bestprice360-unified-1.1.1.zip).
2. In **Modules > Module Manager**, click **Upload a module** and select the zip. Do not uninstall 1.1.0 first.
3. Check that the module list shows version 1.1.1, then open **Configure**. Your settings are kept.
4. Clear the cache (see [After installing or updating](#after-installing-or-updating)).

When a new version is available, the module's **Configure** page shows a notice with a **Download here** button. Open **Configure** from time to time to check.

Version 1.1.0 does not install on PrestaShop 9.2. If you plan to upgrade your shop to PrestaShop 9.2, update the module to 1.1.1 first.

### Moving from the old bestpriceanalytics module

The old `bestpriceanalytics` module (1.0.x, also shown as "BestPrice 360º" in the module list) is replaced by `bestprice360`. Its settings do not carry over.

1. Note your settings from the old module (Tracking ID, Feed ID, Product Badge, Merchant ID).
2. Uninstall `bestpriceanalytics` in **Modules > Module Manager**.
3. Install `bestprice360` (see [Installation](#installation)) and enter your settings again.

Do not keep both modules enabled at the same time.

### Uninstalling

1. In **Modules > Module Manager**, find **BestPrice 360º**.
2. Open its menu and click **Uninstall**.

Uninstalling removes all module settings. If you install the module again, enter your settings again.

## After installing or updating

Module settings apply as soon as you save them. After you install or update the module itself, clear any caches so that the shop serves the new code:

- **PrestaShop:** go to **Advanced Parameters > Performance** and click **Clear cache**.
- **Page cache modules** (for example page cache or LiteSpeed): clear their cache too.
- **CDN** (for example Cloudflare): purge the cache.

## Checking that it works

1. Open a product page of your shop, then place a test order.
2. On the order confirmation page, a BestPrice message confirms that the order was saved.

Orders are sent only when the customer reaches the order confirmation page. Orders with a failed or canceled payment are not sent.

## Troubleshooting

| What you see | What to check |
|---|---|
| Orders do not appear in BestPrice | The shop's domain must match your Tracking ID. Check that **Enable BestPrice 360º** is set to **Yes**. Check that customers reach the order confirmation page after payment. |
| The badge still shows after disabling BestPrice 360º | The badge has its own setting. Set **Enable BestPrice Product Badge** to **No**. |
| "Invalid Tracking ID" when saving | The Tracking ID field is empty. Enter your Tracking ID, also if you only use the badge. |
| Changes do not show on the shop | Clear the caches (see [After installing or updating](#after-installing-or-updating)). |

## PrestaShop 1.6

### Installation

1. Download [prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip](https://www.bestprice.gr/public/360-plugins/prestashop/prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip) and extract it. It contains one zip per PrestaShop version. For PrestaShop 1.6 use **prestashop_bestpriceanalytics-1.6x-1.0.6.zip**.
2. In your PrestaShop back office go to **Modules and Services**, click **Add a new module** and upload **prestashop_bestpriceanalytics-1.6x-1.0.6.zip**.
3. Find **BestPrice 360º** in the list of modules and click **Install**.
4. Click **Configure**, fill in the [settings](#settings), set **Enable BestPrice 360º** to **Yes** and click **Save**.
