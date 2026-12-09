# BestPrice 360º for PrestaShop

Download the module for your PrestaShop version and follow the instructions for that version.

| PrestaShop | Module | Download | Instructions |
|---|---|---|---|
| 1.7.x, 8.x, 9.x (up to 9.1) | bestprice360 1.1.0 | [prestashop_bestprice360-unified-1.1.0.zip](https://www.bestprice.gr/public/360-plugins/prestashop/unified/prestashop_bestprice360-unified-1.1.0.zip) | [PrestaShop 1.7, 8 and 9](#prestashop-17-8-and-9) |
| 1.6.x | bestpriceanalytics 1.0.6 | [prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip](https://www.bestprice.gr/public/360-plugins/prestashop/prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip) | [PrestaShop 1.6](#prestashop-16) |

---

## Settings

The settings are the same in both modules.

| Setting | What to enter |
|---|---|
| Enable BestPrice 360º | **Yes** / **Enabled** |
| BestPrice Tracking ID | Your BestPrice 360 key (e.g. `BP-XXXXX-XXXXXXXXXX`). You can find it [here](https://merchants.bestprice.gr/account/360). |
| BestPrice Feed ID | The product field you use as the product ID in your BestPrice XML feed: Product ID, Product Reference, Product EAN13, Product ISBN or Product UPC. It must be the same field as in the feed. |
| Enable BestPrice Product Badge | Optional. Shows the BestPrice Product Badge on your product pages, when your price is the best on BestPrice. More about the Product Badge [here](https://merchants.bestprice.gr/account/pbadge). |
| BestPrice Merchant ID | Needed for the Product Badge. It is the number in `data-mid` of the Product Badge code [here](https://merchants.bestprice.gr/account/pbadge). |

---

## PrestaShop 1.7, 8 and 9

### Installation

1. Download [prestashop_bestprice360-unified-1.1.0.zip](https://www.bestprice.gr/public/360-plugins/prestashop/unified/prestashop_bestprice360-unified-1.1.0.zip).
2. In your PrestaShop back office go to **Modules >> Module Manager** and click **Upload a module**.
3. Upload the zip.
4. Click **Configure**, fill in the [settings](#settings), set **Enable BestPrice 360º** to **Enabled** and click **Save**.

If **Enable BestPrice 360º** is left on **Disabled**, the tracking script is not added to your store and no orders are sent to BestPrice 360º.

The module settings page shows whether a newer version of the module is available.

### Moving from the old bestpriceanalytics module

If your store has the old module **bestpriceanalytics** (version 1.0.x, also shown as "BestPrice 360º"), replace it with **bestprice360**. The new module is a different module, and it does not take over the settings of the old one.

1. Open the settings of the old module and write down the Tracking ID, Feed ID, Product Badge and Merchant ID.
2. In **Modules >> Module Manager**, uninstall the old module **bestpriceanalytics**.
3. Install **bestprice360** as described in [Installation](#installation) and enter your settings again.

---

## PrestaShop 1.6

### Installation

1. Download [prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip](https://www.bestprice.gr/public/360-plugins/prestashop/prestashop_bestpriceanalytics-1.6x-1.7x-8.x-1.0.6.zip) and extract it. It contains one zip per PrestaShop version. For PrestaShop 1.6 use **prestashop_bestpriceanalytics-1.6x-1.0.6.zip**.
2. In your PrestaShop back office go to **Modules and Services**, click **Add a new module** and upload **prestashop_bestpriceanalytics-1.6x-1.0.6.zip**.
3. Find **BestPrice 360º** in the list of modules and click **Install**.
4. Click **Configure**, fill in the [settings](#settings), set **Enable BestPrice 360º** to **Yes** and click **Save**.
