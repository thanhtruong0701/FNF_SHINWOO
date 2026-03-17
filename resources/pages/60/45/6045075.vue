<template>
<v-container fluid class="px-0 pt-0">
    <v-row justify="space-between" no-gutters>
        <v-col cols="12">
            <v-card>
                <v-row dense>
                    <v-spacer></v-spacer>
                    <div class="d-flex justify-end">
                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search" :disabled="isProcessing" />
                        <BaseButton icon_type="excel" :btn_text="$t('excel')" @onclick="OnPrint" :disabled="isProcessing" />
                    </div>
                </v-row>
                <v-row dense>
                    <v-col cols="2">
                        <BaseSelect :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany()" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('biz_center')" v-model="selBizCenter" :lstData="cboBizCenter" item-text="NAME" item-value="PK" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect mandatory :label="$t('statement_type')" v-model="selectedStatementType" :lstData="statementTypeList" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2">
                        <BaseSelect :label="$t('display_type')" v-model="selectedDisplayType" :lstData="displayTypeList" item-text="NAME" item-value="CODE" />
                    </v-col>
                </v-row>
                <v-row dense>
                    <v-col cols="1">
                        <BaseSelect :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="2" v-show="dateType==''">
                        <!--show month-->
                        <BaseSelect :label="$t('period_type')" v-model="selectedPeriodType" :lstData="periodTypeList" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1" v-show="dateType=='year'">
                        <!--show year-->
                        <BaseSelect :label="$t('period_type')" v-model="selectedPeriodType" :lstData="periodTypeList" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col cols="1" v-show="dateType=='year'">
                        <BaseDatePicker year :label="$t('year')" v-model="year" default />
                    </v-col>
                    <v-col cols="1" v-show="dateType=='year'">
                        <BaseDatePicker month :label="$t('month_from')" v-model="monthFrom" start />
                    </v-col>
                    <v-col cols="1">
                        <BaseDatePicker month :label="$t('month_to')" v-model="monthTo" end />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('book_ccy')" v-model="txtBookCCY" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('book_exrate')" v-model="txtBookExRate" />
                    </v-col>
                    <v-col cols="1">
                        <BaseSelect :label="$t('convert_ccy')" v-model="selectedConvertCCY" :lstData="convertCCYList" item-text="CODE" item-value="CODE" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('exchange_rate')" v-model="txtConvertExRate" />
                    </v-col>
                    <v-col cols="1">
                        <BaseInput :label="$t('divide_unit')" v-model="txtDivideUnit" />
                    </v-col>
                </v-row> 
            </v-card>
            <!-- Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-card tile v-resize="onResize">
                        <DataGridView ref="grid_data" :header="grdHeader" sel_procedure="AC_SEL_6045075_EXPENSE_INQ" select_mode="Single" :filter_paras="[
                                    selectedCompany, monthTo, selectedStatus, selectedStatementType, txtBookExRate, txtConvertExRate, txtDivideUnit, lstBizPlace, selBizCenter
                                ]" :is_allow_paste="false" :max_height="limitHeight" @cellClick="On_POPUP" @cellDblClick="On_POPUP" @onRowPrepared="onRowPrepared" :filterRow="true" />
                    </v-card>
                </v-col>
            </v-row> 
        </v-col>
    </v-row>
    <!-- Pop Up -->
    <v-dialog v-model="dlg_View" width="1200">
        <v-card-title class="headline primary-gradient white--text py-2">
            <span>{{ $t("expense_inquiry_pl_detail") }}</span>
            <v-spacer></v-spacer>
            <v-icon dark @click="dlg_View = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card class="pl-5 pr-5">
            <v-row>
                <v-col cols="12">
                    <DataGridView ref="grid_pop_detail" :filterRow="true" :auto_load="false" :max_height="limitHeightPopUp" :header="[
                                    { dataField: 'OPERATOR_', caption: this.$t('operator'), allowEditing: false, fixed:true },
                                    { dataField: 'PK', caption: this.$t('seq'), allowEditing: false, fixed:true },
                                    { dataField: 'TR_DATE', caption: this.$t('date'), allowEditing: false, fixed:true },
                                    { dataField: 'AC_CD', caption: this.$t('acc_code'), allowEditing: false, fixed:true },
                                    { dataField: 'AC_NM', caption: this.$t('acc_name'), allowEditing: false},
                                    { dataField: 'PL_CDNM', caption: this.$t('pl_info'), allowEditing: false, fixed:true }, 
                                    { dataField: 'TR_BOOKAMT', caption: this.$t('book amount'), dataType: 'number', formatFloat: 2, summaryType:'sum'},
                                    { dataField: 'REMARK', caption: this.$t('remark'), allowEditing: false },
                                    { dataField: 'REMARK2', caption: this.$t('remark2'), allowEditing: false },
                                    { dataField: 'CRT_BY', caption: this.$t('crt_by'), allowEditing: false }
                            ]" select_mode="Single" sel_procedure="AC_SEL_6045075_POPUP" upd_procedure="" @cellDblClick="selectInquiryRow" :filter_paras="[
                                selectedCompany, vl, selectedStatus, txtBookExRate, txtConvertExRate, txtDivideUnit, rowsSelected, lstBizPlace, selBizCenter
                            ]" />
                </v-col>
            </v-row>
        </v-card>
    </v-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount"></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
import moment from "moment";
export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        DateControl: () => import("@/components/control/DateControl"),

    },
    data: () => ({
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        companyList: [],
        selectedDisplayType: "Y",
        selectedStatementType: "",
        selectedStatus: "2", //confirm
        selectedLanguage: "ENG",
        statementTypeList: [],
        displayTypeList: [],
        languageList: [],
        txtDivideUnit: 1,
        dataList: [],
        txtConvertExRate: "",
        txtBookExRate: "",
        selectedConvertCCY: "USD",
        txtBookCCY: "",
        convertCCYList: [],
        defaultHeaders: [],
        monthFrom: "01" + "-" + new Date().toISOString().substr(0, 5).replace("-", ""),
        monthTo: new Date().toISOString().substr(0, 7).replace("-", ""),
        multiSelectMode: false,
        precision: 0,
        dlg_View: false,
        dxg_grid: [],
        rowsSelected: [],
        seqArray: [],
        currentSeq: null,
        statusList: [],
        selectedStatementType_NM: "",
        year: "",
        datetime: "",
        selectedPeriodType: "Y",
        dateType: "year",
        bizPlaceList: [],
        lstBizPlace: "",

        yyyy: "",
        mm: "",
        vl: "",
        cboBizCenter: [],
        selBizCenter: "",
    }),
    watch: {
        _language(val) {
            this.selectedLanguage = val
        },
        selectedStatementType(val) {
            // this.search();
            this.statementTypeList.forEach(e => {
                if (e.CODE == val) {
                    this.selectedStatementType_NM = e.NAME;
                }
            });
            if (val == '19' && this.lstBizPlace == '138') {
                this.OnLoad();
            } else if (val != '19' || this.lstBizPlace != '138') {
                this.selectedDisplayType = "Y";
            }
        },
        selectedStatus() {
            this.search();
        },
        monthTo(val) {
            var l_ccy = this.selectedConvertCCY;
            this.getExchangeRate(val, this.selectedCompany, l_ccy);
        },
        year(val) {
            this.monthFrom = val + "01";
            this.monthTo = val + "12";
        },
        selectedCompany(val) {
            // if(val == 0 && this.selectedStatementType == '19')
            // {
            //   this.OnLoad();
            // }
        },
        selectedDisplayType(val) {
            // if (val == "CD") {
            //     this.$refs.grid_data_cons.reRender();
            // } else {
            this.$refs.grid_data.reRender();
            // }
        },
        selectedConvertCCY(val) {
            this.datetime = moment().format("YYYYMMDD") // Date.now();
            this.getExchangeRate(this.monthTo, this.selectedCompany, val);
        },
        selectedPeriodType(val) {
            if (val == "M") {
                this.display = true;
                this.monthTo = moment().format("YYYYMM")
                this.monthFrom = moment().format("YYYYMM")
                this.dateType = "";
            } else {
                this.display = true;
                this.dateType = "year";
            }
        },
        lstBizPlace(val) {
            if (val == 138 && this.selectedStatementType == '19') {
                this.OnLoad();
            } else if (val != '138' || this.lstBizPlace != '19') {
                this.selectedDisplayType = "Y";
            }
        }
    },
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        const self = this;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["ACBG0020", "EACAB066", "COAB0070", "ACAB0110", "ACBG0040"],
            this.selectedCompany
        );
        //this.statementTypeList = commoncode[0];
        //var copy_statement =   commoncode[0];
        //copy_statement = copy_statement.filter(x => x.CODE.substring(0, 1) == 1);
        //this.statementTypeList = copy_statement;

        const copy_statement = await this._getCommonCode('ACBG0020', '');
        this.statementTypeList = [...copy_statement.filter(x => x.CODE.substring(0, 1) == 1)];
        if (this.statementTypeList.length > 0) {
            this.statementTypeList.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.selectedStatementType = e.CODE;
                }
            });
        }

        //this.displayTypeList = commoncode[1];
        const result_displayTypeList = await this._getCommonCode('EACAB066', '');
        this.displayTypeList = result_displayTypeList;
        //this.languageList = commoncode[2];
        const result_Lang = await this._getCommonCode('COAB0070', '');
        this.languageList = result_Lang;
        this.selectedLanguage = this.curLang.CODE;
        this.convertCCYList = commoncode[3];
        const result = commoncode[4];
        result.forEach(e => {
            if (e.DEF_YN == "Y") {
                self.txtBookCCY = e.CODE;
                self.precision = e.VAL3;
                self.selectedConvertCCY = e.CODE;
            }
        });
        this.txtBookExRate = await this._getExchangeRate(
            this.to_date,
            this.selectedCompany,
            this.txtBookCCY
        );
        this.getExchangeRate(
            this.monthTo,
            this.selectedCompany,
            this.selectedConvertCCY

        );
        const result_status = await this._getCommonCode('ACBG0010', this.selectedCompany);
        this.statusList = [...result_status.filter(x => x.VAL1 == 'Y')];

        const dso_bizplace_list = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_V2',
            para: [this.selectedCompany, this.user.PK]
        }
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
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
            return this.windowHeight - 220;
        },
        limitHeightPopUp() {
            return this.windowHeight - 220;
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
                }
            ];
        },
        periodTypeList() {
            return [{
                    CODE: "M",
                    NAME: this.$t("month")
                },
                {
                    CODE: "Y",
                    NAME: this.$t("year")
                }
            ];
        },
        /* statusList() {
           return [
             { CODE: "0", NAME: this.$t("approved") },
             { CODE: "2", NAME: this.$t("confirmed") }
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
                    TEXT: this.$t("select_all")
                }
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
                }
            ];
        },
        grdHeader() {
            let head1 = [];
            self = this;
            if (this.selectedLanguage == "ENG") {
                head1 = [{
                    dataField: "PRN_ACNM",
                    caption: this.$t("item_eng"),
                    width: "100"
                }];
            } else if (this.selectedLanguage == "VIE") {
                head1 = [{
                    dataField: "PRN_LACNM",
                    caption: this.$t("item_local"),
                    width: "100"
                }];
            } else if (this.selectedLanguage == "KOR") {
                head1 = [{
                    dataField: "PRN_KACNM",
                    caption: this.$t("item_kor"),
                    width: "100"
                }];
            } else if (this.selectedLanguage == "KOR-VIE") {
                head1 = [{
                        dataField: "PRN_KACNM",
                        caption: this.$t("item_kor"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("item_local"),
                        width: "100"
                    }
                ];
            } else if (this.selectedLanguage == "ENG-VIE") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("item_eng"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("item_local"),
                        width: "100"
                    }
                ];
            } else if (this.selectedLanguage == "ENG-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("item_eng"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("item_kor"),
                        width: "100"
                    }
                ];
            } else if (this.selectedLanguage == "ENG-VIE-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("item_eng"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("item_local"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("item_kor"),
                        width: "100"
                    }
                ];
            }
            let head2 = [];
            //from Jan to Dec
            if (this.selectedDisplayType == "Y") {
                head2 = [{
                        dataField: "ACCU",
                        caption: this.$t("accu"),
                        dataType: "number",
                        formatFloat: 0,
                        width: "100"
                    },
                    {
                        dataField: "JAN",
                        caption: this.$t("jan"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "FEB",
                        caption: this.$t("feb"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "MAR",
                        caption: this.$t("mar"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "APR",
                        caption: this.$t("apr"),
                        dataType: "number",
                        formatFloat: 0,
                        width: "100"
                    },
                    {
                        dataField: "MAY",
                        caption: this.$t("may"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "JUN",
                        caption: this.$t("jun"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "JUL",
                        caption: this.$t("jul"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "AUG",
                        caption: this.$t("aug"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "SEP",
                        caption: this.$t("sep"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "OCT",
                        caption: this.$t("oct"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "NOV",
                        caption: this.$t("nov"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "DEC",
                        caption: this.$t("dec"),
                        dataType: "number",
                        formatFloat: 0,
                    }
                ];
            } else if (this.selectedDisplayType == "YP") {
                //from Dec to Jan
                head2 = [{
                        dataField: "ACCU",
                        caption: this.$t("accu"),
                        dataType: "number",
                        formatFloat: 0,
                        width: "100"
                    },
                    {
                        dataField: "DEC",
                        caption: this.$t("dec"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "NOV",
                        caption: this.$t("nov"),
                        dataType: "number",
                        formatFloat: 0,
                    },

                    {
                        dataField: "OCT",
                        caption: this.$t("oct"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "SEP",
                        caption: this.$t("sep"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "AUG",
                        caption: this.$t("aug"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "JUL",
                        caption: this.$t("jul"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "JUN",
                        caption: this.$t("jun"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "MAY",
                        caption: this.$t("may"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "APR",
                        caption: this.$t("apr"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "MAR",
                        caption: this.$t("mar"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "FEB",
                        caption: this.$t("feb"),
                        dataType: "number",
                        formatFloat: 0,
                    },
                    {
                        dataField: "JAN",
                        caption: this.$t("jan"),
                        dataType: "number",
                        formatFloat: 0,
                    }
                ];
            }
            return head1.concat(head2);
        },
        grdHeader_CD() {
            let head1 = [];
            self = this;
            if (this.selectedLanguage == "ENG") {
                head1 = [{
                    dataField: "PRN_ACNM",
                    caption: this.$t("item_eng"),
                    width: "100"
                }];
            } else if (this.selectedLanguage == "VIE") {
                head1 = [{
                    dataField: "PRN_LACNM",
                    caption: this.$t("item_local"),
                    width: "100"
                }];
            } else if (this.selectedLanguage == "KOR") {
                head1 = [{
                    dataField: "PRN_KACNM",
                    caption: this.$t("item_kor"),
                    width: "100"
                }];
            } else if (this.selectedLanguage == "KOR-VIE") {
                head1 = [{
                        dataField: "PRN_KACNM",
                        caption: this.$t("item_kor"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("item_local"),
                        width: "100"
                    }
                ];
            } else if (this.selectedLanguage == "ENG-VIE") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("item_eng"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("item_local"),
                        width: "100"
                    }
                ];
            } else if (this.selectedLanguage == "ENG-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("item_eng"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("item_kor"),
                        width: "100"
                    }
                ];
            } else if (this.selectedLanguage == "ENG-VIE-KOR") {
                head1 = [{
                        dataField: "PRN_ACNM",
                        caption: this.$t("item_eng"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_LACNM",
                        caption: this.$t("item_local"),
                        width: "100"
                    },
                    {
                        dataField: "PRN_KACNM",
                        caption: this.$t("item_kor"),
                        width: "100"
                    }
                ];
            }
            let head2 = [];
            //from Jan to Dec
            head2 = [{
                    dataField: "ACCU",
                    caption: this.$t("accu"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "JAN",
                    caption: this.$t("300101"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "FEB",
                    caption: this.$t("300102"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "MAR",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "APR",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "MAY",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "JUN",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "JUL",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "AUG",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "SEP",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "OCT",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "NOV",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                },
                {
                    dataField: "DEC",
                    caption: this.$t("empty"),
                    dataType: "number",
                    formatFloat: 0,
                    width: "100"
                }
            ];

            return head1.concat(head2);
        }
    },
    methods: {
        async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
            this.txtConvertExRate = await this._getExchangeRate(
                p_date,
                p_tco_company_pk,
                p_ccy,
                'month'
            );
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                if (e.data.FONT_STYPE == "B") {
                    e.rowElement.style.fontWeight = "bold";
                }
                e.rowElement.style.backgroundColor = e.data.PRN_COLOR;
            }
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_NM;
        },
        /************Total************************/
        summaryBKAmt_footer({
            value
        }) {
            return `${this.$t('total_amount')} : ${parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
        },
        /************POP UP************************/
        On_POPUP(e) {
            console.log(e);
            if (e.data != 'PRN_ACNM' || e.data != 'PRN_KACNM' || e.data != 'PRN_LACNM' || e.data != 'AC_CD') {
                console.log('testttttttttttt');
                this.dlg_View = true;
                this.DXG_GridData_POP(e);
            }
            // if(e.columnIndex >= 2 )
            // {
            //     this.dlg_View = true;
            //     this.DXG_GridData_POP(e);
            // }
        },
        OnLoad() {
            this.selectedPeriodType = "M";
            this.dateType = "";
            this.monthTo = moment().format("YYYYMM")
            var l_ccy = "KRW";
            this.selectedConvertCCY = l_ccy;
            this.getExchangeRate(this.monthTo, this.selectedCompany, l_ccy);
            this.selectedDisplayType = "CD";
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
        async DXG_GridData_POP(e) {
            var colum = e.column.dataField;
            this.rowsSelected = e.data.PK;
            console.log(this.rowsSelected);
            //  if (this.selectedDisplayType == "Y") {
            if (colum == 'ACCU') {
                this.mm = "";
            } else if (colum == 'JAN') {
                this.mm = "01";
            } else if (colum == 'FEB') {
                this.mm = "02";
            } else if (colum == 'MAR') {
                this.mm = "03";
            } else if (colum == 'APR') {
                this.mm = "04";
            } else if (colum == 'MAY') {
                this.mm = "05";
            } else if (colum == 'JUN') {
                this.mm = "06";
            } else if (colum == 'JUL') {
                this.mm = "07";
            } else if (colum == 'AUG') {
                this.mm = "08";
            } else if (colum == 'SEP') {
                this.mm = "09";
            } else if (colum == 'OCT') {
                this.mm = "10";
            } else if (colum == 'NOV') {
                this.mm = "11";
            } else if (colum == 'DEC') {
                this.mm = "12";
            }
            /* }
             else{
                if(e.columnIndex == 2){
                   mm = "12";
                 }
                 else if(e.columnIndex == 3){
                   mm = "11";
                 }
                 else if(e.columnIndex == 4){
                   mm = "10";
                 }
                 else if(e.columnIndex == 5){
                   mm = "09";
                 }
                 else if(e.columnIndex == 6){
                   mm = "08";
                 }
                 else if(e.columnIndex == 7){
                   mm = "07";
                 }
                 else if(e.columnIndex == 8){
                   mm = "06";
                 }
                 else if(e.columnIndex == 9){
                   mm = "05";
                 }
                 else if(e.columnIndex == 10){
                   mm = "04";
                 }
                 else if(e.columnIndex == 11){
                   mm = "03";
                 }
                 else if(e.columnIndex == 12){
                   mm = "02";
                 }
                 else if(e.columnIndex == 13){
                   mm = "01";
                 }
             }*/
            this.yyyy = this.monthTo.substr(0, 4);
            this.vl = this.yyyy + this.mm;

            setTimeout(() => {
                this.$refs.grid_pop_detail.loadData();
                // console.log(this.$refs.gridPopUp);
            }, 10);
            // alert(vl); 

            // const dso = { type: 'grid', 
            //               selpro: "AC_SEL_6045080_POPUP",
            //               para: [this.selectedCompany, vl, this.selectedStatus, this.txtConvertExRate, this.txtBookExRate, this.txtDivideUnit, this.rowsSelected, this.lstBizPlace]
            //             }
            // this.dxg_grid = await this._dsoCall(dso, 'select', false) 
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.PK
                this.seqArray = this.dxg_grid.map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY_ALL",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.companyList = result;
            } else {
                this.companyList = [];
            }
        },
        async search() {
            if (this.selectedDisplayType === 'CD') {
                if (!this.selectedStatementType) {
                    this.$refs.lstStatementType.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_statement_type"),
                        "",
                        3000
                    );
                }
                // this.$refs.grid_data_cons.loadData();
                // const dso = {
                //   type: "grid",
                //   selpro: "AC_RPT_6045080_CONSOLIDATE",
                //   para: [
                //     this.selectedCompany,
                //     this.monthTo,
                //     this.selectedStatus,
                //     this.selectedStatementType,
                //     this.txtConvertExRate,
                //     this.txtBookExRate,
                //     this.txtDivideUnit,
                //     this.lstBizPlace
                //   ]
                // };
                // const result = await this._dsoCall(dso, "select", false);
                // if (result) {
                //   this.dataList = result;
                // } else {
                //   this.dataList = [];
                // }
            } else {
                if (!this.selectedStatementType) {
                    this.$refs.lstStatementType.focus();
                    return this.showNotification(
                        "warning",
                        this.$t("please_select_statement_type"),
                        "",
                        3000
                    );
                }
                this.$refs.grid_data.loadData();
                // const dso = {
                //   type: "grid",
                //   selpro: "ac_sel_6045080_expense_inq",
                //   para: [
                //     this.selectedCompany,
                //     this.monthTo,
                //     this.selectedStatus,
                //     this.selectedStatementType,
                //     this.txtConvertExRate,
                //     this.txtBookExRate,
                //     this.txtDivideUnit,
                //     this.lstBizPlace
                //   ]
                // };
                //   const result = await this._dsoCall(dso, "select", false);
                //   if (result) {
                //     this.dataList = result;
                //   } else {
                //     this.dataList = [];
                //   }
            }
        },
        async OnPrint() {
            var report_info = this.displayTypeList.find(x => x.CODE == this.selectedDisplayType);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACAB066";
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
                P_MONTH_FR: this.monthFrom,
                P_MONTH_TO: this.monthTo,
                P_STATUS: this.selectedStatus,
                P_STATEMENT_TYPE: this.selectedStatementType,
                P_CONVER_EXRATE: this.txtConvertExRate,
                P_BOOK_EXRATE: this.txtBookExRate,
                P_DIVIDE_UNIT: this.txtDivideUnit,
                P_LANG: this.selectedLanguage,
                P_BOOK_CCY: this.txtBookCCY,
                P_STATEMENT_NM: this.selectedStatementType_NM,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1
            }];
            console.log(param);
            var file_nm = report_info.VAL1 + "_" + report_info.NAME + "_" + this.user.USER_ID + ".xlsx";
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
    }
};
</script>
