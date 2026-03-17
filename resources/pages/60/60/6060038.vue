<template>
<v-container fluid class="pa-0">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card tile>
                        <v-container fluid class="py-1">
                            <v-row dense class='pl-1 pr-1'>
                              <v-col cols="12" class="pl-2"> 
                                  <div class="d-flex justify-end">  
                                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch" />
                                    <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="!btnPrint" @onclick="onExportExcel" />
                                  </div>
                              </v-col> 
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <!-- Company -->
                                <v-col cols="3">
                                    <BaseSelect outlined :label="$t('company')" v-model="lstCompany" :lstData="companyList" item-text="TEXT" item-value="PK" @change="OnChangeCompany" />
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('biz_place')" v-model="lstBiz_Place" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="1">
                                    <BaseDatePicker outlined month :label="$t('month')" v-model="month" default />
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker outlined start :label="$t('proposed_from')" v-model="transDateFrom" />
                                </v-col>
                                <v-col cols="1">
                                    <BaseDatePicker outlined end :label="$t('proposed_to')" v-model="transDateTo" />
                                </v-col>
                                <!-- Origin -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('origin')" v-model="lstOrigin" :lstData="originList" item-text="TEXT" item-value="PK" />
                                </v-col>
                                <!-- Status -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('slip_status')" v-model="lstSlip_Status" :lstData="slipStatusList" item-text="TEXT" item-value="PK" />
                                </v-col>
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <!-- Customer -->
                                <v-col cols="3">
                                    <BaseInput outlined :label="$t('customer_code')" v-model="txtCustomer_NM" @dblClick="openPartnerDialog" :clearable="false">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPartnerDialog">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearPartner">mdi-eraser</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('from_no')" v-model="lstFrom_No" :lstData="fromNoList" item-text="NAME" item-value="CODE" @change="onChange"/>
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('serial_no')" v-model="lstSerial_No" :lstData="serialNoList" item-text="NAME" item-value="CODE"/>
                                </v-col>
                                <v-col cols="3">
                                  <v-row align="center" justify="space-between" no-gutters>
                                      <v-col md="6">
                                        <BaseInput outlined :label="$t('invoice_no')" v-model="txtInvoice_No" />
                                      </v-col>  
                                      <v-col md="6" class="pl-2">
                                        <BaseSelect outlined :label="$t('ei_status')" v-model="lstEiStatus" :lstData="eiStatusList" item-text="TEXT" item-value="PK"/>
                                      </v-col>
                                  </v-row> 
                                </v-col>
                                <!-- Status -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('invoice_type')" v-model="lstInvoiceType" :lstData="invoiceTypeList" item-text="TEXT" item-value="PK" />
                                </v-col>
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <v-col cols="3">
                                  <BaseInput outlined :label="$t('pl_nm')" v-model="txtPL_NM" @dblClick="openPLUnitDialog" :clearable="false">
                                        <template v-slot:append>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="openPLUnitDialog">mdi-window-restore</v-icon>
                                                </template>
                                            </v-tooltip>
                                            <v-tooltip bottom>
                                                <template v-slot:activator="{ on }">
                                                    <v-icon v-on="on" :color="currentTheme" @click="onClearPL">mdi-eraser</v-icon>
                                                </template>
                                            </v-tooltip>
                                        </template>
                                    </BaseInput>
                                </v-col>
                                 <!--Report Type -->
                                <v-col cols="2">
                                  <BaseSelect outlined :label="$t('report_type')" v-model="lstReport_Type" :lstData="reportTypeList" item-text="TEXT" item-value="PK"/>  
                                </v-col>
                                <!--  Voucher No/Seq -->
                                <v-col cols="2">
                                  <BaseSelect outlined :label="$t('voucher_type')" v-model="lstVoucher_Type" :lstData="voucherTypeList" item-text="NAME" item-value="CODE"/>  
                                 </v-col>
                                <v-col cols="3">
                                  <v-row align="center" justify="space-between" no-gutters>
                                      <v-col md="6">
                                        <BaseInput outlined :label="$t('seq')" v-model="txtSeq" />
                                      </v-col>  
                                      <v-col md="6" class="pl-2">
                                        <BaseInput outlined :label="$t('voucher_no')" v-model="txtVoucherNo" />
                                      </v-col>
                                  </v-row> 
                                </v-col>
                                <v-col cols="2">
                                  <BaseSelect outlined :label="$t('language')" v-model="selectedLang" :lstData="languageList" item-text="NAME" item-value="CODE"/>   
                                 </v-col>
                            </v-row>
                            <v-row dense class='pl-1 pr-1'>
                                <v-col cols="3">
                                  <v-row align="center" justify="space-between" no-gutters>
                                      <v-col md="6">
                                          <BaseInput outlined :label="$t('net_amount')" v-model="txtNet_Trans" number precision="2"/>
                                      </v-col>  
                                      <v-col md="6" class="pl-2">
                                          <BaseInput outlined :label="$t('book_amount')" v-model="txtNet_Book" number precision="0"/>
                                      </v-col>
                                  </v-row>
                                </v-col>
                                <v-col cols="2">
                                  <BaseInput outlined :label="$t('vat_net_amount')" v-model="txtTotal_Vat_Trans" number precision="2"/>
                                </v-col>
                                <v-col cols="2">
                                  <BaseInput outlined :label="$t('vat_book_amount')" v-model="txtTotal_Vat_Book" number precision="0"/>
                                </v-col>
                                <v-col cols="3">
                                  <v-row align="center" justify="space-between" no-gutters>
                                      <v-col md="6">
                                          <BaseInput outlined :label="$t('total_net_amount')" v-model="txtTotal_Trans" number precision="2"/>
                                      </v-col>  
                                      <v-col md="6" class="pl-2">
                                          <BaseInput outlined :label="$t('total_book_amount')" v-model="txtTotal_Book" number precision="0"/>
                                      </v-col>
                                  </v-row>
                                </v-col>
                                <v-col cols="2">
                                    <div class="error--text font-weight-bold">{{ $t('total_rows') }}: {{ total_rows }}</div>
                                </v-col>
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Tabs & Tab Contents -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <DataGridView column-resizing-mode="widget" ref="gridSearch" :auto_load="false" select_mode="Single" :max_height="limitHeight" :header="deInquiryHeaders" @setDataSource="onAfterLoad" sel_procedure="AC_SEL_6060038_HISTORY_AR_NOCACHE" :filter_paras="[
                this.txtSeq,
                this.lstCompany,
                this.transDateFrom,
                this.transDateTo,
                this.lstVoucher_Type,
                this.txtVoucherNo,
                this.lstSerial_No,
                this.txtInvoice_No,
                this.lstOrigin,
                this.txtCustomer_Pk,
                this.txtCustomer_CD,
                this.lstSlip_Status,
                this.lstInvoiceType,
                this.lstEiStatus,
                this.lstFrom_No,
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
    },

    data: () => ({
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
        slipStatusList: [],
        voucherTypeList: [],
        lstVoucher_Type: "",
        lstSlip_Status: "",
        accCodeType: null,
        btnPrint: true,
        PK: "",

        inPK: "",
        in: "",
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
        month: "",
        total_rows: 0,
        txtNet_Trans: 0,
        txtNet_Book: 0,
        txtTotal_Vat_Trans: 0,
        txtTotal_Vat_Book: 0,
        txtTotal_Trans: 0,
        txtTotal_Book: 0
    }),
    watch: {
        month(val) {
            console.log(val);
            if (val) {
                this.transDateFrom = val + "01";
                this.transDateTo = val + this._maxDateOfMonth(val);
            }
        },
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
                console.log(this.windowHeight);
                return 500;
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
                            dataField: "VOUCHER_TYPE",
                            caption: this.$t("vc_type"),
                            cssClass: "cell-align-center",
                        },
                        {
                            dataField: "TR_DATE",
                            caption: this.$t("tr_date"),
                            dataType: "date",
                            format: this.curLang.DATE_FORMAT,
                        },
                        {
                            dataField: "VOUCHERNO",
                            caption: this.$t("vc_no")
                        },
                    ],
                },
                {
                    dataField: "TR_CCY",
                    caption: this.$t("ccy")
                },
                {
                    caption: this.$t("invoice"),
                    alignment: "center",
                    columns: [{
                            dataField: "SERIAL_NO",
                            caption: this.$t("serial_no"),
                            width: 80,
                        },
                        {
                            dataField: "FORM_NO",
                            caption: this.$t("form_no"),
                            width: 120
                        },
                        {
                            dataField: "INVOICE_DATE",
                            caption: this.$t("invoice_date"),
                            width: 80,
                            dataType: "date",
                            format: this.curLang.DATE_FORMAT,
                        },
                        {
                            dataField: "INVOICE_NO",
                            caption: this.$t("invoice_no"),
                            width: 80,
                        },
                        {
                            dataField: "E_STATUS",
                            caption: this.$t("ei_status"),
                            width: 80
                        },
                        {
                            dataField: "INVOICE_TYPE_2",
                            caption: this.$t("invoice_type"),
                            width: 80,
                        },
                    ],
                },
                {
                    caption: this.$t("customer"),
                    alignment: "center",
                    columns: [{
                            dataField: "PARTNER_ID",
                            caption: this.$t("cus_id"),
                            width: 80
                        },
                        {
                            dataField: "PARTNER_NAME",
                            caption: this.$t("cus_nm"),
                            width: 120,
                        },
                    ],
                },
                {
                    caption: this.$t("net_amount"),
                    alignment: "center",
                    columns: [{
                            dataField: "TOT_NET_TR_AMT",
                            caption: this.$t("net_trans"),
                            allowEditing: true,
                            dataType: 'number',
                            summaryType: "sum",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TOT_NET_BK_AMT",
                            caption: this.$t("books"),
                            dataType: 'number',
                            summaryType: "sum",
                            formatFloat: 0,
                        },
                    ],
                },
                {
                    caption: this.$t("amount"),
                    alignment: "center",
                    columns: [{
                            dataField: "TOT_NET_TR_AMT",
                            caption: this.$t("tot_net_tr_amt"),
                            dataType: 'number',
                            summaryType: "sum",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TOT_NET_BK_AMT",
                            caption: this.$t("tot_net_bk_amt"),
                            dataType: 'number',
                            summaryType: "sum",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TOT_VAT_TR_AMT",
                            caption: this.$t("vat_trans"),
                            dataType: 'number',
                            summaryType: "sum",
                            formatFloat: 2,
                        },
                        {
                            dataField: "TOT_VAT_BK_AMT",
                            caption: this.$t("vat_book"),
                            dataType: 'number',
                            summaryType: "sum",
                            formatFloat: 2,
                        },
                    ],
                },
                {
                    caption: this.$t("description"),
                    alignment: "center",
                    columns: [{
                            dataField: "E_REMARK",
                            caption: this.$t("desc")
                        },
                        {
                            dataField: "CONTRACTNO_AR",
                            caption: this.$t("desc_cont")
                        },
                    ],
                },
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

            this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                this.lstCompany,
                "ACBG0130",
                "AR"
            ]);
            this.voucherTypeList.unshift({
                CODE: "ALL",
                NAME: this.$t("all_select"),
            });
            this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE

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
                para: [this.lstCompany, "GFQC0027"],
            };
            this.reportTypeList = await this._dsoCall(
                dso_report_type,
                "select",
                false
            );
            this.lstReport_Type = this.reportTypeList[0].PK;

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
            this.lstSlip_Status = "ALL"; // this.slipStatusList[1].PK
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

            this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                this.lstCompany,
                "ACBG0130",
                "AR"
            ]);
            this.voucherTypeList.unshift({
                CODE: "ALL",
                NAME: this.$t("all_select"),
            });
            this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE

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
                para: [this.lstCompany, "GFQC0026"],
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
            this.lstSlip_Status = "ALL"; // this.slipStatusList[1].PK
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
            this.txtCustomer_Pk = value.PK;
            this.txtCustomer_CD = value.PARTNER_ID;
            this.txtCustomer_NM = value.PARTNER_ID + ' - ' +value.PARTNER_NAME;
        },
        onClearPartner() {
            this.txtCustomer_Pk = '';
            this.txtCustomer_CD = '';
            this.txtCustomer_NM = '';
        },
        save() {},

        handleReturnedAccount(data) {},
        mappingPLUnit(item) {
            this.txtPL_PK = item.PK;
            this.txtPL_CD = item.CODE;
            this.txtPL_NM = item.CODE + ' - ' + item.NAME;
        },
        onClearPL() {
            this.txtPL_PK = '';
            this.txtPL_CD = '';
            this.txtPL_NM = '';
        },
        openPartnerDialog() {
            this.$refs.partnerDialog.dialogIsShow = true;
        },
        openPLUnitDialog() {
            this.$refs.refPLCenter.dialogIsShow = true;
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
        onAfterLoad() {
            this.total_rows = this.$refs.gridSearch.getDataSource().length;
            this.txtNet_Trans = 0;
            this.txtNet_Book = 0;
            this.txtTotal_Vat_Trans = 0;
            this.txtTotal_Vat_Book = 0;
            this.txtTotal_Trans = 0;
            this.txtTotal_Book = 0;
            for (let i = 0; i < this.$refs.gridSearch.getDataSource().length; i++) {
                this.txtNet_Trans += this.$refs.gridSearch.getDataSource()[i].TOT_NET_TR_AMT;
                this.txtNet_Book += this.$refs.gridSearch.getDataSource()[i].TOT_NET_BK_AMT;
                this.txtTotal_Vat_Trans += this.$refs.gridSearch.getDataSource()[i].TOT_VAT_TR_AMT;
                this.txtTotal_Vat_Book += this.$refs.gridSearch.getDataSource()[i].TOT_VAT_BK_AMT;
                this.txtTotal_Trans = this.txtNet_Trans + this.txtTotal_Vat_Trans;
                this.txtTotal_Book = this.txtNet_Book + this.txtTotal_Vat_Book;
            }
            this.txtNet_Trans = this.txtNet_Trans;//this._formatNumber(this.txtNet_Trans, 2);
            this.txtNet_Book = this.txtNet_Book;//this._formatNumber(this.txtNet_Book, 0);
            this.txtTotal_Vat_Trans = this.txtTotal_Vat_Trans;//this._formatNumber(this.txtTotal_Vat_Trans, 2);
            this.txtTotal_Vat_Book = this.txtTotal_Vat_Book;//this._formatNumber(this.txtTotal_Vat_Book, 0);
            this.txtTotal_Trans = this.txtTotal_Trans;//this._formatNumber(this.txtTotal_Trans, 2);
            this.txtTotal_Book = this.txtTotal_Book;//this._formatNumber(this.txtTotal_Book, 0);
        },
        handleReturnedCode(data) {},
        async onExportExcel() {
            if (this.lstReport_Type === "2") {
                try {
                    /*if (!this.txtPartnerPK) {
                      this.$refs.txtPartnerID.focus();
                      return this.showNotification(
                        "warning",
                        this.$t("please_select_partner"),
                        "",
                        4000
                      );
                    }*/
                    const data_seach = [
                        this.txtSeq,
                        this.lstCompany,
                        this.transDateFrom.replace("-", "").replace("-", ""),
                        this.transDateTo.replace("-", "").replace("-", ""),
                        this.lstVoucher_Type,
                        this.txtVoucherNo,
                        this.lstSerial_No,
                        this.txtInvoice_No,
                        this.lstOrigin,
                        this.txtCustomer_Pk,
                        this.txtCustomer_CD,
                        this.lstSlip_Status,
                        this.lstInvoiceType,
                        this.lstEiStatus,
                        this.lstFrom_No,
                        this.lstBiz_Place,
                    ];
                    this.processingDialog = true;
                    const res = await this.$axios.$get("/report/rpt6060030/report1", {
                        responseType: "blob",
                        params: {
                            proc: "AC_RPT_6060030_HISTORY_AR",
                            para: data_seach,
                        },
                    });
                    //console.log(res);

                    if (res) {
                        this.processingDialog = false;
                        this.showNotification(
                            "success",
                            this.$t("export_report_successful"),
                            "",
                            4000
                        );
                        let blob = new Blob([res], {
                            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                        });
                        let url = window.URL.createObjectURL(blob);
                        console.log(url);
                        window.open(url);
                    } else {
                        this.processingDialog = false;
                        this.showNotification(
                            "danger",
                            this.$t("fail_to_export_report"),
                            "",
                            4000
                        );
                    }
                } catch (e) {
                    this.processingDialog = false;
                    this.showNotification("danger", e.message, "", 4000);
                }
            }

        },
    },
};
</script>
