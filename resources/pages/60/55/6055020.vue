<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pl-1 pr-1 pb-2 pt-3">
        <v-col cols="12">
            <v-row>
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pl-1">
                            <v-spacer />
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="OnClick('SEARCH')" :disabled="isProcessing" />
                                <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="OnClick('NEW')" :disabled="isProcessing || Number(tab_control)!=0" />
                                <BaseButton icon_type="update" :btn_text="$t('update')" @onclick="OnClick('SAVE')" :disabled="isProcessing" />
                                <BaseButton icon_type="merge" :btn_text="$t('merge')" @onclick="OnClick('MERGE')" v-show="false" :disabled="isProcessing" />
                                <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="OnClick('CONFIRM')" :disabled="isProcessing || Number(tab_control)!=0" />
                                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="OnClick('CANCEL')" v-show="false" :disabled="isProcessing || Number(tab_control)!=0" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="OnClick('PRINT')" :disabled="isProcessing" v-show="false" />
                            </div>
                        </v-row>
                        <v-row dense class="pl-1">
                            <v-col cols="2">
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" @change="getBizplace" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('biz_place')" v-model="sel_BizPlace" :lstData="cbo_BizPlace" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="1">
                                <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker :label="$t('pay_date')" v-model="dt_PayDate" start />
                            </v-col>
                            <v-col cols="1">
                                <BaseSelect :label="$t('status')" v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" disabled />
                            </v-col>
                            <v-col cols="1">
                                <BaseInput :label="$t('seq')" v-model="txt_Seq" @keyPressEnter="OnClick('SEARCH')" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('voucher_no')" v-model="txt_VoucherNo" />
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('amount_vnd')" v-model="txt_AmtVnd" number />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1">
                            <v-col cols="1">
                                <BaseDatePicker :label="$t('pay_due_date_fr')" v-model="dt_PayDueDateFrom" start />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker :label="$t('pay_due_date_to')" v-model="dt_PayDueDateTo" today />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker :label="$t('pay_date_fr')" v-model="dt_PayDateFrom" start />
                            </v-col>
                            <v-col cols="1">
                                <BaseDatePicker :label="$t('pay_date_to')" v-model="dt_PayDateTo" today />
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('customer')" v-model="txt_Customer" @dblClick="$refs.partnerDialog.dialogIsShow = true" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_Customer = '', txt_CustomerPk = ''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="3">
                                <BaseInput :label="$t('pl')" v-model="txt_Pl" @dblClick="$refs.plUnitDialog.dialogIsShow = true" readonly>
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="$refs.plUnitDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_Pl = '', txt_PlPk = ''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </BaseInput>
                            </v-col>
                            <v-col cols="2">
                                <BaseInput :label="$t('amount_usd')" v-model="txt_AmtUsd" number />
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-1" v-show="Number(tab_control)==0">
                            <v-col cols="2"></v-col>
                            <v-col cols="1">
                                <v-sheet class="mx-auto rounded" color="#008B8B" height="25"></v-sheet>
                            </v-col>
                            <v-col cols="2">
                                <b>----&nbsp;{{$t('total_balance')}}&nbsp;----</b>
                            </v-col>
                            <v-col cols="1">
                                <v-sheet class="mx-auto rounded" color="#FF2FAD" height="25"></v-sheet>
                            </v-col>
                            <v-col cols="2">
                                <b>----&nbsp;{{$t('pay')}}&nbsp;----</b>
                            </v-col>
                            <v-col cols="1">
                                <v-sheet class="mx-auto rounded" color="#ADFF2F" height="25"></v-sheet>
                            </v-col>
                            <v-col cols="2">
                                <b>----&nbsp;{{$t('remain_balance')}}&nbsp;----</b>
                            </v-col>
                            <v-col cols="1"></v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense class="pa-1">
                <v-col cols="12" class=" pt-1">
                    <BaseTabs @tabchanged="On_change_Tab" ref="tabs">
                        <BaseTab :name="$t('amount_info')">
                            <DataGridView ref="gridAmount" :max_height="limitHeight" select_mode="Multiple" @onRowPrepared="onRowPrepared" :header="[  
                                                {dataField: 'TAC_HGTRH_PK',              caption: this.$t('seq') ,                 allowEditing: false  },  
                                                {dataField: 'VOUCHER_TYPE',    caption: this.$t('voucher_type') ,        allowEditing: false },  
                                                {dataField: 'VOUCHERNO',       caption: this.$t('voucherno') ,           allowEditing: false },  
                                                {dataField: 'PRPS_DATE',       caption: this.$t('tr_date') ,             allowEditing: false,     dataType:'date' },  
                                                {dataField: 'APPR_DATE',       caption: this.$t('sign_date') ,           allowEditing: false,     dataType:'date' },  
                                                {dataField: 'APPR_NO',         caption: this.$t('voucherno_app') ,       allowEditing: false },   
                                                {dataField: 'CUSTOMER',        caption: this.$t('partner_name') ,        allowEditing: false },  
                                                {dataField: 'PAY_DATE',        caption: this.$t('pay_date') ,            allowEditing: false, dataType:'date'},   
                                                {dataField: 'TR_CCY',          caption: this.$t('tr_ccy') ,              allowEditing: false },  
                                                {dataField: 'TR_RATE',         caption: this.$t('tr_rate') ,             allowEditing: false ,  dataType:'number'}, 
                                                {dataField: 'TR_FAMT',         caption: this.$t('tr_famt'),              allowEditing: true,   dataType:'number', formatFloat: 2, 
                                                 setCellValue: function (newData, value, currentRowData) { RowEdit(newData, value, currentRowData,'TR_FAMT' ) }},  
                                                {dataField: 'TR_AMT',          caption: this.$t('tr_amt'),               allowEditing: true ,   dataType:'number',
                                                 setCellValue: function (newData, value, currentRowData) { RowEdit(newData, value, currentRowData,'TR_AMT' ) }},   
                                                {dataField: 'AC_CD',           caption: this.$t('ac_cd'),                allowEditing: false},  
                                                {dataField: 'AC_NM',           caption: this.$t('ac_nm'),                allowEditing: false },   
                                 ]" sel_procedure="AC_SEL_6055020_INSTALLMENT_NC" :filter_paras="[sel_Company, sel_BizPlace, sel_Status, txt_Seq, dt_PayDueDateFrom, dt_PayDueDateTo, dt_PayDateFrom, dt_PayDateTo, txt_CustomerPk, txt_VoucherNo, txt_PlPk, sel_Type, tab_control, txt_AmtUsd, txt_AmtVnd]" upd_procedure="AC_UPD_6055020_AMOUNT" :update_paras="['TAC_HGTRH_PK','TR_FAMT','TR_AMT','TFN_EPPAY_PK','TAC_HGTRD_PK']" />
                        </BaseTab>
                        <BaseTab :name="$t('invoice_plan')">
                            <DataGridView ref="gridInvoice" :max_height="limitHeight" select_mode="Single" :header="[  
                                                {dataField: 'PK',               caption: this.$t('seq') ,                 allowEditing: false  },  
                                                {dataField: 'VOUCHERNO',        caption: this.$t('voucherno') ,           allowEditing: false },  
                                                {dataField: 'PL_NM',            caption: this.$t('pl_nm') ,               allowEditing: false },  
                                                {dataField: 'TR_REMARK',        caption: this.$t('tr_remark') ,           allowEditing: false,     },  
                                                {dataField: 'TR_REMARK2',       caption: this.$t('tr_remark2') ,          allowEditing: false,      },  
                                                {dataField: 'INVOICE_DATE',     caption: this.$t('invoice_date') ,        allowEditing: false,   dataType:'date' },   
                                                {dataField: 'PARTNER_NAME',     caption: this.$t('partner_name') ,        allowEditing: false },  
                                                {dataField: 'DUE_DATE',         caption: this.$t('due_date') ,            allowEditing: false,   dataType:'date' },  
                                                {dataField: 'PLANDUE_DATE',     caption: this.$t('plandue_date') ,        allowEditing: true ,   dataType:'date'}, 
                                                {dataField: 'CONTRACT_NO',      caption: this.$t('contract_no'),          allowEditing: false,   },  
                                                {dataField: 'REJECT_REMARK',    caption: this.$t('reject_remark'),        allowEditing: true   },   
                                 ]" sel_procedure="AC_SEL_6055020_INSTALLMENT_NC" :filter_paras="[sel_Company, sel_BizPlace, sel_Status, txt_Seq, dt_PayDueDateFrom, dt_PayDueDateTo, dt_PayDateFrom, dt_PayDateTo, txt_CustomerPk, txt_VoucherNo, txt_PlPk, sel_Type, tab_control, txt_AmtUsd, txt_AmtVnd]" upd_procedure="AC_UPD_6055020_INVOICE" :update_paras="['TFN_EPPAY_PK','PLANDUE_DATE','REJECT_REMARK']" />
                        </BaseTab>
                    </BaseTabs>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <!-- ================================================================= POPUP ======================================================================================= -->
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" :companyPK="sel_Company" :AcntType="true" />
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <confirm-dialog ref="confirmDialog" @onConfirm="OnConfirmCancel" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import PlUnitDialog from '@/components/dialog/PlUnitDialog';
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {

    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
        PartnerDialog,
        PlUnitDialog,
        ConfirmDialog,
    },
    /*############### data ####################*/
    data: () => ({
        sel_Company: "",
        cbo_Company: [],
        sel_BizPlace: "",
        cbo_BizPlace: [],
        sel_Type: "",
        cbo_Type: [],
        dt_PayDate: "",
        sel_Status: "1",
        cbo_Status: [],
        txt_Seq: "",
        txt_VoucherNo: "",
        dt_PayDueDateFrom: "",
        dt_PayDueDateTo: "",
        dt_PayDateFrom: "",
        dt_PayDateTo: "",
        txt_Customer: "",
        txt_CustomerPk: "",
        txt_Pl: "",
        txt_PlPk: "",
        txt_AmtVnd: '',
        txt_AmtUsd: '',
        tab_control: 0,
        txtBookCCY: "VND",
        precision: 0,
        txtseq_str: "",
        txtindex: "",
        txtseq_str1: ""

    }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            this.getBizplace();
        }
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return (this.windowHeight - 350)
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
                this.sel_Company = this.cbo_Company[0].PK;
            }
            this.cbo_Type = await this._getCommonCode("EACAB001", '')
            this.cbo_Status = [{
                CODE: '1',
                NAME: this.$t("unconfirm")
            }, {
                CODE: '2',
                NAME: this.$t("confirm")
            }];
            this.getBizplace();

        },
        async getBizplace() {
            this.cbo_BizPlace = await this._dsoCall({
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V3',
                para: [this.sel_Company, this.user.PK]
            }, "select", false);
            const result = await this._getCommonCode("ACBG0040", this.sel_Company)
            result.forEach(e => {
                if (e.DEF_YN == "Y") {
                    this.txtBookCCY = e.CODE;
                    this.precision = e.VAL3;
                }
            });
            // this.txtBookExRate = await this._getExchangeRate(
            //     this.to_date,
            //     this.selectedCompany,
            //     this.txtBookCCY
            // );
        },
        handleReturnedPartner(data) {
            this.txt_CustomerPk = `${data.PK}`;
            this.txt_Customer = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
        },
        handleReturnedPlUnit(data) {
            this.txt_PlPk = data.PK
            this.txt_Pl = `${data.PL_CD} - ${data.PL_NM}`
        },
        On_change_Tab(val) {
            this.tab_control = this.$refs.tabs.getActiveTabIndex();
            // console.log('vng-154-dvg^_^: > file: 6045099.vue > line 501 > On_change_Tab > val', this.tab_control);
            // this.tab_control = val;
            // this.OnGetData();
        },
        OnClick(obj) {
            switch (obj) {
                case "SEARCH":
                    if (this.OnCheck()) {
                        if (Number(this.tab_control) == 0) {
                            this.$refs.gridAmount.loadData();
                        }
                        if (Number(this.tab_control) == 1) {
                            this.$refs.gridInvoice.loadData();
                        }
                    }
                    break;
                case "NEW":

                    if (this.$refs.gridAmount.getDataSource().length > 1 || this.$refs.gridAmount.getDataSource().length == 0) return
                    const item = [...this.$refs.gridAmount.getDataSource()];
                    item.forEach(e => {
                        this.$refs.gridAmount.addRowStruct({
                            TAC_HGTRH_PK: e.TAC_HGTRH_PK,
                            VOUCHER_TYPE: e.VOUCHER_TYPE,
                            VOUCHERNO: e.VOUCHERNO,
                            PRPS_DATE: e.PRPS_DATE,
                            APPR_DATE: e.APPR_DATE,
                            APPR_NO: e.APPR_NO,
                            CUSTOMER: e.CUSTOMER,
                            PAY_DATE: e.PAY_DATE,
                            TR_CCY: e.TR_CCY,
                            TR_RATE: e.TR_RATE,
                            TR_FAMT: 0, //e.TR_FAMT, 
                            TR_AMT: 0, //e.TR_AMT, 
                            PK: e.PK,
                            TAC_HGTRD_PK: e.TAC_HGTRD_PK,
                            NOTE: "PAY",
                            TFN_EPPAY_PK: e.PK
                            // TAC_ABACCTCODE_PK, 
                            // AC_CD, 
                            // AC_NM, 
                            // BK_RATE, 
                            // TFN_EPPAY_PK
                        });
                    });
                    item.forEach(e => {
                        this.$refs.gridAmount.addRowStruct({
                            TAC_HGTRH_PK: e.TAC_HGTRH_PK,
                            VOUCHER_TYPE: e.VOUCHER_TYPE,
                            VOUCHERNO: e.VOUCHERNO,
                            PRPS_DATE: e.PRPS_DATE,
                            APPR_DATE: e.APPR_DATE,
                            APPR_NO: e.APPR_NO,
                            CUSTOMER: e.CUSTOMER,
                            PAY_DATE: e.PAY_DATE,
                            TR_CCY: e.TR_CCY,
                            TR_RATE: e.TR_RATE,
                            TR_FAMT: e.TR_FAMT,
                            TR_AMT: e.TR_AMT,
                            PK: e.PK,
                            TAC_HGTRD_PK: e.TAC_HGTRD_PK,
                            NOTE: "REMAIN",
                            TFN_EPPAY_PK: e.PK
                            // TAC_ABACCTCODE_PK, 
                            // AC_CD, 
                            // AC_NM, 
                            // BK_RATE, 
                            // TFN_EPPAY_PK
                        });
                    });
                    break;
                case "SAVE":
                    if (Number(this.tab_control) == 0) {
                        if (this.$refs.gridAmount.getDataSource().length > 2) {
                            // grid_amount.SetRowStatus(1, 0);
                            this.$refs.gridAmount.getDataSource()[0]._rowstatus = "";
                            // grid_amount.SetRowStatus(2, 0x20);
                            this.$refs.gridAmount.getDataSource()[1]._rowstatus = "i";
                            // grid_amount.SetRowStatus(3, 0);
                            this.$refs.gridAmount.getDataSource()[2]._rowstatus = "";

                            var tr_famt = Number(this.$refs.gridAmount.getDataSource()[1].TR_FAMT);
                            var tr_amt = Number(this.$refs.gridAmount.getDataSource()[1].TR_AMT);

                            if (tr_famt == "") {
                                return;
                            }
                            if (tr_amt == "") {
                                return;
                            }
                            this.$refs.gridAmount.saveData();
                        }
                    } else if (Number(this.tab_control) == 1) {
                        this.$refs.gridInvoice.saveData();
                    }
                    break;
                case 'CONFIRM':

                    if (this.OnCheckCfmCancel()) {
                        this.$refs.confirmDialog.showConfirm('are_you_sure_you_want_to_confirm?');
                    }
                    break;
                case "CANCEL":
                    if (this.OnCheckCfmCancel()) {
                        this.$refs.confirmDialog.showConfirm('are_you_sure_you_want_to_cancel?');
                    }
                    break;
                case "CHECK_ALL":
                    // if (this.$refs.gridAmount.getDataSource().length > 1) {
                    //     if (txtchk.GetData() == 0) {
                    //         btnChk.text = "UnChk";
                    //         txtchk.SetDataText("1");
                    //         for (i = 1; i < this.$refs.gridAmount.getDataSource().length; i++) {
                    //             grid_amount.SetGridText(i, 0, -1);
                    //         }
                    //     } else {
                    //         btnChk.text = "ChkAll";
                    //         txtchk.SetDataText("0");
                    //         for (i = 1; i < this.$refs.gridAmount.getDataSource().length; i++) {
                    //             grid_amount.SetGridText(i, 0, 0);
                    //         }
                    //     }
                    // }
                    break;
            }
        },
        OnCheckCfmCancel() {
            this.txtseq_str = "";
            this.txtindex = "";
            var data;
            var data1;
            data = "";
            data1 = "";
            var ctrl = this.$refs.gridAmount.getSelectRowsData();;
            // console.log('vng-154-dvg^_^: > file: 6055020.vue > line 434 > OnCheckCfmCancel > ctrl', ctrl);
            var index;
            index = 0;

            for (var i = 0; i < ctrl.length; i++) {
                data = ctrl[i].TFN_EPPAY_PK + "," + data;
                data1 = ctrl[i].TAC_HGTRH_PK + "," + data1;
                index = index + 1;
            }
            if (index == 0) {
                this.$refs.alertDialog.showAlert("warning", "warning", this.$t('please_choose_seq_before_confirm'));
                return false;
            }
            this.txtseq_str = data;
            this.txtseq_str1 = data1;
            this.txtindex = index;
            return true;
        },
        async OnConfirmCancel() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6055020_CONFIRM_CANCEL",
                para: [
                    this.txtseq_str,
                    this.sel_Company,
                    this.sel_Status,
                    this.txtindex,
                    this.dt_PayDate,
                    this.txtseq_str1
                ]
            };
            const result = await this._dsoCall(dso, "process", true);
            if (result) {
                this.OnClick('SEARCH');
            }
        },
        OnCheck() {
            var std_dt, etd_dt;
            std_dt = this.dt_PayDueDateFrom;
            etd_dt = this.dt_PayDueDateTo;
            if (Number(etd_dt) < Number(std_dt)) {
                this.$refs.alertDialog.showAlert("warning", "warning", this.$t('end_pay_due_date_can_not_be_earlier_than_start_date'));
                return false;
            }
            std_dt = this.dt_PayDateFrom;
            etd_dt = this.dt_PayDateTo;
            if (Number(etd_dt) < Number(std_dt)) {
                this.$refs.alertDialog.showAlert("warning", "warning", this.$t('end_pay_date_can_not_be_earlier_than_start_date'));
                return false;
            }
            if (Number(this.txt_Seq) == 0 || this.txt_Seq == '') {
                return false;
            }
            return true;
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                if (e.data.NOTE == 'TOTAL') {
                    e.rowElement.style.backgroundColor = "#008B8B";
                }
                if (e.data.NOTE == 'PAY') {
                    e.rowElement.style.backgroundColor = "#FF2FAD";
                }
                if (e.data.NOTE == 'REMAIN') {
                    e.rowElement.style.backgroundColor = "#ADFF2F";
                }
                e.rowElement.style.fontWeight = "bold";

                // if (e.data.FONT_STYPE == 'B') {
                //     e.rowElement.style.fontWeight = "bold";
                // }
                // if (e.data.FONT_STYPE == 'I') {
                //     e.rowElement.style.fontStyle = "italic";
                // }

                // console.log('vng-154-dvg^_^: > file: 6045030.vue > line 474 > onRowPrepared > e.data.COLOR_CD', e.data.COLOR_CD.toString().replace('0x', ''));
            }
        },
        RowEdit(newData, value, currentRowData, columns) {
            console.log(newData);
            console.log(value);
            console.log(currentRowData);
            console.log(columns);
            if ((columns == "TR_FAMT") && (currentRowData.NOTE == 'PAY') && (this.$refs.gridAmount.getDataSource().length == 3)) {
                var tr_famt = Number(this.$refs.gridAmount.getDataSource()[0].TR_FAMT);
                var tr_amt = Number(this.$refs.gridAmount.getDataSource()[0].TR_AMT);
                var tr_ccy = this.$refs.gridAmount.getDataSource()[0].TR_CCY;
                var tr_ccy_book = this.txtBookCCY;
                var tr_rate_book = Number(this.$refs.gridAmount.getDataSource()[0].BK_RATE);
                var dr_famt = Number(value);
                console.log("dr_famt : ");
                console.log(dr_famt);
                console.log("tr_famt : ");
                console.log(tr_famt);
                if (tr_ccy == tr_ccy_book) {
                    if (!isFinite(dr_famt)) {
                        this.$refs.alertDialog.showAlert("warning", "warning", this.$t('amount_transaction_is_number_please_check_again'));
                        return false;
                    }
                    // if ((dr_famt >= tr_famt && tr_famt > 0) || (dr_famt <= tr_famt && tr_famt < 0)) {
                    // if ((l_dr_famt >= tr_famt && tr_famt != 0) || (dr_famt <= l_dr_famt && tr_famt != 0)) {
                    //     this.$refs.alertDialog.showAlert("warning", "warning", this.$t('pay_amount_can_not_bigger_original_amount_please_check_again'));
                    //     return false;
                    // }
                    if(tr_famt < 0){
                        if (dr_famt <= tr_famt || dr_famt > 0){
                            this.$refs.alertDialog.showAlert("warning", "warning", this.$t('pay_amount_can_not_bigger_original_amount_please_check_again'));
                            return false;
                        }
                        newData.TR_FAMT = value;
                        newData.TR_AMT = value;
                        let remain_tr = tr_famt - dr_famt;
                        this.$refs.gridAmount.getDataSource()[2].TR_FAMT = remain_tr;
                        this.$refs.gridAmount.getDataSource()[2].TR_AMT = remain_tr;

                    }
                    if(tr_famt > 0){
                        if (dr_famt >= tr_famt || dr_famt < 0){
                            this.$refs.alertDialog.showAlert("warning", "warning", this.$t('pay_amount_can_not_bigger_original_amount_please_check_again'));
                            return false;
                        }
                        newData.TR_FAMT = value;
                        newData.TR_AMT = value;
                        let remain_tr = tr_famt - dr_famt;
                        this.$refs.gridAmount.getDataSource()[2].TR_FAMT = remain_tr;
                        this.$refs.gridAmount.getDataSource()[2].TR_AMT = remain_tr;

                    }

                } else {
                    var tr_famt = Number(this.$refs.gridAmount.getDataSource()[0].TR_FAMT);
                    var tr_amt = Number(this.$refs.gridAmount.getDataSource()[0].TR_AMT);
                    var tr_rate = Number(this.$refs.gridAmount.getDataSource()[0].TR_RATE);

                    dr_famt = Number(value);
                    if (!isFinite(dr_famt)) {
                        this.$refs.alertDialog.showAlert("warning", "warning", this.$t('amount_transaction_is_number_please_check_again'));
                        return false;
                    }
                    // if ((dr_famt >= tr_famt && tr_famt != 0) || (dr_famt <= tr_famt && tr_famt != 0)) {
                    //     this.$refs.alertDialog.showAlert("warning", "warning", this.$t('pay_amount_can_not_bigger_original_amount_please_check_again'));
                    //     return false;
                    // }
                    if(tr_famt < 0){
                        if (dr_famt <= tr_famt || dr_famt > 0){
                            this.$refs.alertDialog.showAlert("warning", "warning", this.$t('pay_amount_can_not_bigger_original_amount_please_check_again'));
                            return false;
                        }
                    }
                    if(tr_famt > 0){
                        if (dr_famt >= tr_famt || dr_famt < 0){
                            this.$refs.alertDialog.showAlert("warning", "warning", this.$t('pay_amount_can_not_bigger_original_amount_please_check_again'));
                            return false;
                        }
                    }
                    newData.TR_FAMT = value;
                    //grid_amount.SetGridText(3, 11, Number(tr_famt - dr_famt));
                    if (tr_ccy_book == 'VND') {
                        newData.TR_AMT = Math.round(Number(dr_famt * (tr_rate / tr_rate_book)), 0);
                        this.$refs.gridAmount.getDataSource()[2].TR_FAMT = Number(tr_famt - dr_famt);
                        this.$refs.gridAmount.getDataSource()[2].TR_AMT = Math.round(Number(tr_amt) - Number(dr_famt * (tr_rate / tr_rate_book)), 0);
                    } else {
                        newData.TR_AMT = Math.round(Number(dr_famt * (tr_rate / tr_rate_book)), 2);
                        this.$refs.gridAmount.getDataSource()[2].TR_FAMT = Number(tr_famt - dr_famt);
                        this.$refs.gridAmount.getDataSource()[2].TR_AMT = Math.round(Number(tr_amt) - Number(dr_famt * (tr_rate / tr_rate_book)), 2);
                    }
                }
            } else if ((columns == "TR_AMT") && (currentRowData.NOTE == 'PAY') && (this.$refs.gridAmount.getDataSource().length == 3)) {
                var tr_amt = Number(Number(this.$refs.gridAmount.getDataSource()[0].TR_AMT));
                var dr_amt = Number(value);
                if (!isFinite(dr_amt)) {
                    this.$refs.alertDialog.showAlert("warning", "warning", this.$t('amount_transaction_is_number_please_check_again'));
                    return false;
                }
                if ((dr_amt >= tr_amt && tr_amt != 0) || (dr_amt <= tr_amt && tr_amt != 0)) {
                    this.$refs.alertDialog.showAlert("warning", "warning", this.$t('pay_amount_can_not_bigger_original_amount_please_check_again'));
                    return false;
                }
                newData.TR_AMT = value;
                if (this.txtBookCCY == 'VND') {
                    this.$refs.gridAmount.getDataSource()[2].TR_AMT = Math.round(Number(tr_amt - dr_amt), 0);
                } else {
                    this.$refs.gridAmount.getDataSource()[2].TR_AMT = Math.round(Number(tr_amt - dr_amt), 2);
                }
            }
        }
    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
