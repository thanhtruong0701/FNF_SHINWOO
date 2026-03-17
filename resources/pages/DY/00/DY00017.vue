<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('p_manufacturing_process_name')" v-model="txtManufacProName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('p_customer')" v-model="txtCustomer" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('p_half_finished_goods_name')" v-model="txtHalfFinishGoodsName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00017_1_NOCACHE" :filter_paras="[this.txtManufacProName, this.txtCustomer, this.txtHalfFinishGoodsName]">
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
    txtManufacProName: "",
    txtCustomer: "",
    txtHalfFinishGoodsName: "",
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
          dataField: "COLOR_NO",
          caption: this.$t("color_no"),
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
          dataField: "MANUFACTURING_PROCESS_SEQUENCE",
          caption: this.$t("manufacturing_process_sequence"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "CUSTOMER",
          caption: this.$t("customer"),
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
          dataField: "HALF_FINISHED_GOODS_COLOR",
          caption: this.$t("half_finished_goods_color"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "NEED_KGS",
          caption: this.$t("need_kgs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "NEED_YDS",
          caption: this.$t("need_yds"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "NET_KGS",
          caption: this.$t("net_kgs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "NET_YDS",
          caption: this.$t("net_yds"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "NET_QUANTITY",
          caption: this.$t("net_quantity"),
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
          formatFloat: 5,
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
          dataField: "PUT_HALF_FINISHED_GOODS_ID",
          caption: this.$t("put_half_finished_goods_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PUT_HALF_FINISHED_GOODS_NAME",
          caption: this.$t("put_half_finished_goods_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PUT_HALF_FINISHED_GOODS_COLOR",
          caption: this.$t("put_half_finished_goods_color"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PUT_RATE",
          caption: this.$t("put_rate"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "PUT_LOSS",
          caption: this.$t("put_loss"),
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
