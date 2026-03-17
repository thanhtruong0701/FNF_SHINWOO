<template>
    <v-container fluid class="px-0 pt-0">
        <v-row dense>
            <v-col md="2">
                <BaseInput outlined :label="$t('group_code')" v-model="modelSearch.GROUP_CODE" />
            </v-col>
            <v-col md="2">
                <BaseSelect outlined :label="$t('access_time_code')" :lstData="dataSearchList.accessTimeCodeList" v-model="modelSearch.ACCESS_TIME_CODE" item-value="CODE" item-text="NAME" :text_all="$t('all')" />
            </v-col>
            <v-col md="2">
                <BaseSelect :outlined="true" multiple
                            item-value="CODE"
                            item-text="NAME"
                            :label="$t('TERMINAL')"
                            :lstData="setColumnListTerminal"
                            v-model="setColumnValueTerminal">
                </BaseSelect>
            </v-col>
            <v-col md="2" class="d-flex justify-end">
                <BaseButton icon_type="confirm" @onclick="onAction('confirm')" />
            </v-col>
            <v-col md="4" class="d-flex justify-end">
                <BaseButton icon_type="search" @onclick="onAction('search')" />
                <BaseButton icon_type="new" @onclick="onAction('new')" />
                <BaseButton icon_type="delete" @onclick="onAction('delete')" />
                <BaseButton icon_type="save" @onclick="onAction('save')" />
            </v-col>
        </v-row>
        <v-row dense>
            <v-col md="12">
                <BaseGridView ref='grdData'
                              :setting="true"
                              :height="450" @row-updated="cellChanged"
                              :header="headerList.grdData"
                              sel_procedure="hr_sel_1110045_tab3"
                              upd_procedure="hr_upd_1110045_tab3"
                              :filter_paras="[
            modelSearch.GROUP_CODE,
            modelSearch.ACCESS_TIME_CODE,
          ]"
                              :update_paras="[
            'PK','REQUEST_OPEN','REQUEST_CLOSE', 'GROUP_CODE', 'ACCESS_TIME_CODE', 'ACCESS_TIME_CODE_2', 'ACCESS_TIME_CODE_3', 'ACCESS_TIME_CODE_4', 'FROM_DT', 'TO_DT',
          ]" />
            </v-col>
        </v-row>
        <GwLoading :visible="showLoading" />
    </v-container>
</template>

<script>
    export default {
        layout: "default",
        middleware: "user",
        components: {
        },
        data: () => ({
            requestKey: null,
            showLoading: false,
            headerList: {
                grdData: [],
            },
            dataGridList: {
                accessTimeCodeList: [],
                timeZoneList: [],
            },
            dataSearchList: {
                accessTimeCodeList: [],
            },
            modelSearch: {
                GROUP_CODE: null,
                ACCESS_TIME_CODE: null,
            },
            setColumnListTerminal: [],
            setColumnValueTerminal: [],
        }),
        async created() {
            await this.initDataList();
            // await this.initHeaderList();
            //await this.prepareCommonData();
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
            async onAction(pos) {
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
                    case "confirm":
                        this.showLoading = true;
                        this.requestKey = new Date().getTime().toString();
                        let terminal_id = this.setColumnValueTerminal.join(',');
                        const resConfirm = await this._dsoCall({ type: "process", updpro: "hr_pro_1110045_tab3", para: [this.requestKey, terminal_id] }, "process", false);
                        if (resConfirm) {
                            this.onAction("checkConfirm");
                        }
                        break;
                    case "checkConfirm":
                        setTimeout(() => {
                            this.checkConfirm();
                        }, 5000);
                        break;
                }
                await this.prepareCommonData();
            },

            async checkConfirm() {
                const resCheckConfirm = await this._dsoCall({ type: "process", updpro: "hr_sel_1110045_tab3_1_nocache", para: [this.requestKey] }, "process", false);
                if (resCheckConfirm) {
                    if (resCheckConfirm[0].STATUS == "2") {
                        this.showLoading = false;
                        this.showNotification("success", this.$t("successfully_confirmed"), "");
                    }
                    else {
                        this.onAction("checkConfirm");
                    }
                }
            },

            async initDataList() {
                const accessTimeCodeList = await this._getDataList("SP_LST_1110045_NOCACHE", ["ACCESS_TIME_CODE"]);
                this.dataSearchList.accessTimeCodeList = [...accessTimeCodeList];
                this.dataGridList.accessTimeCodeList = [...accessTimeCodeList];
                this.dataGridList.accessTimeCodeList.unshift({ CODE: "", NAME: this.$t('none') });
                this.initHeaderList();
            },
            async prepareCommonData() {

                let parentCodes = ["HR0029", "HR0257", "HR0006", "HR0019", "HR0215"];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK, true);
                this.setColumnListTerminal = listCommonCode[4];
                this.setColumnValueTerminal[0] = this.setColumnListTerminal[0].CODE;
            },
            cellChanged(args, data) {
                let col = args.datafield;
                let rowIdx = args.rowindex;
                let value = args.value;
                let datas = this.$refs.grdData.getDataSource();
                if ((value == true || value == 'Y') && col == "REQUEST_OPEN") {
                    for (let i = 0; i < datas.length; i++) {
                        if (i != rowIdx) {
                            datas[i]["REQUEST_OPEN"] = false;
                            datas[i]["_rowstatus"] = '';
                        } else {
                            datas[i]["_rowstatus"] = 'u';
                        }
                    }
                } else {
                    for (let i = 0; i < datas.length; i++) {
                        if (i == rowIdx) {
                            datas[i]["_rowstatus"] = 'u';
                        }
                    }
                }
                if ((value == true || value == 'Y') && col == "REQUEST_CLOSE") {
                    for (let i = 0; i < datas.length; i++) {
                        if (i != rowIdx) {
                            datas[i]["REQUEST_CLOSE"] = false;
                            datas[i]["_rowstatus"] = '';
                        } else {
                            datas[i]["_rowstatus"] = 'u';
                        }
                    }
                } else {
                    for (let i = 0; i < datas.length; i++) {
                        if (i == rowIdx) {
                            datas[i]["_rowstatus"] = 'u';
                        }
                    }
                }
                this.$refs.grdData.setDataSource(datas);
            },
            async initHeaderList() {
                
                this.headerList.grdData =
                    [

                        {
                            dataField: 'GROUP_CODE',
                            caption: this.$t('group_code'),
                            allowEditing: false,
                        },
                        {
                            dataField: 'ACCESS_TIME_CODE',
                            caption: this.$t('access_time_code_1'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.accessTimeCodeList,
                            },
                        },
                        {
                            dataField: 'ACCESS_TIME_CODE_2',
                            caption: this.$t('access_time_code_2'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.accessTimeCodeList,
                            },
                        },
                        {
                            dataField: 'ACCESS_TIME_CODE_3',
                            caption: this.$t('access_time_code_3'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.accessTimeCodeList,
                            },
                        },
                        {
                            dataField: 'ACCESS_TIME_CODE_4',
                            caption: this.$t('access_time_code_4'),
                            allowEditing: true,
                            lookup: {
                                displayExpr: 'NAME',
                                valueExpr: 'CODE',
                                dataSource: this.dataGridList.accessTimeCodeList,
                            },
                        },
                        {
                            dataField: 'FROM_DT',
                            caption: this.$t('from_date'),
                            allowEditing: true,
                            dataType: "date",
                            format: this.curLang.DATE_FORMAT,
                        },
                        {
                            dataField: 'TO_DT',
                            caption: this.$t('to_date'),
                            allowEditing: true,
                            dataType: "date",
                            format: this.curLang.DATE_FORMAT,
                        },
                        {
                            dataField: 'REQUEST_OPEN',
                            caption: this.$t('request_open'),
                            allowEditing: true,
                            dataType: "checkbox",

                        },
                        {
                            dataField: 'REQUEST_CLOSE',
                            caption: this.$t('request_close'),
                            allowEditing: true,
                            dataType: "checkbox",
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
                this.onAction("search");
            },
        },
    };
</script>
