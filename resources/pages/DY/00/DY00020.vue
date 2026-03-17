<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('half_finished_goods_name')" v-model="txtHalfFinishGoodsName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('manufacturing_process_name')" v-model="txtManufacProName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('customer_name')" v-model="txtCustomerName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00020_1_NOCACHE" :filter_paras="[this.txtHalfFinishGoodsName, this.txtManufacProName,this.txtCustomerName]">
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
    txtHalfFinishGoodsName: "",
    txtManufacProName: "",
    txtCustomerName: "",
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
          dataField: "ORDER_ID",
          caption: this.$t("order_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COST_CLASS_A",
          caption: this.$t("cost_class_a"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COST_CLASS_B",
          caption: this.$t("cost_class_b"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COST_CLASS_C",
          caption: this.$t("cost_class_c"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MATERIAL_NO",
          caption: this.$t("material_no"),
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
          dataField: "CUSTOMER_ID",
          caption: this.$t("customer_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "CUSTOMER_NAME",
          caption: this.$t("customer_name"),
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
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "QUANTITY",
          caption: this.$t("quantity"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "PRICE",
          caption: this.$t("price"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "AMOUNT",
          caption: this.$t("amount"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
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
