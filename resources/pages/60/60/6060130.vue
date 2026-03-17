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
                        <BaseButton icon_type="view" :btn_text="$t('view_xml')" :disabled="false"
                          @onclick="onClickButton('VIEW_XML')" />
                        <BaseButton icon_type="pdf" :btn_text="$t('view_pdf')" :disabled="false"
                          @onclick="onClickButton('VIEW')" />
                        <BaseButton icon_type="confirm" :btn_text="$t('sign_e_invoice')" :disabled="btnSendEinvoice"
                          @onclick="onClickButton('SEND')" />
                        <BaseButton icon_type="sync" :btn_text="$t('check_code_cqt')" :disabled="isProcessing"
                          @onclick="onClickButton('CHECK')" />
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"
                          @onclick="onClickButton('SEARCH')" />
                      </div>
                    </v-col>
                    <!-- row 1 -->
                    <!-- Company -->
                    <v-col lg="2" sm="6" cols="12">
                      <v-select clearable dense hide-details item-value="PK" item-text="TEXT" :label="$t('company')"
                        :items="companyList" v-model="lstCompany" @change="onChangeCompany"></v-select>
                    </v-col>
                    <!-- Proposed From/To -->
                    <v-col lg="2" sm="12" cols="12" class="d-flex align-center">
                      <date-picker :label="$t('from_date')" @returnValue="transDateFrom = $event"></date-picker>
                      <div class="mx-1"></div>
                      <date-picker :label="$t('to_date')" @returnValue="transDateTo = $event"></date-picker>
                    </v-col>
                    <!-- Voucher Type -->
                    <v-col lg="1" sm="6" cols="12" class=" d-flex align-center justify-space-between pb-lg-1 pb-2 ">
                      <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('voucher_type')"
                        :items="voucherTypeList" v-model="lstVoucher_Type" @change="onSearch"></v-select>
                    </v-col>
                    <!-- Voucher No -->
                    <v-col lg="1" sm="6" cols="12" class="d-flex align-center justify-space-between">
                      <v-text-field clearable dense hide-details :label="$t('voucher_no')"
                        v-model="txtVoucherNo"></v-text-field>
                    </v-col>
                    <!--Seq -->
                    <v-col lg="1" sm="12" cols="12" class="d-flex align-center">
                      <v-text-field clearable dense hide-details :label="$t('seq')" v-model="txtSeq"></v-text-field>
                    </v-col>
                    <!-- Slip status -->
                    <v-col lg="1" cols="12" class="py-1">
                      <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('slip_status')"
                        :items="slipStatusList" v-model="lstSlip_Status"></v-select>
                    </v-col>
                    <!-- Origin -->
                    <v-col lg="1" cols="12">
                      <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('tranding')"
                        :items="originList" v-model="lstOrigin"></v-select>
                    </v-col>
                    <!-- Customer -->
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('a/r')" v-model="txtCustomer_CD" @dblclick="openPartnerDialog('CUSTOMER')"></v-text-field>
                      <v-text-field v-show="false" readonly  :label="$t('a/r')" v-model="txtCustomer_Pk"></v-text-field>
                    </v-col>
                    <v-col lg="2" cols="12">
                      <v-text-field dense hide-details readonly @dblclick="openPartnerDialog('CUSTOMER')" :label="$t('a/r_customer_name')"
                        v-model="txtCustomer_NM"></v-text-field>
                    </v-col>
                    <!-- row 2 -->
                    <!-- Biz Place -->
                    <v-col lg="2" cols="12">
                      <v-select dense hide-details item-value="PK" item-text="TEXT" :label="$t('biz_place')"
                        :items="bizPlaceList" v-model="lstBizPlace" @change="onChangeCompany('BIZ')"></v-select>
                    </v-col>
                    <!-- Invoice Type -->
                    <v-col lg="1" sm="6" cols="12">
                      <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('type_kind')"
                        :items="typeInvoiceList" v-model="lstTypeInvoice"></v-select>
                    </v-col>
                    <!-- From NO-->
                    <v-col lg="1" sm="6" cols="12">
                      <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('from_no')"
                        :items="fromNoList" v-model="lstFrom_No" @change="onChange"></v-select>
                    </v-col>
                    <!-- Serial / Invoice No -->
                    <v-col lg="1" sm="6" cols="12">
                      <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('serial_no')"
                        :items="serialNoList" v-model="lstSerial_No"></v-select>
                    </v-col>
                    <v-col lg="1" sm="6" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('invoice_no')"
                        v-model="txtInvoice_No"></v-text-field>
                    </v-col>
                    <!-- EStatus -->
                    <v-col lg="1" cols="12">
                      <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('ei_status')"
                        :items="eiStatusList" v-model="lstEiStatus"></v-select>
                    </v-col>
                    <!-- Vat Rate -->
                    <v-col lg="1" cols="12" class="py-1">
                      <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('e_tax_status')"
                        :items="eTaxStausList" v-model="lstETaxStatus"></v-select>
                    </v-col>
                    <!-- e Tax Result -->
                    <v-col lg="1" cols="12" class="py-1">
                      <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('e_tax_result')"
                        v-model="lstETaxResult" :items="eTaxResultList" />
                    </v-col>
                    <!-- Company -->
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('company_id')" @dblclick="openPartnerDialog('COMPANY')"
                        v-model="txtCompany_CD"></v-text-field>
                      <v-text-field v-show="false" readonly @dblclick="openPartnerDialog('COMPANY')" :label="$t('company_id')"
                        v-model="txtCompany_Pk"></v-text-field>
                    </v-col>
                    <v-col lg="2" cols="12">
                      <v-text-field dense hide-details readonly @dblclick="openPartnerDialog('COMPANY')" :label="$t('company_name')"
                        v-model="txtCompany_NM"></v-text-field>
                    </v-col>
  
                    <!-- row 3 -->
                    <v-col lg="1" cols="12">
                      <v-select dense hide-details item-value="CODE" item-text="NAME" :label="$t('vat_tax')"
                        :items="vatTaxList" v-model="lstVatTax"></v-select>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('net_amount')" v-model="txtNet_Trans"
                        format="###,###,###.##"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('net_amount(bk)')" v-model="txtNet_Book"
                        format="###,###,###.##"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('vat_amount')" v-model="txtTotal_Vat_Trans"
                        format="###,###,###.##"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('vat_amount(bk)')" v-model="txtTotal_Vat_Book"
                        format="###,###,###.##"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('total_amount')" v-model="txtTotal_Trans"
                        format="###,###,###.##"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('total_amount(bk)')" v-model="txtTotal_Book"
                        format="###,###,###.##"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('sale_order')"
                        v-model="txtSaleOrder"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details :label="$t('so')" v-model="txtSO"></v-text-field>
                    </v-col>
                    <v-col lg="1" cols="12">
                      <v-select clearable dense hide-details item-value="CODE" item-text="NAME" :label="$t('oracle')"
                        v-model="lstOracle" :items="oracleList" />
                    </v-col>
                    <v-col lg="1" cols="12">
                    </v-col>
                    <v-col lg="1" cols="12"></v-col>
                  </v-row>
                </v-container>
              </v-card>
            </v-col>
          </v-row>
          <!-- Grid Master -->
          <v-row no-gutters align="center" justify="start" class="mb-2">
            <v-col cols="12">
              <BaseGridView ref="gridMaster" :headertype="1" :editable="false" :multiselect="true" :height="limitHeight"
                :header="this.deInquiryHeaders" sel_procedure="AC_SEL_6060130_1_NOCACHE" :selectionmode="'checkbox'"
                :auto_load="false" :autocheckbox="false" :clickRowToCheckbox="true" @cellClick="onCellMasterClick"
                @onSelectionChanged="onSelectionChanged" :pageable="true" :pagenumber="3" :pagesize="10" :filter_paras="[
                  this.lstCompany,
                  this.lstVoucher_Type,
                  this.txtVoucherNo,
                  this.txtSeq,
                  this.transDateFrom.replaceAll('-', ''),
                  this.transDateTo.replaceAll('-', ''),
                  this.lstTypeInvoice,
                  this.lstEiStatus,
                  this.lstInvoiceType,
                  this.lstOrigin,
                  this.lstFrom_No,
                  this.lstSerial_No,
                  this.txtInvoice_No,
                  this.lstVatTax,
                  this.lstSlip_Status,
                  this.txtCustomer_Pk,
                  this.txtCompany_Pk,
                  this.lstBizPlace,
                  this.lstETaxStatus,
                  this.lstETaxResult,
                  this.txtSaleOrder,
                  this.txtSO,
                  this.lstOracle
                ]" @setDataSource="onAfterLoadGrid"></BaseGridView>
            </v-col>
          </v-row>
  
          <!-- Grid Detials -->
          <!-- <v-row no-gutters align="center" justify="start" class="mb-2" v-if="false">
            <v-col cols="12">
              <BaseGridView ref="gridDetails" :headertype="1" :editable="false" :multiselect="true" :header="[]"
                sel_procedure="AC_SEL_6060130_2_NOCACHE" :selectionmode="'singlerow'" :auto_load="false" :filter_paras="[
                  this.lstCompany,
                  this.lstVoucher_Type,
                  this.txtVoucherNo,
                  this.txtSeq,
                  this.transDateFrom.replaceAll('-', ''),
                  this.transDateTo.replaceAll('-', ''),
                  this.lstTypeInvoice,
                  this.lstEiStatus,
                  this.lstInvoiceType,
                  this.lstInvoiceDesc,
                  this.lstOrigin,
                  this.lstFrom_No,
                  this.lstSerial_No,
                  this.txtInvoice_No,
                  this.lstVatTax,
                  this.lstSlip_Status,
                  this.txtCustomer_Pk,
                  this.txtCompany_Pk,
                  this.lstBizPlace,
                ]"></BaseGridView>
            </v-col>
          </v-row> -->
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
      <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK"
        @returnData="mappingPLUnit"></cost-center-dialog>
      <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
      <confirm-dialog ref="senEinvoiceDialog" @onConfirm="checkDateEInvoice()"></confirm-dialog>
      <confirm-dialog ref="checkEinvoiceDialog" @onConfirm="OnCheckStatusEinvoice()"></confirm-dialog>
      <view-einvoice-pdf-dialog ref="ViewEInvoicePDFDialog" :src_pdfUrl="pdfUrl"
        @minimizeDialogPDF="manualIsMinimizedPDF = true"
        @closeManualDialog="manualIsMinimizedPDF = false"></view-einvoice-pdf-dialog>
      <view-einvoice-xml-dialog ref="ViewEInvoiceXMLDialog" :src_xmlUrl="xmlUrl" :xmlFileNm="xmlFileNm" dwnFile
        @minimizeDialog="manualIsMinimized = true"
        @closeManualDialog="manualIsMinimized = false"></view-einvoice-xml-dialog>
      <div class="squareBox" v-if="false">
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn icon small v-on="on" @click="openManualDialog">
              <v-icon :color="currentTheme">mdi-help-box</v-icon>
            </v-btn>
          </template>
          <span>{{ $t("show_manual") }}</span>
        </v-tooltip>
      </div>
      <v-scale-transition origin="bottom center">
        <v-btn dark depressed fab fixed bottom right small :color="currentTheme" v-if="manualIsMinimized"
          @click="restoreManualDialog">
          <v-icon>mdi-window-restore</v-icon>
        </v-btn>
      </v-scale-transition>
  
      <v-scale-transition origin="bottom center">
        <v-btn dark depressed fab fixed bottom right small :color="currentTheme" v-if="manualIsMinimizedPDF"
          @click="restoreManualDialogPDF">
          <v-icon>mdi-window-restore</v-icon>
        </v-btn>
      </v-scale-transition>
      <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" :EiType="EiType" :companyPK="this.companyPK1" :bizPlace="this.lstBizPlace" ></partner-dialog>
    </v-container>
  </template>
  
  <script>
  import moment from "moment";
  import "jspdf-autotable";
  import ConfirmDialog from "@/components/dialog/ConfirmDialog";
  import { exportDataGrid } from "devextreme/excel_exporter";
  import DxDataGrid, { DxColumn, DxExport, DxScrolling, DxGrouping, DxGroupPanel } from "devextreme-vue/data-grid";
  import DxContextMenu from "devextreme-vue/context-menu";
  import ViewEInvoicePDFDialog from "@/components/dialog/ViewEInvoicePDFDialog.vue";
  import ViewEInvoiceXMLDialog from "@/components/dialog/ViewEInvoiceXMLDialog.vue";
  import ja from "date-fns/locale/ja";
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
      "view-einvoice-pdf-dialog": ViewEInvoicePDFDialog,
      "view-einvoice-xml-dialog": ViewEInvoiceXMLDialog,
    },
  
    data: () => ({
      manualDialog: false,
      btnSendEinvoice: true,
      txtEI_STATUS: "",
      txtTAC_CRCA_PK_ITF: "",
      txtCANCEL_REASON: "",
      txtCANCEL_DT: "",
      txtIndex: "",
      txt_INVOICE_DESC2: "",
      lstInvoiceDesc: "",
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
      lstBizPlace: 0,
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
      isProcessing: false,
      txtXML: "",
      itemPartner: "",
      txtSerial_Number: "",
      txtNOTBEFORE: "",
      txtNOTAFTER: "",
      txtRAWDATA: "",
      txtISSUER: "",
      txtISSUEBY: "",
      txtISSUETO: "",
      txtDN_NAME: "",
      txtDN_MST: "",
      objInvoice_M: null,
      objInvoice_D: null,
      objInformation: null,
      objXMLSendAPI: null,
      jsonSendData: null,
      PKs: "",
      objInvoiceM: null,
      objInvoiceD: null,
      FormNo: "",
      Invoice_No: "",
      SerialNo: "",
      tei_einvoice_m_pk_row: "",
      pdfUrl: "",
      maGD: "",
      xmlFileNm: "",
      xmlUrl: "",
      timeOutId: null,
      manualIsMinimized: false,
      manualIsMinimizedPDF: false,
      lstOracle: "",
      oracleList:[],
      lstETaxStatus: "",
      eTaxStausList:[],
      eTaxResultList: [],
      lstETaxResult: "",
      txtSO: "",
      txtSaleOrder: "",
      ActionPop:"",
      companyPK1:0,
      EiType: true,
    }),
  
    created() {
      this.getListCodes();
      // this.pdf_handler = require("./js/EiExcelHandlerERP.js");
      // if (!!this.pdf_handler) {
      //   Object.assign(this, this.pdf_handler.default);
      // }
  
      this.pdf_handler = require("./js/EiExcelHandlerERP_V2.js");
      if (!!this.pdf_handler) {
        Object.assign(this, this.pdf_handler.default);
      }
    },
  
    computed: {
      user() {
        return this.$store.getters["auth/user"];
      },
      limitHeight() {
        console.log("this.windowHeight  ++++===>",);
        return this.windowHeight - 275;
      }, // this.windowHeight },
      deInquiryHeaders() {
        const self = this;
        return [
          {
            dataField: "PK",
            visible: false,
            caption: this.$t("pk"),
          },
          {
            dataField: "VOUCHERNO",
            caption: this.$t("voucher_no"),
            alignment: "center",
            width: 100,
          },
          {
            dataField: "THDON",
            caption: this.$t("thdon"),
            alignment: "center",
            width: 200,
            visible: false,
          },
          {
            dataField: "MHSO",
            caption: this.$t("mhso"),
            alignment: "center",
            visible: false,
          },
          {
            dataField: "PBAN",
            width: 100,
            caption: this.$t("pban"),
            alignment: "center",
            visible: false,
          },
          {
            dataField: "SBKE",
            caption: this.$t("sbke"),
            visible: false,
            visible: false,
          },
          {
            dataField: "NBKE",
            caption: this.$t("nbke"),
            visible: false,
          },
  
          {
            dataField: "MSTTCGP",
            caption: this.$t("msttcgp"),
            alignment: "center",
            width: 100,
            visible: false,
          },
          {
            dataField: "MSTDVNUNLHDON",
            caption: this.$t("mstdvnunlhdon"),
            alignment: "center",
            width: 200,
            visible: false,
          },
          {
            dataField: "TDVNUNLHDON",
            caption: this.$t("tdvnunlhdon"),
            dataType: "string",
            width: 150,
            visible: false,
          },
          {
            dataField: "DCDVNUNLHDON",
            caption: this.$t("dcdvnunlhdon"),
            dataType: "string",
            width: 150,
            visible: false,
          },
          {
            dataField: "NLAP",
            caption: this.$t("nlap"),
            dataType: "date",
            format: this.curLang.DATE_FORMAT,
          },
          {
            dataField: "INVOICE_DT_MAX",
            caption: this.$t("invoice_dt_max"),
            dataType: "date",
            format: this.curLang.DATE_FORMAT,
            visible: false,
          },
          {
            dataField: "NMUA_MKHANG",
            caption: this.$t("nmua_mkhang"),
            width: 100,
          },
          {
            dataField: "NMUA_TEN",
            caption: this.$t("nmua_ten"),
            width: 150,
          },
          {
            dataField: "NMUA_HVTNMHANG",
            caption: this.$t("nmua_hvtnmhang"),
            width: 150,
          },
          {
            dataField: "NMUA_MST",
            caption: this.$t("nmua_mst"),
            width: 100,
          },
          {
            dataField: "NMUA_DCHI",
            caption: this.$t("nmua_dchi"),
            width: 250,
          },
          {
            dataField: "NMUA_SDTHOAI",
            caption: this.$t("nmua_sdthoai"),
            width: 100,
            visible: false,
          },
          {
            dataField: "NMUA_DCTDTU",
            caption: this.$t("nmua_dctdtu"),
            width: 150,
            visible: false,
          },
          {
            dataField: "NMUA_STKNHANG",
            caption: this.$t("nmua_stknhang"),
            width: 200,
            visible: false,
          },
          {
            dataField: "NMUA_TNHANG",
            caption: this.$t("nmua_tnhang"),
            width: 200,
            visible: false,
          },
          {
            dataField: "KHMSHDON",
            caption: this.$t("khmshdon"),
            alignment: "center",
          },
          {
            dataField: "KHHDON",
            caption: this.$t("khhdon"),
            alignment: "center",
          },
          {
            dataField: "SHDON",
            caption: this.$t("shdon"),
            alignment: "center",
          },
          {
            dataField: "DVTTE",
            caption: this.$t("dvtte"),
            alignment: "center",
          },
          {
            dataField: "TGIA",
            caption: this.$t("tgia"),
            dataType: "number",
            formatFloat: 0,
          },
          {
            dataField: "HTTTOAN",
            caption: this.$t("htttoan"),
            alignment: "center",
            width: 100,
            visible: false,
          },
          {
            dataField: "NBAN_TEN",
            caption: this.$t("nban_ten"),
            width: 250,
            visible: false,
          },
          {
            dataField: "NBAN_MST",
            allowEditing: true,
            caption: this.$t("nban_mst"),
            width: 150,
            visible: false,
          },
          {
            dataField: "NBAN_DCHI",
            caption: this.$t("nban_dchi"),
            width: 250,
            visible: false,
          },
          {
            dataField: "NBAN_SDTHOAI",
            caption: this.$t("nban_sdthoai"),
            width: 100,
            visible: false,
          },
          {
            dataField: "NBAN_DCTDTU",
            caption: this.$t("nban_dctdtu"),
            width: 200,
            visible: false,
          },
          {
            dataField: "NBAN_STKNHANG",
            caption: this.$t("nban_stknhang"),
            width: 150,
            visible: false,
          },
          {
            dataField: "NBAN_TNHANG",
            caption: this.$t("nban_tnhang"),
            width: 250,
            visible: false,
          },
          {
            dataField: "NBAN_FAX",
            caption: this.$t("nban_fax"),
            width: 100,
            visible: false,
          },
          {
            dataField: "NBAN_WEBSITE",
            caption: this.$t("nban_website"),
            width: 150,
            visible: false,
          },
          {
            dataField: "TSUAT",
            caption: this.$t("tsuat"),
            width: 100,
            alignment: "center",
          },
          {
            dataField: "THTIEN",
            caption: this.$t("thtien"),
            dataType: "number",
            formatFloat: 2,
          },
          {
            dataField: "TTHUE",
            caption: this.$t("tthue"),
            dataType: "number",
            formatFloat: 2,
          },
          {
            dataField: "TGTCTHUE",
            caption: this.$t("tgtcthue"),
            dataType: "number",
            formatFloat: 2,
          },
          {
            dataField: "TGTTHUE",
            caption: this.$t("tgtthue"),
            dataType: "number",
            formatFloat: 2,
          },
          {
            dataField: "TLPHI",
            caption: this.$t("tlphi"),
            dataType: "number",
            formatFloat: 0,
            visible: false,
          },
          {
            dataField: "TPHI",
            caption: this.$t("tphi"),
            dataType: "number",
            formatFloat: 0,
            visible: false,
          },
          {
            dataField: "TTCKTMAI",
            caption: this.$t("ttcktmai"),
            dataType: "number",
            formatFloat: 0,
            visible: false,
          },
          {
            dataField: "TGTTTBSO",
            caption: this.$t("tgtttbso"),
            dataType: "number",
            formatFloat: 0,
            visible: false,
          },
          {
            dataField: "TGTTTBCHU",
            width: 100,
            caption: this.$t("tgtttbchu"),
            dataType: "number",
            formatFloat: 0,
            visible: false,
          },
          {
            dataField: "CQT_MAGD",
            width: 300,
            caption: this.$t("cqt_magd"),
          },
          {
            dataField: "CQT_MCCQT_ID",
            width: 200,
            caption: this.$t("cqt_mccqt_id"),
          },
          {
            dataField: "CQT_ERROR_CODE",
            width: 150,
            caption: this.$t("cqt_error_code"),
          },
          {
            dataField: "CQT_NOTIFICATION",
            width: 300,
            caption: this.$t("cqt_notification"),
          },
        ];
      },
      // itemInfoHeader() {
      //   const self = this;
      //   let head1 = [];
      //   head1 = [
      //     {
      //       dataField: "PK",
      //       width: 100,
      //       allowEditing: true,
      //       caption: this.$t("pk"),
      //     },
      //     {
      //       dataField: "TAC_CRCA_PK",
      //       width: 100,
      //       allowEditing: false,
      //       caption: this.$t("tac_crca_pk"),
      //     },
      //     {
      //       dataField: "ORDER_NO",
      //       width: 80,
      //       allowEditing: true,
      //       caption: this.$t("order_no"),
      //     },
      //     {
      //       dataField: "TCO_ITEM_PK",
      //       width: 100,
      //       allowEditing: false,
      //       caption: this.$t("tco_item_pk"),
      //     },
      //     {
      //       dataField: "ITEM_CODE",
      //       allowEditing: false,
      //       width: 120,
      //       caption: this.$t("item_code"),
      //     },
      //     {
      //       dataField: "ITEM_NAME",
      //       allowEditing: "false",
      //       width: 120,
      //       caption: this.$t("item_name"),
      //     },
      //     {
      //       dataField: "HS_CODE",
      //       width: 100,
      //       caption: this.$t("hs_code"),
      //       allowEditing: true,
      //     },
      //     {
      //       dataField: "ITEM_UOM",
      //       width: 40,
      //       caption: this.$t("item_uom"),
      //     },
      //     {
      //       dataField: "U_PRICE",
      //       width: 120,
      //       caption: this.$t("u_price"),
      //       allowEditing: true,
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 0)}`; //return value.toFixed(0); //`${self._formatNumber(value,0)}`;
      //       },
      //     },
      //     {
      //       dataField: "QTY",
      //       allowEditing: true,
      //       width: 80,
      //       caption: this.$t("qty"),
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 2)}`;
      //       },
      //     },
      //     {
      //       dataField: "EXT_PRICE",
      //       allowEditing: true,
      //       width: 120,
      //       caption: this.$t("ext_price"),
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 0)}`;
      //       },
      //     },
      //     {
      //       dataField: "NET_TR_AMT",
      //       allowEditing: true,
      //       width: 120,
      //       caption: this.$t("net_tr_amt"),
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 2)}`;
      //       },
      //     },
      //     {
      //       dataField: "NET_BK_AMT",
      //       width: 120,
      //       caption: this.$t("net_bk_amt"),
      //       allowEditing: true,
  
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 0)}`;
      //       },
      //     },
      //     {
      //       dataField: "AC_CD",
      //       allowEditing: true,
      //       width: 80,
      //       caption: this.$t("ac_cd"),
      //     },
      //     {
      //       dataField: "AC_NM",
      //       allowEditing: true,
      //       width: 120,
      //       caption: this.$t("ac_nm"),
      //     },
      //     {
      //       dataField: "TAC_ABACCTCODE_PK",
      //       visible: false,
      //       caption: this.$t("tac_abacctcode_pk"),
      //     },
      //     {
      //       dataField: "WH_NAME",
      //       allowEditing: true,
      //       caption: this.$t("wh_name"),
      //       width: 80,
      //     },
      //     {
      //       dataField: "REMARK",
      //       allowEditing: true,
      //       caption: this.$t("remark"),
      //       width: 80,
      //     },
      //     {
      //       dataField: "REMARK2",
      //       allowEditing: true,
      //       caption: this.$t("remark2"),
      //       width: 80,
      //     },
  
      //     {
      //       dataField: "TIN_WAREHOUSE_PK",
      //       allowEditing: true,
      //       caption: this.$t("tin_warehouse_pk"),
      //       visible: false,
      //     },
      //     {
      //       dataField: "TEX_DECL_DTL_PK",
      //       visible: false,
      //       allowEditing: true,
      //       caption: this.$t("tex_decl_dtl_pk"),
      //     },
      //     {
      //       dataField: "TAC_SO_TAKEOUT_AR_PK",
      //       visible: false,
      //       caption: this.$t("tac_so_takeout_ar_pk"),
      //     },
      //     {
      //       dataField: "ORDER_UPRICE",
      //       caption: this.$t("order_uprice"),
      //       allowEditing: true,
      //       width: 80,
      //     },
      //     {
      //       dataField: "ORDER_TRAMT",
      //       caption: this.$t("order_tramt"),
      //       allowEditing: true,
      //       width: 80,
      //       customizeText: function ({ value }) {
      //         // if (this.txtTrans_Ccy === "VNG") {
      //         //     return `${self._formatNumber(value, 2)}`;
      //         // } else {
      //         return `${self._formatNumber(value, 0)}`; // value.toFixed(4); //return `${self._formatNumber(value, 4)}`;
      //         // }
      //       },
      //     },
      //     {
      //       dataField: "VAT_RATE",
      //       caption: this.$t("vat_rate"),
      //       width: 80,
      //     },
      //     {
      //       dataField: "VAT_TR_AMT",
      //       allowEditing: true,
      //       width: 120,
      //       caption: this.$t("vat_tr_amt"),
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 0)}`;
      //       },
      //     },
      //     {
      //       dataField: "VAT_BK_AMT",
      //       allowEditing: true,
      //       width: 120,
      //       caption: this.$t("vat_bk_amt"),
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 2)}`;
      //       },
      //     },
      //     {
      //       dataField: "VAT_TAX_AMT",
      //       width: 120,
      //       caption: this.$t("vat_tax_amt"),
      //       allowEditing: true,
  
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 0)}`;
      //       },
      //     },
      //     {
      //       dataField: "BK_AMT",
      //       allowEditing: true,
      //       width: 120,
      //       caption: this.$t("bk_amt"),
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 2)}`;
      //       },
      //     },
      //     {
      //       dataField: "TR_AMT",
      //       width: 120,
      //       caption: this.$t("tr_amt"),
      //       allowEditing: true,
  
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 0)}`;
      //       },
      //     },
      //     {
      //       dataField: "NET_UPRICE",
      //       width: 120,
      //       caption: this.$t("net_uprice"),
      //       allowEditing: true,
  
      //       customizeText: function ({ value }) {
      //         return `${self._formatNumber(value, 0)}`;
      //       },
      //     },
      //     {
      //       dataField: "ATTRIBUTE1",
      //       visible: false,
      //       caption: this.$t("attribute1"),
      //     },
      //     {
      //       dataField: "ATTRIBUTE2",
      //       visible: false,
      //       caption: this.$t("attribute2"),
      //     },
      //     {
      //       dataField: "ATTRIBUTE3",
      //       visible: false,
      //       caption: this.$t("attribute3"),
      //     },
      //     {
      //       dataField: "ATTRIBUTE4",
      //       visible: false,
      //       caption: this.$t("attribute4"),
      //     },
      //     {
      //       dataField: "ATTRIBUTE5", // 4 ATTRIBUTE2 ITEM_NAME;   1 vat amt ATTRIBUTE2 ITEM_NAME
      //       visible: false,
      //       caption: this.$t("attribute5"),
      //     },
      //     {
      //       dataField: "SEQ",
      //       visible: false,
      //       caption: this.$t("seq"),
      //     },
      //     {
      //       dataField: "SEQ_DIS",
      //       visible: false,
      //       caption: this.$t("seq_dis"),
      //     },
      //   ];
      //   return head1;
      // },
      // contextMenuItems() {
      //   let menu = [
      //     {
      //       id: 1,
      //       text: this.$t("refresh"),
      //       icon: "mdi-refresh",
      //     },
      //   ];
  
      //   if (this.$refs.gridMaster.getDataSource().length > 0) {
      //     menu.push({
      //       id: 2,
      //       text: this.$t("excel"),
      //       icon: "mdi-file-excel",
      //     });
  
      //     menu.push({
      //       id: 4,
      //       text: this.$t("pdf"),
      //       icon: "mdi-file-pdf",
      //     });
  
      //     menu.push({
      //       id: 3,
      //       text: this.$t("reload"),
      //       icon: "mdi-reload",
      //     });
  
      //     menu.push({
      //       id: 5,
      //       text: this.displayFull ? this.$t("exit_full") : this.$t("full"),
      //       icon: this.displayFull ? "mdi-fullscreen-exit" : "mdi-fullscreen",
      //     });
  
      //     if (this.displayFull) {
      //       menu.push({
      //         id: 6,
      //         text: this.$t("zoom"),
      //         icon: "mdi-magnify-plus",
      //       });
      //       menu.push({
      //         id: 7,
      //         text: this.$t("in"),
      //         icon: "mdi-magnify-minus",
      //       });
      //     }
      //   }
  
      //   return menu;
      // },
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
        this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false);
        this.lstBizPlace = this.bizPlaceList[0].PK;
  
        const dso_from_no = {
          type: "list",
          selpro: "AC_FORM_NO_EI_V2",
          para: [this.lstCompany, this.lstBizPlace],
        };
        this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
        this.lstFrom_No = this.fromNoList.length > 0 ? this.fromNoList[0].CODE : "";
  
        const dso_serial_no = {
          type: "list",
          selpro: "AC_SERIAL_NO_EI_V2",
          para: [this.lstCompany, this.lstBizPlace],
        };
        this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
        this.lstSerial_No = this.serialNoList.length > 0 ? this.serialNoList[0].CODE : "";
  
        const dso_vatrate_list = {
          type: "list",
          selpro: "AC_GET_VAT_EI",
          para: [this.lstCompany, "ACCR0110"],
        };
        this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
        this.lstVatTax = this.vatTaxList.length > 0 ? "10" : "";
  
        const parentCodes = ["ACEI0010", "ACBG0130", "ACEI0020", "GFQC0026", "ACBG0010", "ACEI0090", "EACAB080", "ACEIT020","ACEIT030","ACEIT010"];
        const results = await this._getCommonCode2(parentCodes, "");
        if (results.length) {
          this.eiStatusList = results[0]; //ACEI0010
          this.eiStatusList.unshift({
            CODE: "ALL",
            NAME: this.$t("all_select"),
          });
          this.lstEiStatus = "0"; ///this.eiStatusList[0].CODE;
  
          this.invoiceTypeList = results[2]; //ACEI0020
          this.lstInvoiceType = this.invoiceTypeList ? this.invoiceTypeList[0].CODE : "";
  
          this.reportTypeList = results[3]; //GFQC0026
          this.lstReport_Type = this.reportTypeList[0].CODE;
  
          this.slipStatusList = results[4]; //ACBG0010
          this.slipStatusList.unshift({
            CODE: "ALL",
            NAME: this.$t("all_select"),
          });
          this.lstSlip_Status = "1";
  
        //   this.invoiceDescList = results[6]; //EACAB080
        //   this.lstInvoiceDesc = this.invoiceDescList[0].CODE;
  
          this.eTaxResultList = results[7]; //ACEIT020
          this.eTaxResultList.unshift({
            CODE: "ALL",
            NAME: this.$t("all_select"),
          });
          this.lstETaxResult = "ALL";
  
          this.oracleList = results[8];
          this.lstOracle = "ALL";
  
          this.eTaxStausList = results[9];
          this.lstETaxStatus = "ALL";
        }
        this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [this.lstCompany, "ACBG0130", "AR"]);
        //this.voucherTypeList = results[4]; //ACBG0130
        this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
  
        this.typeInvoiceList = await this._callProcedure("AC_SEL_EINVOICE_TYPE", [
          this.lstCompany,
          this.lstBizPlace,
          "Y",
          "Y",
        ]);
        this.lstTypeInvoice = this.typeInvoiceList[0].CODE;
      },
  
      onSearch() {
        this.$refs.gridMaster.loadData();
        this.searchDetails();
        // this.$refs.gridDetails.loadData();
      },
  
      onCellMasterClick({ rowindex }) { },
  
      onChangeCompany(obj = "") {
        this.getChangeCompany(obj);
      },
  
      async getChangeCompany(obj = "") {
        const dso_trans_type = {
          type: "list",
          selpro: "AC_GET_COMMONCODE_EI_ALL",
          para: [this.lstCompany, "CODC0120"],
        };
        this.originList = await this._dsoCall(dso_trans_type, "select", false);
        this.lstOrigin = this.originList[1].PK;
  
        if (obj != "BIZ") {
          this.bizPlaceList = [];
          this.lstBizPlace = "";
          const dso_bizplace_list = {
            type: "list",
            selpro: "SYS_SEL_BIZ_PLACE_V2",
            para: [this.lstCompany, this.user.PK],
          };
          this.bizPlaceList = await this._dsoCall(dso_bizplace_list, "select", false);
  
          this.lstBizPlace = this.bizPlaceList.length > 0 ? this.bizPlaceList[0].PK : "";
        }
        this.fromNoList = [];
        this.lstFrom_No = "";
        const dso_from_no = {
          type: "list",
          selpro: "AC_FORM_NO_EI_ALL_V2",
          para: [this.lstCompany, this.lstBizPlace],
        };
        this.fromNoList = await this._dsoCall(dso_from_no, "select", false);
        this.lstFrom_No = this.fromNoList.length > 0 ? this.fromNoList[0].CODE : "";
  
        this.serialNoList = [];
        this.lstSerial_No = "";
        const dso_serial_no = {
          type: "list",
          selpro: "AC_SERIAL_NO_EI_ALL_V2",
          para: [this.lstCompany, this.lstBizPlace],
        };
        this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
        this.lstSerial_No = this.serialNoList.length > 0 ? this.serialNoList[0].CODE : "";
  
        const dso_vatrate_list = {
          type: "list",
          selpro: "AC_GET_VAT_EI",
          para: [this.lstCompany, "ACCR0110"],
        };
        this.vatTaxList = await this._dsoCall(dso_vatrate_list, "select", false);
        this.lstVatTax = this.vatTaxList.length > 0 ? "10" : "";
  
        this.voucherTypeList = await this._callProcedure("ac_sel_voucher_type", [this.lstCompany, "ACBG0130", "AR"]);
        //this.voucherTypeList = results[4]; //ACBG0130
        this.lstVoucher_Type = this.voucherTypeList[0].CODE; //this.voucherTypeList[0].CODE
  
        this.typeInvoiceList = await this._callProcedure("AC_SEL_EINVOICE_TYPE", [
          this.lstCompany,
          this.lstBizPlace,
          "Y",
          "Y",
        ]);
        this.lstTypeInvoice = this.typeInvoiceList[0].CODE;
  
        //   const parentCodes = ["ACEI0010", "ACBG0130", "ACEI0020", "GFQC0026", "ACBG0010", "ACEI0090", "EACAB080"];
      },
  
      async changeFormNo() {
        const dso_serial_no = {
          type: "list",
          selpro: "AC_SERIAL_NO_EI_CHANGE",
          para: [this.lstCompany, this.lstBizPlace, this.lstFrom_No],
        };
        this.serialNoList = await this._dsoCall(dso_serial_no, "select", false);
        this.lstSerial_No = this.serialNoList[0].CODE;
      },
  
      async searchTotalMaster() {
        const count_list = {
          type: "list",
          selpro: "AC_SEL_6060130_3_NOCACHE",
          para: [
          this.lstCompany,
                  this.lstVoucher_Type,
                  this.txtVoucherNo,
                  this.txtSeq,
                  this.transDateFrom.replaceAll('-', ''),
                  this.transDateTo.replaceAll('-', ''),
                  this.lstTypeInvoice,
                  this.lstEiStatus,
                  this.lstInvoiceType,
                  this.lstOrigin,
                  this.lstFrom_No,
                  this.lstSerial_No,
                  this.txtInvoice_No,
                  this.lstVatTax,
                  this.lstSlip_Status,
                  this.txtCustomer_Pk,
                  this.txtCompany_Pk,
                  this.lstBizPlace,
                  this.lstETaxStatus,
                  this.lstETaxResult,
                  this.txtSaleOrder,
                  this.txtSO,
                  this.lstOracle,
          ],
        };
        const result_count_row = await this._dsoCall(count_list, "select", false);
        if (result_count_row.length > 0) {
          this.txtNet_Trans = this._formatNumber(result_count_row[0].TOT_NET_TR_AMT, 2);
          this.txtNet_Book = this._formatNumber(result_count_row[0].TOT_NET_BK_AMT, 0);
          this.txtTotal_Vat_Trans = this._formatNumber(result_count_row[0].TOT_VAT_TR_AMT, 2);
          this.txtTotal_Vat_Book = this._formatNumber(result_count_row[0].TOT_VAT_BK_AMT, 0);
          this.txtTotal_Trans = this._formatNumber(result_count_row[0].TOTAL_TR, 2);
          this.txtTotal_Book = this._formatNumber(result_count_row[0].TOTAL_BK, 0);
        }
        this._changeStatusBtnSendEinvoice();
      },
  
      async searchDetails() {
        let pa = [];
        pa = [
        this.lstCompany,
        this.lstVoucher_Type,
        this.txtVoucherNo,
        this.txtSeq,
        this.transDateFrom.replaceAll('-', ''),
        this.transDateTo.replaceAll('-', ''),
        this.lstTypeInvoice,
        this.lstEiStatus,
        this.lstInvoiceType,
        this.lstOrigin,
        this.lstFrom_No,
        this.lstSerial_No,
        this.txtInvoice_No,
        this.lstVatTax,
        this.lstSlip_Status,
        this.txtCustomer_Pk,
        this.txtCompany_Pk,
        this.lstBizPlace,
        this.lstETaxStatus,
        this.lstETaxResult,
        this.txtSaleOrder,
        this.txtSO,
        this.lstOracle,
        ];
        const dso = {
          type: "grid",
          selpro: "AC_SEL_6060130_2_NOCACHE",
          para: pa, //type array[]
        };
        this.dxg_gridDetails = await this._dsoCall(dso, "select", false);
      },
      mappingPartner(value) {
        switch (this.ActionPop) {
            case "CUSTOMER":
              this.txtCustomer_Pk = value.PK;
              this.txtCustomer_CD = value.PARTNER_ID;
              this.txtCustomer_NM = value.PARTNER_NAME;
            break;
            case "COMPANY":
              this.txtCompany_Pk = value.PK;
              this.txtCompany_CD = value.PARTNER_ID;
              this.txtCompany_NM = value.PARTNER_NAME;
            break;
        }
       
      },
  
      save() { },
  
      handleReturnedAccount(data) { },
      mappingPLUnit(item) {
        this.txtPL_PK = item.PK;
        this.txtPL_CD = item.CODE;
        this.txtPL_NM = item.NAME;
      },
      onSelectionChanged() {
        if (this.$refs.gridMaster.getSelectedRows().length > 0) {
          this.txtEInvoice_NoS = this.$refs.gridMaster.getSelectedRows()[0].INVOICE_NO;
        }
        this._changeStatusBtnSendEinvoice();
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
      onCellPrepared({ column, cellElement, rowType }) {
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
          HDon: {
            DLHDon: {
              TTChung: {
                PBan: "",
                THDon: "",
                KHMSHDon: "",
                KHHDon: "",
                SHDon: "",
                MHSo: "",
                NLap: "",
                SBKe: "",
                NBKe: "",
                DVTTe: "",
                TGia: "",
                HTTToan: "",
                MSTTCGP: "",
                MSTDVNUNLHDon: "",
                TDVNUNLHDon: "",
                DCDVNUNLHDon: "",
                TTKhac: {},
              },
              NDHDon: {
                NBan: {
                  Ten: "",
                  MST: "",
                  DChi: "",
                  SDThoai: "",
                  DCTDTu: "",
                  STKNHang: "",
                  NNBSTKNHang: "",
                  TNHang: "",
                  Fax: "",
                  Website: "",
                  TTKhac: "",
                },
                NMua: {
                  Ten: "",
                  MST: "",
                  DChi: "",
                  MKHang: "",
                  SDThoai: "",
                  DCTDTu: "",
                  HVTNMHang: "",
                  TNHang: "",
                  TTKhac: "",
                },
                DSHHDVu: {},
                TToan: {
                  THTTLTSuat: {
                    LTSuat: {
                      TSuat: "",
                      ThTien: "",
                      TThue: "",
                    },
                  },
                  TgTCTHue: "",
                  TgTThue: "",
                  DSLPhi: {
                    LPhi: {},
                  },
                  TTCKTMai: "",
                  TgTTTBSo: "",
                  TgTTTBChu: "",
                  TTKhac: {
                    TTin: {
                      TTruong: "",
                      KDLieu: "",
                      DLieu: "",
                    },
                  },
                },
              },
            },
            DSCKS: {},
          },
        };
        this.objInvoice_D = {
          HHDVu: {
            TChat: "",
            STT: "",
            MHHDVu: "",
            THHDVu: "",
            DVTinh: "",
            SLuong: "",
            DGia: "",
            TLCKhau: "",
            STCKhau: "",
            ThTien: "",
            TSuat: "",
            TTKhac: {},
          },
        };
        this.objInformation = {
          TTin: {
            TTruong: "",
            KDLieu: "",
            DLieu: "",
          },
        };
        this.objXMLSendAPI = {
          tac_crca_pk: "",
          tei_company_pk: "",
          xml_signed: "",
          form_no: "",
          serial_no: "",
          issue_by: "",
          issue_to: "",
          notbefore: "",
          noafter: "",
          invoice_no: "",
          invoice_date: "",
          tax_serial_number: "",
          invoice_type: "",
          tr_type: "",
          invoice_form_symbol: "",
        };
        (this.objTTHDLQuan = {
          TTHDLQuan: {
            TCHDon: "",
            LHDCLQuan: "",
            KHMSHDCLQuan: "",
            KHHDCLQuan: "",
            SHDCLQuan: "",
            NLHDCLQuan: "",
            GChu: "",
          },
        }),
          (this.objInvoiceM = {
            invoices: [],
          });
      },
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
      OnGeneralXml() {
        let arg_XmlStr = "";
        let checkData = true;
        this.initobjInvoice_M();
        const dataGirdMaster = this.$refs.gridMaster.getSelectedRows();
        // const dataGirdDetail = this.$refs.gridDetails.getDataSource();
        const dataGirdDetail = this.dxg_gridDetails;
  
        for (let i = 0; i < dataGirdMaster.length; i++) {
          if (dataGirdMaster[i].NLAP < dataGirdMaster[i].INVOICE_DT_MAX) {
            // console.log("OnGeneralXml be hon", dataGirdMaster[i].NLAP, dataGirdMaster[i].INVOICE_DT_MAX);
            checkData = false;
            return {
              status: checkData,
              message: `can_not_send_einvoice_beacause_date_before_day 
              ${moment(dataGirdMaster[i].INVOICE_DT_MAX).format("DD-MM-YYYY")},
               voucher_no: ${dataGirdMaster[i].VOUCHERNO || ""},
               nmua_mkhang: ${dataGirdMaster[i].NMUA_MKHANG || ""} `,
            };
          }
  
          const objDataMaster = {
            master: {
              version: dataGirdMaster[i].VERSION,
              master_pk: dataGirdMaster[i].PK,
              form_no: dataGirdMaster[i].KHMSHDON,
              serial_no: dataGirdMaster[i].KHHDON,
              invoice_no: dataGirdMaster[i].SHDON,
              invoice_date: dataGirdMaster[i].NLAP,
              tr_ccy: dataGirdMaster[i].DVTTE,
              tr_rate: dataGirdMaster[i].TGIA,
              payment_method: dataGirdMaster[i].HTTTOAN,
              customfield1: "http://genuwinsolution.com/e-invoice/system/index.gw", ///
              customfield2: dataGirdMaster[i].MA_TRACUU, ///
              customfield3: dataGirdMaster[i].PO, ///
              nature: dataGirdMaster[i].TCHDON,
              invoice_type_relative: dataGirdMaster[i].TCHDON,
              form_no_relative: dataGirdMaster[i].LHDCLQUAN,
              serial_no_relative: dataGirdMaster[i].KHMSHDCLQUAN,
              invoice_no_relative: dataGirdMaster[i].SHDCLQUAN,
              invoice_date_relative: dataGirdMaster[i].NLHDCLQUAN,
              description: dataGirdMaster[i].GCHU,
  
              seller_company_name: dataGirdMaster[i].NBAN_TEN,
              seller_taxcode: dataGirdMaster[i].NBAN_MST,
              seller_address: dataGirdMaster[i].NBAN_DCHI,
              seller_tel: dataGirdMaster[i].NBAN_SDTHOAI,
              seller_email: dataGirdMaster[i].NBAN_DCTDTU,
              seller_bank_no: dataGirdMaster[i].NBAN_STKNHANG,
              seller_bank_name: dataGirdMaster[i].NBAN_TNHANG,
              seller_fax: dataGirdMaster[i].NBAN_FAX,
              seller_website: dataGirdMaster[i].NBAN_WEBSITE,
  
              buyer_name: dataGirdMaster[i].NMUA_TEN,
              buyer_taxcode: dataGirdMaster[i].NMUA_MST,
              buyer_address: dataGirdMaster[i].NMUA_DCHI,
              buyer_code: dataGirdMaster[i].NMUA_MKHANG,
              buyer_phone: dataGirdMaster[i].NMUA_SDTHOAI,
              buyer_email: dataGirdMaster[i].NMUA_DCTDTU,
              buyer_bank_no: dataGirdMaster[i].NMUA_STKNHANG,
              buyer_bank_name: dataGirdMaster[i].NMUA_TNHANG,
  
              vat_rate: dataGirdMaster[i].TSUAT,
              amt_exclude_vat: dataGirdMaster[i].THTIEN,
              amt_vat: dataGirdMaster[i].TTHUE,
              comission_amt: dataGirdMaster[i].TTCKTMAI,
              total_payment: dataGirdMaster[i].TGTTTBSO,
              total_payment_word_vie: "", //dataGirdMaster[i].TCHDon
            },
          };
  
          this.objInvoiceM.invoices.push(objDataMaster);
  
          this.objInvoiceM.invoices[i].detail = [];
  
          console.log("objDataMaster ++-=>", objDataMaster);
          // console.log("dataGirdDetail.length ", dataGirdDetail.length);
          // console.log("dataGirdMaster[i].PK ", dataGirdMaster[i].PK);
  
          for (let j = 0; j < dataGirdDetail.length; j++) {
            // console.log("dataGirdDetail[j].TAC_CRCA_PK ", dataGirdDetail[j].TAC_CRCA_PK);
            if (dataGirdMaster[i].PK == dataGirdDetail[j].TAC_CRCA_PK) {
              const objDataDetails = {
                nature: dataGirdDetail[j].TCHAT,
                seq_dis: dataGirdDetail[j].STT,
                item_code: dataGirdDetail[j].MHHDVU,
                item_name: dataGirdDetail[j].THHDVU,
                item_uom: dataGirdDetail[j].DVTINH,
                qty: dataGirdDetail[j].SLUONG,
                unit_price: dataGirdDetail[j].DGIA,
                commission_rate: dataGirdDetail[j].TLCKHAU,
                commission_amt: dataGirdDetail[j].STCKHAU,
                net_tr_amt: dataGirdDetail[j].NET_TR_AMT,
                vat_rate: dataGirdDetail[j].TSUAT,
                amt_vat: dataGirdDetail[j].VAT_TR_AMT,
              };
  
              this.objInvoiceM.invoices[i].detail.push(objDataDetails);
            }
          }
  
          console.log(JSON.stringify(this.objInvoiceM));
          //var convertXML = require("xml-js");
          //const xml = convertXML.json2xml(this.objInvoice_M);
          //console.log("xml ", xml);
          // var convert = require("xml-js");
          // var options = { compact: true, ignoreComment: true, spaces: 4 };
          // var result = convert.json2xml(this.objInvoice_M, options);
          // arg_XmlStr = result.toString().replace("<DLHDon>", "<DLHDon Id='ID1'>") + "|" + arg_XmlStr;
        }
        // return;
        // console.log(arg_XmlStr);
        this.txtXML = arg_XmlStr;
  
        return {
          status: checkData,
          message: `success`,
        };
      },
  
      async OnSendEinvoice() {
        const checkDate = this.OnGeneralXml();
  
        if (!checkDate.status) {
          return this.showNotification("danger", checkDate.message);
        }
  
        let res = await this.$axios.$post("/einvoice/invoice2xmlfromclient", {
          responseType: "json",
          invoices: this.objInvoiceM.invoices,
        });
  
        if (res.success && res.data.length) {
          // console.log("response", res.data);
          jQuery.support.cors = true;
          $.ajax({
            url: "http://localhost:1080/issueXmlList",
            dataType: "json",
            method: "POST",
            data: {
              crt_by: this.user.USER_ID,
              xml: JSON.stringify(res.data),
            },
            error: this.onErrorissueXmlList,
            success: this.onSuccessissueXmlList,
          });
  
          // for (let i = 0; i < res.data.length; i++) {
          //   // console.log(res.data[i].master_pk, res.data[i].invoice_no);
          //   const response = await this._callProcedure("ac_upd_6060130_invoice_no", [
          //     res.data[i].master_pk,
          //     res.data[i].invoice_no,
          //   ]);
  
          //   if (response && response[0].STATUS != "OK") {
          //     this.showNotification("danger", response.message);
          //   }
          // }
        } else {
          this.showNotification("danger", res.message);
        }
      },
  
      async onErrorissueXmlList() {
        this.showNotification("warning", this.$t("warning"), this.$t("pls_install_application_or_open_application"));
      },
  
      async onSuccessissueXmlList(data) {
        // console.log(data);
  
        this.jsonSendData = [];
        const dataGirdMasterSelected = this.$refs.gridMaster.getSelectedRows();
  
        for (let i = 0; i < dataGirdMasterSelected.length; i++) {
          for (let j = 0; j < data.result.length; j++) {
            if (
              dataGirdMasterSelected &&
              dataGirdMasterSelected[i] &&
              dataGirdMasterSelected[i].PK == data.result[j]["master_pk"]
            ) {
              this.objXMLSendAPI = {};
              this.objXMLSendAPI.tac_crca_pk = dataGirdMasterSelected[i].PK;
              this.objXMLSendAPI.tei_company_pk = this.selected_company;
              this.objXMLSendAPI.xml_signed = data.result[j]["xml"];
              this.objXMLSendAPI.form_no = dataGirdMasterSelected[i].KHMSHDON;
              this.objXMLSendAPI.serial_no = dataGirdMasterSelected[i].KHHDON;
              this.objXMLSendAPI.invoice_no = dataGirdMasterSelected[i].SHDON;
              this.objXMLSendAPI.issuer = data.issuer;
              this.objXMLSendAPI.issue_by = data.issue_by;
              this.objXMLSendAPI.issue_to = data.issue_to;
              this.objXMLSendAPI.notbefore = data.not_before;
              this.objXMLSendAPI.notafter = data.not_after;
              this.objXMLSendAPI.dn_name = data.dn_name;
              this.objXMLSendAPI.dn_mst = data.dn_mst;
              this.objXMLSendAPI.mail_to = dataGirdMasterSelected[i].MALL_TO;
              this.objXMLSendAPI.mail_cc = dataGirdMasterSelected[i].MALL_CC;
              this.objXMLSendAPI.tax_serial_number = data.serial_number;
              this.objXMLSendAPI.invoice_type = dataGirdMasterSelected[i].INVOICE_TYPE;
              this.objXMLSendAPI.tr_type = dataGirdMasterSelected[i].TR_TYPE;
              this.objXMLSendAPI.invoice_form_symbol = dataGirdMasterSelected[i].INVOICE_FORM_SYMBOL;
              this.jsonSendData.push(this.objXMLSendAPI);
  
              const response = await this._callProcedure("ac_upd_6060130_invoice_no", [
                data.result[j]["master_pk"],
                data.result[j]["invoice_no"],
              ]);
  
              if (response && response[0].STATUS != "OK") {
                this.showNotification("danger", response.message);
              }
            }
            // }
          }
        }
  
        //   console.log("jsonSendData ", this.jsonSendData);
        let res = await this.$axios.$post("/einvoice/sendinvoicefromclient", {
          responseType: "json",
          para: this.jsonSendData,
        });
  
        //   console.log("res", res);
        if (res.success) {
          // this.showNotification("success", res.message, "");
          for (const item of res.data) {
            if (item.tac_crca_pk && item.tradecode) {
              const response = await this._callProcedure("ac_upd_6060130_tradecode", [item.tac_crca_pk, item.tradecode]);
              if (response[0].STATUS == "OK") {
                this.showNotification("success", res.message, "");
              } else {
                this.showNotification("danger", res.message);
              }
            } else {
              this.showNotification("danger", item.errmsg, "");
            }
          }
  
          this.$nextTick(() => {
            this.$refs.gridMaster.loadData();
          });
        } else {
          this.showNotification("danger", res.message, "");
        }
      },
  
      async OnCheckStatusEinvoice() {
        let grdSelectedRow = this.$refs.gridMaster.getSelectedRows();
        let arrTradecode = [];
        let arrTeiEinvoiceMPK = [];
        for (var i = 0; i < grdSelectedRow.length; i++) {
          if (grdSelectedRow[i].EI_STATUS == "1" && grdSelectedRow[i].TR_STATUS == "9") {
            arrTradecode = [...arrTradecode, grdSelectedRow[i].CQT_MAGD];
            arrTeiEinvoiceMPK = [...arrTeiEinvoiceMPK, grdSelectedRow[i].PK];
          }
        }
        //   console.log("arrTradecode ", arrTradecode);
        //   console.log("arrTeiEinvoiceMPK ", arrTeiEinvoiceMPK);
  
        if (arrTradecode.length) {
          let res = await this.$axios.$post("/einvoice/checkinvoicestatusfromclient", {
            responseType: "json",
            para: {
              tei_einvoice_m_pk: arrTeiEinvoiceMPK,
              trade_code: arrTradecode,
            },
          });
          // console.log("checkCodeCqt res " + JSON.stringify(res));
          if (res.success) {
            this.showNotification("success", res.message, "");
            for (const item of res.data) {
              const response = await this._callProcedure("ac_upd_6060130_checkcodecqt", [
                item.tradecode,
                item.inform_code,
                item.inform_name,
                item.tax_confirmation_code,
                item.invoice_status,
                item.sign_dt,
                item.cancel_dt,
                item.cancel_cause,
              ]);
              if (response && response[0]) {
                response[0].STATUS != "OK" &&
                  this.showNotification("danger", "Error! An error occurred. Please try again later!", "");
              }
            }
            this.showNotification("success", res.message, "");
            this.$refs.gridMaster.loadData();
            this.$refs.gridDetails.loadData();
          } else {
            this.showNotification("danger", res.message, "");
          }
        } else {
          this.showNotification("danger", "trade code is empty", "");
        }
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
        let index = 0;
        let _INVOICE_NO = "";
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
          updpro: "AC_UPD_6060130_STATUS_INV",
          para: [
            this.txtTAC_CRCA_PK_ITF,
            this.txtEI_STATUS,
            this.txtCANCEL_REASON,
            this.txtCANCEL_DT,
            this.txtIndex,
            this.txtINVOICENO,
          ],
        };
        await this._dsoCall(dso, "process", true);
        this.txtInvoice_No_Count = "";
        this.txtTac_Crca_PK = "";
        this.onSearch();
      },
  
      _changeStatusBtnSendEinvoice() {
        if (this.$refs.gridMaster.getSelectedRows().length > 0) {
          switch (this.$refs.gridMaster.getSelectedRows()[0].TR_STATUS) {
            case "0":
            case "1":
              this.btnSendEinvoice = false;
              break;
            case "2":
            case "3":
              this.btnSendEinvoice = true;
              break;
            case "9":
              if (
                this.$refs.gridMaster.getSelectedRows()[0].EI_STATUS === "1" ||
                this.$refs.gridMaster.getSelectedRows()[0].EI_STATUS === "0"
              ) {
                this.btnSendEinvoice = true;
              } else {
                this.btnSendEinvoice = false;
              }
              break;
            default:
              this.btnSendEinvoice = true;
              break;
          }
        } else {
          this.btnSendEinvoice = true;
        }
      },
  
      async checkDateEInvoice() {
        // let dateFrom, fromNo, serialNo;
        // const masterData = this.$refs.gridMaster.getSelectedRows();
  
        // console.log('masterData ', masterData);
  
        // if (masterData.length > 0) {
        //   dateFrom = masterData[0].NLAP;
        //   fromNo = masterData[0].KHMSHDON;
        //   serialNo = masterData[0].KHHDON;
        // } else {
        //   this.showNotification("warning", this.$t("error_occurs"), "pls_select_einvoice");
        //   return;
        // }
  
        // this.$axios
        //   .$post("dso/callproc", {
        //     proc: "AC_PRO_6060130_CHECK_EINV",
        //     para: [this.lstCompany, dateFrom, fromNo, serialNo, this.txtEInvoice_NoS],
        //   })
        //   .then((res) => {
        //     if (res.data && res.data[0]) {
        //       if (res.data[0].STATUS_YN === "0") {
        //         this.OnSendEinvoice();
        //       } else {
        //         this.showNotification(
        //           "warning",
        //           "notification",
        //           this.$t("can_not_send_einvoice_beacause_date " + res.data[0].STATUS_DATE, "common")
        //         );
        //       }
        //     } else {
        //       this.showNotification("danger", this.$t("error_occurs"), res.message);
        //     }
        //   })
        //   .catch((e) => {
        //     this.showNotification("warning", this.$t("error_occurs"), e.message);
        //   });
  
        this.OnSendEinvoice();
      },
  
      onClickButton(obj) {
        switch (obj) {
          case "SEND":
            this.$refs.senEinvoiceDialog.showConfirm(this.$t("do_you_want_send_einvoice"));
            break;
          case "CHECK":
            this.$refs.checkEinvoiceDialog.showConfirm(this.$t("do_you_want_check_einvoice"));
            break;
          case "SEARCH":
            this.onSearch();
            break;
          case "VIEW":
            this.onPreview();
            break;
          case "VIEW_XML":
            this.onPreviewXML();
            break;
        }
      },
  
      onAfterLoadGrid() {
        if (this.timeOutId) {
          clearTimeout(this.timeOutId);
        }
        this.timeOutId = setTimeout(() => {
          this.itemsCount = this.$refs.gridMaster.getDataSource().length;
        }, 500);
        this.searchTotalMaster();
      },
  
      cellDblClick() { },
      async onPreview() {
        if (!this.$refs.gridMaster.getSelectedRows().length) {
          return this.showNotification("warning", this.$t("error_occurs"), "pls_select_einvoice");
        }
  
        try {
          let _Pk = "";
          let _maGD = "";
          _maGD = this.$refs.gridMaster.getSelectedRows()[this.$refs.gridMaster.getSelectedRows().length - 1].CQT_MAGD;
          _Pk = this.$refs.gridMaster.getSelectedRows()[this.$refs.gridMaster.getSelectedRows().length - 1].PK;
  
          this.isProcessing = true;
  
          if (!_maGD) {
            this.pdfUrl = await this.pdfUrlGetter(_Pk);
            //   console.log("=====> pdfUrlv", this.pdfUrl);
            this.$nextTick(() => {
              this.$refs.ViewEInvoicePDFDialog.dialogIsShow = true;
            });
          } else {
            let res = await this.$axios.$post("/einvoice/viewpdf", {
              responseType: "json",
              para: {
                tei_einvoice_m_pk: _Pk,
                trade_code: _maGD,
              },
            });
  
            if (res.success && res.data.length) {
              this.pdfUrl = res.data[0].SIGN_PDF || null; //new Blob([byteArray], { type: _typeFile });;
              this.$nextTick(() => {
                this.$refs.ViewEInvoicePDFDialog.dialogIsShow = true;
              });
            } else {
              this.showNotification("warning", "not_found_pdf");
            }
          }
          this.isProcessing = false;
        } catch (e) {
          this.isProcessing = false;
          return this.showNotification("danger", e.message);
        }
      },
      async pdfUrlGetter(pk) {
        const pdfUrlExcel = await this.getEinvoiceERP_V2(this, pk);
        return pdfUrlExcel;
      },
      openManualDialogPDF() {
        if (this.hasForm) {
          if (this.manualIsMinimizedPDF) {
            this.manualIsMinimizedPDF = false
            this.$refs.ViewEInvoicePDFDialog.dialogIsShow = true
          } else {
            this.dialogIsShow = true
          }
        }
      },
      restoreManualDialogPDF() {
        this.manualIsMinimizedPDF = false
        this.$refs.ViewEInvoicePDFDialog.dialogIsShow = true
      },
      openManualDialog() {
        if (this.hasForm) {
          if (this.manualIsMinimized) {
            this.manualIsMinimized = false
            this.$refs.ViewEInvoiceXMLDialog.dialogIsShow = true
          } else {
            this.dialogIsShow = true
          }
        }
      },
      restoreManualDialog() {
        this.manualIsMinimized = false
        this.$refs.ViewEInvoiceXMLDialog.dialogIsShow = true
      },
      async onPreviewXML() {
        if (!this.$refs.gridMaster.getSelectedRows().length) {
          return this.showNotification("warning", this.$t("error_occurs"), "pls_select_einvoice");
        }
        let _Pk = "";
        let _maGD = "";
        _maGD = this.$refs.gridMaster.getSelectedRows()[this.$refs.gridMaster.getSelectedRows().length - 1].CQT_MAGD;
        _Pk = this.$refs.gridMaster.getSelectedRows()[this.$refs.gridMaster.getSelectedRows().length - 1].PK;
        this.xmlFileNm = this.$refs.gridMaster.getSelectedRows()[this.$refs.gridMaster.getSelectedRows().length - 1].KHMSHDON +
          this.$refs.gridMaster.getSelectedRows()[this.$refs.gridMaster.getSelectedRows().length - 1].KHHDON +
          "_" +
          this.$refs.gridMaster.getSelectedRows()[this.$refs.gridMaster.getSelectedRows().length - 1].SHDON;
        this.isProcessing = true;
        if (!_maGD) {
          const checkDate = this.OnGeneralXml();
          if (!checkDate.status) {
            return this.showNotification("danger", checkDate.message);
          }
          let res = await this.$axios.$post("/einvoice/invoice2xmlfromclient", {
            responseType: "json",
            invoices: this.objInvoiceM.invoices,
          });
  
          if (res.success && res.data.length) {
            console.log("response", res.data);
            this.xmlUrl = res.data[0].xml; //new Blob([byteArray], { type: _typeFile });;
            await this.$nextTick();
            this.isProcessing = false;
            this.$refs.ViewEInvoiceXMLDialog.dialogIsShow = true;
          } else {
            this.showNotification("danger", res.message);
          }
        }
        else {
          try {
            let res = await this.$axios.$post("/einvoice/viewpdf", {
              responseType: "json",
              para: {
                tei_einvoice_m_pk: _Pk,
                trade_code: _maGD,
              },
            });
            if (res.success) {
              this.xmlUrl = res.data[0].SIGN_XML; //new Blob([byteArray], { type: _typeFile });;
              this.$nextTick(() => {
                this.isProcessing = false;
                this.$refs.ViewEInvoiceXMLDialog.dialogIsShow = true;
              });
            }
            this.isProcessing = false;
          } catch (e) {
            this.isProcessing = false;
            return this.showNotification("danger", e.message);
          }
        }
      },
      openPartnerDialog(obj) {
              this.companyPK1 = this.lstCompany;
              this.ActionPop = obj
              this.$refs.partnerDialog.dialogIsShow = true;
          },
      onChange() {
        this.changeFormNo();
      }
    },
  };
  </script>
  