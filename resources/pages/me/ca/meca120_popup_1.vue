<template>
<v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("detail_by_box") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <BaseGridView ref="grdDetail01" :header="grdHeader01" sel_procedure="LG_SEL_MECA120_01_1_NOCACHE" :multiselect="true" :headertype="1" :columnsresize="false" :showaggregates="true" :showstatusbar="true" selectionmode="checkbox" :autocheckbox="false" :fixselectionmode="'checkbox'" :autoresize="false" :label-right="defect_label" :filter_paras="filterPara01" :height="gridHeight" upd_procedure="" :editable="true" :update_paras="[]" />
      </v-row>
      <v-row dense>
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

  
<script>
import moment from "moment";

export default {
  layout: "default",
  middleware: "user",
  props: {
    objSend: {
      type: Object,
      default: () => {
        return {}
      },
    },
  },

  components: {},

  data: () => ({
    defect_label: "",
    set_shift_list:[],
    currentDate: moment(new Date()).format("YYYYMMDD"),
    dialogIsShow: false,
    itemCell: {},
  }),

  async created() {
    let shiftData = await this._callProcedure("GSF20_LG_SYS_SEL_WORKSHIFT");
    this.set_shift_list = [...shiftData];
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        // bi loi delay nen phai setimeout, code chay nhanh nen chua kip load ref cua popup.
        setTimeout(() => {
          this.$refs.grdDetail01.loadData();
        }, 10);
      }
    },
  },

  mounted() {
  },

  computed: {
    gridHeight() {
      return this.formContainerHeight * 0.85;
    },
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
    grdHeader01() {
      // PK,LINE_NAME,WORK_SHIFT,ITEM_CODE,MOLD_NAME,TLG_MA_MOLD_CAVITY_PK,WI_QTY,BARCODE_NO,HHMM_FROM,HHMM_TO,PROD_QTY,GOOD_QTY,NG_QTY
      return [
      { field: "PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false },  
      { field: "ITEM_NAME", width: 250, title: this.$t("item_name"), alignment: "left", type: "text", visible: this.isShowHideCols, pinned: true }, 
      { field: "BARCODE_NO", width: 160, title: this.$t("barcode_no"), alignment: "left", type: "text", visible: true, pinned: true }, 
      { field: "ITEM_BC", width: 120, title: this.$t("pallet_id"), alignment: "left", visible: this.isShowHideCols, pinned: true }, 
      { field: "LOCATION_NAME", width: 120, title: this.$t("rack_location"), alignment: "left", visible: this.isShowHideCols, pinned: true }, 
      { field: "LINE_ID", width: 50, title: this.$t("line_id"), alignment: "left", type: "text", pinned: true }, 
      { field: "CAVITY_CODE", width: 60, title: this.$t("cav_code"), alignment: "left", type: "text", }, 
      { field: "EMP_NAME", width: 140, title: this.$t("emp_name"), alignment: "left", type: "text", },  
      { field: "HHMM_FROM", width: 80, title: this.$t("start_time"), alignment: "center", type: "time", cellclassname: () => { return "sum2"; }, allowEditing: true, }, 
      { field: "HHMM_TO", width: 80, title: this.$t("end_time"), alignment: "center", type: "time", cellclassname: () => { return "sum3"; }, allowEditing: true, }, 
      { field: "BARCODE_QTY", width: 100, title: this.$t("qty_per_box"), alignment: "left", type: "number", summaryType: 'sum' }, 
      { field: "PROD_QTY", width: 100, title: this.$t("production_qty"), alignment: "left", type: "number", allowEditing: true, summaryType: 'sum' }, 
      { field: "GOOD_QTY", width: 100, title: this.$t("good_qty"), alignment: "left", type: "number", allowEditing: true, summaryType: 'sum' }, 
      { field: "NG_QTY", width: 100, title: this.$t("defect_qty"), alignment: "left", type: "number", allowEditing: false, summaryType: 'sum' }, 
      { field: "STATUS", width: 150, title: this.$t("status"), alignment: "left", visible: false }, 
      { field: "STATUS_NM", width: 100, title: this.$t("status"), alignment: "center", allowEditing: false, }, 
      { field: "MOD_BY", width: 180, title: this.$t("mod_by"), alignment: "left", visible: true }, 
      { field: "WORK_DT", width: 110, title: this.$t("work_date"), alignment: "center", type: "date", allowEditing: true, }, 
      { field: "WORK_SHIFT", width: 70, title: this.$t("work_shift"), alignment: "center", type: "text", allowEditing: true, lookup: { dataSource: this.set_shift_list, displayExpr: 'TEXT', valueExpr: 'CODE' } }, 
      { field: "ITEM_CODE", width: 100, title: this.$t("item_code"), alignment: "left", type: "text" }, 
      { field: "MOLD_CODE", width: 100, title: this.$t("mold_id"), alignment: "left", type: "text", },  
      { field: "WI_QTY", width: 60, title: this.$t("wi_qty"), alignment: "left", type: "number", },  
      { field: "TLG_IT_ITEM_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "TLG_PB_WORK_PROCESS_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "TLG_PB_LINE_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "TLG_ROUTING_ITEM_D_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "P_TLG_ROUTING_WI_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false },  
      { field: "PARENT_PK", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }, 
      { field: "THR_EMP_PK_03", width: 150, title: this.$t("pk"), alignment: "left", type: "number", visible: false }
      ];
    },
    filterPara01(){
      // return [this.selected_process, this.work_date,this.work_date_to,this.txtItemPK, this.selected_status, this.pallet_bc_search, this.box_bc_search]
      return [this.objSend.WORK_PROCESS, this.objSend.WORK_DATE,this.objSend.WORK_DATE,this.objSend.TLG_IT_ITEM_PK, this.objSend.STATUS, this.objSend.PALLET_LABEL, this.objSend.BOX_LABEL]
    }
  },

  methods: {
    onClick(action) {
      // switch (action) {
      //   case "search":
      //     this.$refs.grdView.loadData();
      //     break;
      //   case "select":
      //     let _data = [this.itemCell];
      //     this.$emit("callBackData", _data);
      //     this.dialogIsShow = false;
      //     break;
      // }
    },
  },
};
</script>

  
<style>
  </style>
