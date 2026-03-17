<template>
    <v-container fluid class="px-0 pt-0">
        <v-row dense>
            <v-col md="6">
                <BaseInput outlined :label="$t('zone_code')" v-model="modelSearch.ZONE_CODE" />
            </v-col>
            <v-col md="6" class="d-flex justify-end">
                <BaseButton icon_type="search" @onclick="onClick('search')" />
                <BaseButton icon_type="new" @onclick="onClick('new')" />
                <BaseButton icon_type="delete" @onclick="onClick('delete')" />
                <BaseButton icon_type="save" @onclick="onClick('save')" />
            </v-col>
        </v-row>
        <v-row dense>
            <v-col md="12">
                <BaseGridView ref='grdData'
                              :setting="true"
                              :height="450"
                              :header="headerList.grdData"
                              sel_procedure="hr_sel_1110045_tab1"
                              upd_procedure="hr_upd_1110045_tab1"
                              :filter_paras="[
              modelSearch.ZONE_CODE
            ]"
                              :update_paras="[
              'PK', 'ZONE_CODE', 'START_HH', 'START_MI', 'END_HH', 'END_MI',
            ]" />
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    export default {
        layout: "default",
        middleware: "user",
        components: {
        },
        data: () => ({
            headerList: {
                grdData: [],
            },
            modelSearch: {
                ZONE_CODE: null,
            },
        }),
        async created() {
            await this.initHeaderList();
        },
        mounted() {
        },
        watch: {
        },
        computed: {
            user() {
                return this.$store.getters["auth/user"];
            },
        },
        methods: {
            async onClick(pos) {
                switch (pos) {
                    case "search":
                        this.$refs.grdData.loadData();
                        break;
                    case "new":
                        this.$refs.grdData.onAdd();
                        break;
                    case "delete":
                        this.$refs.grdData.deleteRows();
                        break;
                    case "save":
                        this.$refs.grdData.saveData();
                        break;
                }
            },

            async initHeaderList() {
                this.headerList.grdData =
                    [
                        {
                            dataField: 'ZONE_CODE',
                            caption: this.$t('zone_code'),
                            allowEditing: false,
                            alignment: "center",
                        },
                        {
                            caption: this.$t('start'),
                            columns: [{
                                dataField: 'START_HH',
                                caption: this.$t('hh'),
                                allowEditing: true,
                                formatFloat: 0,
                                alignment: "center",
                            },
                            {
                                dataField: 'START_MI',
                                caption: this.$t('mi'),
                                allowEditing: true,
                                formatFloat: 0,
                                alignment: "center",
                            },
                            ]
                        },
                        {
                            caption: this.$t('end'),
                            columns: [{
                                dataField: 'END_HH',
                                caption: this.$t('hh'),
                                allowEditing: true,
                                formatFloat: 0,
                                alignment: "center",
                            },
                            {
                                dataField: 'END_MI',
                                caption: this.$t('mi'),
                                allowEditing: true,
                                formatFloat: 0,
                                alignment: "center",
                            },
                            ]
                        },
                        {
                            dataField: 'CRT_BY',
                            caption: this.$t('crt_by'),
                        },
                        {
                            dataField: 'CRT_DT',
                            caption: this.$t('crt_date'),
                        },
                        {
                            dataField: 'MOD_BY',
                            caption: this.$t('mod_by'),
                        },
                        {
                            dataField: 'MOD_DT',
                            caption: this.$t('mod_date'),
                        },
                    ];
            },
        },
    };
</script>
