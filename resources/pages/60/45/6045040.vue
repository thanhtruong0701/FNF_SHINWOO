<template>
<v-container fluid class="px-0 pt-0">
    <v-row align="center" justify="center">
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense>
                        <v-col cols="3">
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany()" />
                        </v-col>
                        <v-col lg="2">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('currency')" v-model="selectedCurrency" :lstData="currencyList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2" class="text-right">
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing || this.flag_rpt==true" @onclick="OnPrint" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="1">
                            <BaseDatePicker outlined :label="$t('month')" v-model="month" month default />
                        </v-col>
                        <v-col cols="2">
                            <BaseDatePicker outlined :label="$t('from')" v-model="from_date" start />
                        </v-col>
                        <v-col cols="2">
                            <BaseDatePicker outlined :label="$t('to')" v-model="to_date" default />
                        </v-col>
                        <v-col cols="3">
                            <BaseInput ref="txtAccountCode" outlined :label="$t('account_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountName" @dblClick="openAccountDialog" @keyPressEnter="search">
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
                        <v-col cols="3">
                            <BaseInput outlined :label="$t('partner_name')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtPartnerName" @dblClick="openPartnerDialog" @keyPressEnter="search">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                        </template>
                                        <span>{{ $t('partner_name') }}</span>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onClearPart">mdi-eraser</v-icon>
                                        </template>
                                        <span>{{ $t('reset') }}</span>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="3">
                            <v-row align="center" justify="space-between" no-gutters>
                                <v-col md="6">
                                    <BaseSelect outlined :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE" />
                                </v-col>
                                <v-col md="6" class="pl-2">
                                    <BaseSelect outlined :label="$t('inquiry_type')" v-model="selectedInquiryType" :lstData="inquiryTypeList" item-text="NAME" item-value="CODE" />
                                </v-col>
                            </v-row>
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('report_option')" v-model="selectedReportOption" :lstData="reportOptionList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('circulars')" v-model="selectedCirculars" :lstData="circularsList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect outlined :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="3">
                            <v-row align="center" justify="space-between" no-gutters>
                                <v-col md="6">
                                    <BaseInput outlined :label="$t('voucher_no')" v-model="txtVoucherNo" @keyPressEnter="search" />
                                </v-col>
                                <v-col md="6" class="pl-2">
                                    <BaseInput outlined :label="$t('seq')" v-model="txtSeq" @keyPressEnter="search" />
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                    <!-- Table -->
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'voucher'">
                            <v-card tile v-resize="onResize">
                                <DataGridView ref="grdDetail_VC" :header="headers_voucher" sel_procedure="ac_sel_6045040_voucher" select_mode="Single" :filter_paras="[
                      this.selectedCompany,
                      this.from_date,
                      this.to_date,
                      this.txtAccountPK,
                      this.txtPartnerPK,
                      this.selectedStatus,
                      this.selectedCurrency,
                      this.lstBizPlace
                    ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="selectInquiryRow" :filterRow="true" />
                            </v-card>
                        </v-col>
                    </v-row>
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'date'">
                            <v-card tile v-resize="onResize">
                                <DataGridView ref="grdDetail_DL" :header="headers_date" sel_procedure="ac_sel_6045040_date" select_mode="Single" :filter_paras="[
                      this.selectedCompany,
                      this.from_date,
                      this.to_date,
                      this.txtAccountPK,
                      this.txtPartnerPK,
                      this.selectedStatus,
                      this.selectedCurrency,
                      this.lstBizPlace
                    ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="selectInquiryRow" :filterRow="true" />
                            </v-card>
                        </v-col>
                    </v-row>
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0">
                            <v-card tile v-resize="onResize">
                                <DxDataGrid style="width: 100%;" ref="grdSumary" column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataSumList" :height="120" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :columns="defaultSumHeader" :onRowPrepared="onRowPrepared">
                                    <DxPaging :page-size="dataSumList.length" />
                                    <DxSelection mode="single" />
                                </DxDataGrid>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card>
        </v-col>
    </v-row>

    <account-dialog ref="accountDialog" @returnAccountInfo="mappingAccount" :acc_type="sel_SumPos"></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :companyPK="this.selectedCompany" :AcntType="true"></partner-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        AlertDialog: () => import("@/components/dialog/AlertDialog")
    },
    data: () => ({
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        txtAccountPK: "",
        txtPartnerID: "",
        txtPartnerName: "",
        txtPartnerPK: "",
        companyList: [],
        selectedCurrency: "%",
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
        from_date: "",
        to_date: "",
        month: "",
        precision: 0,
        statusList: [],
        seqArray: [],
        currentSeq: null,
        txtBookCCY: "",
        accountList: [],
        bizPlaceList: [],
        lstBizPlace: "",
        sel_SumPos: "%",
        flag_rpt: false,
        l_decimal_after_point: 0
    }),

    watch: {
        _language(val) {
            this.selectedLanguage = val
        },
        month(val) {
            if (val) {
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
        txtPartnerName(val) {
            if (!val) {
                this.txtPartnerPK = "";
                this.txtPartnerID = "";
            }
        },
        txtAccountName(val) {
            if (!val) {
                this.txtAccountPK = "";
                this.txtAccountCode = "";
            }
        },
        /* selectedCurrency() {
           this.search();
         },
         selectedReportType() {
           this.search();
         },
         selectedStatus() {
           this.search();
         },*/
        // selectedInquiryType(val) {
        //   if(val == 'voucher')
        //   {
        //     this.$refs.grdDetail_VC.instance.refresh(val);
        //   }
        //   if(val == 'date')
        //   {
        //     this.$refs.grdDetail_DL.instance.refresh(val);
        //   }
        // },
        selectedAmtType() {
            this.$refs.grdDetail_VC.reRender();
            this.$refs.grdDetail_DL.reRender();
        }
    },
    async created() {
        self = this;
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.getCompanyList();
        const commoncode = await this._getCommonCode2(
            ["EACAB021", "ACAB0110", "EACBK004", "COAB0070", "AC150001", "ACBG0040", "EACBK004"],
            this.selectedCompany
        );
        //this.reportOptionList = commoncode[0];
        const result_reportOption = await this._getCommonCode('EACAB021', '');
        this.reportOptionList = result_reportOption;
        this.currencyList = commoncode[1];
        this.reportTypeList = commoncode[2];
        this.selectedReportType = this.reportTypeList[0].CODE;
        this.languageList = commoncode[3];
        this.selectedLanguage = this.curLang.CODE;
        //this.circularsList = commoncode[4];
        const result_circularList = await this._getCommonCode('AC150001', '');
        this.circularsList = result_circularList;
        this.currencyList.push({
            CODE: "%",
            NAME: this.$t("all")
        });
        const result = commoncode[5];
        result.forEach(e => {
            if (e.DEF_YN == "Y") {
                this.txtBookCCY = e.CODE;
                self.precision = e.VAL3;
                this.l_decimal_after_point = e.VAL3;
            }
        });

        //this.getAccountCode(commoncode[6][0].VAL5);
        const resultAcc = await this._getCommonCode('EACBK004', '');
        resultAcc.forEach((e) => {
            if (e.DEF_YN == "Y") {
                this.getAccountCode(e.VAL5);
            }
        });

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
        inquiryTypeList() {
            return [{
                    CODE: "date",
                    NAME: this.$t("date")
                },
                {
                    CODE: "voucher",
                    NAME: this.$t("voucher")
                }
            ];
        },
        limitHeight() {
            return this.windowHeight - 370;
        },
        amtTypeList() {
            return [{
                    CODE: "trans",
                    NAME: this.$t("transaction")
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
        /*statusList() {
          return [
            { CODE: "0", NAME: this.$t("approved") },
            { CODE: "2", NAME: this.$t("confirmed") }
          ];
        },*/
        user() {
            return this.$store.getters["auth/user"];
        },
        headers_voucher() {
            let head1 = [];
            const self = this
            head1 = [{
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
                            dataField: "AC_CODE_OFFSET",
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
                    visible: (this.selectedAmtType == "trans" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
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
                            formatFloat: this.l_decimal_after_point,
                        },
                        {
                            dataField: "BK_AMT_CR",
                            caption: this.$t("credit"),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: this.l_decimal_after_point,
                        }
                    ]
                },
                {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    visible: (this.selectedAmtType == "trans" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: this.l_decimal_after_point,
                },
                {
                    dataField: "OPEN_BAL_TR",
                    caption: this.$t("open_bal_tr"),
                    visible: (this.selectedAmtType == "book" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                },
                {
                    dataField: "",
                    caption: this.$t("trans"),
                    visible: (this.selectedAmtType == "book" ? false : true),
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
                    dataField: "END_BAL_TR",
                    caption: this.$t("end_bal_tr"),
                    visible: (this.selectedAmtType == "book" ? false : true),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: this.l_decimal_after_point,
                },
                {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("partner_name")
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
                },
                {
                    dataField: "CTRL_ITEM",
                    caption: this.$t("control_item")
                }
            ];
            return head1;
        },

        headers_date() {
            let head1 = [];
            const self = this
            head1 = [{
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
                    formatFloat: 2,
                },
                {
                    dataField: "",
                    caption: this.$t("trans"),
                    width: "100",
                    visible: (this.selectedAmtType == "book" ? false : true),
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
                            formatFloat: this.l_decimal_after_point,
                        },
                        {
                            dataField: "BK_AMT_CR",
                            caption: this.$t("credit"),
                            alignment: "right",
                            dataType: "number",
                            formatFloat: this.l_decimal_after_point,
                        }
                    ]
                },
                {
                    dataField: "END_BAL",
                    caption: this.$t("end_bal"),
                    alignment: "right",
                    dataType: "number",
                    formatFloat: 2,
                }
            ];
            return head1;
        },
        //  headers_voucher() {
        //   let head1 = [];
        //   const self = this
        //   if (this.selectedAmtType == "book") {
        //       head1 = [
        //         {
        //           dataField: "PK",
        //           caption: this.$t("seq")
        //         },
        //         {
        //           dataField: "STD_YMD",
        //           caption: this.$t("trans_date"),
        //           dataType: "date",
        //           format: this.curLang.DATE_FORMAT
        //         },
        //         {
        //           dataField: "VOUCHER_NO",
        //           caption: this.$t("voucher_no")
        //         },
        //         {
        //           dataField: "CRT_BY",
        //           caption: this.$t("crt_by")
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("account"),

        //           columns: [
        //             {
        //               dataField: "AC_CD",
        //               caption: this.$t("code")
        //             },
        //             {
        //               dataField: "AC_NM",
        //               caption: this.$t("name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CCY",
        //           caption: this.$t("ccy")
        //         },
        //         {
        //           dataField: "OPEN_BAL",
        //           caption: this.$t("open_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, self.precision)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("books"),

        //           columns: [
        //             {
        //               dataField: "BK_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             },
        //             {
        //               dataField: "BK_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "END_BAL",
        //           caption: this.$t("end_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, self.precision)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("partner"),

        //           columns: [
        //             {
        //               dataField: "PARTNER_ID",
        //               caption: this.$t("partner_id")
        //             },
        //             {
        //               dataField: "PARTNER_NAME",
        //               caption: this.$t("partner_name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("description"),

        //           columns: [
        //             {
        //               dataField: "DESCRIPTION_ENG",
        //               caption: this.$t("foreign")
        //             },
        //             {
        //               dataField: "DESCRIPTION_LOCAL",
        //               caption: this.$t("local")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CTRL_ITEM",
        //           caption: this.$t("control_item")
        //         }
        //       ];
        //     } else if (this.selectedAmtType == "trans") {
        //       head1 = [
        //         {
        //           dataField: "PK",
        //           caption: this.$t("seq")
        //         },
        //         {
        //           dataField: "VOUCHER_NO",
        //           caption: this.$t("voucher_no")
        //         },
        //         {
        //           dataField: "STD_YMD",
        //           caption: this.$t("trans_date"),
        //           dataType: "date",
        //           format: this.curLang.DATE_FORMAT
        //         },
        //         {
        //           dataField: "CRT_BY",
        //           caption: this.$t("crt_by")
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("account"),

        //           columns: [
        //             {
        //               dataField: "AC_CD",
        //               caption: this.$t("code")
        //             },
        //             {
        //               dataField: "AC_NM",
        //               caption: this.$t("name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CCY",
        //           caption: this.$t("ccy")
        //         },
        //         {
        //           dataField: "OPEN_BAL",
        //           caption: this.$t("open_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, 2)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("trans"),

        //           columns: [
        //             {
        //               dataField: "TR_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             },
        //             {
        //               dataField: "TR_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "END_BAL",
        //           caption: this.$t("end_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, 2)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("partner"),

        //           columns: [
        //             {
        //               dataField: "PARTNER_ID",
        //               caption: this.$t("partner_id")
        //             },
        //             {
        //               dataField: "PARTNER_NAME",
        //               caption: this.$t("partner_name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("description"),

        //           columns: [
        //             {
        //               dataField: "DESCRIPTION_ENG",
        //               caption: this.$t("foreign")
        //             },
        //             {
        //               dataField: "DESCRIPTION_LOCAL",
        //               caption: this.$t("local")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CTRL_ITEM",
        //           caption: this.$t("control_item")
        //         }
        //       ];
        //     } else if (this.selectedAmtType == "trans-book") {
        //       head1 = [
        //         {
        //           dataField: "PK",
        //           caption: this.$t("seq")
        //         },
        //         {
        //           dataField: "VOUCHER_NO",
        //           caption: this.$t("voucher_no")
        //         },
        //         {
        //           dataField: "STD_YMD",
        //           caption: this.$t("trans_date"),
        //           dataType: "date",
        //           format: this.curLang.DATE_FORMAT
        //         },
        //         {
        //           dataField: "CRT_BY",
        //           caption: this.$t("crt_by")
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("account"),

        //           columns: [
        //             {
        //               dataField: "AC_CD",
        //               caption: this.$t("code")
        //             },
        //             {
        //               dataField: "AC_NM",
        //               caption: this.$t("name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CCY",
        //           caption: this.$t("ccy")
        //         },
        //         {
        //           dataField: "OPEN_BAL",
        //           caption: this.$t("open_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, self.precision)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("trans"),

        //           columns: [
        //             {
        //               dataField: "TR_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             },
        //             {
        //               dataField: "TR_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("books"),
        //           columns: [
        //             {
        //               dataField: "BK_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             },
        //             {
        //               dataField: "BK_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "END_BAL",
        //           caption: this.$t("end_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, self.precision)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("partner"),

        //           columns: [
        //             {
        //               dataField: "PARTNER_ID",
        //               caption: this.$t("partner_id")
        //             },
        //             {
        //               dataField: "PARTNER_NAME",
        //               caption: this.$t("partner_name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("description"),

        //           columns: [
        //             {
        //               dataField: "DESCRIPTION_ENG",
        //               caption: this.$t("foreign")
        //             },
        //             {
        //               dataField: "DESCRIPTION_LOCAL",
        //               caption: this.$t("local")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CTRL_ITEM",
        //           caption: this.$t("control_item")
        //         }
        //       ];
        //     }
        //    return head1;  
        // },
        // headers_date() {
        //   let head1 = [];
        //   const self = this
        //    if (this.selectedAmtType == "trans-book") {
        //       head1 = [
        //         {
        //           dataField: "STD_YMD",
        //           caption: this.$t("date"),
        //           dataType: "date",
        //           format: this.curLang.DATE_FORMAT
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("partner"),

        //           columns: [
        //             {
        //               dataField: "PARTNER_ID",
        //               caption: this.$t("partner_id")
        //             },
        //             {
        //               dataField: "PARTNER_NAME",
        //               caption: this.$t("partner_name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("account"),

        //           columns: [
        //             {
        //               dataField: "AC_CD",
        //               caption: this.$t("code")
        //             },
        //             {
        //               dataField: "AC_NM",
        //               caption: this.$t("name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CCY",
        //           caption: this.$t("ccy")
        //         },
        //         {
        //           dataField: "OPEN_BAL",
        //           caption: this.$t("open_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, 2)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("trans"),

        //           columns: [
        //             {
        //               dataField: "TR_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             },
        //             {
        //               dataField: "TR_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("books"),

        //           columns: [
        //             {
        //               dataField: "BK_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             },
        //             {
        //               dataField: "BK_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "END_BAL",
        //           caption: this.$t("end_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, self.precision)}`;
        //           }
        //         }
        //       ];
        //     } else if (this.selectedAmtType == "book") {
        //       head1 = [
        //         {
        //           dataField: "STD_YMD",
        //           caption: this.$t("date"),
        //           dataType: "date",
        //           format: this.curLang.DATE_FORMAT
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("partner"),

        //           columns: [
        //             {
        //               dataField: "PARTNER_ID",
        //               caption: this.$t("partner_id")
        //             },
        //             {
        //               dataField: "PARTNER_NAME",
        //               caption: this.$t("partner_name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("account"),

        //           columns: [
        //             {
        //               dataField: "AC_CD",
        //               caption: this.$t("code")
        //             },
        //             {
        //               dataField: "AC_NM",
        //               caption: this.$t("name")
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CCY",
        //           caption: this.$t("ccy")
        //         },
        //         {
        //           dataField: "OPEN_BAL",
        //           caption: this.$t("open_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, self.precision)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("books"),

        //           columns: [
        //             {
        //               dataField: "BK_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             },
        //             {
        //               dataField: "BK_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, self.precision)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "END_BAL",
        //           caption: this.$t("end_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, self.precision)}`;
        //           }
        //         }
        //       ];
        //     } else if (this.selectedAmtType == "trans") {
        //       head1 = [
        //         {
        //           dataField: "STD_YMD",
        //           caption: this.$t("date"),
        //           dataType: "date",
        //           format: this.curLang.DATE_FORMAT
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("partner"),

        //           columns: [
        //             {
        //               dataField: "PARTNER_ID",
        //               caption: this.$t("partner_id"),
        //               width: "100"
        //             },
        //             {
        //               dataField: "PARTNER_NAME",
        //               caption: this.$t("partner_name"),
        //               width: "100"
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("account"),
        //           width: "100",
        //           columns: [
        //             {
        //               dataField: "AC_CD",
        //               caption: this.$t("code"),
        //               width: "100"
        //             },
        //             {
        //               dataField: "AC_NM",
        //               caption: this.$t("name"),
        //               width: "100"
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "CCY",
        //           caption: this.$t("ccy")
        //         },
        //         {
        //           dataField: "OPEN_BAL",
        //           caption: this.$t("open_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, 2)}`;
        //           }
        //         },
        //         {
        //           dataField: "",
        //           caption: this.$t("trans"),

        //           columns: [
        //             {
        //               dataField: "TR_AMT_DR",
        //               caption: this.$t("debit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             },
        //             {
        //               dataField: "TR_AMT_CR",
        //               caption: this.$t("credit"),
        //               customizeText: function({ value }) {
        //                 return `${self._formatNumber(value, 2)}`;
        //               }
        //             }
        //           ]
        //         },
        //         {
        //           dataField: "END_BAL",
        //           caption: this.$t("end_bal"),
        //           customizeText: function({ value }) {
        //             return `${self._formatNumber(value, 2)}`;
        //           }
        //         }
        //       ];
        //     }
        //   return head1;
        // }, 
        // defaultHeader() {
        //     let head1 = [];
        //     self = this;
        //     if (this.selectedInquiryType == "voucher") {
        //         if (this.selectedAmtType == "book") {
        //             head1 = [{
        //                     dataField: "PK",
        //                     caption: this.$t("seq")
        //                 },
        //                 {
        //                     dataField: "STD_YMD",
        //                     caption: this.$t("trans_date"),
        //                     dataType: "date",
        //                     format: this.curLang.DATE_FORMAT
        //                 },
        //                 {
        //                     dataField: "VOUCHER_NO",
        //                     caption: this.$t("voucher_no")
        //                 },
        //                 {
        //                     dataField: "CRT_BY",
        //                     caption: this.$t("crt_by")
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("account"),

        //                     columns: [{
        //                             dataField: "AC_CD",
        //                             caption: this.$t("code")
        //                         },
        //                         {
        //                             dataField: "AC_NM",
        //                             caption: this.$t("name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CCY",
        //                     caption: this.$t("ccy")
        //                 },
        //                 {
        //                     dataField: "OPEN_BAL",
        //                     caption: this.$t("open_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, self.precision)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("books"),

        //                     columns: [{
        //                             dataField: "BK_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "BK_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "END_BAL",
        //                     caption: this.$t("end_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, self.precision)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("partner"),

        //                     columns: [{
        //                             dataField: "PARTNER_ID",
        //                             caption: this.$t("partner_id")
        //                         },
        //                         {
        //                             dataField: "PARTNER_NAME",
        //                             caption: this.$t("partner_name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("description"),

        //                     columns: [{
        //                             dataField: "DESCRIPTION_ENG",
        //                             caption: this.$t("foreign")
        //                         },
        //                         {
        //                             dataField: "DESCRIPTION_LOCAL",
        //                             caption: this.$t("local")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CTRL_ITEM",
        //                     caption: this.$t("control_item")
        //                 }
        //             ];
        //         } else if (this.selectedAmtType == "trans") {
        //             head1 = [{
        //                     dataField: "PK",
        //                     caption: this.$t("seq")
        //                 },
        //                 {
        //                     dataField: "VOUCHER_NO",
        //                     caption: this.$t("voucher_no")
        //                 },
        //                 {
        //                     dataField: "STD_YMD",
        //                     caption: this.$t("trans_date"),
        //                     dataType: "date",
        //                     format: this.curLang.DATE_FORMAT
        //                 },
        //                 {
        //                     dataField: "CRT_BY",
        //                     caption: this.$t("crt_by")
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("account"),

        //                     columns: [{
        //                             dataField: "AC_CD",
        //                             caption: this.$t("code")
        //                         },
        //                         {
        //                             dataField: "AC_NM",
        //                             caption: this.$t("name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CCY",
        //                     caption: this.$t("ccy")
        //                 },
        //                 {
        //                     dataField: "OPEN_BAL",
        //                     caption: this.$t("open_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, 2)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("trans"),

        //                     columns: [{
        //                             dataField: "TR_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "TR_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "END_BAL",
        //                     caption: this.$t("end_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, 2)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("partner"),

        //                     columns: [{
        //                             dataField: "PARTNER_ID",
        //                             caption: this.$t("partner_id")
        //                         },
        //                         {
        //                             dataField: "PARTNER_NAME",
        //                             caption: this.$t("partner_name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("description"),

        //                     columns: [{
        //                             dataField: "DESCRIPTION_ENG",
        //                             caption: this.$t("foreign")
        //                         },
        //                         {
        //                             dataField: "DESCRIPTION_LOCAL",
        //                             caption: this.$t("local")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CTRL_ITEM",
        //                     caption: this.$t("control_item")
        //                 }
        //             ];
        //         } else if (this.selectedAmtType == "trans-book") {
        //             head1 = [{
        //                     dataField: "PK",
        //                     caption: this.$t("seq")
        //                 },
        //                 {
        //                     dataField: "VOUCHER_NO",
        //                     caption: this.$t("voucher_no")
        //                 },
        //                 {
        //                     dataField: "STD_YMD",
        //                     caption: this.$t("trans_date"),
        //                     dataType: "date",
        //                     format: this.curLang.DATE_FORMAT
        //                 },
        //                 {
        //                     dataField: "CRT_BY",
        //                     caption: this.$t("crt_by")
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("account"),

        //                     columns: [{
        //                             dataField: "AC_CD",
        //                             caption: this.$t("code")
        //                         },
        //                         {
        //                             dataField: "AC_NM",
        //                             caption: this.$t("name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CCY",
        //                     caption: this.$t("ccy")
        //                 },
        //                 {
        //                     dataField: "OPEN_BAL",
        //                     caption: this.$t("open_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, self.precision)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("trans"),

        //                     columns: [{
        //                             dataField: "TR_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "TR_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("books"),
        //                     columns: [{
        //                             dataField: "BK_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "BK_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "END_BAL",
        //                     caption: this.$t("end_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, self.precision)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("partner"),

        //                     columns: [{
        //                             dataField: "PARTNER_ID",
        //                             caption: this.$t("partner_id")
        //                         },
        //                         {
        //                             dataField: "PARTNER_NAME",
        //                             caption: this.$t("partner_name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("description"),

        //                     columns: [{
        //                             dataField: "DESCRIPTION_ENG",
        //                             caption: this.$t("foreign")
        //                         },
        //                         {
        //                             dataField: "DESCRIPTION_LOCAL",
        //                             caption: this.$t("local")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CTRL_ITEM",
        //                     caption: this.$t("control_item")
        //                 }
        //             ];
        //         }
        //     } else if (this.selectedInquiryType == "date") {
        //         if (this.selectedAmtType == "trans-book") {
        //             head1 = [{
        //                     dataField: "STD_YMD",
        //                     caption: this.$t("date"),
        //                     dataType: "date",
        //                     format: this.curLang.DATE_FORMAT
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("partner"),

        //                     columns: [{
        //                             dataField: "PARTNER_ID",
        //                             caption: this.$t("partner_id")
        //                         },
        //                         {
        //                             dataField: "PARTNER_NAME",
        //                             caption: this.$t("partner_name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("account"),

        //                     columns: [{
        //                             dataField: "AC_CD",
        //                             caption: this.$t("code")
        //                         },
        //                         {
        //                             dataField: "AC_NM",
        //                             caption: this.$t("name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CCY",
        //                     caption: this.$t("ccy")
        //                 },
        //                 {
        //                     dataField: "OPEN_BAL",
        //                     caption: this.$t("open_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, 2)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("trans"),

        //                     columns: [{
        //                             dataField: "TR_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "TR_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("books"),

        //                     columns: [{
        //                             dataField: "BK_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "BK_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "END_BAL",
        //                     caption: this.$t("end_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, self.precision)}`;
        //                     }
        //                 }
        //             ];
        //         } else if (this.selectedAmtType == "book") {
        //             head1 = [{
        //                     dataField: "STD_YMD",
        //                     caption: this.$t("date"),
        //                     dataType: "date",
        //                     format: this.curLang.DATE_FORMAT
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("partner"),

        //                     columns: [{
        //                             dataField: "PARTNER_ID",
        //                             caption: this.$t("partner_id")
        //                         },
        //                         {
        //                             dataField: "PARTNER_NAME",
        //                             caption: this.$t("partner_name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("account"),

        //                     columns: [{
        //                             dataField: "AC_CD",
        //                             caption: this.$t("code")
        //                         },
        //                         {
        //                             dataField: "AC_NM",
        //                             caption: this.$t("name")
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CCY",
        //                     caption: this.$t("ccy")
        //                 },
        //                 {
        //                     dataField: "OPEN_BAL",
        //                     caption: this.$t("open_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, self.precision)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("books"),

        //                     columns: [{
        //                             dataField: "BK_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "BK_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, self.precision)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "END_BAL",
        //                     caption: this.$t("end_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, self.precision)}`;
        //                     }
        //                 }
        //             ];
        //         } else if (this.selectedAmtType == "trans") {
        //             head1 = [{
        //                     dataField: "STD_YMD",
        //                     caption: this.$t("date"),
        //                     dataType: "date",
        //                     format: this.curLang.DATE_FORMAT
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("partner"),

        //                     columns: [{
        //                             dataField: "PARTNER_ID",
        //                             caption: this.$t("partner_id"),
        //                             width: "100"
        //                         },
        //                         {
        //                             dataField: "PARTNER_NAME",
        //                             caption: this.$t("partner_name"),
        //                             width: "100"
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("account"),
        //                     width: "100",
        //                     columns: [{
        //                             dataField: "AC_CD",
        //                             caption: this.$t("code"),
        //                             width: "100"
        //                         },
        //                         {
        //                             dataField: "AC_NM",
        //                             caption: this.$t("name"),
        //                             width: "100"
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "CCY",
        //                     caption: this.$t("ccy")
        //                 },
        //                 {
        //                     dataField: "OPEN_BAL",
        //                     caption: this.$t("open_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, 2)}`;
        //                     }
        //                 },
        //                 {
        //                     dataField: "",
        //                     caption: this.$t("trans"),

        //                     columns: [{
        //                             dataField: "TR_AMT_DR",
        //                             caption: this.$t("debit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         },
        //                         {
        //                             dataField: "TR_AMT_CR",
        //                             caption: this.$t("credit"),
        //                             customizeText: function ({
        //                                 value
        //                             }) {
        //                                 return `${self._formatNumber(value, 2)}`;
        //                             }
        //                         }
        //                     ]
        //                 },
        //                 {
        //                     dataField: "END_BAL",
        //                     caption: this.$t("end_bal"),
        //                     customizeText: function ({
        //                         value
        //                     }) {
        //                         return `${self._formatNumber(value, 2)}`;
        //                     }
        //                 }
        //             ];
        //         }
        //     }

        //     return head1;
        // },
        defaultSumHeader() {
            let head1 = [];
            if (this.selectedAmtType == "book") {
                head1 = [{
                        dataField: "CCY",
                        caption: this.$t("ccy"),
                        width: "100"
                    },
                    {
                        dataField: "OPEN_BAL",
                        caption: this.$t("open_bal"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, self.precision)}`;
                        }
                    },
                    {
                        dataField: "",
                        caption: this.$t("books"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("debit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("credit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
                    },
                    {
                        dataField: "END_BAL",
                        caption: this.$t("end_bal"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, self.precision)}`;
                        }
                    }
                ];
            } else if (this.selectedAmtType == "trans") {
                head1 = [{
                        dataField: "CCY",
                        caption: this.$t("ccy"),
                        width: "100"
                    },
                    {
                        dataField: "TR_OPEN_BAL",
                        caption: this.$t("tr_open_bal"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, 2)}`;
                        }
                    },

                    {
                        dataField: "",
                        caption: this.$t("trans"),

                        columns: [{
                                dataField: "TR_AMT_DR",
                                caption: this.$t("debit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("credit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            }
                        ]
                    },
                    {
                        dataField: "TR_END_BAL",
                        caption: this.$t("tr_end_bal"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, 2)}`;
                        }
                    }
                ];
            } else if (this.selectedAmtType == "trans-book") {
                head1 = [{
                        dataField: "CCY",
                        caption: this.$t("ccy"),
                        width: "100"
                    },
                    {
                        dataField: "",
                        caption: this.$t("open_bal"),

                        columns: [{
                                dataField: "TR_OPEN_BAL",
                                caption: this.$t("trans"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "OPEN_BAL",
                                caption: this.$t("book"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
                    },

                    {
                        dataField: "",
                        caption: this.$t("trans"),

                        columns: [{
                                dataField: "TR_AMT_DR",
                                caption: this.$t("debit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("credit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            }
                        ]
                    },
                    {
                        dataField: "",
                        caption: this.$t("books"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("debit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("credit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
                    },
                    {
                        dataField: "END_BAL",
                        caption: this.$t("end_bal"),

                        columns: [{
                                dataField: "TR_END_BAL",
                                caption: this.$t("trans"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "END_BAL",
                                caption: this.$t("book"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
                    }
                ];
            }
            return head1;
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
            this.txtAccountName = item.AC_CD + " - " + item.AC_NM;
            this.txtAccountPK = item.PK;
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.txtAccountName = '';
            this.txtAccountPK = '';
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        mappingPartner(item) {
            this.txtPartnerID = item.PARTNER_ID;
            this.txtPartnerName = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            this.txtPartnerPK = item.PK;
        },
        onClearPart() {
            this.txtPartnerID = '';
            this.txtPartnerName = '';
            this.txtPartnerPK = '';
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data" && this.selectedInquiryType == "voucher") {
                this.currentSeq = data.PK
                // this.seqArray = this.dataList.map(x => x.PK)
                this.seqArray = this.$refs.grdDetail_VC.getDataSource().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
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
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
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
            if (!this.txtAccountCode && !this.txtPartnerID) {
                this.showNotification(
                    "warning",
                    this.$t("please_select_account_or_partner"),
                    "",
                    10000
                );
                return;
            }
            let dso = {
                type: "grid",
                selpro: "ac_sel_6045040_sum",
                para: [
                    this.selectedCompany,
                    this.from_date,
                    this.to_date,
                    this.txtAccountPK,
                    this.txtPartnerPK,
                    this.selectedStatus,
                    this.selectedCurrency,
                    this.lstBizPlace
                ]
            };
            let result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.dataSumList = result;
            } else {
                this.dataSumList = [];
            }
            if (this.selectedInquiryType == "date") {
                this.$refs.grdDetail_DL.loadData();
            } else if (this.selectedInquiryType == "voucher") {
                this.$refs.grdDetail_VC.loadData();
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
                this.txtAccountName = result[0].AC_CD + " - " + result[0].AC_NM;
                this.txtAccountPK = result[0].PK;
            }

        },
        async OnPrint() {
            this.flag_rpt = true;
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBizPlace);
            if (!this.txtAccountCode) {
                this.flag_rpt = false;
                return this.showNotification(
                    "warning",
                    this.$t("please_select_account_code"),
                    "",
                    5000
                );
                return;
            }
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                this.flag_rpt = false;
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK004";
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
                P_FR_DATE: this.from_date,
                P_FR_TO: this.to_date,
                P_ACC_PK: this.txtAccountPK,
                P_ACC_CD: this.txtAccountName,
                P_PARTNER_PK: this.txtPartnerPK,
                P_CCY: this.selectedCurrency,
                P_STATUS: this.selectedStatus,
                P_BOOK_CCY: this.txtBookCCY,
                P_CIRCULARS: this.selectedCirculars,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1,
                P_LANG: this.selectedLanguage,
                P_FORM_ID : '',
            }];
            console.log(param);

            // var file_nm = report_info.VAL1+"_"+report_info.VAL3+"_"+this.user.USER_ID+".xlsx";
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
    }
};
</script>
