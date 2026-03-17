<template>
<v-container fluid class="px-0 pt-0 pa-1">
    <v-row dense>
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-1">
                    <v-col cols="2">
                        <BaseSelect item-value="PK" item-text="TEXT" :lstData="companyList" v-model="selectedCompany" :label="$t('company')" />
                        <!-- <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" class="white">
              </v-select> -->
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="selectedBizplace" :lstData="bizplaceList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="3">
                        <GwRadioGroup slot="8" row :items="typedateList" v-model="type_date" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker v-model="Month_fr" start :label="$t('from_month')" month @change="onChangeField('dtMonthFrom')" />
                        <!--               <date-control type="months" @returnValue="Month_fr = $event"></date-control>
 -->
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker v-model="Month_to" start :label="$t('to_month')" month @change="onChangeField('dtMonthTo')" />
                        <!--               <date-control type="months" @returnValue="Month_to = $event"></date-control>
 -->
                    </v-col>
                    <v-col cols="2" />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExportExcel" v-show="false" />
                    </div>

                </v-row>
                <partner-dialog ref="partnerDialog" @returnPartnerInfo="mappingPartner"></partner-dialog>
            </v-card>
        </v-col>
    </v-row>

    <v-row dense>
        <v-col cols="12">
            <DataGridView ref="grid_RATE" :max_height="limitHeight" :header="grdHeader" select_mode="Single" sel_procedure="ac_sel_6050099_1" :filter_paras="[selectedCompany, Month_fr, Month_to, selectedBizplace, type_date]" :onRowPrepared="onRowPreparedGrd" />

            <!-- <DxDataGrid ref="grid_RATE" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :height="limitHeight" :show-borders="true" :show-row-lines="true" :onRowPrepared="onRowPreparedGrd" :loadPanel="{
              enabled: true,
              text: $t('is_loading', 'common')
            }" @row-updated="onCellChanged" @selection-changed="onSelectionChanged" :columns="grdHeader">
                    <DxPaging :page-size="dataList.length" />
                    <DxKeyboardNavigation :edit-on-key-press="true" />
                    <DxSelection mode="single" v-if="true" />

                </DxDataGrid> -->
        </v-col>
    </v-row>
</v-container>
</template>

<script>
import {
    DxGroupItem,
} from 'devextreme-vue/data-grid';
export default {
    layout: "default",
    middleware: "user",
    /*--------------- components ------------------------------*/
    components: {
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        DateControl: () => import("@/components/control/DateControl"),
        DxGroupItem
    },
    /*--------------- data ------------------------------*/
    data: () => ({
        actionDialog: false,
        companyList: [],
        Month_fr: "",
        Month_to: "",
        selectedCompany: "ALL",
        txtPartnerID: "",
        txtPartnerName: "",
        txtPartnerPK: "",

        dataList: [],
        selectList: [],
        beforeDataUpdate: [],
        selectedBizplace: "",
        bizplaceList: [],
        type_date: "AP_STOCK",
    }),

    /*--------------- created ------------------------------*/
    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
    },

    /*--------------- computed ------------------------------*/

    computed: {
        typedateList() {
            return [{
                    value: "AP_STOCK",
                    text: this.$t('settlement')
                },
                {
                    value: "IN_STOCK",
                    text: this.$t('occurrence')
                },
                {
                    value: "AP_TRANS",
                    text: this.$t('trans_date')
                }
            ]
        },
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 220;
        },
        grdHeader() {
            const self = this;
            const head1 = [{
                    dataField: "MM",
                    caption: this.$t("mm"),

                },
                {
                    caption: this.Month_fr.substring(0, 4),
                    columns: [{
                            caption: this.$t("ar"),
                            columns: [{
                                    dataField: "THIS_AR_AMT",
                                    caption: this.$t("this_ar_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                                {
                                    dataField: "THIS_VAT_OUT_AMT",
                                    caption: this.$t("this_vat_out_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                                {
                                    dataField: "RATE1",
                                    caption: this.$t("rate1"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                            ]
                        },
                        {
                            caption: this.$t("ap"),
                            columns: [{
                                    dataField: "THIS_AP_AMT",
                                    caption: this.$t("this_ap_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                                {
                                    dataField: "THIS_VAT_IN_AMT",
                                    caption: this.$t("this_vat_in_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                                {
                                    dataField: "RATE2",
                                    caption: this.$t("rate2"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                            ]
                        },
                    ]
                },
                {
                    caption: Number(this.Month_fr.substring(0, 4)) - 1,
                    columns: [{
                            caption: this.$t("ar"),
                            columns: [{
                                    dataField: "LAST_AR_AMT",
                                    caption: this.$t("last_ar_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                                {
                                    dataField: "LAST_VAT_OUT_AMT",
                                    caption: this.$t("last_vat_out_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                            ]
                        },
                        {
                            caption: this.$t("ap"),
                            columns: [{
                                    dataField: "LAST_AP_AMT",
                                    caption: this.$t("last_ap_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                                {
                                    dataField: "LAST_VAT_IN_AMT",
                                    caption: this.$t("last_vat_in_amt"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 0)}`;
                                    }
                                },
                            ]
                        }
                    ]
                }
            ];
            return head1;
        }
    },

    /*--------------- watch ------------------------------*/

    watch: {
        selectedCompany(value) {
            if (value && this.isProcess == false) {
                this.isProcess = true;

                this.getbizplaceList();
            }
        },

    },
    /*--------------- mounted ------------------------------*/

    mounted() {},

    /*---------------------- methods -------------------------*/
    methods: {
        /*-------Get company list   ---------------*/
        async getCompanyList() {
            this.companyList = await this._getCompany();
            this.selectedCompany = this.companyList[0].PK;
        },
        async getbizplaceList() {
            const dso = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V3',
                para: [this.selectedCompany, this.user.PK]
            };

            this.bizplaceList = await this._dsoCall(dso, "select", false);
        },

        /*-------Search ---------------*/
        async onSearch() {

            this.$refs.grid_RATE.loadData();
        },
        /*-------openPartnerDialog ---------------*/
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        /* --onRowPreparedGrd --*/
        onRowPreparedGrd(e) {
            if (e.rowType == "data") {
                if (e.data.MM_ORG == 'Q') {
                    e.rowElement.style.backgroundColor = "#EF9A9A";
                } else if (e.data.MM_ORG == '년') {
                    e.rowElement.style.backgroundColor = "#A5D6A7";
                }
            }
        },
        /*-------mappingPartner ---------------*/
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        /*-------summaryFooter ---------------*/
        summaryFooter({
            value
        }) {
            return `${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
        },
        /*-------onExportExcel ---------------*/
        async onExportExcel() {

            const data_seach = [
                this.selectedCompany,
                this.Month_fr,
                this.Month_to,
                this.txtPartnerID,
                this.txtPartnerPK
            ];
            this.processingDialog = true;
            try {
                const result = await this.$axios.$get("/report/rpt6050099/report1", {
                    responseType: "blob",
                    params: {
                        proc: "ac_rpt_6050099_1",
                        para: data_seach
                    }
                });
                //console.log(res);

                if (result) {

                    this._ExcelSaveAs(result, "rpt_6050099.xlsx");
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        onChangeField(obj) {
            switch (obj) {
                case 'dtMonthFrom':
                    var _yearFrom = this.Month_fr.substr(0, 4);
                    var _yearTo = this.Month_to.substr(0, 4);
                    if (_yearFrom != _yearTo) {
                        this.Month_to = this.Month_fr;
                    }
                    break;
                case 'dtMonthTo':
                    var _yearFrom1 = this.Month_fr.substr(0, 4);
                    var _yearTo1 = this.Month_to.substr(0, 4);
                    if (_yearFrom1 != _yearTo1) {
                        this.Month_fr = this.Month_to;
                    }
                    break;
            }
        }

    }
};
</script>
