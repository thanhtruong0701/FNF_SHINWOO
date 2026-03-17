<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('color_no')" v-model="txtColorNo" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('worksheet_no')" v-model="txtWorksheetNo" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('worksheet_lotno')" v-model="txtWorksheetLotno" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseDatePicker v-model="txtProductDate" :label="$t('product_date')" class="px-0"></BaseDatePicker>
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('product_shift')" v-model="txtProductShift" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('half_finished_goods_name')" v-model="txtHalfFiniGoodsName" @keyPressEnter="onClick('searchD')" />
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('manufacturing_process_name')" v-model="txtManufacProName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('process_name')" v-model="txtProName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('machine_name')" v-model="txtMachineName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('product_cost_center')" v-model="txtProductCostCenter" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('product_kind')" v-model="txtProductKind" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
    <v-col md="1"> </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00021_1_NOCACHE" :filter_paras="[
          this.txtColorNo,
          this.txtWorksheetNo,
          this.txtWorksheetLotno,
          this.txtProductDate,
          this.txtProductShift,
          this.txtHalfFiniGoodsName,
          this.txtManufacProName,
          this.txtProName,
          this.txtMachineName,
          this.txtProductCostCenter,
          this.txtProductKind,
        ]">
    </BaseGridView>
  </v-row>
</v-container>
</template>

<script>
export default {
  // form tham khảo 4025000, 5070010, 8040070
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
    txtColorNo: "",
    txtWorksheetNo: "",
    txtWorksheetLotno: "",
    txtProductDate: "",
    txtProductShift: "",
    txtHalfFiniGoodsName: "",
    txtManufacProName: "",
    txtProName: "",
    txtMachineName: "",
    txtProductCostCenter: "",
    txtProductKind: "",
    headerGrdD: [],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {},

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdD() {
      return this.windowHeight * 0.8;
    },
  },

  methods: {
    onClick(action) {
      switch (action) {
        case "searchD":
          this.$refs.grdViewD.loadData();
          break;
        case "select":
          this.$refs.grdViewD.loadData();
          break;
        case "excel":
          this.$refs.grdViewD.loadData();
          break;
      }
    },
    async getDataList() {},
    initHeader() {
      this.headerGrdD = [{
          dataField: "KEY_CODE",
          caption: this.$t("key_code"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PRODUCT_ID",
          caption: this.$t("product_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COLOR_NO",
          caption: this.$t("color_no"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WORKSHEET_NO",
          caption: this.$t("worksheet_no"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WORKSHEET_LOTNO",
          caption: this.$t("worksheet_lotno"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PRODUCT_DATE",
          caption: this.$t("product_date"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PRODUCT_SHIFT",
          caption: this.$t("product_shift"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "HALF_FINISHED_GOODS_ID",
          caption: this.$t("half_finished_goods_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "HALF_FINISHED_GOODS_NAME",
          caption: this.$t("half_finished_goods_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MANUFACTURING_PROCESS_ID",
          caption: this.$t("manufacturing_process_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MANUFACTURING_PROCESS_NAME",
          caption: this.$t("manufacturing_process_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PROCESS_ID",
          caption: this.$t("process_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MACHINE_ID",
          caption: this.$t("machine_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MACHINE_NAME",
          caption: this.$t("machine_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "UNIT_QUANTITY",
          caption: this.$t("unit_quantity"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PRODUCT_TIME",
          caption: this.$t("product_time"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 1,
        },
        {
          dataField: "PRODUCT_COST_CENTER",
          caption: this.$t("product_cost_center"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PRODUCT_KIND",
          caption: this.$t("product_kind"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PRODUCT_NUMBER",
          caption: this.$t("product_number"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "PRODUCT_CHECK",
          caption: this.$t("product_check"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "JUL",
          caption: this.$t("jul"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "BOX",
          caption: this.$t("box"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "CONE",
          caption: this.$t("cone"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "KGS",
          caption: this.$t("kgs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "YDS",
          caption: this.$t("yds"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "MTS",
          caption: this.$t("mts"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "LBS",
          caption: this.$t("lbs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "PCS",
          caption: this.$t("pcs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "DEFECTIVE_JUL",
          caption: this.$t("defective_jul"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "DEFECTIVE_CONE",
          caption: this.$t("defective_cone"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "DEFECTIVE_KGS",
          caption: this.$t("defective_kgs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "DEFECTIVE_YDS",
          caption: this.$t("defective_yds"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "DEFECTIVE_MTS",
          caption: this.$t("defective_mts"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "DEFECTIVE_LBS",
          caption: this.$t("defective_lbs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "DEFECTIVE_PCS",
          caption: this.$t("defective_pcs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "DEFECTIVE_QTY",
          caption: this.$t("defective_qty"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
        },
        {
          dataField: "ISUD",
          caption: this.$t("isud"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WORKPLACE",
          caption: this.$t("workplace"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "TRANSMIT_TIME",
          caption: this.$t("transmit_time"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "RECEIVE_TIME",
          caption: this.$t("receive_time"),
          width: 120,
          allowEditing: false,
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
