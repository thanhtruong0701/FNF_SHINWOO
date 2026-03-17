<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense class="pa-1">
        <v-col cols="12">
            <v-card>
                <v-row dense class="pa-1">
                    <v-spacer />
                    <div class='d-flex'>
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="On_Print" />
                    </div>
                </v-row>
                <v-row dense class="pt-1 pl-1 pr-1">
                    <v-col cols="3">
                        <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany" acntoutline />
                    </v-col>
                    <!-- Circulars -->
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" acntoutline />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_center')" v-model="selBizCenter" :lstData="cboBizCenter" item-text="NAME" item-value="PK" />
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
                    <v-col cols="2">
                        <BaseInput :label="$t('account_code')" v-model="txtAccountName" acntoutline @dblClick="openAccountDialog" @keyPressEnter="search">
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
                    <v-col cols="2">
                        <BaseSelect :label="$t('form_type')" v-model="selectedFormType" :lstData="formTypeList" item-text="NAME" item-value="CODE" acntoutline />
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
                    <v-col cols="2">
                        <BaseSelect :label="$t('close_yn')" v-model="selectedCloseYN" :lstData="closeYNList" item-text="NAME" item-value="CODE" :text_all="$t('select_all')" />
                    </v-col>
                </v-row>

            </v-card>
        </v-col>
    </v-row>
    <!-- Table -->
    <v-row dense class="pa-1">
        <v-col cols="12">
            <DataGridView ref="grdData" :header="grdHeader" sel_procedure="AC_SEL_6045125_DETAIL" select_mode="Multiple" :filter_paras="[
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
                      this.lstBizPlace,
                      this.selectedFormType,
                      this.selectedCloseYN,
                      this.selBizCenter
                    ]" :max_height="limitHeight-50" @cellDblClick="onRowDblClick" @onRowPrepared="onRowPrepared" />
        </v-col>
    </v-row>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="selectedAccountType"></account-dialog>
    <daily-sl-dialog ref="dailySlDialog" :companyPK="selectedCompany" :accountItem="accountItem" :fromDate="from_date" :toDate="to_date" :status="selectedStatus" ccy="" :bizPlace="lstBizPlace" :bizCenter="selBizCenter"></daily-sl-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        DailySlDialog: () => import("@/components/dialog/DailySlDialog")
    },
    data: () => ({
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        companyList: [],
        selectedLevel: "%",
        selectedAcntGroup: "ALL",
        selectedStatus: "2", //confirm
        selectedAmtType: "2",
        selectedLanguage: "ENG",
        selectedCloseYN: "",
        closeYNList: [],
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
        selectedFormType: "",
        formTypeList: [],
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
        cboBizCenter: [],
        selBizCenter: "",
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
        txtAccountName(val) {
            this.txtAccountCode = val;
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
    },
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        const seft = this;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["ACAB0020", "EACBK020", "COAB0070", "ACAB0110", "ACBG0040", "EACBK056", "ACBG0020"],
            this.selectedCompany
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
        // commoncode ACBG0020
        var copy_formType = [...commoncode[6]];
        var copy_formType1 = [];
        copy_formType.forEach(x => {
            let copy_formType_VAL2 = x.VAL2+" "+"z";
                if (copy_formType_VAL2.search("6045125") > -1) {
                    copy_formType1.push(x); 
                }  
        });
        this.formTypeList = copy_formType1.sort(function (a, b) {
                return a.ORD - b.ORD;
            });
        if (this.formTypeList.length > 0) {
            this.selectedFormType = this.formTypeList[0].CODE;
        }

        const result_closeYNList = await this._getCommonCode('ACJS0240', '');
        this.closeYNList = result_closeYNList;

        //this.formTypeList = commoncode[6];
        //this.selectedFormType = this.formTypeList[0].CODE;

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

        const dsoBizCenter = {
            type: 'list',
            selpro: 'AC_SEL_BIZ_BY_COMPANY',
            para: [this.selectedCompany]
        };
        this.cboBizCenter = await this._dsoCall(dsoBizCenter, 'select', false);
        if (this.cboBizCenter.length > 0) {
            this.selBizCenter = this.cboBizCenter[0].PK;
        }
    },
    computed: {
        limitHeight() {
            return Math.floor(this.formContainerHeight * 0.8);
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
                },
                {
                    dataField: "OPEN_CR",
                    caption: this.$t("open_cr"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                },
                {
                    dataField: "DR_SUM",
                    caption: this.$t("dr_sum"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                },
                {
                    dataField: "CR_SUM",
                    caption: this.$t("cr_sum"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                },
                {
                    dataField: "END_DR",
                    caption: this.$t("end_dr"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                },
                {
                    dataField: "END_CR",
                    caption: this.$t("end_cr"),
                    dataType: "number",
                    formatFloat: this.txtBookCCY == 'VND' ? 0 : 2,
                },
            ];

            return head1.concat(head2);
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
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_CD + ' - ' + item.AC_NM;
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
            } else {
                this.companyList = [];
            }
        },
        async search() {
            this.$refs.grdData.loadData();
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
            const dsoBizCenter = {
                type: 'list',
                selpro: 'AC_SEL_BIZ_BY_COMPANY',
                para: [this.selectedCompany]
            };
            this.cboBizCenter = await this._dsoCall(dsoBizCenter, 'select', false);
            if (this.cboBizCenter.length > 0) {
                this.selBizCenter = this.cboBizCenter[0].PK;
            }
        },
        onRowDblClick({
            data
        }) {
            this.accountItem = {
                PK: data.TAC_ABACCTCODE_PK,
                CODE: data.AC_CD,
                NAME: data.AC_NM
            }
            this.$refs.dailySlDialog.dialogIsShow = true
        },
        async On_Print() {
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            const cbo_ReportExcel = await this._getCommonCode("ACRPT01", '');
            var report_info = cbo_ReportExcel.find(x => x.CODE == "6045120");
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
                P_FORM_TYPE: this.selectedFormType,
                P_CLOSE_YN: this.selectedCloseYN,
                P_FORM_NO: "6045125",
                P_BIZ_CENTER: this.selBizCenter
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
