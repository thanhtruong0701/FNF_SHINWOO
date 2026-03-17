<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pr-2">
                    <v-spacer />
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                        <BaseButton icon_type="confirm" :btn_text="$t('approve')" :disabled="btnApprove" @onclick="onClick('APPROVE')" />
                        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="btnCancel" @onclick="onClick('CANCEL')" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="btnPrint" @onclick="onClick('PRINT')" />
                    </div>
                </v-row>
                <v-row dense class="pl-2 pr-2 pt-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('pay_date')" v-model="dt_Paydate" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" :label="$t('status')" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('voucher')" v-model="txt_Voucher" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('bookccy')" readonly v-model="txt_BookCcy" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('bookrate')" readonly number v-model="txt_BookRate" />
                    </v-col>
                </v-row>
                <v-row dense class=" pr-2 pl-2 pa-2" align="center">
                    <v-col cols="2">
                        <BaseSelect :label="$t('paymethod')" v-model="sel_PayMethod" :lstData="cbo_PayMethod" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('ccy')" v-model="sel_Ccy" :lstData="cbo_Ccy" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput v-model="txt_Rate" number />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('pay_due_dt_to')" v-model="dt_PayDueFr" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('pay_due_dt_fr')" v-model="dt_PayDueTo" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('pay_dt_to')" v-model="dt_PayFr" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('pay_dt_fr')" v-model="dt_PayTo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('customer')" v-model="txt_CusNm" @dblClick="$refs.partnerDialog.dialogIsShow = true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_CusNm='',txt_CusCd='',txt_CusPk=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('pl')" v-model="txt_PLNm" @dblClick="$refs.plUnitDialog.dialogIsShow = true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.plUnitDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_PLNm='',txt_PLCd='',txt_PLPk=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col cols="4" dense>
            <v-btn-toggle v-model="tabs" mandatory active-class="blue white--text" dense>
                <v-btn dense>
                    {{$t("amount_infor")}}
                </v-btn>
                <v-btn dense>
                    {{$t("invoice&plan")}}
                </v-btn>
            </v-btn-toggle>
        </v-col>
        <v-spacer />

    </v-row>
    <v-row dense v-show="tabs == 0">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridAmountInfor" :header="[  
                                    {  dataField: 'TAC_HGTRH_PK',       caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'TR_DATE',            caption: this.$t('tr_date') , allowEditing: false , dataType: 'date'}, 
                                    {  dataField: 'TR_CCY',             caption: this.$t('tr_ccy') , allowEditing: false  },
                                    {  dataField: 'TR_RATE',            caption: this.$t('tr_rate') , allowEditing: false , dataType: 'number' },
                                    {  dataField: 'TR_FAMT',            caption: this.$t('tr_famt') , allowEditing: false , dataType: 'number', formatFloat : 2 },
                                    {  dataField: 'TR_AMT',             caption: this.$t('tr_amt') , allowEditing: false , dataType: 'number'},
                                    {  dataField: 'PAY_TYPE',           caption: this.$t('pay_type') , allowEditing: true,
                                                                        lookup: { displayExpr: 'NAME',valueExpr: 'CODE',dataSource: cbo_PayMethod},
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'PAY_TYPE')}
                                    }, 
                                    {  dataField: 'PAY_DATE',           caption: this.$t('pay_date') , allowEditing: true,  dataType: 'date',
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'PAY_DATE')}
                                    },
                                    {  dataField: 'PAY_CCY',            caption: this.$t('pay_ccy') , allowEditing: true  ,
                                                                        lookup: { displayExpr: 'NAME',valueExpr: 'CODE',dataSource: cbo_Ccy},
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'PAY_CCY')}
                                    }, 
                                    {  dataField: 'PAY_RATE',           caption: this.$t('pay_rate') , allowEditing: true, dataType: 'number' ,
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'PAY_RATE')}
                                    },  
                                    {  dataField: 'PAY_FAMT',           caption: this.$t('pay_famt') , allowEditing: true , dataType: 'number', formatFloat : 2,  summaryType:'sum',
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'PAY_FAMT')}
                                    },  
                                    {  dataField: 'PAY_AMT',            caption: this.$t('pay_amt') , allowEditing: true , dataType: 'number', formatFloat : 0, summaryType:'sum',
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'PAY_AMT')}
                                    },  
                                    {  dataField: 'DIFF',               caption: this.$t('diff_book') , allowEditing: false, dataType: 'number', summaryType:'sum',
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'DIFF')}
                                    }, 
                                    {  dataField: 'FGED_YN',            caption: this.$t('dif_rate') , allowEditing: false,
                                                                        lookup: { displayExpr: 'NAME',valueExpr: 'CODE',dataSource: cbo_DifYn},
                                                                        setCellValue(newData, value, currentRowData) {RowEdit(newData, value, currentRowData, 'FGED_YN')}
                                    }, 
                                    {  dataField: 'BK_RATE',            caption: this.$t('bk_rate') , allowEditing: false  },  
                                    {  dataField: 'AP_BK_RATE',         caption: this.$t('ap_bk_rate') , allowEditing: false  },  
                                    {  dataField: 'SERIAL_NO',          caption: this.$t('serial_no') , allowEditing: false   }, 
                                    {  dataField: 'INVOICE_DATE',       caption: this.$t('invoice_date') , allowEditing: false   }, 
                                    {  dataField: 'INVOICE_NO',         caption: this.$t('invoice_no') , allowEditing: false   }, 

                                ]" select_mode="Multiple" sel_procedure="AC_SEL_6055030_APPROVE_NOCACHE" :filter_paras="[sel_Company, sel_Status, txt_Seq, dt_PayDueFr, dt_PayDueTo, dt_PayFr, dt_PayTo, txt_CusPk, txt_Voucher, txt_PLPk, sel_Type, tabs, sel_PayMethod, sel_BizPlace ]" :max_height="limitHeight" @is_process="isProcessing=$event" upd_procedure="AC_UPD_6055030_APPROVE_METHOD" :update_paras="['PAY_TYPE', 'PAY_CCY', 'PAY_RATE','PAY_FAMT','PAY_AMT','FGED_YN','TFN_EPPAY_PK','TAC_HGTRD_PK','TFN_EPPAYTR_PK','BK_RATE']" />

        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 1">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridInvoicePlan" :header="[  
                                    {  dataField: 'TAC_HGTRH_PK',       caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'VOUCHERNO',          caption: this.$t('voucher_no') , allowEditing: false }, 
                                    {  dataField: 'PL_NM',              caption: this.$t('pl_nm') , allowEditing: false },
                                    {  dataField: 'CUSTOMER',           caption: this.$t('customer') , allowEditing: false  },
                                    {  dataField: 'TR_REMARK',          caption: this.$t('description') , allowEditing: false  },
                                    {  dataField: 'TR_REMARK2',         caption: this.$t('description_local') , allowEditing: false  },
                                    {  dataField: 'SERIAL_NO',          caption: this.$t('serial_no') , allowEditing: false },
                                    {  dataField: 'INVOICE_NO',         caption: this.$t('invoice_no') , allowEditing: false }, 
                                    {  dataField: 'INVOICE_DATE',       caption: this.$t('invoice_date') , allowEditing: true , dataType: 'date'},
                                    {  dataField: 'DUE_DATE',           caption: this.$t('due_date') , allowEditing: false, dataType: 'date'},
                                    {  dataField: 'REJECT_REMARK',      caption: this.$t('remark') , allowEditing: true }
                                 ]" sel_procedure="AC_SEL_6055030_APPROVE_NOCACHE" :filter_paras="[sel_Company, sel_Status, txt_Seq, dt_PayDueFr, dt_PayDueTo, dt_PayFr, dt_PayTo, txt_CusPk, txt_Voucher, txt_PLPk, sel_Type, tabs, sel_PayMethod, sel_BizPlace ]" :max_height="limitHeight" />
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="OnApprovalCancel" />
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="sel_Company" :AcntType="true" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PlUnitDialog from "@/components/dialog/PlUnitDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import AccountDialog from '@/components/dialog/AccountDialog';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        ConfirmDialog,
        AlertDialog,
        PlUnitDialog,
        PartnerDialog,
        AccountDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: "",
            btnSearch: false,
            btnPrint: false,
            btnApprove: true,
            btnCancel: true,
            txt_Seq: "",
            txt_Voucher: "",
            dt_PayDueTo: "",
            dt_PayDueFr: "",
            dt_PayTo: "",
            dt_PayFr: "",
            cbo_Type: [],
            sel_Type: "",
            txt_CusNm: "",
            txt_CusCd: "",
            txt_CusPk: "",
            txt_PLNm: "",
            txt_PLCd: "",
            txt_PLPk: "",
            sel_Report: "",
            tabs: 0,
            dt_Paydate: "",
            txt_index: "",
            txtseq_str: "",
            cbo_Ccy: [],
            sel_Ccy: "",
            cbo_PayMethod: [],
            sel_PayMethod: "",
            txt_BookCcy: "",
            txt_Rate: 0,
            sel_Status: "",
            txt_BookRate: 0,
            cbo_BizPlace: [],
            sel_BizPlace: "",
            _dft_ccy: "",
            cbo_Report: [],

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode("TYPE");
                this.getCommonCode("PAYMETHOD");
                this.getCommonCode("BOOK_CCY");
                this.getCommonCode("CCY");
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("REPORT");
            }
        },
        tabs(val) {
            this.onClick("SEARCH");

            if (this.tabs == 0) {
                this.btnApprove = this.sel_Status == 1 ? false : true;
                this.btnCancel = this.sel_Status == 1 ? true : false;
            } else if (this.tabs == 1) {
                this.btnApprove = true;
                this.btnCancel = true;
            }
        },
        sel_Status(val) {
            if (this.tabs == 0) {

                this.btnApprove = val == 1 ? false : true;
                this.btnCancel = val == 1 ? true : false;
            } else if (this.tabs == 1) {
                this.btnApprove = true;
                this.btnCancel = true;
            }
        },
        txt_Rate(val) {
            if (val) {
                this.OnChangeUpdatePayType();
            }
        },
        sel_Ccy(val) {
            if (val) {
                this.OnChangeCurrent();
                this.OnChangeUpdatePayType();
            }
        },
        sel_PayMethod(val) {
            if (val) {
                //this.OnChangeCurrent();
                var _infoCCY = this.cbo_PayMethod.filter(p => p.CODE === val);
                this.sel_Ccy = _infoCCY[0].VAL1;
                this.OnChangeUpdatePayType();
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 280
        },
        cbo_Status() {
            return [{
                CODE: "1",
                NAME: this.$t("unapproval")
            }, {
                CODE: "2",
                NAME: this.$t("approval")
            }];
        },
        cbo_DifYn() {
            return [{
                CODE: "Y",
                NAME: this.$t("y")
            }, {
                CODE: "N",
                NAME: this.$t("n")
            }];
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
                this.cbo_Company_p = result;
                this.sel_Company = this.cbo_Company[0].PK;
            } else {
                this.cbo_Company = [];
                this.cbo_Company_p = [];
                this.sel_Company = "";
            }
        },
        async getCommonCode(obj) {
            var Param = [],
                dso = {};;
            switch (obj) {
                case "TYPE":
                    this.Param = 'EACAB001';
                    break;
                case "PAYMETHOD":
                    this.Param = "ACCR0040";
                    break;
                case "BOOK_CCY":
                    this.Param = "ACBG0040";
                    break;
                case "CCY":
                    this.Param = "ACAB0110";
                    break;
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "REPORT":
                    this.Param = 'ACRPT01';
                    break;
            }
            // const result =  await this._getCommonCode(this.Param, this.sel_Company);  
            const result = (obj == 'BIZ_PLACE') ? await this._dsoCall(dso, "select", false) : await this._getCommonCode(this.Param, this.sel_Company);

            if (result.length > 0) {
                switch (obj) {
                    case "TYPE":
                        this.cbo_Type = result;
                        this.sel_Type = 'AL';
                        break;
                    case "PAYMETHOD":
                        this.cbo_PayMethod = result;
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y' && result[i].USE_YN == 'Y') {
                                this.sel_PayMethod = result[i].CODE;
                                this._dft_ccy = result[i].VAL1;
                                // console.log(_dft_ccy)
                            }
                        }
                        break;
                    case "BOOK_CCY":
                        for (var i = 0; i < result.length; i++) {
                            if (result[i].DEF_YN == 'Y') {
                                this.txt_BookCcy = result[i].CODE;
                            }
                        }
                        break;
                    case "CCY":
                        this.cbo_Ccy = result;
                        this.sel_Ccy = this._dft_ccy;
                        // console.log(_dft_ccy)
                        break;
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "REPORT":
                        var copy_report = [...result];
                        copy_report = copy_report.filter(x => x.VAL1 == "rpt6055030");
                        this.cbo_Report = copy_report.sort(function (a, b) {
                            return a.ORD - b.ORD;
                        });
                        this.sel_Report = this.cbo_Report[0].CODE;
                        break;
                }
            }
        },
        onClick(obj) {
            this._Action = obj;
            switch (obj) {
                case "SEARCH":
                    if (this.tabs == 0) {
                        this.$refs.gridAmountInfor.loadData();
                        setTimeout(() => {

                        }, 100);
                    }
                    if (this.tabs == 1) {
                        this.$refs.gridInvoicePlan.loadData();
                        setTimeout(() => {

                        }, 100);
                    }
                    break;
                case 'APPROVE':
                    if (this.OnCheck_Method()) {
                        this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_approve?'); //this.OnApproval();
                    }
                    break;
                case "CANCEL":
                    if (this.OnCheckCancel()) {
                        this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_cancel?'); //this.OnAppCancel();
                    }
                    break;
                case "PRINT":
                    this.OnPrint();
                    break;
            }
        },
        handleReturnedPlUnit(data) {
            this.txt_PLPk = data.PK
            this.txt_PLNm = `${data.PL_CD} - ${data.PL_NM}`;
            this.txt_PLCd = `${data.PL_CD}`;
        },
        handleReturnedPartner(data) {

            this.txt_CusPk = `${data.PK}`;
            this.txt_CusNm = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
            this.txt_CusCd = `${data.PARTNER_ID}`;

        },
        async OnChangeCurrent() {
            let today = new Date();

            const dso = {
                type: "process",
                updpro: "AC_PRO_RATE_AVG_NOCACHE",
                para: [
                    this._formatDateToSave(today),
                    this.sel_Company,
                    this.sel_Ccy,
                    this.sel_PayMethod
                ]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
                this.txt_Rate = result[0].RATE
            }

        },
        async OnGetExRate(today = new Date()) {
            this.txt_BookRate = await this._getExchangeRate(this._formatDateToSave(today), this.sel_Company, this.txt_BookCcy)
        },
        async OnGetRate(date, ccy) {
            const rate = await this._getExchangeRate(date, this.sel_Company, ccy)
            return rate;
        },
        OnCheck_Method() {
            var tmp, i;
            var rows = this.$refs.gridAmountInfor.getSelectRowsData();
            if (rows.length == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_Choose_Seq_To_Approve");
                return false;
            }
            for (var i = 0; i < rows.length; i++) {
                tmp = rows[i].PAY_TYPE;
                if (tmp == '') {
                    this.$refs.alertDialog.showAlert("error", "Error", "Please_Choose_Payment_Method_For_Seq", ": " + rows[i].TAC_HGTRH_PK);
                    return false;
                }
            }
            return true;
        },
        OnCheckCancel() {
            var rows = this.$refs.gridAmountInfor.getSelectRowsData();
            if (rows.length == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_Choose_Seq_To_Cancel");
                return false;
            }
            return true;
        },
        OnApprovalCancel(obj) {
            var rows = this.$refs.gridAmountInfor.getSelectRowsData();
            for (var i = 0; i < rows.length; i++) {
                if (this._Action == 'APPROVE') {

                    if (rows[i].TFN_EPPAYTR_PK == null || rows[i].TFN_EPPAYTR_PK == 'null') {
                        rows[i]._rowstatus = 'i';
                    } else {
                        rows[i]._rowstatus = 'u';
                    }
                }
                if (this._Action == 'CANCEL') {
                    rows[i]._rowstatus = 'd';
                }
            }
            // console.log(rows);
            this.$refs.gridAmountInfor.saveData();
        },
        RowEdit(newData, value, currentRowData, ColsNm) {
            //  console.log('newData',newData);
            //  console.log('value', this._formatDateToSave(value));
            //  console.log('currentRowData', currentRowData);
            //  console.log('ColsNm',ColsNm);

            if (ColsNm == "PAY_TYPE") //pay method
            {
                newData.PAY_TYPE = value
                var _infoPaymethod = this.cbo_PayMethod.filter(p => p.CODE === value);

                rowData[i].PAY_TYPE = _infoPaymethod[0].CODE;
                rowData[i].PAY_CCY = _infoPaymethod[0].VAL1;
                // newData.PAY_TYPE = value;
                // if (value == "02" || value == "04") // Cash VND Or Bank VND
                // {
                //     newData.PAY_CCY = "VND";
                // } else {
                //     if (value == "03") // BAnk FG - USD
                //     {
                //         newData.PAY_CCY = "USD";
                //     } else if (value == "08") // BAnk FG - YEN
                //     {
                //         newData.PAY_CCY = "JPY";
                //     } else if (value == "01") // Cash FG
                //     {
                //         newData.PAY_CCY = "USD";
                //     }
                // }
                // var l_pay_type = value; //pay method
                // if (l_pay_type == '02' || l_pay_type == '04') {
                //     newData.PAY_CCY = 'VND'; // pay ccy
                //     newData.PAY_RATE = 1; // pay rate 
                //     //OnCalcPayAmount(event.row);
                // } else if (l_pay_type == '01' || l_pay_type == '03') {
                //     newData.PAY_CCY = 'USD'; // pay ccy
                //     // RowChange();
                // }

            } else if (ColsNm == "PAY_DATE") //pay date 
            {
                newData.PAY_DATE = this._formatDateToSave(value);

            } else if (ColsNm == "PAY_CCY") //pay ccy
            {
                newData.PAY_CCY = value;
                this.OnCalcPayAmount('PAY_CCY')
                // if (currentRowData.PAY_TYPE == "02" || currentRowData.PAY_TYPE == "04") // Cash VND Or Bank VND
                // {
                //     newData.PAY_CCY = "VND";
                // } else {
                //     if (currentRowData.PAY_TYPE == "03") // BAnk FG - USD
                //     {
                //         newData.PAY_CCY = "USD";
                //     } else if (currentRowData.PAY_TYPE == "08") // BAnk FG - YEN
                //     {
                //         newData.PAY_CCY = "JPY";
                //     } else if (currentRowData.PAY_TYPE == "01") // Cash FG
                //     {
                //         newData.PAY_CCY = "USD";
                //     }
                // }
                // RowChange();
            } else if (ColsNm == "PAY_RATE") // pay tr rate
            {
                //onChangeRate(event.row);
                var l_pay_ccy = currentRowData.PAY_CCY;
                var l_pay_trrate = Number(currentRowData.PAY_RATE);
                if (l_pay_ccy == this.txt_BookCcy) {
                    newData.BK_RATE = l_pay_trrate;
                }
                newData.PAY_RATE = value;
                // OnCalcPayAmount(event.row);
            } else if (ColsNm == 'BK_RATE') // pay bk rate
            {
                //onInputRate(event.row);
                var l_pay_ccy = currentRowData.PAY_CCY; // payment currency
                var l_pay_bkrate = Number(currentRowData.PAY_RATE); // payment ex rate 
                if (l_pay_ccy == this.txt_BookCcy) {
                    newData.BK_RATE = l_pay_bkrate;
                }
                // OnCalcPayAmount(event.row);
            } else if (ColsNm == "PAY_FAMT") // pay trans
            {
                // OnCalcPayAmount(event.row);
                newData.PAY_FAMT = value;
                // console.log('[vng-154/dvg] > file: 6055030.vue > line 629 > RowEdit > value', value);
                currentRowData.PAY_FAMT = value;
                this.$refs.gridAmountInfor.endUpdate();
                if (Number(value) != 0) {
                    newData.PAY_AMT = value * currentRowData.PAY_RATE;
                }
                // this.OnCalcPayAmount('PAY_FAMT')
            } else if (ColsNm == "PAY_AMT") // pay trans
            {
                // OnCalcPayAmount(event.row);
                newData.PAY_AMT = value;
                // this.OnCalcPayAmount('')
            }

            if (ColsNm != "PAY_FAMT" || ColsNm != "PAY_CCY" || ColsNm != "PAY_AMT") {
                this.OnCalcPayAmount('')
            }

        },
        OnChangeUpdatePayType() {
            var rowData = this.$refs.gridAmountInfor.getDataSource(); //this.$refs.gridMethod.getSelectRowsData();
            var _infoPaymethod = this.cbo_PayMethod.filter(p => p.CODE === this.sel_PayMethod);
            // console.log(_infoPaymethod)

            for (var i = 0; i < rowData.length; i++) {
                rowData[i].PAY_TYPE = _infoPaymethod[0].CODE;
                rowData[i].PAY_CCY = _infoPaymethod[0].VAL1;
                rowData[i].PAY_RATE = this.txt_Rate;

                // console.log(_infoPaymethod[0].CODE) 
                // console.log(rowData[i].PAY_TYPE ) 
            }
            this.OnCalcPayAmount('');
        },
        async OnCalcPayAmount(obj, val = 0) {
            // this._sleep(1000);
            var rowData = this.$refs.gridAmountInfor.getDataSource();

            for (let i = 0; i < rowData.length; i++) {
                const item = rowData[i];

                var ls_ccy = item.PAY_CCY;
                if (obj == 'PAY_CCY') {
                    const rate1 = await this.OnGetRate(item.PAY_DATE, item.PAY_CCY);
                    item.PAY_RATE = rate1;

                    const rate2 = await this.OnGetRate(item.PAY_DATE, this.txt_BookCcy);
                    item.BK_RATE = rate2;
                }

                var rate = item.PAY_RATE;
                if ((ls_ccy == 'VND') && (rate > 1)) {
                    // console.log(3);
                    item.PAY_RATE = 1
                }
                if (rate < 1) {
                    item.PAY_RATE = 1;
                }

                var pay_trrate = Number(item.PAY_RATE); // pay rate 
                var ls_ap_ccy = item.TR_CCY; // ap_ccy
                var ap_rate = Number(item.TR_RATE); // AP Rate
                var ap_bk_rate = Number(item.AP_BK_RATE); // ap_book_rate 
                var ap_tramt = Number(item.TR_FAMT); // ap trans 
                var ap_bkamt = Number(item.TR_AMT); //ap book amt 
                var l_pay_ccy = item.PAY_CCY; // pay ccy 
                var pay_bkrate = Number(item.BK_RATE); // Payment book rate
                var pay_rate = Number(item.PAY_RATE); // Pay RAte
                var pay_tramt = 0,
                    pay_bkamt = 0;
                // A. BOOK = USD 
                if (this.txt_BookCcy == 'USD') { //1. AP_CCy = VND
                    if (ls_ap_ccy == 'VND') {
                        if (l_pay_ccy == 'VND') //1.a 
                        {
                            pay_tramt = item.PAY_FAMT; // payment trans amt

                            pay_bkamt = Math.round(pay_tramt / pay_bkrate * 100) / 100;

                            item.PAY_AMT = pay_bkamt;
                            //Diff Books
                            if (ap_bk_rate != pay_bkrate) {
                                item.DIFF = pay_bkamt - (Number(Math.round((pay_tramt / ap_bk_rate) * 100)) / 100);
                                item.FGED_YN = 'Y';
                            } else {
                                item.FGED_YN = 'N';
                                item.DIFF = 0;
                                item.PAY_AMT = item.TR_AMT;
                            }
                        } else // 1.b pay = USD 
                        {
                            if (pay_trrate == ap_bk_rate) {
                                pay_tramt = ap_bkamt;
                            } else {
                                pay_tramt = ap_tramt / pay_trrate;
                                pay_tramt = Math.round(Number(pay_tramt * 100)) / 100;
                            }
                            pay_bkamt = pay_tramt;
                            item.PAY_FAMT = pay_tramt;
                            item.PAY_AMT = pay_bkamt;
                            // Chenh lech ty gia 
                            item.DIFF = Number(ap_bkamt - pay_bkamt);
                            if (item.DIFF != 0) {
                                item.FGED_YN = 'Y';
                            } else {
                                item.FGED_YN = 'N';
                            }
                        }
                    }
                    // 2. AP_CCy = USD **** && ls_ap_ccy == 'USD'
                    else {
                        if (ls_ap_ccy == 'USD') { //2.a
                            if (l_pay_ccy == 'USD') {
                                pay_tramt = ap_tramt;
                                pay_bkamt = ap_bkamt;
                                item.PAY_FAMT = pay_tramt;
                                item.PAY_AMT = pay_bkamt;
                                // Khong chenh lech ty gia 
                                item.DIFF = 0;
                                item.FGED_YN = 'N';
                            } else // 2.b l_pay_ccy = VND
                            {
                                pay_tramt = Math.round(ap_tramt * pay_trrate);
                                if (ap_bk_rate == pay_bkrate) {
                                    pay_bkamt = ap_bkamt;
                                } else {
                                    pay_bkamt = Math.round(Number(pay_tramt / pay_bkrate) * 100) / 100;
                                }
                                item.PAY_FAMT = pay_tramt;
                                item.PAY_AMT = pay_bkamt;
                                // Chenh lech ty gia 
                                item.DIFF = Number(ap_bkamt - pay_bkamt);

                                if (item.DIFF != 0) {
                                    item.FGED_YN = 'Y';
                                } else {
                                    item.FGED_YN = 'N';
                                }

                            }

                        } else // 3. other ccy *** ls_ap_ccy == 'JPY')
                        //3.a
                        {
                            if (l_pay_ccy == 'USD') {
                                // gõ pay_tramt
                                pay_tramt = Number(item.PAY_FAMT); //PAY amt 
                                pay_bkamt = pay_tramt;
                                item.PAY_AMT = pay_bkamt;
                                // chenh lech ty gia
                                item.DIFF = Number(ap_bkamt - pay_bkamt);

                                if (item.DIFF != 0) {
                                    item.FGED_YN = 'Y';
                                } else {
                                    item.FGED_YN = 'N';
                                }

                            } else // 3.b l_pay_ccy = VND---xem lai cho nay
                            {
                                // gõ pay_tramt
                                pay_tramt = Number(item.PAY_FAMT);
                                if (ap_bk_rate == pay_bkrate) {
                                    pay_bkamt = ap_bkamt;
                                } else {
                                    pay_bkamt = Math.round(Number(pay_tramt / pay_bkrate) * 100, 2) / 100;
                                }
                                item.PAY_FAMT = pay_tramt;
                                item.PAY_AMT = pay_bkamt;
                                // Chenh lech ty gia 
                                item.DIFF = Number(ap_bkamt - pay_bkamt);

                                if (item.DIFF != 0) {
                                    item.FGED_YN = 'Y';
                                } else {
                                    item.FGED_YN = 'N';
                                }

                            }

                        }

                    }
                }
                //B.BOOK = VND
                else {
                    // alert() 
                    pay_tramt = Number(item.PAY_FAMT); // pay trans 
                    // console.log('[vng-154/dvg] > file: 6055030.vue > line 812 > OnCalcPayAmount > pay_tramt', pay_tramt);
                    pay_bkamt = Number(pay_tramt * pay_trrate);
                    // console.log('[vng-154/dvg] > file: 6055030.vue > line 814 > OnCalcPayAmount > pay_bkamt', pay_bkamt);
                    item.PAY_AMT = pay_bkamt;
                    // if (ls_ap_ccy == 'VND' &&  l_pay_ccy != 'VND' && this.txt_BookCcy == 'VND') { 
                    //         // pay_tramt = Number(ap_bkamt/pay_bkrate); // pay trans 
                    //         pay_bkamt = ap_bkamt;
                    //         item.PAY_AMT = pay_bkamt; 
                    // } 
                    // AP_ccy = Pay_ccy = USD && AP_Rate != Pay_Rate
                    if (ls_ap_ccy == l_pay_ccy && ls_ap_ccy == 'USD' && ap_rate != pay_rate) {

                        item.DIFF = Number(pay_bkamt - ap_bkamt);
                        item.FGED_YN = 'Y';
                    } else {
                        item.DIFF = 0;
                        item.FGED_YN = 'N';
                    }
                }

            }
        },

        async OnPrint() {
            // const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            // const print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y");
            // const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            // const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var BizPlace_info = this.cbo_BizPlace.find(x => x.PK == this.sel_BizPlace);
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            var pay_info = this.cbo_PayMethod.find(x => x.CODE == this.sel_PayMethod);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "ACRPT01";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                return;
            }
            if (pay_info.VAL2 == "" || pay_info.VAL2 == "null" || pay_info.VAL2 == null || pay_info.VAL2 == undefined) {
                var MSG_ERR = "PLS_SETUP_COMMOM_CODE_ACCR0040_WITH_VAL2_OF_CODE_" + this.sel_PayMethod + "_BANK_OR_CASH";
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
                P_COMP_ADD: company_info.ADDR2,
                P_COMPANY: this.sel_Company,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1,
                P_BIZ_PK: this.sel_BizPlace,

                P_APPROVE_YN: this.sel_Status == "2" ? 'Y' : 'N',
                P_SEL_TYPE: this.sel_Type,
                P_DT_PAYDATE: this.dt_Paydate,
                P_SEL_STATUS: this.sel_Status,
                P_TXT_SEQ: this.txt_Seq,
                P_TXT_VOUCHER: this.txt_Voucher,
                P_DT_PAYDUEFR: this.dt_PayDueFr,
                P_DT_PAYDUETO: this.dt_PayDueTo,
                P_DT_PAYFR: this.dt_PayFr,
                P_DT_PAYTO: this.dt_PayTo,
                P_TXT_CUSPK: this.txt_CusPk,
                P_TXT_CUSCD: this.txt_CusCd,
                P_TXT_CUSNM: this.txt_CusNm,
                P_TXT_PLPK: this.txt_PLPk,
                P_TXT_PLCD: this.txt_PLCd,
                P_TXT_PLNM: this.txt_PLNm,
                P_TABS: this.tabs,
                P_PAY_METHOD: this.sel_PayMethod,
                P_SHEET: pay_info.VAL2,

            }];
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
                }
            } catch (e) {
                this.showNotification("error", e.message, "", 2000);
            }
            //url =System.RootURL + '/reports/60/10/60100030_approved.aspx' + rqt; Approve
            //url =System.RootURL + '/reports/60/10/rpt_60100030_appove.aspx' + rqt; Trans OTM

        }
        /* OnSetPayMethod() {
             var i;

             if (this.sel_Status == "1") // nếu option là unapprove
             {

                 for (i = 1; i < grid_amount.rows; i++) {
                     grid_amount.SetGridText(i, 7, lstPayMethod.value);
                     if (lstPayMethod.value == "02" || lstPayMethod.value == "04") // Cash VND Or Bank VND
                     {
                         grid_amount.SetGridText(i, 9, "VND");
                     } else {
                         if (lstPayMethod.value == "03") // Bank FG - USD
                         {
                             grid_amount.SetGridText(i, 9, "USD");
                         } else if (lstPayMethod.value == "08") // BAnk FG - YEN
                         {
                             grid_amount.SetGridText(i, 9, "JPY");
                         } else if (lstPayMethod.value == "01") // Cash FG
                         {
                             grid_amount.SetGridText(i, 9, "USD");
                         }
                     }
                 }
                 if (lstPayMethod.value == "02" || lstPayMethod.value == "04") {
                     lstCurrent.value = "VND";
                     OnChangeCurrent();
                 } else {
                     if (lstPayMethod.value == "03") // Bank FG - USD
                     {
                         lstCurrent.value = "USD";
                         OnChangeCurrent();
                     } else if (lstPayMethod.value == "08") // BAnk FG - YEN
                     {
                         lstCurrent.value = "JPY";
                         OnChangeCurrent();
                     } else if (lstPayMethod.value == "01") // Cash FG
                     {
                         lstCurrent.value = "USD";
                         OnChangeCurrent();
                     }
                 }
             } // option status
         }*/

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
