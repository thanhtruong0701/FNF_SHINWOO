<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="10"></v-col>
    <v-col md="2">
      <div class="d-flex justify-center">
        <BaseButton icon_type="reset" :btn_text="$t('reset')" :disabled="isProcessing" @onclick="onClick('reset')" />
        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('save')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseInput :label="$t('changer')" v-model="txtStaffName" @dblClick="$refs.dialogChanger.dialogIsShow = true" readonly>
        <template v-slot:append>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogChanger.dialogIsShow = true">mdi-window-restore</v-icon>
            </template>
          </v-tooltip>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="(txtStaffName = '', txtStaffPK='')">mdi-eraser</v-icon>
            </template>
          </v-tooltip>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="6">
      <BaseInput :label="$t('remark')" v-model="txtRemark" @keyPressEnter="onClick('save')" />
    </v-col>
  </v-row>
  <v-row dense>
    <p>P/O - P/R Info</p>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseInput :label="$t('supplier')" v-model="txtSupplierName" @dblClick="$refs.dialogSupplier.dialogIsShow = true" readonly>
        <template v-slot:append>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogSupplier.dialogIsShow = true">mdi-window-restore</v-icon>
            </template>
          </v-tooltip>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="(txtSupplierName = '', txtSupplierPK='')">mdi-eraser</v-icon>
            </template>
          </v-tooltip>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="6">
      <BaseInput :label="$t('ex_rate')" v-model="txtExRate" @keyPressEnter="onClick('save')" number />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseInput :label="$t('bill_to')" v-model="txtBillToName" @dblClick="$refs.dialogBillTo.dialogIsShow = true" readonly>
        <template v-slot:append>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogBillTo.dialogIsShow = true">mdi-window-restore</v-icon>
            </template>
          </v-tooltip>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="(txtBillToName = '', txtBillToPK='')">mdi-eraser</v-icon>
            </template>
          </v-tooltip>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="6">
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('currency')" :lstData="lstCurrency" v-model="itemCurrency" disableSearch />
    </v-col>
    <v-col md="6">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('acc_pl')" :lstData="lstAccount_PL" v-model="itemAccount_PL" disableSearch />
    </v-col>
  </v-row>
  <v-row dense>
    <p>Delivery</p>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseInput :label="$t('deliver')" v-model="txtDeliverName" @dblClick="$refs.dialogDeliverName.dialogIsShow = true" readonly>
        <template v-slot:append>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogDeliverName.dialogIsShow = true">mdi-window-restore</v-icon>
            </template>
          </v-tooltip>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="(txtDeliverName = '', txtDeliverPK='')">mdi-eraser</v-icon>
            </template>
          </v-tooltip>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="6">
      <BaseInput :label="$t('sale_rep')" v-model="txtSaleRep" @keyPressEnter="onClick('save')" />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseInput :label="$t('ship_to ')" v-model="txtShipToName" @dblClick="$refs.dialogShipToName.dialogIsShow = true" readonly>
        <template v-slot:append>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogShipToName.dialogIsShow = true">mdi-window-restore</v-icon>
            </template>
          </v-tooltip>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="(txtShipToName = '', txtShipToPK='')">mdi-eraser</v-icon>
            </template>
          </v-tooltip>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="6">
      <BaseInput :label="$t('buy_rep')" v-model="txtBuyRep" @keyPressEnter="onClick('save')" />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseSelect :label="$t('deli_type')" v-model="itemDeliType" :lstData="lstDeliType" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClick('DEST_PORT')" disableSearch />
    </v-col>
    <v-col md="6"></v-col>
  </v-row>
  <v-row dense>
    <p>Payment</p>
  </v-row>
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('p_l')" v-model="txtPLCode" readonly>
        <template v-slot:append>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogPL.dialogIsShow = true">mdi-window-restore</v-icon>
            </template>
          </v-tooltip>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="(txtPLName = '', txtPLCode = '', txtPLPK = 0)">mdi-eraser</v-icon>
            </template>
          </v-tooltip>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="4">
      <BaseInput :label="$t('p_l')" v-model="txtPLName" readonly />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseSelect :label="$t('p_o_type')" v-model="itemPOType" :lstData="lstPOType" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClick('P_O_TYPE')" disableSearch />
    </v-col>
    <v-col md="6">
      <BaseSelect :label="$t('pay_term')" v-model="itemPaymentTerm" :lstData="lstPaymentTerm" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClick('PAY_TERM')" disableSearch />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseSelect :label="$t('price_type')" v-model="itemPriceType" :lstData="lstPriceType" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClick('PRICE_TYPE')" disableSearch />
    </v-col>
    <v-col md="6"></v-col>
  </v-row>
  <v-row dense>
    <v-col md="6">
      <BaseSelect :label="$t('pay_method')" v-model="itemPaymentMethod" :lstData="lstPaymentMethod" item-text="NAME" item-value="CODE" :icon="true" @iconclick="onClick('PAY_METHOD')" disableSearch />
    </v-col>
    <v-col md="6">
      <BaseInput :label="$t('contract_no')" v-model="txtContractNo" @keyPressEnter="onClick('save')" />
    </v-col>
  </v-row>
  <v-row dense>
    <p>Number Format(PO/PR) </p>
  </v-row>
  <v-row dense>
    <v-col md="4">
      <BaseSelect :label="$t('req_qty')" v-model="itemPOReqQty" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('p_o_qty')" v-model="itemPOQTy" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('unit_price')" v-model="itemPOPrice" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="4">
      <BaseSelect :label="$t('item_amount')" v-model="itemPOAmount" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('tax_rate')" v-model="itemTaxRate" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('tax_amount')" v-model="itemTaxAmount" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="4">
      <BaseSelect :label="$t('others_exp')" v-model="itemOthers" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('total_amount')" v-model="itemTotalAmt" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="chkPOAutoCal" />
    </v-col>
  </v-row>
  <v-row dense>
    <p>Number Format(Stock Incoming) </p>
  </v-row>
  <v-row dense>
    <v-col md="4">
      <BaseSelect :label="$t('req_qty')" v-model="itemReqQty" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('take_in')" v-model="itemTakeIn" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('unit_price')" v-model="itemTakeInUP" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="4">
      <BaseSelect :label="$t('amount')" v-model="itemTI_ItemAmt" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('tax_rate')" v-model="itemTI_TaxRate" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('tax_amount')" v-model="itemTI_TaxAmt" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="4">
      <BaseSelect :label="$t('total_amount')" v-model="itemTI_TotalAmt" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseSelect :label="$t('ref_qty')" v-model="itemTI_RefQty" :lstData="lstGeneral" item-text="NAME" item-value="CODE" disableSearch />
    </v-col>
    <v-col md="4">
      <BaseCheckbox :label="$t('auto_cal')" true-value="Y" false-value="N" v-model="chkINAutoCal" />
    </v-col>
  </v-row>

  <dialogChanger ref="dialogChanger" @callBackData="receiveDialogChanger"></dialogChanger>
  <dialogPartner ref="dialogSupplier" @callBackData="receiveDialogSupplier"></dialogPartner>
  <dialogPartner ref="dialogBillTo" @callBackData="receiveDialogBillTo"></dialogPartner>
  <dialogPartner ref="dialogDeliverName" @callBackData="receiveDialogDeliverName"></dialogPartner>
  <dialogPartner ref="dialogShipToName" @callBackData="receiveDialogShipToName"></dialogPartner>
  <dialogCommonLG ref="dialogCommonLG" :txtTypeGrpID="parentCode"></dialogCommonLG>
  <dialogPL ref="dialogPL" @callBackData="receiveDialogPL"></dialogPL>
</v-container>
</template>

<script>
import dialogChanger from "@/components/dialog/EmployeeDialog";
import dialogPartner from "@/components/dialog/PartnerDialog";
import dialogCommonLG from '@/components/dialog/ChangeLogisticCode';
import dialogPL from '@/components/dialog/BusinessPLCenter';

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogChanger,
    dialogPartner,
    dialogCommonLG,
    dialogPL,
  },

  data: () => ({
    parentCode: "LGCM0100",
    itemCurrency: "USD",
    itemDeliType: "",
    itemPOType: "",
    itemPaymentTerm: "",
    itemPriceType: "",
    itemPaymentMethod: "",
    itemPOQTy: "",
    itemPOPrice: "",
    itemPOAmount: "",
    itemTaxRate: "",
    itemTaxAmount: "",
    itemOthers: "",
    itemTotalAmt: "",
    itemPOReqQty: "",
    itemReqQty: "",
    itemTakeIn: "",
    itemTakeInUP: "",
    itemTI_ItemAmt: "",
    itemTI_TaxRate: "",
    itemTI_TaxAmt: "",
    itemTI_TotalAmt: "",
    itemTI_RefQty: "",
    itemAccount_PL: "",
    lstCurrency: [],
    txtMasterPK: null,
    txtStaffPK: null,
    txtStaffName: "",
    txtRemark: "",
    txtSupplierPK: null,
    txtSupplierName: "",
    txtBillToPK: null,
    txtBillToName: "",
    txtNULL01: "",
    txtDeliverPK: null,
    txtDeliverName: "",
    txtSaleRep: "",
    txtShipToPK: null,
    txtShipToName: "",
    txtBuyRep: "",
    lstDeliType: [],
    txtPLPK: null,
    txtPLCode: "",
    txtPLName: "",
    lstPOType: [],
    lstPaymentTerm: [],
    lstPriceType: [],
    txtExRate: "",
    lstPaymentMethod: [],
    txtContractNo: "",
    lstPOQTy: [],
    lstPOPrice: [],
    lstPOAmount: [],
    lstTaxRate: [],
    lstTaxAmount: [],
    lstOthers: [],
    lstTotalAmt: [],
    lstPOReqQty: [],
    lstReqQty: [],
    lstTakeIn: [],
    lstTakeInUP: [],
    lstTI_ItemAmt: [],
    lstTI_TaxRate: [],
    lstTI_TaxAmt: [],
    lstTI_TotalAmt: [],
    chkPOAutoCal: "Y",
    chkINAutoCal: "Y",
    lstTI_RefQty: [],
    lstAccount_PL: [{
        CODE: "Y",
        NAME: "Mandatory"
      },
      {
        CODE: "N",
        NAME: "Not Mandatory"
      },
    ],
    lstGeneral: [{
        CODE: "-2",
        NAME: "###,###,#00",
      },
      {
        CODE: "-1",
        NAME: "###,###,##0",
      },
      {
        CODE: "0",
        NAME: "###,###",
      },
      {
        CODE: "1",
        NAME: "###,###.0",
      },
      {
        CODE: "2",
        NAME: "###,###.00",
      },
      {
        CODE: "3",
        NAME: "###,###.000",
      },
      {
        CODE: "4",
        NAME: "###,###.0000",
      },
      {
        CODE: "5",
        NAME: "###,###.00000",
      },
      {
        CODE: "6",
        NAME: "###,###.000000",
      },
      {
        CODE: "7",
        NAME: "###,###.0000000",
      },
      {
        CODE: "8",
        NAME: "###,###.00000000",
      },
      {
        CODE: "9",
        NAME: "###,###.000000000",
      },
      {
        CODE: "10",
        NAME: "###,###.0000000000",
      },
      {
        CODE: "11",
        NAME: "###,###.00000000000",
      },
      {
        CODE: "12",
        NAME: "###,###.000000000000",
      },
    ],
  }),

  async created() {
    await this.getCommonCode()
  },

  watch: {
    itemCurrency(val) {
      this.loadData()
    }
  },

  mounted() {
    this.loadData()
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrd() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.83;
      }
    },
  },

  methods: {
    async loadData() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_3005010_1_NOCACHE",
        para: [this.itemCurrency]
      };
      const res1 = await this._dsoCall(dso, "select", false);
      if (res1.length > 0) {
        this.itemCurrency = res1[0].CURRENCY
        this.txtMasterPK = res1[0].PK
        this.txtStaffPK = res1[0].CHARGER_PK
        this.txtStaffName = res1[0].FULL_NAME
        this.txtRemark = res1[0].REMARK
        this.txtSupplierPK = res1[0].SUPPLIER_PK
        this.txtSupplierName = res1[0].SUPPLIER_PARTNER_NAME
        this.txtBillToPK = res1[0].BILL_TO_PK
        this.txtBillToName = res1[0].BILLTO_PARTNER_NAME
        this.txtNULL01 = res1[0].PRICE_BY
        this.txtDeliverPK = res1[0].DELIVER_PK
        this.txtDeliverName = res1[0].DELIVER_PARTNER_NAME
        this.txtSaleRep = res1[0].SALE_REP
        this.txtShipToPK = res1[0].SHIP_PK
        this.txtShipToName = res1[0].SHIP_PARTNER_NAME
        this.txtBuyRep = res1[0].BUY_REF
        this.itemDeliType = res1[0].DELI_TYPE
        this.txtPLPK = res1[0].PL
        this.txtPLCode = res1[0].CENTER_ID
        this.txtPLName = res1[0].CENTER_NAME
        this.itemPOType = res1[0].PO_TYPE
        this.itemPaymentTerm = res1[0].PAY_TERM
        this.itemPriceType = res1[0].PRICE_TYPE
        this.txtExRate = res1[0].EX_RATE
        this.itemPaymentMethod = res1[0].PAY_METHOD
        this.txtContractNo = res1[0].CONTRACT_NO
        this.itemPOQTy = res1[0].PO_QTY
        this.itemPOPrice = res1[0].UNIT_PRICE
        this.itemPOAmount = res1[0].PO_AMT
        this.itemTaxRate = res1[0].TAX_RATE
        this.itemTaxAmount = res1[0].TAX_AMT
        this.itemOthers = res1[0].OTHER_EXP
        this.itemTotalAmt = res1[0].TOTAL_AMT
        this.itemPOReqQty = res1[0].PO_QTY2
        this.itemReqQty = res1[0].TI_REQ_QTY
        this.itemTakeIn = res1[0].TI_QTY
        this.itemTakeInUP = res1[0].TI_UP
        this.itemTI_ItemAmt = res1[0].TI_ITEM_AMT
        this.itemTI_TaxRate = res1[0].TI_TAX_RATE
        this.itemTI_TaxAmt = res1[0].TI_TAX_AMT
        this.itemTI_TotalAmt = res1[0].TI_TOTAL_AMT
        this.chkPOAutoCal = res1[0].PO_AUTO_CAL
        this.chkINAutoCal = res1[0].TI_AUTO_CAL
        this.itemTI_RefQty = res1[0].TI_REF_QTY
        this.itemAccount_PL = res1[0].ACCOUNT_YN
      }
    },
    async getCommonCode() {
      const res1 = await this._getCommonCode("LGCM0100", 0)
      this.lstCurrency = res1
      const res2 = await this._getCommonCode("LGPO2002", 0)
      this.lstDeliType = res2
      const res3 = await this._getCommonCode("LGPO2001", 0)
      this.lstPOType = res3
      const res4 = await this._getCommonCode("LGCM0120", 0)
      this.lstPaymentTerm = res4
      const res5 = await this._getCommonCode("LGCM0130", 0)
      this.lstPriceType = res5
      const res6 = await this._getCommonCode("LGCM0110", 0)
      this.lstPaymentMethod = res6
    },
    receiveDialogPL(arr) {
      this.txtPLPK = arr[0].PK
      this.txtPLName = arr[0].PL_NM
      this.txtPLCode = arr[0].PL_CD
    },
    receiveDialogCommonLG(data) {},
    receiveDialogShipToName(data) {
      this.txtShipToName = data.PARTNER_NAME
      this.txtShipToPK = data.PK
    },
    receiveDialogDeliverName(data) {
      this.txtDeliverName = data.PARTNER_NAME
      this.txtDeliverPK = data.PK
    },
    receiveDialogBillTo(data) {
      this.txtBillToName = data.PARTNER_NAME
      this.txtBillToPK = data.PK
    },
    receiveDialogSupplier(data) {
      this.txtSupplierName = data.PARTNER_NAME
      this.txtSupplierPK = data.PK
    },
    receiveDialogChanger(data) {
      this.txtStaffName = data.FULL_NAME
      this.txtStaffPK = data.PK
    },
    async resetMaster() {
      this.txtStaffPK = ''
      this.txtStaffName = ''
      this.txtRemark = ''
      this.txtSupplierPK = ''
      this.txtSupplierName = "";
      this.txtBillToName = "";
      this.txtDeliverPK = "";
      this.txtDeliverName = "";
      this.txtSaleRep = "";
      this.txtShipToPK = "";
      this.txtShipToName = "";
      this.txtBuyRep = "";
      this.itemDeliType = "";
      this.txtPLPK = "";
      this.txtPLCode = "";
      this.txtPLName = "";
      this.itemPOType = "";
      this.itemPaymentTerm = "";
      this.itemPriceType = "";
      this.txtExRate = "";
      this.itemPaymentMethod = "";
      this.txtContractNo = "";
    },
    async saveMaster() {
      const params = ["_rowstatus","CURRENCY", "PK", "CHARGER_PK", "FULL_NAME", "REMARK", "SUPPLIER_PK", "SUPPLIER_PARTNER_NAME", "BILL_TO_PK", "BILLTO_PARTNER_NAME", "PRICE_BY", "DELIVER_PK", "DELIVER_PARTNER_NAME", "SALE_REP", "SHIP_PK", "SHIP_PARTNER_NAME", "BUY_REF", "DELI_TYPE", "PL", "CENTER_ID", "CENTER_NAME", "PO_TYPE", "PAY_TERM", "PRICE_TYPE", "EX_RATE", "PAY_METHOD", "CONTRACT_NO", "PO_QTY", "UNIT_PRICE", "PO_AMT", "TAX_RATE", "TAX_AMT", "OTHER_EXP", "TOTAL_AMT", "PO_QTY2", "TI_REQ_QTY", "TI_QTY", "TI_UP", "TI_ITEM_AMT", "TI_TAX_RATE", "TI_TAX_AMT", "TI_TOTAL_AMT", "PO_AUTO_CAL", "TI_AUTO_CAL", "TI_REF_QTY", "ACCOUNT_YN"]
      const obj = {
        _rowstatus:"u",
        CURRENCY: this.itemCurrency,
        PK: this.txtMasterPK,
        CHARGER_PK: this.txtStaffPK,
        FULL_NAME: this.txtStaffName,
        REMARK: this.txtRemark,
        SUPPLIER_PK: this.txtSupplierPK,
        SUPPLIER_PARTNER_NAME: this.txtSupplierName,
        BILL_TO_PK: this.txtBillToPK,
        BILLTO_PARTNER_NAME: this.txtBillToName,
        PRICE_BY: this.txtNULL01,
        DELIVER_PK: this.txtDeliverPK,
        DELIVER_PARTNER_NAME: this.txtDeliverName,
        SALE_REP: this.txtSaleRep,
        SHIP_PK: this.txtShipToPK,
        SHIP_PARTNER_NAME: this.txtShipToName,
        BUY_REF: this.txtBuyRep,
        DELI_TYPE: this.itemDeliType,
        PL: this.txtPLPK,
        CENTER_ID: this.txtPLCode,
        CENTER_NAME: this.txtPLName,
        PO_TYPE: this.itemPOType,
        PAY_TERM: this.itemPaymentTerm,
        PRICE_TYPE: this.itemPriceType,
        EX_RATE: this.txtExRate,
        PAY_METHOD: this.itemPaymentMethod,
        CONTRACT_NO: this.txtContractNo,
        PO_QTY: this.itemPOQTy,
        UNIT_PRICE: this.itemPOPrice,
        PO_AMT: this.itemPOAmount,
        TAX_RATE: this.itemTaxRate,
        TAX_AMT: this.itemTaxAmount,
        OTHER_EXP: this.itemOthers,
        TOTAL_AMT: this.itemTotalAmt,
        PO_QTY2: this.itemPOReqQty,
        TI_REQ_QTY: this.itemReqQty,
        TI_QTY: this.itemTakeIn,
        TI_UP: this.itemTakeInUP,
        TI_ITEM_AMT: this.itemTI_ItemAmt,
        TI_TAX_RATE: this.itemTI_TaxRate,
        TI_TAX_AMT: this.itemTI_TaxAmt,
        TI_TOTAL_AMT: this.itemTI_TotalAmt,
        PO_AUTO_CAL: this.chkPOAutoCal,
        TI_AUTO_CAL: this.chkINAutoCal,
        TI_REF_QTY: this.itemTI_RefQty,
        ACCOUNT_YN: this.itemAccount_PL,
      }
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_3005010_1_NOCACHE',
        updpro: 'LG_UPD_3005010_1',
        para: [this.itemCurrency],
        elname: params,
        data: obj
      }
      const result = await this._dsoCall(dso, 'update', true)
    },
    onClick(action) {
      switch (action) {
        case "reset":
          this.resetMaster();
          break;
        case "save":
          this.saveMaster();
          break;
        case "DEST_PORT":
          this.parentCode = "LGPO2002"
          this.$refs.dialogCommonLG.dialogIsShow = true
          break;
        case "P_O_TYPE":
          this.parentCode = "LGPO2001"
          this.$refs.dialogCommonLG.dialogIsShow = true
          break;
        case "PAY_TERM":
          this.parentCode = "LGCM0120"
          this.$refs.dialogCommonLG.dialogIsShow = true
          break;
        case "PRICE_TYPE":
          this.parentCode = "LGCM0130"
          this.$refs.dialogCommonLG.dialogIsShow = true
          break;
        case "PAY_METHOD":
          this.parentCode = "LGCM0110"
          this.$refs.dialogCommonLG.dialogIsShow = true
          break;
      }
    },
  },
};
</script>

<style>
</style>
