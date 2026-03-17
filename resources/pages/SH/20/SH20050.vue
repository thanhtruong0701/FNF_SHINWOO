<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="2">
      <BaseSelect :label="$t('nation_of_end_customer')" v-model="modelSearch.NATION" :lstData="dataSearchList.nationList" item-text="NM" item-value="PK" :text_all="$t('all')" />
    </v-col>
    <v-col md="2">
      <BaseInput readonly :label="$t('end_customer')" v-model="modelSearch.CUSTOMER_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popEndCustomer')">
        <template v-slot:append>
          <div class="d-flex">
            <BaseIcon icon_size icon_type="popup" @click="onClick('popEndCustomer')" class="mr-2" />
            <BaseIcon icon_size icon_type="reset" @click="onClick('resetEndCustomer')" />
          </div>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('po_no')" v-model="modelSearch.PO_NO" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('request_prod_no')" v-model="modelSearch.REQ_NO" />
    </v-col>
    <v-col md="1">
      <BaseSelect :label="$t('plant')" v-model="modelSearch.PLANT" :lstData="dataSearchList.plantList" item-text="NM" item-value="PK" :text_all="$t('all')" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker today v-model="modelSearch.FROM_DATE" :label="$t('from_date')"/>
    </v-col>
    <v-col md="1">
      <BaseDatePicker today v-model="modelSearch.TO_DATE" :label="$t('to_date')"/>
    </v-col>
    <v-col md="1" class="d-flex justify-center">
      <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onClick('search')" />
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col cols="12">
      <DataGridView
        ref="grdMaster"
        select_mode="Single"
        :max_height="450"
        :header="headerList.grdMaster"
        sel_procedure="SP_SEL_SH20050_M_NOCACHE"
        :filter_paras="[
          this.modelSearch.FROM_DATE,
          this.modelSearch.TO_DATE,
          this.modelSearch.NATION,
          this.modelSearch.CUSTOMER_PK,
          this.modelSearch.PO_NO,
          this.modelSearch.REQ_NO,
          this.modelSearch.PLANT,
        ]"
        @cellClick="onClick('grdMasterClick')"
      />
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col cols="8">
      <DataGridView
        ref="grdDetail"
        select_mode="Single"
        :max_height="320"
        :header="headerList.grdDetail"
        sel_procedure="SP_SEL_SH20050_D_NOCACHE"
        :filter_paras="[
          this.modelValue.TSA_SALEORDER_PK,
          this.modelValue.RELEASE_DATE,
        ]"
      />
    </v-col>
    <v-col cols="4">
      <v-row dense>
        <v-col md="12" class="d-flex justify-end">
          <BaseButton btn_type="icon" icon_type="delete" :disabled="isProcessing" @onclick="onClick('delete')" />
          <BaseButton btn_type="icon" icon_type="save" :disabled="isProcessing" @onclick="onClick('save')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseDatePicker v-model="modelValue.DOC_DATE" :label="$t('doc_date')"/>
        </v-col>
        <v-col md="6">
          <BaseDatePicker v-model="modelValue.NEGO_DATE" :label="$t('nego_date')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseDatePicker readonly v-model="modelValue.DUE_DATE" :label="$t('due_date')"/>
        </v-col>
        <v-col md="6">
          <BaseDatePicker v-model="modelValue.PAID_DATE" :label="$t('paid_date')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseInput :label="$t('bank_ref_no')" v-model="modelValue.REF_BANK_NO" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseTextarea rows="5" :label="$t('remark')" v-model="modelValue.DESCRIPTION" />
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <PartnerDialog ref="refCustomer" @callBackData="callBackEndCustomer" />
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },
  data: () => ({
    headerList:{
      grdMaster: [],
      grdDetail: [],
    },
    dataSearchList:{
      nationList: [],
      plantList: [],
    },
    modelSearch: {
      NATION: null,
      CUSTOMER_PK: null,
      CUSTOMER_NAME: null,
      PO_NO: null,
      REQ_NO: null,
      PLANT: null,
      FROM_DATE: null,
      TO_DATE: null,
    },
    modelValue: {
      _rowstatus: null,
      TSH_PAYMENT_MANAGEMENT_PK: null,
      TSA_SALEORDER_PK: null,
      DOC_DATE: null,
      NEGO_DATE: null,
      DUE_DATE: null,
      PAID_DATE: null,
      REF_BANK_NO: null,
      DESCRIPTION: null,
      RELEASE_DATE: null,
      PAY_TERM: null,
      ITEM_ETD: null,
      TCO_BUSPLACE_PK: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
  },
  mounted() {
  },
  watch: {
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "popEndCustomer":
          this.$refs.refCustomer.dialogIsShow = true;
          break;
        case "resetEndCustomer":
          this.modelSearch.CUSTOMER_PK = null;
          this.modelSearch.CUSTOMER_NAME = null;
        case "search":
          this.$refs.grdMaster.loadData();
          break;
        case "grdMasterClick":
          this.modelValue.TSH_PAYMENT_MANAGEMENT_PK = this.$refs.grdMaster.selectedDatas[0].TSH_PAYMENT_MANAGEMENT_PK;
          this.modelValue.TSA_SALEORDER_PK = this.$refs.grdMaster.selectedDatas[0].TSA_SALEORDER_PK;
          this.modelValue.RELEASE_DATE = this.$refs.grdMaster.selectedDatas[0].RELEASE_DATE;
          this.modelValue.PAY_TERM = this.$refs.grdMaster.selectedDatas[0].PAY_TERM;
          this.modelValue.ITEM_ETD = this.$refs.grdMaster.selectedDatas[0].ITEM_ETD;
          this.modelValue.TCO_BUSPLACE_PK = this.$refs.grdMaster.selectedDatas[0].TCO_BUSPLACE_PK;
          this.modelValue._rowstatus = this.modelValue.TSH_PAYMENT_MANAGEMENT_PK ? 'u' : 'i';
          this.modelValue.TSH_PAYMENT_MANAGEMENT_PK ? this.dsoPayment("select") : this.initModel();
          this.$refs.grdDetail.loadData();
          break;
        case "save":
          this.dsoPayment("update")
          break;
        case "delete":
          if(this.modelValue.TSH_COMMISSION_PK){
            this.modelValue._rowstatus = "d";
            this.dsoPayment("update")
          }
          break;
      }
    },

    async dsoPayment(action){
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_SH20050_P_NOCACHE",
        updpro: "SP_UPD_SH20050_P_NOCACHE",
        para: [this.modelValue.TSH_PAYMENT_MANAGEMENT_PK],
        elname: [
          "_rowstatus",
          "TSH_PAYMENT_MANAGEMENT_PK",
          "TSA_SALEORDER_PK",
          "DOC_DATE",
          "NEGO_DATE",
          "DUE_DATE",
          "PAID_DATE",
          "REF_BANK_NO",
          "DESCRIPTION",
          "RELEASE_DATE",
          "PAY_TERM",
          "ITEM_ETD",
          "TCO_BUSPLACE_PK",
        ],
        data: this.modelValue,
      }, action, false).then((res) => {
        if(res){
          switch(action){
            case "select":
              this.modelValue = {...res};
              this.modelValue._rowstatus = "u";
              break;
            case "update":
              switch(this.modelValue._rowstatus){
                case "i":
                  this.modelValue = {...res};
                  this.modelValue._rowstatus = "u";
                  this.$refs.grdMaster.selectedDatas[0].TSH_PAYMENT_MANAGEMENT_PK = {...res}.TSH_PAYMENT_MANAGEMENT_PK;
                  break
                case "u":
                  this.modelValue = {...res};
                  this.modelValue._rowstatus = "u";
                  break;
                case "d":
                  this.modelValue = {...res};
                  this.modelValue._rowstatus = "i";
                  this.$refs.grdMaster.selectedDatas[0].TSH_PAYMENT_MANAGEMENT_PK = null;
                  break;
              }
              break;
            }
          }
      });
    },

    callBackEndCustomer(data){
      this.modelSearch.CUSTOMER_PK = data.PK;
      this.modelSearch.CUSTOMER_NAME = data.PARTNER_NAME;
    },

    async initHeaderList(){
      this.headerList.grdMaster = 
      [
        {
          dataField: "SLIP_NO",
          caption: this.$t("request_prod_no_m"),
          allowEditing: false,
        },
        {
          dataField: "RELEASE_DATE",
          caption: this.$t("release_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "BILL_TO",
          caption: this.$t("purchaser"),
          allowEditing: false,
        },
        {
          dataField: "END_BILL_TO_NATION",
          caption: this.$t("nation_of_end_customer"),
          allowEditing: false,
        },
        {
          dataField: "END_BILL_TO",
          caption: this.$t("end_customer"),
          allowEditing: false,
        },
        {
          dataField: "PO_NO",
          caption: this.$t("po_no"),
          allowEditing: false,
        },
        {
          dataField: "PAY_TERM_NAME",
          caption: this.$t("payment_term"),
          allowEditing: false,
        },
        {
          dataField: "AMOUNT_2",
          caption: this.$t("amount_2"),
          dataType: "number",
          formatFloat: 3,
          allowEditing: false,
        },
        {
          dataField: "ITEM_ETD",
          caption: this.$t("shipping_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
      ];

      this.headerList.grdDetail = 
      [
        {
          dataField: "SEQ_NUMBER",
          caption: this.$t("request_prod_no_d"),
          allowEditing: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: false,
        },
        {
          dataField: "RELEASE_DATE",
          caption: this.$t("release_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "ITEM_ETD",
          caption: this.$t("etd"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "DELI_METHOD",
          caption: this.$t("transport"),
          allowEditing: false,
        },
        {
          dataField: "ORD_QTY",
          caption: this.$t("order_qty"),
          dataType: "number",
          formatFloat: 3,
          allowEditing: false,
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount_1"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "AMOUNT_2",
          caption: this.$t("amount_2"),
          dataType: "number",
          formatFloat: 3,
          allowEditing: false,
        },
      ];
    },

    async initDataList(){
      this.dataSearchList.nationList = await this._getDataList("SP_LST_SH20050_NOCACHE", ["NATION"]);
      this.dataSearchList.plantList = await this._getDataList("SP_LST_SH20050_NOCACHE", ["PLANT"]);
    },

    async initModel(){
      this.modelValue._rowstatus = "i";
      this.modelValue.TSH_PAYMENT_MANAGEMENT_PK = null;
      this.modelValue.DOC_DATE = null;
      this.modelValue.NEGO_DATE = null;
      this.modelValue.DUE_DATE = null;
      this.modelValue.PAID_DATE = null;
      this.modelValue.REF_BANK_NO = null;
      this.modelValue.DESCRIPTION = null;
    },
  },
};
</script>
