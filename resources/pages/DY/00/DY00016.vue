<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('buyer_name')" v-model="txtPara1" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('customer_name')" v-model="txtPara1" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('destination_name')" v-model="txtPara1" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('part_name')" v-model="txtPara1" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('goods_name')" v-model="txtPara1" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <BaseInput :label="$t('color_name')" v-model="txtPara1" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00016_1_NOCACHE" :filter_paras="[
          this.txtBuyerName,
          this.txtCustomerName,
          this.txtDestinationName,
          this.txtPartName,
          this.txtGoodsName,
          this.txtColorName,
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
    txtBuyerName: "",
    txtCustomerName: "",
    txtDestinationName: "",
    txtPartName: "",
    txtGoodsName: "",
    txtColorName: "",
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
          dataField: "KIND_ORDER",
          caption: this.$t("kind_order"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_GOODS",
          caption: this.$t("kind_goods"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ORDER_DATE",
          caption: this.$t("order_date"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "BUYER_ID",
          caption: this.$t("buyer_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "BUYER_NAME",
          caption: this.$t("buyer_name"),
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
          dataField: "ORDER_NO",
          caption: this.$t("order_no"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ORDER_PO",
          caption: this.$t("order_po"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "DELIVERY",
          caption: this.$t("delivery"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PAYMENT1",
          caption: this.$t("payment1"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PAYMENT2",
          caption: this.$t("payment2"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PAYMENT3",
          caption: this.$t("payment3"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "DESTINATION_ID",
          caption: this.$t("destination_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "DESTINATION_NAME",
          caption: this.$t("destination_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "GOODS_SEQUENCE",
          caption: this.$t("goods_sequence"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "PART_NAME",
          caption: this.$t("part_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "GOODS_ID",
          caption: this.$t("goods_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "GOODS_NAME",
          caption: this.$t("goods_name"),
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
          dataField: "COLOR_NO",
          caption: this.$t("color_no"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COLOR_SEQUENCE",
          caption: this.$t("color_sequence"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "ORDER_STYLE",
          caption: this.$t("order_style"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COLOR_NAME",
          caption: this.$t("color_name"),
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
          dataField: "KGS",
          caption: this.$t("kgs"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "YDS",
          caption: this.$t("yds"),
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
