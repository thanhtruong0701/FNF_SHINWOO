<template>
<v-container fluid class="px-0 pt-0">
    <v-row>
        <v-col cols="12">
            <v-card>
                <v-container fluid class="pt-0">
                    <v-row dense>
                        <v-col cols="3">
                            <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="onChangeCompany()"/> 
                            <!-- <v-select dense outlined hide-details item-value="PK" item-text="TEXT" :label="$t('company', 'common')" :items="companyList" v-model="selectedCompany" @change="onChangeCompany()"></v-select> -->
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('biz_place')" v-model="lstBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK"/> 
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('currency')" v-model="selectedCurrency" :lstData="currencyList" item-text="NAME" item-value="CODE" :text_all="$t('all')"/> 
                            <!-- <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('currency')" :items="currencyList" v-model="selectedCurrency"></v-select> -->
                        </v-col>
                        <v-col cols="3" class="pb-2">
                            <BaseInput outlined  ref="txtAccountCode" :label="$t('account_code')" :placeholder="$t('doubleclick_to_get_data')" v-model="txtAccountCode" @dblClick="openAccountDialog">
                            <!-- <v-text-field ref="txtAccountCode" outlined dense hide-details readonly :placeholder="$t('doubleclick_to_get_data')" @dblclick="openAccountDialog" :label="$t('account_code')" v-model="txtAccountCode" @keypress.enter="search"> -->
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
                            <!-- </v-text-field> -->
                            </BaseInput>
                        </v-col>
                        <v-col cols="2"> 
                            <div class="d-flex">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled=" isProcessing" @onclick="search"/>   
                                <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing || this.flag_rpt==true"  @onclick="onPrint"/>    
                            </div>
                            <!-- <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="search">
                                <v-icon>mdi-magnify</v-icon>
                            </v-btn>
                            <v-btn icon tile color="success" :disabled="isProcessing" @click="onPrint">
                                <v-icon>mdi-file-excel</v-icon>
                            </v-btn> -->
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="1" v-show="dateType=='month'">
                            <BaseDatePicker outlined :label="$t('month')" v-model="month" month default/>
                        </v-col>
                        <v-col cols="1" v-show="dateType=='month'">
                                <BaseDatePicker outlined :label="$t('from')" v-model="from_date" start/>
                                <!-- <datePicker outlined dense :inputValue="from_date" :label="$t('from')" :defaultType="'startOfMonth'" @returnValue="from_date = $event">
                                </datePicker> -->
                        </v-col>
                        <v-col cols="1" v-show="dateType=='month'">
                            <BaseDatePicker outlined :label="$t('to')" v-model="to_date" default/>
                            <!-- <datePicker outlined dense :inputValue="to_date" :label="$t('to')" @returnValue="to_date = $event">
                            </datePicker> -->
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="statusList" item-text="NAME" item-value="CODE"/> 
                            <!-- <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('status')" :items="statusList" v-model="selectedStatus"></v-select> -->
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('inquiry_type')" v-model="selectedInquiryType" :lstData="inquiryTypeList" item-text="NAME" item-value="CODE"/> 
                            <!-- <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('inquiry_type')" :items="inquiryTypeList" v-model="selectedInquiryType"></v-select> -->
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('amt_type')" v-model="selectedAmtType" :lstData="amtTypeList" item-text="NAME" item-value="CODE"/> 
                            <!-- <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('amt_type')" :items="amtTypeList" v-model="selectedAmtType"></v-select> -->
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('language')" v-model="selectedLanguage" :lstData="languageList" item-text="NAME" item-value="CODE"/> 
                            <!-- <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('language')" :items="languageList" v-model="selectedLanguage"></v-select> -->
                        </v-col>
                    </v-row>
                    <v-row dense>
                        <v-col cols="3">
                            <BaseSelect outlined :label="$t('bank')" v-model="selectedBank" :lstData="bankList" item-text="BANK_ID" item-value="PK" @change="onChangeBank()"/> 
                            <!-- <v-select dense outlined hide-details item-value="PK" item-text="BANK_ID" :label="$t('bank')" :items="bankList" v-model="selectedBank" @change="onChangeBank()"></v-select> -->
                        </v-col>
                        <!-- Circulars -->
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('circulars')" v-model="selectedCircular" :lstData="circularList" item-text="NAME" item-value="CODE"/> 
                            <!-- <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('circulars', 'common')" :items="circularList" v-model="selectedCircular"></v-select> -->
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect outlined :label="$t('report_type')" v-model="selectedReportType" :lstData="reportTypeList" item-text="NAME" item-value="CODE"/> 
                            <!-- <v-select dense outlined hide-details item-value="CODE" item-text="NAME" :label="$t('report_type')" :items="reportTypeList" v-model="selectedReportType"></v-select> -->
                        </v-col>

                        <v-col cols="2">
                            <BaseInput outlined :label="$t('voucher_no')" v-model="txtVoucherNo" @keyPressEnter="search"/>
                            <!-- <v-text-field clearable dense outlined hide-details :label="$t('voucher_no')" @keypress.enter="search" v-model="txtVoucherNo"></v-text-field> -->
                        </v-col>
                        <v-col cols="2">
                            <BaseInput outlined :label="$t('seq')" v-model="txtSeq" @keyPressEnter="search"/>
                            <!-- <v-text-field clearable dense outlined hide-details :label="$t('seq')" @keypress.enter="search" v-model="txtSeq"></v-text-field> -->
                        </v-col>
                    </v-row>
                    <!-- Table -->
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'voucher'">
                            <v-card tile v-resize="onResize">
                                <DataGridView ref="grid_data" :header="headers_voucher" sel_procedure="AC_SEL_6045050_VOUCHER_NC" select_mode="Single" :filter_paras="[
                        this.selectedCompany,
                        this.selectedBank,
                        this.from_date,
                        this.to_date,
                        this.selectedStatus,
                        this.selectedCurrency,
                        this.txtVoucherNo,
                        this.txtSeq,
                        this.tr_open_bal,
                        this.bk_open_bal,
                        this.txtAccountPK,
                        this.lstBizPlace
                    ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="selectInquiryRow" :filterRow="true" />
                            </v-card>
                        </v-col>
                    </v-row>
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0" v-show="this.selectedInquiryType == 'date'">
                            <v-card tile v-resize="onResize">
                                <DataGridView ref="grid_data_date" :header="headers_date" sel_procedure="AC_SEL_6045050_DATE_NO_CACHE" select_mode="Single" :filter_paras="[
                      this.selectedCompany,
                      this.selectedBank,
                      this.from_date,
                      this.to_date,
                      this.selectedStatus,
                      this.selectedCurrency,
                      this.txtVoucherNo,
                      this.txtSeq,
                      this.tr_open_bal,
                      this.bk_open_bal,
                      this.txtAccountPK,
                      this.lstBizPlace
                    ]" :is_allow_paste="false" :max_height="limitHeight" @cellDblClick="selectInquiryRow" :filterRow="true" />
                            </v-card>
                        </v-col>
                    </v-row>
                    <v-row align="center" justify="center">
                        <v-col cols="12" class="py-0">
                            <v-card tile v-resize="onResize">
                                <DxDataGrid style="width: 100%;" column-resizing-mode="widget" key-expr="PK" :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataSumList" :height="120" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :columns="buildGridSumHeader" :onRowPrepared="onRowPrepared">
                                    <DxPaging :page-size="dataSumList.length" />
                                    <DxSelection mode="multiple" v-if="multiSelectMode" />
                                    <DxSelection mode="single" v-if="!multiSelectMode" />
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
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        accountDialog: () => import("@/components/dialog/AccountDialog"),
        datePicker: () => import("@/components/control/DatePicker"),
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog")
    },
    data: () => ({
        selectedCompany: "",
        txtAccountCode: "",
        txtAccountName: "",
        txtAccountPK: "",
        companyList: [],
        selectedReportType: "", //the same as on form
        selectedStatus: "2", //confirm
        selectedAmtType: "book",
        selectedLanguage: "ENG",
        selectedBank: "",
        currencyList: [],
        selectedCurrency: "",
        reportTypeList: [],
        languageList: [],
        txtSeq: "",
        multiSelectMode: false,
        dataList: [],
        dataSumList: [],
        txtVoucherNo: "",
        bankList: [],
        selectedInquiryType: "voucher",
        from_date: "",
        to_date: "",
        precision: 0,
        statusList: [],
        seqArray: [],
        currentSeq: null,
        txtBookCcy: "",
        selectedPrintVoucherNo: "2",
        circularList: [],
        selectedCircular: "",
        bank_CCY: "",
        tr_open_bal: "",
        bk_open_bal: "",
        bizPlaceList: [],
        lstBizPlace: "",
        dateType: "month",
        month: "",
        sel_SumPos : "%",
        flag_rpt: false,
    }),

    watch: {

        _language(val) {
            this.selectedLanguage = val
        },
        // selectedBank(val) {
        //     this.bankList.forEach(e => {
        //         if (e.PK == val) {
        //             this.txtAccountPK = e.TAC_ABACCTCODE_PK;
        //             this.txtAccountCode = e.AC_CD + ' - ' + e.AC_NM;
        //             console.log( this.txtAccountCode)
        //             //  this.txtAccountName = e.AC_NM;
        //             this.bank_CCY = e.CCY;
        //             this.search();
        //         }
        //     });
        // },
        month(val) {
            if (val) {
                this.from_date = val + "01";
                this.to_date = val + this._maxDateOfMonth(val);
            }
        },
        selectedCurrency(val) {
            if (val != this.txtBookCcy) {
                this.selectedAmtType = "trans-book";
            }
            if (val == this.txtBookCcy) {
                this.selectedAmtType = "book";
            }
            //this.search();
        },
        selectedStatus() {
            //this.search();
        },

        selectedInquiryType() {
            this.search();
        },
        selectedCompany(val) {
            if (val) {
                this.Get_common(val);
            }
        },
        lstBizPlace(val)
        {
            if(val)
            {
              this._getDepositAccountByBiz();
            }
        }
    },
    async created() {

        this.getCompanyList();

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
            return this.windowHeight - 420;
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
            if (this.selectedAmtType == "book") {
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
                        caption: this.$t("book"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_BAL",
                                caption: this.$t("balance"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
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
                                caption: this.$t("foreign"),
                                width: "100"
                            },
                            {
                                dataField: "DESCRIPTION_LOCAL",
                                caption: this.$t("local"),
                                width: "100"
                            }
                        ]
                    }
                ];
            } else if (this.selectedAmtType == "trans-book") {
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
                        caption: this.$t("trans"),

                        columns: [{
                                dataField: "TR_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_BAL",
                                caption: this.$t("balance"),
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
                        caption: this.$t("book"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_BAL",
                                caption: this.$t("balance"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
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
                    }
                ];
            } else if (this.selectedAmtType == "trans") {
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
                        dataType: "date"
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
                        caption: this.$t("trans"),

                        columns: [{
                                dataField: "TR_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_BAL",
                                caption: this.$t("balance"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            }
                        ]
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
                    }
                ];
            }
            return head1;
        },
        headers_date() {
            let head1 = [];
            const self = this
            if (this.selectedAmtType == "trans-book") {
                head1 = [{
                        dataField: "STD_YMD",
                        caption: this.$t("trans_date"),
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
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_BAL",
                                caption: this.$t("balance"),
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
                        caption: this.$t("book"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_BAL",
                                caption: this.$t("balance"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
                    }
                ];
            } else if (this.selectedAmtType == "trans") {
                head1 = [{
                        dataField: "STD_YMD",
                        caption: this.$t("trans_date"),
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
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_BAL",
                                caption: this.$t("balance"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            }
                        ]
                    }
                ];
            } else if (this.selectedAmtType == "book") {
                head1 = [{
                        dataField: "STD_YMD",
                        caption: this.$t("trans_date"),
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
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, self.precision)}`;
                        }
                    },
                    {
                        dataField: "",
                        caption: this.$t("book"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_BAL",
                                caption: this.$t("balance"),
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
        },
        buildGridHeader() {
            self = this;
            let head1 = [];
            if (this.selectedInquiryType == "date") {
                if (this.selectedAmtType == "trans-book") {
                    head1 = [{
                            dataField: "STD_YMD",
                            caption: this.$t("trans_date"),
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
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_BAL",
                                    caption: this.$t("balance"),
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
                            caption: this.$t("book"),

                            columns: [{
                                    dataField: "BK_AMT_DR",
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_BAL",
                                    caption: this.$t("balance"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                }
                            ]
                        }
                    ];
                } else if (this.selectedAmtType == "trans") {
                    head1 = [{
                            dataField: "STD_YMD",
                            caption: this.$t("trans_date"),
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
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_BAL",
                                    caption: this.$t("balance"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                }
                            ]
                        }
                    ];
                } else if (this.selectedAmtType == "book") {
                    head1 = [{
                            dataField: "STD_YMD",
                            caption: this.$t("trans_date"),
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
                            customizeText: function ({
                                value
                            }) {
                                return `${self._formatNumber(value, self.precision)}`;
                            }
                        },
                        {
                            dataField: "",
                            caption: this.$t("book"),

                            columns: [{
                                    dataField: "BK_AMT_DR",
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_BAL",
                                    caption: this.$t("balance"),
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
            } else if (this.selectedInquiryType == "voucher") {
                if (this.selectedAmtType == "book") {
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
                            caption: this.$t("book"),

                            columns: [{
                                    dataField: "BK_AMT_DR",
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_BAL",
                                    caption: this.$t("balance"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                }
                            ]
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
                                    caption: this.$t("foreign"),
                                    width: "100"
                                },
                                {
                                    dataField: "DESCRIPTION_LOCAL",
                                    caption: this.$t("local"),
                                    width: "100"
                                }
                            ]
                        }
                    ];
                } else if (this.selectedAmtType == "trans-book") {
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
                            caption: this.$t("trans"),

                            columns: [{
                                    dataField: "TR_AMT_DR",
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_BAL",
                                    caption: this.$t("balance"),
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
                            caption: this.$t("book"),

                            columns: [{
                                    dataField: "BK_AMT_DR",
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                },
                                {
                                    dataField: "BK_BAL",
                                    caption: this.$t("balance"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, self.precision)}`;
                                    }
                                }
                            ]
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
                        }
                    ];
                } else if (this.selectedAmtType == "trans") {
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
                            dataType: "date"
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
                            caption: this.$t("trans"),

                            columns: [{
                                    dataField: "TR_AMT_DR",
                                    caption: this.$t("deposit"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_AMT_CR",
                                    caption: this.$t("withdraw"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                },
                                {
                                    dataField: "TR_BAL",
                                    caption: this.$t("balance"),
                                    customizeText: function ({
                                        value
                                    }) {
                                        return `${self._formatNumber(value, 2)}`;
                                    }
                                }
                            ]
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
                        }
                    ];
                }
            }
            return head1;
        },
        buildGridSumHeader() {
            let head1 = [];
            const self = this;
            if (this.selectedAmtType == "book") {
                head1 = [{
                        dataField: "BK_OPEN_BAL",
                        caption: this.$t("open_bal"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, self.precision)}`;
                        }
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy")
                    },
                    {
                        dataField: "",
                        caption: this.$t("book"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_BAL",
                                caption: this.$t("balance"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
                    }
                ];
            } else if (this.selectedAmtType == "trans") {
                head1 = [{
                        dataField: "TR_OPEN_BAL",
                        caption: this.$t("open_bal"),
                        customizeText: function ({
                            value
                        }) {
                            return `${self._formatNumber(value, 2)}`;
                        }
                    },
                    {
                        dataField: "CCY",
                        caption: this.$t("ccy")
                    },
                    {
                        dataField: "",
                        caption: this.$t("trans"),

                        columns: [{
                                dataField: "TR_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_BAL",
                                caption: this.$t("balance"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            }
                        ]
                    }
                ];
            } else if (this.selectedAmtType == "trans-book") {
                head1 = [{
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
                                dataField: "BK_OPEN_BAL",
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
                        dataField: "CCY",
                        caption: this.$t("ccy")
                    },
                    {
                        dataField: "",
                        caption: this.$t("trans"),

                        columns: [{
                                dataField: "TR_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, 2)}`;
                                }
                            },
                            {
                                dataField: "TR_BAL",
                                caption: this.$t("balance"),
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
                        caption: this.$t("book"),

                        columns: [{
                                dataField: "BK_AMT_DR",
                                caption: this.$t("deposit"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_AMT_CR",
                                caption: this.$t("withdraw"),
                                customizeText: function ({
                                    value
                                }) {
                                    return `${self._formatNumber(value, self.precision)}`;
                                }
                            },
                            {
                                dataField: "BK_BAL",
                                caption: this.$t("balance"),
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
    mounted() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
    },
    methods: {

        async Get_common(val) {
            const commoncode = await this._getCommonCode2(["ACAB0110", "EACBK001", "COAB0070", "ACBG0040", "AC150001"], val);
            this.currencyList = commoncode[0];
            const result = commoncode[0];
            result.forEach(e => {
                if (e.DEF_YN == "Y") {
                    this.precision = e.VAL3;
                }
            });
            //this.reportTypeList = commoncode[1];
            //this.selectedReportType = this.reportTypeList[0].CODE;
            const result_reportTypeList = await this._getCommonCode('EACBK001', ''); 
            this.reportTypeList = result_reportTypeList;
            this.reportTypeList.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.selectedReportType = e.CODE;
                }
            });
            //this.languageList = commoncode[2];
            //this.selectedLanguage = this.curLang.CODE;
            const result_Lang = await this._getCommonCode('COAB0070', ''); 
            this.languageList = result_Lang;
            this.selectedLanguage = this.curLang.CODE;
            const result_status = await this._getCommonCode('ACBG0010', '');
            this.statusList = [...result_status.filter(x => x.VAL1 == 'Y')];
            const result_bookccy = commoncode[3];
            result_bookccy.forEach(e => {
                if (e.DEF_YN == "Y") {
                    this.txtBookCCY = e.CODE;
                    //seft.precision = e.VAL3;
                }
            });
            //this.circularList = commoncode[4];
            //this.selectedCircular = this.circularList[0].CODE;
            const result_circularList = await this._getCommonCode('AC150001', ''); 
            this.circularList = result_circularList;
            this.circularList.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.selectedCircular = e.CODE;
                }
            });
            //this.getAccountCode(commoncode[1][0].VAL5);
            const resultAcc = await this._getCommonCode('EACBK001', ''); 
            resultAcc.forEach((e) => {
                if (e.DEF_YN == "Y") {
                    this.getAccountCode(e.VAL5);
                }
            });
        },
        async getAccountCode(_p_Account_CD)
        {
            const dso = {  type: "list",  selpro: "SYS_SEL_ACCOUNT_CODE",para: [_p_Account_CD,this.from_date.substring(0,6),'','','Y'] };
            const result = await this._dsoCall(dso, "select", false);
            if (result.length > 0)
            {
                this.txtAccountCode = result[0].AC_CD + ' - ' + result[0].AC_NM;
                this.txtAccountName = result[0].AC_NM;
                this.txtAccountPK   = result[0].PK;
                this._getDepositAccountByBiz(this.selectedCompany, this.txtAccountPK, this.lstBizPlace);
            }
        },
        async onChangeBank(){
            console.log(this.selectedBank);
            this.bankList.forEach(e => {
                if (e.PK == this.selectedBank) {
                    this.txtAccountPK = e.TAC_ABACCTCODE_PK;
                    this.txtAccountCode = e.AC_CD + ' - ' + e.AC_NM;
                    console.log( this.txtAccountCode)
                    //  this.txtAccountName = e.AC_NM;
                    this.bank_CCY = e.CCY;
                    //this.search();
                }
            });
        },
         async getGetBankList() {
            this.bankList = await this._getDepositAccount(this.selectedCompany);
            if (this.bankList.length > 0) {
                this.selectedBank = this.bankList[0].PK;
                this.txtAccountPK = this.bankList[0].TAC_ABACCTCODE_PK;
                this.txtAccountCode = this.bankList[0].AC_CD + ' - ' + this.bankList[0].AC_NM;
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
                this._getDepositAccountByBiz();
            }
        },
         async _getDepositAccountByBiz() {
          
            const dso_bank = {
                type: 'list',
                selpro: ' AC_6045050_BANK_LIST',
                para: [this.selectedCompany, this.txtAccountPK, this.lstBizPlace]
            }
            const res = await this._dsoCall(dso_bank, 'select', false) ;
            this.bankList = res; 
            if (this.bankList.length > 0) {
                this.selectedBank = this.bankList[0].PK;
            }
        },
 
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
       async mappingAccount(item) {
            this.txtAccountCode = item.AC_CD + ' - ' + item.AC_NM;
            this.txtAccountPK = item.PK;
            
            const dso_bank = {
                type: 'list',
                selpro: ' AC_6045050_BANK_LIST',
                para: [this.selectedCompany, 
                this.txtAccountPK, 
                this.lstBizPlace]
            }
             const res = await this._dsoCall(dso_bank, 'select', false) ;
            this.bankList = res; 
            if (this.bankList.length > 0) {  
                this.selectedBank = this.bankList[0].PK;
            }
            this.selectedCurrency = '';
        },
        onClearACC() {
            this.txtAccountCode = '';
            this.txtAccountName = '';
            this.txtAccountPK = '';
            this.getGetBankList();
        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data" && this.selectedInquiryType == "voucher") {
                this.currentSeq = data.PK
                // this.seqArray = this.dataList.map(x => x.PK)
                this.seqArray = this.$refs.grid_data.getDataSource().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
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
               this.selectedCompany = this.companyList[0].PK
            } else {
                this.companyList = [];
                this.selectedCompany = "";
            }
            const dso_bizplace_list = {
                type: 'list',
                selpro: 'SYS_SEL_BIZ_PLACE_V2',
                para: [this.selectedCompany, this.user.PK]
            }
            this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false);
            if (this.bizPlaceList.length > 0) {
                this.lstBizPlace = this.bizPlaceList[0].PK;
            }
        },
        async search() {
            if (!this.txtAccountPK) {
                this.showNotification(
                    "warning",
                    this.$t("please_select_account"),
                    "",
                    10000
                );
                return;
            }
            let dso = {
                type: "grid",
                selpro: "ac_sel_6045050_sum",
                para: [
                    this.selectedCompany,
                    this.selectedBank,
                    this.from_date,
                    this.to_date,
                    this.selectedStatus,
                    this.selectedCurrency,
                    this.txtVoucherNo,
                    this.txtSeq,
                    this.txtAccountPK,
                    this.lstBizPlace
                ]
            };
            let result = await this._dsoCall(dso, "select", false);
            if (result && result.length > 0) {
                this.dataSumList = result;
                this.tr_open_bal = Number(this.dataSumList[0].TR_OPEN_BAL)
                this.bk_open_bal = Number(this.dataSumList[0].BK_OPEN_BAL)
            } else {
                this.dataSumList = [];
                this.tr_open_bal = 0;
                this.bk_open_bal = 0;
            }
            
            if (this.selectedInquiryType == "date") {
                this.$refs.grid_data_date.loadData();

            } else if (this.selectedInquiryType == "voucher") {
                this.$refs.grid_data.loadData();
            }
        },

        async onPrint() {
            this.flag_rpt = true;
            var report_info = this.reportTypeList.find(x => x.CODE == this.selectedReportType);
            var company_info = this.companyList.find(x => x.PK == this.selectedCompany);
            var BizPlace_info      = this.bizPlaceList.find(x => x.PK == this.lstBizPlace); 
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                this.flag_rpt = false;
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK001";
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
                P_CIRCULARS: this.selectedCircular,
                P_PRINT_VOUCHER_NO: this.selectedPrintVoucherNo,
                P_LANG: this.selectedLanguage,
                P_BANK: this.selectedBank,
                P_BANK_CCY: this.bank_CCY,
                P_TCO_BUSPLACE_PK: this.lstBizPlace,
                P_BIZ_ID: BizPlace_info.NAME, P_BIZ_NM: BizPlace_info.LOC_NM, P_BIZ_TAX: BizPlace_info.TAX_CD, P_BIZ_ADD: BizPlace_info.ADDR_NM1
            }];
            var file_nm =   report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
