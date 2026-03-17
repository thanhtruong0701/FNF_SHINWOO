<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <v-card>
                <v-row dense>
                    <v-row dense class="pl-5 pt-2 pr-2">
                        <v-col cols="2">
                            <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('biz_place')" v-model="sel_Bizplace" :lstData="cbo_Bizplace" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('summary_posting')" v-model="sel_SumPos" :lstData="cbo_SumPos" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('language')" v-model="sel_Language" :lstData="cbo_Language" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('report_type')" v-model="sel_ReportExcel" :lstData="cbo_ReportExcel" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-spacer></v-spacer>
                        <div class="d-flex">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="DXG_GridData('SEARCH')" :disabled="isProcessing" />
                            <BaseButton icon_type="excel" :btn_text="$t('print')" @onclick="On_Print" :disabled="(isProcessing || this.flag_rpt==true)" />
                        </div>
                    </v-row>
                    <v-row dense class="pl-5 pb-2 pt-2 pr-2">
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('month')" v-model=" dt_month" month default />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('fr_date')" v-model=" dt_from" start />
                        </v-col>
                        <v-col cols="1">
                            <BaseDatePicker :label="$t('to_date')" v-model="dt_to" end />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('option')" v-model="sel_Option" :lstData="cbo_Option" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('account_fr')" v-model="txt_AccCodeFr" @dblClick="$refs.accountDialog.dialogIsShow = true" />
                        </v-col>
                        <v-col cols="2">
                            <BaseInput :label="$t('accountnm')" v-model="txt_AccNmFr" disabled />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput :label="$t('account_to')" v-model="txt_AccCodeTo" @dblClick="$refs.accountDialog1.dialogIsShow = true"  />
                        </v-col>
                        <v-col cols="2">
                            <BaseInput :label="$t('accountnm')" v-model="txt_AccNmTo" disabled />
                        </v-col>
                    </v-row>
                </v-row>
                <v-row dense class="pl-5 pb-2 pt-1 pr-2">
                    <v-col cols="2">
                        <BaseSelect :label="$t('group_by')" v-model="sel_GroupBy" :lstData="groupbyList" item-value="CODE" item-text="NAME" />
                    </v-col>
                    <v-col cols="2">
                        <v-select dense hide-details item-value="PK" item-text="BANK_ID" :label="$t('account_no')" :items="bankList" v-model="selectedBank"></v-select>
                    </v-col>
                    <v-spacer></v-spacer>
                    <v-col cols="6"></v-col>
                    <div class="d-flex">
                        <BaseButton icon_type="eye_on" :btn_text="$t('expand_group')" @onclick="DXG_GridData('SHOW')" :disabled="btnShow" /> 
                    </div>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
    <v-row no-gutters>
        <v-col cols="12" class="pt-2">
            <DataGridView v-show="this.sel_GroupBy == 'ACC'" ref="gridData" :gridGroupPanel="gridGroupPanel"  :gridexpandAll="gridexpandAll" :max_height="limitHeight" :header="gridDataHeader" @cellDblClick="onRowDblClick" @onRowPrepared="onRowPrepared" sel_procedure="AC_SEL_6090020_NOCACHE" :filter_paras="[sel_Company, sel_Bizplace, sel_SumPos, dt_from, dt_to, sel_Option, txt_AccCodeFr, txt_AccCodeTo, sel_Status]" />
            <DataGridView v-show="this.sel_GroupBy == 'BANK'" ref="gridData_Bank" :gridGroupPanel="gridGroupPanel"  :gridexpandAll="gridexpandAll" :max_height="limitHeight" :header="gridDataHeader" @cellDblClick="onRowDblClick" @onRowPrepared="onRowPrepared" sel_procedure="AC_SEL_6090020_DEP_NOCACHE" :filter_paras="[sel_Company, sel_Bizplace, sel_SumPos, dt_from, dt_to, sel_Option, txt_AccCodeFr, txt_AccCodeTo, sel_Status, selectedBank]" />
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="sel_SumPos"></account-dialog>
    <account-dialog ref="accountDialog1" @returnAccountInfo="mappingAccount1" :acc_type="sel_SumPos"></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import moment from "moment"
import accountDialog from "@/components/dialog/AccountDialog";
import AccountSlipDialog from "@/components/dialog/AccountSlipDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        moment,
        accountDialog,
        AccountSlipDialog
    },
    /*############### data ##########################*/
    data: () =>
        ({
            cbo_Company: [],
            sel_Company: "",
            cbo_Bizplace: [],
            sel_Bizplace: "",
            cbo_Option: [],
            sel_Option: "",
            cbo_SumPos: [],
            sel_SumPos: "",
            cbo_Language: [],
            sel_Language: "",
            dt_month: "",
            dt_from: "",
            dt_to: "",
            txt_AccCodeFr: "",
            txt_AccNmFr: "",
            txt_AccCodeTo: "",
            txt_AccNmTo: "",
            cbo_ReportExcel: [],
            sel_ReportExcel: "", 
            gridGroupPanel: false,
            gridDataHeader:[],
            gridexpandAll:false,
            btnShow:true,
            cbo_Status:[],
            sel_Status:"2",
            seqArray: [],
            currentSeq: null,
            txtBookCCY :"",
            sel_GroupBy :"ACC",
            selectedBank: "",
            bankList: [],
            flag_rpt : false,
        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {

                this.getCommonCode("LANG");
                this.getCommonCode("REPORT_EXCEL");
                this.getCommonCode("BOOKCCY");
                this.getCommonCode("OPTION");
                this.getCommonCode("STATUS");
                this.getCommonCode("SUMPOS");
                this.getBiz_place();
            }
        },
        dt_month(val) {
            if (val) {
                this.On_change_date();
            }
        },
        sel_Option(val) {
            if (val == "LIST") {
                this.gridGroupPanel = false;
            } else {
                this.gridGroupPanel = true;
            }
            this.OnChangeHeader();
        },
        sel_Bizplace(){
            this._getDepositAccountByBiz();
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
        groupbyList() {
            return [
                {
                    CODE: "ACC",
                    NAME: this.$t("account"),
                },
                {
                    CODE: "BANK",
                    NAME: this.$t("bank"),
                }
            ];
        },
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
            }
        },
        async getBiz_place() {
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.sel_Company, this.user.PK]
            }
            this.cbo_Bizplace = await this._dsoCall(dso_bizplace_list, 'select', false);
            this._getDepositAccountByBiz();
        },
        async _getDepositAccountByBiz() {
            const dso_bank = {
                type: 'list',
                selpro: 'AC_6045050_BANK_LIST',
                para: [this.sel_Company, '', this.sel_Bizplace]
            }
            const res = await this._dsoCall(dso_bank, 'select', false) ;
            this.bankList = res; 
            if (this.bankList.length > 0) {
               // this.selectedBank = this.bankList[0].PK;
                this.bankList.unshift({PK: "", BANK_ID: "Select ALL"});
                this.selectedBank = '';
            }
        },
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "LANG":
                    this.Param = 'COAB0070';
                    break;
                case "REPORT_EXCEL":
                    this.Param = "ACRPT01";
                    break;
                case "OPTION":
                    this.Param = "ACJS0050";
                    break;
                case "STATUS":
                    this.Param = "ACBG0010";
                    break
                case "SUMPOS":
                    this.Param = "ACJS0060";
                    break;
                case "BOOKCCY":
                    this.Param = "ACBG0040";
                    break;
            }
            const result = await this._getCommonCode(this.Param, (obj == "SUMPOS"|| obj == "OPTION"?'':this.sel_Company));
            //console.log(result)
            if (result.length > 0) {
                switch (obj) {
                    case "LANG":
                        this.cbo_Language = result;
                        break;
                    case "REPORT_EXCEL":
                        this.cbo_ReportExcel = [...result.filter(x => x.VAL6 == "6090020")];
                        break;
                    case "OPTION":
                        this.cbo_Option = result;
                         result.forEach(e => { 
                            if (e.DEF_YN == "Y") {
                                this.sel_Option = e.CODE; 
                            }
                        });
                        break;
                    case "STATUS":
                        this.cbo_Status = [...result.filter(x => x.VAL1 == 'Y')];
                        break;
                    case "SUMPOS":
                        this.cbo_SumPos = result;
                        result.forEach(e => { 
                            if (e.DEF_YN == "Y") {
                                this.sel_SumPos = e.CODE; 
                            }
                        });
                        break;
                    case "BOOKCCY":
                        const result_bookccy = result;
                        result_bookccy.forEach(e => {
                            if (e.DEF_YN == "Y") {
                                this.txtBookCCY = e.CODE;
                            }
                        });
                        break;
                }
            }
        },
        On_change_date() {
            //month 
            this.dt_from = this._startMonth(this.dt_month); // moment(this.dt_month, 'YYYYMM').startOf('month').format('YYYYMMDD');
            this.dt_to = this._endMonth(this.dt_month); //moment(this.dt_month, 'YYYYMM').endOf('month').format('YYYYMMDD');
        },
        async DXG_GridData(obj) {
            switch (obj) {
                case "SHOW": 
                if(this.gridexpandAll == false)
                    this.gridexpandAll = true;
                else 
                    this.gridexpandAll = false;
                 if(this.sel_GroupBy == 'ACC' ){
                    this.$refs.gridData.reFresh();
                }
                if(this.sel_GroupBy == 'BANK' ){
                    this.$refs.gridData_Bank.reFresh();  
                }
                 
                break;
                case 'SEARCH':
                    
                            // ORD, GROUP_NM, VOUCHERNO, TR_DATE, CODES_OF_ACC, NAME_OF_ACC, ACC_CD, ACC_NM, DESCRIPTION, DESCRIPTION_LOCAL, 
                            // DEBIT_AMT, CREDIT_AMT, DEBIT_BAL_AMT, CREDIT_BAL_AMT, DEBIT_FC_AMT, CREDIT_FC_AMT, DEBIT_FC_BAL_AMT, CREDIT_FC_BAL_AMT,
                            //  SEQ, INVOICE_NO, DEBIT_PARTNER, CREDIT_PARTNER, TR_ENCLOSE 
                       // this.OnChangeHeader() 
                       if(this.sel_GroupBy == 'ACC' ){
                          this.$refs.gridData.loadData();
                       }
                       if(this.sel_GroupBy == 'BANK' ){
                          this.$refs.gridData_Bank.loadData();
                       }
                    break;
            }

        },
        OnChangeHeader()
        {
            this.$refs.gridData.reRender();
            this.$refs.gridData_Bank.reRender();
            var format_BookCcy =  this.txtBookCCY == 'VND' ? 0 : 2;
            var format_num = 0;
            var format_num2 = 2;
             if (this.sel_Option == 'T')
                            {   this.btnShow = false;
                                
                                 this.gridDataHeader = [ { dataField: 'VOUCHERNO',  caption: this.$t('voucherno'), allowEditing: false , width:150},
                                        { dataField: 'TR_DATE', caption: this.$t('tr_date'), allowEditing: false,  dataType: 'date' , width:80},
                                        { dataField: 'CDNM_OF_ACC',  caption: this.$t('group') , allowEditing: false ,groupIndex: "0", width:80,},
                                        { dataField: 'CODES_OF_ACC',  caption: this.$t('codes_of_acc'), allowEditing: false, width:80  },
                                        { dataField: 'NAME_OF_ACC',  caption: this.$t('name_of_acc'), allowEditing: false, width:80  },
                                        { dataField: 'ACC_CD',  caption: this.$t('acc_cd'), allowEditing: false , width:80},
                                        { dataField: 'ACC_NM',  caption: this.$t('acc_nm'), allowEditing: false , width:80 },
                                        { dataField: 'DESCRIPTION',  caption: this.$t('description'), allowEditing: false , width:80},
                                        { dataField: 'DESCRIPTION_LOCAL',  caption: this.$t('description_local'), allowEditing: false , width:80},
                                        { dataField: 'DEBIT_AMT',  caption: this.$t('debit_amt'), allowEditing: false ,  dataType: 'number' , formatFloat: format_BookCcy, width:100},
                                        { dataField: 'CREDIT_AMT',  caption: this.$t('credit_amt'), allowEditing: false ,  dataType: 'number' , formatFloat: format_BookCcy, width:100},
                                        { dataField: 'DEBIT_BAL_AMT',  caption: this.$t('debit_bal_amt'), allowEditing: false ,  dataType: 'number' , formatFloat: format_BookCcy, width:100},
                                        { dataField: 'CREDIT_BAL_AMT',  caption: this.$t('credit_bal_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_BookCcy, width:100 },
                                        { dataField: 'DEBIT_FC_AMT',  caption: this.$t('debit_fc_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_num2, width:100 },
                                        { dataField: 'CREDIT_FC_AMT',  caption: this.$t('credit_fc_amt'), allowEditing: false  ,  dataType: 'number', formatFloat: format_num2, width:100},
                                        { dataField: 'DEBIT_FC_BAL_AMT',  caption: this.$t('debit_fc_bal_amt'), allowEditing: false ,  dataType: 'number' , formatFloat: format_num2, width:100},
                                        { dataField: 'CREDIT_FC_BAL_AMT',  caption: this.$t('credit_fc_bal_amt'), allowEditing: false  ,  dataType: 'number', formatFloat: format_num2, width:100},
                                        { dataField: 'SEQ',  caption: this.$t('seq'), allowEditing: false , width:100},
                                        { dataField: 'INVOICE_NO',  caption: this.$t('invoice_no'), allowEditing: false , width:100},
                                        { dataField: 'INVOICE_DATE',  caption: this.$t('invoice_date'), allowEditing: false , width:100, dataType: "date"},
                                        { dataField: 'DEBIT_PARTNER',  caption: this.$t('debit_partner'), allowEditing: false , width:100},
                                        { dataField: 'CREDIT_PARTNER',  caption: this.$t('credit_partner'), allowEditing: false , width:100},
                                        { dataField: 'BANK_ID',  caption: this.$t('bank_id'), allowEditing: false , width:100},
                                        { dataField: 'TR_ENCLOSE',  caption: this.$t('tr_enclose'), allowEditing: false , width:100}, 
                                    ];
                                 
                            }
                            if (this.sel_Option == 'A') 
                            {this.btnShow = true;
                                this.gridDataHeader = [{ dataField: 'VOUCHERNO',  caption: this.$t('voucherno'), allowEditing: false, width:150 },
                                    { dataField: 'TR_DATE', caption: this.$t('tr_date'), allowEditing: false,  dataType: 'date', width:80 },
                                    { dataField: 'CODES_OF_ACC',  caption: this.$t('codes_of_acc'), allowEditing: false, width:80  },
                                    { dataField: 'NAME_OF_ACC',  caption: this.$t('name_of_acc'), allowEditing: false , width:80 },
                                    { dataField: 'ACC_CD',  caption: this.$t('acc_cd'), allowEditing: false, width:80 },
                                    { dataField: 'ACC_NM',  caption: this.$t('acc_nm'), allowEditing: false , width:120 },
                                    { dataField: 'DESCRIPTION',  caption: this.$t('description'), allowEditing: false, width:100 },
                                    { dataField: 'DESCRIPTION_LOCAL',  caption: this.$t('description_local'), allowEditing: false, width:100 },
                                    { dataField: 'DEBIT_AMT',  caption: this.$t('debit_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_BookCcy, width:100 },
                                    { dataField: 'CREDIT_AMT',  caption: this.$t('credit_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_BookCcy, width:100 },
                                    { dataField: 'DEBIT_BAL_AMT',  caption: this.$t('debit_bal_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_BookCcy, width:100 },
                                    { dataField: 'CREDIT_BAL_AMT',  caption: this.$t('credit_bal_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_BookCcy, width:100 },
                                    { dataField: 'DEBIT_FC_AMT',  caption: this.$t('debit_fc_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_num2, width:100 },
                                    { dataField: 'CREDIT_FC_AMT',  caption: this.$t('credit_fc_amt'), allowEditing: false  ,  dataType: 'number', formatFloat: format_num2, width:100},
                                    { dataField: 'DEBIT_FC_BAL_AMT',  caption: this.$t('debit_fc_bal_amt'), allowEditing: false ,  dataType: 'number', formatFloat: format_num2, width:100 },
                                    { dataField: 'CREDIT_FC_BAL_AMT',  caption: this.$t('credit_fc_bal_amt'), allowEditing: false  ,  dataType: 'number', formatFloat: format_num2, width:100},
                                    { dataField: 'SEQ',  caption: this.$t('seq'), allowEditing: false, width:100 },
                                    { dataField: 'INVOICE_NO',  caption: this.$t('invoice_no'), allowEditing: false , width:100},
                                    { dataField: 'INVOICE_DATE',  caption: this.$t('invoice_date'), allowEditing: false , width:100, dataType: "date"},
                                    { dataField: 'DEBIT_PARTNER',  caption: this.$t('debit_partner'), allowEditing: false , width:100},
                                    { dataField: 'CREDIT_PARTNER',  caption: this.$t('credit_partner'), allowEditing: false , width:100},
                                    { dataField: 'BANK_ID',  caption: this.$t('bank_id'), allowEditing: false , width:100},
                                    { dataField: 'TR_ENCLOSE',  caption: this.$t('tr_enclose'), allowEditing: false , width:100},
                                ];

                            } 
             this.$refs.gridData.reFresh();   
             this.$refs.gridData_Bank.reFresh();
        },
        onRowPrepared(e) {
            if (e.rowType == "data") { 
                if (e.data.ORD != "1"  ) {
                    e.rowElement.style.fontWeight = "bold";
                }
                
                if (e.data.ORD == "4") {
                    var prn_color = 'RED';
                    e.rowElement.style.color = prn_color;
                }

                if (e.data.ORD == "0"  ) {
                    var prn_color = '#e6f2ff';
                    e.rowElement.style.backgroundColor = prn_color;
                    e.rowElement.style.color = '#0080ff';
                }
            }
        },
        mappingAccount(item) {
            //console.log(item);
             this.txt_AccNmFr = item.AC_NM;
             this.txt_AccCodeFr = item.AC_CD;
            // this.txt_AC_PK = item.PK;
        },
         mappingAccount1(item) {
            //console.log(item);
             this.txt_AccNmTo = item.AC_NM;
             this.txt_AccCodeTo = item.AC_CD;
            // this.txt_AC_PK = item.PK;
        },
        onRowDblClick({ rowType, data }) {
            //console.log(data);
            if(rowType === "data") {
                //this.currentSeq= key
                this.currentSeq = data.SEQ;
                // console.log(this.currentSeq);
                this.seqArray = this.$refs.gridData.getDataSource().map(x => x.SEQ)
                //console.log(this.seqArray);
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async On_Print() {
            this.flag_rpt = true;
            var report_info = this.cbo_ReportExcel.find(x => x.CODE == this.sel_ReportExcel);
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var BizPlace_info = this.cbo_Bizplace.find(x => x.PK == this.sel_Bizplace);
            const lst_CIRCULARS       = await this._getCommonCode("AC150001", 0);
            const CIRCULARS_info      = lst_CIRCULARS[0].CODE;
            var _P_RPT_FILE = '';
            if(this.sel_ReportExcel == "6090020_SHEET"){
                this.flag_rpt = false;  
                if(this.sel_GroupBy == 'ACC' ){
                    var file_nm = report_info.VAL3 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
                    var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
                    var _P_RPT_FILE = report_info.VAL3;
                }
                if(this.sel_GroupBy == 'BANK' ){
                    var file_nm = report_info.VAL4 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
                    var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL4;
                    var _P_RPT_FILE = report_info.VAL4;
                }
            }
            else{
                this.flag_rpt = false;  
                var file_nm = report_info.VAL3 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
                var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
                var _P_RPT_FILE = report_info.VAL3;
            }
            
            var param = [{
                                P_RPT_ID:   report_info.VAL1,
                                P_RPT_URL:  report_info.VAL2,
                                P_RPT_FILE: _P_RPT_FILE,
                                P_COMP_ID:  company_info.PARTNER_ID,
                                P_COMP_NM:  company_info.TEXT,
                                P_COMP_TAX: company_info.TAX_CODE,
                                P_COMP_ADD: company_info.ADDR1,
                                P_COMPANY:  this.sel_Company,
                                P_BIZ:      this.sel_Bizplace,
                                P_BIZ_ID:   BizPlace_info.NAME,
                                P_BIZ_NM:   BizPlace_info.LOC_NM,
                                P_BIZ_TAX:  BizPlace_info.TAX_CD,
                                P_BIZ_ADD:  BizPlace_info.ADDR_NM1,
                                P_POSUM:    this.sel_SumPos, 
                                P_DT_FROM:  this.dt_from, 
                                P_DT_TO:    this.dt_to, 
                                P_OPTION:   this.sel_Option, 
                                P_ACC_CD_FR: this.txt_AccCodeFr, 
                                P_ACC_CD_TO: this.txt_AccCodeTo, 
                                P_STATUS:   this.sel_Status,
                                P_CIRCULARS  : CIRCULARS_info,
                                P_BOOK_CCY : this.txtBookCCY,
                                P_LANGUAGE : this.sel_Language,
                        }];  
            try {
                console.log(param);
                this.flag_rpt = false;  
                const result = await this.$axios.$get(url_path, {
                    responseType: "blob",
                    params: {
                        para: param
                    }
                });
                this._ExcelSaveAs(result, file_nm);

            } catch (e) {
                this.flag_rpt = false; 
                this.showNotification("danger", e.message, "", 4000);
            }
        }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
