# BestPrice 360º for Magento 2

| Magento | Module | Download |
|---|---|---|
| 2.x | BestPrice_BestPriceAnalytics 1.0.6 | [magento_bestprice_bestpriceanalytics_2.x-1.0.6.zip](https://www.bestprice.gr/public/assets/360/magento_bestprice_bestpriceanalytics_2.x-1.0.6.zip) |

---

## Installation

The module is installed from the server, with access to the store files and the Magento command line.

1. Download [magento_bestprice_bestpriceanalytics_2.x-1.0.6.zip](https://www.bestprice.gr/public/assets/360/magento_bestprice_bestpriceanalytics_2.x-1.0.6.zip).
2. In your Magento root folder create the folder `app/code/BestPrice/BestPriceAnalytics` and extract the contents of the zip into it, so that `registration.php` is at `app/code/BestPrice/BestPriceAnalytics/registration.php`.
3. From the Magento root folder run:

   ```sh
   bin/magento module:enable BestPrice_BestPriceAnalytics
   bin/magento setup:upgrade
   bin/magento cache:flush
   ```

   If your store runs in production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy` before `cache:flush`.
4. In the Magento admin go to **Stores >> Configuration >> BestPrice >> BestPrice 360 Analytics**, fill in the [settings](#settings) and click **Save Config**.

## Settings

| Setting | What to enter |
|---|---|
| Enabled | **Yes** |
| BestPrice 360 Analytics ID | Your BestPrice 360 key (e.g. `BP-XXXXX-XXXXXXXXXX`). You can find it [here](https://merchants.bestprice.gr/account/360). |
| Select Feed Id | The product field you use as the product ID in your BestPrice XML feed: Product ID or Product SKU. It must be the same field as in the feed. |

If **Enabled** is **No**, or **BestPrice 360 Analytics ID** is empty, the tracking script is not added to your store and no orders are sent to BestPrice 360º.
