<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col md="12" fluid class="pa-1">
            <v-card class="pa-2 py-0" outlined tile>
                <v-row no-gutters>
                    <v-col cols="3" class="pl-2 pt-3">
                        <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany"></v-select>
                    </v-col>
                    <!-- biz place-->
                    <v-col cols="3" class="pl-2 pt-3">
                        <v-select dense outlined :rules="validationRule.require" hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-2 pt-3">
                        <v-text-field ref="txtItemName" clearable dense hide-details :label="$t('item')" @keypress.enter="search" outlined @dblclick="openGroupItemtDialog" v-model="txtItemName">
                        </v-text-field>
                    </v-col>
                    <!-- Account code -->
                    <v-col cols="3" class="pl-2 pt-3">
                        <v-text-field ref="txtAccountCode" clearable dense hide-details :label="$t('account_code')" @keypress.enter="search" outlined @dblclick="openAccountDialog" v-model="txtAccountCode">
                        </v-text-field>
                    </v-col>
                    <v-col cols="1" dense align="right" class="pt-3">
                        <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                                <v-btn icon tile color="cyan darken-1" :disabled="isProcessing" @click="On_Click()" v-on="on">
                                    <v-icon>mdi-magnify</v-icon>
                                </v-btn>
                            </template>
                            <span>{{ $t("search") }}</span>
                        </v-tooltip>
                        <v-tooltip bottom>
                            <template v-slot:activator="{ on }">
                                <v-btn icon v-show="false" tile v-on="on" color="success" :disabled="isProcessing" @click="OnPrint">
                                    <v-icon>mdi-file-excel</v-icon>
                                </v-btn>
                            </template>
                            <span>{{ $t('excel') }}</span>
                        </v-tooltip>
                    </v-col>
                </v-row>
                <v-row no-gutters>
                    <v-col cols="3" class="pl-2 pt-3">
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="6">
                                <datePicker outlined dense :defaultType="'startOfMonth'" :inputValue="from_date" :label="$t('from_date')" @returnValue="from_date = $event"></datePicker>
                            </v-col>
                            <v-col md="6" class="pl-2">
                                <datePicker outlined dense :inputValue="to_date" :label="$t('to_date')" @returnValue="to_date = $event"></datePicker>
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="3" class="pl-2 pt-3">
                        <v-select outlined dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="statusList" v-model="selectedStatus"></v-select>
                    </v-col>
                    <v-col cols="2" class="pl-2 pt-3">
                        <v-text-field clearable dense hide-details :label="$t('voucher_no')" outlined v-model="txtVoucherNo">
                        </v-text-field>
                    </v-col>
                    <v-col cols="3" class="pl-2 pt-3">
                        <v-text-field clearable dense hide-details :label="$t('invoice_no')" outlined v-model="txtInvoiceNo">
                        </v-text-field>
                    </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" class="pa-1">
                        <DataGridView ref="grdMaster" 
                            :header="HeaderMaster" 
                            sel_procedure="AC_SEL_6050115" 
                            upd_procedure="" 
                            select_mode="Single" 
                            :update_paras="[]" 
                            :filter_paras="[
                                this.selectedCompany,
                                this.lstBizPlace,
                                this.from_date,
                                this.to_date,
                                this.txtItemCode,   
                                this.TAC_ABACCTCODE_PK,
                                this.selectedStatus,
                                this.txtInvoiceNo,
                                this.txtVoucherNo,
                            ]" 
                            :is_allow_paste="false" 
                            :max_height="limitHeight * 0.7" 
                            @cellClick="onCellClick" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col md="12" fluid class="pa-1">
            <v-card class="pa-2 py-0" outlined tile>
                <v-row align="center" justify="space-between" no-gutters>

                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" class="pa-1">
                        <v-col md="12" class="pa-1">
                            <DataGridView ref="grdDetail" 
                                :header="HeaderDTL" 
                                sel_procedure="AC_SEL_6050115_DTL" 
                                upd_procedure="" 
                                select_mode="Single" 
                                :update_paras="[]" 
                                :filter_paras="[
                                    this.MST_PK,
                                ]" 
                            :is_allow_paste="false" 
                            :max_height="limitHeight * 0.6" />
                        </v-col>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <item-acc-group-dialog ref="groupItemDialog" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
</v-container>
</template>

<script>
export default {

    layout: 'default',
    middleware: 'user',

    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
        transactionTypeDialog: () =>
            import("@/components/dialog/TransactionTypeDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
    },

    data: () => ({
        selectedCompany: "",
        companyList: [],
        from_date: "",
        to_date: "",

        txtItemName: "",
        txtItemCode: "",
        TAC_ITEM_PK: "",
        txtAccountCode: "",
        TAC_ABACCTCODE_PK: "",
        statusList: [],
        selectedStatus: "",
        txtVoucherNo: "",
        txtInvoiceNo: "",

        txtWH_PK: "ALL",
        txt_cusk_pk: "",
        txt_takein_on: "",
        bizPlaceList: [],
        lstBizPlace: "",

        MST_PK: "",

    }),
    watch :{
        txtItemName(val){
            if (!val) {
                this.TAC_ITEM_PK = "";
                this.txtItemCode = "";
            }
        },
        txtAccountCode(val) {
            if (!val) {
                this.TAC_ABACCTCODE_PK = "";
            }
        }
    },
    async created() {
        //this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        this.companyList = await this._getCompanyByUser(this.user.PK);
        this.selectedCompany =
            this.user.TCO_COMPANY_PK > 0 ?
            this.user.TCO_COMPANY_PK :
            this.companyList[0].PK;
        const self = this;

        const commoncode = await this._getCommonCode2(
            [
                "ACBG0010",
            ],
            this.selectedCompany
        );
        this.statusList = commoncode[0];
        this.statusList.push({
            CODE: "",
            NAME: this.$t("all")
        });
        this.getBizPlaceList();

    },
    mounted() {},

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },

        limitHeight() {
            return this.windowHeight - 300;
        },
        HeaderMaster() {
            return [{
                    caption: this.$t("item"),
                    columns: [{
                            dataField: "ITEM_CODE",
                            caption: this.$t("code"),
                            allowEditing: false,
                        },
                        {
                            dataField: "ITEM_NAME",
                            caption: this.$t("name"),
                            allowEditing: false,
                        }
                    ]
                },
                {
                    caption: this.$t("account"),
                    width: "200",
                    columns: [{
                            dataField: "AC_CD",
                            caption: this.$t("code"),
                            allowEditing: false
                        },
                        {
                            dataField: "AC_NM",
                            caption: this.$t("name"),
                            allowEditing: false
                        }
                    ]
                }, {
                    dataField: "TR_CCY",
                    caption: this.$t("ccy"),
                    allowEditing: false,
                },
                {
                    caption: this.$t("org_amount"),
                    columns: [{
                            dataField: "AP_TRFAMT",
                            caption: this.$t("trans"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: "AP_TRAMT",
                            caption: this.$t("book"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        }
                    ]
                },
                {
                    caption: this.$t("allocate_amount"),
                    columns: [{
                            dataField: "ALLOCATE_AMT_TRANS",
                            caption: this.$t("trans"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: "ALLOCATE_AMT_BOOK",
                            caption: this.$t("book"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        }
                    ]
                },
                {
                    dataField: "VAT_REMARK2",
                    caption: this.$t("imp_tax"),
                    allowEditing: false, 
                },
                {
                    caption: this.$t("actual_amount"),
                    columns: [{
                            dataField: "TRANS_AMT_ALLOCATE",
                            caption: this.$t("trans"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: "BOOKS_AMT_ALLOCATE",
                            caption: this.$t("book"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        }
                    ]
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
                    allowEditing: false
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    allowEditing: false
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no"),
                    allowEditing: false
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("voucher_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                }
            ];
        },
        HeaderDTL() {
            return [{
                    caption: this.$t("item"),
                    columns: [{
                            dataField: "ITEM_CODE",
                            caption: this.$t("code"),
                            allowEditing: false,
                        },
                        {
                            dataField: "ITEM_NAME",
                            caption: this.$t("name"),
                            allowEditing: false,
                        }
                    ]
                },
                {
                    caption: this.$t("account"),
                    width: "200",
                    columns: [{
                            dataField: "AC_CD",
                            caption: this.$t("code"),
                            allowEditing: false
                        },
                        {
                            dataField: "AC_NM",
                            caption: this.$t("name"),
                            allowEditing: false
                        }
                    ]
                },
                {
                    caption: this.$t("allocate_amount"),
                    columns: [{
                            dataField: "TRANS_AMT_ALLOCATE",
                            caption: this.$t("trans"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        },
                        {
                            dataField: "BOOKS_AMT_ALLOCATE",
                            caption: this.$t("book"),
                            allowEditing: false,
                            dataType: 'number',
                            formatFloat: 2,
                            summaryType: 'sum',
                        }
                    ]
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    allowEditing: false
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no"),
                    allowEditing: false
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("voucher_date"),
                    allowEditing: false,
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("remark"),
                    allowEditing: false,
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("remark2"),
                    allowEditing: false,
                }
            ];
        }
    },

    methods: {
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD + " " + item.AC_NM;
            this.TAC_ABACCTCODE_PK = item.PK;
        },
        openGroupItemtDialog() {
            this.$refs.groupItemDialog.dialogIsShow = true;
        },
        mappingItem(item) {
            this.TAC_ITEM_PK = item.PK;
            this.txtItemName = item.ITEM_CODE + " - " + item.ITEM_NAME;
            this.txtItemCode = item.ITEM_CODE;
        },
        On_Click() {
            this.$refs.grdMaster.loadData();
            this.MST_PK == ""
            this.$refs.grdDetail.Clear();
        },
        onCellClick(item) {
            this.MST_PK = item.data.PK;
            this.$refs.grdDetail.loadData();
        },
        async OnPrint() {
            const cbo_ReportExcel = await this._getCommonCode('ACRPT01', this.selectedCompany);
             var BizPlace_info    = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var report_info = cbo_ReportExcel.find(x => x.CODE == "6050115");
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            var param = [{
                P_RPT_ID: report_info.VAL1,
                P_RPT_URL: report_info.VAL2,
                P_RPT_FILE: report_info.VAL3,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.selectedCompany,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_FR_DATE: this.from_date,
                P_FR_TO: this.to_date,
                P_ITEM_CODE : this.txtItemCode,
                P_ACC_PK: this.TAC_ABACCTCODE_PK,
                P_STATUS : this.selectedStatus,
                P_INVOICE_NO: this.txtInvoiceNo,
                P_VOUCHER_NO: this.txtVoucherNo,
                P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1

            }];
            console.log(param);
            var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {

                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },
        async getBizPlaceList() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            };
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }
        }
    }
}
</script>
