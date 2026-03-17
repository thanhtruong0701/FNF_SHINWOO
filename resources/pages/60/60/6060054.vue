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
                                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch()" />
                                    </div>
                                </v-col>
                                <!-- row 1 -->
                                <!-- Company -->
                                <v-col lg="3" sm="6" cols="12">
                                    <v-select  clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')" :items="companyList" v-model="lstCompany" @change="onChangeCompany"></v-select>
                                </v-col>
                                <!-- Voucher Type -->
                                <v-col lg="2" sm="6" cols="12" class="
                      d-flex
                      align-center
                      justify-space-between
                      pb-lg-1 pb-2
                    ">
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
                    <DxDataGrid column-resizing-mode="widget" ref="gridMaster" :data-source="dxg_gridMaster" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="true" :columns="deInquiryHeaders" :height="limitHeight" :loadPanel="{
                enabled: isProcessing,
                text: $t('is_loading'),
              }" :no-data-text="$t('no_data')" :paging="{ pageSize: dxg_gridMaster.length }" :selection="{ mode: 'single', showCheckBoxesMode: 'none' }" :show-borders="true" :show-column-lines="true" :onCellPrepared="onCellPrepared" :onSelectionChanged="onSelectionChanged" :show-row-lines="true" :show-selection-controls="true" :selection-mode="selectionMode" :select-all-mode="selectAllMode">
                        <DxEditing mode="cell" start-edit-action="Click" :allow-updating="true" />
                        <DxSelection mode="multiple" v-if="multiSelectMode" selectAllMode="true" :allow-select-all="true" :show-selection-controls="true" />
                        <DxSelection mode="single" v-if="!multiSelectMode" :allow-select-all="false" />
                        <DxFilterRow :visible="true" />
                        <DxExport :enabled="false" :allow-export-selected-data="false" />
                    </DxDataGrid>
                    <DxContextMenu :items="contextMenuItems" :width="200" :target="'#' + idKey" @item-click="_itemMenuClick">
                        <template #item="{ data: e }">
                            <div>
                                <v-icon>{{ e.icon }}</v-icon>
                                <span v-if="e.items" class="dx-icon-spinright" />
                                {{ e.text }}
                            </div>
                        </template>
                    </DxContextMenu>
                </v-col>
            </v-row>

            <!-- Grid Detials -->
            <v-row no-gutters align="center" justify="start" class="mb-2" v-show="false">
                <v-col cols="12">
                    <DxDataGrid column-resizing-mode="widget" ref="gridDetails" :id="'' + idKey" :data-source="dxg_gridDetails" :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="true" :columns="itemInfoHeader" :height="limitHeight" :loadPanel="{
                enabled: isProcessing,
                text: $t('is_loading'),
              }" :no-data-text="$t('no_data')" :paging="{ pageSize: dxg_gridDetails.length }" :selection="{ mode: 'single' }" :show-borders="true" :show-column-lines="true" :onCellPrepared="onCellPrepared" :show-row-lines="true">
                        <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                    </DxDataGrid>
                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <v-text-field v-model="txtTei_Einvoice_M_PK" v-show="false"></v-text-field>
    <v-text-field v-model="txtTac_Crca_PK" v-show="false"></v-text-field>
    <v-text-field v-model="txtINVOICENO" v-show="false"></v-text-field>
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
import {
    jsPDF
} from "jspdf";
import "jspdf-autotable";
import {
    exportDataGrid as exportDataGridToPdf
} from "devextreme/pdf_exporter";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import {
    exportDataGrid
} from "devextreme/excel_exporter";
import saveAs from "file-saver";
import DxDataGrid, {
    DxColumn,
    DxExport,
    DxScrolling,
    DxGrouping,
    DxGroupPanel,
} from "devextreme-vue/data-grid";
import DxContextMenu from "devextreme-vue/context-menu";
import ExcelJS from "exceljs";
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
        txtIndex: "",
        txtINVOICENO:"",
        txt_INVOICE_DESC2: "",
        lst_InvoiceDesc: "",
        txtTotal_Trans: "",
        txtTotal_Book: "",
        txtTotal_Vat_Trans: "",
        txtTotal_Vat_Book: "",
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
        txtNet_Trans: "",
        txtNet_Book: "",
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
                    width: 0,
                    caption: this.$t("pk"),
                },
                {
                    dataField: "VOUCHERNO",
                    caption: this.$t("voucher_no"),
                },
                {
                    dataField: "VOUCHER_TYPE",
                    caption: this.$t("voucher_type"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "SEQ",
                    caption: this.$t("seq"),
                },
                {
                    dataField: "INVOICE_TYPE",
                    caption: this.$t("invoice_type"),
                },
                {
                    dataField: "TYPE_INVOICE",
                    caption: this.$t("ei_type"),
                },
                {
                    dataField: "INVOICE_STATUS",
                    caption: this.$t("ei_status"),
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
                    dataType: "date",
                    visible: false,
                    format: this.curLang.DATE_FORMAT,
                },
                {
                    dataField: "FORM_NO",
                    caption: this.$t("form_no"),
                },
                {
                    dataField: "SERIAL_NO",
                    caption: this.$t("serial_no"),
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
                },
                {
                    dataField: "TR_CCY",
                    caption: this.$t("currency"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "VAT_RATE",
                    caption: this.$t("ex_rate"),
                },
                {
                    dataField: "AMOUNT",
                    caption: this.$t("amount"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "TOT_VAT_BK_AMT",
                    caption: this.$t("tot_vat_bk_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOT_VAT_TR_AMT",
                    caption: this.$t("tot_vat_tr_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "TOT_NET_BK_AMT",
                    caption: this.$t("tot_net_bk_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "TOT_NET_TR_AMT",
                    caption: this.$t("tot_net_tr_amt"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 2)}`;
                    },
                },
                {
                    dataField: "COLLECTION_CD",
                    caption: this.$t("customer_id"),
                },
                {
                    dataField: "COLLECTION_NM",
                    caption: this.$t("customer_name"),
                },
                {
                    dataField: "COLLECTION_PK",
                    width: 0,
                    caption: this.$t("customer_pk"),
                },
                {
                    dataField: "REMARK",
                    caption: this.$t("description"),
                },
                {
                    dataField: "REMARK2",
                    caption: this.$t("local_description"),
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
                    width: 0,
                },
                {
                    dataField: "DECLARE_NO",
                    caption: this.$t("declare_no"),
                    width: 0,
                },
                {
                    dataField: "CI_DATE",
                    caption: this.$t("ci_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    width: 0,
                },
                {
                    dataField: "CI_NO",
                    caption: this.$t("ci_no"),
                    width: 0,
                },
                {
                    dataField: "CONTRAC_DATE",
                    caption: this.$t("contract_date"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "CONTRAC_NO",
                    caption: this.$t("contract_no"),
                },
                {
                    dataField: "TEI_COMPANY_PK",
                    width: 0,
                    caption: this.$t("tei_company_pk"),
                },
                {
                    dataField: "COMPANY_TAXCODE",
                    caption: this.$t("tax_code"),
                },
                {
                    dataField: "BK_RATE",
                    caption: this.$t("bk_rate"),
                    width: 0,
                },
                {
                    dataField: "TR_RATE",
                    caption: this.$t("tr_rate"),
                    width: 0,
                },
                {
                    dataField: "TAC_ABACCTCODE_PK",
                    width: 0,
                    caption: this.$t("tac_abacctcode_pk"),
                },
                {
                    dataField: "INVOICE_DESC",
                    caption: this.$t("invoice_desc"),
                    width: 0,
                },
                {
                    dataField: "INVOICE_DESC_2",
                    caption: this.$t("invoice_desc_2"),
                    width: 0,
                },

                {
                    dataField: "ADD1",
                    caption: this.$t("add_1"),
                },
                {
                    dataField: "ADD2",
                    caption: this.$t("add_2"),
                    width: 0,
                },
                {
                    dataField: "ADD3",
                    caption: this.$t("add_3"),
                    width: 0,
                },
                {
                    dataField: "TR_ENCLOSE",
                    caption: this.$t("tr_enclose"),
                    width: 0,
                },
                {
                    dataField: "DUE_DATE",
                    caption: this.$t("due_date"),
                    dataType: "date",
                    format: this.curLang.DATE_FORMAT,
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "CUS_TAX_CODE",
                    caption: this.$t("customer tax code"),
                },
                {
                    dataField: "RECV_PERSON",
                    caption: this.$t("recv_person"),
                    width: 0,
                },
                {
                    dataField: "PAYMENT",
                    caption: this.$t("payment"),
                    cssClass: "cell-align-center",
                },
                {
                    dataField: "AR_USE_E_INVOICE",
                    caption: this.$t("yn_invoice"),
                },
                {
                    dataField: "TR_STATUS",
                    width: 0,
                    caption: this.$t("tr_status"),
                },
                {
                    dataField: "EI_STATUS",
                    width: 0,
                    caption: this.$t("e_status"),
                },
                {
                    dataField: "INVOICE_TYPE_S",
                    width: 0,
                    caption: this.$t("inoivce_type_s"),
                },
                {
                    dataField: "VAT_RATE_S",
                    width: 0,
                    caption: this.$t("vat_rate_s"),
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
                    width: 0,
                    caption: this.$t("attribute1"),
                },
                {
                    dataField: "ATTRIBUTE2",
                    width: 0,
                    caption: this.$t("attribute2"),
                },
                {
                    dataField: "ATTRIBUTE3",
                    width: 0,
                    caption: this.$t("attribute3"),
                },
                {
                    dataField: "ATTRIBUTE4",
                    width: 0,
                    caption: this.$t("attribute4"),
                },
                {
                    dataField: "ATTRIBUTE5",
                    width: 0,
                    caption: this.$t("attribute5"),
                },
                {
                    dataField: "ATTRIBUTE6",
                    width: 0,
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
                    width: 0,
                    caption: this.$t("attribute9"),
                },
                {
                    dataField: "ATTRIBUTE10",
                    width: 0,
                    caption: this.$t("attribute10"),
                },
                {
                    dataField: "TEI_COMPANY_NM",
                    caption: this.$t("tei_company_nm"),
                },
                {
                    dataField: "NET_TR_AMT_AFTER",
                    caption: this.$t("net_tr_amt_after"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "NET_BK_AMT_AFTER",
                    caption: this.$t("net_bk_amt_after"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "VAT_TR_AMT_AFTER",
                    caption: this.$t("vat_tr_amt_after"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "VAT_BK_AMT_AFTER",
                    caption: this.$t("vat_bk_amt_after"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "NET_TR_AMT_ORG",
                    caption: this.$t("net_tr_amt_org"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "NET_BK_AMT_ORG",
                    caption: this.$t("net_bk_amt_org"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "VAT_TR_AMT_ORG",
                    caption: this.$t("vat_tr_amt_org"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
                },
                {
                    dataField: "VAT_BK_AMT_ORG",
                    caption: this.$t("vat_bk_amt_org"),
                    customizeText: function ({
                        value
                    }) {
                        return `${self._formatNumber(value, 0)}`;
                    },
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
                    width: 0,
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
                    width: 0,
                },
                {
                    dataField: "TEX_DECL_DTL_PK",
                    width: 0,
                    allowEditing: true,
                    caption: this.$t("tex_decl_dtl_pk"),
                },
                {
                    dataField: "TAC_SO_TAKEOUT_AR_PK",
                    width: 0,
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
                    width: 0,
                    caption: this.$t("attribute1"),
                },
                {
                    dataField: "ATTRIBUTE2",
                    width: 0,
                    caption: this.$t("attribute2"),
                },
                {
                    dataField: "ATTRIBUTE3",
                    width: 0,
                    caption: this.$t("attribute3"),
                },
                {
                    dataField: "ATTRIBUTE4",
                    width: 0,
                    caption: this.$t("attribute4"),
                },
                {
                    dataField: "ATTRIBUTE5",
                    width: 0,
                    caption: this.$t("attribute5"),
                },
                {
                    dataField: "SEQ",
                    width: 0,
                    caption: this.$t("seq"),
                },
                {
                    dataField: "SEQ_DIS",
                    width: 0,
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

            if (this.dxg_gridMaster.length > 0) {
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

                //this.voucherTypeList = results[1]; //ACBG0130
                //this.lstVoucher_Type = this.voucherTypeList[0].VAL3;//"AR";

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

                // this.typeInvoiceList = results[5]; //ACEI0090
                // this.lstTypeInvoice = this.typeInvoiceList[0].CODE;
                
           

                this.invoiceDescList = results[6]; //EACAB080
                this.lst_InvoiceDesc = this.invoiceDescList[0].CODE;
            }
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
            // const results = await this._getCommonCode2(
            //     parentCodes,
            //     ''
            // );
            // if (results.length) {
            //     this.eiStatusList = results[0]; //ACEI0010
            //     this.eiStatusList.unshift({
            //         CODE: "ALL",
            //         NAME: this.$t("all_select"),
            //     });
            //     this.lstEiStatus = this.eiStatusList[0].CODE;

            //     // this.voucherTypeList = results[1]; //ACBG0130
            //     // this.lstVoucher_Type = "AR";

            //     // this.invoiceTypeList = results[2]; //ACEI0020
            //     // this.lstInvoiceType = this.invoiceTypeList[0].CODE;

            //     this.reportTypeList = results[3]; //GFQC0026
            //     this.lstReport_Type = this.reportTypeList[0].CODE;

            //     this.slipStatusList = results[4]; //ACBG0010
            //     this.slipStatusList.unshift({
            //         CODE: "ALL",
            //         NAME: this.$t("all_select"),
            //     });
            //     this.lstSlip_Status = "ALL";

            //     this.typeInvoiceList = results[5]; //ACEI0090
            //     this.lstTypeInvoice = this.typeInvoiceList[0].CODE;

            //     this.invoiceDescList = results[6]; //EACAB080
            //     this.lst_InvoiceDesc = this.invoiceDescList[0].CODE;

            //     this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [
            //         this.lstCompany,
            //         "ACBG0130",
            //         "AR"
            //     ]);

            //     //this.voucherTypeList = results[4]; //ACBG0130
            //     this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
            // }
        },

        async changeFormNo() {
            const dso_serial_no = {
                type: "list",
                selpro: "AC_SERIAL_NO_EI_ALL",
                para: ["GFQC0024", this.lstCompany, this.lstFrom_No],
            };
            this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
            this.lstSerial_No = this.serialNoList[0].PK;
        },
        async search() {
            let pa = [];
            pa = [
                this.lstCompany,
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
                this.lstBiz_Place,
            ];
            //alert(this.fromDate);
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6060054_LIST_DO_EI_NC",
                para: pa,
            };
            this.dxg_gridMaster = await this._dsoCall(dso, "select", false);
            this.$refs.gridMaster.instance.selectAll();
            this.calculateExtPrice();
            this.buttonStatus();
            this.searchDetails();
        },
        async searchDetails() {
            let pa = [];
            pa = [
                this.lstCompany,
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
                this.lstBiz_Place,
            ];
            const dso = {
                type: "grid",
                selpro: "AC_SEL_6060054_CRCAD_DO_NC",
                para: pa, //type array[]
            };
            this.dxg_gridDetails = await this._dsoCall(dso, "select", false);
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
        onSelectionChanged({
            selectedRowKeys
        }) {
            console.log(this.dxg_gridMaster);
            this.selectedRowKeys_Einvocie = selectedRowKeys;

            if (this.selectedRowKeys_Einvocie.length > 0) {
                this.txtEInvoice_NoS = this.dxg_gridMaster[0].INVOICE_NO; //this.selectedRowKeys_Einvocie[0].INVOICE_NO;
                if (this.selectedRowKeys_Einvocie[0].TR_STATUS == "1") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = true;
                } else if (this.selectedRowKeys_Einvocie[0].TR_STATUS == "2") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = false;
                } else if (this.selectedRowKeys_Einvocie[0].TR_STATUS == "0") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = false;
                } else if (this.selectedRowKeys_Einvocie[0].TR_STATUS == "3") {
                    this.btnSendEinvoice = true;
                    this.btnCancelEinvoice = true;
                } else if (this.selectedRowKeys_Einvocie[0].TR_STATUS == "9") {
                    if (this.selectedRowKeys_Einvocie[0].EI_STATUS == "1") {
                        this.btnSendEinvoice = true;
                        this.btnCancelEinvoice = false;
                    } else {
                        this.btnSendEinvoice = false;
                        this.btnCancelEinvoice = true;
                    }

                    if (this.selectedRowKeys_Einvocie[0].EI_STATUS == "0") {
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
            // if (sText != null || sText == "") {
            //   return sText
            //     .replace("&", "&#38;")
            //     .replace('"', "&#34;")
            //     .replace("<", "&#60;")
            //     .replace(">", "&#62;");
            // } else {
            //   return "";
            // }  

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
        OnSendEinvoice() {
            let xmlStr = "";
            let xmlPro = "";
            let arg_XmlStr = "";
            this.initobjInvoice_M();
            this.initobjInvoice_D();
            // if (confirm("Are you sure you want to make E-Invoice?")) {
            for (let i = 0; i < this.selectedRowKeys_Einvocie.length; i++) {
                if (
                    this.selectedRowKeys_Einvocie[i].INVOICE_NO === null ||
                    this.selectedRowKeys_Einvocie[i].INVOICE_NO === ""
                ) {
                    this.objInvoice_M.Inv.key =
                        this.selectedRowKeys_Einvocie[i].PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].PK;
                    this.objInvoice_M.Inv.Invoice.tei_company_pk =
                        this.selectedRowKeys_Einvocie[i].TEI_COMPANY_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TEI_COMPANY_PK;
                    this.objInvoice_M.Inv.Invoice.company_name =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TEI_COMPANY_NM
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TEI_COMPANY_NM
                        );
                    this.objInvoice_M.Inv.Invoice.company_tax_code =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COMPANY_TAXCODE
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COMPANY_TAXCODE
                        );
                    this.objInvoice_M.Inv.Invoice.TrsDate =
                        this.selectedRowKeys_Einvocie[i].TR_DATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_DATE;
                    this.objInvoice_M.Inv.Invoice.tr_ccy =
                        this.selectedRowKeys_Einvocie[i].TR_CCY === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_ccy =
                        this.selectedRowKeys_Einvocie[i].TR_CCY === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_exrate =
                        this.selectedRowKeys_Einvocie[i].BK_RATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].BK_RATE;
                    this.objInvoice_M.Inv.Invoice.Trs_exrate =
                        this.selectedRowKeys_Einvocie[i].TR_RATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_RATE;
                    this.objInvoice_M.Inv.Invoice.Account_pk =
                        this.selectedRowKeys_Einvocie[i].TAC_ABACCTCODE_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TAC_ABACCTCODE_PK;
                    this.objInvoice_M.Inv.Invoice.Account_code = " "; //
                    this.objInvoice_M.Inv.Invoice.Account_nm = " "; //
                    this.objInvoice_M.Inv.Invoice.Serial_no =
                        this.selectedRowKeys_Einvocie[i].SERIAL_NO === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].SERIAL_NO;
                    this.objInvoice_M.Inv.Invoice.Form_No =
                        this.selectedRowKeys_Einvocie[i].FORM_NO === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].FORM_NO;
                    this.objInvoice_M.Inv.Invoice.Enclose =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TR_ENCLOSE
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TR_ENCLOSE
                        );
                    this.objInvoice_M.Inv.Invoice.DeclNo =
                        this.selectedRowKeys_Einvocie[i].DECLARE_NO === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].DECLARE_NO;
                    //this.objInvoice_M.Inv.Invoice.DueDate           = this.selectedRowKeys_Einvocie[i].DUA === null ? ' ' : this.selectedRowKeys_Einvocie[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusCode =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_CD
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_CD
                        );
                    this.objInvoice_M.Inv.Invoice.CusName =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_NM
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_NM
                        );
                    this.objInvoice_M.Inv.Invoice.CusCom = " ";
                    this.objInvoice_M.Inv.Invoice.Buyer =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].BUYER_NAME
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].BUYER_NAME
                        );
                    this.objInvoice_M.Inv.Invoice.CusAddress = " ";
                    this.objInvoice_M.Inv.Invoice.CusPhone = " ";
                    this.objInvoice_M.Inv.Invoice.CusTaxCode =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].CUS_TAX_CODE
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].CUS_TAX_CODE
                        );
                    this.objInvoice_M.Inv.Invoice.Description = this.replaceAllExt(
                        this.replaceAllExt(
                            this.selectedRowKeys_Einvocie[i].REMARK,
                            "&",
                            "&#38;"
                        ),
                        '"',
                        "&#34;"
                    ); //this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK) === null ? ' ' : this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK);
                    this.objInvoice_M.Inv.Invoice.Local_Description =
                        this.replaceAllExt(
                            this.replaceAllExt(
                                this.selectedRowKeys_Einvocie[i].REMARK2,
                                "&",
                                "&#38;"
                            ),
                            '"',
                            "&#34;"
                        ); // this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK2) === null ? ' ' : this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK2);
                    this.objInvoice_M.Inv.Invoice.Receiver =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].RECV_PERSON
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].RECV_PERSON
                        );
                    this.objInvoice_M.Inv.Invoice.PaymentMethod =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].PAYMENT) ===
                        null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].PAYMENT
                        );
                    this.objInvoice_M.Inv.Invoice.GrossValue = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount0 = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue0 = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount5 = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue5 = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount10 = " ";
                    this.objInvoice_M.Inv.Invoice.VATRate =
                        this.selectedRowKeys_Einvocie[i].VAT_RATE_S === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].VAT_RATE_S;
                    this.objInvoice_M.Inv.Invoice.GrossValue10 = " ";
                    this.objInvoice_M.Inv.Invoice.Total =
                        this.selectedRowKeys_Einvocie[i].TOT_NET_BK_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_NET_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.Total_Trans =
                        this.selectedRowKeys_Einvocie[i].TOT_NET_TR_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_NET_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount =
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_BK_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount_Trans =
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_TR_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.Amount = " ";
                    this.objInvoice_M.Inv.Invoice.AmountInWords = " ";
                    this.objInvoice_M.Inv.Invoice.ArisingDate = " ";
                    this.objInvoice_M.Inv.Invoice.EmailDeliver = " ";
                    this.objInvoice_M.Inv.Invoice.SMSDeliver = " ";
                    this.objInvoice_M.Inv.Invoice.User_id = this.user.USER_ID;
                    this.objInvoice_M.Inv.Invoice.tac_crca_pk =
                        this.selectedRowKeys_Einvocie[i].PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].PK;
                    this.objInvoice_M.Inv.Invoice.tr_type =
                        this.selectedRowKeys_Einvocie[i].TR_TYPE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_TYPE;
                    this.objInvoice_M.Inv.Invoice.Invoicedate =
                        this.selectedRowKeys_Einvocie[i].INVOICE_DATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].INVOICE_DATE;
                    this.objInvoice_M.Inv.Invoice.Invoice_Type =
                        this.selectedRowKeys_Einvocie[i].INVOICE_TYPE_S === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].INVOICE_TYPE_S;
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC
                        );
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc2 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC_2
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC_2
                        );
                    this.objInvoice_M.Inv.Invoice.DeclDate =
                        this.selectedRowKeys_Einvocie[i].DECLARE_DT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusAddress1 =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD1) ===
                        null ?
                        " " :
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD1);
                    this.objInvoice_M.Inv.Invoice.CusAddress2 =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD2) ===
                        null ?
                        " " :
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD2);
                    this.objInvoice_M.Inv.Invoice.CusAddress3 =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD3) ===
                        null ?
                        " " :
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD3);
                    this.objInvoice_M.Inv.Invoice.Attribute_01 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE1
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE1
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_02 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE2
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE2
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_03 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE3
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE3
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_04 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE4
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE4
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_05 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE5
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE5
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_06 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE6
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE6
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_07 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE7
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE7
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_08 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE8
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE8
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_09 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE9
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE9
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_10 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE10
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE10
                        );
                    this.objInvoice_M.Inv.Invoice.tei_company_pk_p =
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.tei_customer_pk =
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.AdjustType =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ADJUST_TYPE
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ADJUST_TYPE
                        );
                    this.objInvoice_M.Inv.Invoice.InvoiceRef =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_NO_REF
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_NO_REF
                        );
                    this.objInvoice_M.Inv.Invoice.InvoiceRef_Dt =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DT_REF
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DT_REF
                        );
                    this.objInvoice_M.Inv.Invoice.SerialNoRef =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].SERIAL_NO_REF
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].SERIAL_NO_REF
                        );
                    this.objInvoice_M.Inv.Invoice.FormNoRef =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].FORM_NO_REF
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].FORM_NO_REF
                        );
                    this.objInvoice_M.Inv.Invoice.InvoicePkRef =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_PK_REF
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_PK_REF
                        );
                    this.objInvoice_M.Inv.Invoice.tei_einvoice_m_pk =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TEI_EINVOICE_M_PK
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TEI_EINVOICE_M_PK
                        );
                    this.objInvoice_M.Inv.Invoice.Total_Trans_After =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_TR_AMT_AFTER
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_TR_AMT_AFTER
                        );
                    this.objInvoice_M.Inv.Invoice.Total_After =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_BK_AMT_AFTER
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_BK_AMT_AFTER
                        );
                    this.objInvoice_M.Inv.Invoice.VATAmount_Trans_After =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_TR_AMT_AFTER
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_TR_AMT_AFTER
                        );
                    this.objInvoice_M.Inv.Invoice.VATAmount_After =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_BK_AMT_AFTER
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_BK_AMT_AFTER
                        );
                    this.objInvoice_M.Inv.Invoice.Disparity_Amt =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_TR_AMT_ORG
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_TR_AMT_ORG
                        );
                    this.objInvoice_M.Inv.Invoice.Disparity_Amt_Tr =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_BK_AMT_ORG
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].NET_BK_AMT_ORG
                        );
                    this.objInvoice_M.Inv.Invoice.Disparity_VAT =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_TR_AMT_ORG
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_TR_AMT_ORG
                        );
                    this.objInvoice_M.Inv.Invoice.Disparity_VAT_Tr =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_BK_AMT_ORG
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].VAT_BK_AMT_ORG
                        );

                    let tp = this.objectToXml(this.objInvoice_M);
                    tp = this.safeXMLValue(tp);
                    tp = tp.replace("</Invoice></Inv>", "");
                    xmlStr = xmlStr + tp;
                    //////
                    console.log(this.dxg_gridDetails.length);
                    for (let j = 0; j < this.dxg_gridDetails.length; j++) {
                        if (
                            this.selectedRowKeys_Einvocie[i].PK ==
                            this.dxg_gridDetails[j].TAC_CRCA_PK
                        ) {
                            this.objInvoice_D.Product.OrderNo =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ORDER_NO) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ORDER_NO);
                            this.objInvoice_D.Product.Code =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE);
                            this.objInvoice_D.Product.ProdName =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_NAME) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_NAME);
                            this.objInvoice_D.Product.ProdUnit =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_UOM) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_UOM);
                            if (this.dxg_gridDetails[j].TCO_ITEM_PK === null) {
                                if (this.dxg_gridDetails[j].QTY === 0) {
                                    this.objInvoice_D.Product.ProdQuantity = " ";
                                }
                                if (this.dxg_gridDetails[j].U_PRICE === 0) {
                                    this.objInvoice_D.Product.ProdPrice = " ";
                                }

                                this.objInvoice_D.Product.Amount =
                                    this.dxg_gridDetails[j].NET_TR_AMT === 0 ?
                                    " " :
                                    this.dxg_gridDetails[j].NET_TR_AMT;

                                this.objInvoice_D.Product.ProdQuantity =
                                    this.dxg_gridDetails[j].QTY === null ?
                                    " " :
                                    this.dxg_gridDetails[j].QTY;
                                this.objInvoice_D.Product.ProdPrice =
                                    this.dxg_gridDetails[j].U_PRICE === null ?
                                    " " :
                                    this.dxg_gridDetails[j].U_PRICE;
                                this.objInvoice_D.Product.Amount =
                                    this.dxg_gridDetails[j].NET_TR_AMT === null ?
                                    " " :
                                    this.dxg_gridDetails[j].NET_TR_AMT;
                            } else {
                                this.objInvoice_D.Product.ProdQuantity =
                                    this.dxg_gridDetails[j].QTY === null ?
                                    " " :
                                    this.dxg_gridDetails[j].QTY;
                                this.objInvoice_D.Product.ProdPrice =
                                    this.dxg_gridDetails[j].U_PRICE === null ?
                                    " " :
                                    this.dxg_gridDetails[j].U_PRICE;
                                this.objInvoice_D.Product.Amount =
                                    this.dxg_gridDetails[j].NET_TR_AMT === null ?
                                    " " :
                                    this.dxg_gridDetails[j].NET_TR_AMT;

                                console.log(
                                    this.objInvoice_D.Product.ProdQuantity +
                                    "  4 " +
                                    this.objInvoice_D.Product.ProdPrice
                                );
                            }

                            this.objInvoice_D.Product.Total = " ";
                            this.objInvoice_D.Product.Extra1 = " ";
                            this.objInvoice_D.Product.VATAmount = " ";

                            this.objInvoice_D.Product.DDescription =
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                ) === null ?
                                " " :
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                );
                            this.objInvoice_D.Product.DLDescription =
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK2,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                ) === null ?
                                " " :
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK2,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                );
                            this.objInvoice_D.Product.tac_crcad_pk =
                                this.dxg_gridDetails[j].PK === null ?
                                " " :
                                this.dxg_gridDetails[j].PK;
                            this.objInvoice_D.Product.itemcode =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE);
                            this.objInvoice_D.Product.tco_item_pk =
                                this.dxg_gridDetails[j].TCO_ITEM_PK === null ?
                                " " :
                                this.dxg_gridDetails[j].TCO_ITEM_PK;
                            this.objInvoice_D.Product.Attribute_01 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE1) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE1);
                            this.objInvoice_D.Product.Attribute_02 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE2) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE2);
                            this.objInvoice_D.Product.Attribute_03 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE3) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE3);
                            this.objInvoice_D.Product.Attribute_04 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE4) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE4);
                            this.objInvoice_D.Product.Attribute_05 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE5) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE5);
                            this.objInvoice_D.Product.Seq =
                                this.dxg_gridDetails[j].SEQ === null ?
                                " " :
                                this.dxg_gridDetails[j].SEQ;
                            this.objInvoice_D.Product.Seq_Dis =
                                this.dxg_gridDetails[j].SEQ_DIS === null ?
                                " " :
                                this.dxg_gridDetails[j].SEQ_DIS;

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

            //return;
            jQuery.support.cors = true;
            $.ajax({
                type: "POST",
                url: "http://genuclouding.com/wseinvoice/BSService.asmx/ListIssueInvoice_v6",
                data: {
                    arg_XmlStr: arg_XmlStr,
                },
                dataType: "text",
                crossDomain: true,
                success: this.OnSuccessCall,
                error: this.OnErrorCall,
            });
            //}
        },
        OnSuccessCall(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
            //alert(xml.text());
            let obj = $.parseJSON(xml.text());
            this.txtTei_Einvoice_M_PK = obj.result;
            this.txtInvoice_No = obj.Invoice_no;
            //this.txtCheckCodeList =  obj.Check_Code;
            //this.txtInvoice_No_Count = obj.Count_EInvoice;
            if (obj.Count_EInvoice == "") {
                this.txtInvoice_No_Count = this.selectedRowKeys_Einvocie.length;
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
                this.txtInvoice_No_Count = this.selectedRowKeys_Einvocie.length;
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

        OnCancelEinvoice() {
            let xmlStr = "";
            let xmlPro = "";
            let arg_XmlStr = "";
            this.initobjInvoice_M();
            this.initobjInvoice_D();
            //if (confirm("Are you sure you want to cancel sending to E-Invoice?")) {
            for (let i = 0; i < this.selectedRowKeys_Einvocie.length; i++) {
                if (
                    this.selectedRowKeys_Einvocie[i].INVOICE_NO === null ||
                    this.selectedRowKeys_Einvocie[i].INVOICE_NO.length > 0
                ) {
                    this.objInvoice_M.Inv.key =
                        this.selectedRowKeys_Einvocie[i].PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].PK;
                    this.objInvoice_M.Inv.Invoice.tei_company_pk =
                        this.selectedRowKeys_Einvocie[i].TEI_COMPANY_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TEI_COMPANY_PK;
                    this.objInvoice_M.Inv.Invoice.company_name =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TEI_COMPANY_NM
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TEI_COMPANY_NM
                        );
                    this.objInvoice_M.Inv.Invoice.company_tax_code =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COMPANY_TAXCODE
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COMPANY_TAXCODE
                        );
                    this.objInvoice_M.Inv.Invoice.TrsDate =
                        this.selectedRowKeys_Einvocie[i].TR_DATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_DATE;
                    this.objInvoice_M.Inv.Invoice.tr_ccy =
                        this.selectedRowKeys_Einvocie[i].TR_CCY === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_ccy =
                        this.selectedRowKeys_Einvocie[i].TR_CCY === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_CCY;
                    this.objInvoice_M.Inv.Invoice.Book_exrate =
                        this.selectedRowKeys_Einvocie[i].BK_RATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].BK_RATE;
                    this.objInvoice_M.Inv.Invoice.Trs_exrate =
                        this.selectedRowKeys_Einvocie[i].TR_RATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_RATE;
                    this.objInvoice_M.Inv.Invoice.Account_pk =
                        this.selectedRowKeys_Einvocie[i].TAC_ABACCTCODE_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TAC_ABACCTCODE_PK;
                    this.objInvoice_M.Inv.Invoice.Account_code = " "; //
                    this.objInvoice_M.Inv.Invoice.Account_nm = " "; //
                    this.objInvoice_M.Inv.Invoice.Serial_no =
                        this.selectedRowKeys_Einvocie[i].SERIAL_NO === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].SERIAL_NO;
                    this.objInvoice_M.Inv.Invoice.Form_No =
                        this.selectedRowKeys_Einvocie[i].FORM_NO === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].FORM_NO;
                    this.objInvoice_M.Inv.Invoice.Enclose =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TR_ENCLOSE
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].TR_ENCLOSE
                        );
                    this.objInvoice_M.Inv.Invoice.DeclNo =
                        this.selectedRowKeys_Einvocie[i].DECLARE_NO === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].DECLARE_NO;
                    this.objInvoice_M.Inv.Invoice.DueDate =
                        this.selectedRowKeys_Einvocie[i].DECLARE_DT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusCode =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_CD
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_CD
                        );
                    this.objInvoice_M.Inv.Invoice.CusName =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_NM
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].COLLECTION_NM
                        );
                    this.objInvoice_M.Inv.Invoice.CusCom = " ";
                    this.objInvoice_M.Inv.Invoice.Buyer =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].BUYER_NAME
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].BUYER_NAME
                        );
                    this.objInvoice_M.Inv.Invoice.CusAddress = " ";
                    this.objInvoice_M.Inv.Invoice.CusPhone = " ";
                    this.objInvoice_M.Inv.Invoice.CusTaxCode =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].CUS_TAX_CODE
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].CUS_TAX_CODE
                        );
                    this.objInvoice_M.Inv.Invoice.Description = this.replaceAllExt(
                        this.replaceAllExt(
                            this.selectedRowKeys_Einvocie[i].REMARK,
                            "&",
                            "&#38;"
                        ),
                        '"',
                        "&#34;"
                    ); //this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK) === null ? ' ' : this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK);
                    this.objInvoice_M.Inv.Invoice.Local_Description =
                        this.replaceAllExt(this.replaceAllExt(this.selectedRowKeys_Einvocie[i].REMARK2, "&", "&#38;"), '"', "&#34;"); // this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK2) === null ? ' ' : this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].REMARK2);
                    this.objInvoice_M.Inv.Invoice.Receiver =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].RECV_PERSON
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].RECV_PERSON
                        );
                    this.objInvoice_M.Inv.Invoice.PaymentMethod =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].PAYMENT) ===
                        null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].PAYMENT
                        );
                    this.objInvoice_M.Inv.Invoice.GrossValue = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount0 = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue0 = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount5 = " ";
                    this.objInvoice_M.Inv.Invoice.GrossValue5 = " ";
                    this.objInvoice_M.Inv.Invoice.VatAmount10 = " ";
                    this.objInvoice_M.Inv.Invoice.VATRate =
                        this.selectedRowKeys_Einvocie[i].VAT_RATE_S === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].VAT_RATE_S;
                    this.objInvoice_M.Inv.Invoice.GrossValue10 = " ";
                    this.objInvoice_M.Inv.Invoice.Total =
                        this.selectedRowKeys_Einvocie[i].TOT_NET_BK_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_NET_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.Total_Trans =
                        this.selectedRowKeys_Einvocie[i].TOT_NET_TR_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_NET_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount =
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_BK_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_BK_AMT;
                    this.objInvoice_M.Inv.Invoice.VATAmount_Trans =
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_TR_AMT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TOT_VAT_TR_AMT;
                    this.objInvoice_M.Inv.Invoice.Amount = " ";
                    this.objInvoice_M.Inv.Invoice.AmountInWords = " ";
                    this.objInvoice_M.Inv.Invoice.ArisingDate = " ";
                    this.objInvoice_M.Inv.Invoice.EmailDeliver = " ";
                    this.objInvoice_M.Inv.Invoice.SMSDeliver = " ";
                    this.objInvoice_M.Inv.Invoice.User_id = this.user.USER_ID;
                    this.objInvoice_M.Inv.Invoice.tac_crca_pk =
                        this.selectedRowKeys_Einvocie[i].PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].PK;
                    this.objInvoice_M.Inv.Invoice.tr_type =
                        this.selectedRowKeys_Einvocie[i].TR_TYPE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TR_TYPE;
                    this.objInvoice_M.Inv.Invoice.Invoicedate =
                        this.selectedRowKeys_Einvocie[i].INVOICE_DATE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].INVOICE_DATE;
                    this.objInvoice_M.Inv.Invoice.Invoice_Type =
                        this.selectedRowKeys_Einvocie[i].INVOICE_TYPE === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].INVOICE_TYPE;
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC
                        );
                    this.objInvoice_M.Inv.Invoice.Invoice_Desc2 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC_2
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].INVOICE_DESC_2
                        );
                    this.objInvoice_M.Inv.Invoice.DeclDate =
                        this.selectedRowKeys_Einvocie[i].DECLARE_DT === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].DECLARE_DT;
                    this.objInvoice_M.Inv.Invoice.CusAddress1 =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD1) ===
                        null ?
                        " " :
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD1);
                    this.objInvoice_M.Inv.Invoice.CusAddress2 =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD2) ===
                        null ?
                        " " :
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD2);
                    this.objInvoice_M.Inv.Invoice.CusAddress3 =
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD3) ===
                        null ?
                        " " :
                        this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ADD3);
                    this.objInvoice_M.Inv.Invoice.Attribute_01 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE1
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE1
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_02 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE2
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE2
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_03 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE3
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE3
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_04 = this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ATTRIBUTE4) === null ? " " : this.convertHtmlCode(this.selectedRowKeys_Einvocie[i].ATTRIBUTE4);
                    this.objInvoice_M.Inv.Invoice.Attribute_05 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE5
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE5
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_06 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE6
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE6
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_07 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE7
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE7
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_08 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE8
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE8
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_09 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE9
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE9
                        );
                    this.objInvoice_M.Inv.Invoice.Attribute_10 =
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE10
                        ) === null ?
                        " " :
                        this.convertHtmlCode(
                            this.selectedRowKeys_Einvocie[i].ATTRIBUTE10
                        );
                    this.objInvoice_M.Inv.Invoice.tei_company_pk_p =
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.tei_customer_pk =
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK === null ?
                        " " :
                        this.selectedRowKeys_Einvocie[i].TEI_CUSTOMER_PK;
                    this.objInvoice_M.Inv.Invoice.AdjustType = " ";
                    this.objInvoice_M.Inv.Invoice.InvoiceRef = " ";
                    this.objInvoice_M.Inv.Invoice.InvoiceRef_Dt = " ";
                    this.objInvoice_M.Inv.Invoice.SerialNoRef = " ";
                    this.objInvoice_M.Inv.Invoice.FormNoRef = " ";
                    this.objInvoice_M.Inv.Invoice.InvoicePkRef = " ";
                    this.objInvoice_M.Inv.Invoice.tei_einvoice_m_pk = " ";
                    let tp = this.objectToXml(this.objInvoice_M);
                    tp = this.safeXMLValue(tp);
                    tp = tp.replace("</Invoice></Inv>", "");
                    xmlStr = xmlStr + tp;

                    for (let j = 0; j < this.dxg_gridDetails.length; j++) {
                        if (
                            this.selectedRowKeys_Einvocie[i].PK ==
                            this.dxg_gridDetails[j].TAC_CRCA_PK
                        ) {
                            this.objInvoice_D.Product.OrderNo =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ORDER_NO) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ORDER_NO);
                            this.objInvoice_D.Product.Code =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE);
                            this.objInvoice_D.Product.ProdName =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_NAME) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_NAME);
                            this.objInvoice_D.Product.ProdUnit =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_UOM) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_UOM);
                            this.objInvoice_D.Product.ProdQuantity =
                                this.dxg_gridDetails[j].QTY === null ?
                                " " :
                                this.dxg_gridDetails[j].QTY;
                            this.objInvoice_D.Product.ProdPrice =
                                this.dxg_gridDetails[j].U_PRICE === null ?
                                " " :
                                this.dxg_gridDetails[j].U_PRICE;
                            this.objInvoice_D.Product.Total = " ";
                            this.objInvoice_D.Product.Extra1 = " ";
                            this.objInvoice_D.Product.VATAmount = " ";
                            this.objInvoice_D.Product.Amount =
                                this.dxg_gridDetails[j].NET_TR_AMT === null ?
                                " " :
                                this.dxg_gridDetails[j].NET_TR_AMT;
                            this.objInvoice_D.Product.DDescription =
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                ) === null ?
                                " " :
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                );
                            this.objInvoice_D.Product.DLDescription =
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK2,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                ) === null ?
                                " " :
                                this.replaceAllExt(
                                    this.replaceAllExt(
                                        this.dxg_gridDetails[j].REMARK2,
                                        "&",
                                        "&#38;"
                                    ),
                                    '"',
                                    "&#34;"
                                );
                            this.objInvoice_D.Product.tac_crcad_pk =
                                this.dxg_gridDetails[j].PK === null ?
                                " " :
                                this.dxg_gridDetails[j].PK;
                            this.objInvoice_D.Product.itemcode =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ITEM_CODE);
                            this.objInvoice_D.Product.tco_item_pk =
                                this.dxg_gridDetails[j].TCO_ITEM_PK === null ?
                                " " :
                                this.dxg_gridDetails[j].TCO_ITEM_PK;
                            this.objInvoice_D.Product.Attribute_01 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE1) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE1);
                            this.objInvoice_D.Product.Attribute_02 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE2) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE2);
                            this.objInvoice_D.Product.Attribute_03 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE3) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE3);
                            this.objInvoice_D.Product.Attribute_04 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE4) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE4);
                            this.objInvoice_D.Product.Attribute_05 =
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE5) ===
                                null ?
                                " " :
                                this.convertHtmlCode(this.dxg_gridDetails[j].ATTRIBUTE5);
                            this.objInvoice_D.Product.Seq =
                                this.dxg_gridDetails[j].SEQ === null ?
                                " " :
                                this.dxg_gridDetails[j].SEQ;
                            this.objInvoice_D.Product.Seq_Dis =
                                this.dxg_gridDetails[j].SEQ_DIS === null ?
                                " " :
                                this.dxg_gridDetails[j].SEQ_DIS;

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

            //return;
            jQuery.support.cors = true;
            $.ajax({
                type: "POST",
                url: "http://genuclouding.com/wseinvoice/BSService.asmx/List_Cancel_Invoice_v2", //List_Cancel_Invoice_v2
                data: {
                    arg_XmlStr: arg_XmlStr,
                },
                dataType: "text",
                crossDomain: true,
                success: this.OnSuccessCall_Cancel,
                error: this.OnErrorCall_Cancel,
            });
            //}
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
                this.txtInvoice_No_Count = this.selectedRowKeys_Einvocie.length;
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

        OnCheckStatusEinvoice() {
            // if (confirm("Are you sure you want to check status E-Invoice?")) {
            let arg_XmlStr =
                this.lstCompany +
                "|" +
                this.dxg_gridMaster[0].TEI_COMPANY_PK +
                "|" +
                this.transDateFrom.replace("-", "").replace("-", "") +
                "|" +
                this.transDateTo.replace("-", "").replace("-", "");
            jQuery.support.cors = true;
            $.ajax({
                type: "POST",
                url: "http://genuclouding.com/wseinvoice/BSService.asmx/Get_Status_EInvoice_v3",
                data: {
                    arg_XmlStr: arg_XmlStr
                },
                dataType: "text",
                crossDomain: true,
                success: this.OnSuccessCall_Check,
                error: this.OnErrorCall_Check,
            });
            // }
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
            let _INVOICE_NO = "";
            let index = 0;
            for (let i = 0; i < obj.length; i++) {
                _EI_STATUS = obj[i].EI_STATUS + "," + _EI_STATUS;
                _TAC_CRCA_PK_ITF = obj[i].TAC_CRCA_PK_ITF + "," + _TAC_CRCA_PK_ITF;
                _CANCEL_REASON = obj[i].CANCEL_REASON + "," + _CANCEL_REASON;
                _CANCEL_DT = obj[i].CANCEL_DT + "," + _CANCEL_DT;
                index = index + 1;
                _INVOICE_NO = obj[i].INVOICE_NO + "," + _INVOICE_NO;
            }
            this.txtEI_STATUS = _EI_STATUS;
            this.txtTAC_CRCA_PK_ITF = _TAC_CRCA_PK_ITF;
            this.txtCANCEL_REASON = _CANCEL_REASON;
            this.txtCANCEL_DT = _CANCEL_DT;
            this.txtIndex = index;
            this.txtINVOICENO = _INVOICE_NO;
            this.checkInvoiceNoEI();
        },
        OnErrorCall_Check(response) {
            //alert('error =' + response.statusText);
            alert(response.status + " - " + response.statusText);
        },
        async checkInvoiceNoEI() {
            const dso = {
                type: "process",
                updpro: "AC_UPD_6060054_STATUS_INV",
                para: [
                    this.txtTAC_CRCA_PK_ITF,
                    this.txtEI_STATUS,
                    this.txtCANCEL_REASON,
                    this.txtCANCEL_DT,
                    this.txtIndex,
                    this.txtINVOICENO
                ],
            };
            await this._dsoCall(dso, "process", true);
            this.txtInvoice_No_Count = "";
            this.txtTac_Crca_PK = "";
            this.onSearch();
        },

        calculateExtPrice() {
            this.itemsCount = this.dxg_gridMaster.length + "     ";
            this.txtNet_Trans = 0;
            this.txtNet_Book = 0;
            this.txtTotal_Vat_Trans = 0;
            this.txtTotal_Vat_Book = 0;
            this.txtTotal_Trans = 0;
            this.txtTotal_Book = 0;
            for (let i = 0; i < this.dxg_gridMaster.length; i++) {
                this.txtNet_Trans += this.dxg_gridMaster[i].TOT_NET_TR_AMT;
                this.txtNet_Book += this.dxg_gridMaster[i].TOT_NET_BK_AMT;
                this.txtTotal_Vat_Trans += this.dxg_gridMaster[i].TOT_VAT_TR_AMT;
                this.txtTotal_Vat_Book += this.dxg_gridMaster[i].TOT_VAT_BK_AMT;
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
        buttonStatus() {
            if (this.dxg_gridMaster.length > 0) {
                //console.log(this.dxg_gridMaster[0].TR_STATUS);
                if (this.dxg_gridMaster[0].TR_STATUS === "1") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = true;
                } else if (this.dxg_gridMaster[0].TR_STATUS === "2") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = false;
                } else if (this.dxg_gridMaster[0].TR_STATUS === "0") {
                    this.btnSendEinvoice = false;
                    this.btnCancelEinvoice = false;
                } else if (this.dxg_gridMaster[0].TR_STATUS === "3") {
                    this.btnSendEinvoice = true;
                    this.btnCancelEinvoice = true;
                } else if (this.dxg_gridMaster[0].TR_STATUS === "9") {
                    this.btnCancelEinvoice = true;
                    this.btnSendEinvoice = true;
                    //console.log(this.dxg_gridMaster[0].EI_STATUS);
                    if (this.dxg_gridMaster[0].EI_STATUS === "1") {
                        this.btnSendEinvoice = false;
                    } else {
                        this.btnSendEinvoice = true;
                    }

                    if (this.dxg_gridMaster[0].EI_STATUS === "0") {
                        this.btnCancelEinvoice = false;
                    } else {
                        this.btnCancelEinvoice = true;
                    }
                }
            }
        },
        async checkDateEInvoice() {
            this.$axios
                .$post("dso/callproc", {
                    proc: "ac_pro_6060054_check_einv",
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
        _itemMenuClick(e) {
            if (!e.itemData.items) {
                if (e.itemData.id) {
                    if (e.itemData.id == 1) {
                        this.$refs.gridMaster.instance.refresh();
                    } else if (e.itemData.id == 2) {
                        this.exportToExcelDefault();
                    } else if (e.itemData.id == 3) {
                        this.loadData();
                    } else if (e.itemData.id == 4) {
                        this.exportToPDFDefault();
                    } else if (e.itemData.id == 5) {
                        this.displayFull = !this.displayFull;
                        this.scaleValue = 1;
                        this.calheightGridZoneFull();
                    } else if (e.itemData.id == 6) {
                        this.scaleValue = this.scaleValue + 0.1;
                        this.calheightGridZoneFull();
                    } else if (e.itemData.id == 7) {
                        this.scaleValue = this.scaleValue - 0.1;
                        this.calheightGridZoneFull();
                    }
                }
            }
        },
        exportToExcelDefault() {
            this.exprort_default = true;
            this.$refs.gridview.instance.exportToExcel();
        },

        exportToExcel() {
            this.exprort_default = false;
            this.$refs.gridview.instance.exportToExcel();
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
            }
        }
    },
};
</script>
