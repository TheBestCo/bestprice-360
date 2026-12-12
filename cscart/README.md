# BestPrice 360º for CS-Cart

| CS-Cart | Add-on | Download |
|---|---|---|
| 4.x (Multi-Vendor and Ultimate) | bestprice_analytics | [CS-Cart Marketplace](https://marketplace.cs-cart.com/bestprice-analytics-360.html) or [current ZIP address](https://www.bestprice.gr/public/360-plugins/cscart/4.x/link.txt) |

---

## Installation

1. Download the add-on from the [marketplace](https://marketplace.cs-cart.com/bestprice-analytics-360.html). To download from BestPrice, open the [current ZIP address](https://www.bestprice.gr/public/360-plugins/cscart/4.x/link.txt) and paste the URL shown into your browser.
2. In your CS-Cart admin go to **Add-ons >> Manage add-ons**, click the **+** button at the top right and upload the zip.
3. Open the **BestPrice 360º** add-on, fill in the [settings](#settings) and click **Save**.

### Updating an existing store

Check the [published version](https://www.bestprice.gr/public/360-plugins/cscart/4.x/version.txt) against the version in **Extension Updates**. Version 1.0.6 fixes split orders and product names containing quotes or line breaks. After updating, check that tracking is enabled and that your key and product ID setting still match your store.

## Settings

**360 Tracking** section:

| Setting | What to enter |
|---|---|
| Enabled | **Yes** |
| BestPrice 360 key | Your BestPrice 360 key (e.g. `BP-XXXXX-XXXXXXXXXX`). You can find it [here](https://merchants.bestprice.gr/account/360). |
| Product Feed Id | The product field you use as the product ID in your BestPrice XML feed: Product ID or Product Code. It must be the same field as in the feed. |

If **Enabled** is **No**, the tracking script is not added to your store and no orders are sent to BestPrice 360º.

**Product Badge** section:

| Setting | What to enter |
|---|---|
| Enabled | **Yes** shows the BestPrice Product Badge on your product pages, when your price is the best on BestPrice. More about the Product Badge [here](https://merchants.bestprice.gr/account/pbadge). It is **Yes** by default: if you do not use the Product Badge, set it to **No**. |
| Merchant ID | Needed for the Product Badge. It is the number in `data-mid` of the Product Badge code [here](https://merchants.bestprice.gr/account/pbadge). |

The **Extension Updates** section shows whether a newer version of the add-on is available.
