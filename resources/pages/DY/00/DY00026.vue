<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('key_code')" v-model="txtKeyCode" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('inout_id')" v-model="txtKindGood" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('inout_kind')" v-model="txtCustomer" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('item_kind')" v-model="txtGoods" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="txtRequestDate" :label="$t('request_date')" class="px-0"></BaseDatePicker>
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="txtOrderDate" :label="$t('order_date')" class="px-0"></BaseDatePicker>
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="txtPurchaseDate" :label="$t('purchase_date')" class="px-0"></BaseDatePicker>
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00026_1_NOCACHE" :filter_paras="[
          this.txtKeyCode,
          this.txtKindGood,
          this.txtCustomer,
          this.txtGoods,
          this.txtRequestDate,
          this.txtOrderDate,
          this.txtPurchaseDate,
        ]">
    </BaseGridView>
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
    txtKeyCode: "",
    txtKindGood: "",
    txtCustomer: "",
    txtGoods: "",
    txtRequestDate: "",
    txtOrderDate: "",
    txtPurchaseDate: "",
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
      }
    },
    async getDataList() {},
    initHeader() {
      this.headerGrdD = [
        {
          dataField: "KEY_CODE",
          caption: this.$t("key_code"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_GOOD",
          caption: this.$t("kind_good"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "REQUEST_DATE",
          caption: this.$t("request_date"),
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
          dataField: "PURCHASE_DATE",
          caption: this.$t("purchase_date"),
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
          dataField: "COLOR_NAME",
          caption: this.$t("color_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "LOTNO",
          caption: this.$t("lotno"),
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
          dataField: "UNIT_QUANTITY",
          caption: this.$t("unit_quantity"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "QUANTITY",
          caption: this.$t("quantity"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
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
          dataField: "EXCHANGE",
          caption: this.$t("exchange"),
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
          dataField: "INVOICE_NO",
          caption: this.$t("invoice_no"),
          width: 120,
          allowEditing: false,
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
    },
  },
};
</script>

<style>
</style>
