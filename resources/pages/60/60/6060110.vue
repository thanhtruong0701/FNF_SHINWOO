<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card tile>
                        <v-container fluid class="py-1">
                            <v-row dense align="center" justify="space-between">
                                <!-- Buttons -->
                                <v-col lg="12" sm="6" cols="12" class="text-sm-right text-center">
                                    <div class="d-flex justify-end">

                                        <BaseButton icon_type="confirm" :btn_text="$t('send_einvoice')" :disabled="btnSendEinvoice" @onclick="onClickButton('SEND')" />
                                        <BaseButton icon_type="cancel" :btn_text="$t('cancel_einvoice')" :disabled="btnCancelEinvoice" @onclick="onClickButton('CANCEL')" />
                                        <BaseButton icon_type="sync" :btn_text="$t('check_status_einvoice')" :disabled="isProcessing" @onclick="onClickButton('CHECK')" />
                                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('SEARCH')" />
                                    </div>
                                </v-col>

                                <!-- row 1 -->
                                <!-- Company -->
                                <v-col lg="3" sm="6" cols="12">
                                    <v-select  clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="onChangeCompany"></v-select>
                                </v-col>
                                <!-- Voucher Type -->
                                <v-col lg="2" sm="6" cols="12" class=" d-flex align-center justify-space-between pb-lg-1 pb-2 ">
                                    <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')" :items="voucherTypeList" v-model="lstVoucher_Type" @change="search"></v-select>
                                </v-col>
                                <!-- Slip status -->
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')" :items="slipStatusList" v-model="lstSlip_Status"></v-select>
                                </v-col>
                                <!-- Voucher No -->
                                <v-col lg="1" sm="6" cols="12" class="d-flex align-center justify-space-between">
                                    <v-text-field clearable dense hide-details :label="$t('voucher_no')" v-model="txtVoucherNo"></v-text-field>
                                </v-col>
                                <!--Seq -->
                                <v-col lg="1" sm="12" cols="12" class="d-flex align-center">
                                    <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSeq"></v-text-field>
                                </v-col>
                                <!-- From NO-->
                                <v-col lg="2" cols="12">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('from_no')" :items="fromNoList" v-model="lstFrom_No" @change="onChange"></v-select>
                                </v-col>
                                <!-- Serial / Invoice No -->
                                <v-col lg="1" cols="12">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('serial_no')" :items="serialNoList" v-model="lstSerial_No"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details  :label="$t('invoice_no')" v-model="txtInvoice_No"></v-text-field>
                                </v-col>

                                <!-- row 2 -->
                                <!-- Biz Place -->
                                <v-col lg="3" cols="12">
                                    <v-select dense  hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')" :items="bizPlaceList" v-model="lstBiz_Place" @change="onChangeCompany('BIZ')"></v-select>
                                </v-col>
                                <!-- Type Invoice -->
                                <v-col lg="2" cols="12">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('type_invocie')" :items="typeInvoiceList" v-model="lstTypeInvoice"></v-select>
                                </v-col>
                                <!-- Invoice Type -->
                                <v-col lg="2" cols="12">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('invocie_type')" :items="invoiceTypeList" v-model="lstInvoiceType"></v-select>
                                </v-col>
                                <!-- Origin -->
                                <v-col lg="2" cols="12">
                                    <v-select dense  hide-details item-value="PK" item-text="TEXT" :label="$t('tranding')" :items="originList" v-model="lstOrigin"></v-select>
                                </v-col>
                                <!-- EStatus -->
                                <v-col lg="1" cols="12">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('ei_status')" :items="eiStatusList" v-model="lstEiStatus"></v-select>
                                </v-col>
                                <!-- Vat Rate -->
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('vat_tax')" :items="vatTaxList" v-model="lstVatTax"></v-select>
                                </v-col>
                                <v-col lg="1" cols="12" class="py-1">
                                    <v-checkbox dense hide-details class="my-1" :label="$t('auto')" true-value="Y" false-value="N" v-model="lstAutoCheck"></v-checkbox>
                                </v-col>

                                <!-- row 3 -->
                                <!-- Proposed From/To -->
                                <v-col lg="3" sm="12" cols="12" class="d-flex align-center">
                                    <date-picker :label="$t('proposed_from')" @returnValue="transDateFrom = $event"></date-picker>
                                    <div class="mx-1"></div>
                                    <date-picker :label="$t('proposed_to')" @returnValue="transDateTo = $event"></date-picker>
                                </v-col>
                                <!-- Customer -->
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('customer_code')" v-model="txtCustomer_CD"></v-text-field>
                                    <v-text-field v-show="false" readonly :label="$t('customer_code')" v-model="txtCustomer_Pk"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field dense hide-details readonly :label="$t('customer_name')" v-model="txtCustomer_NM"></v-text-field>
                                </v-col>
                                <!-- Company -->
                                <v-col lg="1" cols="12">
                                    <v-text-field clearable dense hide-details :label="$t('company_code')" v-model="txtCompany_CD"></v-text-field>
                                    <v-text-field v-show="false" readonly :label="$t('company_code')" v-model="txtCompany_Pk"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12">
                                    <v-text-field dense hide-details readonly :label="$t('company_name')" v-model="txtCompany_NM"></v-text-field>
                                </v-col>
                                <v-col lg="2" cols="12" class="py-2">
                                    <v-select dense  hide-details item-value="CODE" item-text="NAME" :label="$t('invoice_desc')" :items="invoiceDescList" v-model="lst_InvoiceDesc"></v-select>
                                    <v-text-field v-model="txt_INVOICE_DESC2" v-show="false"></v-text-field>
                                </v-col>
                                <v-col lg="1" cols="12">
                                    <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}} </i>
                                </v-col>

                                <!-- row 4 -->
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
                            </v-row>
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Grid Master -->
            <v-row no-gutters align="center" justify="start" class="mb-2">
                <v-col cols="12">
                    <BaseGridView 
                        ref='gridMaster' 
                        :headertype="1"
                        :editable="false" 
                        :multiselect='true'
                        :height="limitHeight"
                        :header="deInquiryHeaders"
                        sel_procedure="AC_SEL_6060110_LIST_DO_EI_NC" 
                        :selectionmode="'checkbox'"
                        :auto_load="false" 
                        @cellClick="onSelectionChanged"
                        :filter_paras="[this.lstCompany,
                                        this.lstVoucher_Type,
                                        this.txtVoucherNo,
                                        this.txtSeq,
                                        this.transDateFrom.replace('-', '').replace('-', ''),
                                        this.transDateTo.replace('-', '').replace('-', ''),
                                        this.lstTypeInvoice,
                                        this.lstEiStatus,
                                        this.lstInvoiceType,
                                        this.lst_InvoiceDesc,
                                        this.lstOrigin,
                                        this.lstFrom_No,
                                        this.lstSerial_No,
                                        this.txtInvoice_No,
                                        this.lstVatTax,
                                        this.lstSlip_Status,
                                        this.txtCustomer_Pk,
                                        this.txtCompany_Pk,
                                        this.lstBiz_Place
                                        ]"
                        @setDataSource="onAfterLoadGrid" 
                    ></BaseGridView>
                </v-col>
            </v-row>

            <!-- Grid Detials -->
            <v-row no-gutters align="center" justify="start" class="mb-2" v-show="false">
                <v-col cols="12">
                    <BaseGridView 
                        ref='gridDetails' 
                        :headertype="1"
                        :editable="false" 
                        :multiselect='true'
                        :height="limitHeight"
                        :header="itemInfoHeader"
                        sel_procedure="AC_SEL_6060110_CRCAD_DO_NC" 
                        :selectionmode="'singlerow'"
                        :auto_load="false" 
                        :filter_paras="[this.lstCompany,
                                        this.lstVoucher_Type,
                                        this.txtVoucherNo,
                                        this.txtSeq,
                                        this.transDateFrom.replace('-', '').replace('-', ''),
                                        this.transDateTo.replace('-', '').replace('-', ''),
                                        this.lstTypeInvoice,
                                        this.lstEiStatus,
                                        this.lstInvoiceType,
                                        this.lst_InvoiceDesc,
                                        this.lstOrigin,
                                        this.lstFrom_No,
                                        this.lstSerial_No,
                                        this.txtInvoice_No,
                                        this.lstVatTax,
                                        this.lstSlip_Status,
                                        this.txtCustomer_Pk,
                                        this.txtCompany_Pk,
                                        this.lstBiz_Place
                                        ]"
                    ></BaseGridView>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <v-text-field v-model="txtTei_Einvoice_M_PK" v-show="false"></v-text-field>
    <v-text-field v-model="txtTac_Crca_PK" v-show="false"></v-text-field>
    <v-text-field v-model="txtInvoice_No" v-show="false"></v-text-field>
    <v-text-field v-model="txtInvoice_No_Count" v-show="false"></v-text-field>
    <v-text-field v-model="txtEI_STATUS" v-show="false"></v-text-field>
    <v-text-field v-model="txtTAC_CRCA_PK_ITF" v-show="false"></v-text-field>
    <v-text-field v-model="txtCANCEL_REASON" v-show="false"></v-text-field>
    <v-text-field v-model="txtIndex" v-show="false"></v-text-field>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLUnit"></cost-center-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner"></partner-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
    <confirm-dialog ref="senEinvoiceDialog" @onConfirm="checkDateEInvoice()"></confirm-dialog>
    <confirm-dialog ref="cancelEinvoiceDialog" @onConfirm="checkCancelEInvoice()"></confirm-dialog>
    <confirm-dialog ref="checkEinvoiceDialog" @onConfirm="OnCheckStatusEinvoice()"></confirm-dialog>
</v-container>
</template>

<script>
import "jspdf-autotable";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import {
    exportDataGrid
} from "devextreme/excel_exporter";
import DxDataGrid, {
    DxColumn,
    DxExport,
    DxScrolling,
    DxGrouping,
    DxGroupPanel,
} from "devextreme-vue/data-grid";
import DxContextMenu from "devextreme-vue/context-menu";
export default {
    layout: "default",
    middleware: "user",

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
        AccountDialog: () => import("@/components/dialog/AccountDialog"),
        partnerDialog: () => import("@/components/dialog/PartnerEiDialog"),
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
        DxContextMenu,
        DxGrouping,
        DxGroupPanel,
        ConfirmDialog,
    },

    data: () => ({
        btnSendEinvoice: true,
        btnCancelEinvoice: true,
        txtEI_STATUS: "",
        txtTAC_CRCA_PK_ITF: "",
        txtCANCEL_REASON: "",
        txtCANCEL_DT: "",
        txtSIGN_DT: "",
        txtIndex: "",
        txt_INVOICE_DESC2: "",
        lst_InvoiceDesc: "",
        txtTotal_Trans: 0,
        txtTotal_Book: 0,
        txtTotal_Vat_Trans: 0,
        txtTotal_Vat_Book: 0,
        txtCompany_CD: "",
        txtCompany_Pk: "",
        txtCompany_NM: "",
        txtItem_NM: "",
        txtItem_PK: "",
        txtItem_CD: "",
        txtSeq: "",
        txtVoucherNo: "",
        txtCustomer_CD: "",
        txtCustomer_NM: "",
        txtCustomer_Pk: "",
        txtPL_NM: "",
        txtTac_Crca_PK: "",
        bizPlaceList: [],
        voucherTypeList: [],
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
        typeInvoiceList: [],
        lstTypeInvoice: "",
        lstReport_Type: "",
        txtPL_CD: "",
        txtPL_PK: "",
        originList: [],
        lstOrigin: "",
        companyList: [],
        lstCompany: null,
        seq: "",
        languageList: [],
        selectedLang: "",
        status: "2",
        transDateFrom: "",
        transDateTo: "",
        lstAutoCheck: "",
        accCodeType: null,
        PK: "",
        lstVoucher_Type: "",
        inPK: "",
        in: "",
        dialogTitle: "",
        slipStatusList: [],
        lstSlip_Status: "",
        btnPrint: true,
        codeType: null,
        moreParas: [],
        txtTei_Einvoice_M_PK: "",
        txtInvoice_No_Count: "",
        dxg_gridMaster: [],
        dxg_gridDetails: [],
        reportTypeList: [],
        selectedReportType: "",
        tab: null,
        dailyEntryInquiryList: [],
        cashFlowAmtDirectList: [],
        cashFlowAmtIndirectList: [],
        dailyEntryACCDList: [],
        dailyEntryPartnerList: [],
        vatTaxList: [],
        lstVatTax: "",
        invoiceDescList: [],
        txtNet_Trans: 0,
        txtNet_Book: 0,
        objInvoice_M: null,
        objInvoice_D: null,
        selectedRowKeys_Einvocie: [],
        multiSelectMode: true,
        txtEInvoice_NoS: "",
        txtCheckCodeList: "",
        selectionMode: "all",
        selectAllMode: "page",
        idKey: "id" + Math.floor(Math.random() * 1000000),
        exportDataGrid,
        DxExport,
        DxScrolling,
        itemsCount: "",
        isProcessing: false
    }),

    created() {
        this.getListCodes();
    },

    computed: {
        user() {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 350;
        }, // this.windowHeight },
        deInquiryHeaders() {
            const self = this;
            return [{
                    dataField: "PK",
                    visible:false,
                    caption: this.$t("pk"),
                },
                {
                    dataField: "VOUCHERNO",
                    width: 150,
                    caption: this.$t("voucher_no"),
                },
                {
                    dataField: "VOUCHER_TYPE",
                    caption: this.$t("voucher_type"),
                    alignment: "center",
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                    alignment: "right",
                },
                {
                    dataField: "INVOICE_TYPE",
                    caption: this.$t("invoice_type"),
                    alignment: "center",
                },
                {
                    dataField: "TYPE_INVOICE",
                    caption: this.$t("ei_type"),
                    alignment: "center",
                },
                {
                    dataField: "INVOICE_STATUS",
                    caption: this.$t("ei_status"),
                    alignment: "center",
                },
                {
                    dataField: "TR_DATE",
                    caption: this.$t("tr_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "TR_TYPE",
                    caption: this.$t("tr_type"),
                    visible: false,
                },
                {
                    dataField: "FORM_NO",
                    caption: this.$t("form_no"),
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
                    alignment: "center",
                },
                {
                    dataField: "INVOICE_DATE",
                    caption: this.$t("invoice_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "INVOICE_NO",
                    caption: this.$t("invoice_no"),
                    alignment: "right",
                },
                {
                    dataField: "TR_CCY",
                    caption: this.$t("currency"),
                    alignment: "center",
                },
                {
                    dataField: "VAT_RATE",
                    caption: this.$t("ex_rate"),
                    alignment: "center",
                },
                {
                    dataField: "TOT_VAT_BK_AMT",
                    caption: this.$t("tot_vat_bk_amt"),
                    dataType:"number",
                    width:200,
                    formatFloat:0
                },
                {
                    dataField: "TOT_VAT_TR_AMT",
                    caption: this.$t("tot_vat_tr_amt"),
                    dataType:"number",
                    width:200,
                    formatFloat:2
                },
                {
                    dataField: "TOT_NET_BK_AMT",
                    caption: this.$t("tot_net_bk_amt"),
                    dataType:"number",
                    width:200,
                    formatFloat:0
                },
                {
                    dataField: "TOT_NET_TR_AMT",
                    caption: this.$t("tot_net_tr_amt"),
                    dataType:"number",
                    width:200,
                    formatFloat:2
                },
                {
                    dataField: "COLLECTION_CD",
                    caption: this.$t("customer_id"),
                    width:150,
                },
                {
                    dataField: "COLLECTION_NM",
                    caption: this.$t("customer_name"),
                    width:300,
                },
                {
                    dataField: "COLLECTION_PK",
                    visible:false,
                    caption: this.$t("customer_pk"),
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("description"),
                    width:250,
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("local_description"),
                    width:250,
                },
                {
                    dataField: "BUYER_NAME",
                    allowEditing: true,
                    caption: this.$t("buyer_name"),
                },
                {
                    dataField: "DECLARE_DT",
                    caption: this.$t("declare_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    visible:false,
                },
                {
                    dataField: "DECLARE_NO",
                    caption: this.$t("declare_no"),
                    visible:false,
                },
                {
                    dataField: "CI_DATE",
                    caption: this.$t("ci_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    visible:false,
                },
                {
                    dataField: "CI_NO",
                    caption: this.$t("ci_no"),
                    visible:false,
                },
                {
                    dataField: "CONTRAC_DATE",
                    caption: this.$t("contract_date"),
                },
                {
                    dataField: "CONTRAC_NO",
                    caption: this.$t("contract_no"),
                },
                {
                    dataField: "TEI_COMPANY_PK",
                    caption: this.$t("tei_company_pk"),
                },
                {
                    dataField: "COMPANY_TAXCODE",
                    caption: this.$t("tax_code"),
                },
                {
                    dataField: "BK_RATE",
                    caption: this.$t("bk_rate"),
                    visible:false,
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("tr_rate"),
                    visible:false,
                },
                {
                    dataField: "TAC_ABACCTCODE_PK",
                    visible:false,
                    caption: this.$t("tac_abacctcode_pk"),
                },
                {
                    dataField: "INVOICE_DESC",
                    caption: this.$t("invoice_desc"),
                    visible:false,
                },
                {
                    dataField: "INVOICE_DESC_2",
                    caption: this.$t("invoice_desc_2"),
                    visible:false,
                },

                {
                    dataField: "ADD1",
                    caption: this.$t("add_1"),width:500,
                },
                {
                    dataField: "ADD2",
                    caption: this.$t("add_2"),
                    visible:false,
                },
                {
                    dataField: "ADD3",
                    caption: this.$t("add_3"),
                    visible:false,
                },
                {
                    dataField: "TR_ENCLOSE",
                    caption: this.$t("tr_enclose"),
                    visible:false,
                },
                {
                    dataField: "DUE_DATE",
                    caption: this.$t("due_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "CUS_TAX_CODE",
                    caption: this.$t("customer tax code"),
                },
                {
                    dataField: "RECV_PERSON",
                    caption: this.$t("recv_person"),
                    visible:false,
                },
                {
                    dataField: "PAYMENT",
                    caption: this.$t("payment"),
                    alignment: "center",
                },
                {
                    dataField: "AR_USE_E_INVOICE",
                    caption: this.$t("yn_invoice"),
                },
                {
                    dataField: "TR_STATUS",
                    visible:false,
                    caption: this.$t("tr_status"),
                },
                {
                    dataField: "EI_STATUS",
                    visible:false,
                    caption: this.$t("e_status"),
                },
                {
                    dataField: "INVOICE_TYPE_S",
                    visible:false,
                    caption: this.$t("inoivce_type_s"),
                },
                {
                    dataField: "TEI_CUSTOMER_PK",
                    width: 100,
                    caption: this.$t("tei_customer_pk"),
                },
                {
                    dataField: "TEI_EINVOICE_M_PK",
                    width: 100,
                    caption: this.$t("tei_einvoice_m_pk"),
                },
                {
                    dataField: "ATTRIBUTE1",
                    visible:false,
                    caption: this.$t("attribute1"),
                },
                {
                    dataField: "ATTRIBUTE2",
                    visible:false,
                    caption: this.$t("attribute2"),
                },
                {
                    dataField: "ATTRIBUTE3",
                    visible:false,
                    caption: this.$t("attribute3"),
                },
                {
                    dataField: "ATTRIBUTE4",
                    visible:false,
                    caption: this.$t("attribute4"),
                },
                {
                    dataField: "ATTRIBUTE5",
                    visible:false,
                    caption: this.$t("attribute5"),
                },
                {
                    dataField: "ATTRIBUTE6",
                    visible:false,
                    caption: this.$t("attribute6"),
                },
                {
                    dataField: "ATTRIBUTE7",
                    width: 100,
                    caption: this.$t("attribute7"),
                },
                {
                    dataField: "ATTRIBUTE8",
                    width: 100,
                    caption: this.$t("attribute8"),
                },
                {
                    dataField: "ATTRIBUTE9",
                    visible:false,
                    caption: this.$t("attribute9"),
                },
                {
                    dataField: "ATTRIBUTE10",
                    visible:false,
                    caption: this.$t("attribute10"),
                },
                {
                    dataField: "TEI_COMPANY_NM",
                    caption: this.$t("tei_company_nm"),
                },
                {
                    dataField: "NET_TR_AMT_AFTER",
                    caption: this.$t("net_tr_amt_after"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "NET_BK_AMT_AFTER",
                    caption: this.$t("net_bk_amt_after"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "VAT_TR_AMT_AFTER",
                    caption: this.$t("vat_tr_amt_after"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "VAT_BK_AMT_AFTER",
                    caption: this.$t("vat_bk_amt_after"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "NET_TR_AMT_ORG",
                    caption: this.$t("net_tr_amt_org"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "NET_BK_AMT_ORG",
                    caption: this.$t("net_bk_amt_org"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "VAT_TR_AMT_ORG",
                    caption: this.$t("vat_tr_amt_org"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "VAT_BK_AMT_ORG",
                    caption: this.$t("vat_bk_amt_org"),
                    dataType:"number",
                    formatFloat:0
                },
                {
                    dataField: "INVOICE_FORM_SYMBOL",
                    caption: this.$t("invoice_form_symbol"),
                    alignment: "center",
                },
                {
                    dataField: "ADJUST_TYPE",
                    caption: this.$t("adjust_type"),
                },
                {
                    dataField: "ADJUST_INFO",
                    caption: this.$t("adjust_info"),
                },
                {
                    dataField: "FORM_NO_REF",
                    caption: this.$t("form_no_ref"),
                },
                {
                    dataField: "SERIAL_NO_REF",
                    caption: this.$t("serial_no_ref"),
                },
                {
                    dataField: "INVOICE_NO_REF",
                    caption: this.$t("invoice_no_ref"),
                },
                {
                    dataField: "INVOICE_DT_REF",
                    caption: this.$t("invoice_dt_ref"),
                },
                {
                    dataField: "INVOICE_PK_REF",
                    caption: this.$t("invoice_pk_ref"),
                },
                {
                    dataField: "TAC_CRCA_PK_REF",
                    caption: this.$t("tac_crca_pk_ref"),
                },
            ];
        },
        itemInfoHeader() {
            const self = this;
            let head1 = [];
            head1 = [{
                    dataField: "PK",
                    width: 100,
                    allowEditing: true,
                    caption: this.$t("pk"),
                },
                {
                    dataField: "TAC_CRCA_PK",
                    width: 100,
                    allowEditing: false,
                    caption: this.$t("tac_crca_pk"),
                },
                {
                    dataField: "ORDER_NO",
                    width: 80,
                    allowEditing: true,
                    caption: this.$t("order_no"),
                },
                {
                    dataField: "TCO_ITEM_PK",
                    width: 100,
                    allowEditing: false,
                    caption: this.$t("tco_item_pk"),
                },
                {
                    dataField: "ITEM_CODE",
                    allowEditing: false,
                    width: 120,
                    caption: this.$t("item_code"),
                },
                {
                    dataField: "ITEM_NAME",
                    allowEditing: "false",
                    width: 120,
                    caption: this.$t("item_name"),
                },
                {
                    dataField: "HS_CODE",
                    width: 100,
                    caption: this.$t("hs_code"),
                    allowEditing: true,
                },
                {
                    dataField: "ITEM_UOM",
                    width: 40,
                    caption: this.$t("item_uom"),
                },
                {
                    dataField: "U_PRICE",
                    width: 120,
                    caption: this.$t("u_price"),
                    allowEditing: true,
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`; //return value.toFixed(0); //`${self._formatNumber(value,0)}`;
                    },
                },
                {
                    dataField: "QTY",
                    allowEditing: true,
                    width: 80,
                    caption: this.$t("qty"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "EXT_PRICE",
                    allowEditing: true,
                    width: 120,
                    caption: this.$t("ext_price"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "NET_TR_AMT",
                    allowEditing: true,
                    width: 120,
                    caption: this.$t("net_tr_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "NET_BK_AMT",
                    width: 120,
                    caption: this.$t("net_bk_amt"),
                    allowEditing: true,

                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "AC_CD",
                    allowEditing: true,
                    width: 80,
                    caption: this.$t("ac_cd"),
                },
                {
                    dataField: "AC_NM",
                    allowEditing: true,
                    width: 120,
                    caption: this.$t("ac_nm"),
                },
                {
                    dataField: "TAC_ABACCTCODE_PK",
                    visible:false,
                    caption: this.$t("tac_abacctcode_pk"),
                },
                {
                    dataField: "WH_NAME",
                    allowEditing: true,
                    caption: this.$t("wh_name"),
                    width: 80,
                },
                {
                    dataField: "REMARK",
                    allowEditing: true,
                    caption: this.$t("remark"),
                    width: 80,
                },
                {
                    dataField: "REMARK2",
                    allowEditing: true,
                    caption: this.$t("remark2"),
                    width: 80,
                },

                {
                    dataField: "TIN_WAREHOUSE_PK",
                    allowEditing: true,
                    caption: this.$t("tin_warehouse_pk"),
                    visible:false,
                },
                {
                    dataField: "TEX_DECL_DTL_PK",
                    visible:false,
                    allowEditing: true,
                    caption: this.$t("tex_decl_dtl_pk"),
                },
                {
                    dataField: "TAC_SO_TAKEOUT_AR_PK",
                    visible:false,
                    caption: this.$t("tac_so_takeout_ar_pk"),
                },
                {
                    dataField: "ORDER_UPRICE",
                    caption: this.$t("order_uprice"),
                    allowEditing: true,
                    width: 80,
                },
                {
                    dataField: "ORDER_TRAMT",
                    caption: this.$t("order_tramt"),
                    allowEditing: true,
                    width: 80,
                    customizeText: function ({
                        value
                    }) {
                        // if (this.txtTrans_Ccy === "VNG") {
                        //     return `${self._formatNumber(value, 2)}`;
                        // } else {
                        return `${self._formatNumber(value, 0)}`; // value.toFixed(4); //return `${self._formatNumber(value, 4)}`;
                        // }
                    },
                },
                {
                    dataField: "VAT_RATE",
                    caption: this.$t("vat_rate"),
                    width: 80,
                },
                {
                    dataField: "VAT_TR_AMT",
                    allowEditing: true,
                    width: 120,
                    caption: this.$t("vat_tr_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "VAT_BK_AMT",
                    allowEditing: true,
                    width: 120,
                    caption: this.$t("vat_bk_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "VAT_TAX_AMT",
                    width: 120,
                    caption: this.$t("vat_tax_amt"),
                    allowEditing: true,

                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "BK_AMT",
                    allowEditing: true,
                    width: 120,
                    caption: this.$t("bk_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "TR_AMT",
                    width: 120,
                    caption: this.$t("tr_amt"),
                    allowEditing: true,

                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "NET_UPRICE",
                    width: 120,
                    caption: this.$t("net_uprice"),
                    allowEditing: true,

                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "ATTRIBUTE1",
                    visible:false,
                    caption: this.$t("attribute1"),
                },
                {
                    dataField: "ATTRIBUTE2",
                    visible:false,
                    caption: this.$t("attribute2"),
                },
                {
                    dataField: "ATTRIBUTE3",
                    visible:false,
                    caption: this.$t("attribute3"),
                },
                {
                    dataField: "ATTRIBUTE4",
                    visible:false,
                    caption: this.$t("attribute4"),
                },
                {
                    dataField: "ATTRIBUTE5",
                    visible:false,
                    caption: this.$t("attribute5"),
                },
                {
                    dataField: "SEQ",
                    visible:false,
                    caption: this.$t("seq"),
                },
                {
                    dataField: "SEQ_DIS",
                    visible:false,
                    caption: this.$t("seq_dis"),
                },
            ];
            return head1;
        },
        contextMenuItems() {
            let menu = [{
                id: 1,
                text: this.$t("refresh"),
                icon: "mdi-refresh",
            }, ];

            if (this.$refs.gridMaster.getDataSource().length > 0) {
                menu.push({
                    id: 2,
                    text: this.$t("excel"),
                    icon: "mdi-file-excel",
                });

                menu.push({
                    id: 4,
                    text: this.$t("pdf"),
                    icon: "mdi-file-pdf",
                });

                menu.push({
                    id: 3,
                    text: this.$t("reload"),
                    icon: "mdi-reload",
                });

                menu.push({
                    id: 5,
                    text: this.displayFull ? this.$t("exit_full") : this.$t("full"),
                    icon: this.displayFull ? "mdi-fullscreen-exit" : "mdi-fullscreen",
                });

                if (this.displayFull) {
                    menu.push({
                        id: 6,
                        text: this.$t("zoom"),
                        icon: "mdi-magnify-plus",
                    });
                    menu.push({
                        id: 7,
                        text: this.$t("in"),
                        icon: "mdi-magnify-minus",
                    });
                }
            }

            return menu;
        },
    },

    methods: {
        async getListCodes() {

             const parentCodes = [
                "ACEI0010",
                "ACBG0130",
                "ACEI0020",
                "GFQC0026",
                "ACBG0010",
                "ACEI0090",
                "EACAB080",
            ];
            const results = await this._getCommonCode2(
                parentCodes,
                ''
            );
            if (results.length) {
                this.eiStatusList = results[0]; //ACEI0010
                this.eiStatusList.unshift({
                    CODE: "ALL",
                    NAME: this.$t("all_select"),
                });
                this.lstEiStatus = "0"; ///this.eiStatusList[0].CODE;


                this.invoiceTypeList = results[2]; //ACEI0020
                this.lstInvoiceType = this.invoiceTypeList?this.invoiceTypeList[0].CODE:'';

                this.reportTypeList = results[3]; //GFQC0026
                this.lstReport_Type = this.reportTypeList[0].CODE;

                this.slipStatusList = results[4]; //ACBG0010
                this.slipStatusList.unshift({
                    CODE: "ALL",
                    NAME: this.$t("all_select"),
                });
                this.lstSlip_Status = "1";

                this.invoiceDescList = results[6]; //EACAB080
                this.lst_InvoiceDesc = this.invoiceDescList[0].CODE;
            }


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
                selpro: "AC_GET_COMMONCODE_EI_ALL",
                para: [this.lstCompany, "CODC0120"],
            };
            this.originList = await this._dsoCall(dso_trans_type, "select", false);
            this.lstOrigin = this.originList[0].PK;

            const dso_bizplace_list = {
                type: "list",
                selpro: "SYS_SEL_BIZ_PLACE_V2",
                para: [this.lstCompany, this.user.PK],
            };
            this.bizPlaceList = await this._dsoCall(
                dso_bizplace_list,
                "select",
                false
            );
            this.lstBiz_Place = this.bizPlaceList[0].PK;



            const dso_from_no = {
                type: "list",
                selpro: "AC_FORM_NO_EI_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
            this.lstFrom_No = this.fromNoList[0].CODE;

            const dso_serial_no = {
                type: "list",
                selpro: "AC_SERIAL_NO_EI_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
            this.lstSerial_No = this.serialNoList[0].CODE;
            
            const dso_vatrate_list = {
                type: "list",
                selpro: "AC_GET_VAT_EI",
                para: [this.lstCompany, "ACCR0110"],
            };
            this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
            this.lstVatTax = "10"; //this.vatTaxList[0].PK

           
            this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                this.lstCompany,
                "ACBG0130",
                "AR"
            ]); 
            //this.voucherTypeList = results[4]; //ACBG0130
            this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE

             this.typeInvoiceList = await this._callProcedure("AC_SEL_EINVOICE_TYPE", [
                this.lstCompany,
                this.lstBiz_Place,
                "Y",
                "Y",
            ]);
            this.lstTypeInvoice = this.typeInvoiceList[0].CODE;

        },
        onSearch() {
            this.search();
        },
        onChange() {
            this.changeFormNo();
        },
        onChangeCompany(obj='') {
            this.getChangeCompany(obj);
        },
        async getChangeCompany(obj='') {
            const dso_trans_type = {
                type: "list",
                selpro: "AC_GET_COMMONCODE_EI_ALL",
                para: [this.lstCompany, "CODC0120"],
            };
            this.originList = await this._dsoCall(dso_trans_type, "select", false);
            this.lstOrigin = this.originList[1].PK;

            if(obj != 'BIZ')
            {
              this.bizPlaceList = [];
              this.lstBiz_Place = "";
              const dso_bizplace_list = {
                  type: "list",
                  selpro: "SYS_SEL_BIZ_PLACE_V2",
                  para: [this.lstCompany, this.user.PK],
              };
              this.bizPlaceList = await this._dsoCall(
                  dso_bizplace_list,
                  "select",
                  false
              );
              this.lstBiz_Place = this.bizPlaceList[0].PK;
            }
            this.fromNoList = [];
            this.lstFrom_No = "";
            const dso_from_no = {
                type: "list",
                selpro: "AC_FORM_NO_EI_ALL_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
            this.lstFrom_No = this.fromNoList[0].CODE;

            this.serialNoList = [];
            this.lstSerial_No = "";
            const dso_serial_no = {
                type: "list",
                selpro: "AC_SERIAL_NO_EI_ALL_V2",
                para: [this.lstCompany, this.lstBiz_Place],
            };
            this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
            this.lstSerial_No = this.serialNoList[0].CODE;

            const dso_vatrate_list = {
                type: "list",
                selpro: "AC_GET_VAT_EI",
                para: [this.lstCompany, "ACCR0110"],
            };
            this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
            this.lstVatTax = "10";

             this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
                this.lstCompany,
                "ACBG0130",
                "AR"
            ]); 
            //this.voucherTypeList = results[4]; //ACBG0130
            this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE

             this.typeInvoiceList = await this._callProcedure("AC_SEL_EINVOICE_TYPE", [
                this.lstCompany,
                this.lstBiz_Place,
                "Y",
                "Y",
            ]);
            this.lstTypeInvoice = this.typeInvoiceList[0].CODE;

            const parentCodes = [
                "ACEI0010",
                "ACBG0130",
                "ACEI0020",
                "GFQC0026",
                "ACBG0010",
                "ACEI0090",
                "EACAB080",
            ];
            
        },

        async changeFormNo() {
             const dso_serial_no = {
                type: "list",
                selpro: "AC_SERIAL_NO_EI_CHANGE",
                para: [this.lstCompany, this.lstBiz_Place,this.lstFrom_No],
            };
            this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
            this.lstSerial_No = this.serialNoList[0].CODE;
 
        },
        async search() {
            this.$refs.gridMaster.loadData();

            this.$refs.gridDetails.loadData();

            const count_list = {
                type: "list",
                selpro: "AC_SEL_6060110_COUNT_ROW_NC",
                para: [     this.lstCompany,
                            this.lstVoucher_Type,
                            this.txtVoucherNo,
                            this.txtSeq,
                            this.transDateFrom.replace("-", "").replace("-", ""),
                            this.transDateTo.replace("-", "").replace("-", ""),
                            this.lstTypeInvoice,
                            this.lstEiStatus,
                            this.lstInvoiceType,
                            this.lst_InvoiceDesc,
                            this.lstOrigin,
                            this.lstFrom_No,
                            this.lstSerial_No,
                            this.txtInvoice_No,
                            this.lstVatTax,
                            this.lstSlip_Status,
                            this.txtCustomer_Pk,
                            this.txtCompany_Pk,
                            this.lstBiz_Place],
            };
            const result_count_row = await this._dsoCall(count_list, "select", false);
            if(result_count_row.length > 0)
            {
                this.txtNet_Trans         = this._formatNumber(result_count_row[0].TOT_NET_TR_AMT, 2);
                this.txtNet_Book          = this._formatNumber(result_count_row[0].TOT_NET_BK_AMT, 0);
                this.txtTotal_Vat_Trans   = this._formatNumber(result_count_row[0].TOT_VAT_TR_AMT, 2);
                this.txtTotal_Vat_Book    = this._formatNumber(result_count_row[0].TOT_VAT_BK_AMT, 0);
                this.txtTotal_Trans       = this._formatNumber(result_count_row[0].TOTAL_TR, 2);
                this.txtTotal_Book        = this._formatNumber(result_count_row[0].TOTAL_BK, 0);
                this.itemsCount           = result_count_row[0].COUNT_ROW;
                this.buttonStatus();
            }
             setTimeout(() => {
                  this.buttonStatus();
               }, 3000); 
            
        },
        mappingPartner(value) {
            this.txtCustomer_Pk = value.PK;
            this.txtCustomer_CD = value.PARTNER_ID;
            this.txtCustomer_NM = value.PARTNER_NAME;
        },

        save() {},

        handleReturnedAccount(data) {},
        mappingPLUnit(item) {
            this.txtPL_PK = item.PK;
            this.txtPL_CD = item.CODE;
            this.txtPL_NM = item.NAME;
        },
        onSelectionChanged() 
        {
            if (this.$refs.gridMaster.getDataSource().length > 0) {
                this.txtEInvoice_NoS = this.$refs.gridMaster.getDataSource()[0].INVOICE_NO; 
                if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "1") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = true;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "2") {
                    this.btnSendEinvoice = true;
                    this.btnCancelEinvoice = true;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "0") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = false;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "3") {
                    this.btnSendEinvoice = true;
                    this.btnCancelEinvoice = true;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "9") {
                    if (this.$refs.gridMaster.getDataSource()[0].EI_STATUS == "1") {
                        this.btnSendEinvoice = true;
                        this.btnCancelEinvoice = false;
                    } else {
                        this.btnSendEinvoice = false;
                        this.btnCancelEinvoice = true;
                    }

                    if (this.$refs.gridMaster.getDataSource()[0].EI_STATUS === "0") {
                        this.btnCancelEinvoice = false;
                        this.btnSendEinvoice = true;
                    } else {
                        this.btnCancelEinvoice = true;
                        this.btnSendEinvoice = true;
                    }
                }
            }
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

        clone(obj) {
            if (null == obj || "object" != typeof obj) return obj;
            var copy = obj.constructor();
            for (var attr in obj) {
                if (obj.hasOwnProperty(attr)) copy[attr] = obj[attr];
            }
            return copy;
        },
        safeXMLValue(value) {
            let s = value.toString();
            //s = s.replace(/&/g, ' ');
            /*	s = s.replace('/\&/g', '&amp;');
                  s = s.replace('/\"/g', '&quot;');
                  s = s.replace('/</g', '&lt;');
                  s = s.replace('/>/g', '&gt;');
                  */
            return s;
        },
        initobjInvoice_M() {
            this.objInvoice_M = {
                Inv: {
                    key: "",
                    Invoice: {
                        tei_company_pk: " ",
                        company_name: " ",
                        company_tax_code: " ",
                        TrsDate: " ",
                        tr_ccy: " ",
                        Book_ccy: " ",
                        Book_exrate: " ",
                        Trs_exrate: " ",
                        Account_pk: " ",
                        Account_code: " ",
                        Account_nm: " ",
                        Serial_no: " ",
                        Form_No: " ",
                        Enclose: " ",
                        DeclNo: " ",
                        DueDate: " ",
                        CusCode: " ",
                        CusName: " ",
                        CusCom: " ",
                        Buyer: " ",
                        CusAddress: " ",
                        CusPhone: " ",
                        CusTaxCode: " ",
                        Description: " ",
                        Local_Description: " ",
                        Receiver: " ",
                        PaymentMethod: " ",
                        GrossValue: " ",
                        VatAmount0: " ",
                        GrossValue0: " ",
                        VatAmount5: " ",
                        GrossValue5: " ",
                        VatAmount10: " ",
                        VATRate: " ",
                        GrossValue10: " ",
                        Total: " ",
                        VATAmount: " ",
                        Amount: " ",
                        AmountInWords: " ",
                        ArisingDate: " ",
                        EmailDeliver: " ",
                        SMSDeliver: " ",
                        User_id: " ",
                        tei_einvoice_m_pk: " ",
                        tei_customer_pk: " ",
                        tac_abacctcode_pk_vat: " ",
                        Invoicedate: " ",
                        interface_itemcode_yn: " ",
                        tac_crca_pk: " ",
                        Total_Trans: " ",
                        VATAmount_Trans: " ",
                        Invoice_Type: " ",
                        Invoice_Desc: " ",
                        Invoice_Desc2: " ",
                        Remark3: " ",
                        DeclDate: " ",
                        CusAddress1: " ",
                        CusAddress2: " ",
                        CusAddress3: " ",
                        Attribute_01: " ",
                        Attribute_02: " ",
                        Attribute_03: " ",
                        Attribute_04: " ",
                        Attribute_05: " ",
                        Attribute_06: " ",
                        Attribute_07: " ",
                        Attribute_08: " ",
                        Attribute_09: " ",
                        Attribute_10: " ",
                        tei_company_pk_p: " ",
                        InvoiceRef: " ",
                        InvoiceRef_Dt: " ",
                        AdjustType: " ",
                        SerialNoRef: " ",
                        FormNoRef: " ",
                        AdjustInfo: " ",
                        InvoicePkRef: " ",
                        Total_Trans_After: " ",
                        Total_After: " ",
                        VATAmount_Trans_After: " ",
                        VATAmount_After: " ",
                        Disparity_Amt: " ",
                        Disparity_Amt_Tr: " ",
                        Disparity_VAT: " ",
                        Disparity_VAT_Tr: " ",
                    },
                },
            };
        },
        initobjInvoice_D() {
            this.objInvoice_D = {
                Product: {
                    OrderNo: " ",
                    Code: " ",
                    ProdName: " ",
                    ProdUnit: " ",
                    ProdQuantity: " ",
                    ProdPrice: " ",
                    Total: " ",
                    Extra1: " ",
                    VATAmount: " ",
                    Amount: " ",
                    DDescription: " ",
                    DLDescription: " ",
                    tac_crcad_pk: " ",
                    itemcode: " ",
                    tco_item_pk: " ",
                    Attribute_01: " ",
                    Attribute_02: " ",
                    Attribute_03: " ",
                    Attribute_04: " ",
                    Attribute_05: " ",
                    Seq: " ",
                    Seq_Dis: " ",
                    AmountBK:" ",
                    AmountTR: " ",
                    VATAmountTR:" ",
                    VATAmountBK: " "
                },
            };
        },

        objectToXml(obj) {
            let xml = "";
            for (let prop in obj) {
                if (!obj.hasOwnProperty(prop)) {
                    continue;
                }
                if (obj[prop] == undefined) continue;
                xml += "<" + prop + ">";
      
                if (typeof obj[prop] == "object")
                    xml += this.objectToXml(new Object(obj[prop]));
                else xml += obj[prop];
                xml += "</" + prop + ">";
            }

            return xml;
        },
        handleReturnedCode(data) {},

        convertHtmlCode(sText) {
            if (sText != null || sText == "") {
                return this.replaceAllExt(this.replaceAllExt(sText, "&", "&#38;"), '"', "&#34;");
            } else {
                return "";
            }
        },

        replaceAllExt(strOgr, search, replacement) {
            var target = strOgr.toString();
            return target.replace(new RegExp(search, "g"), replacement);
        },

        async OnSendEinvoice() {
            
            let xmlStr = "";
            let xmlPro = "";
            let arg_XmlStr = "";
            this.initobjInvoice_M();
            this.initobjInvoice_D();
            for (let i = 0; i < this.$refs.gridMaster.getSelectedRows().length; i++) {
                if (  this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO === null || this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO === "" ) 
                {
                    this.objInvoice_M.Inv.key                               = this.$refs.gridMaster.getSelectedRows()[i].PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].PK;
                    this.objInvoice_M.Inv.Invoice.tei_company_pk            = this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_PK === null ?  " " :  this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_PK;
                    this.objInvoice_M.Inv.Invoice.company_name              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_NM ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_NM );
                    this.objInvoice_M.Inv.Invoice.company_tax_code          = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COMPANY_TAXCODE ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COMPANY_TAXCODE );
                    this.objInvoice_M.Inv.Invoice.TrsDate                   = this.$refs.gridMaster.getSelectedRows()[i].TR_DATE.replace('-','').replace('-','') === null ?  " " : this.$refs.gridMaster.getSelectedRows()[i].TR_DATE.replace('-','').replace('-','');
                    this.objInvoice_M.Inv.Invoice.tr_ccy                    = this.$refs.gridMaster.getSelectedRows()[i].TR_CCY === null ?  " " : this.$refs.gridMaster.getSelectedRows()[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_ccy                  = this.$refs.gridMaster.getSelectedRows()[i].TR_CCY === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_exrate               = this.$refs.gridMaster.getSelectedRows()[i].BK_RATE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].BK_RATE;
                    this.objInvoice_M.Inv.Invoice.Trs_exrate                = this.$refs.gridMaster.getSelectedRows()[i].TR_RATE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TR_RATE;
                    this.objInvoice_M.Inv.Invoice.Account_pk                = this.$refs.gridMaster.getSelectedRows()[i].TAC_ABACCTCODE_PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TAC_ABACCTCODE_PK;
                    this.objInvoice_M.Inv.Invoice.Account_code              = " "; //
                    this.objInvoice_M.Inv.Invoice.Account_nm                = " "; //
                    this.objInvoice_M.Inv.Invoice.Serial_no                 = this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO;
                    this.objInvoice_M.Inv.Invoice.Form_No                   = this.$refs.gridMaster.getSelectedRows()[i].FORM_NO === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].FORM_NO;
                    this.objInvoice_M.Inv.Invoice.Enclose                   = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].TR_ENCLOSE ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].TR_ENCLOSE);
                    this.objInvoice_M.Inv.Invoice.DeclNo                    = this.$refs.gridMaster.getSelectedRows()[i].DECLARE_NO === null ?  " " : this.$refs.gridMaster.getSelectedRows()[i].DECLARE_NO;
                    //this.objInvoice_M.Inv.Invoice.DueDate           = this.$refs.gridMaster.getSelectedRows()[i].DUA === null ? ' ' : this.$refs.gridMaster.getSelectedRows()[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusCode                   = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_CD ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_CD);
                    this.objInvoice_M.Inv.Invoice.CusName                   = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_NM ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_NM );
                    this.objInvoice_M.Inv.Invoice.CusCom                    = " ";
                    this.objInvoice_M.Inv.Invoice.Buyer                     = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].BUYER_NAME ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].BUYER_NAME);
                    this.objInvoice_M.Inv.Invoice.CusAddress                = " ";
                    this.objInvoice_M.Inv.Invoice.CusPhone                  = " ";
                    this.objInvoice_M.Inv.Invoice.CusTaxCode                = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].CUS_TAX_CODE) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].CUS_TAX_CODE);
                    this.objInvoice_M.Inv.Invoice.Description               = this.replaceAllExt(this.replaceAllExt(this.$refs.gridMaster.getSelectedRows()[i].REMARK,"&", "&#38;" ), '"', "&#34;"); 
                    //this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK) === null ? ' ' : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK);
                    this.objInvoice_M.Inv.Invoice.Local_Description         = this.replaceAllExt(this.replaceAllExt(this.$refs.gridMaster.getSelectedRows()[i].REMARK2, "&", "&#38;" ), '"', "&#34;" ); 
                    // this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK2) === null ? ' ' : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK2);
                    this.objInvoice_M.Inv.Invoice.Receiver                  = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].RECV_PERSON) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].RECV_PERSON );
                    this.objInvoice_M.Inv.Invoice.PaymentMethod             = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].PAYMENT) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].PAYMENT );
                    this.objInvoice_M.Inv.Invoice.GrossValue                = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount0                = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue0               = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount5                = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue5               = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount10               = " ";
                    this.objInvoice_M.Inv.Invoice.VATRate                   = this.$refs.gridMaster.getSelectedRows()[i].VAT_RATE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].VAT_RATE;
                    this.objInvoice_M.Inv.Invoice.GrossValue10              = " ";
                    this.objInvoice_M.Inv.Invoice.Total                     = this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_BK_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.Total_Trans               = this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_TR_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount                 = this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_BK_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount_Trans           = this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_TR_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.Amount                    = " ";
                    this.objInvoice_M.Inv.Invoice.AmountInWords             = " ";
                    this.objInvoice_M.Inv.Invoice.ArisingDate               = " ";
                    this.objInvoice_M.Inv.Invoice.EmailDeliver              = " ";
                    this.objInvoice_M.Inv.Invoice.SMSDeliver                = " ";
                    this.objInvoice_M.Inv.Invoice.interface_itemcode_yn     = this.$refs.gridMaster.getSelectedRows()[i].INVOICE_FORM_SYMBOL === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].INVOICE_FORM_SYMBOL;
                    this.objInvoice_M.Inv.Invoice.User_id                   = this.user.USER_ID; //
                    this.objInvoice_M.Inv.Invoice.tac_crca_pk               = this.$refs.gridMaster.getSelectedRows()[i].PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].PK;
                    this.objInvoice_M.Inv.Invoice.tr_type                   = this.$refs.gridMaster.getSelectedRows()[i].TR_TYPE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TR_TYPE;
                    this.objInvoice_M.Inv.Invoice.Invoicedate               = this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DATE.replace('-','').replace('-','') === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DATE.replace('-','').replace('-','');
                    this.objInvoice_M.Inv.Invoice.Invoice_Type              = this.$refs.gridMaster.getSelectedRows()[i].INVOICE_TYPE_S === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].INVOICE_TYPE_S;
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC);
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc2             = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC_2) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC_2);
                    this.objInvoice_M.Inv.Invoice.DeclDate                  = this.$refs.gridMaster.getSelectedRows()[i].DECLARE_DT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusAddress1               = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD1) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD1);
                    this.objInvoice_M.Inv.Invoice.CusAddress2               = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD2) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD2);
                    this.objInvoice_M.Inv.Invoice.CusAddress3               = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD3) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD3);
                    this.objInvoice_M.Inv.Invoice.Attribute_01              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE1) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE1);
                    this.objInvoice_M.Inv.Invoice.Attribute_02              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE2) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE2 );
                    this.objInvoice_M.Inv.Invoice.Attribute_03              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE3 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE3 );
                    this.objInvoice_M.Inv.Invoice.Attribute_04              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE4 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE4 );
                    this.objInvoice_M.Inv.Invoice.Attribute_05              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE5 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE5 );
                    this.objInvoice_M.Inv.Invoice.Attribute_06              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE6 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE6);
                    this.objInvoice_M.Inv.Invoice.Attribute_07              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE7 ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE7);
                    this.objInvoice_M.Inv.Invoice.Attribute_08              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE8) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE8);
                    this.objInvoice_M.Inv.Invoice.Attribute_09              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE9) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE9);
                    this.objInvoice_M.Inv.Invoice.Attribute_10              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE10 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE10);
                    this.objInvoice_M.Inv.Invoice.tei_company_pk_p          = this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.tei_customer_pk           = this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.AdjustType                = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ADJUST_TYPE ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ADJUST_TYPE);
                    this.objInvoice_M.Inv.Invoice.InvoiceRef                = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO_REF );
                    this.objInvoice_M.Inv.Invoice.InvoiceRef_Dt             = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DT_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DT_REF);
                    this.objInvoice_M.Inv.Invoice.SerialNoRef               = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO_REF);
                    this.objInvoice_M.Inv.Invoice.FormNoRef                 = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].FORM_NO_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].FORM_NO_REF);
                    this.objInvoice_M.Inv.Invoice.InvoicePkRef              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_PK_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_PK_REF);
                    this.objInvoice_M.Inv.Invoice.tei_einvoice_m_pk         = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].TEI_EINVOICE_M_PK ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].TEI_EINVOICE_M_PK);
                    this.objInvoice_M.Inv.Invoice.Total_Trans_After         = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.Total_After               = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.VATAmount_Trans_After     = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.VATAmount_After           = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.Disparity_Amt             = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_ORG ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_ORG);
                    this.objInvoice_M.Inv.Invoice.Disparity_Amt_Tr          = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_ORG ) === null ? " " : this.convertHtmlCode(  this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_ORG  );
                    this.objInvoice_M.Inv.Invoice.Disparity_VAT             = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_ORG ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_ORG );
                    this.objInvoice_M.Inv.Invoice.Disparity_VAT_Tr          = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_ORG ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_ORG );

                    let tp = this.objectToXml(this.objInvoice_M);
                    tp = this.safeXMLValue(tp);
                    tp = tp.replace("</Invoice></Inv>", "");
                    xmlStr = xmlStr + tp;
                   
                    for (let j = 0; j < this.$refs.gridDetails.getDataSource().length; j++) {
                        if ( this.$refs.gridMaster.getSelectedRows()[i].PK == this.$refs.gridDetails.getDataSource()[j].TAC_CRCA_PK ) 
                        {
                            this.objInvoice_D.Product.OrderNo       = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ORDER_NO) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ORDER_NO);
                            this.objInvoice_D.Product.Code          = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE);
                            this.objInvoice_D.Product.ProdName      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_NAME) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_NAME);
                            this.objInvoice_D.Product.ProdUnit      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_UOM) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_UOM);
                            if (this.$refs.gridDetails.getDataSource()[j].TCO_ITEM_PK === null) {
                                if (this.$refs.gridDetails.getDataSource()[j].QTY === 0) 
                                { 
                                    this.objInvoice_D.Product.ProdQuantity = " ";
                                }
                                if (this.$refs.gridDetails.getDataSource()[j].U_PRICE === 0) 
                                {
                                    this.objInvoice_D.Product.ProdPrice = " ";
                                }

                                this.objInvoice_D.Product.Amount        =  this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT === 0 ? " " : this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT;
                                this.objInvoice_D.Product.ProdQuantity  = this.$refs.gridDetails.getDataSource()[j].QTY === null ? " " : this.$refs.gridDetails.getDataSource()[j].QTY;
                                this.objInvoice_D.Product.ProdPrice     = this.$refs.gridDetails.getDataSource()[j].U_PRICE === null ? " " : this.$refs.gridDetails.getDataSource()[j].U_PRICE;

                                this.objInvoice_D.Product.AmountBK        =  this.$refs.gridDetails.getDataSource()[j].BOOKS_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].BOOKS_AMT;
                                this.objInvoice_D.Product.AmountTR        =  this.$refs.gridDetails.getDataSource()[j].TRANS_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].TRANS_AMT;
                                this.objInvoice_D.Product.VATAmountTR        =  this.$refs.gridDetails.getDataSource()[j].VAT_TR_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].VAT_TR_AMT;
                                this.objInvoice_D.Product.VATAmountBK        =  this.$refs.gridDetails.getDataSource()[j].VAT_BK_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].VAT_BK_AMT;

                                

                            } else 
                            {
                                this.objInvoice_D.Product.ProdQuantity  = this.$refs.gridDetails.getDataSource()[j].QTY === null ? " " : this.$refs.gridDetails.getDataSource()[j].QTY;
                                this.objInvoice_D.Product.ProdPrice     = this.$refs.gridDetails.getDataSource()[j].U_PRICE === null ? " " : this.$refs.gridDetails.getDataSource()[j].U_PRICE;
                                this.objInvoice_D.Product.Amount        = this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT;

                                this.objInvoice_D.Product.AmountBK        =  this.$refs.gridDetails.getDataSource()[j].BOOKS_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].BOOKS_AMT;
                                this.objInvoice_D.Product.AmountTR        =  this.$refs.gridDetails.getDataSource()[j].TRANS_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].TRANS_AMT;
                                this.objInvoice_D.Product.VATAmountTR        =  this.$refs.gridDetails.getDataSource()[j].VAT_TR_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].VAT_TR_AMT;
                                this.objInvoice_D.Product.VATAmountBK        =  this.$refs.gridDetails.getDataSource()[j].VAT_BK_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].VAT_BK_AMT;
                                console.log("SSS");
                            }

                            this.objInvoice_D.Product.Total             = " ";
                            this.objInvoice_D.Product.Extra1            = " ";
                            this.objInvoice_D.Product.VATAmount         = " ";

                            this.objInvoice_D.Product.DDescription      = this.replaceAllExt(this.replaceAllExt(this.$refs.gridDetails.getDataSource()[j].REMARK, "&", "&#38;" ), '"', "&#34;" ) === null ? " " : this.replaceAllExt( this.replaceAllExt( this.$refs.gridDetails.getDataSource()[j].REMARK, "&", "&#38;" ), '"', "&#34;" );
                            this.objInvoice_D.Product.DLDescription     = this.replaceAllExt( this.replaceAllExt( this.$refs.gridDetails.getDataSource()[j].REMARK2, "&", "&#38;" ), '"', "&#34;" ) === null ? " " : this.replaceAllExt( this.replaceAllExt( this.$refs.gridDetails.getDataSource()[j].REMARK2, "&",  "&#38;" ), '"', "&#34;" );
                            this.objInvoice_D.Product.tac_crcad_pk      = this.$refs.gridDetails.getDataSource()[j].PK === null ? " " : this.$refs.gridDetails.getDataSource()[j].PK;
                            this.objInvoice_D.Product.itemcode          = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE);
                            this.objInvoice_D.Product.tco_item_pk       = this.$refs.gridDetails.getDataSource()[j].TCO_ITEM_PK === null ? " " : this.$refs.gridDetails.getDataSource()[j].TCO_ITEM_PK;
                            this.objInvoice_D.Product.Attribute_01      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE1) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE1);
                            this.objInvoice_D.Product.Attribute_02      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE2) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE2);
                            this.objInvoice_D.Product.Attribute_03      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE3) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE3);
                            this.objInvoice_D.Product.Attribute_04      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE4) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE4);
                            this.objInvoice_D.Product.Attribute_05      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE5) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE5);
                            this.objInvoice_D.Product.Seq               = this.$refs.gridDetails.getDataSource()[j].SEQ === null ? " " : this.$refs.gridDetails.getDataSource()[j].SEQ;
                            this.objInvoice_D.Product.Seq_Dis           = this.$refs.gridDetails.getDataSource()[j].SEQ_DIS === null ? " " : this.$refs.gridDetails.getDataSource()[j].SEQ_DIS;
                            this.objInvoice_D.Product.Tax_Rate          = this.$refs.gridDetails.getDataSource()[j].VAT_RATE === null ? " " : this.$refs.gridDetails.getDataSource()[j].VAT_RATE;
                            
                            xmlPro = xmlPro + this.objectToXml(this.objInvoice_D);

                            console.log(this.objInvoice_D);
                        }
                    }
                    xmlPro = this.safeXMLValue(xmlPro);
                    xmlPro = "<Products>" + xmlPro + "</Products>";
                    xmlStr = xmlStr + xmlPro;
                    xmlStr = xmlStr + "</Invoice></Inv>";
                    xmlPro = "";
                }
            }
            arg_XmlStr = "<Invoices>" + xmlStr + "</Invoices>";

            //return;
            // jQuery.support.cors = true;
            // $.ajax({
            //     type: "POST",
            //     url: "http://genuclouding.com/wseinvoice/BSService.asmx/ListIssueInvoice_v8",
            //     data: {
            //         arg_XmlStr: arg_XmlStr,
            //     },
            //     dataType: "text",
            //     crossDomain: true,
            //     success: this.OnSuccessCall,
            //     error: this.OnErrorCall,
            // });
            //}3

            let resData = await this.$axios.$post("/einvoice/send-data-einvoice", {
            responseType: "json",
            para: arg_XmlStr,
            });

            if(resData.success)
            {
                this.showNotification("success", this.$t(resData.message), "");
                this.onSearch();

            }else
            {
                this.showNotification("waring", this.$t(resData.message), "");
                this.onSearch();

            }

        },

        OnSuccessCall(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
            let obj = $.parseJSON(xml.text());
            this.txtTei_Einvoice_M_PK = obj.result;
            this.txtInvoice_No = obj.Invoice_no;
            //this.txtCheckCodeList =  obj.Check_Code;
            //this.txtInvoice_No_Count = obj.Count_EInvoice;
            if (obj.Count_EInvoice == "") {
                this.txtInvoice_No_Count = this.$refs.gridMaster.getSelectedRows().length;
            } else {
                this.txtInvoice_No_Count = obj.Count_EInvoice;
            }
            this.txtTac_Crca_PK = obj.TAC_CRAC_PK;
            this.insertInvoiceNoEI();
        },

        OnErrorCall(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
            alert(xml.text());
            let obj = $.parseJSON(xml.text());
            this.txtTei_Einvoice_M_PK = obj.result;
            this.txtInvoice_No = obj.Invoice_no;
            if (obj.Count_EInvoice == "") {
                this.txtInvoice_No_Count = this.$refs.gridMaster.getSelectedRows().length;
            } else {
                this.txtInvoice_No_Count = obj.Count_EInvoice;
            }
            this.txtTac_Crca_PK = obj.TAC_CRAC_PK;
            this.insertInvoiceNoEI();
        },

        async insertInvoiceNoEI() {
            const dso = {
                type: "process",
                updpro: "AC_UPD_6060054_RESULT",
                para: [
                    this.txtTei_Einvoice_M_PK,
                    this.txtTac_Crca_PK,
                    this.txtInvoice_No,
                    this.txtInvoice_No_Count,
                ],
            };
            await this._dsoCall(dso, "process", true);
            this.tEinvoice_M_PK = "";
            this.txtInvoice_No = "";
            this.txtInvoice_No_Count = "";
            this.txtTac_Crca_PK = "";
            this.onSearch();
        },

        async OnCancelEinvoice() {
            let xmlStr = "";
            let xmlPro = "";
            let arg_XmlStr = "";
            this.initobjInvoice_M();
            this.initobjInvoice_D();
            //if (confirm("Are you sure you want to cancel sending to E-Invoice?")) {
            for (let i = 0; i < this.$refs.gridMaster.getSelectedRows().length; i++) {
                if ( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO === null || this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO.length > 0 ) 
                {
                    this.objInvoice_M.Inv.key                               = this.$refs.gridMaster.getSelectedRows()[i].PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].PK;
                    this.objInvoice_M.Inv.Invoice.tei_company_pk            = this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_PK === null ?  " " :  this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_PK;
                    this.objInvoice_M.Inv.Invoice.company_name              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_NM ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].TEI_COMPANY_NM );
                    this.objInvoice_M.Inv.Invoice.company_tax_code          = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COMPANY_TAXCODE ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COMPANY_TAXCODE );
                    this.objInvoice_M.Inv.Invoice.TrsDate                   = this.$refs.gridMaster.getSelectedRows()[i].TR_DATE.replace('-','').replace('-','') === null ?  " " : this.$refs.gridMaster.getSelectedRows()[i].TR_DATE.replace('-','').replace('-','');
                    this.objInvoice_M.Inv.Invoice.tr_ccy                    = this.$refs.gridMaster.getSelectedRows()[i].TR_CCY === null ?  " " : this.$refs.gridMaster.getSelectedRows()[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_ccy                  = this.$refs.gridMaster.getSelectedRows()[i].TR_CCY === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_exrate               = this.$refs.gridMaster.getSelectedRows()[i].BK_RATE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].BK_RATE;
                    this.objInvoice_M.Inv.Invoice.Trs_exrate                = this.$refs.gridMaster.getSelectedRows()[i].TR_RATE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TR_RATE;
                    this.objInvoice_M.Inv.Invoice.Account_pk                = this.$refs.gridMaster.getSelectedRows()[i].TAC_ABACCTCODE_PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TAC_ABACCTCODE_PK;
                    this.objInvoice_M.Inv.Invoice.Account_code              = " "; //
                    this.objInvoice_M.Inv.Invoice.Account_nm                = " "; //
                    this.objInvoice_M.Inv.Invoice.Serial_no                 = this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO;
                    this.objInvoice_M.Inv.Invoice.Form_No                   = this.$refs.gridMaster.getSelectedRows()[i].FORM_NO === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].FORM_NO;
                    this.objInvoice_M.Inv.Invoice.Enclose                   = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].TR_ENCLOSE ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].TR_ENCLOSE);
                    this.objInvoice_M.Inv.Invoice.DeclNo                    = this.$refs.gridMaster.getSelectedRows()[i].DECLARE_NO === null ?  " " : this.$refs.gridMaster.getSelectedRows()[i].DECLARE_NO;
                    //this.objInvoice_M.Inv.Invoice.DueDate           = this.$refs.gridMaster.getSelectedRows()[i].DUA === null ? ' ' : this.$refs.gridMaster.getSelectedRows()[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusCode                   = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_CD ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_CD);
                    this.objInvoice_M.Inv.Invoice.CusName                   = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_NM ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].COLLECTION_NM );
                    this.objInvoice_M.Inv.Invoice.CusCom                    = " ";
                    this.objInvoice_M.Inv.Invoice.Buyer                     = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].BUYER_NAME ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].BUYER_NAME);
                    this.objInvoice_M.Inv.Invoice.CusAddress                = " ";
                    this.objInvoice_M.Inv.Invoice.CusPhone                  = " ";
                    this.objInvoice_M.Inv.Invoice.CusTaxCode                = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].CUS_TAX_CODE) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].CUS_TAX_CODE);
                    this.objInvoice_M.Inv.Invoice.Description               = this.replaceAllExt(this.replaceAllExt(this.$refs.gridMaster.getSelectedRows()[i].REMARK,"&", "&#38;" ), '"', "&#34;"); 
                    //this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK) === null ? ' ' : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK);
                    this.objInvoice_M.Inv.Invoice.Local_Description         = this.replaceAllExt(this.replaceAllExt(this.$refs.gridMaster.getSelectedRows()[i].REMARK2, "&", "&#38;" ), '"', "&#34;" ); 
                    // this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK2) === null ? ' ' : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].REMARK2);
                    this.objInvoice_M.Inv.Invoice.Receiver                  = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].RECV_PERSON) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].RECV_PERSON );
                    this.objInvoice_M.Inv.Invoice.PaymentMethod             = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].PAYMENT) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].PAYMENT );
                    this.objInvoice_M.Inv.Invoice.GrossValue                = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount0                = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue0               = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount5                = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue5               = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount10               = " ";
                    this.objInvoice_M.Inv.Invoice.VATRate                   = this.$refs.gridMaster.getSelectedRows()[i].VAT_RATE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].VAT_RATE;
                    this.objInvoice_M.Inv.Invoice.GrossValue10              = " ";
                    this.objInvoice_M.Inv.Invoice.Total                     = this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_BK_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.Total_Trans               = this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_TR_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_NET_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount                 = this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_BK_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount_Trans           = this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_TR_AMT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TOT_VAT_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.Amount                    = " ";
                    this.objInvoice_M.Inv.Invoice.AmountInWords             = " ";
                    this.objInvoice_M.Inv.Invoice.ArisingDate               = " ";
                    this.objInvoice_M.Inv.Invoice.EmailDeliver              = " ";
                    this.objInvoice_M.Inv.Invoice.SMSDeliver                = " ";
                    this.objInvoice_M.Inv.Invoice.User_id                   = this.user.USER_ID;
                    this.objInvoice_M.Inv.Invoice.tac_crca_pk               = this.$refs.gridMaster.getSelectedRows()[i].PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].PK;
                    this.objInvoice_M.Inv.Invoice.tr_type                   = this.$refs.gridMaster.getSelectedRows()[i].TR_TYPE === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TR_TYPE;
                    this.objInvoice_M.Inv.Invoice.Invoicedate               = this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DATE.replace('-','').replace('-','') === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DATE.replace('-','').replace('-','');
                    this.objInvoice_M.Inv.Invoice.Invoice_Type              = this.$refs.gridMaster.getSelectedRows()[i].INVOICE_TYPE_S === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].INVOICE_TYPE_S;
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC);
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc2             = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC_2) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DESC_2);
                    this.objInvoice_M.Inv.Invoice.DeclDate                  = this.$refs.gridMaster.getSelectedRows()[i].DECLARE_DT === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusAddress1               = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD1) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD1);
                    this.objInvoice_M.Inv.Invoice.CusAddress2               = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD2) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD2);
                    this.objInvoice_M.Inv.Invoice.CusAddress3               = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD3) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ADD3);
                    this.objInvoice_M.Inv.Invoice.Attribute_01              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE1) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE1);
                    this.objInvoice_M.Inv.Invoice.Attribute_02              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE2) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE2 );
                    this.objInvoice_M.Inv.Invoice.Attribute_03              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE3 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE3 );
                    this.objInvoice_M.Inv.Invoice.Attribute_04              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE4 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE4 );
                    this.objInvoice_M.Inv.Invoice.Attribute_05              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE5 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE5 );
                    this.objInvoice_M.Inv.Invoice.Attribute_06              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE6 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE6);
                    this.objInvoice_M.Inv.Invoice.Attribute_07              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE7 ) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE7);
                    this.objInvoice_M.Inv.Invoice.Attribute_08              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE8) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE8);
                    this.objInvoice_M.Inv.Invoice.Attribute_09              = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE9) === null ? " " : this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE9);
                    this.objInvoice_M.Inv.Invoice.Attribute_10              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE10 ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ATTRIBUTE10);
                    this.objInvoice_M.Inv.Invoice.tei_company_pk_p          = this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.tei_customer_pk           = this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK === null ? " " : this.$refs.gridMaster.getSelectedRows()[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.AdjustType                = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ADJUST_TYPE ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].ADJUST_TYPE);
                    this.objInvoice_M.Inv.Invoice.InvoiceRef                = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_NO_REF );
                    this.objInvoice_M.Inv.Invoice.InvoiceRef_Dt             = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DT_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_DT_REF);
                    this.objInvoice_M.Inv.Invoice.SerialNoRef               = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].SERIAL_NO_REF);
                    this.objInvoice_M.Inv.Invoice.FormNoRef                 = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].FORM_NO_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].FORM_NO_REF);
                    this.objInvoice_M.Inv.Invoice.InvoicePkRef              = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_PK_REF ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].INVOICE_PK_REF);
                    this.objInvoice_M.Inv.Invoice.tei_einvoice_m_pk         = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].TEI_EINVOICE_M_PK ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].TEI_EINVOICE_M_PK);
                    this.objInvoice_M.Inv.Invoice.Total_Trans_After         = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.Total_After               = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.VATAmount_Trans_After     = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.VATAmount_After           = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_AFTER ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_AFTER);
                    this.objInvoice_M.Inv.Invoice.Disparity_Amt             = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_ORG ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].NET_TR_AMT_ORG);
                    this.objInvoice_M.Inv.Invoice.Disparity_Amt_Tr          = this.convertHtmlCode(this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_ORG ) === null ? " " : this.convertHtmlCode(  this.$refs.gridMaster.getSelectedRows()[i].NET_BK_AMT_ORG  );
                    this.objInvoice_M.Inv.Invoice.Disparity_VAT             = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_ORG ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_TR_AMT_ORG );
                    this.objInvoice_M.Inv.Invoice.Disparity_VAT_Tr          = this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_ORG ) === null ? " " : this.convertHtmlCode( this.$refs.gridMaster.getSelectedRows()[i].VAT_BK_AMT_ORG );
                    let tp = this.objectToXml(this.objInvoice_M);
                    tp = this.safeXMLValue(tp);
                    tp = tp.replace("</Invoice></Inv>", "");
                    xmlStr = xmlStr + tp;

                    for (let j = 0; j < this.$refs.gridDetails.getDataSource().length; j++) {
                        if ( this.$refs.gridMaster.getSelectedRows()[i].PK == this.$refs.gridDetails.getDataSource()[j].TAC_CRCA_PK ) 
                        {
                            this.objInvoice_D.Product.OrderNo       = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ORDER_NO) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ORDER_NO);
                            this.objInvoice_D.Product.Code          = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE);
                            this.objInvoice_D.Product.ProdName      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_NAME) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_NAME);
                            this.objInvoice_D.Product.ProdUnit      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_UOM) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_UOM);
                            if (this.$refs.gridDetails.getDataSource()[j].TCO_ITEM_PK === null) {
                                if (this.$refs.gridDetails.getDataSource()[j].QTY === 0) 
                                { 
                                    this.objInvoice_D.Product.ProdQuantity = " ";
                                }
                                if (this.$refs.gridDetails.getDataSource()[j].U_PRICE === 0) 
                                {
                                    this.objInvoice_D.Product.ProdPrice = " ";
                                }

                            this.objInvoice_D.Product.Amount        =  this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT === 0 ? " " : this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT;
                            this.objInvoice_D.Product.ProdQuantity  = this.$refs.gridDetails.getDataSource()[j].QTY === null ? " " : this.$refs.gridDetails.getDataSource()[j].QTY;
                            this.objInvoice_D.Product.ProdPrice     = this.$refs.gridDetails.getDataSource()[j].U_PRICE === null ? " " : this.$refs.gridDetails.getDataSource()[j].U_PRICE;
                            this.objInvoice_D.Product.Amount        = this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT;
                        } else {
                            this.objInvoice_D.Product.ProdQuantity  = this.$refs.gridDetails.getDataSource()[j].QTY === null ? " " : this.$refs.gridDetails.getDataSource()[j].QTY;
                            this.objInvoice_D.Product.ProdPrice     = this.$refs.gridDetails.getDataSource()[j].U_PRICE === null ? " " : this.$refs.gridDetails.getDataSource()[j].U_PRICE;
                            this.objInvoice_D.Product.Amount        = this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT === null ? " " : this.$refs.gridDetails.getDataSource()[j].NET_TR_AMT;
                            }

                        this.objInvoice_D.Product.Total             = " ";
                        this.objInvoice_D.Product.Extra1            = " ";
                        this.objInvoice_D.Product.VATAmount         = " ";

                        this.objInvoice_D.Product.DDescription      = this.replaceAllExt(this.replaceAllExt(this.$refs.gridDetails.getDataSource()[j].REMARK, "&", "&#38;" ), '"', "&#34;" ) === null ? " " : this.replaceAllExt( this.replaceAllExt( this.$refs.gridDetails.getDataSource()[j].REMARK, "&", "&#38;" ), '"', "&#34;" );
                        this.objInvoice_D.Product.DLDescription     = this.replaceAllExt( this.replaceAllExt( this.$refs.gridDetails.getDataSource()[j].REMARK2, "&", "&#38;" ), '"', "&#34;" ) === null ? " " : this.replaceAllExt( this.replaceAllExt( this.$refs.gridDetails.getDataSource()[j].REMARK2, "&",  "&#38;" ), '"', "&#34;" );
                        this.objInvoice_D.Product.tac_crcad_pk      = this.$refs.gridDetails.getDataSource()[j].PK === null ? " " : this.$refs.gridDetails.getDataSource()[j].PK;
                        this.objInvoice_D.Product.itemcode          = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ITEM_CODE);
                        this.objInvoice_D.Product.tco_item_pk       = this.$refs.gridDetails.getDataSource()[j].TCO_ITEM_PK === null ? " " : this.$refs.gridDetails.getDataSource()[j].TCO_ITEM_PK;
                        this.objInvoice_D.Product.Attribute_01      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE1) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE1);
                        this.objInvoice_D.Product.Attribute_02      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE2) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE2);
                        this.objInvoice_D.Product.Attribute_03      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE3) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE3);
                        this.objInvoice_D.Product.Attribute_04      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE4) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE4);
                        this.objInvoice_D.Product.Attribute_05      = this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE5) === null ? " " : this.convertHtmlCode(this.$refs.gridDetails.getDataSource()[j].ATTRIBUTE5);
                        this.objInvoice_D.Product.Seq               = this.$refs.gridDetails.getDataSource()[j].SEQ === null ? " " : this.$refs.gridDetails.getDataSource()[j].SEQ;
                        this.objInvoice_D.Product.Seq_Dis           = this.$refs.gridDetails.getDataSource()[j].SEQ_DIS === null ? " " : this.$refs.gridDetails.getDataSource()[j].SEQ_DIS;

                            xmlPro = xmlPro + this.objectToXml(this.objInvoice_D);
                        }
                    }
                    xmlPro = this.safeXMLValue(xmlPro);
                    xmlPro = "<Products>" + xmlPro + "</Products>";
                    xmlStr = xmlStr + xmlPro;
                    xmlStr = xmlStr + "</Invoice></Inv>";
                    xmlPro = "";
                }
            }
            arg_XmlStr = "<Invoices>" + xmlStr + "</Invoices>";

            // jQuery.support.cors = true;
            // $.ajax({
            //     type: "POST",
            //     url: "http://genuclouding.com/wseinvoice/BSService.asmx/List_Cancel_Invoice_v2", //List_Cancel_Invoice_v2
            //     data: {
            //         arg_XmlStr: arg_XmlStr,
            //     },
            //     dataType: "text",
            //     crossDomain: true,
            //     success: this.OnSuccessCall_Cancel,
            //     error: this.OnErrorCall_Cancel,
            // });
            

            let resData = await this.$axios.$post("/einvoice/cancel-data-einvoice", {
            responseType: "json",
            para: arg_XmlStr,
            });

            if(resData.success)
            {
                this.showNotification("success", this.$t(resData.message), "");
                this.onSearch();

            }else
            {
                this.showNotification("waring", this.$t(resData.message), "");
                this.onSearch();

            }
           
        },

        OnSuccessCall_Cancel(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
            // alert(xml.text());
            let obj = $.parseJSON(xml.text());
            this.txtTac_Crca_PK = obj.result;
            this.txtInvoice_No_Count = obj.Count_Invoice;
            this.cancelInvoiceNoEI();
        },

        OnErrorCall_Cancel(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
            alert(xml.text());
            let obj = $.parseJSON(xml.text());
            this.txtTac_Crca_PK = obj.result;
            if (obj.Count_Invoice == "") {
                this.txtInvoice_No_Count = this.$refs.gridMaster.getSelectedRows().length;
            } else {
                this.txtInvoice_No_Count = obj.Count_Invoice;
            }

            this.cancelInvoiceNoEI();
        },

        async cancelInvoiceNoEI() {
            const dso = {
                type: "process",
                updpro: "AC_PRO_6060054_CANCEL_RESULT",
                para: [this.txtTac_Crca_PK, this.txtInvoice_No_Count],
            };
            await this._dsoCall(dso, "process", true);
            this.txtInvoice_No_Count = "";
            this.txtTac_Crca_PK = "";
            this.onSearch();
        },

        async OnCheckStatusEinvoice() {
            let tei_company_pk = "";
            this.bizPlaceList.forEach(x => {
                    if(x.PK == this.lstBiz_Place)
                    {
                        tei_company_pk = x.TEI_COMPANY_PK;
                    }
            
            });

            // let jsondata = {
            //     tco_company_pk : this.lstCompany,
            //     tei_company_pk : tei_company_pk,
            //     dt_from : this.transDateFrom.replace("-", "").replace("-", ""),
            //     dt_to : this.transDateTo.replace("-", "").replace("-", "")
            // }  
            
            // if(res.data.length > 0) {
            //     let _EI_STATUS = "";
            //     let _TAC_CRCA_PK_ITF = "";
            //     let _CANCEL_REASON = "";
            //     let _CANCEL_DT = "";
            //     let _SIGN_DT = "";
            //     let index = 0;
            //     let _INVOICE_NO = "";
            //     for (let i = 0; i < res.data.length; i++) {
            //         _EI_STATUS = res.data[i].EI_STATUS + "," + _EI_STATUS;
            //         _TAC_CRCA_PK_ITF = res.data[i].TAC_CRCA_PK_ITF + "," + _TAC_CRCA_PK_ITF;
            //         _CANCEL_REASON = res.data[i].CANCEL_REASON + "," + _CANCEL_REASON;
            //         _CANCEL_DT = res.data[i].CANCEL_DT + "," + _CANCEL_DT;
            //         index = index + 1;
            //     _INVOICE_NO = res.data[i].INVOICE_NO + "," + _INVOICE_NO; 
            //     _SIGN_DT = res.data[i].SIGN_DT + "," + _SIGN_DT; 
            //     }
            //     this.txtEI_STATUS = _EI_STATUS;
            //     this.txtTAC_CRCA_PK_ITF = _TAC_CRCA_PK_ITF;
            //     this.txtCANCEL_REASON = _CANCEL_REASON;
            //     this.txtCANCEL_DT = _CANCEL_DT;
            //     this.txtIndex = index;
            //     this.txtINVOICENO = _INVOICE_NO;
            //     this.txtSIGN_DT = _SIGN_DT;
            //     this.checkInvoiceNoEI();
            // }
             let jsondata = this.lstCompany + "|" + tei_company_pk + "|" +   this.transDateFrom.replace("-", "").replace("-", "") + "|" + this.transDateTo.replace("-", "").replace("-", "");
            let res = await this.$axios.$post("/einvoice/checking-status-einvoice-client", {
            responseType: "json",
            para: jsondata,
            });

            if(res.length > 0) {
                let _EI_STATUS = "";
                let _TAC_CRCA_PK_ITF = "";
                let _CANCEL_REASON = "";
                let _CANCEL_DT = "";
                let _SIGN_DT = "";
                let index = 0;
                let _INVOICE_NO = "";
                for (let i = 0; i < res.length; i++) {
                    _EI_STATUS = res[i].EI_STATUS + "," + _EI_STATUS;
                    _TAC_CRCA_PK_ITF = res[i].TAC_CRCA_PK_ITF + "," + _TAC_CRCA_PK_ITF;
                    _CANCEL_REASON = res[i].CANCEL_REASON + "," + _CANCEL_REASON;
                    _CANCEL_DT = res[i].CANCEL_DT + "," + _CANCEL_DT;
                    index = index + 1;
                _INVOICE_NO = res[i].INVOICE_NO + "," + _INVOICE_NO; 
                _SIGN_DT = res[i].SIGN_DT + "," + _SIGN_DT; 
                }
                this.txtEI_STATUS = _EI_STATUS;
                this.txtTAC_CRCA_PK_ITF = _TAC_CRCA_PK_ITF;
                this.txtCANCEL_REASON = _CANCEL_REASON;
                this.txtCANCEL_DT = _CANCEL_DT;
                this.txtIndex = index;
                this.txtINVOICENO = _INVOICE_NO;
                this.txtSIGN_DT = _SIGN_DT;
                this.checkInvoiceNoEI();
            }

            // jQuery.support.cors = true;
            // $.ajax({
            //     type: "POST",
            //     url: "//genuclouding.com/wseinvoice/BSService.asmx/Get_Status_EInvoice_v3",
            //     data: {
            //         arg_XmlStr: arg_XmlStr
            //     },
            //     dataType: "text",
            //     crossDomain: true,
            //     success: this.OnSuccessCall_Check,
            //     error: this.OnErrorCall_Check,
            // });
        },

        OnSuccessCall_Check(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
            //alert(xml.text());
            let obj = $.parseJSON(xml.text());
            let _EI_STATUS = "";
            let _TAC_CRCA_PK_ITF = "";
            let _CANCEL_REASON = "";
            let _CANCEL_DT = "";
            let _SIGN_DT = "";
            let index = 0;
            let _INVOICE_NO = "";
            for (let i = 0; i < obj.length; i++) {
                _EI_STATUS = obj[i].EI_STATUS + "," + _EI_STATUS;
                _TAC_CRCA_PK_ITF = obj[i].TAC_CRCA_PK_ITF + "," + _TAC_CRCA_PK_ITF;
                _CANCEL_REASON = obj[i].CANCEL_REASON + "," + _CANCEL_REASON;
                _CANCEL_DT = obj[i].CANCEL_DT + "," + _CANCEL_DT;
                index = index + 1;
               _INVOICE_NO = obj[i].INVOICE_NO + "," + _INVOICE_NO; 
               _SIGN_DT = obj[i].SIGN_DT + "," + _SIGN_DT; 
            }
            this.txtEI_STATUS = _EI_STATUS;
            this.txtTAC_CRCA_PK_ITF = _TAC_CRCA_PK_ITF;
            this.txtCANCEL_REASON = _CANCEL_REASON;
            this.txtCANCEL_DT = _CANCEL_DT;
            this.txtIndex = index;
            this.txtINVOICENO = _INVOICE_NO;
            this.txtSIGN_DT = _SIGN_DT;
            this.checkInvoiceNoEI();
        },

        OnErrorCall_Check(response) {
            //alert('error =' + response.statusText);
            alert(response.status + " - " + response.statusText);
        },

        async checkInvoiceNoEI() {
            const dso = {
                type: "process",
                updpro: "AC_UPD_6060110_STATUS_INV",
                para: [
                    this.txtTAC_CRCA_PK_ITF,
                    this.txtEI_STATUS,
                    this.txtCANCEL_REASON,
                    this.txtCANCEL_DT,
                    this.txtSIGN_DT,
                    this.txtIndex,
                    this.txtINVOICENO
                ],
            };
            await this._dsoCall(dso, "process", true);
            this.txtInvoice_No_Count = "";
            this.txtTac_Crca_PK = "";
            this.onSearch();
        },

        buttonStatus() {
            if (this.$refs.gridMaster.getDataSource().length > 0) {
                if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "1") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = true;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "2") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = false;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "0") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = false;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "3") {
                    this.btnSendEinvoice = true;
                    this.btnCancelEinvoice = true;
                } else if (this.$refs.gridMaster.getDataSource()[0].TR_STATUS === "9") {
                    this.btnCancelEinvoice = true;
                    this.btnSendEinvoice = true;
                    if (this.$refs.gridMaster.getDataSource()[0].EI_STATUS === "1") {
                        this.btnSendEinvoice = false;
                    } else {
                        this.btnSendEinvoice = true;
                    }
                    if (this.$refs.gridMaster.getDataSource()[0].EI_STATUS === "0") {
                        this.btnCancelEinvoice = false;
                    } else {
                        this.btnCancelEinvoice = true;
                    }
                }
            }
        },

        async checkDateEInvoice() {
            if(this.$refs.gridMaster.getSelectedRows().length > 0 )
            {
                this.transDateFrom = this.$refs.gridMaster.getSelectedRows()[0].INVOICE_DATE.replace('-', '').replace('-', '');
                this.lstFrom_No = this.$refs.gridMaster.getSelectedRows()[0].FORM_NO;
                this.lstSerial_No = this.$refs.gridMaster.getSelectedRows()[0].SERIAL_NO;
            }else
            {
                this.showNotification("warning", this.$t("error_occurs"), "pls_input_einvoice");
                return;
            }
            this.$axios
                .$post("dso/callproc", {
                    proc: "AC_PRO_6060110_CHECK_EINV",
                    para: [
                        this.lstCompany,
                        this.lstFrom_No,
                        this.lstSerial_No,
                        this.transDateFrom,
                        this.txtEInvoice_NoS,
                    ],
                })
                .then((res) => {
                    if (res.data) {
                        const value = res.data[0];
                        if (value.STATUS_YN === "0") {
                            this.OnSendEinvoice();
                        } else {
                            this.showNotification(
                                "warning",
                                "notification",
                                this.$t(
                                    "can_not_send_einvoice_beacause_date " + value.STATUS_DATE,
                                    "common"
                                )
                            );
                        }
                    }
                })
                .catch((e) => {
                    this.showNotification("warning", this.$t("error_occurs"), e.message);
                });
        },

        async checkCancelEInvoice() {
            if(this.$refs.gridMaster.getSelectedRows().length > 0 )
            {
                this.transDateFrom = this.$refs.gridMaster.getSelectedRows()[0].INVOICE_DATE.replace('-', '').replace('-', '');
                this.lstFrom_No = this.$refs.gridMaster.getSelectedRows()[0].FORM_NO;
                this.lstSerial_No = this.$refs.gridMaster.getSelectedRows()[0].SERIAL_NO;
            }else
            {
                this.showNotification("warning", this.$t("error_occurs"), "pls_input_einvoice");
                return;
            }
            this.$axios
                .$post("dso/callproc", {
                    proc: "ac_pro_6060054_check_cancel",
                    para: [
                        this.lstCompany,
                        this.lstFrom_No,
                        this.lstSerial_No,
                        this.transDateFrom,
                        this.txtEInvoice_NoS,
                    ],
                })
                .then((res) => {
                    if (res.data) {
                        const value = res.data[0];
                        if (value.STATUS_YN === "0") {
                            this.OnCancelEinvoice();
                        } else {
                            this.showNotification(
                                "warning",
                                "notification",
                                this.$t(
                                    "can_not_cancel_beacause_you_just_invoice_no " +
                                    value.INVOICE_NO,
                                    "common"
                                )
                            );
                        }
                    }
                })
                .catch((e) => {
                    this.showNotification("warning", this.$t("error_occurs"), e.message);
                });
        },

        onClickButton(obj) {
            switch (obj) {
                case "SEND":
                    this.$refs.senEinvoiceDialog.showConfirm(this.$t("do_you_want_send_einvoice"));
                    break;
                case "CANCEL":
                    this.$refs.cancelEinvoiceDialog.showConfirm(this.$t("do_you_want_cancel_einvoice")); //
                    break;
                case "CHECK":
                    this.$refs.checkEinvoiceDialog.showConfirm(this.$t("do_you_want_check_einvoice")); //
                    break;
                case "SEARCH":
                    this.onSearch();    
                    break;
            }
        },

        onAfterLoadGrid()
        {   
            setTimeout(() => {
                this.itemsCount = this.$refs.gridMaster.getDataSource().length;
            }, 1000);
        },
        cellDblClick()
        {

        }

    },
};
</script>
