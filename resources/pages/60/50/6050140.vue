<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pl-2 pr-2 pt-1">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('voucher_no')" v-model="txt_Voucher" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('invoice_no')" v-model="txt_InvoiceNo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="false" @onclick="onClick('PRINT')" />
                    </div>
                </v-row>
                <v-row dense class=" pr-2 pl-2 pa-1" align="center">
                    <v-col cols="2">
                        <v-row dense>
                            <v-col md="6">
                                <BaseDatePicker start :label="$t('trans_from')" v-model="dt_TransFrom" />
                            </v-col>
                            <v-col md="6">
                                <BaseDatePicker default :label="$t('trans_to')" v-model="dt_TransTo" />
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('trans_amt')" v-model="txt_TransAmt" />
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
                        <BaseInput :label="$t('account')" v-model="txt_AccNm" @dblClick="$refs.accountDialog.dialogIsShow = true">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="txt_AccNm='',txt_AccCd='',txt_AccPk=''">mdi-eraser</v-icon>
                                    </template>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1">
            <DataGridView ref="grdData" :max_height="limitHeight" :header="[
                                    {  dataField: 'ROWNUM',        caption: this.$t('row_num') ,            allowEditing: false , width:50 },
                                    {  dataField: 'SEQ_PAYABLE',   caption: this.$t('seq_payable') ,        allowEditing: false , width:50 }, 
                                    {  dataField: 'VOUCHERNO_PAY', caption: this.$t('voucher_payable') ,    allowEditing: false , width:50 }, 
                                    {  dataField: 'INVOICE_NO',    caption: this.$t('invoice_no') ,         allowEditing: false , width:80 },  
                                    {  dataField: 'SERIAL_NO',     caption: this.$t('serial_no') ,          allowEditing: false , width:80 },   
                                    {  dataField: 'TR_DATE',       caption: this.$t('tr_date') ,            allowEditing: false , width:80, dataType: 'date'   },  
                                    {  dataField: 'TR_FAMT',       caption: this.$t('trans_amt') ,          allowEditing: false , width:120, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },  
                                    {  dataField: 'TR_AMT',        caption: this.$t('books_amt') ,          allowEditing: false , width:120, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },
                                    {  dataField: 'AC_CD',         caption: this.$t('acc_code') ,           allowEditing: false , width:80 },
                                    {  dataField: 'AC_NM',         caption: this.$t('acc_nm') ,             allowEditing: false , width:150},

                                    {  dataField: 'SEQ_PAID',      caption: this.$t('seq_payment') ,        allowEditing: false , width:80 }, 
                                    {  dataField: 'VOUCHERNO',     caption: this.$t('voucher_payment') ,    allowEditing: false , width:80 },
                                    {  dataField: 'PAY_DATE',      caption: this.$t('pay_date') ,           allowEditing: false , width:80, dataType: 'date'   },  
                                    {  dataField: 'PAY_FAMT',       caption: this.$t('trans_amt') ,         allowEditing: false , width:120, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },  
                                    {  dataField: 'PAY_AMT',        caption: this.$t('books_amt') ,         allowEditing: false , width:120, dataType: 'number',  formatFloat: 2, summaryType: 'sum' }, 

                                    {  dataField: 'FE_INCOME',     caption: this.$t('fe_income') ,          allowEditing: false , width:80 }, 
                                    {  dataField: 'FE_LOSS',       caption: this.$t('fe_loss') ,            allowEditing: false , width:80 }, 
                                    {  dataField: 'PARTNER_CODE',  caption: this.$t('partner_code') ,       allowEditing: false , width:80 }, 
                                    {  dataField: 'PARTNER_NAME',  caption: this.$t('partner_nm') ,         allowEditing: false , width:220 },  

                                    {  dataField: 'REMARK',     caption: this.$t('description') ,        allowEditing: false , width:220 },  
                                    {  dataField: 'REMARK2',    caption: this.$t('description_local') ,  allowEditing: false , width:220},   
                                    {  dataField: 'DUE_DATE',    caption: this.$t('due_date') ,  allowEditing: false , width:80, dataType: 'date'},   
                                    {  dataField: 'TAKEIN_DATE', caption: this.$t('takein_date') , allowEditing: false, dataType: 'date', width:80 },
                                 ]" select_mode="Single" @onCellPrepared="onCellPrepared" @cellDblClick="onRowDblClick" sel_procedure="AC_SEL_6050140_01" :filter_paras="[sel_Company, sel_BizPlace, dt_TransFrom, dt_TransTo, txt_CusPk, txt_PLPk, txt_AccPk, txt_Seq, txt_Voucher, txt_InvoiceNo, sel_Type, txt_TransAmt ]" />
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <!-- <confirm-dialog ref="dlg_Save" @onConfirm="OnConfirmSave"></confirm-dialog> -->
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <!-- <itemaccount-dialog ref="itemaccountDialog" @returnItemAccount="handleReturnedItem"></itemaccount-dialog> -->
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AccountDialog: () => import("@/components/dialog/AccountDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
        PlUnitDialog: () => import("@/components/dialog/PlUnitDialog"),
        PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
        ItemAccountDialog: () => import("@/components/dialog/ItemAccountEiDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),

    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: 0,
            cbo_BizPlace: [],
            sel_BizPlace: "",
            txt_Seq: "",
            txt_Voucher: "",
            txt_InvoiceNo: "",
            dt_TransFrom: "",
            dt_TransTo: "",
            cbo_Type: [],
            sel_Type: "",
            txt_PLNm: "",
            txt_PLCd: "",
            txt_PLPk: "",
            txt_CusNm: "",
            txt_CusCd: "",
            txt_CusPk: "",
            txt_AccNm: "",
            txt_AccCd: "",
            txt_AccPk: "",
            txt_TransAmt: "",
            // txt_ItemNm: "",
            // txt_ItemCd: "",
            // txt_ItemPk: "",
            cbo_Report: [],
            sel_Report: "",
            seqArray: [],
            currentSeq: 0

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("TYPE");
                this.getCommonCode("REPORT");
            }
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 220
        },
    },
    /*############### mounted #######################*/
    mounted() {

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
                    this.Param = '';
                    this.cbo_Type = [{
                        CODE: 'PAY',
                        NAME: this.$t('payable')
                    }, {
                        CODE: 'PAID',
                        NAME: this.$t('payment')
                    }]
                    return;
                    break;
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
                    break;
                case "REPORT":
                        this.Param = 'EACBK047';
                        const result_REPORT = await this._getCommonCode("EACBK047", "");
                        this.cbo_Report = result_REPORT;
                    break;
            }
            // const result =  await this._getCommonCode(this.Param, this.sel_Company);  
            const result = (obj == 'BIZ_PLACE') ? await this._dsoCall(dso, "select", false) : await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "TYPE":
                        this.cbo_Type = result;
                        break;
                    case "REPORT":
                        //this.cbo_Report = result;
                        break;
                }
            }
        },
        onClick(obj) {
            switch (obj) {
                case "SEARCH":
                    this.$refs.grdData.loadData();
                    break;
                case 'PRINT':
                    this.onPrint();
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
        handleReturnedAccCode(data) {
            this.txt_AccPk = data.PK;
            this.txt_AccNm = `${data.AC_CD} - ${data.AC_NM}`;
            this.txt_AccCd = `${data.AC_CD}`;
        },
        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = (this.sel_Type == 'PAY') ? data.SEQ_PAYABLE : data.SEQ_PAID;
                this.seqArray = this.$refs.grdData.getDataSource().map(x => (this.sel_Type == 'PAY') ? x.SEQ_PAYABLE : x.SEQ_PAID)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        onCellPrepared(e) {
            if (e.rowType == "data") {
                if (Number(e.data.SEQ_PAID) > 0) {
                    if (e.column.dataField == "SEQ_PAID" || e.column.dataField == 'VOUCHERNO' || e.column.dataField == 'PAY_DATE' ||
                        e.column.dataField == 'PAY_FAMT' || e.column.dataField == 'PAY_AMT' || e.column.dataField == 'FE_INCOME' ||
                        e.column.dataField == 'FE_LOSS' || e.column.dataField == 'PARTNER_CODE' || e.column.dataField == 'PARTNER_NAME' ||
                        e.column.dataField == 'REMARK' || e.column.dataField == 'REMARK2') {
                        e.cellElement.style.backgroundColor = "#bdf5bd";
                    }
                } 
            }
        }, 
        /**Excel***/
        async onPrint(){
            let pa = [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo, this.txt_CusPk, this.txt_PLPk, this.txt_AccPk, this.txt_Seq, this.txt_Voucher, this.txt_InvoiceNo, this.sel_Type, this.txt_TransAmt];  
            let pa1 = [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo, this.txt_AccPk, this.txt_CusPk];  
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
            let report_no = this.sel_Report;   
            var BizPlace_info  = this.cbo_BizPlace.find(x => x.PK == this.sel_BizPlace); 
            let l_company = BizPlace_info.TEXT; 
            let l_tax_cd = BizPlace_info.TAX_CD; 
            let excel = [];
            let report_path = "";
            let report_name = "";
            let l_date =  moment(this.dt_TransFrom).format("DD/MM/YYYY") + " ~ " + moment(this.dt_TransTo).format("DD/MM/YYYY");
            let l_partner = this.txt_CusCd + ' ' + this.txt_CusNm;
            let l_account = this.txt_AccCd + ' ' + this.txt_AccNm;
            if(report_info.VAL2== "" || report_info.VAL2== "null" || report_info.VAL2 == null || report_info.VAL2 == undefined)
            { 
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK047";
                this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR );
                return;
            }
            switch(report_no) { 
                case "AS": {
                        report_path = "/report/"+  report_info.VAL2 + "/" + "rpt_605140_ASForm.xlsx"; //"report/60/50/
                        report_name = report_info.VAL3+"_"+this.user.USER_ID+".xlsx"; // rpt_605140_ASForm.xlsx
                        excel = [
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A1:BY5", data: { COMPANY : l_company, TAX_CD : l_tax_cd, DATE_PRINT : l_date, PARTNER : l_partner, ACCOUNT : l_account },},//header
                                ],
                                insertRows: [
                                    {   
                                        startRow: 7, proc: "AC_RPT_6050140_01_nocache", params: [...pa],  
                                        dateColumns: [ "TR_DATE", "PAY_DATE" ] ,
                                        sumColumns: [ "TR_FAMT", "TR_AMT", "PAY_FAMT", "PAY_AMT"],
                                        total: [
                                            { 
                                                column: null, 
                                                isDisplay: true, 
                                                type: "SUM", 
                                                text: "Total: ", 
                                                isMerge: true, 
                                                isGrandTotal: true, 
                                                font: { size: 13, bold: true }, 
                                                merge:{ from: 1, to: 3 }, 
                                                fill: { type: 'pattern', pattern:'solid', fgColor:{ argb:'f9ffa8' }, bgColor:{ argb:'f9ffa8' }}
                                            }
                                        ],
                                    },
                                ],
                            },
                        ];
                        break;
                }
                case "01": {
                        report_path = "/report/"+  report_info.VAL2 + "/" + "rpt_6050140_AgedPayble.xlsx"; //"report/60/50/
                        report_name = report_info.VAL3+"_"+this.user.USER_ID+".xlsx"; // rpt_6050140_AgedPayble.xlsx
                        excel = [
                            {
                                sheet: 1,
                                stringColumns: ["TR_CCY", "PARTNER_ID"],
                                insertRange:  [
                                    { range: "A1:BY5", proc: "AC_RPT_6050140_INFO", params: [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo]  },//header
                                ],
                                insertRows: [
                                    {   
                                        startRow: 7, proc: "AC_RPT_6050140_AGEDPAY", params: [...pa1],  
                                        subStyle: { font : {   bold: true   } } ,
                                        totalStyle: { font : {   bold: true   } }
                                    },
                                ],
                            },
                        ];
                        break;
                }
                case "02": {
                        report_path = "/report/"+  report_info.VAL2 + "/" + "rpt_6050140_AgingPayment.xlsx"; //"report/60/50/
                        report_name = report_info.VAL3+"_"+this.user.USER_ID+".xlsx"; // rpt_6050140_AgingPayment.xlsx
                        excel = [
                            {
                                sheet: 1,
                                stringColumns: ["TR_CCY", "PARTNER_ID"],
                                insertRange: [
                                    { range: "A1:BY5", proc: "AC_RPT_6050140_INFO", params: [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo]  },//header
                                ],
                                insertRows: [
                                    {   
                                        startRow: 7, proc: "AC_RPT_6050140_AGINGPAY", params: [...pa1],  
                                        subStyle: { font : {   bold: true   } } 
                                    },
                                ],
                            },
                        ];
                        break;
                }
            }
            // if(!report_path) {
            //     this.showNotification(
            //         "danger",
            //         this.$t("please_select_report"),
            //         "",
            //         4000
            //         );
            //     return;
            // }

            this.isProcessing = true;

            const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
            this._ExcelSaveAs(res, report_name); 
            } else {
            this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
            }
            this.isProcessing = false;
      }
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
