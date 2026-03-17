<template>
<v-container fluid class="pa-2" v-resize="onResize">
  <v-row dense>
    <v-col offset-md="7" md="2">
      <div class="d-flex justify-center">
        <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing" @onclick="onClick01('confirm')" />
        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onClick01('cancel')" />
        <BaseButton icon_type="none" :btn_text="$t('a_r')" :disabled="isProcessing" @onclick="onClick01('a_r')" />
      </div>
    </v-col>
    <v-col md="2">
      <BaseSelect item-value="CODE" item-text="NAME" :label="$t('report')" :lstData="lstReport" v-model="itemReport" disableSearch />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClick01('report')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="2">
      <BaseSelect item-value="PK" item-text="NAME" :label="$t('company')" :lstData="lstCompany" v-model="modelMaster.TCO_COMPANY_PK" disableSearch />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('changer')" v-model="modelMaster.EMP_ID" @dblClick="$refs.dialogRequester.dialogIsShow = true" readonly>
        <template v-slot:append>
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogRequester.dialogIsShow = true">mdi-window-restore</v-icon>
            </template>
          </v-tooltip>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('changer_name')" v-model="modelMaster.FULL_NAME" readonly></BaseInput>
    </v-col>
    <v-col md="3" align="center">
      <b style="color:red; ">{{this.modelMaster.STATUS}}</b>
    </v-col>
    <v-col md="3">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search1')" />
        <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick01('add')" />
        <BaseButton icon_type="remove" :btn_text="$t('remove')" :disabled="isProcessing" @onclick="onClick01('remove1')" />
        <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('save1')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="12">
      <BaseTabs @tabchanged="onChangeTab" ref="tabs01">
        <BaseTab :name="$t('invoice_info')">
          <v-row dense>
            <v-col md="3">
              <BaseInput :label="$t('customer')" v-model="modelMaster.CUST_PARTNER_ID" @dblClick="$refs.dialogPartner.dialogIsShow = true" readonly>
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogPartner.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('customer_name')" v-model="modelMaster.CUST_PARTNER_NAME" readonly></BaseInput>
            </v-col>
            <v-col md="2">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('tr_ccy')" :lstData="lstTrCcy" v-model="modelMaster.TR_CCY" @iconclick="onChangeCode('tr_ccy')" icon="true" disableSearch />
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('')" v-model="modelMaster.BOOK_CCY_1" readonly></BaseInput>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('tr_amount')" v-model="modelMaster.TR_AMOUNT" number :precision="2"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="3">
              <BaseInput :label="$t('invoice_no')" v-model="modelMaster.CO_INVOICE_NO"></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('contract_no')" v-model="modelMaster.CONTRACT_NO">
              </BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('ex_rate')" v-model="modelMaster.TR_EX_RATE"></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('bk_amount')" v-model="modelMaster.PROPERTY_11"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="3">
              <BaseDatePicker :label="$t('invoice_date')" v-model="modelMaster.CO_INVOICE_DATE" />
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('p_o_no')" v-model="modelMaster.REF_PO_NO"></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('declare_no ')" v-model="modelMaster.EX_DECLARATION"></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('bill_of_lading')" v-model="modelMaster.BILL_OF_LADING"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseInput :label="$t('invoice_remarks')" v-model="modelMaster.INVOICE_MARKS"></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseDatePicker :label="$t('declare_date')" v-model="modelMaster.ED_DATE" />
            </v-col>
            <v-col md="3">
              <BaseDatePicker :label="$t('bl_date')" v-model="modelMaster.BL_DATE" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="1">
              <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('show_cols') : $t('hide_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
            </v-col>
            <v-col class="pt-0" md="2" align="center">
              <b style="color:black; ">Total Qty: {{this.txtTotalQty}}</b>
            </v-col>
            <v-col md="1">
              <BaseCheckbox :label="$t('group_by_item')" true-value="Y" false-value="N" v-model="modelMaster.GRP_ITEM_YN" />
            </v-col>
            <v-col offset-md="1" md="2">
              <BaseInput :label="$t('item_desc')" v-model="modelMaster.PROPERTY_20"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <BaseTabs @tabchanged="onChangeTa2" ref="tabs02">
              <BaseTab :name="$t('detail')">
                <v-row dense>
                  <v-col offset-md="10" md="2">
                    <div class="d-flex justify-center">
                      <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onClick01('search2')" />
                      <!-- <BaseButton icon_type="add" :btn_text="$t('g_deli')" :disabled="isProcessing" @onclick="onClick01('g_deli')" /> -->
                      <BaseButton icon_type="add" :btn_text="$t('gd_req')" :disabled="isProcessing" @onclick="onClick01('gd_req')" />
                      <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('remove')" @onclick="onClick01('remove2')" />
                    </div>
                  </v-col>
                </v-row>
                <v-row dense>
                  <DataGridView column-resizing-mode="widget" ref="grdDetail01" :header="headerGrd01" :auto_load="false" :max_height="heightGrdD" sel_procedure="LG_SEL_5010050_2" upd_procedure="LG_UPD_5010050_2" @cellDblClick="onDbClick01" @row-updated="onRowUpd01" @onCellPrepared="onCellPrepared01" @cellClick="onCellClick01" :filter_paras="filterPara01" :update_paras="updPara01" />
                </v-row>
              </BaseTab>
              <BaseTab :name="$t('group')">
                <v-row dense>
                  <v-col offset-md="11" md="1">
                    <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onClick01('save2')" />
                  </v-col>
                </v-row>
                <v-row dense>
                  <DataGridView column-resizing-mode="widget" ref="grdGroup01" :header="headerGrd02" select_mode="Single" :auto_load="false" :max_height="heightGrdD" sel_procedure="LG_SEL_5010050_3" upd_procedure="LG_UPD_5010050_3" @cellDblClick="onDbClick02" @row-updated="onRowUpd02" @onCellPrepared="onCellPrepared02" @cellClick="onCellClick02" :filter_paras="filterPara02" :update_paras="updPara02" />
                </v-row>
              </BaseTab>
            </BaseTabs>
          </v-row>
        </BaseTab>
        <BaseTab :name="$t('shipment_payment')">
          <v-row dense>
            <v-col md="6" align="left">
              <b style="color:black; "> Shipment Information </b>
            </v-col>
            <v-col md="6" align="left">
              <b style="color:black; "> Payment Information </b>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="3">
              <BaseInput :label="$t('ship_to')" v-model="modelMaster.SHIP_PARTNER_ID" @dblClick="$refs.dialogShipment.dialogIsShow = true" readonly>
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogShipment.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('')" v-model="modelMaster.SHIP_PARTNER_NAME" readonly></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('paid_by')" v-model="modelMaster.PAID_PARTNER_ID" @dblClick="$refs.dialogPayment.dialogIsShow = true" readonly>
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="$refs.dialogPayment.dialogIsShow = true">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('')" v-model="modelMaster.PAID_PARTNER_NAME" readonly></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseInput :label="$t('info_1')" v-model="modelMaster.PARTNER_SHIP_DESC" />
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('info_2')" v-model="modelMaster.PARTNER_PAID_DESC" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('deli_method')" :lstData="lstDeliMethod" v-model="modelMaster.DELI_METHOD" @iconclick="onChangeCode('deli_method')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('l_c_no')" v-model="modelMaster.LC_NO"></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseDatePicker :label="$t('l_c_date')" v-model="modelMaster.LC_DATE" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="3">
              <BaseDatePicker :label="$t('etd_from')" v-model="modelMaster.ETD_FROM" />
            </v-col>
            <v-col md="3">
              <BaseDatePicker :label="$t('etd_to')" v-model="modelMaster.ETD_TO" />
            </v-col>
            <v-col md="3">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('issue_bank')" :lstData="lstIssueBank" v-model="modelMaster.LC_BANK" @iconclick="onChangeCode('issue_bank')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseDatePicker :label="$t('l_c_expiry_date')" v-model="modelMaster.LC_EXPIRY_DATE" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="3">
              <BaseDatePicker :label="$t('eta_from')" v-model="modelMaster.ETA_FROM" />
            </v-col>
            <v-col md="3">
              <BaseDatePicker :label="$t('eta_to')" v-model="modelMaster.ETA_TO" />
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('bank_memo')" v-model="modelMaster.BANK_MEMO" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="3">
              <BaseInput :label="$t('ship_no')" v-model="modelMaster.SHIP_NO"></BaseInput>
            </v-col>
            <v-col md="3">
              <BaseDatePicker :label="$t('ship_date')" v-model="modelMaster.SHIP_DATE" />
            </v-col>
            <v-col md="3">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('payment_method')" :lstData="lstPaymentMethod" v-model="modelMaster.PAYMENT_METHOD" @iconclick="onChangeCode('payment_method')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('bank_account')" v-model="modelMaster.BANK_ACCOUNT"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('packing_type')" :lstData="lstPackingType" v-model="modelMaster.TLG_PA_PACKING_TYPE_PK" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('payment_ccy')" :lstData="lstPaymentCcy" v-model="modelMaster.PAYMENT_CCY" @iconclick="onChangeCode('payment_ccy')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('')" v-model="modelMaster.BOOK_CCY_2" readonly></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('port_of_loading')" :lstData="lstPortofLoading" v-model="modelMaster.DM_PORT" @iconclick="onChangeCode('port_of_loading')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('payment_term')" :lstData="lstPaymentTerm" v-model="modelMaster.PAYMENT_TERM" @iconclick="onChangeCode('payment_term')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('ex_rate')" v-model="modelMaster.PAY_EX_RATE"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('final_destination_port')" :lstData="lstFinalDestinationPort" v-model="modelMaster.OS_PORT" @iconclick="onChangeCode('final_destination_port')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('discount_rate')" :lstData="lstDiscountRate" v-model="modelMaster.DISCOUNT_RATE" @iconclick="onChangeCode('discount_rate')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('disc_amount')" v-model="modelMaster.DISCOUNT_AMT"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="3">
              <BaseSelect item-value="CODE" item-text="NAME" :label="$t('price_type')" :lstData="lstPriceType" v-model="modelMaster.PRICE_TYPE" @iconclick="onChangeCode('price_type')" icon="true" disableSearch />
            </v-col>
            <v-col md="3">
              <BaseInput :label="$t('carrier')" v-model="modelMaster.CARRIER_LOC_NM" @dblClick="onClick02()">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="onClick02()">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('notify')" v-model="modelMaster.NOTIFY_LOC_NM" @dblClick="onClick03()">
                <template v-slot:append>
                  <v-tooltip bottom>
                    <template v-slot:activator="{ on }">
                      <v-icon v-on="on" :color="currentTheme" @click="onClick03()">mdi-window-restore</v-icon>
                    </template>
                  </v-tooltip>
                </template>
              </BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseInput :label="$t('vessel_voyage_flag')" v-model="modelMaster.VESSEL_NO"></BaseInput>
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('info_4')" v-model="modelMaster.PARTNER_NOTIFY_DESC"></BaseInput>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseInput :label="$t('info_3')" v-model="modelMaster.PARTNER_CARRIER_DESC"></BaseInput>
            </v-col>
          </v-row>
        </BaseTab>
        <BaseTab :name="$t('description')">
          <v-row dense>
            <v-col md="12">
              <BaseTextarea rows="2" :label="$t('goods_remark')" v-model="modelMaster.GOODS_MARKS" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <BaseTextarea rows="2" :label="$t('manufacture_remark')" v-model="modelMaster.MANUFACTURE_MARKS" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <BaseTextarea rows="2" :label="$t('lc_marks')" v-model="modelMaster.LC_MARKS" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <BaseTextarea rows="2" :label="$t('packing_marks')" v-model="modelMaster.PACKING_MARKS" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="6">
              <BaseInput :label="$t('carton_number')" v-model="modelMaster.CARTON_NUM"></BaseInput>
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('container_number')" v-model="modelMaster.CONTAINER_NUM"></BaseInput>
            </v-col>
          </v-row>
        </BaseTab>
      </BaseTabs>
    </v-col>
  </v-row>
  <dialogCommonLG ref="refLogisticCode" @callBackData="callBackLogisticCode" />
  <dialogRequester ref="dialogRequester" @callBackData="receiveData01"></dialogRequester>
  <PartnerDialog ref="dialogPartner" @callBackData="receiveData02" />
  <PartnerDialog ref="dialogShipment" @callBackData="receiveData03" />
  <PartnerDialog ref="dialogPayment" @callBackData="receiveData04" />
  <partnerlocdialog ref="dialogCarrier" @returnPartnerLocInfo="receiveData05" />
  <partnerlocdialog ref="dialogNotify" @returnPartnerLocInfo="receiveData06" />
  <AlertDialog ref="alertDialog" ></AlertDialog>
  <confirm-dialog ref="confirmDialog01" @onConfirm="onConfirm01" ></confirm-dialog>
  <confirm-dialog ref="confirmDialog02" @onConfirm="onConfirm02" ></confirm-dialog>
  <confirm-dialog ref="confirmDialog03" @onConfirm="onConfirm03" ></confirm-dialog>
  <confirm-dialog ref="confirmDialog04" @onConfirm="onConfirm04" ></confirm-dialog>
  <PopupExportInvoiceList ref="refPopupExportInvoiceList" @callBackData="onSearch01" :lstCompany="lstCompany" ></PopupExportInvoiceList>
  <PopupExInvoiceGDEntry ref="refPopupExInvoiceGDEntry" @callBackData="receiveData07" :objSend="objSend"></PopupExInvoiceGDEntry>
  <PopupExInvoiceGDReq ref="refPopupExInvoiceGDReq" @callBackData="receiveData08" :objSend="objSend"></PopupExInvoiceGDReq>
</v-container>
</template>

<script>
// import moment from 'moment';
import dialogCommonLG from '@/components/dialog/LogisticCodeDialog';
import dialogRequester from "@/pages/50/30/5030040_6";
import PartnerDialog from "@/components/dialog/PartnerDialog";
import partnerlocdialog from "@/components/dialog/PartnerLocDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PopupExportInvoiceList from "@/components/dialog/PopupExportInvoiceList";
import PopupExInvoiceGDEntry from "@/components/dialog/PopupExInvoiceGDEntry";
import PopupExInvoiceGDReq from "@/components/dialog/PopupExInvoiceGDReq";

export default {
  layout: "default",
  middleware: "user",

  components: {
    PopupExInvoiceGDReq,
    PopupExInvoiceGDEntry,
    PopupExportInvoiceList,
    ConfirmDialog,
    AlertDialog,
    partnerlocdialog,
    PartnerDialog,
    dialogRequester,
    dialogCommonLG
  },

  data: () => ({
    formatNumber1:{
      INV_QTY: 2,
      INV_UNIT_PRICE: 5,
      INV_ITEM_AMOUNT: 2,
      CARTON_QTY: 0,
      NET_WEIGHT: 2,
      GROSS_WEIGHT: 2,
      VOLUME: 2,
    },
    objSend:{
      PARTNER_NAME:"",
      PARTNER_PK:""
    },
    codeName01: "",
    lstPaymentMethod: [],
    lstDiscountRate: [],
    lstPaymentTerm: [],
    lstPaymentCcy: [],
    lstIssueBank: [],
    lstPriceType: [],
    lstFinalDestinationPort: [],
    lstPortofLoading: [],
    lstPackingType: [],
    lstDeliMethod: [],
    lstTrCcy: [],
    lstCompany: [],
    lstReport: [],
    itemReport: "",
    headerGrd02: [],
    headerGrd01: [],
    txtTotalQty: 0,
    isShowHideCols: false,
    modelMaster: {
      _rowstatus: '', PK: '', STATUS: 'NEW', TCO_COMPANY_PK: '', EMP_ID: '', FULL_NAME: '', CUST_PARTNER_ID: '', CUST_PARTNER_NAME: '', TR_CCY: '', TR_AMOUNT: '', CO_INVOICE_NO: '', CONTRACT_NO: '', TR_EX_RATE: '', PROPERTY_11: '', CO_INVOICE_DATE: '', REF_PO_NO: '', EX_DECLARATION: '', BILL_OF_LADING: '', INVOICE_MARKS: '', ED_DATE: '', BL_DATE: '', GRP_ITEM_YN: '', PROPERTY_20: '', SHIP_PARTNER_ID: '', SHIP_PARTNER_NAME: '', PAID_PARTNER_ID: '', PAID_PARTNER_NAME: '', PARTNER_SHIP_DESC: '', PARTNER_PAID_DESC: '', DELI_METHOD: '', LC_NO: '', LC_DATE: '', ETD_FROM: '', ETD_TO: '', LC_BANK: '', LC_EXPIRY_DATE: '', ETA_FROM: '', ETA_TO: '', BANK_MEMO: '', SHIP_NO: '', SHIP_DATE: '', PAYMENT_METHOD: '', BANK_ACCOUNT: '', TLG_PA_PACKING_TYPE_PK: '', PAYMENT_CCY: '', DM_PORT: '', PAYMENT_TERM: '', PAY_EX_RATE: '', OS_PORT: '', DISCOUNT_RATE: '', DISCOUNT_AMT: '', PRICE_TYPE: '', CARRIER_LOC_NM: '', NOTIFY_LOC_NM: '', VESSEL_NO: '', PARTNER_CARRIER_DESC: '', PARTNER_NOTIFY_DESC: '', GOODS_MARKS: '', MANUFACTURE_MARKS: '', LC_MARKS: '', PACKING_MARKS: '', CARTON_NUM: '', CONTAINER_NUM: '', CHARGER_PK: '', PARTNER_CUST_PK: '', PARTNER_SHIP_PK: '', PARTNER_PAID_PK: '', PARTNER_CARRIER_PK: '', PARTNER_NOTIFY_PK: '', ARRAY_CONTRACT_PK: '', ARRAY_SO_PK: '', BOOK_CCY_1: '',BOOK_CCY_2: '',
    },
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    isShowHideCols(val){
      this.initHeader()
    }
  },

  mounted() {
    // this.objSend.PARTNER_PK = this.modelMaster.PARTNER_CUST_PK
    // this.objSend.PARTNER_NAME = this.modelMaster.CUST_PARTNER_NAME
    // this.$refs.refPopupExInvoiceGDReq.dialogIsShow = true
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
    filterPara02() {
      return [this.modelMaster.PK, this.modelMaster.GRP_ITEM_YN]
    },
    updPara02() {
      return ['PK', 'TLG_IE_EX_CO_INV_M_PK', 'SEQ', 'REF_NO', 'TLG_IT_ITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'SPEC01_NM', 'SPEC02_NM', 'SPEC03_NM', 'SPEC04_NM', 'SPEC05_NM', 'ITEM_DESC', 'CUST_ITEM', 'HS_CODE', 'UOM', 'INV_QTY', 'INV_UNIT_PRICE', 'INV_ITEM_AMOUNT', 'C_CARTON_QTY', 'C_PALLET_QTY', 'C_NET_WEIGHT', 'C_GROSS_WEIGHT', 'C_VOLUME_CBM', 'TLG_SA_SALEORDER_D_PK', 'TABLE_PK', 'TABLE_NAME', 'LOT_NO', 'REMARK','TLG_IE_EX_CO_INV_D_GRP_PK']
    },
    filterPara01() {
      return [this.modelMaster.PK]
    },
    updPara01() {
      return ['PK', 'TLG_IE_EX_CO_INV_M_PK', 'SEQ', 'REF_NO', 'TLG_IT_ITEM_PK', 'ITEM_CODE', 'ITEM_NAME', 'SPEC01_NM', 'SPEC02_NM', 'SPEC03_NM', 'SPEC04_NM', 'SPEC05_NM', 'ITEM_DESC', 'CUST_ITEM', 'HS_CODE', 'UOM', 'INV_QTY', 'INV_UNIT_PRICE', 'INV_ITEM_AMOUNT', 'CARTON_QTY', 'PALLET_QTY', 'NET_WEIGHT', 'GROSS_WEIGHT', 'VOLUME', 'TLG_SA_SALEORDER_D_PK', 'TABLE_PK', 'TABLE_NAME', 'SLIP_NO', 'LOT_NO', 'DESCRIPTION', ]
    },
  },

  methods: {
    async openARForm() {
      if(this.modelMaster.STATUS != ""){
        if (this.modelMaster.STATUS == 'APPROVED' || this.modelMaster.STATUS == 'CONFIRMED') {
          if (this.modelMaster.PARTNER_CUST_PK == '') {
            this.showNotification("warning", this.$t("please_select_deli_to_info"), '',3000);
            this.$refs.dialogPartner.dialogIsShow = true
          }
          else {
            // AC_PRO_5010050_DESC_AR
            const dso = {
              type: 'process',
              updpro: 'AC_PRO_5010050_DESC_AR',
              para: [this.modelMaster.PK, this.modelMaster.INVOICE_MARKS],
            }
            const result = await this._dsoCall(dso, 'process', false)
            if(result){
              // epex00030_V2.aspx line 766
              // tạm thời ngưng xử lý popup 21.06.2023
            }
          }
        }
      }
    },
    onClick03() {
      if (this.modelMaster.PARTNER_PAID_PK == "" || this.modelMaster.PARTNER_PAID_PK == null || this.modelMaster.PARTNER_PAID_PK == undefined) {
        this.showNotification("warning", this.$t("please_choose_pair_by"), '', 3000);
        return
      }
      this.$refs.dialogNotify.partnerPK = this.modelMaster.PARTNER_PAID_PK
      this.$refs.dialogNotify.txtPartnerID = this.modelMaster.PAID_PARTNER_ID
      this.$refs.dialogNotify.txtPartnerName = this.modelMaster.PAID_PARTNER_NAME
      this.$refs.dialogNotify.dialogIsShow = true
    },
    onClick02() {
      if (this.modelMaster.PARTNER_SHIP_PK == "" || this.modelMaster.PARTNER_SHIP_PK == null || this.modelMaster.PARTNER_SHIP_PK == undefined) {
        this.showNotification("warning", this.$t("please_choose_ship_to"), '', 3000);
        return
      }
      this.$refs.dialogCarrier.partnerPK = this.modelMaster.PARTNER_SHIP_PK
      this.$refs.dialogCarrier.txtPartnerID = this.modelMaster.SHIP_PARTNER_ID
      this.$refs.dialogCarrier.txtPartnerName = this.modelMaster.SHIP_PARTNER_NAME
      this.$refs.dialogCarrier.dialogIsShow = true
    },

    receiveData08(data) {
      if (data.length > 0) {
        const obj = data[data.length - 1]
        if (obj) {
          this.modelMaster.ETD_FROM = obj.ETD
          this.modelMaster.ETD_TO = obj.ETD
          this.modelMaster.ETA_FROM = obj.ETA
          this.modelMaster.ETA_TO = obj.ETA
          this.modelMaster.DM_PORT = obj.EX_PORT
          this.modelMaster.OS_PORT = obj.DES_PORT
          this.modelMaster.PRICE_TYPE = obj.PRICE_TYPE
          this.modelMaster.PAYMENT_METHOD = obj.PAYMENT_FORM
          this.modelMaster.PAYMENT_CCY = obj.PAYMENT_CCY
          this.modelMaster.PAYMENT_TERM = obj.PAYMENT_TERM
        }
        data.forEach(ee1 => {
          this.$refs.grdDetail01.addRowStruct({
            PK: Math.random() * 1000,
            SEQ: data.length - 1,
            TLG_IE_EX_CO_INV_M_PK: this.modelMaster.PK,
            REF_NO: ee1.REF_NO,
            TLG_IT_ITEM_PK: ee1.REQ_ITEM_PK,
            ITEM_CODE: ee1.ITEM_CODE,
            ITEM_NAME: ee1.ITEM_NAME,
            SPEC01_NM: "",
            SPEC02_NM: "",
            SPEC03_NM: "",
            SPEC04_NM: "",
            SPEC05_NM: "",
            ITEM_DESC: ee1.PARTNER_ITEM_NAME,
            CUST_ITEM: ee1.VIRTUAL_CODE,
            HS_CODE: "",
            UOM: ee1.REQ_UOM,
            INV_QTY: ee1.REQ_QTY,
            INV_UNIT_PRICE: ee1.UNIT_PRICE,
            INV_ITEM_AMOUNT: ee1.ITEM_AMOUNT,
            CARTON_QTY: "",
            PALLET_QTY: "",
            NET_WEIGHT: "",
            GROSS_WEIGHT: "",
            VOLUME: "",
            TLG_SA_SALEORDER_D_PK: ee1.TLG_SA_SALEORDER_D_PK,
            TABLE_PK: ee1.TLG_GD_REQ_D_PK,
            TABLE_NAME: 'TLG_GD_REQ_D',
            SLIP_NO: "",
            LOT_NO: ee1.LOT_NO,
            DESCRIPTION: "",
            CO_INVOICE_NO: "",
          });
        });
      }
    },
    receiveData07(data) {
      if (data.length > 0) {
        const obj = data[data.length - 1]
        if (obj) {
          this.modelMaster.ETD_FROM = obj.ETD
          this.modelMaster.ETD_TO = obj.ETD
          this.modelMaster.ETA_FROM = obj.ETA
          this.modelMaster.ETA_TO = obj.ETA
          this.modelMaster.DM_PORT = obj.EX_PORT
          this.modelMaster.OS_PORT = obj.DES_PORT
          this.modelMaster.PRICE_TYPE = obj.PRICE_TYPE
          this.modelMaster.PAYMENT_METHOD = obj.PAYMENT_FORM
          this.modelMaster.PAYMENT_CCY = obj.PAYMENT_CCY
          this.modelMaster.PAYMENT_TERM = obj.PAYMENT_TERM
        }
        data.forEach(ee1 => {
          this.$refs.grdDetail01.addRowStruct({
            PK: Math.random() * 1000,
            SEQ: data.length - 1,
            TLG_IE_EX_CO_INV_M_PK: this.modelMaster.PK,
            REF_NO: ee1.REF_NO,
            TLG_IT_ITEM_PK: ee1.REQ_ITEM_PK,
            ITEM_CODE: ee1.ITEM_CODE,
            ITEM_NAME: ee1.ITEM_NAME,
            SPEC01_NM: "",
            SPEC02_NM: "",
            SPEC03_NM: "",
            SPEC04_NM: "",
            SPEC05_NM: "",
            ITEM_DESC: ee1.PARTNER_ITEM_NAME,
            CUST_ITEM: ee1.VIRTUAL_CODE,
            HS_CODE: "",
            UOM: ee1.REQ_UOM,
            INV_QTY: ee1.REQ_QTY,
            INV_UNIT_PRICE: ee1.UNIT_PRICE,
            INV_ITEM_AMOUNT: ee1.ITEM_AMOUNT,
            CARTON_QTY: "",
            PALLET_QTY: "",
            NET_WEIGHT: "",
            GROSS_WEIGHT: "",
            VOLUME: "",
            TLG_SA_SALEORDER_D_PK: ee1.TLG_SA_SALEORDER_D_PK,
            TABLE_PK: ee1.TLG_GD_OUTGO_D_PK,
            TABLE_NAME: 'TLG_GD_OUTGO_D',
            SLIP_NO: "",
            LOT_NO: ee1.LOT_NO,
            DESCRIPTION: "",
            CO_INVOICE_NO: "",
          });
        });
      }

    },
    receiveData06(data) {
      this.modelMaster.PARTNER_NOTIFY_PK = data.PK;
      this.modelMaster.NOTIFY_LOC_NM = data.LOC_NM;
    },
    receiveData05(data) {
      this.modelMaster.PARTNER_CARRIER_PK = data.PK;
      this.modelMaster.CARRIER_LOC_NM = data.LOC_NM;
    },
    receiveData04(data) {
      this.modelMaster.PAID_PARTNER_ID = data.PARTNER_ID;
      this.modelMaster.PAID_PARTNER_NAME = data.PARTNER_NAME;
      this.modelMaster.PARTNER_PAID_PK = data.PK;
    },
    receiveData03(data) {
      this.modelMaster.SHIP_PARTNER_ID = data.PARTNER_ID;
      this.modelMaster.SHIP_PARTNER_NAME = data.PARTNER_NAME;
      this.modelMaster.PARTNER_SHIP_PK = data.PK;
    },
    receiveData02(data) {
      this.modelMaster.CUST_PARTNER_ID = data.PARTNER_ID;
      this.modelMaster.CUST_PARTNER_NAME = data.PARTNER_NAME;
      this.modelMaster.PARTNER_CUST_PK = data.PK;
    },
    receiveData01(data) {
      this.modelMaster.EMP_ID = data[0].EMP_ID;
      this.modelMaster.FULL_NAME = data[0].FULL_NAME;
      this.modelMaster.CHARGER_PK = data[0].PK;
    },
    onChangeCode(code) {
      this.codeName01 = code
      switch (code) {
        case 'tr_ccy':
          this.$refs.refLogisticCode.gw_GroupCode = "LGCM0100"
          break;
        case 'deli_method':
          this.$refs.refLogisticCode.gw_GroupCode = "LGCM0250"
          break;
        case 'issue_bank':
          this.$refs.refLogisticCode.gw_GroupCode = "IEBS0010"
          break;
        case 'payment_method':
          this.$refs.refLogisticCode.gw_GroupCode = "LGCM0110"
          break;
        case 'payment_ccy':
          this.$refs.refLogisticCode.gw_GroupCode = "LGCM0100"
          break;
        case 'port_of_loading':
          this.$refs.refLogisticCode.gw_GroupCode = "IEBS0020"
          break;
        case 'payment_term':
          this.$refs.refLogisticCode.gw_GroupCode = "LGCM0120"
          break;
        case 'final_destination_port':
          this.$refs.refLogisticCode.gw_GroupCode = "IEBS0021"
          break;
        case 'discount_rate':
          this.$refs.refLogisticCode.gw_GroupCode = "LGCM0150"
          break;
        case 'price_type':
          this.$refs.refLogisticCode.gw_GroupCode = "LGCM0130"
          break;
        default:
          break;
      }
      this.$refs.refLogisticCode.dialogIsShow = true
    },
    onCellClick02(data) {},
    onCellPrepared02(data) {},
    onRowUpd02(data) {},
    onDbClick02(data) {},

    onCellClick01(data) {},
    onCellPrepared01(data) {},
    calculateTotalQty() {
      let arr01 = this.$refs.grdDetail01.getDataSource()
      if(arr01.length>0){
        let qty01 = 0
        arr01.forEach(ee1 => {
          qty01 += ee1.INV_QTY?parseInt(ee1.INV_QTY):0
        });
        this.txtTotalQty = qty01.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, })
      }
    },
    onRowUpd01(row) {
      let obj = row.data
      if(obj.TLG_IE_EX_CO_INV_M_PK!=""){
        // formatNumber1
        obj.INV_QTY = parseFloat(obj.INV_QTY?obj.INV_QTY:0).toFixed(this.formatNumber1.INV_QTY)
        obj.INV_UNIT_PRICE = parseFloat(obj.INV_UNIT_PRICE?obj.INV_UNIT_PRICE:0).toFixed(this.formatNumber1.INV_UNIT_PRICE)
        obj.INV_ITEM_AMOUNT = parseFloat(obj.INV_QTY) * parseFloat(obj.INV_UNIT_PRICE)
        obj.INV_ITEM_AMOUNT = parseFloat(obj.INV_ITEM_AMOUNT?obj.INV_ITEM_AMOUNT:0).toFixed(this.formatNumber1.INV_ITEM_AMOUNT)
        obj.CARTON_QTY = parseFloat(obj.CARTON_QTY?obj.CARTON_QTY:0).toFixed(this.formatNumber1.CARTON_QTY)
        obj.NET_WEIGHT = parseFloat(obj.NET_WEIGHT?obj.NET_WEIGHT:0).toFixed(this.formatNumber1.NET_WEIGHT)
        obj.GROSS_WEIGHT = parseFloat(obj.GROSS_WEIGHT?obj.GROSS_WEIGHT:0).toFixed(this.formatNumber1.GROSS_WEIGHT)
        obj.VOLUME = parseFloat(obj.VOLUME?obj.VOLUME:0).toFixed(this.formatNumber1.VOLUME)
      }
      this.calculateTotalQty()
    },
    onDbClick01(data) {},

    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      this.initHeader();
    },
    onChangeTa2(data) {},
    onChangeTab(data) {},

    async callBackLogisticCode(data) {
      switch (this.codeName01) {
        case 'tr_ccy':
          const res3 = await this._getCommonCode('LGCM0100')
          if (res3) {
            this.lstTrCcy = res3
            this.lstPaymentCcy = res3
            this.modelMaster.TR_CCY = data[0].CODE
          }
          break;
        case 'deli_method':
          const res4 = await this._getCommonCode('LGCM0250')
          if (res4) {
            this.lstDeliMethod = res4
            this.modelMaster.DELI_METHOD = data[0].CODE
          }
          break;
        case 'issue_bank':
          const res9 = await this._getCommonCode('IEBS0010')
          if (res9) {
            this.lstIssueBank = res9
            this.modelMaster.LC_BANK = data[0].CODE
          }
          break;
        case 'payment_method':
          const res10 = await this._getCommonCode('LGCM0110')
          if (res10) {
            this.lstPaymentMethod = res10
            this.modelMaster.PAYMENT_METHOD = data[0].CODE
          }
          break;
        case 'payment_ccy':
          const res13 = await this._getCommonCode('LGCM0100')
          if (res13) {
            this.lstTrCcy = res13
            this.lstPaymentCcy = res13
            this.modelMaster.PAYMENT_CCY = data[0].CODE
          }
          break;
        case 'port_of_loading':
          const res6 = await this._getCommonCode('IEBS0020')
          if (res6) {
            this.lstPortofLoading = res6
            this.modelMaster.DM_PORT = data[0].CODE
          }
          break;
        case 'payment_term':
          const res11 = await this._getCommonCode('LGCM0120')
          if (res11) {
            this.lstPaymentTerm = res11
            this.modelMaster.PAYMENT_TERM = data[0].CODE
          }
          break;
        case 'final_destination_port':
          const res7 = await this._getCommonCode('IEBS0021')
          if (res7) {
            this.lstFinalDestinationPort = res7
            this.modelMaster.OS_PORT = data[0].CODE
          }
          break;
        case 'discount_rate':
          const res12 = await this._getCommonCode('LGCM0150')
          if (res12) {
            this.lstDiscountRate = res12
            this.modelMaster.DISCOUNT_RATE = data[0].CODE
          }
          break;
        case 'price_type':
          const res8 = await this._getCommonCode('LGCM0130')
          if (res8) {
            this.lstPriceType = res8
            this.modelMaster.PRICE_TYPE = data[0].CODE
          }
          break;
        default:
          break;
      }
    },

    // onClickCell(cell) {
    //   this.itemCell = cell.data;
    // },
    // onDblClickCell(row) {
    //   let _data = [row.data];
    //   this.$emit("callBackData", _data);
    //   this.dialogIsShow = false;
    // },
    onAddNewMaster(){
      this.modelMaster = {
        _rowstatus: '', PK: '', STATUS: 'NEW', TCO_COMPANY_PK: '', EMP_ID: '', FULL_NAME: '', CUST_PARTNER_ID: '', CUST_PARTNER_NAME: '', TR_CCY: '', TR_AMOUNT: '', CO_INVOICE_NO: '', CONTRACT_NO: '', TR_EX_RATE: '', PROPERTY_11: '', CO_INVOICE_DATE: '', REF_PO_NO: '', EX_DECLARATION: '', BILL_OF_LADING: '', INVOICE_MARKS: '', ED_DATE: '', BL_DATE: '', GRP_ITEM_YN: '', PROPERTY_20: '', SHIP_PARTNER_ID: '', SHIP_PARTNER_NAME: '', PAID_PARTNER_ID: '', PAID_PARTNER_NAME: '', PARTNER_SHIP_DESC: '', PARTNER_PAID_DESC: '', DELI_METHOD: '', LC_NO: '', LC_DATE: '', ETD_FROM: '', ETD_TO: '', LC_BANK: '', LC_EXPIRY_DATE: '', ETA_FROM: '', ETA_TO: '', BANK_MEMO: '', SHIP_NO: '', SHIP_DATE: '', PAYMENT_METHOD: '', BANK_ACCOUNT: '', TLG_PA_PACKING_TYPE_PK: '', PAYMENT_CCY: '', DM_PORT: '', PAYMENT_TERM: '', PAY_EX_RATE: '', OS_PORT: '', DISCOUNT_RATE: '', DISCOUNT_AMT: '', PRICE_TYPE: '', CARRIER_LOC_NM: '', NOTIFY_LOC_NM: '', VESSEL_NO: '', PARTNER_CARRIER_DESC: '', PARTNER_NOTIFY_DESC: '', GOODS_MARKS: '', MANUFACTURE_MARKS: '', LC_MARKS: '', PACKING_MARKS: '', CARTON_NUM: '', CONTAINER_NUM: '', CHARGER_PK: '', PARTNER_CUST_PK: '', PARTNER_SHIP_PK: '', PARTNER_PAID_PK: '', PARTNER_CARRIER_PK: '', PARTNER_NOTIFY_PK: '', 
      }
      this.modelMaster._rowstatus = 'i'
      this.modelMaster.EMP_ID = this.user.EMP_ID
      this.modelMaster.FULL_NAME = this.user.USER_NAME
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK
      this.modelMaster.CO_INVOICE_NO = '<< New Invoice >>'
      this.$refs.grdDetail01.Clear()
      this.$refs.grdGroup01.Clear()
    },
    async onSearch01(data) {
      this.modelMaster.PK = data.PK
      this.modelMaster._rowstatus = ""
      this.onSaveMaster('select')
    },
    async onSaveMaster(action) {
      switch (action) {
        case 'select':
          this.modelMaster._rowstatus = ''
          break;
        case 'insert':
          this.modelMaster._rowstatus = 'i'
          break;
        case 'update':
          if(this.modelMaster.PK ==""||this.modelMaster.PK ==null||this.modelMaster.PK ==undefined)this.modelMaster._rowstatus = 'i'
          else this.modelMaster._rowstatus = 'u'
          break;
        case 'delete':
          this.modelMaster._rowstatus = 'd'
          break;
      
        default:
          this.modelMaster._rowstatus = ""
          break;
      }
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_5010050_1',
        updpro: 'LG_UPD_5010050_1',
        para: [this.modelMaster.PK],
        elname: ['_rowstatus', 'PK', 'TCO_COMPANY_PK', 'STATUS', 'CHARGER_PK', 'EMP_ID', 'FULL_NAME', 'CO_INVOICE_NO', 'CO_INVOICE_DATE', 'ARRAY_CONTRACT_PK', 'CONTRACT_NO', 'ARRAY_SO_PK', 'REF_PO_NO', 'TR_CCY', 'BOOK_CCY_1', 'TR_EX_RATE', 'TR_AMOUNT', 'PARTNER_CUST_PK', 'CUST_PARTNER_ID', 'CUST_PARTNER_NAME', 'PARTNER_SHIP_PK', 'SHIP_PARTNER_ID', 'SHIP_PARTNER_NAME', 'PARTNER_SHIP_DESC', 'PARTNER_PAID_PK', 'PAID_PARTNER_ID', 'PAID_PARTNER_NAME', 'PARTNER_PAID_DESC', 'SHIP_NO', 'SHIP_DATE', 'PARTNER_CARRIER_PK', 'CARRIER_LOC_NM', 'PARTNER_CARRIER_DESC', 'PARTNER_NOTIFY_PK', 'NOTIFY_LOC_NM', 'PARTNER_NOTIFY_DESC', 'DELI_METHOD', 'ETD_FROM', 'ETD_TO', 'ETA_FROM', 'ETA_TO', 'DM_PORT', 'OS_PORT', 'PRICE_TYPE', 'LC_NO', 'LC_DATE', 'LC_BANK', 'LC_EXPIRY_DATE', 'PAYMENT_METHOD', 'PAYMENT_CCY', 'BOOK_CCY_2', 'PAY_EX_RATE', 'PAYMENT_TERM', 'DISCOUNT_RATE', 'DISCOUNT_AMT', 'BANK_ACCOUNT', 'GOODS_MARKS', 'MANUFACTURE_MARKS', 'LC_MARKS', 'PACKING_MARKS', 'CARTON_NUM', 'CONTAINER_NUM', 'INVOICE_MARKS', 'BANK_MEMO', 'TLG_PA_PACKING_TYPE_PK', 'EX_DECLARATION', 'BILL_OF_LADING', 'ED_DATE', 'BL_DATE', 'VESSEL_NO', 'GRP_ITEM_YN',],
        data: this.modelMaster
      }
      let result = await this._dsoCall(dso, action, true)
      if(result){
        this.modelMaster = {...result}
        switch (action) {
          case 'select':
            this.$refs.grdDetail01.loadData()
            this.$refs.grdGroup01.loadData()
            setTimeout(() => {
              this.calculateTotalQty()
            }, 1000);
            break;
          case 'delete':
            this.$refs.grdDetail01.Clear()
            this.$refs.grdGroup01.Clear()
            break;
          case 'insert':
          case 'update':
            if (this.modelMaster.PK != "" && this.modelMaster.PK != null && this.modelMaster.PK != undefined) {
              let arr02 = this.$refs.grdDetail01.getDataSource()
              if (arr02.length > 0) {
                this.$refs.grdDetail01.setValueColumn("TLG_IE_EX_CO_INV_M_PK", this.modelMaster.PK)
                this.$refs.grdDetail01.saveData()
              }
              let arr03 = this.$refs.grdGroup01.getDataSource()
              if (arr03.length > 0) {
                this.$refs.grdGroup01.setValueColumn("TLG_IE_EX_CO_INV_M_PK", this.modelMaster.PK)
                this.$refs.grdGroup01.saveData()
              }
            }
            break;
          default:
            if (this.modelMaster.PK != "" && this.modelMaster.PK != null && this.modelMaster.PK != undefined) {
              this.$refs.grdDetail01.loadData()
              this.$refs.grdGroup01.loadData()
            }
            break;
        }
        // if (action == 'select') {
        //   this.$refs.grdDetail01.loadData()
        //   this.$refs.grdGroup01.loadData()
        //   setTimeout(() => {
        //     this.calculateTotalQty()
        //   }, 1000);
        // }
        // if(action == 'delete'){
        //   this.$refs.grdDetail01.Clear()
        //   this.$refs.grdGroup01.Clear()
        // }
        // if(action == 'update' || action == 'insert'){
        //   if(this.modelMaster.PK != ""||this.modelMaster.PK != null||this.modelMaster.PK != undefined){
        //     let arr02 = this.$refs.grdDetail01.getDataSource()
        //     if (arr02.length > 0) {
        //       this.$refs.grdDetail01.setValueColumn("TLG_IE_EX_CO_INV_M_PK", this.modelMaster.PK)
        //       this.$refs.grdDetail01.saveData()
        //     }
        //     let arr03 = this.$refs.grdGroup01.getDataSource()
        //     if (arr03.length > 0) {
        //       this.$refs.grdGroup01.setValueColumn("TLG_IE_EX_CO_INV_M_PK", this.modelMaster.PK)
        //       this.$refs.grdGroup01.saveData()
        //     }
        //   }
        // }
      }
    },
    async onConfirm04() {
      // LG_PRO_5010050_3
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5010050_3',
        para: [this.modelMaster.PK],
      }
      const result = await this._dsoCall(dso, 'process', false)
      if(result){
        let obj = {PK: this.modelMaster.PK}
        this.onSearch01(obj)
      }
    },
    async onConfirm03() {
      // LG_PRO_5010050_2
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5010050_2',
        para: [this.modelMaster.PK],
      }
      const result = await this._dsoCall(dso, 'process', false)
      if(result){
        let obj = {PK: this.modelMaster.PK}
        this.onSearch01(obj)
      }
    },
    onConfirm02() {
      this.modelMaster._rowstatus = 'd'
      this.onSaveMaster('delete')
    },
    onConfirm01() {
      let arr = this.$refs.getDataSource()
      arr.forEach(ee1 => {
        ee1._rowstatus = 'd'
      });
      this.$refs.grdDetail01.saveData()
    },
    onRemoveMaster() {
      if (this.modelMaster.STATUS == "CONFIRMED" || this.modelMaster.STATUS == "APPROVED"){
        this.showNotification("warning", this.$t("This_invoice_is_" + this.modelMaster.STATUS + "_you_can_not_delete"), '',3000);
        return
      }
      if(this.$refs.grdDetail01.getDataSource().length > 0){
        this.$refs.confirmDialog01.showConfirm(this.$t("Do_you_want_to_delete_this_Item?"));
      }
      this.$refs.confirmDialog02.showConfirm(this.$t("Do_you_want_to_delete_this_Invoice?"));
    },
    async onReport01() {
      let report = ""
      let nameRPT01 = this.lstReport.filter(item => item.CODE == this.itemReport)
      switch (this.itemReport) {
        case 'rpt_5010050_01_OTM':
          // this.modelMaster.PK
          report = this.itemReport;
          try {
            this._ExcelSaveAs(
              await this.$axios.$get("/dso/makereport", {
                
                responseType: "blob",
                params: {
                  template: "report/50/10/" + report + ".xlsx",
                  excel: JSON.stringify([{
                    sheet: 1,
                    insertRange: [
                      // { range: "B3:I7", proc: "LG_RPT_5010050_80_ZF_1", params: [this.modelMaster.PK, this.modelMaster.TCO_COMPANY_PK], },
                      // { range: "B34:F36", proc: "LG_RPT_5010050_AUTOLIV_1", params: [this.modelMaster.PK ], dateColumns: ["CO_INVOICE_DATE","ETD_FROM"] },
                      { range: "B34:F111", proc: "LG_RPT_5010050_AUTOLIV_1", params: [this.modelMaster.PK ], dateColumns: ["CO_INVOICE_DATE","ETD_FROM"] },
                      // { range: "K3:W6", proc: "LG_RPT_5010050_AUTOLIV_1", params: [this.modelMaster.PK], dateColumns: ["CO_INVOICE_DATE","ETD_FROM"] },
                      // { range: "B109:F111", proc: "LG_RPT_5010050_AUTOLIV_1", params: [this.modelMaster.PK ], dateColumns: ["CO_INVOICE_DATE","ETD_FROM"] },
                      // { range: "K79:W79", proc: "LG_RPT_5010050_AUTOLIV_1", params: [this.modelMaster.PK], dateColumns: ["CO_INVOICE_DATE","ETD_FROM"] },
                      // { range: "O27:W35", proc: "LG_RPT_5010050_AUTOLIV_2", params: [this.modelMaster.PK], },
                      // { range: "F43:S50", proc: "LG_RPT_5010050_AUTOLIV_2", params: [this.modelMaster.PK], },
                      // { range: "J52:S52", proc: "LG_RPT_5010050_AUTOLIV_3", params: [this.modelMaster.PK], },
                    ],
                    // insertRows: [{ startRow: 13, proc: proc, params: [this.modelMaster.PK], },],
                  },]),
                  convert: 'xlsx',
                },
              }),
                nameRPT01[0].NAME +"_"+ this.modelMaster.CO_INVOICE_NO + "." + 'xlsx'
                // moment(new Date()).format("DD-MM-YYYY_HH-mm-ss")
            );
          } catch (e) {
            this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
          }
          break;
        case 'rpt_5010050_02_OTM':
          
          break;
        case 'rpt_5010050_03_OTM':
          
          break;
        case 'rpt_5010050_04_OTM':
          
          break;
        case 'rpt_5010050_05_OTM':
          
          break;
        case 'rpt_5010050_06_OTM':
          
          break;
        case 'rpt_5010050_07_OTM':
          
          break;
      
        default:
          break;
      }
    },
    onClick01(action) {
      switch (action) {
        case "report":
          this.onReport01()
          break;
        case "gd_req":
          this.objSend.PARTNER_PK = this.modelMaster.PARTNER_CUST_PK
          this.objSend.PARTNER_NAME = this.modelMaster.CUST_PARTNER_NAME
          this.$refs.refPopupExInvoiceGDReq.dialogIsShow = true
          break;
        case "g_deli":
          this.objSend.PARTNER_PK = this.modelMaster.PARTNER_CUST_PK
          this.objSend.PARTNER_NAME = this.modelMaster.CUST_PARTNER_NAME
          this.$refs.refPopupExInvoiceGDEntry.dialogIsShow = true
          break;
        case "a_r":
          this.openARForm()
          break;
        case "cancel":
          this.$refs.confirmDialog04.showConfirm(this.$t("Do_you_want_to_cancel_this_Invoice?"));
          break;
        case "confirm":
          this.$refs.confirmDialog03.showConfirm(this.$t("Do_you_want_to_confirm_this_Invoice?"));
          break;
        case "search1":
          this.$refs.refPopupExportInvoiceList.dialogIsShow = true
          break;
        case "add":
          this.onAddNewMaster()
          break;
        case "remove1":
          this.onRemoveMaster()
          break;
        case "save1":
          this.checkValidation()
          break;
        case "save2":
          this.$refs.grdGroup01.saveData()
          break;
      }
    },
    async checkValidation() {
      if(this.modelMaster.PARTNER_CUST_PK ==""||this.modelMaster.PARTNER_CUST_PK ==null||this.modelMaster.PARTNER_CUST_PK ==undefined){
        this.showNotification("warning", this.$t("please_choose_customer"), '',3000);
        return
      }
      if(this.modelMaster.CO_INVOICE_DATE ==""){
        this.showNotification("warning", this.$t("please_choose_invoice_date"), '',3000);
        return
      }
      this.onSaveMaster('update')
    },
    async getDataList() {
      const dso1 = {
        type: "list",
        selpro: "LG_SEL_5010050_RPT",
        para: ['LGCM0050', 'epex00030']
      };
      const res01 = await this._dsoCall(dso1, "select", false);
      if (res01) {
        this.lstReport = res01
      }
      const dso2 = {
        type: "list",
        selpro: "LG_SYS_GET_COMPANY_V3",
        para: [this.user.PK]
      };
      const res2 = await this._dsoCall(dso2, "select", false);
      if (res2) {
        this.lstCompany = res2
        this.modelMaster.TCO_COMPANY_PK = 22134
      }
      const res3 = await this._getCommonCode('LGCM0100')
      if (res3) {
        this.lstTrCcy = res3
        this.lstPaymentCcy = res3
      }
      const res4 = await this._getCommonCode('LGCM0250')
      if (res4) {
        this.lstDeliMethod = res4
      }
      const dso5 = {
        type: "list",
        selpro: "LG_SYS_GET_COMPANY_V3",
        para: [this.user.PK]
      };
      const res5 = await this._dsoCall(dso5, "select", false);
      if (res5) {
        this.lstPackingType = res5
      }
      const res6 = await this._getCommonCode('IEBS0020')
      if (res6) {
        this.lstPortofLoading = res6
      }
      const res7 = await this._getCommonCode('IEBS0021')
      if (res7) {
        this.lstFinalDestinationPort = res7
      }
      const res8 = await this._getCommonCode('LGCM0130')
      if (res8) {
        this.lstPriceType = res8
      }
      const res9 = await this._getCommonCode('IEBS0010')
      if (res9) {
        this.lstIssueBank = res9
      }
      const res10 = await this._getCommonCode('LGCM0110')
      if (res10) {
        this.lstPaymentMethod = res10
      }
      const res11 = await this._getCommonCode('LGCM0120')
      if (res11) {
        this.lstPaymentTerm = res11
      }
      const res12 = await this._getCommonCode('LGCM0150')
      if (res12) {
        this.lstDiscountRate = res12
      }
    },
    refreshHeaderGrid01() {
      
    },
    initHeader() {
      // this.refreshHeaderGrid01()
      // PK, TLG_IE_EX_CO_INV_M_PK, SEQ, REF_NO, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, SPEC01_NM, SPEC02_NM, SPEC03_NM, SPEC04_NM, SPEC05_NM, ITEM_DESC, CUST_ITEM, HS_CODE, UOM, INV_QTY, INV_UNIT_PRICE, INV_ITEM_AMOUNT, CARTON_QTY, PALLET_QTY, NET_WEIGHT, GROSS_WEIGHT, VOLUME, TLG_SA_SALEORDER_D_PK, TABLE_PK, TABLE_NAME, SLIP_NO, LOT_NO, DESCRIPTION, CO_INVOICE_NO
      this.headerGrd01 = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "TLG_IE_EX_CO_INV_M_PK", caption: this.$t("tlg_ie_ex_co_inv_m_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: true, visible: true, },
        { dataField: "REF_NO", caption: this.$t("ref_no"), width: 120, allowEditing: true, visible: true, },
        { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, visible: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, visible: true, },
        { dataField: "SPEC01_NM", caption: this.$t("spec01_nm"), width: 120, allowEditing: true, visible: this.isShowHideCols, },
        { dataField: "SPEC02_NM", caption: this.$t("spec02_nm"), width: 120, allowEditing: true, visible: this.isShowHideCols, },
        { dataField: "SPEC03_NM", caption: this.$t("spec03_nm"), width: 120, allowEditing: true, visible: this.isShowHideCols, },
        { dataField: "SPEC04_NM", caption: this.$t("spec04_nm"), width: 120, allowEditing: true, visible: this.isShowHideCols, },
        { dataField: "SPEC05_NM", caption: this.$t("spec05_nm"), width: 120, allowEditing: true, visible: this.isShowHideCols, },
        { dataField: "ITEM_DESC", caption: this.$t("item_desc"), width: 120, allowEditing: true, visible: true, },
        { dataField: "CUST_ITEM", caption: this.$t("cust_item"), width: 120, allowEditing: true, visible: true, },
        { dataField: "HS_CODE", caption: this.$t("hs_code"), width: 120, allowEditing: true, visible: this.isShowHideCols, },
        { dataField: "UOM", caption: this.$t("uom"), width: 120, allowEditing: false, visible: true, },
        { dataField: "INV_QTY", caption: this.$t("inv_qty"), width: 120, allowEditing: true, visible: true, dataType: "number", formatFloat: this.formatNumber1.INV_QTY, },
        { dataField: "INV_UNIT_PRICE", caption: this.$t("inv_unit_price"), width: 120, allowEditing: true, visible: true, dataType: "number", formatFloat: this.formatNumber1.INV_UNIT_PRICE, },
        { dataField: "INV_ITEM_AMOUNT", caption: this.$t("inv_item_amount"), width: 120, allowEditing: true, visible: true,  dataType: "number", formatFloat: this.formatNumber1.INV_ITEM_AMOUNT, },
        { dataField: "CARTON_QTY", caption: this.$t("carton_qty"), width: 120, allowEditing: false, visible: true,  dataType: "number", formatFloat: this.formatNumber1.CARTON_QTY,},
        { dataField: "PALLET_QTY", caption: this.$t("pallet_qty"), width: 120, allowEditing: false, visible: true, },
        { dataField: "NET_WEIGHT", caption: this.$t("net_weight"), width: 120, allowEditing: false, visible: true,  dataType: "number", formatFloat: this.formatNumber1.NET_WEIGHT,},
        { dataField: "GROSS_WEIGHT", caption: this.$t("gross_weight"), width: 120, allowEditing: false, visible: true,  dataType: "number", formatFloat: this.formatNumber1.GROSS_WEIGHT,},
        { dataField: "VOLUME", caption: this.$t("volume"), width: 120, allowEditing: true, visible: true,  dataType: "number", formatFloat: this.formatNumber1.VOLUME,},
        { dataField: "TLG_SA_SALEORDER_D_PK", caption: this.$t("tlg_sa_saleorder_d_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "TABLE_PK", caption: this.$t("table_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "TABLE_NAME", caption: this.$t("table_name"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "SLIP_NO", caption: this.$t("slip_no"), width: 120, allowEditing: false, visible: true, },
        { dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "DESCRIPTION", caption: this.$t("description"), width: 120, allowEditing: true, visible: true, },
        { dataField: "CO_INVOICE_NO", caption: this.$t("co_invoice_no"), width: 120, allowEditing: false, visible: true, },
      ];
      // PK, TLG_IE_EX_CO_INV_M_PK, SEQ, REF_NO, TLG_IT_ITEM_PK, ITEM_CODE, ITEM_NAME, SPEC01_NM, SPEC02_NM, SPEC03_NM, SPEC04_NM, SPEC05_NM, ITEM_DESC, CUST_ITEM, HS_CODE, UOM, INV_QTY, INV_UNIT_PRICE, INV_ITEM_AMOUNT, C_CARTON_QTY, C_PALLET_QTY, C_NET_WEIGHT, C_GROSS_WEIGHT, C_VOLUME_CBM, TLG_SA_SALEORDER_D_PK, TABLE_PK, TABLE_NAME, LOT_NO, REMARK, TLG_IE_EX_CO_INV_D_GRP_PK
      this.headerGrd02 = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "TLG_IE_EX_CO_INV_M_PK", caption: this.$t("tlg_ie_ex_co_inv_m_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: false, visible: true, },
        { dataField: "REF_NO", caption: this.$t("ref_no"), width: 120, allowEditing: false, visible: true, },
        { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: 120, allowEditing: false, visible: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), width: 120, allowEditing: false, visible: true, },
        { dataField: "SPEC01_NM", caption: this.$t("spec01_nm"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "SPEC02_NM", caption: this.$t("spec02_nm"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "SPEC03_NM", caption: this.$t("spec03_nm"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "SPEC04_NM", caption: this.$t("spec04_nm"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "SPEC05_NM", caption: this.$t("spec05_nm"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "ITEM_DESC", caption: this.$t("item_desc"), width: 120, allowEditing: false, visible: true, },
        { dataField: "CUST_ITEM", caption: this.$t("cust_item"), width: 120, allowEditing: false, visible: true, },
        { dataField: "HS_CODE", caption: this.$t("hs_code"), width: 120, allowEditing: false, visible: true, },
        { dataField: "UOM", caption: this.$t("uom"), width: 120, allowEditing: false, visible: true, },
        { dataField: "INV_QTY", caption: this.$t("inv_qty"), width: 120, allowEditing: false, visible: true, dataType: "number", formatFloat: this.formatNumber1.INV_QTY,},
        { dataField: "INV_UNIT_PRICE", caption: this.$t("inv_unit_price"), width: 120, allowEditing: false, visible: true, dataType: "number", formatFloat: this.formatNumber1.INV_UNIT_PRICE, },
        { dataField: "INV_ITEM_AMOUNT", caption: this.$t("inv_item_amount"), width: 120, allowEditing: false, visible: true, dataType: "number", formatFloat: this.formatNumber1.INV_ITEM_AMOUNT,},
        { dataField: "C_CARTON_QTY", caption: this.$t("c_carton_qty"), width: 120, allowEditing: true, visible: true, dataType: "number", formatFloat: this.formatNumber1.CARTON_QTY,},
        { dataField: "C_PALLET_QTY", caption: this.$t("c_pallet_qty"), width: 120, allowEditing: true, visible: true, },
        { dataField: "C_NET_WEIGHT", caption: this.$t("c_net_weight"), width: 120, allowEditing: true, visible: true, dataType: "number", formatFloat: this.formatNumber1.NET_WEIGHT,},
        { dataField: "C_GROSS_WEIGHT", caption: this.$t("c_gross_weight"), width: 120, allowEditing: true, visible: true, dataType: "number", formatFloat: this.formatNumber1.GROSS_WEIGHT,},
        { dataField: "C_VOLUME_CBM", caption: this.$t("c_volume_cbm"), width: 120, allowEditing: true, visible: true, dataType: "number", formatFloat: this.formatNumber1.VOLUME,},
        { dataField: "TLG_SA_SALEORDER_D_PK", caption: this.$t("tlg_sa_saleorder_d_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "TABLE_PK", caption: this.$t("table_pk"), width: 120, allowEditing: false, visible: false, },
        { dataField: "TABLE_NAME", caption: this.$t("table_name"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "LOT_NO", caption: this.$t("lot_no"), width: 120, allowEditing: false, visible: this.isShowHideCols, },
        { dataField: "REMARK", caption: this.$t("remark"), width: 120, allowEditing: true, visible: true, },
        { dataField: "TLG_IE_EX_CO_INV_D_GRP_PK", caption: this.$t("tlg_ie_ex_co_inv_d_grp_pk"), width: 120, allowEditing: false, visible: true, },
      ];
    },
  },
};
</script>

<style>
  </style>
