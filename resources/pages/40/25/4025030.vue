<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="4">
      <v-row class="pt-1" dense>
        <v-col md="8">
          <BaseSelect :label="$t('item_group')" v-model="itemGroup" :lstData="lstGroupItem" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('all')" />
        </v-col>
        <v-col md="4" class="d-flex align-center">
          <div class="d-flex justify-end">
            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')" />
          </div>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="8">
          <BaseInput :label="$t('item')" v-model="txtItem" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="4"> </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <!-- grd search -->
        <DataGridView column-resizing-mode="widget" ref="grdSearch" :max_height="limitHeightGrd" :header="headerSearch" sel_procedure="LG_SEL_4025030_1" :filter_paras="[itemGroup, txtItem]" @cellClickData="onClickCellGrd1"></DataGridView>
      </v-row>
    </v-col>
    <v-col md="8">
      <!-- grd detail -->
      <v-row dense>
        <v-col md="2">
          <p>{{ this.$t("item") }}: {{ this.txtItemCode }}</p>
        </v-col>
        <v-col md="2">
          <p>{{ this.$t("bom_uom") }}: {{ this.txtBomUom }}</p>
        </v-col>
        <v-col md="2">
          <p>{{ this.$t("active") }}: {{ this.txtActive }}</p>
        </v-col>
        <v-col md="2">
          <BaseSelect :label="$t('report')" v-model="itemReport" :lstData="lstReport" item-value="VAL2" item-text="NAME" />
        </v-col>
        <v-col md="1"> </v-col>
        <v-col md="3">
          <div class="d-flex justify-center">
            <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onClick('print_detail')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <DataGridView column-resizing-mode="widget" ref="grdDetail" :max_height="limitHeightGrd" :header="headerDetail" sel_procedure="LG_SEL_4025030_2" :filter_paras="[itemPK]"></DataGridView>
      </v-row>
    </v-col>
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
    itemGroup: "",
    lstGroupItem: [],
    txtItem: "",
    headerSearch: [],
    headerDetail: [],
    itemReport: "",
    lstReport: [],
    itemPK: "",
    txtItemCode: "",
    txtBomUom: "",
    txtActive: "",
  }),
  async created() {
    await this.getDataList();
    await this.initHeaderGrid();
  },

  mounted() {},
  watch: {},

  computed: {
    limitHeightGrd() {
      return this.windowHeight * 0.77;
    },
    limitHeightGrdDetail() {
      return this.windowHeight * 0.87;
    },
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    onClickCellGrd1(data) {
      this.itemPK = data.ITEM_PK;
      this.txtItemCode = data.ITEM_CODE;
      this.txtBomUom = data.BOM_UOM;
      this.txtActive = data.ACTIVE_YN;
      this.$refs.grdDetail.loadData();
    },
    onClick(str = "") {
      switch (str) {
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "print_detail":
          break;
        case "asd":
          break;
      }
    },
    async getDataList() {
      this.lstGroupItem = await this._getItemGroup();
      this.lstReport = await this._getDataList("LG_SEL_4025030_RP", [ "REPORT", "LEAF", ]);
      this.itemReport = this.lstReport[0].VAL2;
    },
    initHeaderGrid() {
      this.headerSearch = [
        { dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_PK", caption: this.$t("item_pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, visible: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, visible: true, },
        { dataField: "UOM", caption: this.$t("uom"), allowEditing: false, visible: true, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: false, visible: true, },
        { dataField: "BOM_VERSION", caption: this.$t("bom_version"), allowEditing: false, visible: true, },
        { dataField: "BOM_NAME", caption: this.$t("bom_name"), allowEditing: false, visible: true, },
        { dataField: "BOM_TYPE", caption: this.$t("bom_type"), allowEditing: false, visible: true, },
        { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), allowEditing: false, visible: true, },
        { dataField: "APPLY_FROM", caption: this.$t("apply_from"), allowEditing: false, visible: true, dataType: "date", },
        { dataField: "APPLY_TO", caption: this.$t("apply_to"), allowEditing: false, visible: true, dataType: "date", },
      ];
      this.headerDetail = [
        { dataField: "T_LEVEL", caption: this.$t("t_level"), allowEditing: false, visible: true, },
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, visible: true, },
        { dataField: "WP_NAME", caption: this.$t("wp_name"), allowEditing: false, visible: true, },
        { dataField: "SOURCING_TYPE", caption: this.$t("sourcing_type"), allowEditing: false, visible: true, },
        { dataField: "PARENT_ITEM_PK", caption: this.$t("parent_item_pk"), allowEditing: false, visible: false, },
        { dataField: "PARENT_ITEM_CODE", caption: this.$t("parent_item_code"), allowEditing: false, visible: false, },
        { dataField: "PARENT_ITEM_NAME", caption: this.$t("parent_item_name"), allowEditing: false, visible: false, },
        { dataField: "PARENT_ITEM_UOM", caption: this.$t("parent_item_uom"), allowEditing: false, visible: false, },
        { dataField: "ITEM_PK", caption: this.$t("item_pk"), allowEditing: false, visible: false, },
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, visible: true, },
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, visible: true, },
        { dataField: "ITEM_UOM", caption: this.$t("item_uom"), allowEditing: false, visible: true, },
        { dataField: "BOM_UOM", caption: this.$t("bom_uom"), allowEditing: false, visible: false, },
        { dataField: "LOT_QTY", caption: this.$t("lot_qty"), allowEditing: false, visible: true, },
        { dataField: "NEED_QTY", caption: this.$t("need_qty"), allowEditing: false, visible: true, },
        { dataField: "NEED_QTY_LEVEL", caption: this.$t("level_need_qty"), allowEditing: false, visible: true, },
        { dataField: "LOSS_RATE", caption: this.$t("loss_rate"), allowEditing: false, formatFloat: 2, dataType: "number", visible: true, },
        { dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: false, visible: true, },
        { dataField: "CONS_QTY_LEVEL", caption: this.$t("level_cons_qty"), allowEditing: false, visible: true, },
        { dataField: "BOM_LOT_QTY", caption: this.$t("bom_lot_qty"), allowEditing: false, visible: false, },
        { dataField: "BOM_NEED_QTY", caption: this.$t("bom_need_qty"), allowEditing: false, visible: false, },
        { dataField: "BOM_LOSS_RATE", caption: this.$t("bom_loss_rate"), allowEditing: false, visible: false, },
        { dataField: "BOM_CONS_QTY", caption: this.$t("bom_cons_qty"), allowEditing: false, visible: false, },
        { dataField: "CREATE_BY", caption: this.$t("create_by"), allowEditing: false, visible: false, },
        { dataField: "CREATE_DT", caption: this.$t("create_dt"), allowEditing: false, visible: false, dataType: "date", },
        { dataField: "APPROVE_BY", caption: this.$t("approve_by"), allowEditing: false, visible: false, },
        { dataField: "APPROVE_DT", caption: this.$t("approve_dt"), allowEditing: false, visible: false, dataType: "date", },
        { dataField: "DESCRIPTION", caption: this.$t("remark"), allowEditing: false, visible: true, },
        { dataField: "BOM_LEAF_YN", caption: this.$t("bom_leaf_yn"), allowEditing: false, visible: true, },
      ];
    },
  },
};
</script>
