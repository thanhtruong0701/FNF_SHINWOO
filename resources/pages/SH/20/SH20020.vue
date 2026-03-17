<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense align="center" justify="space-between">
        <v-col cols="12">
          <v-sheet tile color="light-blue lighten-4">
            <v-row dense align="center" justify="space-between">
              <v-col lg="5" cols="12">
                <GwRadioGroup row activeTextColor="red" :items="radioGroups" v-model="selectedRadio" />
              </v-col>
              <v-col lg="auto" cols="12" >
                <div class="d-flex justify-end">
                  <BaseButton width="100" btn_type="text" :btn_text="$t('confirm')" @onclick="onBtnClick('confirm')" />
                  <BaseButton width="100" btn_type="text" :btn_text="$t('cancel')" @onclick="onBtnClick('cancel')" />
                  <BaseButton width="100" btn_type="text" :btn_text="$t('declaration')" @onclick="onBtnClick('declare')" />
                  <BaseButton width="100" btn_type="text" :btn_text="$t('packing_list')" @onclick="onBtnClick('packingList')" />
                  <BaseSelect :label="$t('report_type')" :lstData="reportTypeList" v-model="selectedReportType" item-value="CODE" item-text="NAME" />
                  <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('export')" @onclick="onPrint" />
                </div>
              </v-col>
            </v-row>
          </v-sheet>
        </v-col>
      </v-row>
      <v-row dense align="center" justify="space-between">
        <v-col lg="4" cols="12">
          <BaseSelect :label="$t('company')" :lstData="companyList" v-model="masterData.TCO_COMPANY_PK" item-value="PK" item-text="TEXT" />
        </v-col>
        <v-col lg="4" cols="12">
          <BaseInput :label="$t('charger')" v-model="chargerDisplay" @dblClick="$refs.refEmployeeDialog.dialogIsShow = true" />
        </v-col>
        <v-col lg="1" cols="12" align-self="end">
          <span class="font-weight-600 error--text">{{ masterData.STATUS }}</span>
        </v-col>
        <v-col lg="3" cols="12">
          <div class="d-flex align-center justify-end">
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onBtnClick('search')" />
            <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onBtnClick('add')" />
            <BaseButton btn_type="icon" icon_type="copy" :btn_text="$t('copy')" @onclick="onBtnClick('copy')" />
            <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onBtnClick('confirmDelete')" />
            <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onBtnClick('save')" />
          </div>
        </v-col>
      </v-row>
      <v-tabs-items v-model="selectedRadio">
        <v-tab-item eager transition="fade-transition" :value="1">
          <InvoiceInfo ref="invoiceInfo" :formHeight="formContainerHeight" :user="user" :masterData="masterData" :dataList="{...invoiceInfoDataList}" @onUpdateMaster="masterData = {...masterData, ...$event }" />
        </v-tab-item>
        <v-tab-item eager transition="fade-transition" :value="2">
          <ShipmentPayment ref="shipmentPayment" :formHeight="formContainerHeight" :user="user" :masterData="masterData" :dataList="{...shipmentPaymentDataList}" @onUpdateMaster="masterData = { ...masterData, ...$event }" />
        </v-tab-item>
        <v-tab-item eager transition="fade-transition" :value="3">
          <Description ref="description" :formHeight="formContainerHeight" :masterData="masterData" />
        </v-tab-item>
      </v-tabs-items>
    </v-container>
    <employee-dialog ref="refEmployeeDialog" @callBackData="handleReturnedEmp" />
    <export-invoice-dialog ref="exportInvoiceDialog" :companyList="companyList" :formHeight="formContainerHeight" @onDataReturn="dsoMaster('select', $event)" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onConfirm"></confirm-dialog>
    <GwLoading :visible="showLoading" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  components: {
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    InvoiceInfo: () => import("@/components/part/SH/20/SH20020/InvoiceInfo"),
    ShipmentPayment: () => import("@/components/part/SH/20/SH20020/ShipmentPayment"),
    Description: () => import("@/components/part/SH/20/SH20020/Description"),
    ExportInvoiceDialog: () => import("@/components/part/SH/20/SH20020/ExportInvoiceDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    GwLoading: () => import("@/components/control/GwLoading")
  },

  data:()=>({
    selectedRadio: 1,
    reportTypeList: [],
    selectedReportType: "",
    companyList: [],
    plantList: [],
    trCcyList: [],
    deliMethodList: [],
    domesticPortList: [],
    overseaPortList: [],
    priceTypeList: [],
    issueBankList: [],
    paymentMethodList: [],
    paymentCcyList: [],
    paymentTermList: [],
    discountRateList: [],
    packingTypeList: [],
    masterData: {},
    confirmType: "",
    processProcedure: "",
    showLoading: false
  }),

  async created() {
    this.initMaster();
    await this.getDataList();
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    chargerDisplay: {
      get() {
        if(this.masterData.EMP_ID && this.masterData.FULL_NAME) {
          return `${this.masterData.EMP_ID} - ${this.masterData.FULL_NAME}`
        }
        return '';
      },
      set(newValue) {
        return newValue;
      }
    },
    radioGroups() {
      return [
        { value: 1, text: this.$t('invoice_info') },
        { value: 2, text: this.$t('shipment_payment') },
        { value: 3, text: this.$t('description') }
      ]
    },
    exportInvoiceDialogRefs() {
      return this.$refs.exportInvoiceDialog;
    },
    invoiceInfoRefs() {
      return this.$refs.invoiceInfo;
    },
    shipmentPaymentRefs() {
      return this.$refs.shipmentPayment;
    },
    descriptionRefs() {
      return this.$refs.description;
    },
    invoiceInfoDataList() {
      return { 
        plant: this.plantList,
        trCcy: this.trCcyList
      }
    },
    shipmentPaymentDataList() {
      return {
        deliMethod: this.deliMethodList,
        domesticPort: this.domesticPortList,
        overseaPort: this.overseaPortList,
        priceType: this.priceTypeList,
        issueBank: this.issueBankList,
        paymentMethod: this.paymentMethodList,
        paymentCcy: this.paymentCcyList,
        paymentTerm: this.paymentTermList,
        discountRate: this.discountRateList,
        packingType: this.packingTypeList
      }
    },
    confirmDialogRefs() {
      return this.$refs.confirmDialog;
    }
  },

  methods: {
    onBtnClick(type) {
      switch (type) {
        case 'confirm':
          if(this.masterData._rowstatus === "i") {
            this.showNotification("danger", this.$t("please_select_one_invoice"), "", 3000);
            return;
          }
          this.confirmType = "confirm";
          this.confirmDialogRefs.showConfirm(this.$t("do_you_want_to_confirm_this_invoice"), "warning", false);
          break;
        case 'cancel':
          if(this.masterData._rowstatus === "i") {
            this.showNotification("danger", this.$t("please_select_one_invoice"), "", 3000);
            return;
          }
          this.confirmType = "cancel";
          this.confirmDialogRefs.showConfirm(this.$t("do_you_want_to_cancel_this_invoice"), "warning", false);
          break;
        case 'declare':
          if(this.masterData._rowstatus === "i") {
            this.showNotification("danger", this.$t("please_select_one_invoice"), "", 3000);
            return;
          }
          this.confirmType = "declare";
          this.confirmDialogRefs.showConfirm(this.$t("do_you_want_to_generate_declaration"), "warning", false);
          break;
        case 'packingList':
          if(this.masterData._rowstatus === "i") {
            this.showNotification("danger", this.$t("please_select_one_invoice"), "", 3000);
            return;
          }
          this.confirmType = "packingList";
          this.confirmDialogRefs.showConfirm(this.$t("do_you_want_to_generate_packing_list"), "warning", false);
          break;
        case "search":
          this.exportInvoiceDialogRefs.dialogIsShow = true;
          break;
        case "add":
          this.initMaster();
          this.invoiceInfoRefs.dataGridOneRefs.Clear();
          this.invoiceInfoRefs.dataGridRefs.Clear();
          break;
        case "copy":
          break;
        case "confirmDelete":
          if(this.masterData._rowstatus === "u") {
            this.confirmType = "delete"
            this.confirmDialogRefs.showConfirm(this.$t("do_you_want_to_delete_this_invoice"), "warning", false);
          }
          break;
        case "delete":
          this.masterData._rowstatus = "d";
          this.dsoMaster("update", this.masterData)
          break;
        case "save": 
          this.dsoMaster("update", this.masterData)
          break;
        default:
          break;
      }
    },

    onConfirm() {
      switch (this.confirmType) {
        case "delete":
          this.onBtnClick("delete");
          break;
        case "mergeItem": 
          this.invoiceInfoRefs.mergeItem()
          break;
        case "removeItems":
          this.invoiceInfoRefs.removeItems();
        case "confirm":
          this.processProcedure = "SP_PRO_SH20020_D_1"
          this.process("confirm");
          break;
        case "cancel":
          this.processProcedure = "SP_PRO_SH20020_D_2"
          this.process("cancel");
          break;
        case "declare":
          this.processProcedure = "SP_PRO_SH20020_D_3"
          this.process("declare");
          break;
        case "packingList":
          this.processProcedure = "SP_PRO_SH20020_0"
          this.process("packingList");
          break;
        default:
          break;
      }
    },

    handleReturnedEmp(data) {
      this.masterData.CHARGER_PK = data.PK;
      this.masterData.EMP_ID = data.EMP_ID;
      this.masterData.FULL_NAME = data.FULL_NAME;
    },

    async getDataList() {
      this.companyList = await this._getCompany();
      this.plantList = [...await this._getDataList("SP_SEL_SH20160_PLANT_LST")];
      const commoncode = await this._getCommonCode2([ 'IEEX0020', 'LGCM0100', 'LGCM0250', 'LGCM0230', 'LGCM0240', 'LGCM0130', 'IEBS0010', 'LGCM0110', 'LGCM0100', 'LGCM0120', 'LGCM0150' ])
      this.reportTypeList = commoncode[0] ? [...commoncode[0]] : [];
      this.trCcyList = commoncode[1] ? [...commoncode[1]] : [];
      this.deliMethodList = commoncode[2] ? [...commoncode[2]] : [];
      this.domesticPortList = commoncode[3] ? [...commoncode[3]] : [];
      this.overseaPortList = commoncode[4] ? [...commoncode[4]] : [];
      this.priceTypeList = commoncode[5] ? [...commoncode[5]] : [];
      this.issueBankList = commoncode[6] ? [...commoncode[6]] : [];
      this.paymentMethodList = commoncode[7] ? [...commoncode[7]] : [];
      this.paymentCcyList = commoncode[8] ? [...commoncode[8]] : [];
      this.paymentTermList = commoncode[9] ? [...commoncode[9]] : [];
      this.discountRateList = commoncode[10] ? [...commoncode[10]] : [];
      this.packingTypeList = [...await this._getDataList("SP_SEL_SH20020_PACTYPE_LIST")];
    },

    initMaster() {
      const params = [
        "PK",
        "TCO_COMPANY_PK",
        "STATUS",
        "CHARGER_PK",
        "EMP_ID",
        "FULL_NAME",
        "CO_INVOICE_NO",
        "CO_INVOICE_DATE",
        "ARRAY_CONTRACT_PK",
        "CONTRACT_NO",
        "ARRAY_SO_PK",
        "REF_PO_NO",
        "TR_CCY",
        "BOOK_CCY",
        "TR_EX_RATE",
        "TR_AMOUNT",
        "PARTNER_CUST_PK",
        "CUST_PARTNER_ID",
        "CUST_PARTNER_NAME",
        "PARTNER_SHIP_PK",
        "SHIP_PARTNER_ID",
        "SHIP_PARTNER_NAME",
        "PARTNER_SHIP_DESC",
        "PARTNER_PAID_PK",
        "PAID_PARTNER_ID",
        "PAID_PARTNER_NAME",
        "PARTNER_PAID_DESC",
        "SHIP_NO",
        "SHIP_DATE",
        "PARTNER_CARRIER_PK",
        "CARRIER_PARTNER_ID",
        "CARRIER_PARTNER_NAME",
        "PARTNER_CARRIER_DESC",
        "PARTNER_NOTIFY_PK",
        "NOTIFY_PARTNER_ID",
        "NOTIFY_PARTNER_NAME",
        "PARTNER_NOTIFY_DESC",
        "DELI_METHOD",
        "ETD_FROM",
        "ETD_TO",
        "ETA_FROM",
        "ETA_TO",
        "DM_PORT",
        "OS_PORT",
        "PRICE_TYPE",
        "LC_NO",
        "LC_DATE",
        "LC_BANK",
        "LC_EXPIRY_DATE",
        "PAYMENT_METHOD",
        "PAYMENT_CCY",
        "BOOK_CCY",
        "PAY_EX_RATE",
        "PAYMENT_TERM",
        "DISCOUNT_RATE",
        "DISCOUNT_AMT",
        "BANK_ACCOUNT",
        "GOODS_MARKS",
        "MANUFACTURE_MARKS",
        "LC_MARKS",
        "PACKING_MARKS",
        "CARTON_NUM",
        "CONTAINER_NUM",
        "INVOICE_MARKS",
        "PRICE_BY",
        "BANK_MEMO",
        "PA_PACKING_TYPE_PK",
        "TCO_BUSPLACE_PK"
      ];
      const defaultMaster = {
        TCO_COMPANY_PK: this.user.TCO_COMPANY_PK,
        CHARGER_PK: this.user.THR_ABEMP_PK,
        EMP_ID: this.user.EMP_ID,
        FULL_NAME: this.user.USER_NAME,
        TR_EX_RATE: 1,
        TR_AMOUNT: 0
      }
      this.masterData = { ...this._initObject(params), ...defaultMaster };
    },

    async dsoMaster(action, { PK }) {
      //console.log(`dsoMaster - ${action} - ${PK}`);
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_SH20020_MASTER",
        updpro: "SP_UPD_SH20020_MASTER",
        para: [ PK ],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "STATUS",
          "CHARGER_PK",
          "EMP_ID",
          "FULL_NAME",
          "CO_INVOICE_NO",
          "CO_INVOICE_DATE",
          "ARRAY_CONTRACT_PK",
          "CONTRACT_NO",
          "ARRAY_SO_PK",
          "REF_PO_NO",
          "TR_CCY",
          "BOOK_CCY",
          "TR_EX_RATE",
          "TR_AMOUNT",
          "PARTNER_CUST_PK",
          "CUST_PARTNER_ID",
          "CUST_PARTNER_NAME",
          "PARTNER_SHIP_PK",
          "SHIP_PARTNER_ID",
          "SHIP_PARTNER_NAME",
          "PARTNER_SHIP_DESC",
          "PARTNER_PAID_PK",
          "PAID_PARTNER_ID",
          "PAID_PARTNER_NAME",
          "PARTNER_PAID_DESC",
          "SHIP_NO",
          "SHIP_DATE",
          "PARTNER_CARRIER_PK",
          "CARRIER_PARTNER_ID",
          "CARRIER_PARTNER_NAME",
          "PARTNER_CARRIER_DESC",
          "PARTNER_NOTIFY_PK",
          "NOTIFY_PARTNER_ID",
          "NOTIFY_PARTNER_NAME",
          "PARTNER_NOTIFY_DESC",
          "DELI_METHOD",
          "ETD_FROM",
          "ETD_TO",
          "ETA_FROM",
          "ETA_TO",
          "DM_PORT",
          "OS_PORT",
          "PRICE_TYPE",
          "LC_NO",
          "LC_DATE",
          "LC_BANK",
          "LC_EXPIRY_DATE",
          "PAYMENT_METHOD",
          "PAYMENT_CCY",
          "BOOK_CCY",
          "PAY_EX_RATE",
          "PAYMENT_TERM",
          "DISCOUNT_RATE",
          "DISCOUNT_AMT",
          "BANK_ACCOUNT",
          "GOODS_MARKS",
          "MANUFACTURE_MARKS",
          "LC_MARKS",
          "PACKING_MARKS",
          "CARTON_NUM",
          "CONTAINER_NUM",
          "INVOICE_MARKS",
          "PRICE_BY",
          "BANK_MEMO",
          "PA_PACKING_TYPE_PK",
          "TCO_BUSPLACE_PK"
        ],
        data: this.masterData,
      }, action, action === "select" ? false : true).then((result) => {
        switch (action) {
          case "select":
            this.masterData = result ? {...result, _rowstatus: "u" } : {};
            break;
          case "update":
            this.masterData = result ? {...result, _rowstatus: "u" } : {};
            this.invoiceInfoRefs.dataGridOneRefs.saveData();
            this.invoiceInfoRefs.dataGridTwoRefs.saveData();
            break;
          default:
            break;
        }
      })
    },

    async process(type) {
      console.log("runs process:", type);
      await this._dsoCall({
        type: "process",
        updpro: this.processProcedure,
        para: [ this.modelMaster.PK ]
      }, "process", false).then((res) => {
        console.log(res);
        this.showNotification("success", this.$t(action), this.$t(res[0].RES));
      });
    },

    async onPrint() {
      try {
        this.showLoading = true;
        let report_name_ext = "";
        let report_path = ""; 
        let report_name = ""; 
        let excel = [];
        let totalAmt = 0;
        let totalAmtText = "";
        let cartonNumText = "";
        switch (this.selectedReportType) {
          case "10":
            totalAmt = this.invoiceInfoRefs.getTotalSummaryValue("INV_AMOUNT");
            totalAmtText = this._num2EngText(totalAmt.toString(), "USD");
            cartonNumText = `${this._num2EngText(this.masterData.CARTON_NUM.toString(), "USD").split(" ")[0].toUpperCase()} (${this.masterData.CARTON_NUM})`;
            report_name_ext = "pdf";
            report_path = "report/SH/20/rpt_SH20020_1.xlsx"; 
            report_name = "rpt_SH20020_1." + report_name_ext; 
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A03:L22", proc: "SP_RPT_SH20020_EX_CI_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A30:L32", proc: "SP_RPT_SH20020_EX_CI_2_NOCACHE", params: [ this.masterData.PK, totalAmtText, cartonNumText ] },
              ],
              insertRange2: [
                { 
                  range: "A26:L27",
                  proc: "SP_RPT_SH20020_EX_CI_1_NOCACHE", 
                  params: [ this.masterData.PK ],
                  stringColumns: [ "ITEM_NAME" ]
                },
              ]
            }];
            break;
          case "20":
            cartonNumText = `${this._num2EngText(this.masterData.CARTON_NUM.toString(), "USD").split(" ")[0].toUpperCase()} (${this.masterData.CARTON_NUM})`;
            report_name_ext = "pdf";
            report_path = "report/SH/20/rpt_SH20020_2.xlsx"; 
            report_name = "rpt_SH20020_2." + report_name_ext; 
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A03:N22", proc: "SP_RPT_SH20020_EX_PL_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A30:N33", proc: "SP_RPT_SH20020_EX_PL_2_NOCACHE", params: [ this.masterData.PK, cartonNumText ] },
              ],
              insertRange2: [
                { 
                  range: "A26:N27",
                  proc: "SP_RPT_SH20020_EX_PL_1_NOCACHE", 
                  params: [ this.masterData.PK ],
                  stringColumns: [ "ITEM_NAME" ]
                },
              ]
            }];
            break;
          case "11":
            totalAmt = this.invoiceInfoRefs.getTotalSummaryValue("INV_AMOUNT");
            totalAmtText = this._num2EngText((totalAmt*2).toString(), "USD").toUpperCase();
            cartonNumText = `${this._num2EngText(this.masterData.CARTON_NUM.toString(), "USD").split(" ")[0].toUpperCase()} (${this.masterData.CARTON_NUM})`;
            report_name_ext = "xlsx";
            report_path = "report/SH/20/rpt_SH20020_3.xlsx"; 
            report_name = "rpt_SH20020_3." + report_name_ext; 
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A03:L22", proc: "SP_RPT_SH20020_1_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A25:C26", proc: "SP_RPT_SH20020_1_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A31:L31", proc: "SP_RPT_SH20020_1_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A32:L35", proc: "SP_RPT_SH20020_3_NOCACHE", params: [ this.masterData.PK, totalAmtText, cartonNumText ] },
              ],
              insertRange2: [
                { 
                  range: "A27:L28",
                  proc: "SP_RPT_SH20020_2_NOCACHE", 
                  params: [ this.masterData.PK ],
                  stringColumns: [ "ITEM_NAME" ]
                },
              ]
            }];
            break;
          case "12":
            cartonNumText = `${this._num2EngText(this.masterData.CARTON_NUM.toString(), "USD").split(" ")[0].toUpperCase()} (${this.masterData.CARTON_NUM})`;
            report_name_ext = "xlsx";
            report_path = "report/SH/20/rpt_SH20020_4.xlsx"; 
            report_name = "rpt_SH20020_4." + report_name_ext; 
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A04:M23", proc: "SP_RPT_SH20020_5_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A26:C27", proc: "SP_RPT_SH20020_5_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A31:M31", proc: "SP_RPT_SH20020_5_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A32:M34", proc: "SP_RPT_SH20020_7_NOCACHE", params: [ this.masterData.PK, cartonNumText ] },
              ],
              insertRange2: [
                { 
                  range: "A28:M29",
                  proc: "SP_RPT_SH20020_6_NOCACHE", 
                  params: [ this.masterData.PK ],
                  stringColumns: [ "ITEM_NAME" ]
                },
              ]
            }];
            break;
          case "13":
            totalAmt = this.invoiceInfoRefs.getTotalSummaryValue("INV_AMOUNT");
            totalAmtText = this._num2EngText((totalAmt*2).toString(), "USD").toUpperCase();
            cartonNumText = `${this._num2EngText(this.masterData.CARTON_NUM.toString(), "USD").split(" ")[0].toUpperCase()} (${this.masterData.CARTON_NUM})`;
            report_name_ext = "xlsx";
            report_path = "report/SH/20/rpt_SH20020_5.xlsx"; 
            report_name = "rpt_SH20020_5." + report_name_ext; 
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A03:L22", proc: "SP_RPT_SH20020_1_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A25:C26", proc: "SP_RPT_SH20020_1_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A31:L31", proc: "SP_RPT_SH20020_1_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A32:L35", proc: "SP_RPT_SH20020_3_NOCACHE", params: [ this.masterData.PK, totalAmtText, cartonNumText ] },
              ],
              insertRange2: [
                { 
                  range: "A27:L28",
                  proc: "SP_RPT_SH20020_2_NOCACHE", 
                  params: [ this.masterData.PK ],
                  stringColumns: [ "ITEM_NAME" ]
                },
              ]
            }];
            break;
          case "14":
            cartonNumText = `${this._num2EngText(this.masterData.CARTON_NUM.toString(), "USD").split(" ")[0].toUpperCase()} (${this.masterData.CARTON_NUM})`;
            report_name_ext = "xlsx";
            report_path = "report/SH/20/rpt_SH20020_6.xlsx"; 
            report_name = "rpt_SH20020_6." + report_name_ext; 
            excel = [{
              sheet: 1,               
              insertRange: [
                { range: "A04:M23", proc: "SP_RPT_SH20020_5_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A26:C27", proc: "SP_RPT_SH20020_5_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A31:M31", proc: "SP_RPT_SH20020_5_NOCACHE", params: [ this.masterData.PK ] },
                { range: "A32:M34", proc: "SP_RPT_SH20020_7_NOCACHE", params: [ this.masterData.PK, cartonNumText ] },
              ],
              insertRange2: [
                { 
                  range: "A28:M29",
                  proc: "SP_RPT_SH20020_6_NOCACHE", 
                  params: [ this.masterData.PK ],
                  stringColumns: [ "ITEM_NAME" ]
                },
              ]
            }];
            break;
          default:
            break;
        }
        const res = await this.$axios.$get('/dso/makereport', { 
          responseType: "blob", 
          params: {
            template: report_path,
            excel: JSON.stringify(excel),
            convert: report_name_ext
          } 
        });
        if(res) {
          this._ExcelSaveAs(res, report_name);
        } else {
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
        }
      } catch (error) {
        console.log(error);
        this.showNotification("danger", this.$t("fail_to_export_report"), error.message, 3000);
        this.showLoading = false;
      } finally {
        this.showLoading = false;
      }
    }
  }
}
</script>