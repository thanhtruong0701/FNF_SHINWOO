<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card tile>
                        <v-container fluid class="py-1">
                            <v-row dense align="center" justify="space-between">
                                <!-- Company -->
                                <v-col lg="2" sm="6" cols="12">
                                    <v-select clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="OnChangeCompany"></v-select>
                                </v-col>
                                <!-- Biz Place -->
                                <v-col lg="2" cols="12">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBiz_Place"></v-select>
                                </v-col>
                                <!-- Proposed From/To -->
                                <v-col lg="1" sm="12" cols="12" class="d-flex align-center">
                                    <datePicker :label="$t('month')" :type="'month'" @returnValue="month = $event"></datePicker>
                                </v-col>
                                <!-- Proposed From/To -->
                                <v-col lg="2" sm="12" cols="12" class="d-flex align-center">
                                    <date-picker :label="$t('trans_date_from')" :inputValue="transDateFrom" @returnValue="transDateFrom = $event" :defaultType="'startOfMonth'"></date-picker>
                                    <div class="mx-1"></div>
                                    <date-picker :label="$t('trans_date_to')" :inputValue="transDateTo" @returnValue="transDateTo = $event" :defaultType="'endOfMonth'"></date-picker>
                                </v-col>
                                <!-- Origin -->
                                <v-col lg="1" cols="12">
                                    <BaseSelect :label="$t('origin')" v-model="lstOrigin" :lstData="originList" item-text="TEXT" item-value="PK" />
                                    <!-- <v-select
                      dense
                      hide-details
                      item-value="PK"
                      item-text="TEXT"
                      :label="$t('origin')"
                      :items="originList"
                      v-model="lstOrigin"
                    ></v-select> -->
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('slip_status')" :items="slipStatusList" v-model="lstSlip_Status"></v-select>
                                </v-col>
                                <!-- Customer -->
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('customer_code')" v-model="txtCustomer_CD" @dblclick="openPartnerDialog"></v-text-field>
                                    <v-text-field v-show="false" readonly :label="$t('customer_code')" v-model="txtCustomer_Pk"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field dense hide-details readonly :label="$t('customer_name')" v-model="txtCustomer_NM"></v-text-field>
                                </v-col>
                                <!-- From NO-->
                                <v-col lg="1" cols="12">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('form_no')" :items="fromNoList" v-model="lstFrom_No" @change="onChange"></v-select>
                                </v-col>
                                <!-- Serial / Invoice No -->
                                <v-col lg="1" cols="12">
                                    <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('serial_no')" :items="serialNoList" v-model="lstSerial_No"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details readonly :label="$t('invoice_no')" v-model="txtInvoice_No"></v-text-field>
                                </v-col>
                                <!-- EStatus -->
                                <v-col lg="1" cols="12">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('ei_status')" :items="eiStatusList" v-model="lstEiStatus"></v-select>
                                </v-col>
                                <!-- Invoice Type -->
                                <v-col lg="1" cols="12">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('invocie_type')" :items="invoiceTypeList" v-model="lstInvoiceType"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details class="mr-2" :label="$t('voucher_no')" v-model="txtVoucherNo"></v-text-field>
                                </v-col>
                                <!-- Voucher No/Seq -->
                                <v-col lg="1" sm="12" cols="12" class="d-flex align-center">
                                    <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSeq"></v-text-field>
                                </v-col>
                                <!-- Language -->
                                <v-col lg="1" sm="6" cols="12">
                                    <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('language')" :items="languageList" v-model="selectedLang"></v-select>
                                </v-col>
                                <!-- PL -->
                                <v-col lg="1" cols="12">
                                    <v-text-field v-model="txtPL_PK" v-show="false"></v-text-field>
                                    <v-text-field clearable dense hide-details :label="$t('pl_cd')" @dblclick="openPLUnitDialog" v-model="txtPL_CD"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field dense hide-details readonly :label="$t('pl_nm')" v-model="txtPL_NM"></v-text-field>
                                </v-col>
                                <!--Report Type -->
                                <v-col lg="1" cols="12">
                                    <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('report_type')" :items="reportTypeList" v-model="lstReport_Type"></v-select>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('net_amount')" v-model="txtNet_Trans" format="###,###,###.##"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('book_amount')" v-model="txtNet_Book" format="###,###,###.##"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('vat_net_amount')" v-model="txtTotal_Vat_Trans" format="###,###,###.##"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('vat_book_amount')" v-model="txtTotal_Vat_Book" format="###,###,###.##"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('total_net_amount')" v-model="txtTotal_Trans" format="###,###,###.##"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('total_book_amount')" v-model="txtTotal_Book" format="###,###,###.##"></v-text-field>
                                </v-col>
                                <!-- Item -->
                                <v-col lg="3" cols="12">
                                    <BaseInput dense hide-details :placeholder="$t('doubleclick_to_get_data')" :label="$t('item')" @dblclick="openGroupItemtDialog" v-model="txtItem_NM">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openGroupItemtDialog">mdi-window-restore</v-icon>
                                                </template>
                                                <span>{{ $t('show_item') }}</span>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearItem">mdi-eraser</v-icon>
                                                </template>
                                                <span>{{ $t('reset') }}</span>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>

                                <!-- <v-col lg="1" cols="12">
                    <v-text-field
                      v-model="txtItem_PK"
                      v-show="false"
                    ></v-text-field>
                    <v-text-field
                      clearable
                      dense
                      hide-details
                      :label="$t('item_cd')"
                      v-model="txtItem_CD"
                    ></v-text-field>
                  </v-col>
                  <v-col lg="2" cols="12">
                    <v-text-field
                      dense
                      hide-details
                      readonly
                      :label="$t('item_nm')"
                      v-model="txtItem_NM"
                    >
                    </v-text-field>
                  </v-col> -->
                                <v-col lg="5" sm="6" cols="12"> </v-col>
                                <v-col lg="2" cols="12" class="pl-5 pt-5">
                                    <div class="error--text font-weight-bold">
                                        {{ $t("total_rows") }}: {{ total_rows }}
                                    </div>
                                </v-col>
                                <!-- Buttons -->
                                <v-col lg="2" sm="6" cols="12" class="text-sm-right text-center">
                                    <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
                                        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing || this.flag_rpt==true" @onclick="onReport" />
                                    </div>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <DataGridView column-resizing-mode="widget" ref="gridSearch" :auto_load="false" select_mode="Single" :max_height="limitHeight" :header="deInquiryHeaders" @setDataSource="onAfterLoad" sel_procedure="AC_SEL_6060040_HISTORY_AR_D_NC" :filter_paras="[
                this.lstCompany,
                this.txtCustomer_Pk,
                this.transDateFrom,
                this.transDateTo,
                this.lstSlip_Status,
                this.lstOrigin,
                this.txtSeq,
                this.txtVoucherNo,
                this.txtInvoice_No,
                this.txtPL_PK,
                this.selectedLang,
                this.lstFrom_No,
                this.lstSerial_No,
                this.lstInvoiceType,
                this.lstEiStatus,
                this.txtItem_CD,
                this.lstBiz_Place,
              ]" :update_paras="[]" />
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLUnit"></cost-center-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
    <dynamic-dialog ref="directInDialog" :autoSearch="true" :dialogTitle="dialogTitle" :codeLabel="$t('code')" :nameLabel="$t('name')" :procedure="'AC_SEL_DIRECT_INDIRECT_CODE'" :moreParas="moreParas" @returnData="handleReturnedCode"></dynamic-dialog>
    <item-acc-group-dialog ref="groupItemDialog" @returnGrpItemInfo="mappingItem"></item-acc-group-dialog>
    <GwLoading :visible="flag_rpt" />
</v-container>
</template>

<script>
export default {
    layout: "default",
    middleware: "user",

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        AccountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        ItemAccGroupDialog: () => import("@/components/dialog/ItemAccGroupDialog"),
    },

    data: () => ({
        btnPrint: true,
        txtItem_NM: "",
        txtItem_PK: "",
        txtItem_CD: "",
        txtSeq: "",
        txtVoucherNo: "",
        txtCustomer_CD: "",
        txtCustomer_NM: "",
        txtCustomer_Pk: "",
        txtPL_NM: "",
        bizPlaceList: [],
        lstBiz_Place: "",
        fromNoList: [],
        lstFrom_No: "",
        lstSerial_No: "",
        serialNoList: [],
        txtInvoice_No: "",
        eiStatusList: [],
        lstEiStatus: "",
        invoiceTypeList: [],
        lstInvoiceType: "",
        lstReport_Type: "",
        txtPL_CD: "",
        txtPL_PK: "",
        originList: [],
        lstOrigin: "",
        companyList: [],
        lstCompany: null,
        voucherNo: "",
        seq: "",
        languageList: [],
        selectedLang: "",
        status: "2",
        transDateFrom: "",
        transDateTo: "",

        accCodeType: null,

        PK: "",

        inPK: "",
        in: "",
        dialogTitle: "",
        slipStatusList: [],
        lstSlip_Status: "",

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
        vatTaxList: [],
        month: "",
        total_rows: 0,
        txtNet_Trans: 0,
        txtNet_Book: 0,
        txtTotal_Vat_Trans: 0,
        txtTotal_Vat_Book: 0,
        txtTotal_Trans: 0,
        txtTotal_Book: 0,
        flag_rpt: false,
    }),
    watch: {
        month(val) {
            if (val) {
                this.transDateFrom = val + "01";
                this.transDateTo = val + this._maxDateOfMonth(val);
            }
        },
        txtItem_NM(val) {
            this.txtItem_CD = val;
        },
        // lstOrigin(val) {
        //     if (val === 'ALL') {
        //         this.btnPrint = true;
        //     } else {
        //         this.btnPrint = false;
        //     }
        // }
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
            return [{
                    dataField: "SEQ",
                    caption: this.$t("seq")
                },
                {
                    caption: this.$t("voucher"),
                    alignment: "center",
                    columns: [{
                            dataField: "TR_DATE",
                            caption: this.$t("vc_date"),
                            dataType: "date",
                            format: this.curLang.DATE_FORMAT,
                        },
                        {
                            dataField: "VOUCHERNO",
                            caption: this.$t("vc_no"),
                            cssClass: "cell-align-center",
                        },
                    ],
                },
                {
                    caption: this.$t("declaration"),
                    alignment: "center",
                    columns: [{
                            dataField: "FORM_NO",
                            caption: this.$t("dec_from_no"),
                            cssClass: "cell-align-center",
                        },
                        {
                            dataField: "SERIAL_NO",
                            caption: this.$t("dec_sr")
                        },
                        {
                            dataField: "INVOICE_DATE",
                            caption: this.$t("dec_date"),
                            dataType: "date",
                            format: this.curLang.DATE_FORMAT,
                            cssClass: "cell-align-center",
                        },
                        {
                            dataField: "INVOICE_NO",
                            caption: this.$t("dec_invoice_no")
                        },
                        {
                            dataField: "EI_STATUS",
                            caption: this.$t("dec_ei_status")
                        },
                        {
                            dataField: "INVOICE_TYPE",
                            caption: this.$t("dec_invoice_type"),
                        },
                    ],
                },
                {
                    caption: this.$t("customer"),
                    alignment: "center",
                    columns: [{
                            dataField: "PARTNER_ID",
                            caption: this.$t("cus_code")
                        },
                        {
                            dataField: "PARTNER_NAME",
                            caption: this.$t("cus_name")
                        },
                        {
                            dataField: "TAX_CODE",
                            caption: this.$t("cus_tax_code")
                        },
                    ],
                },

                {
                    dataField: "REMARK",
                    caption: this.$t("description")
                },
                {
                    caption: this.$t("code_fn_good"),
                    columns: [{
                            dataField: "ITEM_CODE",
                            caption: this.$t("code_fn_good_item_cd"),
                            width: 80,
                        },
                        {
                            dataField: "ITEM_NAME",
                            caption: this.$t("code_fn_good_item_nm"),
                            width: 250,
                        },
                        {
                            dataField: "ATTRIBUTE2",
                            caption: this.$t("code_fn_good_att2"),
                            width: 250,
                        },
                    ],
                },
                {
                    dataField: "ITEM_UOM",
                    caption: this.$t("unit")
                },
                {
                    dataField: "QTY",
                    caption: this.$t("quantity"),
                    dataType: 'number',
                    formatFloat: 2
                },

                {
                    dataField: "U_PRICE",
                    caption: this.$t("price"),
                    type: "number",
                    dataType: 'number',
                    formatFloat: 2
                },

                {
                    dataField: "TRANS_AMT",
                    caption: this.$t("amuont_trans"),
                    dataType: 'number',
                    formatFloat: 2
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("rate"),
                    dataType: 'number',
                    formatFloat: 0
                },
                {
                    dataField: "BOOKS_AMT",
                    caption: this.$t("amount_book"),
                    dataType: 'number',
                    formatFloat: 0
                }
            ];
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
            this.lstCompany = this.companyList[0].PK;
            this.languageList = await this._getCommonCode("COAB0070");

            const dso_trans_type = {
                type: "list",
                selpro: "AC_GET_TR_TYPE",
                para: [this.lstCompany, "CODC0120"],
            };
            this.originList = await this._dsoCall(dso_trans_type, "select", false);
            this.lstOrigin = this.originList[0] ? this.originList[0].PK : "";

            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.lstCompany],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.lstBiz_Place = this.bizPlaceList[0] ? this.bizPlaceList[0].PK : "";

            const dso_from_no = {
                type: "list",
                selpro: "AC_FORM_NO_EI_ALL_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
            this.lstFrom_No = "ALL";

            const dso_serial_no = {
                type: "list",
                selpro: "AC_SERIAL_NO_EI_ALL_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
            this.lstSerial_No = "ALL";

            const dso_ei_status = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI",
                para: [this.lstCompany, "ACEI0010"],
            };
            this.eiStatusList = await this._dsoCall(dso_ei_status, "select", false);
            this.lstEiStatus = this.eiStatusList[1] ? this.eiStatusList[1].PK : "";

            // const dso_voucher_type = {
            //   type: "list",
            //   selpro: "AC_GET_COMMONCODE_EI",
            //   para: [this.lstCompany, "ACBG0130"],
            // };
            // this.voucherTypeList = await this._dsoCall(
            //   dso_voucher_type,
            //   "select",
            //   false
            // );
            // this.lstVoucher_Type = this.voucherTypeList[3]
            //   ? this.voucherTypeList[3].PK
            //   : "";
            const dso_invoice_type = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI",
                para: [this.lstCompany, "ACEI0020"],
            };
            this.invoiceTypeList = await this._dsoCall(
                dso_invoice_type,
                "select",
                false
            );
            this.lstInvoiceType = this.invoiceTypeList[0] ?
                this.invoiceTypeList[0].PK :
                "";

            const dso_report_type = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI",
                para: [this.lstCompany, "EACBK050"],
            };
            this.reportTypeList = await this._dsoCall(
                dso_report_type,
                "select",
                false
            );
            this.lstReport_Type = this.reportTypeList[0] ?
                this.reportTypeList[0].PK :
                "";

            const dso_slipStatus_list = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI_ALL",
                para: [this.lstCompany, "ACBG0010"],
            };
            this.slipStatusList = await this._dsoCall(
                dso_slipStatus_list,
                "select",
                false
            );
            this.lstSlip_Status = "ALL"; //this.slipStatusList[1].PK

            this.vatTaxList = await this._getCommonCode("ACCR0110");
        },
        async OnChangeCompany() {
            const dso_trans_type = {
                type: "list",
                selpro: "AC_GET_TR_TYPE",
                para: [this.lstCompany, "CODC0120"],
            };
            this.originList = await this._dsoCall(dso_trans_type, "select", false);
            this.lstOrigin = this.originList[0] ? this.originList[0].PK : "";

            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE",
                para: [this.lstCompany],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.lstBiz_Place = this.bizPlaceList[0] ? this.bizPlaceList[0].PK : "";

            const dso_from_no = {
                type: "list",
                selpro: "AC_FORM_NO_EI_ALL_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
            this.lstFrom_No = "ALL";

            const dso_serial_no = {
                type: "list",
                selpro: "AC_SERIAL_NO_EI_ALL_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
            this.lstSerial_No = "ALL";

            const dso_ei_status = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI",
                para: [this.lstCompany, "ACEI0010"],
            };
            this.eiStatusList = await this._dsoCall(dso_ei_status, "select", false);
            this.lstEiStatus = this.eiStatusList[1] ? this.eiStatusList[1].PK : "";

            const dso_invoice_type = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI",
                para: [this.lstCompany, "ACEI0020"],
            };
            this.invoiceTypeList = await this._dsoCall(
                dso_invoice_type,
                "select",
                false
            );
            this.lstInvoiceType = this.invoiceTypeList[0] ?
                this.invoiceTypeList[0].PK :
                "";

            // const dso_report_type = {
            //   type: "list",
            //   selpro: "AC_GET_COMMONCODE_EI",
            //   para: [this.lstCompany, "GFQC0026"],
            // };
            // this.reportTypeList = await this._dsoCall(
            //   dso_report_type,
            //   "select",
            //   false
            // );
            // this.lstReport_Type = this.reportTypeList[0]
            //   ? this.reportTypeList[0].PK
            //   : "";

            const dso_slipStatus_list = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI_ALL",
                para: [this.lstCompany, "ACBG0010"],
            };
            this.slipStatusList = await this._dsoCall(
                dso_slipStatus_list,
                "select",
                false
            );
            this.lstSlip_Status = "ALL"; //this.slipStatusList[1].PK

            this.vatTaxList = await this._getCommonCode("ACCR0110");
        },
        onSearch() {
            this.search();
        },
        onChange() {
            this.changeFormNo();
        },
        async changeFormNo() {
            const dso_serial_no = {
                type: "list",
                selpro: "AC_SERIAL_NO_EI_ALL_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
            this.lstSerial_No = this.serialNoList[0].CODE;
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
        mappingPLUnit(item) {
            this.txtPL_PK = item.PK;
            this.txtPL_CD = item.CODE;
            this.txtPL_NM = item.NAME;
        },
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
        /*----------------mapping/Clear Item---------------------*/
        mappingItem(item) {
            this.txtItem_PK = item.PK;
            this.txtItem_NM = item.ITEM_CODE + " - " + item.ITEM_NAME;
            this.txtItem_CD = item.ITEM_CODE;
        },
        onClearItem() {
            this.txtItem_CD = '';
            this.txtItem_NM = '';
            this.txtItem_PK = '';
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
        onAfterLoad() {
            this.total_rows = this.$refs.gridSearch.getDataSource().length;
            this.txtNet_Trans = 0;
            this.txtNet_Book = 0;
            this.txtTotal_Vat_Trans = 0;
            this.txtTotal_Vat_Book = 0;
            this.txtTotal_Trans = 0;
            this.txtTotal_Book = 0;
            for (let i = 0; i < this.$refs.gridSearch.getDataSource().length; i++) {
                this.txtNet_Trans += this.$refs.gridSearch.getDataSource()[i].NET_TR_AMT;
                this.txtNet_Book += this.$refs.gridSearch.getDataSource()[i].NET_BK_AMT;
                this.txtTotal_Vat_Trans += this.$refs.gridSearch.getDataSource()[i].VAT_TR_AMT;
                this.txtTotal_Vat_Book += this.$refs.gridSearch.getDataSource()[i].VAT_BK_AMT;
                this.txtTotal_Trans = this.txtNet_Trans + this.txtTotal_Vat_Trans;
                this.txtTotal_Book = this.txtNet_Book + this.txtTotal_Vat_Book;
            }
            this.txtNet_Trans = this._formatNumber(this.txtNet_Trans, 2);
            this.txtNet_Book = this._formatNumber(this.txtNet_Book, 0);
            this.txtTotal_Vat_Trans = this._formatNumber(this.txtTotal_Vat_Trans, 2);
            this.txtTotal_Vat_Book = this._formatNumber(this.txtTotal_Vat_Book, 0);
            this.txtTotal_Trans = this._formatNumber(this.txtTotal_Trans, 2);
            this.txtTotal_Book = this._formatNumber(this.txtTotal_Book, 0);
        },
        handleReturnedCode(data) {},
        async onReport() {
            this.flag_rpt = true;
            var BizPlace_info = this.bizPlaceList.find(x => x.PK == this.lstBiz_Place);
            var company_info = this.companyList.find(x => x.PK == this.lstCompany);
            var status_info = this.eiStatusList.find(x => x.PK == this.lstEiStatus);
            var origin_info = this.originList.find(x => x.PK == this.lstOrigin);
            var report_info = this.reportTypeList.find(x => x.PK == this.lstReport_Type);
            if (report_info.VAL1 == "" || report_info.VAL1 == "null" || report_info.VAL1 == null || report_info.VAL1 == undefined) {
                this.flag_rpt = false;
                var MSG_ERR = "PLS_REGISTER_REPORT_ID_WITH_COMONCODE_" + "EACBK050";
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
                P_STATUS_NM: status_info.TEXT,
                P_ORIGIN_NM: origin_info.TEXT,
                P_COMPANY: this.lstCompany,
                P_CUSTOMER_PK: this.txtCustomer_Pk,
                P_FR_DATE: this.transDateFrom,
                P_FR_TO: this.transDateTo,
                P_SLIP_STATUS: this.lstSlip_Status,
                P_ORIGIN: this.lstOrigin,
                P_SEQ: this.txtSeq,
                P_VOUCHER_NO: this.txtVoucherNo,
                P_INVOICE_NO: this.txtInvoice_No,
                P_PL_PK: this.txtPL_PK,
                P_LANG: this.selectedLang,
                P_FORM_NO: this.lstFrom_No,
                P_SERIAL_NO: this.lstSerial_No,
                P_INVOICE_TYPE: this.lstInvoiceType,
                P_EISTATUS_TYPE: this.lstEiStatus,
                P_ITEM_PK: this.txtItem_PK,
                P_TCO_BUSPLACE_PK: this.lstBiz_Place,
                P_BIZ_ID: BizPlace_info.NAME,
                P_BIZ_NM: BizPlace_info.LOC_NM,
                P_BIZ_TAX: BizPlace_info.TAX_CD,
                P_BIZ_ADD: BizPlace_info.ADDR_NM1

            }];
            console.log(param);
            var file_nm = report_info.VAL3 + "_" + this.user.USER_ID + ".xlsx";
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
        },
        // async onExportExcel() {
        //     if (this.lstReport_Type === "AS") {
        //         try {
        //             const data_seach = [
        //                 this.lstCompany,
        //                 this.txtCustomer_Pk,
        //                 this.transDateFrom.replace("-", "").replace("-", ""),
        //                 this.transDateTo.replace("-", "").replace("-", ""),
        //                 this.lstSlip_Status,
        //                 this.lstOrigin,
        //                 this.txtSeq,
        //                 this.txtVoucherNo,
        //                 this.txtInvoice_No,
        //                 this.txtPL_PK,
        //                 this.selectedLang,
        //                 this.lstFrom_No,
        //                 this.lstSerial_No,
        //                 this.lstInvoiceType,
        //                 this.lstEiStatus,
        //                 this.txtItem_PK,
        //                 this.lstBiz_Place,
        //             ];
        //             this.processingDialog = true;
        //             const res = await this.$axios.$get("/report/rpt6060019/report1", {
        //                 responseType: "blob",
        //                 params: {
        //                     proc: "AC_RPT_6060019_HISTORY_AR_D",
        //                     para: data_seach,
        //                 },
        //             });
        //             //console.log(res);
        //             if (res) {
        //                 this.processingDialog = false;
        //                 this.showNotification(
        //                     "success",
        //                     this.$t("export_report_successful"),
        //                     "",
        //                     4000
        //                 );

        //                 var file_name =
        //                     "ac_rpt_6060040_1" + "" + this.user.USER_ID + ".xlsx";
        //                 this._ExcelSaveAs(res, file_name);
        //             } else {
        //                 this.processingDialog = false;
        //                 this.showNotification(
        //                     "danger",
        //                     this.$t("fail_to_export_report"),
        //                     "",
        //                     4000
        //                 );
        //             }
        //         } catch (e) {
        //             this.processingDialog = false;
        //             this.showNotification("danger", e.message, "", 4000);
        //         }
        //     }
        // },
    },
};
</script>
