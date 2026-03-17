<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pt-1 pl-1 pr-1">
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany" acntoutline />
                    </v-col>
                    <!-- Circulars -->
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" acntoutline />
                    </v-col>
                    <!-- Report Type -->
                    <v-col cols="2">
                        <BaseSelect :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('level')" v-model="selectedLevel" :lstData="levelList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('account_grp')" v-model="selectedAcntGroup" :lstData="acntGroupList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>

                    <v-col cols="2" class="text-right">
                        <div class='d-flex'>
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
                            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing || this.flag_rpt==true" @onclick="On_Print" />
                        </div>
                    </v-col>
                </v-row>
                <v-row dense class="pt-1 pl-1 pr-1">
                    <v-col cols="1">
                        <BaseSelect :label="$t('type')" v-model="sel_Type" :lstData="cbo_Type" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="1" v-show="display">
                        <BaseSelect :label="$t(dateLabel)" v-model="sel_Quater" :lstData="cbo_Quater" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="1" v-show="dateType=='month'">
                        <BaseDatePicker default month :label="$t('month')" v-model="month" acntoutline />
                    </v-col>
                    <v-col cols="1" v-show="dateType=='year'">
                        <BaseDatePicker default year :label="$t('year')" v-model="year" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('from')" v-model="from_date" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker :label="$t('to')" v-model="to_date" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput ref="txtAccountCode" :label="$t('account_code')" v-model="txtAccountCode" acntoutline @dblClick="openAccountDialog" @keyPressEnter="search"></BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('account_name')" v-model="txtAccountName" acntoutline @dblClick="openAccountDialog" @keyPressEnter="search">
                            <template v-slot:append>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                    </template>
                                    <span>{{ $t('show_account') }}</span>
                                </v-tooltip>
                                <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                        <v-icon v-on="on" :color="currentTheme" @click="onClearACC">mdi-eraser</v-icon>
                                    </template>
                                    <span>{{ $t('reset') }}</span>
                                </v-tooltip>
                            </template>
                        </BaseInput>
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('account_type')" v-model="selectedAccountType" :lstData="accountTypeList" item-text="TEXT" item-value="PK" acntoutline />
                    </v-col>
                </v-row>
                <v-row dense class="pt-1 pl-1 pr-1">
                    <v-col cols="1">
                        <BaseInput :label="$t('book_ccy')" v-model="txtBookCCY" acntoutline readonly />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('book_exrate')" v-model="txtBookExRate" acntoutline readonly />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('convert_ccy')" v-model="selectedConvertCCY" :lstData="convertCCYList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseInput :label="$t('exchange_rate')" v-model="txtConvertExRate" acntoutline @keyPressEnter="search" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('divide_unit')" v-model="txtDivideUnit" acntoutline @keyPressEnter="search" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE" acntoutline />
                    </v-col>
                    <v-col cols="3" v-show="activeTab==1">
                        <BaseSelect :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>

            </v-card>
        </v-col>
    </v-row>
    <!-- Table -->
    <v-row dense class="pa-1">
        <v-col cols="12">
            <BaseTabs  @tabchanged="tabChanged" ref="tabs">
                <BaseTab :name="$t('trial_balance')" eager tabname="tabTrial" tabid="0">
                    <v-row dense class="pa-1">
                        <v-col cols="12">
                            <DataGridView ref="grdData" :header="grdHeader" sel_procedure="ac_sel_6045030_detail_nocache" select_mode="Multiple" :filter_paras="[
                                    this.selectedCompany,
                                    this.selectedLanguage,
                                    this.from_date,
                                    this.to_date,
                                    this.selectedStatus,
                                    this.selectedLevel,
                                    this.selectedAccountType,
                                    this.txtAccountCode,
                                    this.selectedAcntGroup,
                                    this.selectedConvertCCY,
                                    this.txtConvertExRate,
                                    this.txtBookExRate,
                                    this.txtDivideUnit,
                                    this.lstBizPlace
                                    ]" :max_height="limitHeight - 50" @cellDblClick="onRowDblClick" @onRowPrepared="onRowPrepared" @setDataSource="onAfterLoad" />
                        </v-col>
                    </v-row>
                    <v-row dense class="pt-1 pl-1 pr-1">
                        <v-col cols="12">
                            <div class="d-flex justify-end">
                                <BaseInput :label="$t('sum_open_dr')" v-model="txt_sumOpen_DR" number :precision="this.txtBookCCY == 'VND' ? 0 : 2" readonly /> &nbsp;
                                <BaseInput :label="$t('sum_open_cr')" v-model="txt_sumOpen_CR" number :precision="this.txtBookCCY == 'VND' ? 0 : 2" readonly /> &nbsp;
                                <BaseInput :label="$t('sum_period_dr')" v-model="txt_sumPeriod_DR" number :precision="this.txtBookCCY == 'VND' ? 0 : 2" readonly /> &nbsp;
                                <BaseInput :label="$t('sum_period_cr')" v-model="txt_sumPeriod_CR" number :precision="this.txtBookCCY == 'VND' ? 0 : 2" readonly /> &nbsp;
                                <BaseInput :label="$t('sum_end_dr')" v-model="txt_sumEnd_DR" number :precision="this.txtBookCCY == 'VND' ? 0 : 2" readonly /> &nbsp;
                                <BaseInput :label="$t('sum_end_cr')" v-model="txt_sumEnd_CR" number :precision="this.txtBookCCY == 'VND' ? 0 : 2" readonly /> &nbsp;
                            </div>
                        </v-col>
                    </v-row>
                </BaseTab>
                <BaseTab :name="$t('daily_sl')" eager tabname="tabDetail" tabid="1">
                    <!-- Table -->
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0">
                            <v-card tile v-resize="onResize">
                                <BaseGridView ref="grid_data" :header="head_Voucher" sel_procedure="ac_sel_6045025_voucher_nocache" :autoresize="true" select_mode="Single" :filter_paras="[
                                    this.selectedCompany,
                                    this.txtAccountPK,
                                    this.from_date,
                                    this.to_date,
                                    this.selectedStatus,
                                    'ALL',
                                    this.open_bal1,
                                    this.open_bal_tr1,
                                    '',
                                    '',
                                    this.lstBizPlace
                                    ]" :is_allow_paste="false" :max_height="limitHeight-160" @cellDblClick="selectInquiryRow" :filterRow="true" />
                            </v-card>
                        </v-col>
                    </v-row>
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0">
                            <v-card tile v-resize="onResize">
                                <DataGridView ref="grid_sum" :header="head_Sum" sel_procedure="ac_sel_6045025_sum" select_mode="Single" :filter_paras="[
                                    this.selectedCompany,
                                    this.txtAccountPK,
                                    this.from_date,
                                    this.to_date,
                                    this.selectedStatus,
                                    'ALL',
                                    this.lstBizPlace
                                ]" :is_allow_paste="false" :max_height="limitHeight/2 - 160" @setDataSource="onAfterLoadTab2" />
                            </v-card>
                        </v-col>
                    </v-row>
                </BaseTab>
            </BaseTabs>
        </v-col>
    </v-row>
    <GwLoading :visible="flag_rpt" />
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="selectedAccountType"></account-dialog>
    <daily-sl-dialog ref="dailySlDialog" :companyPK="selectedCompany" :accountItem="accountItem" :fromDate="from_date" :toDate="to_date" :status="selectedStatus" ccy="" :bizPlace="lstBizPlace"></daily-sl-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        DailySlDialog: () => import("@/components/dialog/DailySlDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
    },
    data: () => ({
        seqArray: [],
        currentSeq: "",
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        companyList: [],
        selectedLevel: "%",
        selectedAcntGroup: "ALL",
        selectedStatus: "2", //confirm
        selectedAmtType: "2",
        selectedLanguage: "ENG",
        levelList: [],
        acntGroupList: [],
        languageList: [],
        txtDivideUnit: 1,
        multiSelectMode: true,
        dataList: [],
        txtConvertExRate: "",
        txtBookExRate: "",
        selectedConvertCCY: "",
        txtBookCCY: "",
        convertCCYList: [],
        defaultHeaders: [],
        from_date: "",
        to_date: "",
        month: "",
        selectedAccountType: "%",
        precision: 0,
        statusList: [],
        accountItem: {},
        bizPlaceList: [],
        lstBizPlace: "",

        cbo_Type: [],
        sel_Type: "",
        sel_Quater: "",
        cbo_Quater: [],
        display: false,
        dateType: "month",
        dateLabel: "month",
        year: "",
        flag_rpt: false,
        txt_sumOpen_DR: 0,
        txt_sumOpen_CR: 0,
        txt_sumPeriod_DR: 0,
        txt_sumPeriod_CR: 0,
        txt_sumEnd_DR: 0,
        txt_sumEnd_CR: 0,
        open_bal1: 0,
        open_bal_tr1: 0,
        txtAccountPK: "",
        activeTab: 0,
        selectedReportType: "",
        reportTypeList: []
    }),

    watch: {
        _language(val) {
            this.selectedLanguage = val
        },
        selectedLevel() {
            // this.search();
        },
        selectedAcntGroup() {
            // this.search();
        },
        selectedStatus() {
            // this.search();
        },
        txtAccountCode(val) {
            if (val) {
                this.txtAccountCode = val;
            }
        },
        selectedConvertCCY(val) {
            this.getExchangeRate(this.to_date, this.selectedCompany, val);
        },
        sel_Type(val) {
            if (val == "1") {
                //month
                this.month = new Date().toISOString().substr(0, 7).replace("-", "");
                this.display = false;
                this.dateType = "month";
                this.dateLabel = "month";
                this.from_date = this.month + "01";
                this.to_date = this.month + this._maxDateOfMonth(this.month);
            } else if (val == "2") {
                this.cbo_Quater = [];
                this.cbo_Quater = [{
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
                this.sel_Quater = 1;
                this.dateType = "year";
                this.dateLabel = "quarter";
            } else if (val == "6") {
                //half of year
                this.cbo_Quater = [];
                this.cbo_Quater = [{
                        CODE: 5,
                        NAME: "First half of year"
                    },
                    {
                        CODE: 6,
                        NAME: "Second half of year"
                    },
                ];
                this.display = true;
                this.sel_Quater = 5;
                this.dateType = "year";
                this.dateLabel = "year";
            } else if (val == "3") {
                //year
                this.from_date = this.year + "0101";
                this.to_date = this.year + "1231";
                this.display = false;
                this.dateType = "year";
                this.dateLabel = "year";
            } else {
                this.display = false;
                this.dateType = "other";
                this.dateLabel = "other";
            }
        },
        sel_Quater() {
            this.updateQuarterDate();
        },
        month(val) {
            if (val) {
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
        year(val) {
            if (val && this.sel_Type == "3") {
                //year
                this.from_date = val + "0101";
                this.to_date = val + "1231";
            } else if (
                val &&
                (this.sel_Type == "2" || this.sel_Type == "6")
            ) {
                this.updateQuarterDate();
            }
        },
        activeTab(val) {
            if (val) {
                this.onSetAcc(val)
            }
        }
    },
    async created() {
        console.clear();
        // this.selectedCompany = this.user.TCO_COMPANY_PK;
        const seft = this;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["ACAB0020", "EACBK020", "COAB0070", "ACAB0110", "ACBG0040", "EACBK056"],
            ''
        );
        //this.levelList = commoncode[0];
        const result_levelList = await this._getCommonCode('ACAB0020', '');
        this.levelList = result_levelList;
        // this.acntGroupList = commoncode[1];
        const result_AcntGroup = await this._getCommonCode('EACBK020', '');
        this.acntGroupList = result_AcntGroup;
        this.acntGroupList.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.selectedAcntGroup = e.CODE;
            }
        });
        //this.languageList = commoncode[2];
        const result_Lang = await this._getCommonCode('COAB0070', '');
        this.languageList = result_Lang;
        this.selectedLanguage = this.curLang.CODE;

        //this.convertCCYList = commoncode[3];
        const result_convertCCYList = await this._getCommonCode('ACAB0110', '');
        this.convertCCYList = result_convertCCYList;
        //this.cbo_Type = commoncode[5];
        const result_TypeList = await this._getCommonCode('EACBK056', '');
        this.cbo_Type = result_TypeList;
        const result = commoncode[4];
        result.forEach((e) => {
            if (e.DEF_YN == "Y") {
                seft.txtBookCCY = e.CODE;
                self.selectedConvertCCY = e.CODE;
                self.precision = e.VAL3;
            }
        });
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

        this.selectedConvertCCY = self.selectedConvertCCY;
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

        const result_reportType = await this._getCommonCode('EACBK002', '');
        this.reportTypeList = result_reportType;
        this.reportTypeList.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.selectedReportType = e.CODE;
            }
        });
    },
    computed: {
        limitHeight() {
            return Math.floor(this.formContainerHeight * 0.8) - 50;
        },
        amtTypeList() {
            return [{
                    CODE: "1",
                    NAME: this.$t("transaction")
                },
                {
                    CODE: "2",
                    NAME: this.$t("book")
                },
                {
                    CODE: "3",
                    NAME: this.$t("trans_book")
                },
            ];
        },
        /* statusList() {
           return [
             { CODE: "0", NAME: this.$t("approved") },
             { CODE: "2", NAME: this.$t("confirmed") },
           ];
         },*/
        accountTypeList() {
            return [{
                    PK: "Y",
                    TEXT: this.$t("posting")
                },
                {
                    PK: "N",
                    TEXT: this.$t("summary")
                },
                {
                    PK: "%",
                    TEXT: this.$t("select_all", "common")
                },
            ];
        },
        user() {
            return this.$store.getters["auth/user"];
        },
        searchTypeList() {
            return [{
                    text: this.$t("obj_id"),
                    value: "OBJ_ID"
                },
                {
                    text: this.$t("obj_name"),
                    value: "OBJ_NAME"
                },
            ];
        },
        grdHeader() {
            let head1 = [];
            self = this;
            if (this.selectedLanguage == "ENG") {
                head1 = [{
                        dataField: "AC_CD",
                        caption: this.$t("account_code"),
                        width: "100",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_NM",
                        caption: this.$t("account_name"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                ];
            } else if (this.selectedLanguage == "VIE") {
                head1 = [{
                        dataField: "AC_CD",
                        caption: this.$t("account_code"),
                        width: "100",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_LNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                ];
            } else if (this.selectedLanguage == "KOR") {
                head1 = [{
                        dataField: "AC_CD",
                        caption: this.$t("account_code"),
                        width: "100",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_FNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE") {
                head1 = [{
                        dataField: "AC_CD",
                        caption: this.$t("account_code"),
                        width: "100",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_NM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_LNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                ];
            } else if (this.selectedLanguage == "ENG-KOR") {
                head1 = [{
                        dataField: "AC_CD",
                        caption: this.$t("account_code"),
                        width: "100",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_NM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_FNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                ];
            } else if (this.selectedLanguage == "KOR-VIE") {
                head1 = [{
                        dataField: "AC_CD",
                        caption: this.$t("account_code"),
                        width: "100",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_FNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_LNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                ];
            } else if (this.selectedLanguage == "ENG-VIE-KOR") {
                head1 = [{
                        dataField: "AC_CD",
                        caption: this.$t("account_code"),
                        width: "100",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_NM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_LNM",
                        caption: this.$t("account_name_local"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                    {
                        dataField: "AC_FNM",
                        caption: this.$t("account_name_foreign"),
                        width: "200",
                        cellclassname: this.cellClassName
                    },
                ];
            }
            const head2 = [{
                    dataField: "OPEN_DR",
                    caption: this.$t("open_dr"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    //summaryType: 'sum',
                },
                {
                    dataField: "OPEN_CR",
                    caption: this.$t("open_cr"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    //summaryType:'sum',
                },
                {
                    dataField: "DR_SUM",
                    caption: this.$t("dr_sum"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    //summaryType:'sum',
                },
                {
                    dataField: "CR_SUM",
                    caption: this.$t("cr_sum"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    //summaryType:'sum',
                },
                {
                    dataField: "END_DR",
                    caption: this.$t("end_dr"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    //summaryType:'sum', 
                },
                {
                    dataField: "END_CR",
                    caption: this.$t("end_cr"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                    //summaryType:'sum', 
                },
            ];

            return head1.concat(head2);
        },

        head_Voucher() {
            const self = this;
            var _head_Voucher = [{
                    dataField: "PK",
                    caption: this.$t("seq")
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no")
                },
                {
                    dataField: "STD_YMD",
                    caption: this.$t("trans_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "CRT_BY",
                    caption: this.$t("crt_by")
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy")
                },
                {
                    dataField: "",
                    caption: this.$t("account"),
                    columns: [{
                            dataField: "AC_CD",
                            caption: this.$t("code")
                        },
                        {
                            dataField: "AC_NM",
                            caption: this.$t("name")
                        }
                    ]
                },
                {
                    dataField: "",
                    caption: this.$t("account_offset"),
                    columns: [{
                            dataField: "AC_CD_OFFSET",
                            caption: this.$t("code")
                        },
                        {
                            dataField: "AC_NM_OFFSET",
                            caption: this.$t("name")
                        }
                    ]
                },
                {
                    dataField: "OPEN_BAL",
                    caption: this.$t("open_bal"),
                    visible: (self.selectedAmtType == "1" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                },
                {
                    dataField: "",
                    caption: this.$t("books"),
                    visible: (this.selectedAmtType == "1" ? false : true),
                    columns: [{
                            dataField: "BK_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "1" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        },
                        {
                            dataField: "BK_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "1" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        }
                    ]
                },
                {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    visible: (self.selectedAmtType == "1" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                },
                {
                    dataField: "TR_OPEN_BAL",
                    caption: this.$t("tr_open_bal"),
                    visible: (self.selectedAmtType == "2" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "",
                    caption: this.$t("trans"),
                    visible: (self.selectedAmtType == "2" ? false : true),
                    columns: [{
                            dataField: "TR_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "2" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TR_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "2" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        }
                    ]
                },
                {
                    dataField: "TR_END_BAL",
                    caption: this.$t("tr_end_bal"),
                    visible: (self.selectedAmtType == "2" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name")
                },
                {
                    dataField: "PARTNER_NAME_OFFSET",
                    caption: this.$t("partner_name_offset")
                },
                {
                    dataField: "",
                    caption: this.$t("description"),
                    columns: [{
                            dataField: "DESCRIPTION_ENG",
                            caption: this.$t("foreign")
                        },
                        {
                            dataField: "DESCRIPTION_LOCAL",
                            caption: this.$t("local")
                        }
                    ]
                }
            ];
            return _head_Voucher;
        },
        head_Sum() {
            let self = this;
            var head1 = [{
                    dataField: "CCY",
                    caption: this.$t("ccy")
                },
                {
                    dataField: "OPEN_BAL",
                    caption: this.$t("open_bal"),
                    visible: (self.selectedAmtType == "1" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                }, {
                    dataField: "",
                    caption: this.$t("books"),
                    visible: (self.selectedAmtType == "1" ? false : true),
                    columns: [{
                            dataField: "BK_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "1" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        },
                        {
                            dataField: "BK_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "1" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        }
                    ]
                },
                {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    visible: (self.selectedAmtType == "1" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                },
                {
                    dataField: "OPEN_BAL_TR",
                    caption: this.$t("open_bal_tr"),
                    visible: (self.selectedAmtType == "2" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "",
                    caption: this.$t("trans"),
                    visible: (self.selectedAmtType == "2" ? false : true),
                    columns: [{
                            dataField: "TR_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "2" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TR_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "2" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        }
                    ]
                },
                {
                    dataField: "END_BAL_TR",
                    caption: this.$t("end_bal_tr"),
                    visible: (self.selectedAmtType == "2" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                }
            ];
            return head1;
        },
    },

    methods: {
        async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
            this.txtConvertExRate = await this._getExchangeRate(
                p_date,
                p_tco_company_pk,
                p_ccy
            );
        },
        updateQuarterDate() {
            if (this.sel_Quater == "1") {
                this.from_date = this.year + "0101";
                this.to_date = this.year + "0331";
            } else if (this.sel_Quater == "2") {
                this.from_date = this.year + "0401";
                this.to_date = this.year + "0630";
            } else if (this.sel_Quater == "3") {
                this.from_date = this.year + "0701";
                this.to_date = this.year + "0930";
            } else if (this.sel_Quater == "4") {
                this.from_date = this.year + "1001";
                this.to_date = this.year + "1231";
            } else if (this.sel_Quater == "5") {
                this.from_date = this.year + "0101";
                this.to_date = this.year + "0630";
            } else if (this.sel_Quater == "6") {
                this.from_date = this.year + "0701";
                this.to_date = this.year + "1231";
            }
        },
        cellClassName(row, columnfield, value, rowdata) {
            if (rowdata.LEAF_YN == 'Summary') {
                var color = rowdata.AC_LEVEL == 1 ? 'sum1' : rowdata.AC_LEVEL == 2 ? 'sum2' : "sum3";
                color = rowdata.AC_NM == 'TOTAL' ? 'sum4' : color;
                return color;
            }

        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                e.rowElement.style.backgroundColor = "#" + e.data.COLOR_CD.toString().replace('0X', '');
                e.rowElement.style.fontWeight = e.data.BOLD_YN == 'B' ? 'bold' : '';
                // console.log('vng-154-dvg^_^: > file: 6045030.vue > line 474 > onRowPrepared > e.data.COLOR_CD', e.data.COLOR_CD.toString().replace('0x', ''));
            }
        },
        onAfterLoad() {
            var dxg_data = this.$refs.grdData.getDataSource();
            var l_count = dxg_data.length - 1;
            var l_txt_sumOpen_DR = 0,
                l_txt_sumOpen_CR = 0,
                l_txt_sumPeriod_DR = 0,
                l_txt_sumPeriod_CR = 0,
                l_txt_sumEnd_DR = 0,
                l_txt_sumEnd_CR = 0;
            //console.log(dxg_data);
            // if (this.selectedAccountType != "%") {
            //     dxg_data.forEach(function (e) {
            //         if (e.LEAF_YN == "Posting" || e.LEAF_YN == "POSTING") {
            //             l_txt_sumOpen_DR = l_txt_sumOpen_DR + e.OPEN_DR;
            //             l_txt_sumOpen_CR = l_txt_sumOpen_CR + e.OPEN_CR;
            //             l_txt_sumPeriod_DR = l_txt_sumPeriod_DR + e.DR_SUM;
            //             l_txt_sumPeriod_CR = l_txt_sumPeriod_CR + e.CR_SUM;
            //             l_txt_sumEnd_DR = l_txt_sumEnd_DR + e.END_DR;
            //             l_txt_sumEnd_CR = l_txt_sumEnd_CR + e.END_CR;
            //             console.log(e.OPEN_DR);
            //         }
            //         if (e.LEAF_YN == "Summary" || e.LEAF_YN == "SUMMARY") {
            //             l_txt_sumOpen_DR   = l_txt_sumOpen_DR + e.OPEN_DR;
            //             l_txt_sumOpen_CR   = l_txt_sumOpen_CR + e.OPEN_CR;
            //             l_txt_sumPeriod_DR = l_txt_sumPeriod_DR + e.DR_SUM;
            //             l_txt_sumPeriod_CR = l_txt_sumPeriod_CR + e.CR_SUM;
            //             l_txt_sumEnd_DR    = l_txt_sumEnd_DR + e.END_DR;
            //             l_txt_sumEnd_CR    = l_txt_sumEnd_CR + e.END_CR;
            //             console.log(e.OPEN_DR);
            //         }
            //     });
            // } else {
            // if(dxg_data[l_count].AC_CD == "A00000"){
            //     l_txt_sumOpen_DR    = dxg_data[l_count].OPEN_DR;
            //     l_txt_sumOpen_CR    = dxg_data[l_count].OPEN_CR;
            //     l_txt_sumPeriod_DR  = dxg_data[l_count].DR_SUM;
            //     l_txt_sumPeriod_CR  = dxg_data[l_count].CR_SUM;
            //     l_txt_sumEnd_DR     = dxg_data[l_count].END_DR;
            //     l_txt_sumEnd_CR     = dxg_data[l_count].END_CR;
            // }
            // else{
            //     dxg_data.forEach(function (e) {
            //         l_txt_sumOpen_DR += e.OPEN_DR;
            //         l_txt_sumOpen_CR += e.OPEN_CR;
            //         l_txt_sumPeriod_DR += e.DR_SUM;
            //         l_txt_sumPeriod_CR += e.CR_SUM;
            //         l_txt_sumEnd_DR += e.END_DR;
            //         l_txt_sumEnd_CR += e.END_CR;
            //     });
            // }
            // } 
            if (dxg_data && dxg_data.length > 0) {
                l_txt_sumOpen_DR = dxg_data[0].TT_OPENING_DR;
                l_txt_sumOpen_CR = dxg_data[0].TT_OPENING_CR;
                l_txt_sumPeriod_DR = dxg_data[0].TT_PERIOD_DR;
                l_txt_sumPeriod_CR = dxg_data[0].TT_PERIOD_CR;
                l_txt_sumEnd_DR = dxg_data[0].TT_ENDING_DR;
                l_txt_sumEnd_CR = dxg_data[0].TT_ENDING_CR;
            }
            this.txt_sumOpen_DR = l_txt_sumOpen_DR;
            this.txt_sumOpen_CR = l_txt_sumOpen_CR;
            this.txt_sumPeriod_DR = l_txt_sumPeriod_DR;
            this.txt_sumPeriod_CR = l_txt_sumPeriod_CR;
            this.txt_sumEnd_DR = l_txt_sumEnd_DR;
            this.txt_sumEnd_CR = l_txt_sumEnd_CR;
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_NM;
            this.txtAccountPK = item.PK
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.txtAccountName = '';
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

            this.activeTab = this.$refs.tabs.getActiveTabIndex();
            if (this.activeTab == 0) {
                this.$refs.grdData.loadData();
            }
            if (this.activeTab == 1) {
                if (this.txtAccountPK == "") {
                    this.showNotification("warning", this.$t("pls_choose_account_code"), "", 4000);
                    return;
                }
                this.$refs.grid_sum.loadData();
            }
            // const dso = {
            //   type: "grid",
            //   selpro: "ac_sel_6045030_detail",
            //   para: [
            //     this.selectedCompany,
            //     this.selectedLanguage,
            //     this.from_date,
            //     this.to_date,
            //     this.selectedStatus,
            //     this.selectedLevel,
            //     this.selectedAccountType,
            //     this.txtAccountCode,
            //     this.selectedAcntGroup,
            //     this.selectedConvertCCY,
            //     this.txtConvertExRate,
            //     this.txtBookExRate,
            //     this.txtDivideUnit,
            //   ],
            // };
            // const result = await this._dsoCall(dso, "select", false);
            // if (result) {
            //   this.$refs.grdData.instance.clearSorting();
            //   this.dataList = result;
            // } else {
            //   this.dataList = [];
            // }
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
	    const result_status = await this._getCommonCode('ACBG0010', '');
       	    this.statusList = [...result_status.filter(x => x.VAL1 == 'Y')];
        },
        async onRowDblClick({
            data
        }) {
            // console.log('[vng-154/dvg] > file: 6045030.vue:1094 > data:', data);
            this.accountItem = {
                PK: data.TAC_ABACCTCODE_PK,
                CODE: data.AC_CD,
                NAME: data.AC_NM
            }
            this.txtAccountPK = data.TAC_ABACCTCODE_PK;
            this.txtAccountCode = data.AC_CD
            this.txtAccountName = data.AC_NM
            if (this.txtAccountPK == null) {
                return;
            }
            this.$refs.tabs.changeTabsDynamically(1);
            this.activeTab = 1;
            await this.$nextTick();
            setTimeout(() => {
                this.$refs.grid_sum.loadData();
            }, 500);
            // this.$refs.dailySlDialog.dialogIsShow = true
        },
        async On_Print() {
            if (this.$refs.tabs.getActiveTabIndex() == 1) {
                this.OnPrintTab2();
            } else if (this.$refs.tabs.getActiveTabIndex() == 0) {
                this.flag_rpt = true;
                var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
                const cbo_ReportExcel = await this._getCommonCode("ACRPT01", '');
                var report_info = cbo_ReportExcel.find(x => x.CODE == "6045030");
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_LANG: this.selectedLanguage,
                    P_FR_DT: this.from_date,
                    P_TO_DT: this.to_date,
                    P_STATUS: this.selectedStatus,
                    P_LEVEL: this.selectedLevel,
                    P_POSSUM: this.selectedAccountType,
                    P_ACCD: this.txtAccountCode,
                    P_ACGROUP: this.selectedAcntGroup,
                    P_CCY: this.selectedConvertCCY,
                    P_EX_RATE: this.txtConvertExRate,
                    P_BK_RATE: this.txtBookExRate,
                    P_UNIT: this.txtDivideUnit,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BOOK_CCY: this.txtBookCCY
                }];
                var file_nm = report_info.VAL1 + "_" + this.user.USER_ID + ".xlsx";
                var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;
                try {
                    const result = await this.$axios.$get(url_path, {
                        responseType: "blob",
                        params: {
                            para: param
                        }
                    });
                    if (result) {
                        this.flag_rpt = false;
                        this._ExcelSaveAs(result, file_nm);
                    } else {
                        this.flag_rpt = false;
                        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                    }
                } catch (e) {
                    this.showNotification("danger", e.message, "", 4000);
                }
            }
        },
        async OnPrintTab2() {
            this.flag_rpt = true;
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
            // console.log(this.reportTypeList);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);

            if (this.selectedReportType == "S38-DN2") {
                if (this.txtAccountCode == "") {
                    this.$refs.txtAccountCode.focus();
                    this.flag_rpt = false;
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_account_code"),
                        "",
                        5000
                    );
                    return;
                } else {
                    if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                        this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                        this.flag_rpt = false;
                        return;
                    }
                    var param = [{
                        P_RPT_ID: report_info.VAL1,
                        P_RPT_URL: report_info.VAL2,
                        P_RPT_FILE: report_info.VAL3,
                        P_COMP_ID: company_info.PARTNER_ID,
                        P_COMP_NM: company_info.TEXT,
                        P_COMP_TAX: company_info.TAX_CODE,
                        P_COMP_ADD: company_info.ADDR1,
                        P_COMPANY: this.selectedCompany,
                        P_ACC_PK: this.txtAccountPK,
                        P_FR_DATE: this.from_date,
                        P_FR_TO: this.to_date,
                        P_CCY: this.selectedCurrency,
                        P_STATUS: this.selectedStatus,
                        P_BOOK_CCY: this.txtBookCCY,
                        P_CIRCULARS: this.selectedCirculars,
                        P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                        P_OPTION: this.selectedOptionListGLDT,
                        P_POST_SUM: this.selectedPostSum,
                        P_AMT_TYPE: this.selectedAmtType,
                        P_LANG: this.selectedLanguage,
                        P_DATE_NOW: this.datetime,
                        P_TCO_BUSPLACE_PK: this.lstBizPlace,
                        P_BIZ_ID: BizPlace_info.NAME,
                        P_BIZ_NM: BizPlace_info.LOC_NM,
                        P_BIZ_TAX: BizPlace_info.TAX_CD,
                        P_BIZ_ADD: BizPlace_info.ADDR_NM1
                    }];
                    var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
                    var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

                    try {
                        const result = await this.$axios.$get(url_path, {
                            responseType: "blob",
                            params: {
                                para: param
                            }
                        });
                        if (result) {
                            this.flag_rpt = false;
                            this._ExcelSaveAs(result, file_nm);
                        } else {
                            this.flag_rpt = false;
                            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                        }
                    } catch (e) {
                        this.flag_rpt = false;
                        this.showNotification("danger", e.message, "", 4000);
                    }
                }
            } else if (this.selectedReportType == "S38-DN2.2") {
                if (this.txtAccountCode == "") {
                    this.flag_rpt = false;
                    this.$refs.txtAccountCode.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_account_code"),
                        "",
                        5000
                    );
                    return;
                } else {
                    if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                        var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                        this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                        this.flag_rpt = false;
                        return;
                    }
                    var param = [{
                        P_RPT_ID: report_info.VAL1,
                        P_RPT_URL: report_info.VAL2,
                        P_RPT_FILE: report_info.VAL3,
                        P_COMP_ID: company_info.PARTNER_ID,
                        P_COMP_NM: company_info.TEXT,
                        P_COMP_TAX: company_info.TAX_CODE,
                        P_COMP_ADD: company_info.ADDR1,
                        P_COMPANY: this.selectedCompany,
                        P_ACC_PK: this.txtAccountPK,
                        P_FR_DATE: this.from_date,
                        P_FR_TO: this.to_date,
                        P_CCY: this.selectedCurrency,
                        P_STATUS: this.selectedStatus,
                        P_BOOK_CCY: this.txtBookCCY,
                        P_CIRCULARS: this.selectedCirculars,
                        P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                        P_OPTION: this.selectedOptionListGLDT,
                        P_POST_SUM: this.selectedPostSum,
                        P_AMT_TYPE: this.selectedAmtType,
                        P_LANG: this.selectedLanguage,
                        P_DATE_NOW: this.datetime,
                        P_TCO_BUSPLACE_PK: this.lstBizPlace,
                        P_BIZ_ID: BizPlace_info.NAME,
                        P_BIZ_NM: BizPlace_info.LOC_NM,
                        P_BIZ_TAX: BizPlace_info.TAX_CD,
                        P_BIZ_ADD: BizPlace_info.ADDR_NM1
                    }];
                    var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
                    var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

                    try {
                        const result = await this.$axios.$get(url_path, {
                            responseType: "blob",
                            params: {
                                para: param
                            }
                        });
                        if (result) {
                            this.flag_rpt = false;
                            this._ExcelSaveAs(result, file_nm);
                        } else {
                            this.flag_rpt = false;
                            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                        }
                    } catch (e) {
                        this.flag_rpt = false;
                        this.showNotification("danger", e.message, "", 4000);
                    }
                }
            } else if (this.selectedReportType == "S38-DN") {
                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
                    this.$refs.alertDialog.showAlert("error", "Error", MSG_ERR);
                    this.flag_rpt = false;
                    return;
                }
                var param = [{
                    P_RPT_ID: report_info.VAL1,
                    P_RPT_URL: report_info.VAL2,
                    P_RPT_FILE: report_info.VAL3,
                    P_COMP_ID: company_info.PARTNER_ID,
                    P_COMP_NM: company_info.TEXT,
                    P_COMP_TAX: company_info.TAX_CODE,
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.txtAccountPK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_CCY: this.selectedCurrency,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCirculars,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_OPTION: this.selectedOptionListGLDT,
                    P_POST_SUM: this.selectedPostSum,
                    P_AMT_TYPE: this.selectedAmtType,
                    P_LANG: this.selectedLanguage,
                    P_DATE_NOW: this.datetime,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME,
                    P_BIZ_NM: BizPlace_info.LOC_NM,
                    P_BIZ_TAX: BizPlace_info.TAX_CD,
                    P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
                var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

                try {
                    const result = await this.$axios.$get(url_path, {
                        responseType: "blob",
                        params: {
                            para: param
                        }
                    });
                    if (result) {
                        this.flag_rpt = false;
                        this._ExcelSaveAs(result, file_nm);
                    } else {
                        this.flag_rpt = false;
                        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                    }
                } catch (e) {
                    this.flag_rpt = false;
                    this.showNotification("danger", e.message, "", 4000);
                }
            } else if (this.selectedReportType == "BIGEXCEL") {
                try {
                    this.flag_rpt = true;
                    const param = [this.selectedCompany,
                        this.txtAccountPK,
                        this.from_date,
                        this.to_date,
                        this.selectedStatus,
                        this.selectedCurrency,
                        this.txtVoucherNo,
                        this.txtSeq,
                        this.lstBizPlace,
                        this.selectedLanguage
                    ];
                    const result = await this.$axios.$get("dso/expbigexcel", {
                        responseType: "blob",
                        params: {
                            proc: "AC_RPT_6045025_bigexcel",
                            para: param
                        }
                    });
                    if (result) {
                        this.flag_rpt = false;
                        this._ExcelSaveAs(result, "report.xlsx");
                    } else {
                        this.flag_rpt = false;
                        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                    }
                } catch (e) {
                    this.flag_rpt = false;
                    this.showNotification("danger", e.message, "", 4000);
                }
            } else {
                //this.printTest();
                if (this.txtAccountCode == "") {
                    this.flag_rpt = false;
                    this.$refs.txtAccountCode.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_account_code"),
                        "",
                        5000
                    );
                    return;
                }

                if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                    var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK002";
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
                    P_COMP_ADD: company_info.ADDR1,
                    P_COMPANY: this.selectedCompany,
                    P_ACC_PK: this.txtAccountPK,
                    P_FR_DATE: this.from_date,
                    P_FR_TO: this.to_date,
                    P_CCY: this.selectedCurrency,
                    P_STATUS: this.selectedStatus,
                    P_BOOK_CCY: this.txtBookCCY,
                    P_CIRCULARS: this.selectedCirculars,
                    P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                    P_OPTION: this.selectedOptionListGLDT,
                    P_POST_SUM: this.selectedPostSum,
                    P_AMT_TYPE: this.selectedAmtType,
                    P_LANG: this.selectedLanguage,
                    P_DATE_NOW: this.datetime,
                    P_ENCLOSE: this.l_enclone,
                    P_VOUCHER_NO: this.txtVoucherNo,
                    P_SEQ: this.txtSeq,
                    P_TCO_BUSPLACE_PK: this.lstBizPlace,
                    P_BIZ_ID: BizPlace_info.NAME,
                    P_BIZ_NM: BizPlace_info.LOC_NM,
                    P_BIZ_TAX: BizPlace_info.TAX_CD,
                    P_BIZ_ADD: BizPlace_info.ADDR_NM1
                }];
                var file_nm = report_info.VAL1 + "_" + report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
                var url_path = "/report/" + report_info.VAL1 + "/" + report_info.VAL3;

                try {
                    const result = await this.$axios.$get(url_path, {
                        responseType: "blob",
                        params: {
                            para: param
                        }
                    });
                    if (result) {
                        this.flag_rpt = false;
                        this._ExcelSaveAs(result, file_nm);
                    } else {
                        this.flag_rpt = false;
                        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
                    }
                } catch (e) {
                    this.flag_rpt = false;
                    this.showNotification("danger", e.message, "", 4000);
                }
                return;

            }

        },
        async onAfterLoadTab2() {
            this.open_bal1 = this.$refs.grid_sum.getDataSource()[0].OPEN_BAL1;
            this.open_bal_tr1 = this.$refs.grid_sum.getDataSource()[0].OPEN_BAL_TR1;
            await this.$nextTick();
            this.$refs.grid_data.loadData();
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.PK
                //this.seqArray = this.dataList.map(x => x.PK) 
                this.seqArray = this.$refs.grid_data.getData().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async tabChanged(val) {
            //console.log('[vng-154/dvg] > file: 6045030.vue:1497 > tabChanged > val:', val);
            this.activeTab = val;
            this.onSetAcc(val);
            // console.log('[vng-154/dvg] > file: 6045030.vue:1493 > tabChanged > this.activeTab:', this.activeTab); 
        },
        onSetAcc(val) {
            if (Number(val) == 0) {
                this.txtAccountCode = "";
                this.txtAccountName = "";
                this.txtAccountPK   = "";
            } 
        }
    }
};
</script>

<style>
.sum1 {
    background-color: #f8ed52 !important;
}

.sum2 {
    background-color: #52f8ea70 !important;
}

.sum3 {
    background-color: #7AA0FF !important;
}

.sum4 {
    background-color: #ff7a908e !important;
}
</style>
