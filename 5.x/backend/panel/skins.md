---
previousPath: extend/backend/skins.md
subtitle: Change the look and structure of the backend navigation by selecting or creating a skin.
---
# Skins

A skin controls the navigation chrome of the backend panel: the main menu, the side navigation and their styles. Backend controllers still select the page layouts, while the skin supplies the navigation those layouts display.

```php
'skin' => 'sidebar',
```

October CMS includes three skins.

Skin | Description
------------- | -------------
**Standard** | The default layout with the main menu displayed across the top of the page.
**Sidebar** | The main menu is displayed as a vertical strip of icons on the left side of the page.
**Horizon** | A search-focused top bar, with the main menu displayed as a mega menu under the menu button.

## Selecting a Skin

Administrators select the skin on the **Skin** tab of the **Branding & Appearance** settings page, which lists every registered skin. The `skin` value in the **config/backend.php** file sets the default skin, used until a skin is selected in the settings, as shown above. The value is the code of a registered skin, and a skin class name is also accepted. The Standard skin is used when no value is specified.

To always use the skin from the configuration file, set the `force_skin` value to `true`. The Skin tab then displays that skin without the option to change it, and the skin selected in the settings returns when the value is set back to `false`. This locks the skin for a site, and also restores the backend panel when a selected skin fails to load. The default configuration file reads this value from the `BACKEND_FORCE_SKIN` environment variable.

```php
'force_skin' => true,
```

::: tip
The **Menu Style** setting (inline, text, tiles, icons, collapsed) is displayed on the Skin tab when the Standard skin is selected. The previous **Left Side** menu style has been replaced by the Sidebar skin, and sites that used it switch to the Sidebar skin automatically.
:::

## Creating a Custom Skin

A skin is a class that extends `Backend\Classes\SkinBase` and implements the `skinDetails` method. The class can live in a plugin, for example in the **plugins/acme/theme/skins** directory.

```php
namespace Acme\Theme\Skins;

use Backend\Classes\SkinBase;

class Midnight extends SkinBase
{
    public function skinDetails(): array
    {
        return [
            'name' => 'Midnight',
            'description' => 'A dark backend layout with a compact menu.',
            'author' => 'Acme Corp',
            'icon' => 'ph ph-moon',
        ];
    }
}
```

The icon is displayed when selecting the skin in the settings. Set the `preview` value to an image path, relative to the skin directory, to display an image instead.

The skin files go in a directory next to the class, named after the class in lowercase. The skin above uses the **plugins/acme/theme/skins/midnight** directory.

::: dir
├── `skins`
|   ├── midnight  _← Skin Directory_
|   |   ├── layouts
|   |   |   ├── _mainmenu.php
|   |   |   └── _sidenav.php
|   |   ├── assets
|   |   |   ├── css
|   |   |   |   └── skin.css
|   |   |   └── js
|   |   |       └── main.js
|   |   └── fields.yaml
|   └── Midnight.php  _← Skin Class_
:::

Then register the skin by overriding the `registerSkins` method in the [plugin registration file](../plugins/extending.md#registration-methods). The method returns an array of skin class names, each paired with a unique code.

```php
public function registerSkins()
{
    return [
        \Acme\Theme\Skins\Midnight::class => 'midnight',
    ];
}
```

The skin can then be selected in the Branding & Appearance settings, or set as the default skin using its code in the **config/backend.php** file.

```php
'skin' => 'midnight',
```

### Providing Navigation Partials

Backend layouts render two navigation regions, and the skin decides what appears in each one.

- `_mainmenu.php` is rendered at the top of the page.
- `_sidenav.php` is rendered at the side of the page, next to the page content.

For example, the Standard skin places the main menu in the top region and the section navigation in the side region. The Sidebar skin leaves the top region empty and places both menus in the side region.

The following partials may be provided in the **layouts** directory of a skin.

Partial | Description
------------- | -------------
**_mainmenu.php** | the top navigation region.
**_sidenav.php** | the side navigation region.
**_mainmenu_responsive.php** | the main menu displayed on small screens.
**_sidenav-responsive.php** | the side navigation displayed on small screens.

The navigation items are available from the `BackendMenu` facade. The `listMainMenuItemsWithSubitems` method returns every main menu item along with its side menu items, prepared for display on the current page.

```php
<?php foreach (BackendMenu::listMainMenuItemsWithSubitems() as $itemInfo): ?>
    <a href="<?= $itemInfo->mainMenuItem->url ?>" class="<?= $itemInfo->isActive ? 'active' : '' ?>">
        <?= e(__($itemInfo->mainMenuItem->label)) ?>
    </a>
    <?php foreach ($itemInfo->subMenuLinks as $sideItem): ?>
        <a href="<?= $sideItem->url ?>" <?= $sideItem->linkAttributes() ?>>
            <?= e(__($sideItem->label)) ?>
        </a>
    <?php endforeach ?>
<?php endforeach ?>
```

Each item provides the following properties.

Property | Description
------------- | -------------
**mainMenuItem** | the main menu item, with its `label`, `url`, `icon` and `iconSvg` values.
**isActive** | the item is the current section.
**isDashboard** | the item is the dashboard, which displays the icon from the branding settings.
**subMenuItems** | every side menu item of the section, including hidden items.
**visibleSubMenuItems** | the side menu items to display, including section titles and rulers.
**subMenuLinks** | the side menu items to display, without section titles and rulers.
**subMenuHasDropdown** | the side menu items are displayed in a dropdown menu.
**hasScriptedSubMenu** | every side menu link is a script action without an address, which only works on the section's own page.

A skin that lists side menu items on every page should check the `hasScriptedSubMenu` property and link to the section instead, since those links do nothing on other pages. Use the `BackendMenu::isSideMenuItemActive` method to find the current side menu item. Some sections, such as the Settings pages, supply their own side navigation, and the `BackendMenu::getContextSidenavPartial` method returns its partial name for the current page, or `null` when the side menu items should be displayed.

```php
<?php if ($partial = BackendMenu::getContextSidenavPartial()): ?>
    <?= $this->makePartial($partial) ?>
<?php endif ?>
```

Layouts are found using the paths returned by the `getLayoutPaths` method, and the first matching file is used. By default this is the **layouts** directory of the skin, then the **layouts** directories of the skins it [extends](#extending-an-included-skin), followed by the **modules/backend/layouts** directory. The last directory contains the page layouts and shared partials such as `_head.php` and `_footer.php`.

### Providing Skin Assets

The backend loads the following files from the active skin.

File | Description
------------- | -------------
**assets/css/skin.css** | the stylesheet for the skin navigation, loaded after the backend styles.
**assets/js/main.js** | the script for the skin, loaded as a module after the backend scripts.
**assets/images/favicon.png** | the favicon, along with **favicon-dark.png** for dark mode.

The stylesheet and script are optional. The script runs once the backend scripts are loaded, so it only contains the behavior of the skin.

```js
oc.pageReady().then(() => {
    // Skin behavior
});
```

When neither the skin nor the skins it extends provide a favicon, the file is loaded from the **modules/backend** directory instead. Use the `Backend::skinAsset` method to reference other files from the skin in a partial, which follows the same lookup.

```php
<img src="<?= Backend::skinAsset('assets/images/logo.svg') ?>" />
```

### Adding Skin Settings

A skin can add its own settings to the Skin tab of the Branding & Appearance settings, displayed when the skin is selected. Define the [form fields](../../handbook/form-fields.md) in a **fields.yaml** file in the skin directory, or set the `skinFields` property to use a different file.

```yaml
fields:
    compact_menu:
        label: Compact Menu
        type: switch
```

The values are saved with the branding settings, and can be read in the skin partials using the `BrandSetting` model. Skins that define a field with the same name share its value.

```php
<?php if (Backend\Models\BrandSetting::get('compact_menu')): ?>
    <!-- Compact menu markup -->
<?php endif ?>
```

## Extending an Included Skin

A skin can extend an included skin, or another registered skin, to reuse its partials, styles and scripts and override only what is different. Extend the class of that skin instead of `SkinBase`.

```php
namespace Acme\Theme\Skins;

use Backend\Skins\Standard;

class Compact extends Standard
{
    public function skinDetails(): array
    {
        return [
            'name' => 'Compact',
            'description' => 'The standard layout with smaller menu items.',
            'icon' => 'ph ph-rows',
        ];
    }
}
```

Partials and other files are found in the skin directory first, then in the directory of the extended skin. The stylesheet and script of the extended skin are loaded before those of the skin, so the **skin.css** file of the skin above only needs the rules that are different.

```css
:root {
    --oc-mainmenu-item-height: 2.25rem;
    --oc-mainmenu-icon-size: 1.5rem;
}
```

The settings of the extended skin are not displayed for the new skin. To display them, set the `skinFields` property to the fields file of the extended skin, and the values are then shared by both skins.

```php
public $skinFields = '~/modules/backend/skins/standard/fields.yaml';
```

#### See Also

::: also
* [Navigation](./navigation.md)
* [Views & Layouts](./views.md)
* [Spotlight](./spotlight.md)
* [Backend Configuration](../../setup/configuration.md)
:::
