<template>
  <v-container fluid v-resize="onResize">
    <v-row class="pt-1" dense>
      <v-col md="2">
        <BaseSelect :label="$t('nation_of_end_customer')" v-model="modelSearch.NATION" :lstData="dataSearchList.nationList" item-text="NM" item-value="PK" :text_all="$t('all')"/>
      </v-col>
      <v-col md="2">
        <BaseInput readonly :label="$t('end_customer')" v-model="modelSearch.CUSTOMER_NAME" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popEndCustomer')">
          <template v-slot:append>
            <div class="d-flex">
              <BaseIcon icon_size icon_type="popup" @click="onClick('popEndCustomer')" class="mr-2"/>
              <BaseIcon icon_size icon_type="reset" @click="onClick('resetEndCustomer')"/>
            </div>
          </template>
        </BaseInput>
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('po_no')" v-model="modelSearch.PO_NO" />
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('request_prod_no')" v-model="modelSearch.REQ_NO" />
      </v-col>
      <v-col md="1">
        <BaseSelect :label="$t('plant')" v-model="modelSearch.PLANT" :lstData="dataSearchList.plantList" item-text="NM" item-value="PK" :text_all="$t('all')"/>
      </v-col>
      <v-col md="1">
        <BaseSelect :label="$t('date_type')" v-model="modelSearch.DATE_TYPE" :lstData="dataSearchList.dateTypeList" item-text="NAME" item-value="CODE"/>
      </v-col>
      <v-col md="1">
        <BaseDatePicker today v-model="modelSearch.FROM_DATE" :label="$t('from_date')" />
      </v-col>
      <v-col md="1">
        <BaseDatePicker today v-model="modelSearch.TO_DATE" :label="$t('to_date')" />
      </v-col>
      <v-col md="1" class="d-flex justify-center">
        <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onClick('search')"/>
      </v-col>
    </v-row>
    <v-row class="pt-1" dense>
      <v-col cols="12">
        <DataGridView
          ref="grdMaster"
          select_mode="Single"
          :max_height="400"
          :header="headerList.grdMaster"
          sel_procedure="SP_SEL_SH20070_M_NOCACHE"
          :filter_paras="[
            this.modelSearch.FROM_DATE,
            this.modelSearch.TO_DATE,
            this.modelSearch.NATION,
            this.modelSearch.CUSTOMER_PK,
            this.modelSearch.PO_NO,
            this.modelSearch.REQ_NO,
            this.modelSearch.PLANT,
            this.modelSearch.DATE_TYPE,
          ]"
          @cellClick="onClick('grdMasterClick')"
        />
      </v-col>
    </v-row>
    <v-row class="pt-1" dense>
      <v-col md="2">
        <BaseDatePicker v-model="modelValue.TT_DT" :label="$t('date_of_tt')" />
      </v-col>
      <v-col md="9">
        <BaseInput :label="$t('remark')" v-model="modelValue.DESCRIPTION" />
      </v-col>
      <v-col md="1" class="d-flex justify-end">
        <BaseButton btn_type="icon" icon_type="delete" :disabled="isProcessing" @onclick="onClick('delete')"/>
        <BaseButton btn_type="icon" icon_type="save" :disabled="isProcessing" @onclick="onClick('save')"/>
      </v-col>
    </v-row>
    <v-row class="pt-1" dense>
      <v-col cols="12">
        <DataGridView
          ref="grdDetail"
          select_mode="Single"
          :max_height="320"
          :header="headerList.grdDetail"
          sel_procedure="SP_SEL_SH20070_D_NOCACHE"
          :filter_paras="[this.modelValue.TSA_SALEORDER_PK, this.modelValue.RELEASE_DATE]"
        />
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
    headerList: {
      grdMaster: [],
      grdDetail: [],
    },
    dataSearchList: {
      nationList: [],
      plantList: [],
      dateTypeList: [],
    },
    modelSearch: {
      NATION: null,
      CUSTOMER_PK: null,
      CUSTOMER_NAME: null,
      PO_NO: null,
      REQ_NO: null,
      PLANT: null,
      DATE_TYPE: null,
      FROM_DATE: null,
      TO_DATE: null,
    },
    modelValue: {
      _rowstatus: null,
      TSH_COMMISSION_PK: null,
      TSA_SALEORDER_PK: null,
      TT_DT: null,
      DESCRIPTION: null,
      RELEASE_DATE: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
  },
  mounted() {},
  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch (pos) {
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
          this.modelValue.TSH_COMMISSION_PK = this.$refs.grdMaster.selectedDatas[0].TSH_COMMISSION_PK;
          this.modelValue.TSA_SALEORDER_PK = this.$refs.grdMaster.selectedDatas[0].TSA_SALEORDER_PK;
          this.modelValue.RELEASE_DATE = this.$refs.grdMaster.selectedDatas[0].RELEASE_DATE;
          this.modelValue._rowstatus = this.modelValue.TSH_COMMISSION_PK ? "u" : "i";
          this.modelValue.TSH_COMMISSION_PK ? this.dsoCommission("select") : this.initModel();
          this.$refs.grdDetail.loadData();
          break;
        case "save":
          if(!this.modelValue.TT_DT){
            this.showNotification("danger", this.$t("can_not_save"), this.$t("please_input_tt_date"));
            return;
          }
          else{
            this.dsoCommission("update");
          }
          break;
        case "delete":
          if(this.modelValue.TSH_COMMISSION_PK){
            this.modelValue._rowstatus = "d";
            this.dsoCommission("update");
          }
          break;
      }
    },

    async dsoCommission(action) {
      await this._dsoCall(
        {
          type: "control",
          selpro: "SP_SEL_SH20070_C_NOCACHE",
          updpro: "SP_UPD_SH20070_C_NOCACHE",
          para: [this.modelValue.TSH_COMMISSION_PK],
          elname: [
            "_rowstatus",
            "TSH_COMMISSION_PK",
            "TSA_SALEORDER_PK",
            "TT_DT",
            "DESCRIPTION",
            "RELEASE_DATE",
          ],
          data: this.modelValue,
        },
        action,
        false
      ).then((res) => {
        if (res) {
          switch (action) {
            case "select":
              this.modelValue = { ...res };
              this.modelValue._rowstatus = "u";
              break;
            case "update":
              switch (this.modelValue._rowstatus) {
                case "i":
                  this.modelValue = { ...res };
                  this.modelValue._rowstatus = "u";
                  this.$refs.grdMaster.selectedDatas[0].TSH_COMMISSION_PK = {...res}.TSH_COMMISSION_PK;
                  break;
                case "u":
                  this.modelValue = { ...res };
                  this.modelValue._rowstatus = "u";
                  break;
                case "d":
                  this.modelValue = {...res};
                  this.modelValue._rowstatus = "i";
                  this.$refs.grdMaster.selectedDatas[0].TSH_COMMISSION_PK = null;
                  break;
              }
              break;
          }
        }
      });
    },

    callBackEndCustomer(data) {
      this.modelSearch.CUSTOMER_PK = data.PK;
      this.modelSearch.CUSTOMER_NAME = data.PARTNER_NAME;
    },

    async initHeaderList() {
      this.headerList.grdMaster = [
        {
          dataField: "SLIP_NO",
          caption: this.$t("request_prod_no_m"),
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
          dataField: "SHIPMENT_DT",
          caption: this.$t("shipment_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "DUE_DATE",
          caption: this.$t("due_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "PAID_DATE",
          caption: this.$t("paid_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "SUM_AMOUNT",
          caption: this.$t("sum_amount"),
          dataType: "number",
          formatFloat: 3,
          allowEditing: false,
        },
        {
          dataField: "SUM_COMMISSION",
          caption: this.$t("sum_commission"),
          dataType: "number",
          formatFloat: 2,
          allowEditing: false,
        },
      ];

      this.headerList.grdDetail = [
        {
          dataField: "SEQ_NUMBER",
          caption: this.$t("request_prod_no_d"),
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
        },
        {
          dataField: "PRODUCT_NAME",
          caption: this.$t("product_name"),
        },
        {
          dataField: "ITEM_SIZE",
          caption: this.$t("size"),
        },
        {
          dataField: "DELI_METHOD",
          caption: this.$t("transport"),
        },
        {
          dataField: "ITEM_ETD",
          caption: this.$t("etd"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
        },
        {
          dataField: "ORD_QTY_100",
          caption: this.$t("ord_qty_100"),
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "UNIT_PRICE_2",
          caption: this.$t("unit_price_2"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount"),
          dataType: "number",
          formatFloat: 3,
        },
        {
          dataField: "COMM_RATE",
          caption: this.$t("commission_rate"),
          alignment: "center",
        },
        {
          dataField: "COMM_AMOUNT",
          caption: this.$t("commission_amount"),
          dataType: "number",
          formatFloat: 3,
        },
      ];
    },

    async initDataList() {
      this.dataSearchList.nationList = await this._getDataList("SP_LST_SH20070_NOCACHE", [
        "NATION",
      ]);
      this.dataSearchList.plantList = await this._getDataList("SP_LST_SH20070_NOCACHE", [
        "PLANT",
      ]);
      this.dataSearchList.dateTypeList = [
        { NAME: this.$t("paid_date"), CODE: 2 },
        { NAME: this.$t("release_date"), CODE: 1 },
      ];
    },

    async initModel(){
      this.modelValue._rowstatus = "i";
      this.modelValue.TSH_COMMISSION_PK = null;
      this.modelValue.TT_DT = null;
      this.modelValue.DESCRIPTION = null;
    },
  },
};
</script>
