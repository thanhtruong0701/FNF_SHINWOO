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
                    <v-col cols="2">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('voucher_no')" v-model="txt_Voucher" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('invoice_no')" v-model="txt_InvoiceNo" />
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
                        <BaseInput :label="$t('account')" v-model="txt_CusNm" @dblClick="$refs.accountDialog.dialogIsShow = true">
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
                    <v-col cols="2" class="pt-2" align="left">
                        {{$t("total")}}
                        &nbsp;<b style="color:red"> {{txt_total}} </b> &nbsp;
                        {{$t("rows")}}
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1"> 
            <DataGridView ref="grdData" :max_height="limitHeight" :header="[
                                    {  dataField: 'ROWNUM',        caption: this.$t('row_num') ,            allowEditing: false , width:50 },
                                    {  dataField: 'PK',            caption: this.$t('seq') ,                allowEditing: false , width:50 }, 
                                    {  dataField: 'AC_CD',         caption: this.$t('acc_code') ,           allowEditing: false , width:80 },
                                    {  dataField: 'AC_NM',         caption: this.$t('acc_nm') ,             allowEditing: false , width:150},
                                    {  dataField: 'CUST_NO',       caption: this.$t('partner_code') ,       allowEditing: false , width:80 },
                                    {  dataField: 'CUST_NM',       caption: this.$t('partner_nm') ,         allowEditing: false , width:220},
                                    {  dataField: 'TR_DATE',       caption: this.$t('trans_date') ,         allowEditing: false , width:80, dataType: 'date'  },
                                    {  dataField: 'VOUCHERNO',     caption: this.$t('voucher_no') ,         allowEditing: false , width:80 }, 
                                    {  dataField: 'SERIAL_NO',     caption: this.$t('serial_no') ,          allowEditing: false , width:80 },   
                                    {  dataField: 'INVOICE_DATE',  caption: this.$t('invoice_date') ,       allowEditing: false , width:80, dataType: 'date'   },  
                                    {  dataField: 'INVOICE_NO',    caption: this.$t('invoice_no') ,         allowEditing: false , width:80 },  
                                    {  dataField: 'DUE_DATE',      caption: this.$t('due_date') ,           allowEditing: false , width:80 , dataType: 'date' },  
                                    {  dataField: 'TR_CCY',        caption: this.$t('ap_ccy') ,             allowEditing: false , width:80 },  
                                    {  dataField: 'TR_FAMT',       caption: this.$t('ap_trans') ,           allowEditing: false , width:100, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },  
                                    {  dataField: 'TR_AMT',        caption: this.$t('ap_books') ,           allowEditing: false , width:100, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },   
                                    {  dataField: 'PAY_FAMT',      caption: this.$t('pay_trans') ,          allowEditing: false , width:100, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },  
                                    {  dataField: 'PAY_AMT',       caption: this.$t('pay_books') ,          allowEditing: false , width:100, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },  
                                    {  dataField: 'BALANCE_FAMT',  caption: this.$t('balance_trans') ,      allowEditing: false , width:100, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },   
                                    {  dataField: 'BALANCE_AMT',   caption: this.$t('balance_books') ,      allowEditing: false , width:100, dataType: 'number',  formatFloat: 2, summaryType: 'sum' },   
                                    {  dataField: 'TR_REMARK',     caption: this.$t('description') ,        allowEditing: false , width:220 },  
                                    {  dataField: 'TR_REMARK2',    caption: this.$t('description_local') ,  allowEditing: false , width:220},   
                                 ]" :gridGroupPanel="true" :gridexpandAll="true"
                                 @setDataSource="onAfterLoad" select_mode="Single" 
                                 sel_procedure="AC_SEL_6050135_AP_BALANCE" :filter_paras="[sel_Company, sel_BizPlace, dt_TransFrom, dt_TransTo, txt_CusPk, txt_AccPk, txt_PLPk, txt_Seq, txt_Voucher, txt_InvoiceNo, sel_Type ]" />
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <!-- <confirm-dialog ref="dlg_Save" @onConfirm="OnConfirmSave"></confirm-dialog> -->
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" />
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
            txt_total: "0",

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
                    this.Param = 'EACAB001';
                        const result_Type = await this._getCommonCode("EACAB001", "");
                        this.cbo_Type = result_Type;
                    break;
                case "BIZ_PLACE":
                    dso = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_V2',
                        para: [this.sel_Company, this.user.PK]
                    };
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
                        //this.cbo_Type = result;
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
                     this.onReport();
                    break;
            }
        },
        onAfterLoad() {
            this.txt_total = this.$refs.grdData.getDataSource().length;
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
        /* REPORT EXCEL*/
        async onReport() 
        {
            let p_param = [this.sel_Company, this.sel_BizPlace, this.dt_TransFrom, this.dt_TransTo, this.txt_CusPk, this.txt_AccPk, this.txt_PLPk, this.txt_Seq, this.txt_Voucher, this.txt_InvoiceNo, this.sel_Type ];
            let report_path = "";
            let report_name = "";
            let excel = [];
            var BizPlace_info      = this.cbo_BizPlace.find(x => x.PK == this.sel_BizPlace); 
            let l_company = BizPlace_info.TEXT;
            let l_address = BizPlace_info.ADDR_NM1;
            let l_date =  moment(this.dt_TransFrom).format("DD/MM/YYYY") + " ~ " + moment(this.dt_TransTo).format("DD/MM/YYYY");
            let l_type = this.cbo_Type.find(x => x.CODE == this.sel_Type);
            l_type = l_type.NAME;
            let l_voucher_no = this.txt_Voucher;
            let l_invoice_no = this.txt_InvoiceNo;
            let l_seq = this.txt_Seq;
            let l_po_no = '';
            
             report_path = "report/60/50/rpt_6050135_AP_BALANCE.xlsx";
             report_name = "rpt_6050135_AP_BALANCE" +"_"+this.user.USER_ID+".xlsx"; 

                excel = [
                    //sheet1
                    {
                    sheet: 1,
                   insertRange: [
                       { range: "A1:V3", data: { COMPANY : l_company, ADDRESS : l_address, DATE: l_date, TYPE: l_type, VOUCHER_NO: l_voucher_no, SEQ: l_seq, INVOICE_NO: l_invoice_no, PO_NO: l_po_no}},//header
                    ],
                    insertRows: [
                        {
                        startRow: 5,
                            proc: "AC_RPT_6050135_AP_BALANCE",
                            params: [...p_param],
                            stringColumns: ["PK", "AC_CD"],
                            subStyle: { font: { bold: true, size: 11 }, 
                                    fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: '79afe8'},
                                        bgColor : { argb: '79afe8'}
                                     } },
                            totalStyle: { font: { bold: true, size: 13, color: { argb: "fa0526" }  }, 
                                    fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'b5fcb5'},
                                        bgColor : { argb: 'b5fcb5'}
                                     } },
                        },
                    ],
                    },
                ];

                if (!report_path) {
                    this.showNotification(
                    "danger",
                    this.$t("please_select_report"),
                    "",
                    4000
                );
                return;
            }
           const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            if(res && res.size > 0){
                this._ExcelSaveAs(res, report_name); 
            } else {
                this.showNotification( "danger", this.$t("fail_to_export_report"), "", 4000 );
            }
            this.isProcessing = false;
        },
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
