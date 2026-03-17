<template>
<v-container fluid class="px-2 pt-0" v-resize="onResize">
  <v-card class="pa-2 pt-0">
    <v-row align="center" justify="space-between" class="pt-2">
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('company')" v-model="lstCompany" :lstData="dataList.lstCompany1" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col cols="1" class="pt-0">
        <BaseDatePicker v-model="dtDateFrom" start :label="$t('date_from')"></BaseDatePicker>
      </v-col>
      <v-col cols="1" class="pt-0">
        <BaseDatePicker v-model="dtDateTo" default :label="$t('date_to')"></BaseDatePicker>
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseInput :label="$t('item')" v-model="txtItem" />
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseInput :label="$t('mold')" v-model="txtMold" />
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseInput :label="$t('lot_no')" v-model="txtLotNo" />
      </v-col>
      <v-col cols="2" class="pt-0">
        <v-row justify="end" class="mr-1">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)" />
        </v-row>
      </v-col>
    </v-row>
  </v-card>
  <v-row align="center" justify="space-between" class="pa-1">
    <v-col cols="12" class="pa-1">
      <DataGridView ref="grdDetail31" column-resizing-mode="widget" :auto_load="false" select_mode="MultipleHideBox" :max_height="this.windowHeight * 0.73" :header="[
              {dataField: 'SEQ', width: 50,caption: this.$t('seq'),allowEditing: false },
              {dataField: 'REQ_DATE', width: 80,caption: this.$t('req_date'),allowEditing: false, dataType: 'date'},
              {dataField: 'PROCESS_NAME', width: 180,caption: this.$t('process'),allowEditing: false},
              {dataField: 'LINE_NAME', width: 180,caption: this.$t('line'),allowEditing: false},
              {dataField: 'ITEM_CODE', width: 100,caption: this.$t('item_code'),allowEditing: false},
              {dataField: 'ITEM_NAME', width: 300,caption: this.$t('item_name'),allowEditing: false},
              {dataField: 'MOLD_CODE', width: 100,caption: this.$t('mold_id'),allowEditing: false},
              {dataField: 'LOT_NO', width: 80,caption: this.$t('lot_no'),allowEditing: false},
              {dataField: 'WORK_SHIFT', width: 80,caption: this.$t('shift'),allowEditing: false},
              {dataField: 'INSPECT_TIME', width: 100,caption: this.$t('insp_time_zone'),allowEditing: false},
              {dataField: 'INSPECTOR_NM', width: 180,caption: this.$t('inspector'),allowEditing: false},
              {dataField: 'FINAL_RESULT', width: 120,caption: this.$t('final_result'),allowEditing: false},
              {dataField: 'PK', width: 1,caption: this.$t('pk'),allowEditing: false, visible: false},
              {dataField: 'TLG_WI_PLAN_PK', width: 1,caption: this.$t('tlg_wi_plan_pk'),allowEditing: false, visible: false},
              {dataField: 'TIME_COL', width: 1,caption: this.$t('time_col'),allowEditing: false, visible: false},
            ]" sel_procedure="LG_SEL_9620120_01_1" :filter_paras="[ lstCompany, dtDateFrom, dtDateTo, txtItem, txtMold, txtLotNo, txtParam1,txtParam2,txtParam3 ]" @onRowPrepared="onRowPreparedGrid31" @setDataSource="onAfterLoad" @cellDblClick="onDbClick01" />
    </v-col>
  </v-row>

  <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <InspectionPOP ref="refInspPOP" :objSend="objSend"></InspectionPOP>
</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import InspectionPOP from "@/pages/96/20/9620110_1";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    InspectionPOP
  },
  data: () => ({
    objSend: {
      TLG_WI_PLAN_PK:null,
      COL_CD:null,
      POP: true
    },
    isBegin: 1,
    dataList: {
      lstCompany1: [],
      lstWHGroup: [],
      lstLine: [],
      lstWareHouse: [],
      lstWHTree: [],
      lstItemGroup: [],
      lstDataType: [{ PK: 1, TEXT: 'Machine' }, { PK: 2, TEXT: 'Product' }]
    },
    isShowMess: "N",
    selectedTab: "1",
    dtDateFrom: "",
    dtDateTo: "",
    lstCompany: "",
    txtCustomerPK: "",
    txtCustomerName: "",
    lstDataType: 1,
    lstWareHouse: "",
    txtItem: "",
    txtLotNo: "",
    txtMold: "",
    txtParam1: "",
    txtParam2: "",
    txtParam3: "",
    isShowHideLotNo: "N",
    isShowHideCols: "Y",
    lstHeader01: [],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    this.BodyInit();
    this.limitHeight();
  },

  watch: {

  },

  mounted() {

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {
    onDbClick01(row) {
      this.objSend.TLG_WI_PLAN_PK = row.data.TLG_WI_PLAN_PK
      this.objSend.COL_CD = row.data.TIME_COL
      this.$refs.refInspPOP.dialogIsShow = true;
    },
    async BodyInit() {
      this.getCompany();
    },

    limitHeight() {
      this.limitHeight01 = this.windowHeight - 250;
      this.limitHeight02 = this.windowHeight - 250;
    },

    onAfterLoad() {

    },

    //==============================================================================
    OnChangeType() {
      if (this.isBegin == 0) {
        this.$refs.grdDetail31.loadData();
      }
    },

    OnSearch(obj) {
      //this.getHeader01(obj);
      this.$refs.grdDetail31.loadData();
      if (this.isBegin == 1) {
        this.isBegin = 0;
      }

    },

    onRowPreparedGrid31(e) {
      if (e.rowType === "data") {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },

    onRowPreparedGrid_ALL(e) {
      if (e.rowType === "data") {
        if (e.data.ROW_ORD === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";

        } else if (e.data.ROW_ORD === 3) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FF0000";
        } else if (e.data.ROW_ORD === 5) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#00FF00";
        }
      }
    },

    async getCompany() {
      const dso = {
        type: "list",
        selpro: "sys_sel_list_company",
        para: [this.user.PK] //type array[]
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.lstCompany = this.dataList.lstCompany1[0]["PK"];
      }
    },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
