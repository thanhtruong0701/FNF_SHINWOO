<template>
<v-container fluid class="pa-1 PY-0" v-resize="onResize">
    <v-row dense>
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2" v-show="false">
                        <BaseSelect :label="$t('biz_place')" v-model="selectedBizplace" :lstData="bizplaceList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput ref="txtPartnerID" :label="$t('partner')" v-model="txtPartnerID" @dblClick="openPartnerDialog" readonly>
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txtPartnerID='',txtPartnerName='',txtPartnerPK=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="3" v-show="false">
                        <GwRadioGroup slot="3" row :items="typedateList" v-model="type_date" />
                        <!-- <BaseSelect :label="$t('type_date')" v-model="type_date" :lstData="typedateList" item-text="NAME" item-value="CODE" title="ACAAP01 Common code" /> -->
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('from_date')" v-model="from_date" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker today :label="$t('to_date')" v-model="to_date" />
                    </v-col>
                    <v-spacer></v-spacer>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch" :disabled="isProcessing" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="onExportExcel" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row dense>

                </v-row>
            </v-card>
        </v-col>
    </v-row>

    <v-row dense>
        <v-col cols="12">
            <!-- <DxDataGrid ref="grid_RATE" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :height="limitHeight" :show-borders="true" :show-row-lines="true" :loadPanel="{
              enabled: true,
              text: $t('is_loading', 'common')
            }" key-expr="PK" @row-updated="onCellChanged" @selection-changed="onSelectionChanged" :columns="grdHeader">
                <DxPaging :page-size="dataList.length" />
                <DxKeyboardNavigation :edit-on-key-press="true" />
                <DxSelection mode="single" v-if="true" />
            </DxDataGrid> -->
            <DataGridView ref="grid_RATE" :max_height="limitHeight" :onRowPrepared="onRowPreparedGrd" :header="grdHeader" select_mode="Single" sel_procedure="ac_sel_6050095_1" :filter_paras="[selectedCompany, txtPartnerPK, from_date, to_date, type_date, selectedBizplace]" />

        </v-col>
    </v-row>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",
    /*--------------- components ------------------------------*/
    components: {
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        datePicker: () => import("@/components/control/DatePicker")
    },
    /*--------------- data ------------------------------*/
    data: () => ({
        actionDialog: false,
        companyList: [],
        from_date: "",
        to_date: "",
        selectedCompany: "ALL",
        txtPartnerID: "",
        txtPartnerName: "",
        txtPartnerPK: "",

        dataList: [],
        selectList: [],
        beforeDataUpdate: [],
        // typedateList: [],
        type_date: "AP_TRANS",
        selectedBizplace: "",
        bizplaceList: [],
    }),

    /*--------------- created ------------------------------*/
    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
    },

    /*--------------- computed ------------------------------*/

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 220;
        },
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
        grdHeader() {
            const self = this;
            const head1 = [{
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t("account_code")
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t("account_name")
                },
                {
                    dataField: "PO_NO",
                    caption: this.$t("po_no")
                },
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("item_code")
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name")
                },
                {
                    dataField: "SPEC",
                    caption: this.$t("spec")
                },
                {
                    dataField: "QTY",
                    caption: this.$t("qty"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    }
                },
                {
                    dataField: "U_PRICE",
                    caption: this.$t("u_price"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    }
                },
                {
                    dataField: "AMOUNT",
                    caption: this.$t("amount"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    }
                },
                {
                    dataField: "VAT_AMT",
                    caption: this.$t("vat_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    }
                },
                {
                    dataField: "DEBIT_AMT",
                    caption: this.$t("debit_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    }
                },
                {
                    dataField: "CREDIT_AMT",
                    caption: this.$t("credit_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    }
                },
                {
                    dataField: "BAL_AMT",
                    caption: this.$t("bal_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    }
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

        txtPartnerID(val) {
            if (!val) {
                this.txtPartnerPK = "";
                this.txtPartnerName = "";
            }
        }
    },
    /*--------------- mounted ------------------------------*/

    mounted() {},

    /*---------------------- methods -------------------------*/
    methods: {
        /*-------Get company list   ---------------*/
        async getCompanyList() {
            this.companyList = await this._getCompany();
            this.selectedCompany = this.companyList[0].PK;

            // this.typedateList = await this._getCommonCode("ACAAP01", this.selectedCompany)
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
            if (!this.txtPartnerPK) {
                this.$refs.txtPartnerID.focus();
                return this.showNotification(
                    "warning",
                    this.$t("please_select_partner"),
                    "",
                    4000
                );
            }
            this.$refs.grid_RATE.loadData();
        },
        /*-------openPartnerDialog ---------------*/
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        /*-------mappingPartner ---------------*/
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID + ' - ' + item.PARTNER_NAME;
            this.txtPartnerName = item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        /*-------onExportExcel ---------------*/
        async onExportExcel() {
            try {
                if (!this.txtPartnerPK) {
                    this.$refs.txtPartnerID.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_partner"),
                        "",
                        4000
                    );
                }
                const data_seach = [
                    this.selectedCompany,
                    this.txtPartnerPK,
                    this.from_date,
                    this.to_date
                ];
                this.processingDialog = true;
                const res = await this.$axios.$get("/report/rpt6050095/report1", {
                    responseType: "blob",
                    params: {
                        proc: "ac_rpt_6050095",
                        para: data_seach
                    }
                });
                //console.log(res);
                if (res) {
                    this.processingDialog = false;
                    this.showNotification(
                        "success",
                        this.$t("export_report_successful"),
                        "",
                        4000
                    );
                    let blob = new Blob([res], {
                        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    });
                    // let url = window.URL.createObjectURL(blob);
                    let url = (window.URL ?
                        window.URL :
                        window.webkitURL
                    ).createObjectURL(blob);
                    //console.log(url)
                    window.open(url);
                } else {
                    this.processingDialog = false;
                    this.showNotification(
                        "danger",
                        this.$t("fail_to_export_report"),
                        "",
                        4000
                    );
                }
            } catch (e) {
                this.processingDialog = false;
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        onRowPreparedGrd(e) {
            if (e.rowType == "data") {
                if (e.data.ORD == '3' || e.data.ORD == '4') {
                    e.rowElement.style.backgroundColor = "#EEFF41";
                } 
            }
        },
    }
};
</script>
