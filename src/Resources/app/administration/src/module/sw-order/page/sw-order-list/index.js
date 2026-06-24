import template from './sw-order-list.html.twig';

const { Criteria } = Shopware.Data;
Shopware.Component.override('sw-order-list', {
    template,
    methods: {
        getOrderColumns(){
            let orderColumns = this.$super('getOrderColumns');
            orderColumns.push({
                property: 'language',
                dataIndex: 'language',
                label: 'sw-order.list.languageColumn',
                inlineEdit: false,
                allowResize: true,
                align: 'left'
            })
            return orderColumns;
        },
    },
    created() {
        if (!this.defaultFilters.includes('language-filter')) {
            this.defaultFilters.push('language-filter');
        }
    },
    computed: {
        orderCriteria() {
            const criteria = this.$super('orderCriteria');
            criteria.addAssociation('language');
            return criteria;
        },
        languageRepository() {
            return this.repositoryFactory.create('language');
        },
        listFilterOptions() {
            const filters = this.$super('listFilterOptions');
            filters['language-filter'] = {
                property: 'language',
                label: this.$t('sw-order.list.languageFilterLabel'),
                placeholder: this.$t('sw-order.list.languageFilterPlaceholder'),
            };
            return filters;
        },
    }
})
