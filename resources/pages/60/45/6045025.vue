<template>
<v-container fluid class="px-0 pt-0">
    <v-row>
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense>
                        <v-col cols="3">
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('currency')" v-model="selectedCurrency" :lstData="currencyList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('inquiry_type')" v-model="selectedInquiryType" :lstData="inquiryTypeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <!-- Acc Code -->
                        <v-col cols="3">
                            <BaseInput outlined ref="txtAccountCode" :label="$t('acc_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccCD_NM" @dblClick="openAccountDialog" @keyPressEnter="search">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openAccountDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('show_account', 'common') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="txtAccCD_NM= '', txtAccountPK = '', txtAccountCode = '', txtAccountName = '' ">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset', 'common') }}</span>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <!-- month -->
                        <v-col cols="1" v-show="dateType=='month'">
                            <BaseDatePicker outlined :label="$t('month')" v-model="month" month default />
                        </v-col>
                        <v-col cols="2" v-show="dateType=='month'">
                            <BaseDatePicker outlined :label="$t('from_date')" v-model="from_date" start />
                        </v-col>
                        <v-col cols="2" v-show="dateType=='month'">
                            <BaseDatePicker outlined :label="$t('to')" v-model="to_date" default />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('report_option')" v-model="selectedReportOption" :lstData="reportOptionList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="3">
                            <BaseSelect outlined :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="3">
                            <BaseSelect outlined :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('circulars')" v-model="selectedCirculars" :lstData="circularsList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseInput outlined :label="$t('voucher_no')" v-model="txtVoucherNo" @keyPressEnter="search" />
                        </v-col>
                        <v-col cols="1">
                            <BaseInput outlined :label="$t('seq')" v-model="txtSeq" @keyPressEnter="search" />
                        </v-col>
                        <v-col cols="2">
                            <div class="d-flex justify-end">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing || this.flag_rpt==true" @onclick="OnPrint" />
                            </div>
                        </v-col>
                    </v-row>
                    <!-- Table -->
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'voucher'">
                            <v-card tile v-resize="onResize">
                                <BaseGridView ref="grid_data" :header="head_Voucher" sel_procedure="ac_sel_6045025_voucher_nocache" select_mode="Single" :filter_paras="[
                                    this.selectedCompany,
                                    this.txtAccountPK,
                                    this.from_date,
                                    this.to_date,
                                    this.selectedStatus,
                                    this.selectedCurrency,
                                    this.open_bal1,
                                    this.open_bal_tr1,
                                    this.txtVoucherNo,
                                    this.txtSeq,
                                    this.lstBizPlace
                                    ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="selectInquiryRow" :filterRow="true" />
                            </v-card>
                        </v-col>
                    </v-row>
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'date'">
                            <v-card tile v-resize="onResize">
                                <BaseGridView ref="grid_data_date" :header="head_Date" sel_procedure="ac_sel_6045025_date_nocache" select_mode="Single" :filter_paras="[
                                    this.selectedCompany,
                                    this.txtAccountPK,
                                    this.from_date,
                                    this.to_date,
                                    this.selectedStatus,
                                    this.selectedCurrency,
                                    this.open_bal1,
                                    this.lstBizPlace
                                    ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="selectInquiryRow" :filterRow="true" />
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
                                    this.selectedCurrency,
                                    this.lstBizPlace
                                ]" :is_allow_paste="false" :max_height="limitHeight/2 - 150" @setDataSource="onAfterLoad" />
                                <!-- <DxDataGrid column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataSumList" :height="100" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :columns="defaultHeaderSum" :onRowPrepared="onRowPrepared">
                                    <DxPaging :page-size="dataSumList.length" />
                                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                                    <DxSelection mode="single" v-if="!multiSelectMode" />
                                </DxDataGrid> -->
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>

    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="sel_SumPos"></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <alert-dialog ref="alertDialog"></alert-dialog>
    <GwLoading :visible="flag_rpt" />
</v-container>
</template>

<script>
import moment from "moment";

export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog"),
    },
    data: () => ({
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        txtAccountPK: "",
        txtAccCD_NM: "",
        companyList: [],
        selectedCurrency: "ALL",
        selectedReportType: "", //the same as on form
        selectedStatus: "2", //confirm
        selectedAmtType: "book",
        selectedLanguage: "ENG",
        selectedCirculars: "200",
        currencyList: [],
        reportTypeList: [],
        languageList: [],
        txtSeq: "",
        multiSelectMode: false,
        dataList: [],
        dataSumList: [],
        txtVoucherNo: "",
        circularsList: [],
        reportOptionList: [],
        selectedReportOption: "DRCR",
        selectedInquiryType: "voucher",
        from_date: new Date().toISOString().substr(0, 10),
        to_date: new Date().toISOString().substr(0, 10),
        month: "",
        dateType: "month",
        statusList: [],
        seqArray: [],
        currentSeq: null,
        txtBookCCY: "",
        selectedPrintVoucherNo: "2",
        selectedOptionListGLDT: "ALL",
        selectedPostSum: "Y",
        datetime: "",
        open_bal1: "",
        open_bal_tr1: "",
        bizPlaceList: [],
        lstBizPlace: "",
        sel_SumPos: "%",
        flag_rpt: false,
        l_decimal_after_point: 0,
        head_Voucher: [],
        head_Date: [],
        head_Sum: [],

    }),

    watch: {
        _language(val) {
            this.selectedLanguage = val
        },
        // selectedAmtType() {
        //     //this.search();
        //     this.$refs.grid_data.reRender();
        //     this.$refs.grid_data_date.reRender();
        // },
        month(val) {
            if (val) {
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
        /*selectedCurrency() {
          this.search();
        },
        selectedReportType() {
          this.search();
        },
        selectedStatus() {
          this.search();
        },*/

        selectedAmtType(val) {
            if (val) {
                this.headers_voucher();
                this.headers_date();
                this.defaultHeaderSum();
            }
        }

    },
    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["EACAB021", "ACAB0110", "EACBK002", "COAB0070", "AC150001", "ACBG0040", "EACBK002"],
            this.selectedCompany
        );
        // sel no fl company
        // report Option List
        const result_reportOption = await this._getCommonCode('EACAB021', '');
        this.reportOptionList = result_reportOption;
        // Report Type 
        const result_reportType = await this._getCommonCode('EACBK002', '');
        this.reportTypeList = result_reportType;
        this.reportTypeList.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.selectedReportType = e.CODE;
            }
        });

        this.currencyList = commoncode[1];
        // language List
        const result_Lang = await this._getCommonCode('COAB0070', '');
        this.languageList = result_Lang;
        this.selectedLanguage = this.curLang.CODE;
        //this.circularsList = commoncode[4];
        // currency List
        const result_circularsList = await this._getCommonCode('AC150001', '');
        this.circularsList = result_circularsList;
        this.currencyList.push({
            CODE: "ALL",
            NAME: this.$t("ALL")
        });
        // status List
        const result_status = await this._getCommonCode('ACBG0010', '');
        this.statusList = [...result_status.filter(x => x.VAL1 == 'Y')];
        const result_bookccy = commoncode[5];
        result_bookccy.forEach(e => {
            if (e.DEF_YN == "Y") {
                this.txtBookCCY = e.CODE;
                this.l_decimal_after_point = e.VAL3;
                //seft.precision = e.VAL3;
            }
        });
        // get account code
        const result = await this._getCommonCode('EACBK002', '');
        result.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.getAccountCode(e.VAL5);
            }
        });
        const dso_bizplace_list = {
            type: 'list',
            selpro: 'SYS_SEL_BIZ_PLACE_V2',
            para: [this.selectedCompany, this.user.PK]
        }
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
        if (this.bizPlaceList.length > 0) {
            this.lstBizPlace = this.bizPlaceList[0].PK;
        }
        await this.headers_voucher();
        await this.headers_date();
        await this.defaultHeaderSum();
    },
    computed: {
        inquiryTypeList() {
            return [{
                    CODE: "date",
                    NAME: this.$t("Date")
                },
                {
                    CODE: "voucher",
                    NAME: this.$t("Voucher")
                }
            ];
        },
        limitHeight() {
            return this.windowHeight - 400;
        },
        amtTypeList() {
            return [{
                    CODE: "trans",
                    NAME: this.$t("Transaction")
                },
                {
                    CODE: "book",
                    NAME: this.$t("book")
                },
                {
                    CODE: "trans-book",
                    NAME: this.$t("trans_book")
                }
            ];
        },
        user() {
            return this.$store.getters["auth/user"];
        }
    },
    methods: {
        async getExchangeRate(p_date, p_tco_company_pk, p_ccy) {
            this.txtVoucherNo = await this._getExchangeRate(
                p_date,
                p_tco_company_pk,
                p_ccy
            );
        },
        customizeText2({
            value
        }) {
            return `${this._formatNumber(value, 0)}`;
            this.datetime = moment().format("DDMMYYYY") // Date.now();
        },
        onRowPrepared(e) {
            if (e.rowType == "data") {
                e.rowElement.style.backgroundColor = e.data.COLOR_CD;
            } else if (e.rowType == "header") {
                e.rowElement.classList.add("primary-gradient");
            }
        },
        openAccountDialog() {
            this.$refs.accountDialog.dialogIsShow = true;
        },
        mappingAccount(item) {
            this.txtAccountCode = item.AC_CD;
            this.txtAccountName = item.AC_NM;
            this.txtAccCD_NM = item.AC_CD + ' - ' + item.AC_NM;
            this.txtAccountPK = item.PK;
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK]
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
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data" && this.selectedInquiryType == "voucher") {
                this.currentSeq = data.PK
                //this.seqArray = this.dataList.map(x => x.PK) 
                this.seqArray = this.$refs.grid_data.getData().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        async search() {
            if (this.txtAccountCode == "") {
                this.$refs.txtAccountCode.focus();
                return this.showNotification(
                    "warning",
                    this.$t("please_select_account_code"),
                    "",
                    10000
                );
                return;
            }
            this.$refs.grid_sum.loadData();
            // setTimeout(() => {
            //   this.open_bal1 = this.$refs.grid_sum.getDataSource()[0].OPEN_BAL1;
            //   this.open_bal_tr1 = this.$refs.grid_sum.getDataSource()[0].OPEN_BAL_TR1;
            //   this.OnSearch();
            // }, 1000);  

            // let dso = {
            //     type: "grid",
            //     selpro: "ac_sel_6045025_sum",
            //     para: [
            //         this.selectedCompany,
            //         this.txtAccountPK,
            //         this.from_date.replace("-", "").replace("-", ""),
            //         this.to_date.replace("-", "").replace("-", ""),
            //         this.selectedStatus,
            //         this.selectedCurrency,
            //         this.lstBizPlace
            //     ]
            // };
            // let result = await this._dsoCall(dso, "select", false);
            // if (result) {
            //     this.dataSumList = result;
            // } else {
            //     this.dataSumList = [];
            // }
            // this.open_bal1 = Number(this.dataSumList[0].OPEN_BAL1);
            // this.open_bal_tr1 = Number(this.dataSumList[0].OPEN_BAL_TR1);

            // if (this.selectedInquiryType == "date") {
            //     this.$refs.grid_data_date.loadData();
            // } else if (this.selectedInquiryType == "voucher") {
            //     this.$refs.grid_data.loadData();
            // }
            /*  if (this.selectedInquiryType == "date") {
                 this.$refs.grid_data_date.loadData();
                var open_bal1 = Number(this.dataSumList[0].OPEN_BAL1)+""; 
                dso = {
                  type: "grid",
                  selpro: "ac_sel_6045025_date",
                  para: [
                    this.selectedCompany,
                    this.txtAccountPK,
                    this.from_date.replace("-", "").replace("-", ""),
                    this.to_date.replace("-", "").replace("-", ""),
                    this.selectedStatus,
                    this.selectedCurrency,
                    this.dataSumList[0].OPEN_BAL
                  ]
                };
                result = await this._dsoCall(dso, "select", false);
                if (result) {
                  this.dataList = result;
                } else {
                  this.dataList = [];
                }
              } else if (this.selectedInquiryType == "voucher") {
               //  this.$refs.grid_data.loadData();
               /* var open_bal1 = Number(this.dataSumList[0].OPEN_BAL1)+""; 
                dso = {
                  type: "grid",
                  selpro: "ac_sel_6045025_voucher",
                  para: [
                    this.selectedCompany,
                    this.txtAccountPK,
                    this.from_date.replace("-", "").replace("-", ""),
                    this.to_date.replace("-", "").replace("-", ""),
                    this.selectedStatus,
                    this.selectedCurrency,
                    open_bal1,
                    this.txtVoucherNo,
                    this.txtSeq
                  ]
                };
                result = await this._dsoCall(dso, "select", false);
                if (result) {
                  this.dataList = result;
                } else {
                  this.dataList = [];
                }
              }*/
        },
        // async OnSearch(){
        //    if (this.selectedInquiryType == "date") {
        //    this.$refs.grid_data_date.loadData();
        //   } else if (this.selectedInquiryType == "voucher") {
        //     this.$refs.grid_data.loadData();
        //    // console.log(this.open_bal1);
        //   }
        // },
        async onAfterLoad() {
            this.open_bal1 = this.$refs.grid_sum.getDataSource()[0].OPEN_BAL1;
            this.open_bal_tr1 = this.$refs.grid_sum.getDataSource()[0].OPEN_BAL_TR1;
            if (this.selectedInquiryType == "date") {
                await this.$nextTick();
                this.$refs.grid_data_date.loadData();
            } else if (this.selectedInquiryType == "voucher") {
                await this.$nextTick();
                this.$refs.grid_data.loadData();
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
        async getAccountCode(p_Account_CD) {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_ACCOUNT_CODE",
                para: [p_Account_CD, this.from_date.substring(0, 6), '', '', 'Y']
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result.length > 0) {
                this.txtAccountCode = result[0].AC_CD;
                this.txtAccountName = result[0].AC_NM;
                this.txtAccountPK = result[0].PK;
                this.txtAccCD_NM = result[0].AC_CD + ' - ' + result[0].AC_NM;
            }
        },
        async OnPrint() {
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

        async printTest() {

            let excel = null;
            let exceljs = require("@/plugins/exceljs.js");
            if (!!exceljs) {
                exceljs = exceljs.default;
            }

            await exceljs.createWorkbook(this, "report/60/45/rpt6045025_AS_FORM.xlsx");
            let worksheet = exceljs.worksheet();
            exceljs.setWorksheet("Sheet1");

            let startRow = 11;
            var _store = "AC_RPT_6045025_AS_FORM";

            let pa = [
                this.selectedCompany, this.txtAccountPK, this.from_date, this.to_date, this.selectedStatus, this.selectedCurrency, this.txtVoucherNo, this.txtSeq, this.lstBizPlace, this.selectedLanguage
            ];
            // var _param          = [item.P_COMPANY, item.P_ACC_PK, item.P_FR_DATE, item.P_FR_TO, item.P_STATUS, item.P_CCY, item.P_VOUCHER_NO, item.P_SEQ, item.P_TCO_BUSPLACE_PK, item.P_LANG];
            const dso = {
                type: 'grid',
                selpro: "AC_RPT_6045025_AS_FORM",
                para: [...pa]
            };

            let datas = await this._dsoCall(dso, 'select', false);

            console.log(1, Date.now());

            exceljs.insertRows(this, startRow, datas);
            exceljs.dowloadWorkbook(this, "rpt6045025_AS_FORM.xlsx");
            console.log(2, Date.now());
            return;

        },
        async headers_voucher() {
            const self = this
            this.head_Voucher = [{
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
                    visible: (self.selectedAmtType == "trans" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                },
                {
                    dataField: "",
                    caption: this.$t("books"),
                    visible: (this.selectedAmtType == "trans" ? false : true),
                    columns: [{
                            dataField: "BK_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "trans" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        },
                        {
                            dataField: "BK_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "trans" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        }
                    ]
                },
                {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    visible: (self.selectedAmtType == "trans" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                },
                {
                    dataField: "TR_OPEN_BAL",
                    caption: this.$t("tr_open_bal"),
                    visible: (self.selectedAmtType == "book" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "",
                    caption: this.$t("trans"),
                    visible: (self.selectedAmtType == "book" ? false : true),
                    columns: [{
                            dataField: "TR_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "book" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TR_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "book" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        }
                    ]
                },
                {
                    dataField: "TR_END_BAL",
                    caption: this.$t("tr_end_bal"),
                    visible: (self.selectedAmtType == "book" ? false : true),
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
        },
        async headers_date() {
            //let head1 = [];
            const self = this
            this.head_Date = [{
                    dataField: "STD_YMD",
                    caption: this.$t("date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT
                },
                {
                    dataField: "CCY",
                    caption: this.$t("ccy")
                },
                {
                    dataField: "OPEN_BAL",
                    caption: this.$t("open_bal"),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                },
                {
                    dataField: "",
                    caption: this.$t("trans"),
                    width: "100",
                    visible: (self.selectedAmtType == "book" ? false : true),
                    columns: [{
                            dataField: "TR_AMT_DR",
                            caption: this.$t("debit"),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TR_AMT_CR",
                            caption: this.$t("credit"),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        }
                    ]
                },
                {
                    dataField: "",
                    caption: this.$t("books"),
                    visible: (this.selectedAmtType == "trans" ? false : true),
                    columns: [{
                            dataField: "BK_AMT_DR",
                            caption: this.$t("debit"),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        },
                        {
                            dataField: "BK_AMT_CR",
                            caption: this.$t("credit"),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        }
                    ]
                },
                {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                }
            ];
            // return head1;
        },
        async defaultHeaderSum() {
            let head1 = [];
            let self = this;
            this.head_Sum = [{
                    dataField: "CCY",
                    caption: this.$t("ccy")
                },
                {
                    dataField: "OPEN_BAL",
                    caption: this.$t("open_bal"),
                    visible: (self.selectedAmtType == "trans" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                }, {
                    dataField: "",
                    caption: this.$t("books"),
                    visible: (self.selectedAmtType == "trans" ? false : true),
                    columns: [{
                            dataField: "BK_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "trans" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        },
                        {
                            dataField: "BK_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "trans" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: self.l_decimal_after_point,
                        }
                    ]
                },
                {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    visible: (self.selectedAmtType == "trans" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: self.l_decimal_after_point,
                },
                {
                    dataField: "OPEN_BAL_TR",
                    caption: this.$t("open_bal_tr"),
                    visible: (self.selectedAmtType == "book" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "",
                    caption: this.$t("trans"),
                    visible: (self.selectedAmtType == "book" ? false : true),
                    columns: [{
                            dataField: "TR_AMT_DR",
                            caption: this.$t("debit"),
                            visible: (self.selectedAmtType == "book" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TR_AMT_CR",
                            caption: this.$t("credit"),
                            visible: (self.selectedAmtType == "book" ? false : true),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: 2,
                        }
                    ]
                },
                {
                    dataField: "END_BAL_TR",
                    caption: this.$t("end_bal_tr"),
                    visible: (self.selectedAmtType == "book" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                }
            ];
            //return head1;
        },
    }
};
</script>
