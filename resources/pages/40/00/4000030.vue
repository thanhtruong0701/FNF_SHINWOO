<template>
<v-container fluid v-resize="onResize">

  <v-row class="pt-1" dense>
    <v-col md="5">
      <v-row class="pt-1" dense>
        <v-col md="4">
          <BaseSelect :label="$t('factory')" :lstData="dataSearchLGList.factoryList" v-model="modelSearchLG.FACTORY" item-value="PK" item-text="TEXT" :text_all="$t('all')" />
        </v-col>
        <v-col md="8" class="d-flex justify-end">
          <BaseButton icon_type="excel" @onclick="onClick('excelLG')" />
          <BaseButton icon_type="search" @onclick="onClick('searchLG')" />
          <BaseButton icon_type="new" @onclick="onClick('newLG')" />
          <BaseButton icon_type="delete" @onclick="onClick('deleteLG')" />
          <BaseButton icon_type="save" @onclick="onClick('saveLG')" />
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <DataGridView ref="grdLG" :max_height="700" :header="headerList.grdLG" sel_procedure="SP_SEL_4000030_LG" upd_procedure="SP_UPD_4000030_LG" :filter_paras="[ this.modelSearchLG.FACTORY, ]" :update_paras="[ 'PK', 'TLG_PR_FACTORY_PK', 'SEQ', 'GROUP_ID', 'GROUP_NAME', 'TLG_PB_PROCESS_PK', 'THR_WORK_GROUP_PK', 'DESCRIPTION', ]" @cellClick="onClick('grdLGClick')" />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="7">
      <v-row dense>
        <v-col md="12">
          <v-row dense>
            <v-col md="1" class="d-flex justify-start">
              <BaseButton btn_type="icon" :icon_type="showUI ? 'down' : 'up'" :btn_text="showUI ? $t('hidden') : $t('show')" @onclick="showUI = !showUI" />
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('set_warehouse')" :lstData="dataSetList.setWarehouseList" v-model="modelSetL.SET_WAREHOUSE" item-value="CODE" item-text="NAME" />
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('warehouse')" :lstData="dataSetList.warehouseList" v-model="modelSetL.WAREHOUSE" item-value="PK" item-text="NM" :text_all="$t('none')" />
            </v-col>
            <v-col md="4" class="d-flex justify-start">
              <BaseButton icon_type="set" @onclick="onClick('setL')" />
            </v-col>
            <v-col md="3" class="d-flex justify-end">
              <BaseButton icon_type="new" @onclick="onClick('newL')" />
              <BaseButton icon_type="delete" @onclick="onClick('deleteL')" />
              <BaseButton icon_type="save" @onclick="onClick('saveL')" />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <DataGridView ref="grdL" :max_height="showUI ? 350 : 700" :header="headerList.grdL" sel_procedure="SP_SEL_4000030_L" upd_procedure="SP_UPD_4000030_L" :filter_paras="[ this.modelLG.PK, ]" :update_paras="[ 'PK', 'TLG_PB_LINE_GROUP_PK', 'SEQ', 'LINE_ID', 'LINE_NAME', 'LINE_TYPE', 'USE_YN', 'TLG_PB_WORK_PROCESS_PK', 'MACHINE_QTY', 'CAPACITY_QTY', 'DAY_RUN_QTY', 'NIGHT_RUN_QTY', 'MONITOR_GROUP', 'ROUTING_GROUP', 'TCO_BUSPARTNER_PK', 'PARTNER_NAME', 'INCOME_WH_PK', 'OUTGO_WH_PK', 'LINE_INPUT_WH_PK', 'WIP_WH_PK', 'O_DEFECT_WH_PK', 'O_REWORK_WH_PK', 'MAT_WH_PK', 'TRANS_OUT_WH_PK', 'NEXT_LINE_PK', 'ATT01', 'ATT02', 'ATT03', 'ATT04', 'ATT05', 'DESCRIPTION', 'COST_LINE_YN', 'TAC_ABPL_PK', 'COST_LINE_PK', 'LINE_INPUT_LOC_PK' ]" @cellClick="onClick('grdLClick')" @cellDblClick="cellDblClickL" />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense :class="showUI ? '' : 'd-none'">
            <v-col md="12">
              <BaseTabs>
                <BaseTab :name="$t('result_point')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton icon_type="new" @onclick="onClick('newRP')" />
                      <BaseButton icon_type="delete" @onclick="onClick('deleteRP')" />
                      <BaseButton icon_type="save" @onclick="onClick('saveRP')" />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView ref="grdRP" :max_height="320" :header="headerList.grdRP" sel_procedure="SP_SEL_4000030_RP" upd_procedure="SP_UPD_4000030_RP" :filter_paras="[ this.modelL.PK, ]" :update_paras="[ 'PK', 'SEQ', 'TLG_PB_LINE_PK', 'POINT_ID', 'POINT_NAME', 'USE_YN', 'QC_YN', 'TLG_PB_WORK_PROCESS_PK', 'WP_NAME', ]" @cellDblClick="cellDblClickRP" />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('line_capacity')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton icon_type="new" @onclick="onClick('newLC')" />
                      <BaseButton icon_type="delete" @onclick="onClick('deleteLC')" />
                      <BaseButton icon_type="save" @onclick="onClick('saveLC')" />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView ref="grdLC" :max_height="320" :header="headerList.grdLC" sel_procedure="SP_SEL_4000030_LC" upd_procedure="SP_UPD_4000030_LC" :filter_paras="[ this.modelL.PK, ]" :update_paras="[ 'PK', 'TLG_PB_LINE_PK', 'TLG_IT_STITEM_PK', 'ITEM_NAME', 'THR_WORK_SHIFT', 'CAPA_QTY', 'DESCRIPTION', ]" />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('property')">
                  <v-row dense>
                    <v-col md="12" class="d-flex justify-end">
                      <BaseButton icon_type="new" @onclick="onClick('newPR')" />
                      <BaseButton icon_type="delete" @onclick="onClick('deletePR')" />
                      <BaseButton icon_type="save" @onclick="onClick('savePR')" />
                    </v-col>
                  </v-row>
                  <v-row class="pt-1" dense>
                    <v-col md="12">
                      <DataGridView ref="grdPR" :max_height="320" :header="headerList.grdPR" sel_procedure="SP_SEL_4000030_PR" upd_procedure="SP_UPD_4000030_PR" :filter_paras="[ this.modelL.PK, ]" :update_paras="[ 'PK', 'TLG_PB_LINE_PK', 'TLG_MA_ASSET_PK', 'SEQ', 'ASSET_CODE', 'ASSET_NAME', 'USE_YN', 'APPLY_FROM', 'APPLY_TO', ]" />
                    </v-col>
                  </v-row>
                </BaseTab>
              </BaseTabs>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <PartnerDialog ref="refPartner" @callBackData="callBackPartner" />
  <WorkProcessDialog ref="refWorkProcess" @callBackData="callBackWorkProcess" />
  <alert-dialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
</v-container>
</template>

<script>
import AlertDialog from '@/components/dialog/AlertDialog';
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
export default {
  layout: "default",
  middleware: "user",
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    WorkProcessDialog: () => import("@/components/dialog/WorkProcessDialog"),
    'alert-dialog': AlertDialog,
    ConfirmDialog
  },
  data: () => ({
    showUI: false,
    headerList: {
      grdLG: [],
      grdL: [],
    },
    dataSearchLGList: {
      factoryList: [],
    },
    dataGridLGList: {
      factoryList: [],
      processList: [],
    },
    modelSearchLG: {
      FACTORY: null,
    },
    modelLG: {
      PK: null,
    },
    dataSetList: {
      setWarehouseList: [],
      warehouseList: [],
    },
    modelSetL: {
      SET_WAREHOUSE: null,
      WAREHOUSE: null,
    },
    modelL: {
      PK: null,
    },
    dataGridList: {
      lineTypeList: [],
      workProcessList: [],
      routingGroupList: [],
      whList: [],
      nextList: [],
      plACList: [],
      costList: [],
      locList: [],
    },
    CUR_TLG_PB_PROCESS_PK: ""
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
  },
  mounted() {},
  watch: {},
  methods: {
    async onClick(pos) {
      switch (pos) {
        case "excelLG":
          this.showNotification("danger", this.$t("warning"), this.$t("function_undeveloped"));
          break;
        case "searchLG":
          this.$refs.grdLG.loadData();
          break;
        case "newLG":
          if (this._hasValue(this.modelSearchLG.FACTORY)) {
            this.$refs.grdLG.addRowStruct({
              TLG_PR_FACTORY_PK: this.modelSearchLG.FACTORY,
            });
          }

          break;
        case "deleteLG":
          this.$refs.grdLG.deleteRows();
          break;
        case "saveLG":
          this.$refs.grdLG.saveData();
          break;
        case "grdLGClick":
          if (this.$refs.grdLG.selectedDatas[0]._rowstatus != 'i' && this._hasValue(this.$refs.grdLG.selectedDatas[0].PK)) {
            this.modelLG.PK = this.$refs.grdLG.selectedDatas[0].PK;

            let process_pk = this.$refs.grdLG.selectedDatas[0].TLG_PB_PROCESS_PK;
            if (process_pk != this.CUR_TLG_PB_PROCESS_PK) {
              this.CUR_TLG_PB_PROCESS_PK = process_pk;
              this.dataGridList.workProcessList = await this._getDataList("SP_LST_4000030", ["WORK_PROCESS", this.CUR_TLG_PB_PROCESS_PK]);
              // this.dataGridList.workProcessList.unshift({ PK: null, NM: this.$t("none")});
              this.initHeaderList2();
            }

            this.onClick("searchL");
          }
          break;
        case "setL":
          switch (this.modelSetL.SET_WAREHOUSE) {
            case 1:
              this.$refs.grdL.setCellSelected("INCOME_WH_PK", this.modelSetL.WAREHOUSE);
              break;
            case 2:
              this.$refs.grdL.setCellSelected("OUTGO_WH_PK", this.modelSetL.WAREHOUSE);
              break;
            case 3:
              this.$refs.grdL.setCellSelected("LINE_INPUT_WH_PK", this.modelSetL.WAREHOUSE);
              break;
            case 4:
              this.$refs.grdL.setCellSelected("WIP_WH_PK", this.modelSetL.WAREHOUSE);
              break;
            case 5:
              this.$refs.grdL.setCellSelected("O_DEFECT_WH_PK", this.modelSetL.WAREHOUSE);
              break;
            case 6:
              this.$refs.grdL.setCellSelected("O_REWORK_WH_PK", this.modelSetL.WAREHOUSE);
              break;
            case 7:
              this.$refs.grdL.setCellSelected("MAT_WH_PK", this.modelSetL.WAREHOUSE);
              break;
            case 8:
              this.$refs.grdL.setCellSelected("TRANS_OUT_WH_PK", this.modelSetL.WAREHOUSE);
              break;
          }
          break;
        case "searchL":
          this.$refs.grdL.loadData();
          break;
        case "newL":
          if (this._hasValue(this.modelLG.PK)) {
            this.$refs.grdL.addRowStruct({
              SEQ: this.$refs.grdL.getDataSource().length + 1,
              TLG_PB_LINE_GROUP_PK: this.modelLG.PK,
            });
          } else {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("pls_select_saved_line_group"));
          }

          break;
        case "deleteL":
          this.$refs.grdL.deleteRows();
          break;
        case "saveL":
          let arrDataSource = this.$refs.grdL.getDataSource();
          for (let i = 0; i < arrDataSource.length; i++) {
            if (!this._hasValue(arrDataSource[i].LINE_ID)) {
              this.$refs.alertDialog.showAlert("warning", "warning", this.$t("pls_input_line_id_for_all_detail"));
              return;
            }
          }
          this.$refs.grdL.saveData();
          break;
        case "grdLClick":
          if (this.$refs.grdL.selectedDatas[0]._rowstatus != 'i' && this._hasValue(this.$refs.grdL.selectedDatas[0].PK)) {
            this.modelL.PK = this.$refs.grdL.selectedDatas[0].PK;
            this.onClick("searchRP");
            this.onClick("searchLC");
            this.onClick("searchPR");
          }
          break;
        case "searchRP":
          this.$refs.grdRP.loadData();
          break;
        case "newRP":
          this.$refs.grdRP.addRowStruct({
            TLG_PB_LINE_PK: this.modelL.PK,
          });
          break;
        case "deleteRP":
          this.$refs.grdRP.deleteRows();
          break;
        case "saveRP":
          this.$refs.grdRP.saveData();
          break;
        case "searchLC":
          this.$refs.grdLC.loadData();
          break;
        case "newLC":
          this.$refs.grdLC.addRowStruct({
            TLG_PB_LINE_PK: this.modelL.PK,
          });
          break;
        case "deleteLC":
          this.$refs.grdLC.deleteRows();
          break;
        case "saveLC":
          this.$refs.grdLC.saveData();
          break;
        case "searchPR":
          this.$refs.grdPR.loadData();
          break;
        case "newPR":
          this.$refs.grdPR.addRowStruct({
            TLG_PB_LINE_PK: this.modelL.PK,
          });
          break;
        case "deletePR":
          this.$refs.grdPR.deleteRows();
          break;
        case "savePR":
          this.$refs.grdPR.saveData();
          break;
      }
    },

    cellDblClickL(e) {
      switch (e.column.dataField) {
        case "PARTNER_NAME":
          this.$refs.refPartner.dialogIsShow = true;
          break;
      }
    },

    cellDblClickRP(e) {
      switch (e.column.dataField) {
        case "WP_NAME":
          this.$refs.refWorkProcess.dialogIsShow = true;
          break;
      }
    },

    callBackPartner(data) {
      this.$refs.grdL.setCellSelected("TCO_BUSPARTNER_PK", data.PK);
      this.$refs.grdL.setCellSelected("PARTNER_NAME", data.PARTNER_NAME);
    },

    callBackWorkProcess(data) {
      this.$refs.grdRP.setCellSelected("TLG_PB_WORK_PROCESS_PK", data.PK);
      this.$refs.grdRP.setCellSelected("WP_NAME", data.WP_NAME);
    },

    async initDataList() {
      // L Group
      this.dataSearchLGList.factoryList = await this._getAllFactory(this.user.PK);
      this.dataGridLGList.factoryList = await this._getAllFactory(this.user.PK);
      // this.dataGridLGList.factoryList.unshift({ PK: null, TEXT: this.$t("none")});
      this.dataGridLGList.processList = await this._getDataList("SP_LST_4000030", ["PROCESS", null]);
      // this.dataGridLGList.processList.unshift({ PK: null, NM: this.$t("none")});

      // L
      this.dataSetList.setWarehouseList = await this._getDataList("SP_LST_4000030", ["SET_WAREHOUSE", null]);
      this.dataSetList.warehouseList = await this._getDataList("SP_LST_4000030", ["WH", null]);
      this.dataGridList.lineTypeList = await this._getDataList("SP_LST_4000030", ["LINE_TYPE", null]);
      // this.dataGridList.lineTypeList.unshift({ CODE: null, NAME: this.$t("none")});
      this.dataGridList.routingGroupList = this._getDataList("SP_LST_4000030", ["ROUTING_GROUP", null]);
      // this.dataGridList.routingGroupList.unshift({ CODE: null, NAME: this.$t("none")});
      this.dataGridList.whList = await this._getDataList("SP_LST_4000030", ["WH", null]);
      // this.dataGridList.whList.unshift({ PK: null, NM: this.$t("none")});
      this.dataGridList.nextList = await this._getDataList("SP_LST_4000030", ["NEXT_LINE", null]);
      // this.dataGridList.nextList.unshift({ PK: null, NM: this.$t("none")});
      this.dataGridList.plACList = await this._getDataList("SP_LST_4000030", ["PL_AC", null]);
      // this.dataGridList.plACList.unshift({ PK: null, NM: this.$t("none")});
      this.dataGridList.costList = await this._getDataList("SP_LST_4000030", ["COST_LINE", null]);
      // this.dataGridList.costList.unshift({ PK: null, NM: this.$t("none")});

      this.dataGridList.locList = await this._getDataList("SP_LST_4000030", ["LOCATION", null]);
    },

    async initHeaderList() {
      this.headerList.grdLG = [
        { dataField: "TLG_PR_FACTORY_PK", caption: this.$t("factory"), lookup: { dataSource: this.dataGridLGList.factoryList, valueExpr: "PK", displayExpr: "TEXT", }, }, 
        { dataField: "SEQ", caption: this.$t("seq"), dataType: "number", formatFloat: 0, }, 
        { dataField: "GROUP_ID", caption: this.$t("line_group_id"), }, 
        { dataField: "GROUP_NAME", caption: this.$t("line_group_name"), }, 
        { dataField: "TLG_PB_PROCESS_PK", caption: this.$t("process"), lookup: { dataSource: this.dataGridLGList.processList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "DESCRIPTION", caption: this.$t("description"), },
      ];

      this.headerList.grdL = [
        { dataField: "SEQ", caption: this.$t("seq"), dataType: "number", formatFloat: 0, }, 
        { dataField: "LINE_ID", caption: this.$t("line_id"), }, 
        { dataField: "LINE_NAME", caption: this.$t("line_name"), }, 
        { dataField: "LINE_TYPE", caption: this.$t("line_type"), lookup: { dataSource: this.dataGridList.lineTypeList, valueExpr: "CODE", displayExpr: "NAME", }, }, 
        { dataField: "USE_YN", caption: this.$t("use"), dataType: "checkbox", }, 
        { dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("work_process"), lookup: { dataSource: this.dataGridList.workProcessList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "MACHINE_QTY", caption: this.$t("machine_qty"), dataType: "number", formatFloat: 2, }, 
        { dataField: "CAPACITY_QTY", caption: this.$t("capacity_qty"), dataType: "number", formatFloat: 2, }, 
        { dataField: "ROUTING_GROUP", caption: this.$t("routing_group"), lookup: { dataSource: this.dataGridList.routingGroupList, valueExpr: "CODE", displayExpr: "NAME", }, }, 
        { dataField: "PARTNER_NAME", caption: this.$t("bus_partner"), }, 
        { dataField: "INCOME_WH_PK", caption: this.$t("in_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "OUTGO_WH_PK", caption: this.$t("out_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "LINE_INPUT_WH_PK", caption: this.$t("line_input_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "LINE_INPUT_LOC_PK", caption: this.$t("line_input_location"), lookup: { dataSource: this.dataGridList.locList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "WIP_WH_PK", caption: this.$t("wip_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "O_DEFECT_WH_PK", caption: this.$t("out_defect_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "O_REWORK_WH_PK", caption: this.$t("out_rework_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "MAT_WH_PK", caption: this.$t("mat_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "TRANS_OUT_WH_PK", caption: this.$t("transfer_out_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "NEXT_LINE_PK", caption: this.$t("next_line"), lookup: { dataSource: this.dataGridList.nextList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "ATT01", caption: this.$t("machine_st_h"), dataType: "number", formatFloat: 2, }, 
        { dataField: "ATT02", caption: this.$t("machine_worker_st_h"), dataType: "number", formatFloat: 2, }, 
        { dataField: "ATT03", caption: this.$t("att03"), }, 
        { dataField: "ATT04", caption: this.$t("att04"), }, 
        { dataField: "ATT05", caption: this.$t("att05"), }, 
        { dataField: "DESCRIPTION", caption: this.$t("remark"), }, 
        { dataField: "COST_LINE_YN", caption: this.$t("cost_line"), dataType: "checkbox", }, 
        { dataField: "TAC_ABPL_PK", caption: this.$t("pl_acc"), lookup: { dataSource: this.dataGridList.plACList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "COST_LINE_PK", caption: this.$t("cost_line"), lookup: { dataSource: this.dataGridList.costList, valueExpr: "PK", displayExpr: "NM", }, },
      ];

      this.headerList.grdRP = [
        { dataField: "SEQ", caption: this.$t("seq"), dataType: "number", formatFloat: 0, }, 
        { dataField: "POINT_ID", caption: this.$t("point_id"), }, 
        { dataField: "POINT_NAME", caption: this.$t("point_name"), }, 
        { dataField: "USE_YN", caption: this.$t("use"), dataType: "checkbox", }, 
        { dataField: "QC_YN", caption: this.$t("qc"), dataType: "checkbox", }, 
        { dataField: "WP_NAME", caption: this.$t("work_process"), },
      ];

      this.headerList.grdLC = [
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), }, 
        { dataField: "CAPA_QTY", caption: this.$t("capa_qty"), dataType: "number", formatFloat: 2, }, 
        { dataField: "DESCRIPTION", caption: this.$t("description"), },
      ];

      this.headerList.grdPR = [
        { dataField: "SEQ", caption: this.$t("seq"), dataType: "number", formatFloat: 0, }, 
        { dataField: "ASSET_CODE", caption: this.$t("property_id"), }, 
        { dataField: "ASSET_NAME", caption: this.$t("property_name"), }, 
        { dataField: "USE_YN", caption: this.$t("use"), dataType: "checkbox", }, 
        { dataField: "APPLY_FROM", caption: this.$t("apply_from"), dataType: "date", format: this.curLang.DATE_FORMAT, }, 
        { dataField: "APPLY_TO", caption: this.$t("apply_to"), dataType: "date", format: this.curLang.DATE_FORMAT, },
      ];
    },

    async initHeaderList2() {

      this.headerList.grdL = [
        { dataField: "SEQ", caption: this.$t("seq"), dataType: "number", formatFloat: 0, }, 
        { dataField: "LINE_ID", caption: this.$t("line_id"), }, 
        { dataField: "LINE_NAME", caption: this.$t("line_name"), }, 
        { dataField: "LINE_TYPE", caption: this.$t("line_type"), lookup: { dataSource: this.dataGridList.lineTypeList, valueExpr: "CODE", displayExpr: "NAME", }, }, 
        { dataField: "USE_YN", caption: this.$t("use"), dataType: "checkbox", }, 
        { dataField: "TLG_PB_WORK_PROCESS_PK", caption: this.$t("work_process"), lookup: { dataSource: this.dataGridList.workProcessList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "MACHINE_QTY", caption: this.$t("machine_qty"), dataType: "number", formatFloat: 2, }, 
        { dataField: "CAPACITY_QTY", caption: this.$t("capacity_qty"), dataType: "number", formatFloat: 2, }, 
        { dataField: "ROUTING_GROUP", caption: this.$t("routing_group"), lookup: { dataSource: this.dataGridList.routingGroupList, valueExpr: "CODE", displayExpr: "NAME", }, }, 
        { dataField: "PARTNER_NAME", caption: this.$t("bus_partner"), }, 
        { dataField: "INCOME_WH_PK", caption: this.$t("in_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "OUTGO_WH_PK", caption: this.$t("out_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "LINE_INPUT_WH_PK", caption: this.$t("line_input_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "LINE_INPUT_LOC_PK", caption: this.$t("line_input_location"), lookup: { dataSource: this.dataGridList.locList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "WIP_WH_PK", caption: this.$t("wip_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "O_DEFECT_WH_PK", caption: this.$t("out_defect_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "O_REWORK_WH_PK", caption: this.$t("out_rework_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "MAT_WH_PK", caption: this.$t("mat_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "TRANS_OUT_WH_PK", caption: this.$t("transfer_out_warehouse"), lookup: { dataSource: this.dataGridList.whList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "NEXT_LINE_PK", caption: this.$t("next_line"), lookup: { dataSource: this.dataGridList.nextList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "ATT01", caption: this.$t("machine_st_h"), dataType: "number", formatFloat: 2, }, 
        { dataField: "ATT02", caption: this.$t("machine_worker_st_h"), dataType: "number", formatFloat: 2, }, 
        { dataField: "ATT03", caption: this.$t("att03"), }, 
        { dataField: "ATT04", caption: this.$t("att04"), }, 
        { dataField: "ATT05", caption: this.$t("att05"), }, 
        { dataField: "DESCRIPTION", caption: this.$t("remark"), }, 
        { dataField: "COST_LINE_YN", caption: this.$t("cost_line"), dataType: "checkbox", }, 
        { dataField: "TAC_ABPL_PK", caption: this.$t("pl_acc"), lookup: { dataSource: this.dataGridList.plACList, valueExpr: "PK", displayExpr: "NM", }, }, 
        { dataField: "COST_LINE_PK", caption: this.$t("cost_line"), lookup: { dataSource: this.dataGridList.costList, valueExpr: "PK", displayExpr: "NM", }, },
      ];
    }
  },
};
</script>
