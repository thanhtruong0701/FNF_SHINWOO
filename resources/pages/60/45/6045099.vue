<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('type')" v-model="selArApType" :lstData="cboArApType" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('account_code')" v-model="txt_AC_NM" @dblClick="On_Click('ACC')" readonly>
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="On_Click('ACC')">mdi-window-restore</v-icon>
                                    </template>
                                    <span>{{ $t('show_account') }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                    </template>
                                    <span>{{ $t('reset') }}</span>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('partner')" v-model="txt_PARTNER_NM" @dblClick="On_Click('PARTNER')" readonly>
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="On_Click('PARTNER')">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_PARTNER_CD = '', txt_PARTNER_NM = '', txt_PARTNER_PK = ''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="1">
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="On_Click('SEARCH')" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onPrint" />
                        </div>
                    </v-col>
                </v-row>
                <v-row dense class="pl-1 pr-1 pb-1">
                    <v-col cols="1">
                        <BaseDatePicker month default :label="$t('month')" v-model="dtMonth" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('trans_fr_date')" v-model="dt_from" start :clearable="true" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('trans_to_date')" v-model="dt_to" today :clearable="true" />
                    </v-col>
                    <v-col cols="2">
                        <BaseDatePicker :label="$t('invoice_date')" v-model="dt_INVOICE" today />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('invoice_no')" v-model="txt_INVOICE_NO" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('serial_no')" v-model="txt_SERIAL_NO" />
                    </v-col>
                    <v-col cols="3">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense class="pa-2">
        <v-col cols="12">
            <BaseTabs @tabchanged="On_change_Tab" ref="tabs">
                <BaseTab :name="$t('summary')">
                    <BaseGridView ref="grdSummary" :header="[
                                            {
                                                dataField: 'ROWNUMBER',
                                                caption: this.$t('no'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'AC_CD',
                                                caption: this.$t('ac_cd'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'AC_NM',
                                                caption: this.$t('ac_nm'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'PARTNER_ID',
                                                caption: this.$t('partner_id'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'PARTNER_NAME',
                                                caption: this.$t('partner_name'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'VOUCHER_NO',
                                                caption: this.$t('voucher_no'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'SERIAL_NO',
                                                caption: this.$t('serial_no'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'INVOICE_DATE',
                                                caption: this.$t('invoice_date'),
                                                allowEditing: false,
                                                dataType: 'date'
                                            },
                                            {
                                                dataField: 'INVOICE_NO',
                                                caption: this.$t('invoice_no'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'CCY',
                                                caption: this.$t('ccy'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'BEGIN_TRANS_AMT',
                                                caption: this.$t('begin_trans_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 2,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'BEGIN_BOOKS_AMT',
                                                caption: this.$t('begin_books_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 0,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'DR_TRANS_AMT',
                                                caption: this.$t('dr_trans_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 2,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'DR_BOOKS_AMT',
                                                caption: this.$t('dr_books_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 0,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'CR_TRANS_AMT',
                                                caption: this.$t('cr_trans_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 2,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'CR_BOOKS_AMT',
                                                caption: this.$t('cr_books_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 0,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'END_TRANS_AMT',
                                                caption: this.$t('end_trans_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 2,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'END_BOOKS_AMT',
                                                caption: this.$t('end_books_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 0,
                                                summaryType: 'sum',
                                            }
                                            ]" sel_procedure="AC_SEL_6045099_01" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[
                                    this.tab_control, 
                                    this.sel_Company, 
                                    this.dt_from, 
                                    this.dt_to, 
                                    this.txt_AC_PK, 
                                    this.txt_PARTNER_PK, 
                                    this.txt_INVOICE_NO,
                                    this.dt_INVOICE, 
                                    this.txt_SERIAL_NO,
                                    this.sel_BizPlace,
                                    this.selArApType
                                ]" :filterRow="true" :is_allow_paste="false" :max_height="limitHeight" />
                </BaseTab>
                <BaseTab :name="$t('detail')">
                    <BaseGridView ref="grdDetail" :header="[
                                            {
                                                dataField: 'ROWNUMBER',
                                                caption: this.$t('no'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'AC_CD',
                                                caption: this.$t('ac_cd'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'AC_NM',
                                                caption: this.$t('ac_nm'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'PARTNER_ID',
                                                caption: this.$t('partner_id'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'PARTNER_NAME',
                                                caption: this.$t('partner_name'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'SERIAL_NO',
                                                caption: this.$t('serial_no'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'INVOICE_DATE',
                                                caption: this.$t('invoice_date'),
                                                allowEditing: false,
                                                dataType: 'date'
                                            },
                                            {
                                                dataField: 'INVOICE_NO',
                                                caption: this.$t('invoice_no'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'CCY',
                                                caption: this.$t('ccy'),
                                                allowEditing: false
                                            },
                                            {
                                                dataField: 'DR_TRANS_AMT',
                                                caption: this.$t('dr_trans_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 2,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'DR_BOOKS_AMT',
                                                caption: this.$t('dr_books_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 0,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'CR_TRANS_AMT',
                                                caption: this.$t('cr_trans_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 2,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'CR_BOOKS_AMT',
                                                caption: this.$t('cr_books_amt'),
                                                allowEditing: false,
                                                dataType: 'number',
                                                formatFloat: 0,
                                                summaryType: 'sum',
                                            },
                                            {
                                                dataField: 'TR_DATE',
                                                caption: this.$t('tr_date'),
                                                allowEditing: false,
                                                dataType: 'date'
                                            },
                                            {
                                                dataField: 'VOUCHERNO',
                                                caption: this.$t('voucherno'),
                                                allowEditing: false,
                                            },
                                            {
                                                dataField: 'REMARK',
                                                caption: this.$t('remark'),
                                                allowEditing: false,
                                            },
                                            {
                                                dataField: 'REMARK2',
                                                caption: this.$t('remark2'),
                                                allowEditing: false,
                                            },
                                            {
                                                dataField: 'DUE_DATE',
                                                caption: this.$t('due_date'),
                                                allowEditing: false,
                                                dataType: 'date'
                                            },
                                            {
                                                dataField: 'TAC_HGTRH_PK',
                                                caption: this.$t('seq')
                                            },
                                            ]" sel_procedure="AC_SEL_6045099_01" @cellClick="selectInquiryRow" select_mode="Single" @is_process="isProcessing = $event" :filter_paras="[
                                    this.tab_control, 
                                    this.sel_Company, 
                                    this.dt_from, 
                                    this.dt_to, 
                                    this.txt_AC_PK, 
                                    this.txt_PARTNER_PK, 
                                    this.txt_INVOICE_NO,
                                    this.dt_INVOICE, 
                                    this.txt_SERIAL_NO,
                                    this.sel_BizPlace,
                                    this.selArApType
                                ]" :filterRow="true" :is_allow_paste="false" :max_height="limitHeight" />
                </BaseTab>
            </BaseTabs>
        </v-col>
    </v-row>
    <!-- ========================================================= register popup ================================================================================ -->
    <account-dialog ref="accountDialog" :multiSelectMode="muilsel" @returnAccountInfo="mappingAccount" :acc_type="sel_SumPos"></account-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="sel_Company" :AcntType="true" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <GwLoading :visible="showLoading" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import DynamicDialog from "@/components/dialog/DynamicDialog";
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from "@/components/dialog/PartnerDialog";
import accountDialog from "@/components/dialog/AccountDialog";
import AlertDialog from '@/components/dialog/AlertDialog';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        DynamicDialog,
        DatePicker,
        PartnerDialog,
        accountDialog,
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            /*****Pop Up *****/
            muilsel: false,
            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg_acc: "ACC",
            autoSearch: false,
            /**********************/
            showLoading: false,
            cbo_Company: [],
            sel_Company: 0,
            txt_AC_NM: "",
            txt_AC_CD: "",
            txt_AC_PK: "",

            dt_from: "",
            dt_to: "",

            txt_PARTNER_CD: "",
            txt_PARTNER_NM: "",
            txt_PARTNER_PK: "",

            txt_SERIAL_NO: "",

            cbo_Report: [],
            sel_Report: "",

            txt_INVOICE_NO: "",
            dt_INVOICE: "",

            dxg_data_sum: [],
            dxg_data_detail: [],
            tab_control: 0,
            sel_SumPos: "%",
            cbo_BizPlace: [],
            sel_BizPlace: "",

            seqArray: [],
            currentSeq: null,
            selArApType: "",
            dtMonth: "",
            txtBookCcy: ""
        }),
    /*############### created #######################*/
    async created() {
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["ACBG0040"],
            this.sel_Company
        );
        const result = commoncode[0];
        result.forEach(e => {
            if (e.DEF_YN == "Y") {
                this.txtBookCcy = e.CODE;
            }
        });
        // var data_report = [{
        //     CODE: "SUMMARY",
        //     NAME: this.$t("summary")
        // }, {
        //     CODE: "DETAIL",
        //     NAME: this.$t("detail")
        // }]
        // this.cbo_Report = data_report;
        // this.sel_Report = "SUMMARY"
    },
    /*############### watch ######################*/
    watch: {
        async sel_Company(val) {
            if (val) {
                const dso = {
                    type: 'list',
                    selpro: 'SYS_SEL_BIZ_PLACE_V2',
                    para: [val, this.user.PK]
                };

                const result = await this._dsoCall(dso, "select", false);
                if (result) {
                    this.cbo_BizPlace = result;
                    this.sel_BizPlace = result[0].PK;
                } else {
                    this.cbo_BizPlace = [];
                    this.sel_BizPlace = "";
                }
            }
        },
        dtMonth(val) {
            if (val) {
                this.dt_from = this._startMonth(val);
                this.dt_to = this._endMonth(val);
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 300
        },
        cboArApType() {
            let _cboArApType = [{
                CODE: "",
                NAME: this.$t("choose_account")
            }, {
                CODE: "PAYABLE",
                NAME: this.$t("payable")
            }, {
                CODE: "RECEIVABLE",
                NAME: this.$t('receivable')
            }];
            return _cboArApType;
        }
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            } else {
                this.cbo_Company = [];
            }
            let reportlist = await this._getCommonCode('ACRPT01', '');
            reportlist.forEach(e => {
                let chkrpt = e.CODE + "0";
                if (chkrpt.search("6045099") > -1) {
                    this.cbo_Report.push(e);
                }
            });

            if (this.cbo_Report.length > 0) {
                this.sel_Report = this.cbo_Report[0].CODE;
            }
        },
        On_Click(obj) {
            switch (obj) {
                case 'ACC':
                    this.$refs.accountDialog.dialogIsShow = true;
                    break;
                case 'PARTNER':
                    this.$refs.partnerDialog.dialogIsShow = true;
                    break;
                case 'SEARCH':
                    this.OnGetData();
                    break;
            }
        },
        async OnGetData() {
            if (this.txt_AC_PK == "" && this.tab_control == 0 && this.selArApType == "") {

                this.showNotification("warning", this.$t("pls_choose_1_acc"), "", 1000);
                //this.$refs.alertDialog.showAlert("warning", "Warning", "PLS_CHOOSE_1_ACC");
                setTimeout(() => {
                    this.$refs.accountDialog.dialogIsShow = true;
                }, 100);
                return;
            }
            if (this.tab_control == 0) {
                // this.dxg_data_sum = result_data;
                this.$refs.grdSummary.loadData();
            } else {
                // this.dxg_data_detail = result_data;
                this.$refs.grdDetail.loadData();
            }
        },
        mappingAccount(item) {
            this.txt_AC_NM = item.AC_CD + " - " + item.AC_NM;
            this.txt_AC_CD = item.AC_CD;
            this.txt_AC_PK = item.PK;
        },
        onClearACC() {
            this.txt_AC_NM = '';
            this.txt_AC_CD = '';
            this.txt_AC_PK = '';
        },
        handleReturnedPartner(data) {
            this.txt_PARTNER_NM = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
            this.txt_PARTNER_CD = `${data.PARTNER_ID}`;
            this.txt_PARTNER_PK = `${data.PK}`;
        },
        On_change_Tab(val) {
            this.tab_control = this.$refs.tabs.getActiveTabIndex();
            // console.log('vng-154-dvg^_^: > file: 6045099.vue > line 501 > On_change_Tab > val', this.tab_control);
            // this.tab_control = val;
            // this.OnGetData();
        },
        _format_amt({
            value
        }) {
            return `${this._formatNumber(value, 0)}`;
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.TAC_HGTRH_PK
                this.seqArray = this.$refs.grdDetail.getDataSource().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async onPrint() {

            // if (this.sel_Report == 'SUMMARY') {
            // const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            if (this.txt_AC_PK == "" && this.tab_control == 0 && this.selArApType == "") {

                this.showNotification("warning", this.$t("pls_choose_1_acc"), "", 1000);
                //this.$refs.alertDialog.showAlert("warning", "Warning", "PLS_CHOOSE_1_ACC");
                setTimeout(() => {
                    this.$refs.accountDialog.dialogIsShow = true;
                }, 100);
                return;
            } 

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
                P_TAB: this.sel_Report == 'SUMMARY' ? "0" : "1",
                P_COMPANY: this.sel_Company,
                P_ACC_PK: this.txt_AC_PK,
                P_FR_DATE: this.dt_from,
                P_FR_TO: this.dt_to,
                P_PARTNER_PK: this.txt_PARTNER_PK,
                P_INVOICE_NO: this.txt_INVOICE_NO,
                P_DATE_INVOICE: this.dt_INVOICE,
                P_SERIAL_NO: this.txt_SERIAL_NO,
                P_SELARAPTYPE: this.selArApType,
                P_BOOK_CCY: this.txtBookCcy,
                P_TCO_BUSPLACE_PK: this.sel_BizPlace
            }];
            var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
            this.showloading = true;
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                if (result) {
                    this.showloading = false;
                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showloading = false;
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showloading = false;
                this.showNotification("danger", e.message, "", 4000);
            }
            this.showloading = false;
            // } else {
            //     const cbo_ReportExcel = await this._getCommonCode('ACRPT01', '');
            //     var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            //     var report_info = cbo_ReportExcel.find(x => x.CODE == "6045099_DETAIL");
            //     if (this.txt_AC_CD == "") {
            //         this.$refs.txt_AC_CD.focus();
            //         return this.showNotification(
            //             "warning",
            //             this.$t("please_select_account_code"),
            //             "",
            //             5000
            //         );
            //         return;
            //     }

            //     if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
            //         var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
            //         this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
            //         return;
            //     }
            //     var param = [{
            //         P_RPT_ID: report_info.VAL1,
            //         P_RPT_URL: report_info.VAL2,
            //         P_RPT_FILE: report_info.VAL3,
            //         P_COMP_ID: company_info.PARTNER_ID,
            //         P_COMP_NM: company_info.TEXT,
            //         P_COMP_TAX: company_info.TAX_CODE,
            //         P_COMP_ADD: company_info.ADDR1,
            //         P_TAB: '1',
            //         P_COMPANY: this.sel_Company,
            //         P_ACC_PK: this.txt_AC_PK,
            //         P_FR_DATE: this.dt_from,
            //         P_FR_TO: this.dt_to,
            //         P_PARTNER_PK: this.txt_PARTNER_PK,
            //         P_INVOICE_NO: this.txt_INVOICE_NO,
            //         P_DATE_INVOICE: this.dt_INVOICE,
            //         P_SERIAL_NO: this.txt_SERIAL_NO
            //     }];
            //     var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
            //     var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

            //     try {
            //         const result = await this.$axios.$get(url_path, {
            //             responseType: "blob",
            //             params: {
            //                 para: param
            //             }
            //         });
            //         if (result) {

            //             this._ExcelSaveAs(result, file_nm);
            //         } else {
            //             this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
            //         }
            //     } catch (e) {
            //         this.showNotification("danger", e.message, "", 4000);
            //     }
            // }

        }
    },
};
/*==================================================================== END export default  ========================================================================================*/
</script> <!--VNG-154 DVG-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
