<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="2">
      <BaseSelect :label="$t('date_type')" v-model="modelVal.DATE_TYPE" :lstData="dataList.dateTypeList" item-text="NAME" item-value="CODE" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="modelVal.FROM_DATE" :label="$t('from_date')" start />
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="modelVal.TO_DATE" :label="$t('to_date')" today />
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('material_type')" v-model="modelVal.TCO_ITEMGROUP_PK" :lstData="dataList.materialTypeList" item-text="NM" item-value="PK" :text_all="$t('all')" />
    </v-col>
    <v-col md="2">
      <BaseInput readonly :label="$t('customer')" v-model="modelVal.PARTNER_SUPPLIER" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popCustomer')">
        <template v-slot:append>
          <div class="d-flex">
            <BaseIcon icon_size icon_type="popup" @click="onClick('popCustomer')" class="mr-2" />
            <BaseIcon icon_size icon_type="reset" @click="onClick('resetCustomer')" />
          </div>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('plant')" v-model="modelVal.TCO_BUSPLACE_PK" :lstData="dataList.plantList" item-text="NM" item-value="PK" />
    </v-col>
    <v-col md="1">
      <BaseSelect :label="$t('type')" v-model="modelVal.TYPE" :lstData="dataList.typeList" item-text="NAME" item-value="CODE" v-on:change="changeType"/>
    </v-col>
    <v-col md="1" class="d-flex justify-center">
      <BaseButton btn_type="icon" icon_type="search" @onclick="onClick('search')" :disabled="isProcessing" />
      <BaseButton btn_type="icon" icon_type="excel" @onclick="onClick('excel')" :disabled="isProcessing" />
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdData"
        :max_height="780"
        :header="headerList.grdData"
        sel_procedure="SP_SEL_SH20180_NOCACHE"
        :filter_paras="[
          modelVal.DATE_TYPE,
          modelVal.FROM_DATE,
          modelVal.TO_DATE,
          modelVal.TCO_ITEMGROUP_PK,
          modelVal.PARTNER_SUPPLIER_PK,
          modelVal.TCO_BUSPLACE_PK,
        ]"
        @onRowPrepared="grdDataOnRowPrepared"
      />
      </v-col>
    </v-row>
    <PartnerDialog ref="refCustomer" @callBackData="callBackCustomer" />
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
    isShowLeft: true,
    headerList:{
      grdData: [],
    },
    dataList:{
      dateTypeList: [],
      materialTypeList: [],
      plantList: [],
      reportList: [],
    },
    modelVal: {
      DATE_TYPE: null,
      FROM_DATE: null,
      TO_DATE: null,
      TCO_ITEMGROUP_PK: null,
      PARTNER_SUPPLIER_PK: null,
      PARTNER_SUPPLIER: null,
      TCO_BUSPLACE_PK: null,
      TYPE: 1,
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
        case "popCustomer":
          this.$refs.refCustomer.dialogIsShow = true;
          break;
        case "resetCustomer":
          this.modelVal.PARTNER_SUPPLIER_PK = null;
          this.modelVal.PARTNER_SUPPLIER = null;
          break;
        case "search":
          this.$refs.grdData.loadData();
          break;
        case "excel":
          this.report("xlsx");
          break;
      }
    },

    grdDataOnRowPrepared({data, rowElement, rowType}) {   
      !data.NATION ? rowElement.style.background = "#9BC2E6" : null;
      !data.NATION ? rowElement.style.fontWeight = "bold" : null;
    }, 

    callBackCustomer(data){
      this.modelVal.PARTNER_SUPPLIER_PK = data.PK;
      this.modelVal.PARTNER_SUPPLIER = data.PARTNER_ID + " - " + data.PARTNER_NAME;
    },

    async changeType(){
      this.initHeaderList();
      this.$refs.grdData.reRender();
    },
    
    async initHeaderList(){
      this.headerList.grdData = 
      [
        {
          dataField: "NATION",
          caption: this.$t("nation"),
          allowEditing: false,
        },
        {
          dataField: "SUPPLIER",
          caption: this.$t("supplier"),
          allowEditing: false,
        },
        {
          dataField: "SHIPMENT_NO",
          caption: this.$t("shipment_no"),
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
          dataField: "QTY",
          caption: this.$t("qty"),
          dataType: "number",
          formatFloat: 0,
          allowEditing: false,
        },
        {
          dataField: "UNIT",
          caption: this.$t("unit"),
          allowEditing: false,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          dataType: "number",
          formatFloat: 2,
          allowEditing: false,
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount"),
          dataType: "number",
          formatFloat: 2,
          allowEditing: false,
        },
        {
          dataField: "PAYMENT_TERM",
          caption: this.$t("payment_term"),
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "SAMPLE_ARRIVAL_DT",
          caption: this.$t("sample_arrival_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "SAMPLE_LOT_NO",
          caption: this.$t("sample_lot_no"),
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "SAMPLE_PASS_DT",
          caption: this.$t("sample_pass_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "ETD",
          caption: this.$t("etd"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "ETA",
          caption: this.$t("eta"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "IMPORT_LICENSE_NO",
          caption: this.$t("import_license_no"),
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "DECLARE_DATE",
          caption: this.$t("declare_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "WAREHOUSE_DT",
          caption: this.$t("warehouse_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "PAID_DATE",
          caption: this.$t("paid_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
          visible: this.modelVal.TYPE == 1,
        },
        {
          dataField: "CUSTOM_EX_RATE",
          caption: this.$t("custom_ex_rate"),
          dataType: "number",
          formatFloat: 0,
          allowEditing: false,
          visible: this.modelVal.TYPE == 2,
        },
        {
          dataField: "CUSTOM_VAT",
          caption: this.$t("custom_vat"),
          dataType: "number",
          formatFloat: 1,
          allowEditing: false,
          visible: this.modelVal.TYPE == 2,
        },
        {
          dataField: "IMPORT_TAX_RATE",
          caption: this.$t("import_tax_rate"),
          dataType: "number",
          formatFloat: 1,
          allowEditing: false,
          visible: this.modelVal.TYPE == 2,
        },
        {
          dataField: "TAX_AMOUNT",
          caption: this.$t("tax_amount"),
          dataType: "number",
          formatFloat: 0,
          allowEditing: false,
          visible: this.modelVal.TYPE == 2,
        },
      ];
    },

    async initDataList(){
      this.dataList.dateTypeList = [{CODE: 1, NAME: this.$t("sample_arrival")}, {CODE: 2, NAME: this.$t("etd")}, {CODE: 3, NAME: this.$t("declare_date")}];
      this.dataList.typeList = [{CODE: 1, NAME: this.$t("type_1")}, {CODE: 2, NAME: this.$t("type_2")}];
      this.dataList.materialTypeList = await this._getDataList("SP_LST_SH20180_NOCACHE", ["MATARIAL"]);
      this.dataList.plantList = await this._getDataList("SP_LST_SH20180_NOCACHE", ["PLANT"]);
    },

    async report(type) {
      let report = this.modelVal.TYPE == 1 ? "rpt_SH20180_1" : "rpt_SH20180_2";
      try{
        this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
          template: "report/SH/20/" + report + ".xlsx",
          excel: JSON.stringify([{
            sheet: 1,               
            insertRange: [{
              range: "A3:B3", proc: "SP_RPT_INFO_SH20180_NOCACHE", params: [this.modelVal.DATE_TYPE, this.modelVal.FROM_DATE, this.modelVal.TO_DATE]
            }],
            insertRows: [{
              startRow: 5, proc: "SP_RPT_SH20180_NOCACHE", params: [this.modelVal.DATE_TYPE, this.modelVal.FROM_DATE, this.modelVal.TO_DATE, this.modelVal.TCO_ITEMGROUP_PK, this.modelVal.PARTNER_SUPPLIER_PK, this.modelVal.TCO_BUSPLACE_PK]
            }]
          }]),
          convert: type}
        }), report + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
};
</script>
