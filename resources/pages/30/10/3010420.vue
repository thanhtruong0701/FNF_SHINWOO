<template>
<v-container fluid v-resize="onResize">
  <v-row dense>
      <v-col md="3" :class="!isShowLeft ? 'd-none' : null">
        <v-card class="mb-2 pa-2">
          <v-row dense>
            <v-col md="5">
              <BaseDatePicker v-model="modelSearch.FROM_DATE" :label="$t('from_date')" pretoday="7"/>
            </v-col>
            <v-col md="5">
              <BaseDatePicker v-model="modelSearch.TO_DATE" :label="$t('to_date')" today/>
            </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="search" @onclick="onAction('search')" />
            </v-col>
            <v-col md="12">
              <BaseInput :label="$t('slip_no')" v-model="modelSearch.SLIP_NO" />
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('po_no')" v-model="modelSearch.PO_NO" />
            </v-col>
            <v-col md="6">
              <BaseInput :label="$t('invoice_no')" v-model="modelSearch.INV_NO" />
            </v-col>
            <v-col md="12">
              <BaseInput :label="$t('partner')" v-model="modelSearch.PARTNER" />
            </v-col>
            <v-col md="5">
              <BaseInput :label="$t('item')" v-model="modelSearch.ITEM" />
            </v-col>
            <v-col md="4">
              <BaseSelect :label="$t('status')" v-model="modelSearch.STATUS" :lstData="dataSearchList.statusList" item-text="NM" item-value="CD" :text_all="$t('all')"/>
            </v-col>
            <v-col md="3" class="d-flex justify-center align-end">
              <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.EMP_YN" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col cols="12">
              <DataGridView
                ref="grdSearch"
                select_mode="Single"
                :max_height="grdSearchHeight"
                :header="headerList.grdSearch"
                sel_procedure="LG_SEL_3010420_NOCACHE"
                :filter_paras="[
                  modelSearch.TCO_COMPANY_PK,
                  modelSearch.FROM_DATE,
                  modelSearch.TO_DATE,
                  modelSearch.SLIP_NO,
                  modelSearch.PO_NO,
                  modelSearch.INV_NO,
                  modelSearch.PARTNER,
                  modelSearch.ITEM,
                  modelSearch.STATUS,
                  modelSearch.EMP_PK,
                  modelSearch.EMP_YN
                ]"
                @cellClick="onAction('grdSearchClick')"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="isShowLeft ? 9 : 12">
        <v-card class="mb-2 pa-2">
          <v-row dense>
            <v-col md="1" class="d-flex justify-center">
              <BaseButton btn_type="icon" :icon_type="this.isShowLeft ? 'left' : 'right'" :btn_text="$t(this.isShowLeft ? 'hide' : 'show')" @onclick="isShowLeft = !isShowLeft" />
            </v-col>
            <v-col md="3">
              <BaseInput readonly :label="$t('po_no')" v-model="modelInvoice.PO_NO" />
            </v-col>
            <v-col md="4">
              <BaseInput readonly :label="$t('supplier')" v-model="modelInvoice.PARTNER_NAME" />
            </v-col>
            <v-col md="4">
              <BaseInput readonly :label="$t('item')" v-model="modelInvoice.ITEM_NAME" />
            </v-col>
          </v-row>
        </v-card>
        <v-card class="mb-2 pa-2" v-show="modelInvoice.PO_NO">
          <v-row dense class="d-flex">
            <v-col md="12" class="d-flex justify-start">
              <v-slide-group show-arrows mandatory>
                <v-slide-item v-for="invoice in dataInvoiceList.invoiceList" :key="invoice.PK" :value="invoice.PK" v-slot="{ active, toggle }">
                  <v-btn depressed small class="mr-1" :color="active ? currentTheme : ''" :class="active ? modelInvoice.PK ? currentTextColor : 'success' : ''" @click="toggle">{{ invoice.NAME }}</v-btn>
                </v-slide-item>
              </v-slide-group>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput readonly :label="$t('slip_no')" v-model="modelInvoice.SLIP_NO" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker readonly today :label="$t('date')" v-model="modelInvoice.SLIP_DATE"/>
            </v-col>
            <v-col md="2">
              <BaseSelect readonly :label="$t('origin')" v-model="modelInvoice.ORIGIN" :lstData="dataInvoiceList.originList" item-text="NAME" item-value="CODE" :text_all="$t('none')"/>
            </v-col>
            <v-col md="2">
            </v-col>
            <v-col md="2" class="d-flex justify-center align-end">
              <b class="red--text">{{ modelInvoice.STATUS_NAME }}</b>
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <!-- <BaseButton btn_type="icon" icon_type="save" @onclick="onAction('saveInvoice')" :disabled="modelInvoice.STATUS == 3" />
              <BaseButton btn_type="icon" icon_type="approve" @onclick="onAction('approveInvoice')" :disabled="!modelInvoice.PK || modelInvoice.STATUS == 3"/>
              <BaseButton btn_type="icon" icon_type="cancel" @onclick="onAction('cancelInvoice')" :disabled="modelInvoice.STATUS != 3" />
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onAction('deleteInvoice')" :disabled="!modelInvoice.PK || modelInvoice.STATUS == 3"/> -->
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_gross')" v-model="modelInvoice.TOTAL_GROSS_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_tare')" v-model="modelInvoice.TOTAL_TARE_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_net')" v-model="modelInvoice.TOTAL_NET_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_number_of_bales')" v-model="modelInvoice.TOTAL_BALES_QTY" />
            </v-col>
            <v-col md="4" class="d-flex justify-end">
              <BaseButton btn_type="icon" btn_text="Common Code: LGCM0340 - 1" icon_type="info" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grdDoc"
                :max_height="grdDocHeight"
                :header="headerList.grdDoc"
                sel_procedure="LG_SEL_3010400_1_2_NOCACHE"
                upd_procedure="LG_UPD_3010400_1_2"
                :filter_paras="[modelInvoice.PK]"
                :update_paras="[
                  'PK',
                  'TLG_PO_DOC_M_PK',
                  'DOC_TYPE',
                  'DOC_TYPE_NAME',
                  'DOC_ID',
                  'DESCRIPTION',
                ]"
                @cellDblClick="cellDblClickInvoice"
              />
            </v-col>
          </v-row>
        </v-card>
        <v-card class="mb-2 pa-2" v-show="modelInvoice.PO_NO">
          <v-row dense class="d-flex">
            <v-col md="12" class="d-flex justify-start">
              <v-slide-group show-arrows mandatory>
                <v-slide-item v-for="invoice in dataInvoiceList.invoiceList" :key="invoice.PK" :value="invoice.PK" v-slot="{ active, toggle }">
                  <v-btn depressed small class="mr-1" :color="active ? currentTheme : ''" :class="active ? modelInvoice.PK ? currentTextColor : 'success' : ''" @click="toggle">{{ invoice.NAME }}</v-btn>
                </v-slide-item>
              </v-slide-group>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput readonly :label="$t('slip_no')" v-model="modelInvoice.SLIP_NO" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker readonly today :label="$t('date')" v-model="modelInvoice.SLIP_DATE"/>
            </v-col>
            <v-col md="2">
              <!-- <BaseSelect :label="$t('origin')" v-model="modelInvoice.ORIGIN" :lstData="dataInvoiceList.originList" item-text="NAME" item-value="CODE" :text_all="$t('none')"/> -->
            </v-col>
            <v-col md="2">
            </v-col>
            <v-col md="2" class="d-flex justify-center align-end">
              <b class="red--text">{{ modelInvoice.STATUS_AFTER_PKL_NAME }}</b>
            </v-col>
            <v-col md="2" class="d-flex justify-end">
              <BaseButton btn_type="icon" icon_type="save" @onclick="onAction('saveInvoiceAfterPKL')" :disabled="modelInvoice.STATUS_AFTER_PKL == 3" />
              <BaseButton btn_type="icon" icon_type="approve" @onclick="onAction('approveInvoiceAfterPKL')" :disabled="!modelInvoice.PK || modelInvoice.STATUS_AFTER_PKL == 3"/>
              <BaseButton btn_type="icon" icon_type="cancel" @onclick="onAction('cancelInvoiceAfterPKL')" :disabled="modelInvoice.STATUS_AFTER_PKL != 3" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_gross')" v-model="modelInvoice.TOTAL_GROSS_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_tare')" v-model="modelInvoice.TOTAL_TARE_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_total_net')" v-model="modelInvoice.TOTAL_NET_QTY" />
            </v-col>
            <v-col md="2">
              <BaseInput readonly number precision="2" :label="$t('total_number_of_bales')" v-model="modelInvoice.TOTAL_BALES_QTY" />
            </v-col>
            <v-col md="4" class="d-flex justify-end">
              <BaseButton btn_type="icon" btn_text="Common Code: LGCM0340 - 2" icon_type="info" />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grdDocAfterPKL"
                :max_height="grdDocHeight"
                :header="headerList.grdDoc"
                sel_procedure="LG_SEL_3010420_1_2_NOCACHE"
                upd_procedure="LG_UPD_3010420_1_2"
                :filter_paras="[modelInvoice.PK]"
                :update_paras="[
                  'PK',
                  'TLG_PO_DOC_M_PK',
                  'DOC_TYPE',
                  'DOC_TYPE_NAME',
                  'DOC_ID',
                  'DESCRIPTION',
                ]"
                @cellDblClick="cellDblClickInvoice"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <Attachments2FolderDialog ref="refAttachments" master_table="TLG_PO_DOC_D0" :master_table_pk="modelDocDetail.PK" @close="closeAttachments"/>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    Attachments2FolderDialog: () => import("@/components/dialog/Attachments2FolderDialog"),
  },
  data: () => ({
    isShowLeft: true,
    headerList:{
      grdSearch: [],
      grdDoc: [],
    },
    dataSearchList:{
      statusList: [],
    },
    modelSearch: {
      TCO_COMPANY_PK: null,
      FROM_DATE: null,
      TO_DATE: null,
      SLIP_NO: null,
      PO_NO: null,
      INV_NO: null,
      PARTNER: null,
      ITEM: null,
      STATUS: null,
      EMP_PK: null,
      EMP_YN: "N",
    },
    dataInvoiceList:{
      invoiceList: [],
    },
    modelInvoice: {
      _rowstatus: null,
      PK: null,
      SLIP_DATE: null,
      SLIP_NO: null,
      STATUS: null,
      STATUS_NAME: null,
      STATUS_AFTER_PKL: null,
      STATUS_AFTER_PKL_NAME: null,
      PO_NO: null,
      ORIGIN: null,
      ITEM_CODE: null,
      ITEM_NAME: null,
      PARTNER_NAME: null,
      EMP_PK: null,
      EMP_NAME: null,
      TLG_PO_PO_D_PK: null,
      TLG_PO_PO_M_PK: null,
      TCO_BUSPARTNER_PK: null,
      TLG_IT_ITEM_PK: null,
      TCO_COMPANY_PK: null,
      TOTAL_GROSS_QTY: null,
      TOTAL_TARE_QTY: null,
      TOTAL_NET_QTY: null,
      TOTAL_BALES_QTY: null,
    },
    modelDocDetail: {
      PK: null,
      CODE_TYPE: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModelInvoice();
  },
  mounted() {
    this.modelSearch.EMP_PK = this.user.PK;
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    grdSearchHeight() {
      return this.windowHeight - 350;
    },
    grdDocHeight() {
      return (this.windowHeight - 480) / 2;
    },
  },
  methods: {
    async onAction(pos) {
      switch(pos){
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "grdSearchClick":
          this.modelInvoice.PK = await this.$refs.grdSearch.selectedDatas[0].PK;
          this.dsoInvoice("select");
          break;
        case "saveInvoiceAfterPKL":
          this.$refs.grdDocAfterPKL.saveData();
          break;
        case "approveInvoiceAfterPKL":
          this.processInvoiceAfterPKL("APPROVE");
          break;
        case "cancelInvoiceAfterPKL":
          this.processInvoiceAfterPKL("CANCEL");
          break;
        case "loadDoc":
          this.$refs.grdDoc.loadData();
          this.$refs.grdDocAfterPKL.loadData();
          break;
      }
    },

    async dsoInvoice(action){
      await this._dsoCall({
        type: "control",
        selpro: "LG_SEL_3010400_1_NOCACHE",
        para: [this.modelInvoice.PK],
        data: this.modelInvoice,
      }, action, false).then(async (res) => {
        if(res){
          switch(action){
            case "select":
              this.modelInvoice = {...res};
              this.modelInvoice._rowstatus = "u";
              await this.onAction("loadDoc");
              break;
            }
          }
      });
    },

    async processInvoiceAfterPKL(action){
      await this._dsoCall({
        type: "process",
        updpro: "LG_PRO_3010420_1",
        para: [ action, this.modelInvoice.PK ]
      }, "process", false).then((res) => {
        this.dsoInvoice("select");
        this.showNotification("success", this.$t(res[0].RTN_MSG));
      });
    },

    async cellDblClickInvoice({column, data}){
      if (data.PK && column.dataField == "ATTACHED_FILE") {
        this.modelDocDetail.PK = data.PK;
        this.modelDocDetail.CODE_TYPE = data.CODE_TYPE;
        switch (this.modelDocDetail.CODE_TYPE) {
          case "1":
            this.$refs.refAttachments.isOnlyView = true;
            break;
          case "2":
            this.$refs.refAttachments.isOnlyView = false;
            break;
        }
        this.$refs.refAttachments.dialogIsShow = true;
      }
    },

    async closeAttachments(files){
      switch (this.modelDocDetail.CODE_TYPE) {
          case "2":
            await this.$refs.grdDocAfterPKL.setCellValue("ATTACHED_FILE", files + " files", this.modelDocDetail.PK);
            if (this.$refs.grdDocAfterPKL.selectedDatas[0]._rowstatus != "u") {
              this.$refs.grdDocAfterPKL.setCellValue("_rowstatus", "", this.modelDocDetail.PK);
              this.$refs.grdDocAfterPKL.endUpdate();
            }
            break;
      }
    },

    async initHeaderList(){
      this.headerList.grdSearch = 
      [
        {
          dataField: "SLIP_DATE",
          caption: this.$t("date"),
          allowEditing: false,
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          allowEditing: false,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          allowEditing: false,
        },
        {
          dataField: "PO_NO",
          caption: this.$t("po_no"),
          allowEditing: false,
        },
        {
          dataField: "INV_NO",
          caption: this.$t("invoice_no"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: false,
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("customer"),
          allowEditing: false,
        },
        {
          dataField: "EMP_NAME",
          caption: this.$t("customer"),
          allowEditing: false,
        },
      ];
      this.headerList.grdDoc = 
      [
        {
          dataField: "DOC_TYPE",
          caption: this.$t("doc_type"),
          allowEditing: false,
        },
        {
          dataField: "DOC_TYPE_NAME",
          caption: this.$t("doc_type_name"),
          allowEditing: false,
        },
        {
          dataField: "DOC_ID",
          caption: this.$t("document_number"),
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
        },
        {
          dataField: "ATTACHED_FILE",
          caption: this.$t("attached_file"),
          allowEditing: false,
        },
      ];
    },

    async initDataList(){
      this.dataSearchList.statusList = [{CD: 1, NM: this.$t("save") }, {CD: 3, NM: this.$t("approve") }, {CD: 4, NM: this.$t("cancel") }]
      this.dataInvoiceList.invoiceList = [{PK: null, NAME: this.$t("invoice") + " 1"}]
      this.dataInvoiceList.originList = await this._getCommonCode('LGCM0350')
    },

    async initModelInvoice(){
      this.modelInvoice._rowstatus = "i";
      this.modelInvoice.PK = null;
      this.modelInvoice.SLIP_DATE = new Date().toISOString().substr(0, 10).replaceAll("-", "");
      this.modelInvoice.SLIP_NO = null;
      this.modelInvoice.STATUS = null;
      this.modelInvoice.STATUS_NAME = null;
      this.modelInvoice.STATUS_AFTER_PKL_NAME = null;
      this.modelInvoice.PO_NO = null;
      this.modelInvoice.ORIGIN = null;
      this.modelInvoice.ITEM_CODE = null;
      this.modelInvoice.ITEM_NAME = null;
      this.modelInvoice.PARTNER_NAME = null;
      this.modelInvoice.EMP_NAME = this.user.THR_ABEMP_PK ? this.user.USER_NAME : null;
      this.modelInvoice.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelInvoice.DESCRIPTION = null;
      this.modelInvoice.TLG_PO_PO_D_PK = null;
      this.modelInvoice.TLG_PO_PO_M_PK = null;
      this.modelInvoice.TCO_BUSPARTNER_PK = null;
      this.modelInvoice.TLG_IT_ITEM_PK = null;
      this.modelInvoice.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.$refs.grdDoc.Clear();
    },
  },
};
</script>
