<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pl-2 pr-2 pt-2 pb-2" align="center">
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" @change="onChangeCompany()" />
                    </v-col>
                     <v-col cols="2">
                            <v-select dense cache-items hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput v-model="txt_VoucherNo" :label="$t('voucher_no')" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput v-model="txt_InvoiceNo" :label="$t('invoice_no')" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq" />
                    </v-col>
                    <v-col cols="2">
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="false" @onclick="On_Print"/>
                        </div>
                    </v-col>
                </v-row>
                <v-row dense class=" pr-2 pl-2 py-0" align="center">
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('trans_to')" v-model="dt_TransFr" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('trans_fr')" v-model="dt_TransTo" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('trans_amt')" v-model="txt_TransAmount" />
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
                    <v-col cols="2">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridData" :header="[  
                                    {  dataField: 'NUM',             caption: this.$t('num') , allowEditing: false },
                                    {  dataField: 'SEQ_AR',          caption: this.$t('seq_ar') , allowEditing: false }, 
                                    {  dataField: 'INVOICE_NO',      caption: this.$t('invoice_no') , allowEditing: false },
                                    {  dataField: 'INVOICE_DATE',    caption: this.$t('invoice_date') , allowEditing: false, dataType: 'date'  },
                                    {  dataField: 'VOUCHERNO_AR',    caption: this.$t('voucherno_ar') , allowEditing: false },
                                    {  dataField: 'TR_DATE',         caption: this.$t('tr_date') , allowEditing: false, dataType: 'date' }, 

                                    {  dataField: 'AR_FAMT',         caption: this.$t('ar_famt') , allowEditing: false , dataType: 'number'  },
                                    {  dataField: 'AR_AMT',          caption: this.$t('ar_amt') , allowEditing: false, dataType: 'number'   },
                                    {  dataField: 'AC_CD',           caption: this.$t('ac_cd') , allowEditing: false },

                                    {  dataField: 'AC_NM',           caption: this.$t('ac_nm') , allowEditing: false },
                                    {  dataField: 'SEQ_RECV',        caption: this.$t('seq_recv') , allowEditing: false},
                                    {  dataField: 'VOUCHERNO_RECV',  caption: this.$t('voucherno_recv') , allowEditing: false },

                                    {  dataField: 'RECV_DATE',       caption: this.$t('recv_date') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'RECV_FAMT',       caption: this.$t('recv_famt') , allowEditing: false, dataType: 'number'  },
                                    {  dataField: 'RECV_AMT',        caption: this.$t('recv_amt') , allowEditing: false, dataType: 'number'   },

                                    {  dataField: 'PARTNER_CODE',    caption: this.$t('partner_code') , allowEditing: false },
                                    {  dataField: 'PARTNER_NAME',    caption: this.$t('partner_name') , allowEditing: false },
                                    {  dataField: 'REMARK',          caption: this.$t('remark') , allowEditing: false },
                                    {  dataField: 'REMARK2',         caption: this.$t('remark2') , allowEditing: false },
                                    {  dataField: 'TR_STATUS',       caption: this.$t('tr_status') , allowEditing: false }
                                 ]" :max_height="limitHeight" sel_procedure="AC_SEL_6060032_AR_BAL_NOCACHE" 
                                 @cellDblClick="onCellDblClick" 
                                 :filter_paras="[  sel_Company, 
                                                    dt_TransFr, 
                                                    dt_TransTo, 
                                                    txt_CusPk, 
                                                    txt_PLPk, 
                                                    txt_AccPk, 
                                                    txt_Seq, 
                                                    txt_VoucherNo, 
                                                    txt_InvoiceNo, 
                                                    sel_Type, 
                                                    txt_TransAmount,
                                                    lstBizPlace  
                                                ]" />

        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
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
import AccountSlipDialog from '@/components/dialog/AccountSlipDialog';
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
        AccountDialog,
        AccountSlipDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({

            btnSearch: false,
            btnPrint: false,

            cbo_Company: [],
            sel_Company: "",
            sel_Type: "RECEIVABLE",
            txt_InvoiceNo: "",
            txt_VoucherNo: "",
            txt_Seq: "",

            dt_TransTo: "",
            dt_TransFr: "",

            txt_CusNm: "",
            txt_CusCd: "",
            txt_CusPk: "",
            txt_PLNm: "",
            txt_PLCd: "",
            txt_PLPk: "", 
            sel_Report: "",

            txt_AccNm: "",
            txt_AccCd: "",
            txt_AccPk: "",

            txt_TransAmount: "",
            currentSeq: 0,
            seqArray: null,
            report1: [ ],
            bizPlaceList: [],
            lstBizPlace: "",
        }),
    /*############### created #######################*/
    async created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                //this.getCommonCode("TYPE");
                //this.getCommonCode("REPORT");
                this.sel_Type = "RECEIVABLE";
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 250
        },
        cbo_Type() {
            return [{
                    CODE: "RECEIVABLE",
                    NAME: this.$t('RECEIVABLE')
                },
                {
                    CODE: "RECEIVED",
                    NAME: this.$t("RECEIVED")
                }
            ]
        },
        cbo_Report() {
            return [{
                    CODE: "01",
                    NAME: this.$t('Aged receivables')
                },
                {
                    CODE: "011",
                    NAME: this.$t("Aged receivables/invoice date")
                },
                {
                    CODE: "AS",
                    NAME: this.$t("AS Form")
                }
            ]
        }
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
    async getCompanyList() {
            const result = await this._getCompanyByUser(this.user.PK);
            if (result) {
                this.cbo_Company = result;
                this.sel_Company = this.cbo_Company[0].PK;
            }
            const dso_bizplace_list = {
                    type: 'list',
                    selpro: 'SYS_SEL_BIZ_PLACE_V2',
                    para: [this.sel_Company, this.user.PK]
                }
                this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
                if(this.bizPlaceList.length > 0)
                {
                    this.lstBizPlace = this.bizPlaceList[0].PK;
                }
    },
    async onChangeCompany()
    {
      this.bizPlaceList = [];
      const dso_bizplace_list = {
                        type: 'list',
                        selpro: 'SYS_SEL_BIZ_PLACE_v2',
                        para: [this.sel_Company, this.user.PK]
                          }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
      if(this.bizPlaceList.length > 0)
      {
        this.lstBizPlace = this.bizPlaceList[0].PK;
      }
    },
        async getCommonCode(obj) {
            var Param = [],
                dso;
            switch (obj) {
                case "TYPE":
                    this.Param = 'EACAB001';
                    break;
                case "REPORT":
                    this.Param = 'GFQC0016';
                    break;
            }
            // const result =  await this._getCommonCode(this.Param, this.sel_Company);  
            const result = await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "TYPE":
                        this.cbo_Type = result;
                        this.sel_Type = 'AL';
                        break;
                    case "REPORT":
                        this.cbo_Report = result;
                        this.sel_Report = '40';
                        break;
                }
            }
        },
        onClick(obj) {
            switch (obj) {
                case "SEARCH":
                    this.$refs.gridData.loadData();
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
        onCellDblClick(row) {
            if (row.rowType == "DATA") {
                this.currentSeq = row.data.SEQ_AR;
                const _gridData = this.$refs.gridData.getDataSource();
                this.seqArray = _gridData.map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true

            }
        },
        /*async On_Print() {

            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);

            var file_nm = "rpt6060032_AGEDRECEIVABLES_" + this.user.USER_ID + ".xlsx";
            var url_path = "/report/60/rpt6060032";

            var param = [{
                P_RPT_ID:   "rpt6060032_AGEDRECEIVABLES",
                P_RPT_FILE: "rpt6060032_AGEDRECEIVABLES",
                P_RPT_URL: url_path,
                P_COMP_ID: company_info.PARTNER_ID,
                P_COMP_NM: company_info.TEXT,
                P_COMP_TAX: company_info.TAX_CODE,
                P_COMP_ADD: company_info.ADDR1,
                P_COMPANY: this.sel_Company,
                P_FR_DATE: this.dt_TransFr,
                P_TO_DATE: this.dt_TransTo,
                P_ACC_PK: this.txt_AccPk,
                P_PARTNER_PK: this.txt_CusPk,
            }];
            try {
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                this._ExcelSaveAs(result, file_nm);

            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        },*/

        async On_Print(){
        let pa = [ this.sel_Company, this.dt_TransFr, this.dt_TransTo, this.txt_CusPk, this.txt_PLPk, this.txt_AccPk, this.txt_Seq, this.txt_VoucherNo, this.txt_InvoiceNo, this.sel_Type, this.txt_TransAmount, this.lstBizPlace ];  
        //pa.push(this.selectedMonth);

        let report_no = this.sel_Report;       
        let excel = [];
        let report_path = "";
        let report_name = "";

        switch(report_no) { 
          case "01": {
            report_path = "report/60/60/rpt_6060032_AgedReceive.xlsx";
            report_name = "rpt_6060032_AgedReceive.xlsx";
            excel = [
              {
                sheet: 1,
                insertRange: [
                  { range: "A1:BY3", proc: "AC_RPT_6060032_AGEDINV_M", params: [this.sel_Company, this.lstBizPlace, this.dt_TransFr, this.dt_TransTo]  },//header
                ],
                insertRows: [
                  {   
                    startRow: 7, proc: "AC_RPT_6060032_AGEDINV", params: [...pa],  subStyle: { font : {   bold: true   } } //, imageColumns: ["BASE64"], dateColumns: [ "JOIN_DT", "BIRTH_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID" ],
                    //total: [
                    //  {   column: "ORG", isDisplay: false, type: "SUM", text: "Total $[0]: $[1] record(s) ", isMerge: true  },
                    //  {   column: null, isDisplay: true, type: "SUM", text: "Total: $[1] record(s) ", isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true }, merge:{ from:1, to:4 },  fill: { type: 'pattern', pattern:'solid',  fgColor:{argb:'f9ffa8'},  bgColor:{argb:'f9ffa8'}}    },
                    //]
                  },
                ],
              },
            ];
            break;
          }
        }
        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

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
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
