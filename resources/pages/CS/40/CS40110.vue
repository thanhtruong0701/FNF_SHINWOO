<template>
  <v-container>
    <v-row dense>
      <v-col md="2">
        <GwImportExcelFile :label="$t('import_file_excel')" :impTempFile="imp_template_file" :impProc="imp_store_prod" :impStartRow="3" :impEndCol="impEndCol" :impAddParam="[]" @onAfterImport="onAfterImport"></GwImportExcelFile>
      </v-col>
    </v-row>
    <v-row dense>
      <DataGridView column-resizing-mode="widget" ref="grdD" :header="headerGrdD" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightGrdD" sel_procedure="LG_SEL_CS40110_1_NC" upd_procedure="" @cellDblClick="selectInquiryRow" @row-updated="onCheckUpdated" @onCellPrepared="onCellPreparedgridContainer" @cellClick="OncellClickGridLeft" :filter_paras="['']" :update_paras="['ITEM_NAME']" />
    </v-row>
  </v-container>
  </template>

<script>
import moment from "moment";
import GwImportExcelFile from '@/components/control/GwImportExcelFile.vue';

export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default: () => {
        return []
      },
    },
  },

  components: {
    GwImportExcelFile
  },

  data: () => ({
    imp_validate: "",
    impEndCol: 59,
    imp_template_file: 'report/CS/40/imp_CS40110_DO.xlsx',
    imp_store_prod: 'LG_IMP_CS40110_DO_NC',
    currentDate: moment(new Date()).format("YYYYMMDD"),
    headerGrdD: [],
    dialogIsShow: false,
    itemCell: {},
  }),

  async created() {
    this.initHeader()
  },

  watch: {},

  mounted() { },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdD() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },

  methods: {
    onAfterImport(obj) {
      this.onClick("search")
    },
    onClickCell(cell) {
      this.itemCell = cell.data;
    },
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdD.loadData();
          break;
        case "select":
          let _data = [this.itemCell];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() { },
    initHeader() {
      this.headerGrdD = [
      { dataField: "SALES_DOC", caption: this.$t("sales_doc"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SOLD_TO_PT", caption: this.$t("sold_to_pt"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SOLD_TO_PARTY_NAME", caption: this.$t("sold_to_party_namE"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SHIP_TO_PA", caption: this.$t("ship_to_pa"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SHIP_TO_PARTY_NAME", caption: this.$t("ship_to_party_namE"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "KEY_CUSTOM_1", caption: this.$t("key_custom_1"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "KEY_CUSTOM_2", caption: this.$t("key_custom_2"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "ITEM", caption: this.$t("item"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "RO_NO", caption: this.$t("ro_no"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "DATE_1", caption: this.$t("date_1"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "CONSIGNOR_ID", caption: this.$t("consignor_id"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "TRUCK_CONT_NO", caption: this.$t("truck_cont_no"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "MATERIAL", caption: this.$t("material"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "DESCRIPTION", caption: this.$t("description"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "MANUFACTURE_DATE", caption: this.$t("manufacture_date"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "EXPIRED_DATE", caption: this.$t("expired_date"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "REMARK_1", caption: this.$t("remark_1"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "PLNT", caption: this.$t("plnt"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SLOC", caption: this.$t("sloc"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "ORDER_QTY", caption: this.$t("order_qty"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "OLD_CONFIR", caption: this.$t("old_confir"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "CUM_CF_QTY", caption: this.$t("cum_cf_qty"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "PLAN_1", caption: this.$t("plan_1"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "OOS", caption: this.$t("oos"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "RESERVATION", caption: this.$t("reservation"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "OVCS", caption: this.$t("ovcs"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "UOM", caption: this.$t("uom"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "DIFFERENCE", caption: this.$t("difference"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "REASON_DES", caption: this.$t("reason_des"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "GROSS_BY_KG", caption: this.$t("gross_by_kg"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "NET_VALUE", caption: this.$t("net_value"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "AVAILABLE", caption: this.$t("available"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "GROSS_WEIG", caption: this.$t("gross_weig"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "NET_WEIGHT", caption: this.$t("net_weight"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "ON_1", caption: this.$t("on_1"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "OLD_GOODS", caption: this.$t("old_goods"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "OLD_SCHEDU", caption: this.$t("old_schedu"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "BOP_DATE", caption: this.$t("bop_date"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "BOP_NAME", caption: this.$t("bop_name"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "BOP_USER", caption: this.$t("bop_user"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SORG", caption: this.$t("sorg"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SATY", caption: this.$t("saty"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "TIME_1", caption: this.$t("time_1"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "SU", caption: this.$t("su"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "BUN", caption: this.$t("bun"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "DPRIO", caption: this.$t("dprio"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "PO_NUMBER", caption: this.$t("po_number"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "PROD_HIERARCHY", caption: this.$t("prod_hierarchy"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "ITCA", caption: this.$t("itca"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "MAT_AV_DT", caption: this.$t("mat_av_dt"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "GI_DATE", caption: this.$t("gi_date"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "NET_PRICE", caption: this.$t("net_price"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "CURR", caption: this.$t("curr"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "KEY_CUSTOM_3", caption: this.$t("key_custom_3"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "KEY_CUSTOM_4", caption: this.$t("key_custom_4"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "DLV_DATE", caption: this.$t("dlv_date"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "REASON", caption: this.$t("reason"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "BEFORE_BOP", caption: this.$t("before_bop"), width: 120, allowEditing: false, hidden: false, }, 
      { dataField: "AFTER_BOP", caption: this.$t("after_bop"), width: 120, allowEditing: false, hidden: false, }
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     visible: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //		summaryType: 'sum', // datagridview
      //   },
    },
  },
};
</script>

<style></style>
