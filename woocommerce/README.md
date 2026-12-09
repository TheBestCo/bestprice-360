# BestPrice 360º for WooCommerce

| Platform | Plugin | Download |
|---|---|---|
| WordPress with WooCommerce | BestPrice Analytics Integration 1.1.5 (shown in WordPress as "BestPrice 360º") | [WordPress.org](https://wordpress.org/plugins/bestprice-analytics-integration/) |

---

## Installation

1. In your WordPress admin go to **Plugins >> Add New**, search for **BestPrice Analytics Integration**, click **Install Now** and then **Activate**.
   You can also download the zip from [WordPress.org](https://wordpress.org/plugins/bestprice-analytics-integration/) and upload it from **Plugins >> Add New >> Upload Plugin**.
2. Go to **WooCommerce >> Settings >> Integration >> BestPrice 360º**, fill in the [settings](#settings) and click **Save changes**.

## Update

When a new version is out, it appears in your WordPress admin under **Plugins** (and **Dashboard >> Updates**), like every plugin from WordPress.org. Click **Update now** under **BestPrice 360º**. Your settings are kept.

## Settings

| Setting | What to enter |
|---|---|
| BestPrice 360º ID | Your BestPrice 360 key (e.g. `BP-XXXXX-XXXXXXXXXX`). You can find it [here](https://merchants.bestprice.gr/account/360). |
| Feed Product ID | The product field you use as the product ID in your BestPrice XML feed: Product ID or Product SKU. It must be the same field as in the feed. |
| BestPrice Product Badge | Optional. **Enable** shows the BestPrice Product Badge on your product pages, when your price is the best on BestPrice. More about the Product Badge [here](https://merchants.bestprice.gr/account/pbadge). |
| BestPrice Merchant ID | Needed for the Product Badge. It is the number in `data-mid` of the Product Badge code [here](https://merchants.bestprice.gr/account/pbadge). |

Orders are sent to BestPrice 360º from the WooCommerce order received (thank you) page. Your payment methods must bring the customer back to that page after payment.
