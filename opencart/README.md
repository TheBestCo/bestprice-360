# BestPrice 360º for OpenCart

Download the extension for your OpenCart version and follow the instructions for that version.

| OpenCart | Extension | Download | Instructions |
|---|---|---|---|
| 4.x | 1.1.2 | [bestpriceanalytics.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/4.x/bestpriceanalytics.ocmod.zip) | [OpenCart 4.x](#opencart-4x) |
| 3.x | 1.0.9 | [opencart_bestprice.analytics.3.x-1.0.9.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/3.x/opencart_bestprice.analytics.3.x-1.0.9.ocmod.zip) | [OpenCart 3.x](#opencart-3x) |
| 2.3.x | 1.0.9 | [opencartbestprice.analytics.2.3-1.0.9.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/2.3/opencartbestprice.analytics.2.3-1.0.9.ocmod.zip) | [OpenCart 2.x](#opencart-2x) |
| 2.2.x | 1.0.8 | [opencartbestprice.analytics.2.2-1.0.8.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/2.2/opencartbestprice.analytics.2.2-1.0.8.ocmod.zip) | [OpenCart 2.x](#opencart-2x) |
| 2.1.x | 1.0.8 | [opencartbestprice.analytics.2.1-1.0.8.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/2.1/opencartbestprice.analytics.2.1-1.0.8.ocmod.zip) | [OpenCart 2.x](#opencart-2x) |
| 2.0.x | 1.0.8 | [opencartbestprice.analytics.2.0-1.0.8.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/2.0/opencartbestprice.analytics.2.0-1.0.8.ocmod.zip) | [OpenCart 2.x](#opencart-2x) |

The extension is also available on the [OpenCart Marketplace](https://www.opencart.com/index.php?route=marketplace/extension/info&extension_id=38118).

---

## Settings

The settings are the same in all versions.

| Setting | What to enter |
|---|---|
| BestPrice 360º ID | Your BestPrice 360 key (e.g. `BP-XXXXX-XXXXXXXXXX`). You can find it [here](https://merchants.bestprice.gr/account/360). |
| BestPrice Product Feed ID | The product field you use as the product ID in your BestPrice XML feed: Product ID, MODEL, SKU, UPC, EAN, ISBN or MPN. It must be the same field as in the feed. |
| Tax Class | The tax class of your products (e.g. VAT 24%). |
| Status | **Enabled** |
| BestPrice Product Badge | Optional. **Enabled** shows the BestPrice Product Badge on your product pages, when your price is the best on BestPrice. More about the Product Badge [here](https://merchants.bestprice.gr/account/pbadge). |
| BestPrice Merchant ID | Needed for the Product Badge. It is the number in `data-mid` of the Product Badge code [here](https://merchants.bestprice.gr/account/pbadge). |

---

## OpenCart 4.x

### Installation

1. Download [bestpriceanalytics.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/4.x/bestpriceanalytics.ocmod.zip).
2. In your OpenCart admin go to **Extensions >> Installer**, click **Upload** and upload `bestpriceanalytics.ocmod.zip`.
3. In the list of installed extensions on the same page, click **Install** next to BestPrice 360º.
4. Go to **Extensions >> Extensions**, choose **Analytics** from the list of extension types, and click **Install** next to BestPrice 360º.
5. Click **Edit** next to BestPrice 360º, fill in the [settings](#settings), set **Status** to **Enabled** and click **Save**.

If **Status** is left on **Disabled**, no orders are sent to BestPrice 360º.

If a product has no value in the field you chose as **BestPrice Product Feed ID**, the extension sends its MODEL, and if that is empty too, its Product ID.

### Upgrade

OpenCart 4 does not accept the zip of an extension that is already installed (message "Extension already installed!"). There are two ways to upgrade:

1. **Replace the files (your settings are kept).** Extract `bestpriceanalytics.ocmod.zip` and upload its contents over the folder `extension/bestpriceanalytics/` of your store, with FTP or your hosting file manager. Then open your store once, or open the extension settings in the admin. Your settings (360 Key, Feed ID, Tax Class, Product Badge) are kept and the extension updates its events automatically.
2. **From the admin (your settings are deleted).** Write down your 360 Key, Feed ID, Tax Class and Product Badge settings first. Go to **Extensions >> Extensions >> Analytics** and uninstall BestPrice 360º. Go to **Extensions >> Installer**, uninstall and then delete BestPrice 360º, upload the new `bestpriceanalytics.ocmod.zip` and install it. Go back to **Extensions >> Extensions >> Analytics**, install BestPrice 360º, open it, enter your settings again and save.

To check the installed version, open the extension settings (**Extensions >> Extensions >> Analytics >> BestPrice 360º**): the version is shown at the top right and under **Extension Version**. **Extensions >> Installer** keeps showing the previous version number after method 1.

After you upgrade OpenCart itself (for example from 4.0.x to 4.1.x), open your store once, or open the extension settings in the admin, so that the extension updates its events for the new OpenCart version.

---

## OpenCart 3.x

### Installation

1. Download [opencart_bestprice.analytics.3.x-1.0.9.ocmod.zip](https://www.bestprice.gr/public/360-plugins/opencart/3.x/opencart_bestprice.analytics.3.x-1.0.9.ocmod.zip).
2. In your OpenCart admin go to **Extensions >> Installer**, click **Upload** and upload the zip.
3. Go to **Extensions >> Modifications** and click **Refresh** (top right). **This step is required:** without it, orders are not sent to BestPrice 360º.
4. Go to **Extensions >> Extensions**, choose **Analytics** from the list of extension types, and click **Install** next to BestPrice 360º.
5. Click **Edit** next to BestPrice 360º, fill in the [settings](#settings), set **Status** to **Enabled** and click **Save**. The Product Badge settings are in the **BestPrice Product Badge** tab.

If **Status** is left on **Disabled**, no orders are sent to BestPrice 360º.

The installed version is shown in the **Extension Updates** tab of the extension settings.

---

## OpenCart 2.x

### Installation

1. Download the zip for your OpenCart version from the table at the top of this page.
2. In your OpenCart admin go to **Extensions >> Extension Installer** and upload the zip.
3. Go to **Extensions >> Modifications** and click **Refresh** (top right). **This step is required:** without it, orders are not sent to BestPrice 360º.
4. Install the extension:
   - OpenCart 2.3.x: go to **Extensions >> Extensions**, choose **Analytics** from the list of extension types, and click **Install** next to BestPrice 360º.
   - OpenCart 2.1.x and 2.2.x: go to **Extensions >> Analytics** and click **Install** next to BestPrice 360º.
   - OpenCart 2.0.x: go to **Extensions >> Modules** and click **Install** next to BestPrice 360º.
5. Click **Edit** next to BestPrice 360º, fill in the [settings](#settings), set **Status** to **Enabled** and click **Save**.

If the upload fails with an FTP error, OpenCart 2.x needs your store's FTP details to install extensions: enter them in **System >> Settings**, edit your store, **FTP** tab.
