<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('key_code')" v-model="txtKeyCode" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('inout_id')" v-model="txtInoutId" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('inout_kind')" v-model="txtInoutKind" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('item_kind')" v-model="txtItemKind" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('order_no')" v-model="txtOrderNo" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="txtInoutDate" :label="$t('inout_date')" class="px-0" default></BaseDatePicker>
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00028_1_NOCACHE" :filter_paras="[
        this.txtKeyCode,
        this.txtInoutId,
        this.txtInoutKind,
        this.txtItemKind,
        this.txtOrderNo,
        this.txtInoutDate,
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
    txtInoutId: "",
    txtInoutKind: "",
    txtItemKind: "",
    txtOrderNo: "",
    txtInoutDate: "",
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
          dataField: "INOUT_ID",
          caption: this.$t("inout_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "INOUT_KIND",
          caption: this.$t("inout_kind"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ITEM_KIND",
          caption: this.$t("item_kind"),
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
          dataField: "GOODS_GOODS_SEQUENCE",
          caption: this.$t("goods_goods_sequence"),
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
          dataField: "INOUT_DATE",
          caption: this.$t("inout_date"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MATERIAL_ID",
          caption: this.$t("material_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MATERIAL_NAME",
          caption: this.$t("material_name"),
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
          dataField: "WAREHOUSE_ID",
          caption: this.$t("warehouse_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WAREHOUSE_NAME",
          caption: this.$t("warehouse_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ITEM_LOTNO",
          caption: this.$t("item_lotno"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ITEM_COLOR",
          caption: this.$t("item_color"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ITEM_GRADE",
          caption: this.$t("item_grade"),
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
