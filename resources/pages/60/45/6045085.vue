<template lang="selectedLanguage">
<v-container fluid class="px-0 pt-0">
    <v-row dense class="pa-2">
        <v-col cols="3">
            <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany"></v-select>
        </v-col>
        <v-col cols="2">
            <v-select dense hide-details :rules="validationRule.require" item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBizPlace"></v-select>
        </v-col>
        <v-col cols="1">
            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('period_type')" :items="periodTypeList" v-model="selectedPeriodType"></v-select>
        </v-col>
        <v-col cols="1" v-show="display">
            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t(dateLabel)" :items="quarterList" v-model="selectedQuarter"></v-select>
        </v-col>
        <v-col cols="1" v-show="dateType=='month'">
            <datePicker :label="$t('month')" :type="'month'" @returnValue="month = $event"></datePicker>
        </v-col>
        <v-col cols="2" v-show="dateType=='year'">
            <dateControl :label="$t('year')" :type="'years'" @returnValue="year = $event"></dateControl>
        </v-col>
        <v-col cols="1">
            <datePicker :inputValue="from_date" :label="$t('from')" :defaultType="'startOfMonth'" @returnValue="from_date = $event"></datePicker>
        </v-col>
        <v-col cols="1">
            <datePicker :inputValue="to_date" :label="$t('to')" @returnValue="to_date = $event"></datePicker>
        </v-col>
        <v-col cols="1">
            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('circulars')" :items="circularsList" v-model="selectedCirculars"></v-select>
        </v-col>
    </v-row>
    <v-row dense>
        <v-col cols="2">
            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('form_list')" :items="formList" v-model="selectedForm"></v-select>
        </v-col>
        <v-col cols="1">
            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="statusList" v-model="selectedStatus"></v-select>
        </v-col>
        <v-col cols="1">
            <v-text-field dense hide-details disabled :label="$t('book_ccy')" v-model="txtBookCCY"></v-text-field>
        </v-col>
        <v-col cols="1">
            <v-text-field dense hide-details disabled :label="$t('book_exrate')" v-model="txtBookExRate"></v-text-field>
        </v-col>
        <v-col cols="1">
            <v-select dense hide-details item-value="CODE" item-text="CODE" :label="$t('convert_ccy')" :items="convertCCYList" v-model="selectedConvertCCY"></v-select>
        </v-col>
        <v-col cols="1">
            <v-text-field clearable dense hide-details :label="$t('exchange_rate')" @keypress.enter="search" v-model="txtConvertExRate"></v-text-field>
        </v-col>
        <v-col cols="1">
            <v-text-field clearable dense hide-details :label="$t('divide_unit')" @keypress.enter="search" v-model="txtDivideUnit"></v-text-field>
        </v-col>
        <v-col cols="2">
            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('language')" :items="languageList" v-model="selectedLanguage"></v-select>
        </v-col>
        <v-col md="2" sm="3" cols="1" class="text-center">
            <div class="d-flex justify-end">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" :disabled="isProcessing" />
                <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="print" />
            </div>
            <!-- <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                                <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                            <v-btn icon tile color="success" :disabled="isProcessing" @click="print">
                                <v-icon>mdi-file-excel</v-icon>
                            </v-btn> -->
        </v-col>
    </v-row>
    <v-row no-gutters    class="pa-2">
        <v-col md="4" cols="4" class="align-self-center">
            <v-btn-toggle dense mandatory :color="currentTheme" v-model="selectedTab">
                <v-btn value="tabBalance"> {{ $t("balance_sheet") }} </v-btn>
                <v-btn value="tabIncome"> {{ $t("income_statment") }} </v-btn>
                <v-btn value="tabCashFlow"> {{ $t("cash_flow") }} </v-btn>
            </v-btn-toggle>
        </v-col>
    </v-row>
    <v-row dense no-gutters>
        <v-col cols="12" v-resize="onResize">
            <DataGridView v-show="selectedTab == 'tabBalance'" ref="grdBalance" :header="grdBalanceHeader" sel_procedure="ac_sel_6045085_balance_sheet" select_mode="Single" @cellDblClick="On_POPTBL" @is_process="isProcessing = $event" :filter_paras="[
                    this.selectedCompany,
                    this.from_date,
                    this.to_date,
                    this.selectedStatus,
                    this.txtBookExRate,
                    this.selectedConvertCCY,
                    this.txtConvertExRate,
                    this.txtDivideUnit,
                    this.selectedForm,
                    this.lstBizPlace
                  ]" :is_allow_paste="false" :max_height="limitHeight * 0.55" @onRowPrepared="onRowPrepared" />
            <DataGridView v-show="selectedTab == 'tabIncome'" ref="grdIncome" :header="grdIncomeHeader" sel_procedure="ac_sel_6045085_income" select_mode="Single" @is_process="isProcessing = $event" @cellDblClick="On_POPUP" :filter_paras="[                   
                    this.selectedForm, //  22 form_type=income
                    this.selectedCompany,
                    this.from_date,
                    this.to_date,
                    this.selectedStatus,
                    this.txtBookExRate,
                    this.selectedConvertCCY,
                    this.txtConvertExRate,
                    this.txtDivideUnit,
                    this.lstBizPlace
                  ]" :is_allow_paste="false" :max_height="limitHeight * 0.55" @onRowPrepared="onRowPrepared" />
            <DataGridView v-show="selectedTab == 'tabCashFlow'" ref="grdCashFlow" :header="grdCashFlowHeader" sel_procedure="ac_sel_6045085_cashflow" select_mode="Single" @cellDblClick="On_POPCF" @is_process="isProcessing = $event" :filter_paras="[
                    this.selectedForm,//24, //form_type=cashflow
                    this.selectedCompany,
                    this.from_date,
                    this.to_date,
                    this.selectedPeriodType, //1:month,2:quarter,3:year,4:current,5:period,6:half of year
                    this.selectedStatus,
                    this.txtBookExRate,
                    this.selectedConvertCCY, 
                    this.txtConvertExRate,
                    this.txtDivideUnit,
                    this.lstBizPlace
                  ]" :is_allow_paste="false" :max_height="limitHeight * 0.55" @onRowPrepared="onRowPrepared" />
        </v-col>
    </v-row>
    <!-- Pop Up -->
    <v-dialog v-model="dlg_View" width="1200">
        <v-card-title class="headline primary-gradient white--text py-2">
            <span>{{ $t("detail") }}</span>
            <v-spacer></v-spacer>
            <v-icon dark @click="dlg_View = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card class="pl-5 pr-5">
            <v-row>
                <v-col cols="12">
                    <DataGridView ref="grid_pop_detail" :header="[
                                        {
                                            dataField: 'OPERATOR_',
                                            caption: this.$t('operator'),
                                        },
                                        {
                                            dataField: 'PK',
                                            caption: this.$t('seq'),
                                            allowEditing: true,
                                        },
                                        {
                                            dataField: 'TR_DATE',
                                            caption: this.$t('date'),
                                            allowEditing: true
                                        },
                                        {
                                            dataField: 'AC_CD',
                                            caption: this.$t('acc_code'),
                                            allowEditing: true
                                        },
                                        {
                                            dataField: 'AC_NM',
                                            caption: this.$t('acc_name'),
                                            allowEditing: true
                                        },
                                        {
                                            dataField: 'TR_BOOKAMT',
                                            caption: this.$t('book amount'),
                                            dataType: 'number',
                                            formatFloat: 2,
                                            summaryType:'sum',
                                            // summaryTop:true
                                        },
                                        {
                                            dataField: 'REMARK',
                                            caption: this.$t('remark'),
                                            allowEditing: true
                                        },
                                        {
                                            dataField: 'REMARK2', 
                                            caption: this.$t('remark2'),
                                            allowEditing: false
                                        },
                                        {
                                            dataField: 'CRT_BY', 
                                            caption: this.$t('crt_by'),
                                            allowEditing: false
                                        }
                                    ]" select_mode="Single" :auto_load="false" :max_height="limitHeightPopUp" sel_procedure="AC_SEL_6045085_POPUP" upd_procedure="" @cellDblClick="selectInquiryRow" :filter_paras="[
                                        this.selectedCompany, 
                                        this.dt_month_fr, 
                                        this.dt_month_to, 
                                        this.selectedStatus,  
                                        this.txtBookExRate,
                                        this.txtConvertExRate, 
                                        this.txtDivideUnit, 
                                        this.rowsSelected, 
                                        this.lstBizPlace
                                    ]" :update_paras="[ ]" />
                </v-col>
            </v-row>
        </v-card>
    </v-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <TrialBalanceDialog ref="trialBalanceDialog" :companyPK="selectedCompany" :bizPlacePK="lstBizPlace" :p_from_date="this.from_date" :p_to_date="this.to_date" :p_status="this.selectedStatus" :p_ccy="this.selectedConvertCCY" :p_convert_exrate="this.txtConvertExRate" :p_book_exrate="this.txtBookExRate" :p_unit="this.txtDivideUnit" :p_tac_kafinanceform_pk="rowPKBLSheet" :p_lang="selectedLanguage" />
    <CashFlowCFDialog ref="cashFlowCFDialog" :p_cf_cd="rowCodeCF" :p_month="month_CF" />
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        DataGridView: () => import("@/components/control/DataGridView"),
        datePicker: () => import("@/components/control/DatePicker"),
        dateControl: () => import("@/components/control/DateControl"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        TrialBalanceDialog: () => import("@/components/dialog/TrialBalanceDialog"),
        CashFlowCFDialog: () => import("@/components/dialog/CashFlowCFDialog"),
    },
    data: () => ({
        date: "",
        year: "",
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        companyList: [],
        selectedCirculars: "200",
        selectedQuarter: "1",
        selectedStatus: "2", //confirm
        selectedPeriodType: "1", //month
        selectedLanguage: "ENG",
        circularsList: [],
        quarterList: [],
        languageList: [],
        txtDivideUnit: 1,
        multiSelectMode: true,
        dataList: [],
        txtConvertExRate: "",
        txtBookExRate: "",
        selectedConvertCCY: "USD",
        txtBookCCY: "",
        convertCCYList: [],
        defaultHeaders: [],
        periodTypeList: [],
        from_date: "",
        to_date: "",
        month: "",
        selectedAccountType: "Y",
        dateType: "month",
        selectedTab: "",
        dateLabel: "month",
        display: false,
        date: "",
        precision: "",
        statusList: [],
        reportTypeList: [],
        formList: [],
        selectedForm: "21",
        bizPlaceList: [],
        lstBizPlace: "",
        //pop up
        dlg_View: false,
        dt_month_fr: "",
        dt_month_to: "",
        rowsSelected: [],
        seqArray: [],
        currentSeq: null,
        //blance
        rowPKBLSheet: null,

        rowCodeCF: "",
        month_CF: "",
    }),

    watch: {
        _language(val) {
            this.selectedLanguage = val
        },
        selectedPeriodType(val) {
            if (val == "1") {
                //month
                this.month = new Date().toISOString().substr(0, 7).replace("-", "");
                this.display = false;
                this.dateType = "month";
                this.dateLabel = "month";
                this.from_date = this.month + "01";
                this.to_date = this.month + this._maxDateOfMonth(this.month);
            } else if (val == "2") {
                this.quarterList = [];
                this.quarterList = [{
                        CODE: 1,
                        NAME: "I"
                    },
                    {
                        CODE: 2,
                        NAME: "II"
                    },
                    {
                        CODE: 3,
                        NAME: "III"
                    },
                    {
                        CODE: 4,
                        NAME: "IV"
                    },
                ];
                this.display = true;
                this.selectedQuarter = 1;
                this.dateType = "year";
                this.dateLabel = "quarter";
            } else if (val == "6") {
                //half of year
                this.quarterList = [];
                this.quarterList = [{
                        CODE: 5,
                        NAME: "First half of year"
                    },
                    {
                        CODE: 6,
                        NAME: "Second half of year"
                    },
                ];
                this.display = true;
                this.selectedQuarter = 5;
                this.dateType = "year";
                this.dateLabel = "year";
            } else if (val == "3") {
                //year
                this.display = false;
                this.dateType = "year";
                this.dateLabel = "year";
            } else {
                this.display = false;
                this.dateType = "other";
                this.dateLabel = "other";
            }
        },
        selectedQuarter() {
            this.updateQuarterDate();
        },
        selectedCirculars() {

            // this.search();
        },
        selectedStatus() {
            // this.search();
        },
        selectedLanguage() {
            // this.search();
        },
        selectedTab(val) {
            if (val == "tabBalance") {
                this.selectedForm = "21";
            } else if (val == "tabIncome") {
                this.selectedForm = "22";
            } else if (val == "tabCashFlow") {
                this.selectedForm = "24";
            }
        },
        to_date() {
            //this.search();
        },
        month(val) {
            if (val) {
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
        year(val) {
            if (val && this.selectedPeriodType == "3") {
                //year
                this.from_date = val + "0101";
                this.to_date = val + "1231";
            } else if (
                val &&
                (this.selectedPeriodType == "2" || this.selectedPeriodType == "6")
            ) {
                this.updateQuarterDate();
            }
        },
        selectedConvertCCY(val) {
            this.getExchangeRate(this.to_date, this.selectedCompany, val);
        },
    },
    async created() {
        // this.selectedCompany = this.user.TCO_COMPANY_PK;
        const seft = this;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["AC150001", "EACBK056", "COAB0070", "ACAB0110", "ACBG0040", "ACRPT01", "ACBG0020"],
            this.selectedCompany
        );
        //this.circularsList = commoncode[0];
        const result_circularsList = await this._getCommonCode('AC150001', '');
        this.circularsList = result_circularsList;
        //this.periodTypeList = commoncode[1];
        const result_periodTypeList = await this._getCommonCode('EACBK056', '');
        this.periodTypeList = result_periodTypeList;
        this.languageList = commoncode[2];
        this.selectedLanguage = this.curLang.CODE;
        this.convertCCYList = commoncode[3];
        const result = commoncode[4];
        this.reportTypeList = commoncode[5]
        result.forEach((e) => {
            if (e.DEF_YN == "Y") {
                seft.txtBookCCY = e.CODE;
                self.precision = e.VAL3;
            }
        });
        this.selectedConvertCCY = this.txtBookCCY;
        this.txtBookExRate = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.txtBookCCY
        );
        this.getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.selectedConvertCCY
        );
        const result_report = await this._getCommonCode('ACBG0020', '');
        this.formList = [...result_report.filter(x => x.CODE.substr(0, 1) == '2')];

        const result_status = await this._getCommonCode('ACBG0010', '');
        this.statusList = [...result_status.filter(x => x.VAL1 == 'Y')];

        const dso_bizplace_list = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_V2',
            para: [this.selectedCompany, this.user.PK]
        }
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
        if (this.bizPlaceList.length > 0) {
            this.lstBizPlace = this.bizPlaceList[0].PK;
        }
    },
    computed: {
        limitHeight() {
            return this.windowHeight + 100;
        },
        limitHeightPopUp() {
            return this.windowHeight - 200;
        },
        /* statusList() {
           return [
             { CODE: "0", NAME: this.$t("approved") },
             { CODE: "2", NAME: this.$t("confirmed") },
           ];
         },*/
        user() {
            return this.$store.getters["auth/user"];
        },
        grdBalanceHeader() {
            self = this;
            let head1 = [];
            if (this.selectedLanguage == "ENG") {
                head1 = [{
                    dataField: "PRN_ACNM",
                    caption: this.$t("account_name"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "VIE") {
                head1 = [{
                    dataField: "PRN_LACNM",
                    caption: this.$t("account_name_local"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "KOR") {
                head1 = [{
                    dataField: "PRN_KACNM",
                    caption: this.$t("account_name_foreign"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "KOR-VIE") {
                head1 = [{
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            }

            const head2 = [{
                    dataField: "CODE",
                    caption: this.$t("code"),
                    width: "100",
                    allowEditing: false,
                },
                {
                    dataField: "HEADER",
                    caption: this.$t("node"),
                    allowEditing: false,
                    width: "100",
                },
                {
                    dataField: "CLOSING",
                    caption: this.$t("closing"),
                    allowEditing: false,
                    dataType: "number",
                    formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                    // customizeText: function ({
                    //     value
                    // }) {
                    //     if (self.selectedConvertCCY === 'VND') {
                    //         return `${self._formatNumber(value, 0)}`;
                    //     } else {
                    //         return `${self._formatNumber(value, 2)}`;
                    //     }
                    // },
                },
                {
                    dataField: "OPENNING",
                    caption: this.$t("openning"),
                    allowEditing: false,
                    formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                    // customizeText: function ({
                    //     value
                    // }) {
                    //     if (self.selectedConvertCCY === 'VND') {
                    //         return `${self._formatNumber(value, 0)}`;
                    //     } else {
                    //         return `${self._formatNumber(value, 2)}`;
                    //     }
                    // },
                },
            ];
            return head1.concat(head2);
        },
        grdIncomeHeader() {
            self = this;
            let head1 = [];
            if (this.selectedLanguage == "ENG") {
                head1 = [{
                    dataField: "PRN_ACNM",
                    caption: this.$t("account_name"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "VIE") {
                head1 = [{
                    dataField: "PRN_LACNM",
                    caption: this.$t("account_name_local"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "KOR") {
                head1 = [{
                    dataField: "PRN_KACNM",
                    caption: this.$t("account_name_foreign"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "KOR-VIE") {
                head1 = [{
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            }
            let hcol1 = "",
                hcol2 = "",
                hcol3 = "",
                hcol4 = "";
            if (this.selectedPeriodType == "1") {
                hcol1 = this.$t(`month`) + `(${ this.to_date.substr(4, 2) + "/" + this.to_date.substr(0, 4) })`;
                hcol2 = this.$t(`month`) + `(${ this.to_date.substr(4, 2) + "/" + (this.to_date.substr(0, 4) - 1) })`;
                hcol3 = this.$t(`acc_month`) + `(${this.to_date.substr(0, 4) })`;
                hcol4 = this.$t(`acc_month`) + `(${(this.to_date.substr(0, 4) - 1) })`;
            } else if (this.selectedPeriodType == "2") {
                hcol1 = this.$t(`quarter`) + ` ${ this._getQuarter(this.to_date.substr(4, 2)) + " of " +     this.to_date.substr(0, 4) }`;
                hcol2 = this.$t(`quarter`) + ` ${ this._getQuarter(this.to_date.substr(4, 2)) + " of " + (this.to_date.substr(0, 4)-1) }`;
                hcol3 = this.$t(`acc_quarter`) + ` ${ this._getQuarter(this.to_date.substr(4, 2)) + " of " +     this.to_date.substr(0, 4) }`
                hcol4 = this.$t(`acc_quarter`) + ` ${ this._getQuarter(this.to_date.substr(4, 2)) + " of " + (this.to_date.substr(0, 4)-1) }`;
            } else if (this.selectedPeriodType == "3") {
                hcol1 = this.$t(`year`) + `(${this.to_date.substr(0, 4) })`;
                hcol2 = this.$t(`year`) + `(${(this.to_date.substr(0, 4) - 1) })`;
                hcol3 = this.$t(`acc_year`) + `(${this.to_date.substr(0, 4) })`;
                hcol4 = this.$t(`acc_year`) + `(${(this.to_date.substr(0, 4) - 1) })`;
            }
            const head2 = [{
                    dataField: "CODE",
                    caption: this.$t("code"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "HEADER",
                    caption: this.$t("node"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "M_PS",
                    caption: hcol1, //`Month(${ this.to_date.substr(4, 2) + "/" + this.to_date.substr(0, 4)  })`,
                    allowEditing: false,
                    formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                },
                {
                    dataField: "M_PS1",
                    caption: hcol2, //`Month(${this.to_date.substr(4, 2) + "/" + (this.to_date.substr(0, 4) - 1) })`,
                    allowEditing: false,
                    formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                },
                {
                    dataField: "M_ACC",
                    caption: hcol3, //`Acc.Month(${this.to_date.substr(0, 4)})`,
                    allowEditing: false,
                    formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                },
                {
                    dataField: "M_ACC1",
                    caption: hcol4, //`Acc.Month(${this.to_date.substr(0, 4) - 1})`,
                    allowEditing: false,
                    formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                },
            ];

            return head1.concat(head2);
        },
        grdCashFlowHeader() {
            self = this;
            let head1 = [];
            if (this.selectedLanguage == "ENG") {
                head1 = [{
                    dataField: "PRN_ACNM",
                    caption: this.$t("account_name"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "VIE") {
                head1 = [{
                    dataField: "PRN_LACNM",
                    caption: this.$t("account_name_local"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "KOR") {
                head1 = [{
                    dataField: "PRN_KACNM",
                    caption: this.$t("account_name_foreign"),
                    width: "200",
                    allowEditing: false,
                }, ];
            } else if (this.selectedLanguage == "KOR-VIE") {
                head1 = [{
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("account_name"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        allowEditing: false,
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        allowEditing: false,
                    },
                ];
            }
            const head2 = [{
                    dataField: "CODE",
                    caption: this.$t("code"),
                    width: "200",
                    allowEditing: false,
                },
                {
                    dataField: "HEADER",
                    caption: this.$t("node"),
                    width: "200",
                    allowEditing: false,
                },
            ];
            let head3 = [];
            if (this.selectedPeriodType == "1") {
                head3 = [{
                        dataField: "THIS_AMT",
                        caption: `Month(${
                            this.to_date.substr(4, 2) + "/" + this.to_date.substr(0, 4)
                        })`,
                        allowEditing: false,
                        formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                        // customizeText: function ({
                        //     value
                        // }) {
                        //     if (self.selectedConvertCCY === 'VND') {
                        //         return `${self._formatNumber(value, 0)}`;
                        //     } else {
                        //         return `${self._formatNumber(value, 2)}`;
                        //     }
                        // },
                    },
                    {
                        dataField: "LAST_AMT",
                        caption: `Month(${
                            this.to_date.substr(4, 2) + "/" + (this.to_date.substr(0, 4) - 1)
                        })`,
                        allowEditing: false,
                        formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                        // customizeText: function ({
                        //     value
                        // }) {
                        //     if (self.selectedConvertCCY === 'VND') {
                        //         return `${self._formatNumber(value, 0)}`;
                        //     } else {
                        //         return `${self._formatNumber(value, 2)}`;
                        //     }
                        // },
                    },
                ];
            } else if (this.selectedPeriodType == "2") {
                head3 = [{
                        dataField: "THIS_AMT",
                        caption: `Quarter ${
                            this._getQuarter(this.to_date.substr(4, 2)) +
                            " of " +
                            this.to_date.substr(0, 4)
                        }`,
                        allowEditing: false,
                        formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                        // customizeText: function ({
                        //     value
                        // }) {
                        //     if (self.selectedConvertCCY === 'VND') {
                        //         return `${self._formatNumber(value, 0)}`;
                        //     } else {
                        //         return `${self._formatNumber(value, 2)}`;
                        //     }
                        // },
                    },
                    {
                        dataField: "LAST_AMT",
                        caption: `Quarter ${
                            this._getQuarter(this.to_date.substr(4, 2)) +
                            " of " +
                            (this.to_date.substr(0, 4) - 1)
                        }`,
                        allowEditing: false,
                        formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                        // customizeText: function ({
                        //     value
                        // }) {
                        //     if (self.selectedConvertCCY === 'VND') {
                        //         return `${self._formatNumber(value, 0)}`;
                        //     } else {
                        //         return `${self._formatNumber(value, 2)}`;
                        //     }
                        // },
                    },
                ];
            } else if (this.selectedPeriodType == "3") {
                head3 = [{
                        dataField: "THIS_AMT",
                        caption: `This year(${this.to_date.substr(0, 4)})`,
                        allowEditing: false,
                        formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                        // customizeText: function ({
                        //     value
                        // }) {
                        //     if (self.selectedConvertCCY === 'VND') {
                        //         return `${self._formatNumber(value, 0)}`;
                        //     } else {
                        //         return `${self._formatNumber(value, 2)}`;
                        //     }
                        // },
                    },
                    {
                        dataField: "LAST_AMT",
                        cacaption: `Last year(${this.to_date.substr(0, 4) - 1})`,
                        allowEditing: false,
                        formatFloat: self.selectedConvertCCY === 'VND' ? 0 : 2,
                        // customizeText: function ({
                        //     value
                        // }) {
                        //     if (self.selectedConvertCCY === 'VND') {
                        //         return `${self._formatNumber(value, 0)}`;
                        //     } else {
                        //         return `${self._formatNumber(value, 2)}`;
                        //     }
                        // },
                    },
                ];
            }

            return head1.concat(head2).concat(head3);
        },
    },
    methods: {
        onRowPrepared(e) {
            //console.log(e);
            if (e.rowType == "data") {
                if (e.data.FONT_STYPE === "B") {
                    e.rowElement.style.fontWeight = "bold";
                }
                // else if (e.data.FONT_STYPE === "R") {
                //   e.rowElement.style.fontStyle = "italic"
                // }
                var prn_color = "#" + e.data.PRN_COLOR.toString().replace('0X', '');
                //console.log(prn_color);
                e.rowElement.style.backgroundColor = prn_color;
            }
        },
        updateQuarterDate() {
            if (this.selectedQuarter == "1") {
                this.from_date = this.year + "0101";
                this.to_date = this.year + "0331";
            } else if (this.selectedQuarter == "2") {
                this.from_date = this.year + "0401";
                this.to_date = this.year + "0630";
            } else if (this.selectedQuarter == "3") {
                this.from_date = this.year + "0701";
                this.to_date = this.year + "0930";
            } else if (this.selectedQuarter == "4") {
                this.from_date = this.year + "1001";
                this.to_date = this.year + "1231";
            } else if (this.selectedQuarter == "5") {
                this.from_date = this.year + "0101";
                this.to_date = this.year + "0630";
            } else if (this.selectedQuarter == "6") {
                this.from_date = this.year + "0701";
                this.to_date = this.year + "1231";
            }
        },
        async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
            this.txtConvertExRate = await this._getExchangeRate(
                p_date,
                p_tco_company_pk,
                p_ccy
            );
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY_ALL",
                para: [this.user.PK],
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
                this.selectedCompany = this.companyList[0].PK;
            } else {
                this.companyList = [];
                this.selectedCompany = "";
            }
        },

        async search() {
            if (this.selectedTab == "tabBalance") {
                this.$refs.grdBalance.loadData();
            } else if (this.selectedTab == "tabIncome") {
                this.$refs.grdIncome.loadData();
            } else if (this.selectedTab == "tabCashFlow") {
                this.$refs.grdCashFlow.loadData();
            }
        },
        async onChangeCompany() {
            this.bizPlaceList = [];
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_v2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false)
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        On_POPTBL(e) {
            this.rowPKBLSheet = e.data.PK;
            this.$refs.trialBalanceDialog.dialogIsShow = true;
        },
        On_POPUP(e) {
            if (e.columnIndex >= 3) {
                if (e.columnIndex == 3) {
                    this.dt_month_fr = this.to_date.substr(0, 6);
                    this.dt_month_to = this.to_date.substr(0, 6);
                }
                if (e.columnIndex == 4) {
                    this.dt_month_fr = (this.to_date.substr(0, 4) - 1) + "" + this.to_date.substr(4, 2);
                    this.dt_month_to = (this.to_date.substr(0, 4) - 1) + "" + this.to_date.substr(4, 2);
                }
                if (e.columnIndex == 5) {
                    this.dt_month_fr = this.to_date.substr(0, 4) + "01";
                    this.dt_month_to = this.to_date.substr(0, 6);
                }
                if (e.columnIndex == 6) {
                    this.dt_month_fr = (this.to_date.substr(0, 4) - 1) + "01";
                    this.dt_month_to = (this.to_date.substr(0, 4) - 1) + "" + this.to_date.substr(4, 2);
                }
                this.rowsSelected = e.data.TAC_KAFINANCEFORM_PK;
                this.dlg_View = true;
                this.DXG_GridData_POP();
            }
        },
        On_POPCF(e) {
            if (e.columnIndex == 1 || e.columnIndex == 3) {
                this.month_CF = this.to_date.substr(0, 6);
                this.rowCodeCF = e.data.CODE;
                this.$refs.cashFlowCFDialog.dialogIsShow = true;
            }
        },
        async DXG_GridData_POP() {
            setTimeout(() => {
                this.$refs.grid_pop_detail.loadData();
            }, 500);
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.PK
                this.seqArray = this.$refs.grid_pop_detail.getDataSource().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async print() {
            //---------check closing
            const dso = {
                type: "process",
                updpro: "AC_PRO_6045035_check",
                para: [this.selectedCompany, this.from_date, this.to_date, this.lstBizPlace],
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result != undefined && result[0].STATUS == 0) {
                return this.showNotification(
                    "warning",
                    this.$t("Please_process_6040010_closing_entry_in_period"),
                    "",
                    5000
                );
                return;

            }
            //--------- 

            var rpt_code = "";
            if (this.selectedTab == "tabBalance") {
                rpt_code = '6045085_T1';
            } else if (this.selectedTab == "tabIncome") {
                rpt_code = '6045085_T2';
            } else {
                rpt_code = '6045085_T3';
            }

            const lst_CIRCULARS = this.circularsList.find(x => x.CODE == this.selectedCirculars);
            var header_VIE = lst_CIRCULARS.NUM1 + '\n ' + lst_CIRCULARS.NUM2;
            var header_ENG = lst_CIRCULARS.NUM3 + '\n ' + lst_CIRCULARS.NUM4;
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            var report_info = this.reportTypeList.find(x => x.CODE == rpt_code);
            if (report_info == undefined) {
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
                P_FORM_TYPE: this.selectedForm,
                P_COMPANY: this.selectedCompany,
                P_FR_DATE: this.from_date,
                P_TO_DATE: this.to_date,
                P_STATUS: this.selectedStatus,
                P_BOOK_EX_RATE: this.txtBookExRate,
                P_CONVERT_CCY: this.selectedConvertCCY,
                P_CONVERT_EX_RATE: this.txtConvertExRate,
                P_SCALE: this.txtDivideUnit,
                P_BOOK_CCY: this.txtBookCCY,
                P_CIRCULARS_VIE: header_VIE,
                P_CIRCULARS_ENG: header_ENG,
                P_LANG: this.selectedLanguage,
                P_TYPE: this.selectedPeriodType,
                P_HAFT_QUATER: this.selectedQuarter,
                P_CIRCULARS: this.selectedCirculars,
                P_FORM_TYPE_CASH: 24,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1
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
                console.log(result)
                if (result) {

                    this._ExcelSaveAs(result, file_nm);
                } else {
                    this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                }
            } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
            }
        }
    },
};
</script>
