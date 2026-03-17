<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card tile>
                        <v-container fluid class="py-1">
                            <v-row dense align="center" justify="space-between" v-if="false">
                                <v-col lg="8" cols="12">

                                </v-col>
                                <v-col lg="4" cols="12">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="sync" :btn_text="$t('send')" :disabled="true" v-if="false" @onclick="onFlowsSendArticle" />

                                        <!-- Copy -->
                                        <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onSave" v-if="false" :disabled="true" />
                                        <BaseButton icon_type="view" :btn_text="$t('view')" :disabled="true" v-if="false" @onclick="onView()" />
                                        <!-- Confirm -->
                                        <BaseButton icon_type="confirm" :btn_text="$t('process')" :disabled="true" v-if="false" @onclick="onProcess()" />
                                        <!-- Replace -->
                                        <BaseButton icon_type="sync" :btn_text="$t('reverse')" :disabled="true" v-if="false" @onclick="onReplicate()" />
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <!-- Company -->
                                <v-col lg="2" cols="12">
                                    <v-select clearable dense hide-details item-value="TAX_CODE" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="OnChangeCompany"></v-select>
                                </v-col>
                                <!-- Biz Place -->
                                <v-col lg="2" cols="12">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBiz_Place"></v-select>
                                </v-col>
                                <!-- Proposed From/To -->
                                <v-col lg="1" cols="12" class="d-flex align-center">
                                    <datePicker :label="$t('month')" :type="'month'" @returnValue="month = $event">
                                    </datePicker>
                                </v-col>
                                <!-- Proposed From/To -->
                                <v-col lg="3" cols="12" class="d-flex align-center">
                                    <date-picker :label="$t('trans_date_from')" :inputValue="transDateFrom" @returnValue="transDateFrom = $event" :defaultType="'startOfMonth'"></date-picker>
                                    <div class="mx-1"></div>
                                    <date-picker :label="$t('trans_date_to')" :inputValue="transDateTo" @returnValue="transDateTo = $event" :defaultType="'endOfMonth'"></date-picker>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <BaseSelect :label="$t('voucher_io')" v-model="lstVoucherIO" :lstData="voucherIOList" item-value="CODE" item-text="NAME" />
                                </v-col>
                                <v-col cols="2">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
                                    </div>
                                </v-col>
                            </v-row>
                            <v-row dense align="center" justify="space-between">
                                <!-- Customer -->
                                <v-col lg="2" cols="12">
                                    <BaseInput :label="$t('customer')" v-model="txtCustomer_CD" @dblClick="$refs.partnerDialog.dialogIsShow = true">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="$refs.partnerDialog.dialogIsShow = true">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="txtCustomer_CD = ''">mdi-eraser</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <!-- From NO-->
                                <v-col lg="1" cols="12">
                                    <v-text-field dense hide-details :label="$t('form_no')" v-model="txtForm_No"></v-text-field>
                                </v-col>
                                <!-- Serial / Invoice No -->
                                <v-col lg="1" cols="12">
                                    <v-text-field dense hide-details :label="$t('serial_no')" v-model="txtSerial_No"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details  :label="$t('invoice_no')" v-model="txtInvoice_No"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details class="mr-2" :label="$t('document_no')" v-model="txtDocumentNo"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <BaseSelect :label="$t('voucher_type')" v-model="lstVoucherType" :lstData="voucherTypeList" item-value="CODE" item-text="NAME" />
                                </v-col>
                                <v-col lg="3" sm="12" cols="12" class="d-flex align-center">
                                    <GwImportExcelFile :label="$t('import_ar_invoice')" :impMultipleTemp="imp_MultipleTemp" :impCboTemp="cboTemplate" @onrtnseltemp="selTemplate = $event" :impAddParam="[this.lstCompany, this.lstBiz_Place, this.lstVoucherIO,this.lstVoucherType]" @onAfterImport="onAfterImport" />
                                </v-col>

                                <v-col cols="1">
                                    <div class="error--text font-weight-bold">
                                        {{ $t("total_rows") }}: {{ total_rows }}
                                    </div>
                                </v-col>
                            </v-row>

                            <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('process_yn')" v-if="false" :items="processYNList" v-model="lstProcessYN"></v-select>
                            <BaseSelect :label="$t('purpose_account')" v-model="lstMCode" :lstData="mCodeList" v-if="false" item-value="CODE" item-text="NAME">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onFill">mdi-content-duplicate</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseSelect>
                            <BaseInput :label="$t('m_code')" v-model="txt_AccCd_CR_VAT" v-if="false" @dblClick="$refs.accountDialog1.dialogIsShow = true">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="$refs.accountDialog1.dialogIsShow = true">mdi-window-restore</v-icon>
                                        </template>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="txt_AccNm_CR_VAT = '', txt_AccCd_CR_VAT = '', txt_AccPk_CR_VAT = ''">mdi-eraser</v-icon>
                                        </template>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="onMCode">mdi-content-duplicate</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                            <v-row dense align="center" justify="space-between">
                                <v-col cols="4">
                                    <v-text-field clearable dense hide-details :label="$t('supply_amount')" v-model="txtSupply_Amount" format="###,###,###.##" v-show="true"></v-text-field>
                                </v-col>
                                <v-col cols="4">
                                    <v-text-field clearable dense hide-details :label="$t('tax_amount')" v-model="txtTax_Amount" format="###,###,###.##" v-show="true"></v-text-field>
                                </v-col>
                                <v-col cols="4">
                                    <v-text-field clearable dense hide-details :label="$t('total_amount')" v-model="txtTotal_Amount" format="###,###,###.##" v-show="true"></v-text-field>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <DataGridView column-resizing-mode="widget" ref="gridSearch" :auto_load="false" select_mode="Multiple" :max_height="limitHeight" :header="deInquiryHeaders" @setDataSource="onAfterLoad" sel_procedure="AC_SEL_6093100_1_NOCACHE" upd_procedure="ac_upd_6093100_5" :filter_paras="[
                                this.lstCompany,
                                this.lstBiz_Place,
                                this.transDateFrom,
                                this.transDateTo,
                                this.txtForm_No,
                                this.txtSerial_No,
                                this.txtCustomer_CD,
                                this.txtDocumentNo,
                                this.lstProcessYN,
                                this.lstVoucherIO,
                                this.lstVoucherType]" :update_paras="['PK',
                                                'TCO_COMPANY_PK',
                                                'TCO_BUSPLACE_PK',
                                                'INVOICE_DATE',
                                                'VOUCHER_NO',
                                                'BUYER_NAME',
                                                'TOTAT_AMOUNT',
                                                'INVOICE_STATUS',
                                                'ACCOUNT_REMARK',
                                                'VAT_AMOUNT',
                                                'NET_AMOUNT',
                                                'DIS_AMOUNT',
                                                'CCY',
                                                'BUYER_TAXCODE',
                                                'FORM_NO',
                                                'SERIAL_NO',
                                                'INVOICE_NO',
                                                'JE_SOURCE',
                                                'GROUP_KEY',
                                                'IMP_SEQ',
                                                'TAC_FILES_PK',
                                                'TR_TIME',
                                                'PROCESS_YN',
                                                'SELLER_NAME',
                                                'SELLER_TAXCODE',
                                                'TAC_ABACCTCODE_PK_DR',
                                                'TAC_ABACCTCODE_PK_CR_REV',
                                                'TAC_ABACCTCODE_PK_CR_VAT',]" @onSelectionChanged="selectionGrid" :filterRow="true" @cellDblClick="selectInquiryRow" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
    <account-dialog ref="accountDialog1" @returnAccountInfo="mappingAccountDR"></account-dialog>
    <account-slip-dialog ref="accountSlipDialog" :seqArray="seqArray" :currentSeq="currentSeq" />
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        AccountSlipDialog: () => import("@/components/dialog/AccountSlipDialog"),
        GwImportExcelFile: () => import("@/components/control/GwImportExcelFile.vue"),
        partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
        accountDialog: () => import("@/components/dialog/AccountDialog"),
    },

    data: () => ({
        btnPrint: true,
        txtDocumentNo: "",
        txtCustomer_CD: "",
        txtCustomer_NM: "",
        txtCustomer_Pk: "",
        txtPL_NM: "",
        seqArray: [],
        currentSeq: null,
        bizPlaceList: [],
        lstBiz_Place: "",
        txtForm_No: "",
        txtSerial_No: "",
        txtInvoice_No: "",
        companyList: [],
        lstCompany: null,
        voucherNo: "",
        seq: "",
        status: "2",
        transDateFrom: "",
        transDateTo: "",
        accCodeType: null,
        PK: "",
        inPK: "",
        in: "",
        lstMCode: "",
        mCodeList: [],
        dialogTitle: "",
        codeType: null,
        moreParas: [],
        dxg_gridSearch: [],
        reportTypeList: [],
        selectedReportType: "",
        tab: null,
        dailyEntryInquiryList: [],
        cashFlowAmtDirectList: [],
        cashFlowAmtIndirectList: [],
        dailyEntryACCDList: [],
        dailyEntryPartnerList: [],
        processYNList: [],
        lstProcessYN: "N",
        month: "",
        total_rows: 0,
        impEndCol: 15, // 18
        imp_template_file: 'report/60/97/rpt_6097030_TAX.xlsx', //'report/60/97/rpt_6097030_WB.xlsx'
        imp_store_prod: 'AC_IMP_6097030_UPLOAD_TAX', //AC_IMP_6097030_UPLOAD_WB
        arrGridData: [],

        flowProjectId: "220993",
        flowTitle: 'gVas System Test report article for user',
        flowContent: 'A/R incoice, A/P invoice report',
        flowFileName: 'AR-AP-Invoice Convert Data.xlsx',
        flowFileBase64String: '',
        lstImportData: "",
        importDataList: [],
        imp_MultipleTemp: true,
        selTemplate: [],
        cboTemplate: [],
        txt_AccNm_CR_VAT: "",
        txt_AccCd_CR_VAT: "",
        txt_AccPk_CR_VAT: "",
        voucherIOList: [],
        lstVoucherIO: "",
        voucherTypeList: [],
        lstVoucherType: "",
        txtSupply_Amount: 0,
        txtTax_Amount: 0,
        txtTotal_Amount: 0,
        selCompany: 0
    }),
    watch: {
        month(val) {
            if (val) {
                this.transDateFrom = val + "01";
                this.transDateTo = val + this._maxDateOfMonth(val);
            }
        },
        selTemplate(val) {
            // console.log('[vng-154/dvg] > file: 6097030.vue:350 > selTemplate > val', val);

        }
    },
    created() {
        this.getListCodes();
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.smAndUp) {
                return this.windowHeight - this.windowHeight * 0.32;
            }
        }, // this.windowHeight },
        deInquiryHeaders() {
            const self = this;
            let headerAR = [{
                    dataField: "NO",
                    caption: this.$t("no")
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no")
                },
                {
                    dataField: "BUYER_NAME",
                    caption: this.$t("buyer_company_name")
                },
                {
                    dataField: "TOTAL_AMOUNT",
                    caption: this.$t("total_amount"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "INVOICE_STATUS",
                    caption: this.$t("invoice_status"),
                },
                {
                    dataField: "PURPOSE_ACCOUNT",
                    caption: this.$t("purpose_account")
                },
                {
                    dataField: "PROJECT_SITE",
                    caption: this.$t("project_site")
                },
                {
                    dataField: "SUPPLY_AMOUNT",
                    caption: this.$t("supply_amount"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "TAX_AMOUNT",
                    caption: this.$t("tax_amount"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "CURRENCY",
                    caption: this.$t("currency")
                },
                {
                    dataField: "BUYER_TAXCODE",
                    caption: this.$t("buyer_taxcode")
                },
                {
                    dataField: "FORM_NO",
                    caption: this.$t("form_no")
                },

                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no")
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                },
                {
                    dataField: "ITEM_ORD",
                    caption: this.$t("item_ord"),
                },
                {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                },
                {
                    dataField: "UOM",
                    caption: this.$t("uom")
                },
                {
                    dataField: "QUANTITY",
                    caption: this.$t("quantity"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "UNIT_PRICE",
                    caption: this.$t("unit_price"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "DISCOUNT_RATIO",
                    caption: this.$t("discount_ratio")
                },
                {
                    dataField: "TAX_RATE",
                    caption: this.$t("tax_rate")
                },
                {
                    dataField: "LINE_AMOUNT",
                    caption: this.$t("line_amount"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "DISCOUNT_AMOUNT",
                    caption: this.$t("discount_amount"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "TAX_LINE_AMOUNT",
                    caption: this.$t("tax_line_amount"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "MCCQT",
                    caption: this.$t("mccqt")
                },
                {
                    dataField: "SIGNINGTIME_SALER",
                    caption: this.$t("signingtime_saler")
                },
                {
                    dataField: "SIGNINGTIME_TAX",
                    caption: this.$t("signingtime_tax")
                },
                {
                    dataField: "FORM_NO_REF",
                    caption: this.$t("form_no_ref")
                },

                {
                    dataField: "SERIAL_NO_REF",
                    caption: this.$t("serial_no_ref")
                },
                {
                    dataField: "INVOICE_NO_REF",
                    caption: this.$t("invoice_no_ref")
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description")
                },
                {
                    dataField: "PAYMENT_TERM",
                    caption: this.$t("payment_term")
                },
                {
                    dataField: "DUE_DATE",
                    caption: this.$t("due_date")
                },
                {
                    dataField: "NOTES",
                    caption: this.$t("notes")
                },
                {
                    dataField: "EX_RATE",
                    caption: this.$t("ex_rate")
                }

            ];

            let headerAR1 = [{
                    dataField: "INVOICE_STATUS",
                    caption: this.$t("invoice_status")
                },
                {
                    dataField: "INVOICE_TYPE_IO",
                    caption: this.$t("invoice_type_io")
                },
                {
                    dataField: "FORM_NO",
                    caption: this.$t("form_no")
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no")
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no")
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date")
                },
                {
                    dataField: "",
                    caption: this.$t("seller"),
                    columns: [{
                            dataField: "SALE_COMPANY_NAME",
                            caption: this.$t("sale_company_name")
                        },
                        {
                            dataField: "SALE_TAXCODE",
                            caption: this.$t("sale_taxcode")
                        },
                        {
                            dataField: "SALE_ADDRESS",
                            caption: this.$t("sale_address")
                        },
                        {
                            dataField: "SALE_BANK_ACCOUNT",
                            caption: this.$t("sale_bank_account")
                        },
                        {
                            dataField: "SALE_BANK_NAME",
                            caption: this.$t("sale_bank_name")
                        },
                        {
                            dataField: "SALE_PHONE",
                            caption: this.$t("sale_phone")
                        },
                    ]
                },
                {
                    dataField: "",
                    caption: this.$t("buyer"),
                    columns: [{
                            dataField: "BUYER_NAME",
                            caption: this.$t("buyer_name")
                        },
                        {
                            dataField: "BUYER_COMPANY_NAME",
                            caption: this.$t("buyer_company_name")
                        },
                        {
                            dataField: "BUYER_ADDRESS",
                            caption: this.$t("buyer_address")
                        },
                        {
                            dataField: "BUYER_TAXCODE",
                            caption: this.$t("buyer_taxcode")
                        },
                        {
                            dataField: "BUYER_BANK_NAME",
                            caption: this.$t("buyer_bank_name")
                        },
                        {
                            dataField: "BUYER_BANK_ACCOUNT",
                            caption: this.$t("buyer_bank_account")
                        },
                    ]
                },
                {
                    dataField: "ATTACHED_LIST_NO",
                    caption: this.$t("attached_list_no")
                },
                {
                    dataField: "ATTACHED_LIST_DATE",
                    caption: this.$t("attached_list_date")
                },
                {
                    dataField: "CURRENCY",
                    caption: this.$t("currency")
                },
                {
                    dataField: "PAYMENTS",
                    caption: this.$t("payments")
                }, {
                    dataField: "EX_RATE",
                    caption: this.$t("ex_rate")
                }, {
                    dataField: "",
                    caption: this.$t("item"),
                    columns: [{
                            dataField: "ITEM_ORD",
                            caption: this.$t("item_ord")
                        },
                        {
                            dataField: "ITEM_NATURE",
                            caption: this.$t("item_nature")
                        },
                        {
                            dataField: "ITEM_CODE",
                            caption: this.$t("item_code")
                        },
                        {
                            dataField: "ITEM_NAME",
                            caption: this.$t("item_name")
                        },
                        {
                            dataField: "UOM",
                            caption: this.$t("uom")
                        },
                        {
                            dataField: "QUANTITY",
                            caption: this.$t("quantity")
                        }, {
                            dataField: "UNIT_PRICE",
                            caption: this.$t("unit_price")
                        },
                        {
                            dataField: "DISCOUNT_RATIO",
                            caption: this.$t("discount_ratio")
                        },
                        {
                            dataField: "TAX_RATE",
                            caption: this.$t("tax_rate")
                        },
                        {
                            dataField: "SUPPLY_AMOUNT",
                            caption: this.$t("supply_amount")
                        },
                        {
                            dataField: "DISCOUNT_AMOUNT",
                            caption: this.$t("discount_amount")
                        },
                    ]
                },
                {
                    dataField: "VAT_RATE",
                    caption: this.$t("vat_rate")
                },
                {
                    dataField: "TOTAL_AMOUNT",
                    caption: this.$t("total_amount")
                },
                {
                    dataField: "TAX_AMOUNT",
                    caption: this.$t("tax_amount")
                },
                {
                    dataField: "TOTAL_AMT_BEF_VAT",
                    caption: this.$t("total_amt_bef_vat")
                },
                {
                    dataField: "TOTAL_VAT_AMT",
                    caption: this.$t("total_vat_amt")
                },
                {
                    dataField: "FEE_NAME",
                    caption: this.$t("fee_name")
                },
                {
                    dataField: "FEE_AMOUNT",
                    caption: this.$t("fee_amount")
                },
                {
                    dataField: "TOTAL_DISCOUNT_AMT",
                    caption: this.$t("total_discount_amt")
                },
                {
                    dataField: "TOTAL_AMT_IN_NUMBER",
                    caption: this.$t("total_amt_in_number")
                },
                {
                    dataField: "AMOUNT_IN_WORD",
                    caption: this.$t("amount_in_word")
                },
                {
                    dataField: "CQT_CODE",
                    caption: this.$t("cqt_code")
                },
                {
                    dataField: "SIGNINGTIME_SALER",
                    caption: this.$t("signingtime_saler")
                },
                {
                    dataField: "BUYER_SIGN",
                    caption: this.$t("buyer_sign")
                },
                {
                    dataField: "CQT_SIGN_TIME",
                    caption: this.$t("cqt_sign_time")
                },
                {
                    dataField: "NATURE",
                    caption: this.$t("nature")
                }, {
                    dataField: "INVOICE_TYPE_IO_REF",
                    caption: this.$t("invoice_type_io_ref")
                },
                {
                    dataField: "FORM_NO_REF",
                    caption: this.$t("form_no_ref")
                },
                {
                    dataField: "SERIAL_NO_REF",
                    caption: this.$t("serial_no_ref")
                },
                {
                    dataField: "INVOICE_NO_REF",
                    caption: this.$t("invoice_no_ref")
                },
                {
                    dataField: "INVOICE_DATE_REF",
                    caption: this.$t("invoice_date_ref")
                },
                {
                    dataField: "PURPOSE_ACCOUNT",
                    caption: this.$t("purpose_account")
                },
                {
                    dataField: "DESCRIPTION",
                    caption: this.$t("description")
                }, {
                    dataField: "PROJECT_SITE",
                    caption: this.$t("project_site")
                },
                {
                    dataField: "PAYMENT_METHOD",
                    caption: this.$t("payment_method")
                },
                {
                    dataField: "PAYMENT_TERM",
                    caption: this.$t("payment_term")
                },
                {
                    dataField: "DUE_DATE",
                    caption: this.$t("due_date")
                },
                {
                    dataField: "BALANCE",
                    caption: this.$t("balance")
                },
                {
                    dataField: "APPROVAL_REF",
                    caption: this.$t("approval_ref")
                },
                {
                    dataField: "REQUESTOR",
                    caption: this.$t("requestor")
                },
                {
                    dataField: "VOUCHER_TYPE",
                    caption: this.$t("voucher_type")
                },
                {
                    dataField: "INVOICE_TYPE",
                    caption: this.$t("invoice_type")
                },
                {
                    dataField: "COMP_ADDRESS",
                    caption: this.$t("comp_address")
                },
                {
                    dataField: "COMP_ID",
                    caption: this.$t("comp_id")
                },
                {
                    dataField: "COMP_NAME",
                    caption: this.$t("comp_name")
                },
                {
                    dataField: "COMP_NATION",
                    caption: this.$t("comp_nation")
                },
                {
                    dataField: "COMP_PK",
                    caption: this.$t("comp_pk")
                },
                {
                    dataField: "COMP_TAX",
                    caption: this.$t("comp_tax")
                },
                {
                    dataField: "TCO_BUSPLACE_PK",
                    caption: this.$t("tco_busplace_pk")
                },
                {
                    dataField: "VOUCHER_NO",
                    caption: this.$t("voucher_no")
                }
            ];
            let rtnHeaderAR = headerAR;
            if (this.selTemplate.CODE == "OSWBAR1") {
                rtnHeaderAR = headerAR1;
            }
            return rtnHeaderAR;
        },
    },

    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: "list",
                selpro: "SYS_SEL_LIST_COMPANY",
                para: [this.user.PK],
            };
            this.companyList = await this._dsoCall(dso_company_list, "select", false);
            this.lstCompany = this.companyList[0].TAX_CODE;
            this.selCompany = this.companyList[0].PK;

            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.selCompany],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.lstBiz_Place = this.bizPlaceList[0] ? this.bizPlaceList[0].PK : "";

            const commoncode = await this._getCommonCode3(
                [
                    "ACJS0300",
                    "ACJS0310",
                    "ACJS0320",
                    "ACJS0330"
                ],
                this.selCompany
            );
            this.voucherIOList = commoncode[0];
            this.lstVoucherIO = "O";

            this.processYNList = commoncode[1];
            this.lstProcessYN = "N";

            let res_data_com = [];
            res_data_com = commoncode[2];

            if (res_data_com.length > 0) {
                res_data_com.forEach((x) => {
                    // if (x.DESCRIPTION === "WBINVOICE" && x.CODE === "OSWBAR") {
                    //     this.cboTemplate.push(x);

                    // }
                    if (x.NUM1 === "6093100") {
                        this.cboTemplate.push(x);
                    }
                });
            }
            // console.log(this.cboTemplate);
            let res_data_expense = [];
            res_data_expense = commoncode[3];

            if (res_data_expense.length > 0) {
                res_data_expense.forEach((x) => {
                    if (x.DESCRIPTION === "EXPENSE") {
                        this.voucherTypeList.push(x);
                    }
                });
            }
            this.voucherTypeList.push({
                "CODE": "ALL",
                "NAME": this.$t('select_all')
            });
            this.lstVoucherType = "ALL";

        },
        async OnChangeCompany() {

            this.companyList.forEach(e => {
                if (e.TAX_CODE == this.lstCompany) {
                    this.selCompany = e.PK;
                }
            });
            // this.selCompany = this.lstCompany;

            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.selCompany],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.lstBiz_Place = this.bizPlaceList[0] ? this.bizPlaceList[0].PK : "";

            const dso = {
                type: "list",
                updpro: "ac_sel_voucher_type",
                para: [this.selCompany,
                    "ACBG0130",
                    "AR,AP"
                ],
            };
            this.voucherTypeList = await this._dsoCall(dso, "process", false);
            if (this.voucherTypeList.length > 0) {
                this.voucherTypeList.push({
                    "CODE": "ALL",
                    "NAME": this.$t('select_all')
                });
                this.lstVoucherType = "ALL";
            }

        },
        onSearch() {
            this.search();
        },

        async search() {
            this.$refs.gridSearch.loadData();
        },

        mappingPartner(value) {
            (this.txtCustomer_Pk = value.PK),
            (this.txtCustomer_CD = value.PARTNER_ID),
            (this.txtCustomer_NM = value.PARTNER_NAME);
        },

        save() {},

        handleReturnedAccount(data) {},

        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        openPLUnitDialog() {
            this.$refs.refPLCenter.dialogIsShow = true;
        },
        /*---------------openItemDialog--------------------- */
        openGroupItemtDialog() {
            this.$refs.groupItemDialog.dialogIsShow = true;
        },

        openCodeDialog(type) {
            this.$refs.directInDialog.dialogIsShow = true;
            this.codeType = type;
            if (type === "direct") {
                this.dialogTitle = this.$t("direct_code");
                this.moreParas = ["EACAB022"];
            } else {
                this.dialogTitle = this.$t("indirect_code");
                this.moreParas = ["EACAB026"];
            }
        },
        onCellPrepared({
            column,
            cellElement,
            rowType
        }) {
            if (
                (rowType === "data" && column.dataField === "VAT_RATE") ||
                column.dataField === "SERIAL_NO" ||
                column.dataField === "ACCD_DR" ||
                column.dataField === "ACCD_CR1" ||
                column.dataField === "ACCD_CR2" ||
                column.dataField === "ITEM_UOM"
            ) {
                cellElement.style.textAlign = "center";
            }
        },
        async onAfterLoad() {
            this.total_rows = this.$refs.gridSearch.getDataSource().length;
            if (this.$refs.gridSearch.getDataSource().length > 0) {
                const dso_mcode_list = {
                    type: "list",
                    selpro: "SYS_SEL_LIST_MCODE",
                    para: [this.$refs.gridSearch.getDataSource()[0].BUYER_TAXCODE],
                };
                this.mCodeList = await this._dsoCall(
                    dso_mcode_list,
                    "select",
                    false
                );

            }

            let total_amt = 0,
                total_vat_amt = 0,
                total_supply_amt = 0;
            for (var i = 0; i < this.$refs.gridSearch.getDataSource().length; i++) {
                // console.log(this.$refs.gridSearch.getDataSource()[i]);

                total_supply_amt += Number(this.$refs.gridSearch.getDataSource()[i].SUPPLY_AMOUNT);
                total_vat_amt += Number(this.$refs.gridSearch.getDataSource()[i].TAX_AMOUNT);
                total_amt += Number(this.$refs.gridSearch.getDataSource()[i].TOTAL_AMOUNT);

            }
            this.txtSupply_Amount = this._formatNumber(total_supply_amt, 0);
            this.txtTax_Amount = this._formatNumber(total_vat_amt, 0);
            this.txtTotal_Amount = this._formatNumber(total_amt, 0);

        },
        handleReturnedCode(data) {},
        onAfterImport() {},
        onView() {
            if (this.sale_taxcode == "") {
                this.showNotification("warning", this.$t("please_input_sale_taxcode"), '');
                return;
            }
            if (this.seller_name == "") {
                this.showNotification("warning", this.$t("please_input_seller_name"), '');
                return;
            }
            this.$axios
                .$post("dso/callproc", {
                    proc: "ACC_PRO_6097030_2",
                    para: [
                        this.lstCompany,
                        this.lstBiz_Place,
                        this.transDateFrom,
                        this.transDateTo,
                        this.txtForm_No,
                        this.txtSerial_No,
                        this.txtCustomer_CD,
                        this.txtDocumentNo,
                        this.lstProcessYN
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 10000);
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });
        },
        onProcess() {
            this.$axios
                .$post("dso/callproc", {
                    proc: "ACC_PRO_6097030_3",
                    para: [
                        this.lstCompany,
                        this.lstBiz_Place,
                        this.transDateFrom,
                        this.transDateTo,
                        this.txtForm_No,
                        this.txtSerial_No,
                        this.txtCustomer_CD,
                        this.txtDocumentNo,
                        this.lstProcessYN
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 10000);
                        this.onView();
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });
        },
        onReplicate() {
            this.$axios
                .$post("dso/callproc", {
                    proc: "ACC_PRO_6097030_4",
                    para: [
                        this.lstCompany,
                        this.lstBiz_Place,
                        this.transDateFrom,
                        this.transDateTo,
                        this.txtForm_No,
                        this.txtSerial_No,
                        this.txtCustomer_CD,
                        this.txtDocumentNo,
                        this.lstProcessYN
                    ],
                })
                .then((res) => {
                    if (res) {
                        this.showNotification("success", this.$t("process_success"), "", 10000);
                    } else {
                        this.showNotification('danger', `${this.$t('process_failed_at_file')}`, res.data.message, 5000)
                    }
                });
        },
        onSave() {
            this.$refs.gridSearch.saveData();
        },
        selectionGrid({
            selectedRowsData
        }) {
            this.arrGridData = selectedRowsData.map(x => x.PK);
        },
        onFill() {
            for (let i = 0; i < this.arrGridData.length; i++) {
                this.$refs.gridSearch.setCellValue("M_CODE", this.lstMCode, this.arrGridData[i]);
            }
        },

        async onFlowsSendArticle() {
            this.flowFileName = "Webcash Genuwin" + "AR-AP Invoice" + " vng-154" + ".xlsx";
            this.flowFileBase64String = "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";

            const result = this._FlowsSendArticle(this.flowProjectId, this.flowTitle, this.flowContent, this.flowFileName, this.flowFileBase64String);

        },
        selectInquiryRow({
            rowType,
            data
        }) {
            if (rowType === "data") {
                this.currentSeq = data.PK
                this.seqArray = this.$refs.gridSearch.getDataSource().map(x => x.PK)
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        },
        onMCode() {

        },
        mappingAccountDR() {

        }

    },
};
</script>
