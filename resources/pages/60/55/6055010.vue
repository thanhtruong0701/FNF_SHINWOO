<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pr-2">
                    <v-spacer />
                    <div class="d-flex"> 
                        <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="btnSelect" @onclick="onClick('GETAP')" v-if="dlgIsShow" /> 
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                        <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="btnConfirm" @onclick="onClick('CONFIRM')" />
                        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="btnCancel" @onclick="onClick('CANCEL')" />
                        <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="btnUpdate" @onclick="onClick('UPDATE')" />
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
                        <BaseDatePicker default :label="$t('pay_date')" mandatory v-model="dt_Paydate" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" :label="$t('status')" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect v-model="sel_Balance" :lstData="cbo_Balance" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('voucher')" v-model="txt_Voucher" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>
                <v-row dense class=" pr-2 pl-2 pa-1" align="center">
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('pay_due_dt_to')" v-model="dt_PayDueFr" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('pay_due_dt_fr')" v-model="dt_PayDueTo" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker start :label="$t('trans_dt_to')" v-model="dt_PayFr" />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker default :label="$t('trans_dt_fr')" v-model="dt_PayTo" />
                    </v-col>
                    <v-col cols="1">
                        <BaseCheckbox :label="$t('payment')" true-value="T" false-value="F" v-model="chk_Payment" color="red" />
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
                    <v-col cols="3">
                        <BaseInput :label="$t('accountcd')" v-model="txt_AccNm" @dblClick="$refs.accountDialog.dialogIsShow = true">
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
    <v-row no-gutters class="pa-2">
        <v-col cols="4" dense>
            <v-btn-toggle v-model="tabs" mandatory active-class="blue white--text" dense>
                <v-btn dense>
                    {{$t("amount_infor")}}
                </v-btn>
                <v-btn dense>
                    {{$t("payment&balance")}}
                </v-btn>
                <v-btn dense>
                    {{$t("invoice&plan")}}
                </v-btn>
            </v-btn-toggle>
        </v-col>
        <v-spacer />
        <v-col cols="2" class="pt-2" align="center">
            {{$t("total")}}
            &nbsp;<b style="color:red"> {{txt_total}} </b> &nbsp;
            {{$t("voucher")}}
        </v-col>
        <v-col cols="2" class="pt-2" align="right" >
            <div class="d-flex">
                <BaseInput v-model="txt_TotalAmtTrans" number precision="2" readonly /> &nbsp;
                <BaseInput v-model="txt_TotalAmtBooks" number readonly />
            </div>
        </v-col>
        <v-spacer />
        <v-col cols="2" class="pt-2" align="right" v-show="dis_select">
            <div>
                {{$t("checked:")}} &nbsp;
                <b style="color:red"> {{txt_rows}} </b> &nbsp;
                {{$t("rows")}} &nbsp;
            </div>
        </v-col>
        <v-col cols="2" class="pt-2" align="right" v-show="dis_select">
            <div class="d-flex">
                <BaseInput v-model="txt_TotalAmtTrans_Chk" number precision="2" readonly /> &nbsp;
                <BaseInput v-model="txt_TotalAmtBooks_Chk" number readonly />
            </div>
        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 0">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridAmountInfor" :header="[  
                                    {  dataField: 'TRH_PK',            caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'VOUCHER_TYPE',      caption: this.$t('voucher_type') , allowEditing: false, width:80 }, 
                                    {  dataField: 'VOUCHERNO',         caption: this.$t('voucher_no') , allowEditing: false, width:100 },
                                    {  dataField: 'PRPS_DATE',         caption: this.$t('prps_date') , allowEditing: false , dataType: 'date', width:80  },
                                    {  dataField: 'TAKEIN_DATE',       caption: this.$t('takein_date') , allowEditing: false, dataType: 'date', width:80 },
                                    {  dataField: 'APPR_DATE',         caption: this.$t('appr_date') , allowEditing: false, dataType: 'date', width:80 },
                                    {  dataField: 'APPR_NO',           caption: this.$t('appr_no') , allowEditing: false, width:80 },
                                    {  dataField: 'REMARK',            caption: this.$t('description') , allowEditing: false, width:220 }, 
                                    {  dataField: 'CUSTOMER',          caption: this.$t('customer_name') , allowEditing: false, width:220  },
                                    {  dataField: 'PAY_DATE',          caption: this.$t('pay_date') , allowEditing: false, dataType: 'date'   },
                                    {  dataField: 'PAY_METHOD',        caption: this.$t('pay_method') , allowEditing: false }, 
                                    {  dataField: 'TR_FAMT',           caption: this.$t('amount_trans') , allowEditing: false, dataType: 'number', formatFloat: 2, }, 
                                    {  dataField: 'TR_AMT',            caption: this.$t('amount_books') , allowEditing: false, dataType: 'number', formatFloat: 0,  }, 
                                    {  dataField: 'INVOICE_NO',        caption: this.$t('invoice_no') , allowEditing: false }, 
                                    {  dataField: 'INVOICE_DATE',      caption: this.$t('invoice_date') , allowEditing: false, dataType: 'date'  }, 
                                    {  dataField: 'SERIAL_NO',         caption: this.$t('serial_no') , allowEditing: false },  
                                    {  dataField: 'DUE_DATE',          caption: this.$t('due_date') , allowEditing: false, dataType: 'date'  },  
                                    {  dataField: 'PLANDUE_DATE',      caption: this.$t('plan_due_date') , allowEditing: false, dataType: 'date'  },  
                                    {  dataField: 'PAYMENT_YN',        caption: this.$t('payment_yn') , allowEditing: false  , dataType: 'checkbox' }, 
                                 ]" select_mode="Multiple" sel_procedure="AC_SEL_6055010_PAYABLE_NOCACHE" :filter_paras="[sel_Company, sel_Status, txt_Seq, dt_PayDueFr, dt_PayDueTo, dt_PayFr, dt_PayTo, txt_CusPk, txt_Voucher, txt_PLPk, sel_Type, tabs, sel_Balance, dt_Paydate, txt_AccPk, chk_Payment, sel_BizPlace ]" :max_height="limitHeight" @cellDblClick="onRowDblClick" @onSelectionChanged="OnGetPK_gridAmountInfor" @is_process="isProcessing=$event" @setDataSource="onAfterLoad" />

        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 1">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridPaymentBalance" :header="[  
                                    {  dataField: 'PK',             caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'VOUCHERNO',      caption: this.$t('voucher_no') , allowEditing: false }, 
                                    {  dataField: 'PL_NM',          caption: this.$t('pl_name') , allowEditing: false },
                                    {  dataField: 'TR_REMARK',      caption: this.$t('description') , allowEditing: false, width:220  },
                                    {  dataField: 'TR_REMARK2',     caption: this.$t('description_local') , allowEditing: false, width:220  }, 
                                    {  dataField: 'TR_FAMT',           caption: this.$t('amount_trans') , allowEditing: false, dataType: 'number', formatFloat: 2, }, 
                                    {  dataField: 'TR_AMT',            caption: this.$t('amount_books') , allowEditing: false, dataType: 'number', formatFloat: 0,  }, 
                                    {  dataField: 'PAID_TRANS',       caption: this.$t('pay_trans') , allowEditing: false  },
                                    {  dataField: 'PAID_BOOKS',caption: this.$t('pay_books') , allowEditing: false  },
                                    {  dataField: 'BALANCE_TRANS',    caption: this.$t('balance_trans') , allowEditing: false , dataType: 'number', formatFloat: 2, }, 
                                    {  dataField: 'BALANCE_BOOKS',    caption: this.$t('balance_books') , allowEditing: false , dataType: 'number', formatFloat: 0,  }, 
                                 ]" sel_procedure="AC_SEL_6055010_PAYABLE_NOCACHE" :filter_paras="[sel_Company, sel_Status, txt_Seq, dt_PayDueFr, dt_PayDueTo, dt_PayFr, dt_PayTo, txt_CusPk, txt_Voucher, txt_PLPk, sel_Type, tabs, sel_Balance, dt_Paydate, txt_AccPk, chk_Payment, sel_BizPlace]" :max_height="limitHeight" @is_process="isProcessing=$event" @setDataSource="onAfterLoad" />

        </v-col>
    </v-row>
    <v-row dense v-show="tabs == 2">
        <v-col cols="12" class="pa-1">
            <DataGridView ref="gridInvoicePlan" :header="[  
                                    {  dataField: 'PK',            caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'VOUCHER_TYPE',            caption: this.$t('voucher_type') , allowEditing: false }, 
                                    {  dataField: 'VOUCHERNO',       caption: this.$t('voucherno') , allowEditing: false },
                                    {  dataField: 'CUSTOMER',        caption: this.$t('customer') , allowEditing: false, width:220  },
                                    {  dataField: 'INVOICE_DATE',  caption: this.$t('invoice_date') , allowEditing: false, dataType: 'date'  },
                                    {  dataField: 'INVOICE_NO', caption: this.$t('invoice_no') , allowEditing: false },
                                    {  dataField: 'DUE_DATE',          caption: this.$t('due_date') , allowEditing: false, dataType: 'date'  }, 
                                    {  dataField: 'PLANDUE_DATE',  caption: this.$t('plandue_date') , allowEditing: true, dataType: 'date'  },
                                    {  dataField: 'CONTRACT_NO',  caption: this.$t('contract_no') , allowEditing: false},
                                    {  dataField: 'REJECT_REMARK',          caption: this.$t('remark') , allowEditing: true }
                                 ]" sel_procedure="AC_SEL_6055010_PAYABLE_NOCACHE" :filter_paras="[sel_Company, sel_Status, txt_Seq, dt_PayDueFr, dt_PayDueTo, dt_PayFr, dt_PayTo, txt_CusPk, txt_Voucher, txt_PLPk, sel_Type, tabs, sel_Balance, dt_Paydate, txt_AccPk, chk_Payment, sel_BizPlace ]" :max_height="limitHeight" @is_process="isProcessing=$event" upd_procedure="AC_UPD_6055010_PAYABLE" :update_paras="['PLANDUE_DATE', 'REJECT_REMARK', 'PK']" @setDataSource="onAfterLoad" />
        </v-col>
    </v-row> 
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="OnConfirmCancel" />
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="sel_Company" :AcntType="true" />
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
    props: ["companyPK", "customer", "bizPlace","dlgIsShow"],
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
            cbo_Company: [],
            sel_Company: "",
            txt_total: 0,
            btnGetAp:false,
            btnSelect: false,
            btnSearch: false,
            btnPrint: false,
            btnConfirm: true,
            btnCancel: true,
            btnUpdate: true,
            sel_Balance: "",
            sel_Status: "",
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
            txt_AccNm: "",
            txt_AccCd: "",
            txt_AccPk: "",
            cbo_Report: [],
            sel_Report: "",
            chk_Payment: "T",
            tabs: 0,
            txt_rows: "0",
            txt_TotalAmtTrans: "0", 
            txt_TotalAmtBooks: "0",
            txt_TotalAmtTrans_Chk: "0",
            txt_TotalAmtBooks_Chk: "0",
            dt_Paydate: "",
            txt_index: "",
            txtseq_str: "",
            dis_select: true,
            cbo_BizPlace: [],
            sel_BizPlace: "",
            action_type: '',
            seqArray: [],
            currentSeq: null, 
            row_sel_data: [],
        }),
    /*############### created #######################*/
    created() {
        if(this.customer != "" && this.customer != null && this.customer != undefined && this.customer !="undefined")
        {
            this.txt_CusPk = this.customer.PK;
            this.txt_CusCd = this.customer.NAME ;
            this.txt_CusNm = this.customer.NAME; 
        }
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
       
        dlgIsShow(val) {
            if (val == true) {
               this.btnGetAp=true;
               this.txt_CusPk = this.customer.PK;
               this.txt_CusCd = this.customer.NAME ;
               this.txt_CusNm = this.customer.NAME;
                 
                if( this.$refs.gridAmountInfor)
                {
                    this.tabs = 0; 
                    this.$refs.gridAmountInfor.loadData();
                }
            }
            if (val == false) {
                // this.btnGetAp=false;
                // this.$emit('returnAP', true)
            }
        },
        sel_Company(val) {
            if (val) {
                this.getCommonCode("TYPE");
                this.getCommonCode("BIZ_PLACE");
                this.getCommonCode("REPORT");
            }
        },
        tabs(val) {
            this.onClick("SEARCH");

            if (this.tabs == 0) {
                this.btnConfirm = this.sel_Status == 1 ? false : true;
                this.btnCancel = this.sel_Status == 1 ? true : false;
                this.btnUpdate = true;
            } else if (this.tabs == 1) {
                this.btnConfirm = true;
                this.btnCancel = true;
                this.btnUpdate = true;
            } else if (this.tabs == 2) {
                this.btnConfirm = true;
                this.btnCancel = true;
                this.btnUpdate = false;
            }
        },
        sel_Status(val) {
            if (this.tabs == 0) {

                this.btnConfirm = val == 1 ? false : true;
                this.btnCancel = val == 1 ? true : false;
                this.btnUpdate = true; 
                this.btnSelect =  val == 1 ? true : false;
            } else if (this.tabs == 1) { 
                this.btnSelect = false;
                this.btnConfirm = true;
                this.btnCancel = true;
                this.btnUpdate = true;
            } else if (this.tabs == 2) {
                this.btnSelect = false;
                this.btnConfirm = true;
                this.btnCancel = true;
                this.btnUpdate = false;
            }
            if(this.dlgIsShow == true){
                this.onClick('SEARCH');
            }
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 280 - (this.dlgIsShow==true?100:0)
        },
        cbo_Balance() {
            return [{
                CODE: "0",
                NAME: "<>0"
            }, {
                CODE: "1",
                NAME: "=0"
            }, {
                CODE: "2",
                NAME: ">0"
            }, ];
        },
        cbo_Status() {
            return [{
                CODE: "1",
                NAME: this.$t("unconfirm")
            }, {
                CODE: "2",
                NAME: this.$t("confirm")
            }];
        },
        // cbo_Report() {
        //     return [{
        //         CODE: "AP_LIST_OTM",
        //         NAME: this.$t("ap_approval_list(otm)")
        //     }, {
        //         CODE: "Pay_List",
        //         NAME: this.$t("pay_list")
        //     }];
        // },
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
                dso = {};
            switch (obj) {
                case "TYPE":
                    this.Param = 'EACAB001';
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
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                    case "REPORT":
                        var copy_report = [...result];
                        copy_report = copy_report.filter(x => x.VAL1 == "rpt6055010");
                        this.cbo_Report = copy_report.sort(function (a, b) {
                            return a.ORD - b.ORD;
                        });
                        this.sel_Report = this.cbo_Report[0].CODE;
                        break;

                }
            }
        },
        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.TRH_PK
                this.seqArray = this.$refs.gridAmountInfor.getDataSource().map(x => x.TRH_PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        onClick(obj) {
            this.action_type = obj;
            switch (obj) {
                case "SEARCH":
                    if (this.tabs == 0) {
                        this.$refs.gridAmountInfor.loadData();
                        this.txt_TotalAmtTrans = 0;
                        this.txt_TotalAmtBooks = 0;
                        // setTimeout(() => {
                        //     this.dis_select = true;
                        //     this.txt_total = this.$refs.gridAmountInfor.getDataSource().length;
                        //     var data = this.$refs.gridAmountInfor.getDataSource();
                        //     var p_total_trans = 0;
                        //     var p_total_books = 0;
                        //     data.forEach(element => {
                        //         p_total_trans = p_total_trans + Number(element.TR_FAMT);
                        //         p_total_books = p_total_books + Number(element.TR_AMT);
                        //     });
                        //     this.txt_TotalAmtTrans = p_total_trans;
                        //     this.txt_TotalAmtBooks = p_total_books;
                        // }, 800);
                    }
                    if (this.tabs == 1) {
                        this.$refs.gridPaymentBalance.loadData();
                        // setTimeout(() => {
                        //     this.dis_select = false;
                        //     this.txt_total = this.$refs.gridPaymentBalance.getDataSource().length
                        //     var data = this.$refs.gridPaymentBalance.getDataSource();
                        //     var p_total_trans = 0;
                        //     var p_total_books = 0;
                        //     data.forEach(element => {
                        //         p_total_trans = p_total_trans + Number(element.TR_FAMT);
                        //         p_total_books = p_total_books + Number(element.TR_AMT);
                        //     });
                        //     this.txt_TotalAmtTrans = p_total_trans;
                        //     this.txt_TotalAmtBooks = p_total_books;
                        // }, 800);
                    }
                    if (this.tabs == 2) {
                        this.$refs.gridInvoicePlan.loadData();
                        // setTimeout(() => {
                        //     this.dis_select = false;
                        //     this.txt_total = this.$refs.gridInvoicePlan.getDataSource().length
                        //     var data = this.$refs.gridInvoicePlan.getDataSource();
                        //     var p_total_trans = 0;
                        //     var p_total_books = 0;
                        //     data.forEach(element => {
                        //         p_total_trans = p_total_trans + Number(element.TR_FAMT);
                        //         p_total_books = p_total_books + Number(element.TR_AMT);
                        //     });
                        //     this.txt_TotalAmtTrans = p_total_trans;
                        //     this.txt_TotalAmtBooks = p_total_books;
                        // }, 800);
                    }
                    break;
                case "GETAP":
                    
                    console.log('vng-154-dvg^_^: > file: 6055010.vue > line 527 > onClick > this.row_sel_data', this.row_sel_data);
                    if(this.row_sel_data.length==0)
                    {
                         this.$refs.alertDialog.showAlert("error", "Error", "plse_select_seq_first");
                        return;
                    }
                    this.$emit("callBackAPData", this.row_sel_data);
                    this.$emit("closePopup",false)
                    // this.dlgIsShow = false;
                    this.btnGetAp = false;
                    break;
                case 'CONFIRM':

                    if (this.OnCheckCfmCancel()) {
                        this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_confirm?');
                    }
                    break;
                case "CANCEL":
                    if (this.OnCheckCfmCancel()) {
                        this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_cancel?');
                    }

                    break;
                case "UPDATE":
                    this.$refs.gridInvoicePlan.saveData();

                    break;
                case "PRINT":
                    this.OnPrint();
                    break;
            }
        },
        onAfterLoad() {
            switch (this.action_type) {
                case "SEARCH":
                    this.txt_TotalAmtTrans = 0;
                    this.txt_TotalAmtBooks = 0;
                    if (this.tabs == 0) {

                        this.dis_select = true;
                        this.txt_total = this.$refs.gridAmountInfor.getDataSource().length;
                        var data = this.$refs.gridAmountInfor.getDataSource();
                        var p_total_trans = 0;
                        var p_total_books = 0;
                        data.forEach(element => {
                            p_total_trans = p_total_trans + Number(element.TR_FAMT);
                            p_total_books = p_total_books + Number(element.TR_AMT);
                        });
                        this.txt_TotalAmtTrans = p_total_trans;
                        this.txt_TotalAmtBooks = p_total_books;
                    }
                    if (this.tabs == 1) {
                        this.dis_select = false;
                        this.txt_total = this.$refs.gridPaymentBalance.getDataSource().length
                        var data = this.$refs.gridPaymentBalance.getDataSource();
                        var p_total_trans = 0;
                        var p_total_books = 0;
                        data.forEach(element => {
                            p_total_trans = p_total_trans + Number(element.TR_FAMT);
                            p_total_books = p_total_books + Number(element.TR_AMT);
                        });
                        this.txt_TotalAmtTrans = p_total_trans;
                        this.txt_TotalAmtBooks = p_total_books;
                    }
                    if (this.tabs == 2) {
                        this.dis_select = false;
                        this.txt_total = this.$refs.gridInvoicePlan.getDataSource().length
                        // var data = this.$refs.gridInvoicePlan.getDataSource();
                        // var p_total_trans = 0;
                        // var p_total_books = 0;
                        // data.forEach(element => {
                        // p_total_trans = p_total_trans + Number(element.TR_FAMT);
                        // p_total_books = p_total_books + Number(element.TR_AMT);
                        // });
                        // this.txt_TotalAmtTrans = p_total_trans;
                        // this.txt_TotalAmtBooks = p_total_books;
                    }
                    break;
            }
        },
        async OnConfirmCancel() {
            if (this.dt_Paydate == null || this.dt_Paydate == 'null' || this.dt_Paydate == '' || this.dt_Paydate == undefined) {
                return this.showNotification(
                    "warning",
                    this.$t("please_select_pay_date_!"),
                    "",
                    5000
                );
            }
            const dso = {
                type: "process",
                updpro: "AC_PRO_6055010_CONFIRM_CANCEL",
                para: [
                    this.txtseq_str,
                    this.sel_Company,
                    this.sel_Status,
                    this.txt_index,
                    this.dt_Paydate,
                    (this.dialogIsShow ==true?'-99': "")
                ]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
                this.showNotification("success", this.$t("success"), "", 10000);
                this.onClick('SEARCH');
            }
        },
        OnCheckCfmCancel() {
            this.txtseq_str = "";
            this.txt_index = "";
            var data = '';
            var rows = this.$refs.gridAmountInfor.getSelectRowsData();
            var index;
            index = 0;
            var l_comma = '';

            for (var i = 0; i < rows.length; i++) {
                data += l_comma + rows[i].TFN_EPPAY_PK;
                index = index + 1;
                l_comma = ',';
            }
            data = data + ",";
            if (index == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_select_check_SEQ_for_confirm");
                return false;
            }
            this.txtseq_str = data;
            this.txt_index = index;
            return true;
        },
        OnGetPK_gridAmountInfor(e) { 
            this.txt_rows = (this.$refs.gridAmountInfor.getSelectRowsData().length); 
            var l_data = this.$refs.gridAmountInfor.getSelectRowsData();
            var p_total_trans_chk = 0;
            var p_total_books_chk = 0;
            for( let i = 0 ; i < l_data.length; i++)
            {
                p_total_trans_chk = p_total_trans_chk + Number(l_data[i].TR_FAMT);
                p_total_books_chk = p_total_books_chk + Number(l_data[i].TR_AMT);
            }
            this.txt_TotalAmtTrans_Chk = p_total_trans_chk;
            this.txt_TotalAmtBooks_Chk = p_total_books_chk;

            if(this.sel_Status == 2)
                this.row_sel_data = e.selectedRowsData;
            else 
                this.row_sel_data = [];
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
        async OnPrint() {
            // const lst_print_amt_info = await this._getCommonCode("TPS0055", 0);
            // const print_amt_info = lst_print_amt_info.find(x => x.DEF_YN == "Y");
            // const lst_CIRCULARS = await this._getCommonCode("AC150001", 0);
            // const CIRCULARS_info = lst_CIRCULARS[0].CODE;
            var company_info = this.cbo_Company.find(x => x.PK == this.sel_Company);
            var BizPlace_info = this.cbo_BizPlace.find(x => x.PK == this.sel_BizPlace);
            var report_info = this.cbo_Report.find(x => x.CODE == this.sel_Report);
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
                P_SEL_BALANCE: this.sel_Balance,
                P_TXT_SEQ: this.txt_Seq,
                P_TXT_VOUCHER: this.txt_Voucher,
                P_DT_PAYDUEFR: this.dt_PayDueFr,
                P_DT_PAYDUETO: this.dt_PayDueTo,
                P_DT_PAYFR: this.dt_PayFr,
                P_DT_PAYTO: this.dt_PayTo,
                P_CHK_PAYMENT: this.chk_Payment,
                P_TXT_CUSPK: this.txt_CusPk,
                P_TXT_CUSCD: this.txt_CusCd,
                P_TXT_CUSNM: this.txt_CusNm,
                P_TXT_PLPK: this.txt_PLPk,
                P_TXT_PLCD: this.txt_PLCd,
                P_TXT_PLNM: this.txt_PLNm,
                P_TXT_ACCPK: this.txt_AccPk,
                P_TXT_ACCCD: this.txt_AccCd,
                P_TXT_ACCNM: this.txt_AccNm,
                P_TABS: this.tabs,
                P_PAY_YN: this.chk_Payment,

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
            // url = System.RootURL + '/reports/60/10/60100010_paylist.aspx' + rqt;
        }

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
