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
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnSave" @onclick="onClick('SAVE')" />
                        <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="btnConfirm" @onclick="onClick('CONFIRM')" />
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
                        <BaseSelect v-model="sel_Status" :lstData="cbo_Status" item-text="NAME" item-value="CODE" :label="$t('status')" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('seq')" v-model="txt_Seq" />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('voucher')" v-model="txt_Voucher" />
                    </v-col>
                    <v-col cols="3">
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
                </v-row>
                <v-row dense class=" pr-2 pl-2 pa-1" align="center">
                    <v-col cols="3">
                        <v-row dense>
                            <v-col md="6">
                                <BaseDatePicker start :label="$t('pay_dt_fr')" v-model="dt_PayDateFr" />
                            </v-col>
                            <v-col md="6">
                                <BaseDatePicker default :label="$t('pay_dt_to')" v-model="dt_PayDateTo" />
                            </v-col>
                        </v-row>
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('bank')" v-model="selectedBank" :lstData="bankList" item-value="PK" item-text="BANK_ID" :text_all="$t('select_all')" />
                    </v-col>
                    <v-col cols="2">
                        <BaseDatePicker :label="$t('transfer_dt')" v-model="dt_TransDate" default />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('report')" v-model="sel_Report" :lstData="cbo_Report" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="3">
                        <BaseInput :label="$t('acc_code_credit')" v-model="txt_AccNm" @dblClick="$refs.accountDialog.dialogIsShow = true , accCodeType = 'C'">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                    </template>
                                    <span>{{ $t('show_account_cre') }}</span>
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
            <DataGridView ref="grdData" :header="[
                                    {  dataField: 'HPK',            caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'INVOICE_NO',     caption: this.$t('invoice_no') , allowEditing: false }, 
                                    {  dataField: 'VOUCHER_NO',     caption: this.$t('voucher_no') , allowEditing: false },
                                    {  dataField: 'TR_DATE',        caption: this.$t('payment_date') , allowEditing: false , dataType: 'date'  },
                                    {  dataField: 'TR_DATE_SEQ',    caption: this.$t('trans_date') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'TR_REMARK',      caption: this.$t('description') , allowEditing: false },
                                    {  dataField: 'CUST_NM',        caption: this.$t('customer_name') , allowEditing: false  },
                                    {  dataField: '',               caption: this.$t('by_trans'),
                                        columns: [
                                            {
                                                dataField: 'BANK_USD',
                                                caption: this.$t('usd'),
                                                dataType: 'number',
                                                formatFloat: 2,
                                            },
                                            {
                                                dataField: 'BANK_VND',
                                                caption: this.$t('vnd'),
                                                dataType: 'number',
                                                formatFloat: 0,
                                            },
                                        ],
                                    },
                                     {  dataField: '',              caption: this.$t('by_cash'),
                                        columns: [
                                            {
                                                dataField: 'CASH_USD',
                                                caption: this.$t('usd'),
                                                dataType: 'number',
                                                formatFloat: 2,
                                            },
                                            {
                                                dataField: 'CASH_VND',
                                                caption: this.$t('vnd'),
                                                dataType: 'number',
                                                formatFloat: 0,
                                            },
                                        ],
                                    },
                                    {  dataField: 'BK_AMT',           caption: this.$t('amount_books') , allowEditing: false, dataType: 'number', formatFloat: 2 }, 
                                    {  dataField: 'BEN_NAME',         caption: this.$t('beneficicary_name') , allowEditing: false },  
                                    {  dataField: 'BEN_BANK',         caption: this.$t('beneficicary_bank') , allowEditing: false },  
                                    {  dataField: 'DEBIT_ACC_NO',     caption: this.$t('benefi_acct_no') , allowEditing: false },  
                                    {  dataField: 'CREDIT_ACC_NO',    caption: this.$t('credit_account') , allowEditing: false }, 
                                 ]" select_mode="Multiple" sel_procedure="AC_SEL_6055050_EXTNER_PAYMENT" :filter_paras="[sel_Company, sel_Status, txt_Seq, txt_Voucher, txt_CusPk, dt_PayDateFr,dt_PayDateTo, selectedBank, txtBank_USD_TP, txtBank_VND_TP,txtCash_USD_TP, txtCash_VND_TP, sel_BizPlace]" :max_height="limitHeight" @onSelectionChanged="OnGetPK_grdData" @is_process="isProcessing=$event" />
        </v-col>
    </v-row>
    <v-dialog id="dlg_confirm" max-width="600" v-model="dlg_confirm">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>
                    <h5>{{$t("external_payment_confirm")}}</h5>
                </span>
                <v-spacer></v-spacer>
                <v-icon dark @click="onClick('CONFIRM_CANCEL')">mdi-close-thick</v-icon>
            </v-card-title>
            <v-card-text>
                <v-container class="pa-1">
                    <v-row dense class="pt-3">
                        <v-col cols="4" class="pr-5">
                            <BaseDatePicker :label="$t('transfer_date')" v-model="dt_TransDate" />
                        </v-col>
                        <v-col cols="4">
                            <BaseInput :label="$t('voucher_no')" v-model="txt_Voucher" />
                        </v-col>
                        <v-spacer />
                        <div class="d-flex">
                            <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onClick('CONFIRM_OK')" />
                            <BaseButton icon_type="file_lock" :btn_text="$t('close')" @onclick="onClick('CONFIRM_CANCEL')" />
                        </div>
                    </v-row>
                </v-container>
            </v-card-text>
            <v-card-actions>

            </v-card-actions>
        </v-card>
    </v-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="dlg_Save" @onConfirm="OnConfirmSave"></confirm-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="OnConfirmCancel" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner"   :companyPK="sel_Company" :AcntType="true" />
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" />
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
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
            sel_Company: "",
            txt_total: 0,
            btnSearch: false,
            btnPrint: false,
            btnConfirm: true,
            btnSave: false,
            btnCancel: true,
            btnUpdate: true,
            sel_Status: "",
            txt_Seq: "",
            txt_Voucher: "",
            dt_PayDateFr: "",
            dt_PayDateTo: "",
            dt_TransDate: "",
            bankList: [],
            selectedBank: "",
            txt_CusNm: "",
            txt_CusCd: "",
            txt_CusPk: "",
            txt_AccNm: "",
            txt_AccCd: "",
            txt_AccPk: "",
            txt_PLNm: "",
            txt_PLCd: "",
            txt_PLPk: "",
            sel_Report: "",
            txt_rows: "0",
            txt_TotalAmtTrans: "0",
            txt_TotalAmtBooks: "0",
            txt_index: "",
            txtseq_str: "",
            dis_select: true,
            txtBank_USD_TP: "03",
            txtBank_VND_TP: "04",
            txtCash_USD_TP: "01",
            txtCash_VND_TP: "02",
            cbo_BizPlace: [],
            sel_BizPlace: "",
            dlg_confirm: false,

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                //this.Get_Comm(val);
                this.getCommonCode("BANK_LST");
                this.getCommonCode("BIZ_PLACE");
            }
        },
        sel_Status(val) {
            this.btnConfirm = val == 1 ? false : true;
            this.btnSave = val == 1 ? false : true;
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
        cbo_Status() {
            return [{
                CODE: "1",
                NAME: this.$t("save")
            }, {
                CODE: "2",
                NAME: this.$t("confirm")
            }];
        },
        cbo_Report() {
            return [{
                CODE: "0",
                NAME: this.$t("voucher thanh toán")
            }, {
                CODE: "1",
                NAME: this.$t("transfer list")
            }, {
                CODE: "2",
                NAME: this.$t("payable list")
            }, {
                CODE: "3",
                NAME: this.$t("accounting slip")
            }];
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async Get_Comm(val) {
            const commoncode = await this._getCommonCode2(
                ["COAB0070"],
                val
            );
            this.bankList = await this._getDepositAccount(val);
            if (this.bankList.length > 0) {
                // this.selectedBank = this.bankList[0].PK;
            }
        },
        async getCommonCode(obj) {
            var Param = [],
                dso = {};;
            switch (obj) {
                case "BANK_LST":
                    this.Param = '';
                    this.Get_Comm(this.sel_Company);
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
            const result = (obj == 'BIZ_PLACE') ? await this._dsoCall(dso, "select", false) : (obj == 'BANK_LST') ? [] : await this._getCommonCode(this.Param, this.sel_Company);
            if (result.length > 0) {
                switch (obj) {
                    case "BIZ_PLACE":
                        this.cbo_BizPlace = result;
                        break;
                }
            }
        },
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
        onClick(obj) {
            switch (obj) {
                case "SEARCH":
                    this.$refs.grdData.loadData();
                    this.txt_TotalAmtTrans = 0;
                    this.txt_TotalAmtBooks = 0;
                    setTimeout(() => {
                        this.dis_select = true;
                        this.txt_total = this.$refs.grdData.getDataSource().length;
                        var data = this.$refs.grdData.getDataSource();
                        var p_total_trans = 0;
                        var p_total_books = 0;
                        data.forEach(element => {
                            p_total_trans = p_total_trans + Number(element.TR_FAMT);
                            p_total_books = p_total_books + Number(element.TR_AMT);
                        });
                        this.txt_TotalAmtTrans = p_total_trans;
                        this.txt_TotalAmtBooks = p_total_books;
                    }, 800);
                    break;
                case 'SAVE':
                    if (this.OnCheckSave()) {
                        this.$refs.dlg_Save.showConfirm(this.$t("are_you_sure_you_want_to_save"));
                    }
                    break;
                case 'CONFIRM':
                    if (this.OnCheckCfmCancel()) {
                        this.dlg_confirm = true;
                        // this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_confirm?');
                    }
                    break;
                case 'CONFIRM_OK':
                    this.$refs.confirmDialog.showConfirm('Are_you_sure_you_want_to_confirm?');
                    break;
                case 'CONFIRM_CANCEL':
                    this.txt_Voucher = "";
                    this.dlg_confirm = false;
                    break;
            }
        },
        async OnConfirmSave() {
            // console.log(this.txtseq_str);
            const dso = {
                type: "process",
                updpro: "AC_UPD_6055050_PAYMENT",
                para: [
                    this.txtseq_str,
                    this.sel_Company,
                    this.txt_index,
                    this.dt_TransDate,
                ]
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
                this.showNotification("success", this.$t("success"), "", 1000);
                return;
            }
        },
        OnCheckSave() {
            this.txtseq_str = "";
            this.txt_index = "";
            var data = '';
            var rows = this.$refs.grdData.getSelectRowsData();
            console.log(rows);
            var index;
            index = 0;
            var l_comma = '';

            for (var i = 0; i < rows.length; i++) {
                data += l_comma + rows[i].HPK;
                index = index + 1;
                l_comma = ',';
            }
            data = data + ",";
            if (index == 0) {
                this.$refs.alertDialog.showAlert("error", "Error", "Please_select_check_SEQ_for_save");
                return false;
            }
            this.txtseq_str = data;
            this.txt_index = index;
            return true;
        },
        async OnConfirmCancel() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6055050_CONFIRM_PAY",
                para: [
                    this.txtseq_str,
                    this.sel_Company,
                    this.txt_index,
                    this.dt_TransDate,
                    this.txt_Voucher
                ]
            };
            // console.log(dso) ;
            // return;
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
                this.showNotification("success", this.$t("success"), "", 1000);
                return;
            }
        },
        OnCheckCfmCancel() {
            this.txtseq_str = "";
            this.txt_index = "";
            var data = '';
            var rows = this.$refs.grdData.getSelectRowsData();
            var index;
            index = 0;
            var l_comma = '';

            for (var i = 0; i < rows.length; i++) {
                data += l_comma + rows[i].HPK;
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
        OnGetPK_grdData() {
            this.txt_rows = (this.$refs.grdData.getSelectRowsData().length);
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

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
