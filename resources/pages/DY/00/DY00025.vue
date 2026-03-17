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
      <BaseInput :label="$t('worksheet_lotno')" v-model="txtWworksheetLotno" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('goods_name')" v-model="txtGoodsName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('half_finished_goods_name')" v-model="txtHalfFinishedGoodsName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <BaseInput :label="$t('warehouse_name')" v-model="txtWarehouseName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00025_1_NOCACHE" :filter_paras="[
          this.txtColorNo,
          this.txtWorksheetNo,
          this.txtWworksheetLotno,
          this.txtGoodsName,
          this.txtHalfFinishedGoodsName,
          this.txtWarehouseName,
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
    txtWworksheetLotno: "",
    txtGoodsName: "",
    txtHalfFinishedGoodsName: "",
    txtWarehouseName: "",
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
        allowEditing: false,
      },
      {
        dataField: "INOUT_ID",
        caption: this.$t("inout_id"),
        allowEditing: false,
      },
      {
        dataField: "INOUT_KIND",
        caption: this.$t("inout_kind"),
        allowEditing: false,
      },
      {
        dataField: "ITEM_KIND",
        caption: this.$t("item_kind"),
        allowEditing: false,
      },
      {
        dataField: "ORDER_NO",
        caption: this.$t("order_no"),
        allowEditing: false,
      },
      {
        dataField: "GOODS_GOODS_SEQUENCE",
        caption: this.$t("goods_goods_sequence"),
        allowEditing: false,
      },
      {
        dataField: "COLOR_NO",
        caption: this.$t("color_no"),
        allowEditing: false,
      },
      {
        dataField: "WORKSHEET_NO",
        caption: this.$t("worksheet_no"),
        allowEditing: false,
      },
      {
        dataField: "WORKSHEET_LOTNO",
        caption: this.$t("worksheet_lotno"),
        allowEditing: false,
      },
      {
        dataField: "INOUT_DATE",
        caption: this.$t("inout_date"),
        allowEditing: false,
      },
      {
        dataField: "HALF-FINISHED_GOODS_ID",
        caption: this.$t("half-finished_goods_id"),
        allowEditing: false,
      },
      {
        dataField: "HALF-FINISHED_GOODS_NAME",
        caption: this.$t("half-finished_goods_name"),
        allowEditing: false,
      },
      {
        dataField: "GOODS_ID",
        caption: this.$t("goods_id"),
        allowEditing: false,
      },
      {
        dataField: "GOODS_NAME",
        caption: this.$t("goods_name"),
        allowEditing: false,
      },
      {
        dataField: "WAREHOUSE_ID",
        caption: this.$t("warehouse_id"),
        allowEditing: false,
      },
      {
        dataField: "WAREHOUSE_NAME",
        caption: this.$t("warehouse_name"),
        allowEditing: false,
      },
      {
        dataField: "ITEM_LOTNO",
        caption: this.$t("item_lotno"),
        allowEditing: false,
      },
      {
        dataField: "ITEM_GRADE",
        caption: this.$t("item_grade"),
        allowEditing: false,
      },
      {
        dataField: "UNIT_QUANTITY",
        caption: this.$t("unit_quantity"),
        allowEditing: false,
      },
      {
        dataField: "JUL",
        caption: this.$t("jul"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 0,
      },
      {
        dataField: "BOX",
        caption: this.$t("box"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 0,
      },
      {
        dataField: "CONE",
        caption: this.$t("cone"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 0,
      },
      {
        dataField: "KGS",
        caption: this.$t("kgs"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 4,
      },
      {
        dataField: "YDS",
        caption: this.$t("yds"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 4,
      },
      {
        dataField: "MTS",
        caption: this.$t("mts"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 4,
      },
      {
        dataField: "LBS",
        caption: this.$t("lbs"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 4,
      },
      {
        dataField: "PCS",
        caption: this.$t("pcs"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 0,
      },
      {
        dataField: "QTY",
        caption: this.$t("qty"),
        allowEditing: false,
        dataType: "number",
        formatFloat: 4,
      },
      {
        dataField: "ISUD",
        caption: this.$t("isud"),
        allowEditing: false,
      },
      {
        dataField: "WORKPLACE",
        caption: this.$t("workplace"),
        allowEditing: false,
      },
      {
        dataField: "TRANSMIT_TIME",
        caption: this.$t("transmit_time"),
        allowEditing: false,
      },
      {
        dataField: "RECEIVE_TIME",
        caption: this.$t("receive_time"),
        allowEditing: false,
      }];
    },
  },
};
</script>

<style>
</style>
