<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pt-1">
        <v-col cols="12">
            <v-card>
                <!-- <v-row dense class="pr-2">
          <v-spacer />
          <div class="d-flex">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnSave" @onclick="onClick('SAVE')" />
            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="btnPrint" @onclick="onClick('PRINT')" />
          </div>
        </v-row> -->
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
                    <div class="d-flex">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onClick('SEARCH')" />
                        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btnSave" @onclick="onClick('SAVE')" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="btnPrint" @onclick="onClick('PRINT')" />
                    </div>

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
            <DataGridView ref="grdData" :header="[
                                    {  dataField: 'SEQ',              caption: this.$t('seq') , allowEditing: false, fixed:'true' },
                                    {  dataField: 'VOUCHERNO',        caption: this.$t('voucherno') , allowEditing: false , fixed:'true'}, 
                                    {  dataField: 'TRANS_DT',         caption: this.$t('trans_dt') , allowEditing: false , dataType: 'date', fixed:'true'},
                                    {  dataField: 'SIGN_DATE',        caption: this.$t('sign_date') , allowEditing: false , dataType: 'date', fixed:'true'},
                                    {  dataField: 'TR_DATE_SEQ',      caption: this.$t('tr_date_seq') , allowEditing: false , fixed:'true'},
                                    {  dataField: 'PL_NM',            caption: this.$t('pl_nm') , allowEditing: false },
                                    {  dataField: 'TR_REMARK',        caption: this.$t('tr_remark') , allowEditing: false, width:220  },
                                    {  dataField: 'TR_REMARK2',       caption: this.$t('tr_remark2') , allowEditing: false, width:220 }, 
                                    {  dataField: 'CUST_NM',          caption: this.$t('cust_nm') , allowEditing: false, width:220 },  
                                    {  dataField: 'TRANS_AMT',        caption: this.$t('trans_amt') , allowEditing: false, dataType: 'number',  formatFloat: 2, },  
                                    {  dataField: 'BOOK_AMT',         caption: this.$t('book_amt') , allowEditing: false, dataType: 'number',  formatFloat: 2},  
                                    {  dataField: 'INVOICE_DATE',     caption: this.$t('invoice_date') , allowEditing: false, dataType: 'date'  },  
                                    {  dataField: 'INVOICE_NO',       caption: this.$t('invoice_no') , allowEditing: false },  
                                    {  dataField: 'DUE_DATE',         caption: this.$t('due_date') , allowEditing: false , dataType: 'date'},  
                                    {  dataField: 'REJECT_REMARK',    caption: this.$t('reject_remark') , allowEditing: false , dataType: 'date' },  
                                    {  dataField: 'CONTRACT_NOAP',    caption: this.$t('contract_noap') , allowEditing: false },  
                                    {  dataField: 'PLANDUE_DATE',     caption: this.$t('plandue_date') , allowEditing: false , dataType: 'date' },  
                                    {  dataField: 'PAYMENT_YN',       caption: this.$t('payment_yn') , allowEditing: false, cellTemplate: 'checkbox' }, 
                                 ]" @setDataSource="onAfterLoad" select_mode="Multiple" sel_procedure="AC_SEL_6055060_PAY_LIST" :filter_paras="[sel_Company, dt_PayDateFr,dt_PayDateTo, txt_CusPk, txt_PLPk, txt_Voucher, txt_Seq, sel_Status, sel_BizPlace]" upd_procedure="AC_UPD_6055060_PAY_LIST" :update_paras="['TFN_EPPAY_PK', 'TRANS_AMT', 'BOOK_AMT','DUE_DATE','REJECT_REMARK','PLANDUE_DATE','PAYMENT_YN']" :max_height="limitHeight" @onSelectionChanged="OnGetPK_grdData" @is_process="isProcessing=$event" />
        </v-col>
    </v-row>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <confirm-dialog ref="dlg_Save" @onConfirm="OnConfirmSave"></confirm-dialog>
    <!-- <confirm-dialog ref="confirmDialog" @onConfirm="OnConfirmCancel" /> -->
    <pl-unit-dialog ref="plUnitDialog" @returnPlUnitInfo="handleReturnedPlUnit" />
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner"  :companyPK="sel_Company" :AcntType="true"  />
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
            dt_PayDateTo: "",
            txt_CusNm: "",
            txt_CusCd: "",
            txt_CusPk: "",
            txt_AccNm: "",
            txt_AccCd: "",
            txt_AccPk: "",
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
            txt_PLNm: '',
            txt_PLCd: '',
            txt_PLPk: '',
            dt_PayDateFr: "",
            dt_PayDateTo: ""

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
    },
    /*############### watch ######################*/
    watch: {
        sel_Company(val) {
            if (val) {
                // this.Get_Comm(val);
                this.getCommonCode("BANK_LST");
                this.getCommonCode("BIZ_PLACE");
            }
        },
        sel_Status(val) {
            this.btnSave = val == 1 ? false : true;
        },
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return this.windowHeight - 260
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
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        async Get_Comm(val) {},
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
                    // this.txt_TotalAmtTrans = 0;
                    // this.txt_TotalAmtBooks = 0;
                    // setTimeout(() => {
                    //     this.dis_select = true;
                    //     this.txt_total = this.$refs.grdData.getDataSource().length;
                    //     var data = this.$refs.grdData.getDataSource();
                    //     var p_total_trans = 0;
                    //     var p_total_books = 0;
                    //     data.forEach(element => {
                    //         p_total_trans = p_total_trans + Number(element.TR_FAMT);
                    //         p_total_books = p_total_books + Number(element.TR_AMT);
                    //     });
                    //     this.txt_TotalAmtTrans = p_total_trans;
                    //     this.txt_TotalAmtBooks = p_total_books;
                    // }, 800);
                    break;
                case 'SAVE':
                    if (this.OnCheckSave()) {
                        this.$refs.dlg_Save.showConfirm(this.$t("are_you_sure_you_want_to_save"));
                    }
                    break;
            }
        },
        onAfterLoad() {
            this.txt_total = this.$refs.grdData.getDataSource().length;
        },
        async OnConfirmSave() {
            this.$refs.grdData.saveData();
            // console.log(this.txtseq_str);
            // const dso = {
            //     type: "process",
            //     updpro: "AC_UPD_6055050_PAYMENT",
            //     para: [
            //         this.txtseq_str,
            //         this.sel_Company,
            //         this.txt_index,
            //     ]
            // };
            // const result = await this._dsoCall(dso, "process", false);
            // if (result) {
            //     this.showNotification("success", this.$t("success"), "", 10000);
            //     return;
            // }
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
                data += l_comma + rows[i].TFN_EPPAY_PK;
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
        OnGetPK_grdData() {
            this.txt_rows = (this.$refs.grdData.getSelectRowsData().length);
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

    }
};
/*==================================================================== END export default  ========================================================================================*/
</script><!-- === vng-154 dvg ===-->
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
