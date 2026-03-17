<template>
    <v-container fluid v-resize="onResize">
        <v-row md="12">
            <v-row dense>
                <v-col md="3" class="pl-3">
                    <BaseSelect :label="$t('company')" :lstData="dataSearchList.companyList"
                        v-model="modelSearch.COMPANY_PK" item-text="TEXT" item-value="PK" />
                </v-col>
                <v-col md="2" class="pl-3">
                    <BaseInput :label="$t('item')" v-model="modelSearch.ITEM" @keyPressEnter="onClick('search')" />
                    <!-- @input="" -->
                </v-col>
                <v-col md="1" class="pl-3">
                    <BaseInput :label="$t('taxcode')" v-model="modelSearch.TAX_CODE" @keyPressEnter="onClick('search')" />
                </v-col>
                <v-col md="2">
                    <BaseInput :label="$t('partner')" v-model="modelSearch.PARTNER"
                        @dblClick="onClick('partner')" @keyPressEnter="onClick('search')">
                        <template v-slot:append>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme"
                                        @click="onClick('partner')" >mdi-window-restore</v-icon>
                                </template>
                                <span>{{ $t('show_partner') }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-icon v-on="on" :color="currentTheme"
                                        @click="modelSearch.PARTNER_PK = '', modelSearch.PARTNER = ''">mdi-eraser</v-icon>
                                </template>
                                <span>{{ $t('reset') }}</span>
                            </v-tooltip>
                        </template>
                    </BaseInput>
                </v-col>
                <v-col md="1">
                    <BaseSelect :label="$t('active_yn')" v-model="modelSearch.ACTIVE_YN"
                        :lstData="dataSearchList.active_ynList" item-value="VAL" item-text="NAME"
                        :text_all="$t('select_all')" />
                </v-col>
                <v-col md="1">
                    <BaseSelect :label="$t('match_yn')" v-model="modelSearch.MATCH_YN" :disabled="btnSelect"
                        :lstData="dataSearchList.match_ynList" item-value="VAL" item-text="NAME"
                        :text_all="$t('select_all')" />
                </v-col>
                <v-col md="2" class="d-flex justify-end">
                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')" />
                    <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="false" @onclick="onClick('select')"
                        v-show="btnSelect" />
                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false" @onclick="onClick('save')"
                        v-show="!btnSelect" />
                    <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="false" @onclick="onClick('excel')"
                        v-show="!btnSelect" />
                </v-col>
                <v-col md="12" class="pt-3">
                    <BaseGridView ref="grdSearch" :header="grdHeader" sel_procedure="AC_SEL_6010090_S_01_NC"
                        upd_procedure="AC_UPD_6010090_01" :labelInfo="labelInfo" :selectionmode="selectionmode"
                        :height="limitHeight" :headertype="1" :filter_paras="grdSSelParam" :update_paras="grdSUpdParam" />
                </v-col>
            </v-row>
        </v-row>
        <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="modelSearch.COMPANY_PK"/>
    </v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",
    props: {
        btnSelect: {
            type: Boolean,
            default: false
        },
        // itemInfo: {
        //     type: String,
        //     default: ""
        // },
        labelInfo: {
            type: Object,
            default: {}
        },
        selectionmode: {
            type: String,
            default: "singlerow"
        },
    },
    components: {
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    },

    data: () => ({
        modelSearch: {
            COMPANY_PK: null,
            PARTNER_PK: null,
            PARTNER: null,
            ACTIVE_YN: null,
            MATCH_YN: null,
            TAX_CODE: null,
            ITEM: null
        },
        dataSearchList: {
            companyList: [],
            active_ynList: [{
                NAME: "Yes",
                VAL: "Y",
            },
            {
                NAME: "No",
                VAL: "N",
            },
            ],
            match_ynList: [{
                NAME: "Yes",
                VAL: "Y",
            },
            {
                NAME: "No",
                VAL: "N",
            },
            ],
        },
    }),

    mounted() {
        this.onResize();
    },

    created() {
        this.getListCodes();
    },
    computed: {
        grdSSelParam() {
            let l_para = [this.modelSearch.COMPANY_PK, this.modelSearch.PARTNER, this.modelSearch.ACTIVE_YN, this.modelSearch.MATCH_YN, this.modelSearch.ITEM, this.modelSearch.TAX_CODE]
            return l_para;
        },
        grdSUpdParam() {
            let l_updpara = ['PK', 'USE_YN', 'ST_DATE', 'END_DATE']
            return l_updpara;
        },
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight * 0.7;
        },
        grdHeader() {
            return [{
                dataField: "RN",
                caption: this.$t("no"),
                width: 50
            },
            {
                dataField: "ITEM_CODE",
                caption: this.$t("item_code"),
                width: 150
            },
            {
                dataField: "ITEM_NAME",
                caption: this.$t("item_name"),
                width: 400,
                
            },
            {
                dataField: "UOM",
                caption: this.$t("uom"),
                width: 100
            },
            {
                dataField: "ST_DATE",
                caption: this.$t("from"),
                allowEditing: true,
                width: 150,
                dataType: "date",
                cellclassname: this.cellClassName
            },
            {
                dataField: "END_DATE",
                caption: this.$t("to"),
                allowEditing: true,
                width: 150,
                dataType: "date",
                cellclassname: this.cellClassName
            },
            {
                dataField: "USE_YN",
                caption: this.$t("active_yn"),
                allowEditing: true,
                dataType: "checkbox",
                alignment: "center",
                cellclassname: this.cellClassName
            },
            {
                dataField: "MAP_YN",
                caption: this.$t("match_yn"),
                allowEditing: false,
                dataType: "checkbox",
                alignment: "center",

            },
            {
                dataField: "BUYER_TAXCODE",
                caption: this.$t("taxcode"),
                width: 200
            },
            {
                dataField: "BUYER_NAME",
                caption: this.$t("partner_name"),
                width: 400
            },
            {
                dataField: "LOG_ITEM_CODE",
                caption: this.$t("log_item_code"),
                width: 150,
                visible: this.modelSearch.MATCH_YN == 'N' ? false : true
            },
            {
                dataField: "LOG_ITEM_NAME",
                caption: this.$t("log_item_name"),
                width: 350,
                visible: this.modelSearch.MATCH_YN == 'N' ? false : true

            },
            {
                dataField: "LOG_UOM",
                caption: this.$t("unit"),
                visible: this.modelSearch.MATCH_YN == 'N' ? false : true
            },
            {
                dataField: "FACTOR",
                caption: this.$t("factor"),
                visible: this.modelSearch.MATCH_YN == 'N' ? false : true
            },
            {
                dataField: "GRP_ID",
                caption: this.$t("grp_id"),
                visible: this.modelSearch.MATCH_YN == 'N' ? false : true
            },
            {
                dataField: "GRP_NAME",
                caption: this.$t("grp_name"),
                visible: this.modelSearch.MATCH_YN == 'N' ? false : true
            },
            ];
        }
    },

    watch: {
        // itemInfo(val) {
        //     setTimeout(() => {
        //         this.modelSearch.ITEM = val;
        //     }, 1000);

        // },
        btnSelect: {
            immediate: true,
            handler(val) {
                if (val) {
                    setTimeout(() => {
                        this.modelSearch.MATCH_YN = 'N';
                        this.onClick('search');
                    }, 1000);

                }
            }
        }

    },
    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.dataSearchList.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.modelSearch.COMPANY_PK = this.dataSearchList.companyList[0].PK
        },
        async onClick(pos) {
            switch (pos) {
                case "partner":
                    this.$refs.partnerDialog.dialogIsShow = true;
                    break;
                case "search":
                    this.$refs.grdSearch.loadData();
                    break;
                case "save":
                    this.$refs.grdSearch.saveData();
                    break;
                case "excel":
                    this.onReport();
                    break;
                case "select":
                    let datas = this.$refs.grdSearch.getSelectedRows();
                    this.callBackData(datas);
                    break;
            }
        },
        async onReport() {
            console.log(1);
            let report_path = "report/60/10/rpt_6010090_Item_Tax.xlsx";
            let hiddenCols = [];
            let excel = [];
            excel = [{
                sheet: 1,
                // insertRange: [
                //     {
                //         range: "A1:Q7",
                //         proc: "AC_RPT_6095180_M",
                //         params: [
                //             this.from_date,
                //             this.to_date,
                //             this.form_no,
                //             this.serial_no,
                //             this.invoiceNo,
                //             this.company,
                //         ],
                //     }, //header
                // ],
                insertRows: [{
                    sequence: "break",
                    startRow: 6,
                    proc: "AC_RPT_6010090_01",
                    params: [
                        this.modelSearch.COMPANY_PK,
                    ],
                    dateColumns: [
                        // "INVOICE_DATE",
                        // "CANCEL_DT",
                        // "SIGN_DT_ADJ",
                    ],
                    stringColumns: [
                        "RN",
                        "ITEM_CODE",
                        "ITEM_NAME",
                        "UOM",
                        "USE_YN",
                        "MAP_YN",
                        "ST_DATE",
                        "END_DATE",
                        "BUYER_TAXCODE",
                        "BUYER_NAME", ,
                    ],
                },],
                hideColumns: hiddenCols,
            },];
            if (!report_path) {
                this.salaryStatus = this.$t("template_not_available");
                return;
            }

            const res = await this.$axios.$get("/dso/makereport", {
                responseType: "blob",
                params: {
                    template: report_path,
                    excel: JSON.stringify(excel),
                },
            });
            if (res && res.size > 0) {
                let blob = new Blob([res], {
                    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                });
                saveAs(blob, ["6010090_Item_Invoice"]);
                // let url = window.URL.createObjectURL(blob);
                // window.open(url);
                // this.salaryStatus = this.$t("complete");
            } else {
                this.salaryStatus = this.$t("fail_to_export_report");
            }
        },
        callBackData(datas) {
            this.$emit("callBackData", datas);
        },
        handleReturnedPartner(data) {
            this.modelSearch.PARTNER_PK = data.PK;
            this.modelSearch.PARTNER = `${data.PARTNER_ID}`

        },
        cellClassName(row, columnfield, value, rowdata) {
            return 'grdSYellow';
        },
    }
}
</script>

<style>
.grdSYellow {
    background-color: hsla(0, 100%, 90%, 0.3);
}
</style>
