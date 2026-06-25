# FilterByLanguage

Filter the order overview by the language of the customer.

See the language in the order overview as column

![FilterByLanguage order overview](./FilterByLanguage.png)

## Requirements
- Shopware 6.7.0 or higher

### Manual Installation

1. Download the plugin
2. Extract to `custom/plugins/AfFilterByLanguage`
3. Run the following commands:

```bash
bin/console plugin:refresh
bin/console plugin:install --activate AfFilterByLanguage
bin/console cache:clear
```
