<template>
    <v-container fluid class="px-0 pt-0">
        <v-row dense>
            <v-col md="2">
                <BaseSelect outlined :label="$t('company')" :lstData="dataSearchList.companyList" v-model="modelSearch.COMPANY" item-value="PK" item-text="TEXT" :text_all="$t('all')" />
            </v-col>
            <v-col md="2">
                <BaseSelect outlined :label="$t('branch_code')" :lstData="dataSearchList.branchCodeList" v-model="modelSearch.BRANCH_CODE" item-value="CODE" item-text="NAME" :text_all="$t('all')" />
            </v-col>
            <v-col md="2">
                <BaseInput outlined :label="$t('code')" v-model="modelSearch.CODE" />
            </v-col>
            <v-col md="2">
                <BaseInput outlined :label="$t('name')" v-model="modelSearch.NAME" />
            </v-col>
            <v-col md="4" class="d-flex justify-end">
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
                              sel_procedure="hr_sel_1110045_tab2"
                              upd_procedure="hr_upd_1110045_tab2"
                              :filter_paras="[
              modelSearch.COMPANY,
              modelSearch.BRANCH_CODE,
              modelSearch.CODE,
              modelSearch.NAME
            ]"
                              :update_paras="[
              'PK', 'TCO_COMPANY_PK', 'BRANCH_CODE', 'CODE', 'NAME', 'MON_ZONE', 'TUE_ZONE', 'WED_ZONE', 'THU_ZONE', 'FRI_ZONE', 'SAT_ZONE', 'SUN_ZONE',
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
            dataGridList: {
                companyList: [],
                branchCodeList: [],
                timeZoneList: [],
            },
            dataSearchList: {
                companyList: [],
                branchCodeList: [],
            },
            modelSearch: {
                COMPANY: null,
                BRANCH_CODE: null,
                CODE: null,
                NAME: null,
            },
        }),
        async created() {
            await this.initDataList();
            // await this.initHeaderList();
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

            async initDataList() {
                const companyList = await this._getCompany();
                const commoncode = await this._getCommonCode2(["HR0217"], this.user.TCO_COMPANY_PK);

                this.dataSearchList.companyList = [...companyList];
                this.dataSearchList.branchCodeList = [...commoncode[0]];//HR0217
                this.dataGridList.companyList = [...companyList];
                this.dataGridList.branchCodeList = [...commoncode[0]];//HR0217
                this.dataGridList.branchCodeList.unshift({ CODE: "", NAME: this.$t('none') });
                this.dataGridList.timeZoneList = await this._getDataList("SP_LST_1110045_NOCACHE", ["TIME_ZONE"]);
                this.dataGridList.timeZoneList.unshift({ CODE: "", NAME: this.$t('none') });
                this.initHeaderList();
            },

            async initHeaderList() {
                this.headerList.grdData =
                    [
                        {
                            dataField: 'TCO_COMPANY_PK',
                            caption: this.$t('company'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'TEXT',
                                valueExpr: 'PK',
                                dataSource: this.dataGridList.companyList,
                            },
                        },
                        {
                            dataField: 'BRANCH_CODE',
                            caption: this.$t('branch_code'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.branchCodeList,
                            },
                        },
                        {
                            dataField: 'CODE',
                            caption: this.$t('code'),
                            allowEditing: false,
                        },
                        {
                            dataField: 'NAME',
                            caption: this.$t('name'),
                            allowEditing: true,
                        },
                        {
                            dataField: 'MON_ZONE',
                            caption: this.$t('monday'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.timeZoneList,
                            },
                        },
                        {
                            dataField: 'TUE_ZONE',
                            caption: this.$t('tuesday'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.timeZoneList,
                            },
                        },
                        {
                            dataField: 'WED_ZONE',
                            caption: this.$t('wednesday'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.timeZoneList,
                            },
                        },
                        {
                            dataField: 'THU_ZONE',
                            caption: this.$t('thursday'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.timeZoneList,
                            },
                        },
                        {
                            dataField: 'FRI_ZONE',
                            caption: this.$t('friday'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.timeZoneList,
                            },
                        },
                        {
                            dataField: 'SAT_ZONE',
                            caption: this.$t('saturday'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.timeZoneList,
                            },
                        },
                        {
                            dataField: 'SUN_ZONE',
                            caption: this.$t('sunday'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.timeZoneList,
                            },
                        },
                    ];
            },
        },
    };
</script>
