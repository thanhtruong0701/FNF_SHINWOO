<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card tile>
                        <v-container fluid class="py-1">
                            <v-row dense align="center" justify="space-between">
                                <!-- Company -->
                                <v-col lg="2" sm="6" cols="12">
                                    <v-select cache-items clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="OnChangeCompany"></v-select>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-select dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBiz_Place"></v-select>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field clearable dense hide-details v-model="txtPartnerPK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details readonly :label="$t('ar_code')" @dblclick="openPartnerDialog" v-model="txtPartnerID"></v-text-field>
                                </v-col>

                                <v-col lg="2" cols="12" class="py-1">
                                    <v-text-field v-model="txtAccount_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details readonly :label="$t('account_cd')" @dblclick="openAccountDialog" v-model="txtAccount_CD"></v-text-field>
                                </v-col>

                                <v-col lg="2" cols="12">
                                    <v-text-field v-model="txtPL_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details :label="$t('pl_cd')" @dblclick="openPLUnitDialog" v-model="txtPL_CD"></v-text-field>
                                </v-col>

                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSeq"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('cino')" v-model="txtCINo"></v-text-field>
                                </v-col>

                                <!-- Proposed From/To -->
                                <v-col lg="2" sm="12" cols="12" class="d-flex align-center">
                                    <date-picker :label="$t('proposed_from')" @returnValue="transDateFrom = $event"></date-picker>
                                    <div class="mx-1"></div>
                                    <date-picker :label="$t('proposed_to')" @returnValue="transDateTo = $event"></date-picker>
                                </v-col>
                                <!-- Voucher No/Seq -->
                                <v-col lg="3" sm="12" cols="12" class="d-flex align-center">
                                    <v-text-field clearable dense hide-details class="mr-2" :label="$t('voucher_no')" v-model="txtVoucherNo"></v-text-field>
                                    <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="lstVoucher_Type"></v-select>
                                </v-col>

                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details readonly :label="$t('invoice_no')" v-model="txtInvoice_No"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details readonly :label="$t('po_no')" v-model="txtPO_No"></v-text-field>
                                </v-col>

                                <!-- Biz Place -->
                                <v-col lg="2" cols="12">
                                    <v-select dense cache-items hide-details item-value="CODE" item-text="NAME" :label="$t('type')" :items="typeList" v-model="lstType"></v-select>
                                </v-col>

                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details readonly :label="$t('style_no')" v-model="txtStyle_No"></v-text-field>
                                </v-col>
                                <!--Report Type -->
                                <v-col lg="1" cols="12">
                                    <v-select dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('report_type')" :items="reportTypeList" v-model="lstReport_Type"></v-select>
                                </v-col>
                                <!-- Buttons -->
                                <v-col lg="1" sm="6" cols="12" class="text-sm-right text-center">
                                    <div class="d-flex">
                                        <BaseButton icon_type="execl"   :btn_text="$t('print')"  :disabled="false" @onclick="onExportExcel" />
                                        <BaseButton icon_type="search"  :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
                                    </div>
                                    <!-- <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-btn icon v-show="true" tile :color="currentTheme" @click="onExportExcel" :disabled="!btnPrint">
                                                <v-icon v-on="on">mdi-file-excel</v-icon>
                                            </v-btn>
                                        </template>
                                        <span>{{ $t('report') }}</span>
                                    </v-tooltip>
                                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn> -->
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <DataGridView ref="gridSearch" :header="deInquiryHeaders" :max_height="limitHeight" select_mode="Single" sel_procedure="" :filter_paras="[]" :filterRow='true' />

                    <!-- <DxDataGrid column-resizing-mode="widget" ref="gridSearch" :data-source="dxg_gridSearch" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="true" :columns="deInquiryHeaders" :height="limitHeight" :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" :no-data-text="$t('no_data')" :paging="{ pageSize: dxg_gridSearch.length }" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                        <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                        <DxSummary>
                            <DxTotalItem column="TR_FAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter" />
                            <DxTotalItem column="TR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter" />
                            <DxTotalItem column="PAY_FAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter" />
                            <DxTotalItem column="PAY_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter" />
                            <DxTotalItem column="BALANCE_FAMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter" />
                            <DxTotalItem column="BALANCE_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter" />
                        </DxSummary>
                    </DxDataGrid> -->
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLUnit"></cost-center-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
    <dynamic-dialog ref="directInDialog" :autoSearch="true" :dialogTitle="dialogTitle" :codeLabel="$t('code')" :nameLabel="$t('name')" :procedure="'AC_SEL_DIRECT_INDIRECT_CODE'" :moreParas="moreParas" @returnData="handleReturnedCode"></dynamic-dialog>
</v-container>
</template>

<script>
import moment from "moment"
import PlUnitDialog from "@/components/dialog/PlUnitDialog";
export default {
    layout: 'default',
    middleware: 'user',

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        AccountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        PlUnitDialog
    },

    data: () => ({
        txtStyle_No: '',
        txtPO_No: '',
        txtSeq: '',
        txtCINo: '',
        txtVoucherNo: '',
        txtCustomer_CD: '',
        txtCustomer_NM: '',
        txtCustomer_Pk: '',
        txtPL_NM: '',
        typeList: [],
        lstType: '',
        fromNoList: [],
        lstFrom_No: '',
        lstSerial_No: '',
        serialNoList: [],
        txtInvoice_No: '',
        eiStatusList: [],
        lstEiStatus: '',
        invoiceTypeList: [],
        lstInvoiceType: '',
        lstReport_Type: '',
        txtPL_CD: '',
        txtPL_PK: '',
        originList: [],
        lstOrigin: '',
        companyList: [],
        lstCompany: null,
        voucherNo: '',
        seq: '',
        languageList: [],
        selectedLang: '',
        status: '2',
        transDateFrom: '',
        transDateTo: '',
        slipStatusList: [],
        voucherTypeList: [],
        lstVoucher_Type: '',
        lstSlip_Status: '',
        accCodeType: null,
        btnPrint: true,
        PK: '',

        inPK: '',
        in: '',
        dialogTitle: '',

        codeType: null,
        moreParas: [],

        dxg_gridSearch: [],

        reportTypeList: [],
        selectedReportType: '',

        tab: null,
        dailyEntryInquiryList: [],
        cashFlowAmtDirectList: [],
        cashFlowAmtIndirectList: [],
        dailyEntryACCDList: [],
        dailyEntryPartnerList: [],
        txtPartnerPK: "",
        txtPartnerID: "",
        txtAccount_PK: "",
        txtAccount_CD: "",
        bizPlaceList: [],
        lstBiz_Place: ''
    }),
    watch: {
        txtPartnerID(val) {
            if (!val) {
                this.txtPartnerPK = "";
                this.txtPartnerID = "";
            }
        },
        txtAccount_CD(val) {
            if (!val) {
                this.txtAccount_PK = "";
                this.txtAccount_CD = "";
            }
        }
    },
    created() {
        this.getListCodes();
        this.getCommonInit();
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.smAndUp) {
                console.log(this.windowHeight);
                return this.windowHeight - 250
            }
        }, // this.windowHeight },
        deInquiryHeaders() {
            const self = this;
            return [{
                    dataField: "ROWNUM",
                    caption: this.$t('rownum')
                },
                {
                    dataField: "PK",
                    caption: this.$t('pk'),
                    width: "0"
                },
                {
                    dataField: "AC_CD",
                    caption: this.$t('ac_cd')
                },
                {
                    dataField: "AC_NM",
                    caption: this.$t('ac_nm')
                },
                {
                    dataField: "CUST_NO",
                    caption: this.$t('cust_no')
                },
                {
                    dataField: "CUST_NM",
                    caption: this.$t('cust_nm')
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t('tr_date')
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t('voucherno')
                },
                {
                    dataField: "STYLE_NO",
                    caption: this.$t('style_no')
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t('serial_no')
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t('invoice_date'),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    cssClass: "cell-align-center"
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t('invoice_no'),
                    cssClass: "cell-align-center"
                },
                {
                    dataField: "DUE_DATE",
                    caption: this.$t('due_date'),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    cssClass: "cell-align-center"
                },
                {
                    dataField: "TR_CCY",
                    caption: this.$t('tr_ccy'),
                    cssClass: "cell-align-center"
                },
                {
                    dataField: "TR_FAMT",
                    caption: this.$t('tr_famt'),
                    dataType: 'number',
                    formatFloat: 2,
                    summaryType: "sum",

                },
                {
                    dataField: "TR_AMT",
                    caption: this.$t('tr_amt'),
                    summaryType: "sum",
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "PAY_FAMT",
                    caption: this.$t('pay_famt'),
                    summaryType: "sum",
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "PAY_AMT",
                    caption: this.$t('pay_amt'),
                    summaryType: "sum",
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "BALANCE_FAMT",
                    caption: this.$t('balance_famt'),
                    summaryType: "sum",
                    dataType: 'number',
                    formatFloat: 2,
                },
                {
                    dataField: "BALANCE_AMT",
                    caption: this.$t('balance_amt'),
                    summaryType: "sum",
                    dataType: 'number',
                    formatFloat: 0,
                },
                {
                    dataField: "TR_REMARK",
                    caption: this.$t('tr_remark')
                },
                {
                    dataField: "TR_REMARK2",
                    caption: this.$t('tr_remark2')
                }
            ]
        }
    },

    methods: {
        summaryFooter({
            value
        }) {
            const self = this;
            return `${self._formatNumber(value)}`;
        },
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.lstCompany = this.companyList[0].PK

            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.lstCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            this.lstBiz_Place = this.bizPlaceList[0].PK
            this.languageList = await this._getCommonCode('COAB0070')

            const parentCodes = ["EACAB002", "ACBG0130"]
            const results = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK)
            if (results.length) {
                this.typeList = results[0]
                this.lstType = 'ALL' //this.typeList[0].CODE

                //this.voucherTypeList = results[1] //ACBG0130
                //this.mstData.VOUCHER_TYPE = 'AR' //this.voucherTypeList[0].CODE
            }
            const dso_report_type = {
                type: 'list',
                selpro: 'AC_GET_COMMONCODE_EI',
                para: [this.lstCompany, 'GFQC0019']
            }
            this.reportTypeList = await this._dsoCall(dso_report_type, 'select', false)
            this.lstReport_Type = this.reportTypeList[0].PK
            this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                this.user.TCO_COMPANY_PK,
                "ACBG0130",
                "AR"
            ]);
            this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
        },
        async OnChangeCompany() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.lstCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            this.lstBiz_Place = this.bizPlaceList[0].PK
        },
        async getCommonInit() {
            this.isProcessing = true;
            this.$axios
                .$post("dso/callproc", {
                    proc: "ac_sel_6060010_acnt_code_ar",
                    para: [this.user.TCO_COMPANY_PK, 'DO'],
                })
                .then((res) => {
                    if (res.data) {
                        const value = res.data[0];
                        this.txtAccount_PK = value.ACCOUNT_PK;
                        this.txtAccount_CD = value.ACCOUNT_CD + ' - ' + value.ACCOUNT_NM;
                    } else {
                        this.actionType = "i";
                        this.clearInput();
                    }
                })
                .catch((e) => {
                    this.showNotification(
                        "danger",
                        this.$t("error_occurs"),
                        e.message
                    );
                })
                .then(() => {
                    this.isProcessing = false;
                });
        },
        clearInput() {
            this.txtAccount_PK = "";
            this.txtAccount_CD = "";
        },
        onSearch() {

            this.search();
        },
        onChange() {
            this.changeFormNo();
        },
        async changeFormNo() {
            const dso_serial_no = {
                type: 'list',
                selpro: 'AC_SERIAL_NO_EI_ALL_V2',
                para: [this.lstCompany, this.lstType]
            }
            this.serialNoList = await this._dsoCall(dso_serial_no, 'select', false)
            this.lstSerial_No = this.serialNoList[0].CODE

        },
        async search() {
            let pa = [
                this.lstCompany,
                this.transDateFrom.replace("-", "").replace("-", ""),
                this.transDateTo.replace("-", "").replace("-", ""),
                this.txtPartnerPK,
                this.txtAccount_PK,
                this.txtPL_PK,
                this.txtSeq,
                this.lstVoucher_Type,
                this.txtInvoice_No,
                this.txtPO_No,
                this.lstType,
                this.txtStyle_No,
                this.lstBiz_Place,
                this.txtVoucherNo
            ];
            //alert(this.fromDate); 
            const dso = {
                type: "grid",
                selpro: "ac_sel_6060031_balance",
                para: pa //type array[]
            };
            this.dxg_gridSearch = await this._dsoCall(dso, "select", false);
            this.$refs.gridSearch.setDataSource(this.dxg_gridSearch);
        },

        mappingPartner(value) {
            this.txtPartnerPK = value.PK;
            this.txtPartnerID = value.PARTNER_ID + "-" + value.PARTNER_NAME;
        },

        save() {},

        handleReturnedAccount(item) {
            this.txtAccount_PK = item.PK;
            this.txtAccount_CD = item.AC_CD + "-" + item.AC_NM;
        },
        mappingPLUnit(item) {
            this.txtPL_PK = item.PK;
            this.txtPL_CD = item.CODE + '-' + item.NAME;
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        openPLUnitDialog() {
            this.$refs.refPLCenter.dialogIsShow = true;
        },
        openCodeDialog(type) {
            this.$refs.directInDialog.dialogIsShow = true
            this.codeType = type
            if (type === 'direct') {
                this.dialogTitle = this.$t('direct_code')
                this.moreParas = ['EACAB022']
            } else {
                this.dialogTitle = this.$t('indirect_code')
                this.moreParas = ['EACAB026']
            }
        },

        handleReturnedCode(data) {},
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        async onExportExcel() {
            let pa = [
                this.lstCompany,
                this.transDateFrom.replace("-", "").replace("-", ""),
                this.transDateTo.replace("-", "").replace("-", ""),
                this.txtPartnerPK,
                this.txtAccount_PK,
                this.txtPL_PK,
                this.txtSeq,
                this.lstVoucher_Type,
                this.txtInvoice_No,
                this.txtPO_No,
                this.lstType,
                this.txtStyle_No,
                this.lstBiz_Place
            ];
            //pa.push(this.selectedMonth);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBiz_Place);
            let report_no = this.lstReport_Type;
            let excel = [];
            let report_path = "";
            let report_name = "";
            let l_company = BizPlace_info.TEXT;
            let l_prinf_date = moment().format("DD/MM/YYYY");
            let l_date = moment(this.transDateFrom).format("DD/MM/YYYY") + " ~ " + moment(this.transDateTo).format("DD/MM/YYYY");
            let l_type = this.lstType;
            let l_vc_no = this.txtVoucherNo;
            let l_seq = this.txtSeq;
            let l_po_no = this.txtPO_No;
            let l_inv_no = this.txtInvoice_No;
            switch (report_no) {
                case "20": {
                    report_path = "report/60/60/rpt_6060031_Balance.xlsx";
                    report_name = "rpt_6060031_Balance" + "_" + this.user.USER_ID + ".xlsx";
                    excel = [{
                        sheet: 1,
                        insertRange: [
                            //  { range: "A1:A5", proc: "AC_RPT_6060032_AGEDINV_M", params: [this.lstCompany, this.lstBiz_Place, this.transDateFrom, this.transDateTo]  },//header
                            {
                                range: "A1:V5",
                                data: {
                                    COMPANY: l_company,
                                    PRINF_DATE: l_prinf_date,
                                    DATE: l_date,
                                    TYPE: l_type,
                                    VOUCHER_NO: l_vc_no,
                                    SEQ: l_seq,
                                    INVOICE_NO: l_inv_no,
                                    PO_NO: l_po_no
                                }
                            }, //header
                        ],
                        insertRows: [{
                            startRow: 8,
                            proc: "AC_RPT_6060031_BALANCE",
                            params: [...pa],
                            subStyle: {
                                font: {
                                    bold: true
                                }
                            } //, imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                            //total: [
                            //  {   column: "ORG", isDisplay: false, type: "SUM", text: "Total $[0]: $[1] record(s) ", isMerge: true  },
                            //  {   column: null, isDisplay: true, type: "SUM", text: "Total: $[1] record(s) ", isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true }, merge:{ from:1, to:4 },  fill: { type: 'pattern', pattern:'solid',  fgColor:{argb:'f9ffa8'},  bgColor:{argb:'f9ffa8'}}    },
                            //]
                        }, ],
                    }, ];
                    break;
                }
            }
            if (!report_path) {
                this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "",
                    4000
                );
                return;
            }

            this.isProcessing = true;

            const res = await this.$axios.$get('/dso/makereport', {
                responseType: "blob",
                params: {
                    template: report_path,
                    excel: JSON.stringify(excel)
                }
            });
            if (res && res.size > 0) {
                this._ExcelSaveAs(res, report_name);
            } else {
                this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
            }
            this.isProcessing = false;
        }
    },
}
</script>
