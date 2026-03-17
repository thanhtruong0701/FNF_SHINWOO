<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
      <v-text-field dense hide-details outlined :label="$t('inspection_type')" v-model="txtInsType" clearable :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
      <v-select :label="$t('active_yn')" v-model="lstActiveYN" :items="itemActiveYN" item-text="NAME" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
    </v-col>

    <v-col md="4" sm="4" lg="4" cols="12" class="pt-2 pr-2">
      <v-btn icon tile :color="currentTheme" @click="onSearchGridMaster">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAddNewM">
        <v-icon>mdi-plus-thick</v-icon>
      </v-btn>
      <v-btn icon tile color="error" :disabled="isProcessing" @click="onDeleteM">
        <v-icon>mdi-delete</v-icon>
      </v-btn>
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="confirmSaveM">
        <v-icon>mdi-content-save</v-icon>
      </v-btn>
    </v-col>
  </v-row>

  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DataGridView ref="grdMaster" :header="headerM" sel_procedure="LG_SEL_9620051_GRID_NOCACHE" upd_procedure="LG_UPD_9620051_GRID" :filter_paras="[this.txtInsType, this.lstActiveYN]" :max_height="heightGrid" :update_paras="paraGrdM" @cellClickData="selectionChangedDetailM" @cellPrepared="OnRowPreparedMT" @cellDblClick="onCellDbClickMasterGrid" @row-updated="rowUpdated" />
      </v-card>
    </v-col>
  </v-row>

  <v-row align="center" justify="center">
    <BaseTabs>
      <BaseTab :name="$t('detail')">
        <v-container>
          <v-row align="center" justify="center">
            <v-col md="8" sm="8" lg="8" cols="12" class="pt-0 pr-2"> </v-col>
            <v-col md="4" sm="4" lg="4" cols="12" class="pt-0 pr-2">
              <!-- <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAddNewD">
                <v-icon>mdi-plus-thick</v-icon>
              </v-btn> -->
              <!-- <v-btn icon tile color="error" :disabled="isProcessing" @click="onDeleteD">
                <v-icon>mdi-delete</v-icon>
              </v-btn> -->
              <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="confirmSaveD">
                <v-icon>mdi-content-save</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="center">
            <DataGridView ref="grdD" :header="headerD" sel_procedure="LG_SEL_9620051_GRID_3_NOCACHE" upd_procedure="LG_UPD_9620051_GRID_3" :filter_paras="[this.ins_obj_pk]" :max_height="heightGridD" :update_paras="paraGrdD" />
          </v-row>
        </v-container>
      </BaseTab>
      <BaseTab :name="$t('charger')">
        <v-container>
          <v-row align="center" justify="center">
            <v-col md="8" sm="8" lg="8" cols="12" class="pt-0 pr-2"> </v-col>
            <v-col md="4" sm="4" lg="4" cols="12" class="pt-0 pr-2">
              <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onAddNewC">
                <v-icon>mdi-plus-thick</v-icon>
              </v-btn>
              <v-btn icon tile color="error" :disabled="isProcessing" @click="onDeleteC">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="confirmSaveC">
                <v-icon>mdi-content-save</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="center">
            <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataListC" :height="heightGridC" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :no-data-text="$t('no_data', 'common')" ref="grdCharger" :column-auto-width="true" @init-new-row="initNewRowDT" @row-inserted="rowInsertedDT" @row-updated="checkUpdatedDT" @selection-changed="onSelectionGridMasterDT" dateSerializationFormat="yyyyMMdd" @cellDblClick="onCellDbClickMasterGridDT" @cellPrepared="OnRowPreparedDT" @rowClick="selectionChangedDetailC">
              <DxColumn data-field="SEQ" :allow-editing="false" :caption="$t('seq')" data_type="number" :allow-filtering="false"></DxColumn>
              <DxColumn data-field="MANAGER_NAME" :allow-editing="false" :caption="$t('manager_emp')" :allow-filtering="true"></DxColumn>
              <DxColumn data-field="CHARGER_NAME" :allow-editing="false" :caption="$t('charger_emp')" :allow-filtering="true"></DxColumn>
              <DxColumn data-field="FROM_DT" :allow-editing="true" :caption="$t('from')" data-type="date" :format="curLang.DATE_FORMAT" :allow-filtering="true"></DxColumn>
              <DxColumn data-field="TO_DT" :allow-editing="true" :caption="$t('to')" data-type="date" :format="curLang.DATE_FORMAT" :allow-filtering="true"></DxColumn>
              <DxColumn cell-template="tmpActiveDT" data-field="ACTIVE_YN" :allow-editing="true" :caption="$t('active')" :allow-filtering="false"></DxColumn>
              <template #tmpActiveDT="{ data }">
                <input type="checkbox" :checked="data.value === 'Y' ? true : false" @change="
                  valueChangedDT($event, data.column.dataField, data.data)
                " />
              </template>
              <DxSelection mode="single" />
              <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
              <DxFilterRow :visible="true" />
            </DxDataGrid>
          </v-row>
        </v-container>
      </BaseTab>
    </BaseTabs>
  </v-row>
  <confirm-dialog ref="confirm_dialog_m" @onConfirm="saveGridM"></confirm-dialog>
  <confirm-dialog ref="confirm_dialog_d" @onConfirm="saveGridD"></confirm-dialog>
  <confirm-dialog ref="confirm_dialog_c" @onConfirm="saveGridC"></confirm-dialog>

  <EmployeeDialog ref="managerDialog" @callBackData="mappingMng"></EmployeeDialog>
  <EmployeeDialog ref="chargerDialog" @callBackData="mappingCharger"></EmployeeDialog>
</v-container>
</template>

<script>
import {
  DxDateBox,
  DxCalendarOptions
} from "devextreme-vue/date-box";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridTextField from "@/components/table/CellGridTextField";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    DxDateBox,
    DxCalendarOptions,
    CellGridCheckbox,
    CellGridTextField,
    confirmDialog,
    EmployeeDialog,
  },

  data: () => ({
    txtItemDuplicateTypeID:0,
    arrColDynamics: [],
    arrRowChanged: [],
    lstInspecTypeGrdD: [],
    itemInspecTypeGrdD: "",
    txtInsType: "",
    lstActiveYN: "",
    itemActiveYN: [{
        CODE: "",
        NAME: "",
      },
      {
        CODE: "Y",
        NAME: "Y",
      },
      {
        CODE: "N",
        NAME: "N",
      },
    ],

    dataList: [],
    currentSelectedRowKeys_M: [],
    currentDeselectedRowKeys_M: [],
    allSelectedRowKeys_M: [],
    allSelectedRowsData_M: [],
    selectedItemKeys_M: [],
    selectedRow_M: [],
    rowIndex_grid_m: "",
    selectedItemKeys: [],
    selectedItemKeysDT: [],
    dataListC: [],
    ins_obj_pk: "",
    currentSelectedRowKeys_DT: [],
    currentDeselectedRowKeys_DT: [],
    allSelectedRowKeys_DT: [],
    allSelectedRowsData_DT: [],
    selectedRow_DT: [],
    rowIndex_grid_dt: "",
    isNewDT: false,
    paraGrdM: [
      "PK",
      "INS_TYPEGRP",
      "INS_TYPE",
      "INS_ID",
      "INS_NM",
      "INS_LM",
      "INS_FM",
      "MAP_PK",
      "PARENT_PK",
      "PRIORITY_NO",
      "FROM_DT",
      "TO_DT",
      "ACTIVE_YN",
      "ATT1",
      "ATT2",
      "ATT3",
      "ATT4",
      "ATT5",
      "ATT6",
      "ATT7",
      "ATT8",
      "ATT9",
      "ATT10",
      "ATT11",
      "ATT12",
      "ATT13",
      "ATT14",
      "ATT15",
      "SEQ",
    ],
    paraGrdC: [
      "PK",
      "INS_OBJ_PK",
      "MANAGER_PK",
      "CHARGER_PK",
      "FROM_DT",
      "TO_DT",
      "ACTIVE_YN",
    ],
    paraGrdD: [
      "PK",
      "INS_TYPE_PK",
      "MANAGER_PK",
      "CHARGER_PK",
      "INS_TYPE_CATE",
      "REQUEST_EVENT",
      "MANUAL_REQUEST_YN",
      "COA_PRINT_YN",
      "ACTIVE_YN",
      "FROM_DT",
      "TO_DT",
      "DESCRITION",
    ],
    headerM: [],
    headerD: [],
    headerC: [],
  }),

  computed: {
    heightGrid() {
      return this.windowHeight * 0.28;
    },
    heightGridC() {
      return this.windowHeight * 0.42;
    },
    heightGridD() {
      return this.windowHeight * 0.42;
    },
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  mounted() {},

  created() {
    this.initHeader();
  },
  watch: {},

  methods: {
    rowUpdated(row, colName) {
      if (colName == "INS_ID") {
        if (row.data.INS_ID != null && row.data.INS_ID != "" && row.data.INS_ID != undefined) {
          const arrOrigin = this.$refs.grdMaster.getDataSource();
          const arrFilterWithoutRowCurrent = arrOrigin.filter(item => item.PK != row.data.PK);
          let checkInsTypeIDDuplicate = false;
          arrFilterWithoutRowCurrent.forEach(ee1 => {
            if (ee1.INS_ID == row.data.INS_ID && row.data.INS_ID != "" && ee1.INS_ID != "") {
              checkInsTypeIDDuplicate = true;
              this.txtItemDuplicateTypeID = row.data;
            }
          });
          if (checkInsTypeIDDuplicate) {
            this.showNotification("warning", this.$t("duplicate_inspection_id", "", 3000));
          }
        }
      }

    },
    async onFirstCall() {
      const promises = [
        (this.itemInput_Type = await this._getCommonCode(
          "LG9620040",
          this.user.TCO_COMPANY_PK
        )),
        (this.itemInput_type_grid = await this._getCommonCode(
          "LG9620040",
          this.user.TCO_COMPANY_PK
        )),
      ];
      this.itemInput_Type.unshift({
        CODE: "",
        NAME: this.$t("select_all", "common"),
      });

      await Promise.all(promises);
    },

    onAddNewM() {
      this.$refs.grdMaster.addRowStruct({
        PK: "",
        INS_TYPEGRP: "",
        INS_TYPE: "",
        INS_ID: "",
        INS_NM: "",
        INS_LM: "",
        INS_FM: "",
        MAP_PK: "",
        PARENT_PK: "",
        PRIORITY_NO: "",
        FROM_DT: "",
        TO_DT: "",
        ACTIVE_YN: "",
        ATT1: "N",
        ATT2: "N",
        ATT3: "N",
        ATT4: "N",
        ATT5: "N",
        ATT6: "N",
        ATT7: "N",
        ATT8: "N",
        ATT9: "N",
        ATT10: "N",
        ATT11: "N",
        ATT12: "N",
        ATT13: "N",
        ATT14: "N"
      });
    },

    onAddNewD() {
      if (this.ins_obj_pk != "") {
        this.$refs.grdD.addRowStruct({
          PK: "",
          INS_TYPE_PK: this.ins_obj_pk,
          MANAGER_PK: "",
          CHARGER_PK: this.user.PK,
          INS_TYPE_CATE: "",
          REQUEST_EVENT: "",
          MANUAL_REQUEST_YN: "N",
          COA_PRINT_YN: "Y",
          ACTIVE_YN: "Y",
          FROM_DT: "",
          TO_DT: "",
          DESCRITION: "",
        });
      } else {
        this.showNotification("warning", this.$t("pls_choose_one_item", "", 3000))
      }

    },
    onAddNewC() {
      if (this.ins_obj_pk == "") {
        this.showNotification(
          "error",
          this.$t("plese select master row"),
          "",
          10000
        );
        return;
      }
      this.isNewDT = true;
      this.$refs.grdCharger.instance.addRow();
    },

    async getDataMaster(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620051_GRID_NOCACHE",
        para: paramsData,
      };
      this.dataList = await this._dsoCall(dso, "select", false);
    },

    async getDataCharger(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620051_GRID_2_NOCACHE",
        para: paramsData,
      };
      this.dataListC = await this._dsoCall(dso, "select", false);
    },
    async getDataDetail() {
      this.$refs.grdD.Clear();
      this.$refs.grdD.loadData();
    },

    onSearchGridMaster() {
      this.$refs.grdD.Clear();
      this.dataListC = [];
      this.$refs.grdMaster.Clear();
      this.$refs.grdMaster.loadData();
      // let param = [this.txtInsType, this.lstActiveYN];
      // this.getDataMaster(param);
      this.ins_obj_pk = null
    },
    async saveGridM() {
      this.$refs.grdMaster.saveData();
      this.$refs.grdD.Clear();
      this.ins_obj_pk = "";
      this.selectedItemKeys = [];
    },

    async saveGridD() {
      this.$refs.grdD.saveData();
    },
    async saveGridC() {
      let param = [this.ins_obj_pk];

      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620051_GRID_2_NOCACHE",
        updpro: "LG_UPD_9620051_GRID_2",
        para: param,
        elname: [
          "_rowstatus",
          "PK",
          "INS_OBJ_PK",
          "MANAGER_PK",
          "CHARGER_PK",
          "FROM_DT",
          "TO_DT",
          "ACTIVE_YN",
        ],
        data: this.dataListC,
      };
      const result = await this._dsoCall(dso, "update", true);
      if (result) {
        this.dataListC = result;
      }
      this.selectedItemKeysDT = [];
    },

    onSelectionGridMaster(e) {
      this.currentSelectedRowKeys_M = e.currentSelectedRowKeys;
      this.currentDeselectedRowKeys_M = e.currentDeselectedRowKeys;
      this.allSelectedRowKeys_M = e.selectedRowKeys;
      this.allSelectedRowsData_M = e.selectedRowsData;
      // this.selectedItemKeys_M = e.selectedRowKeys;

      this.selectedRow_M = e.selectedRowsData;
    },

    onSelectionGridMasterDT(e) {
      this.currentSelectedRowKeys_DT = e.currentSelectedRowKeys;
      this.currentDeselectedRowKeys_DT = e.currentDeselectedRowKeys;
      this.allSelectedRowKeys_DT = e.selectedRowKeys;
      this.allSelectedRowsData_DT = e.selectedRowsData;

      this.selectedRow_DT = e.selectedRowsData;
    },

    checkUpdatedDT(e) {
      if (e.data._rowstatus !== "i") {
        e.data._rowstatus = "u";
      }
    },

    OnRowPreparedMT(e) {
      if (e.rowType === "header") {
        e.cellElement.style.textAlign = "center";
      }
    },

    OnRowPreparedDT(e) {
      if (e.rowType === "header") {
        e.cellElement.style.textAlign = "center";
      }
    },

    onCellDbClickMasterGrid(item) {},

    onCellDbClickMasterGridDT(item) {
      if (this.isNewDT == true) {
        this.isNewDT = false;
        return;
      }

      if (item.column.dataField == "MANAGER_NAME") {
        this.rowIndex_grid_dt = item.rowIndex;
        this.openMngDialog();
      }

      if (item.column.dataField == "CHARGER_NAME") {
        this.rowIndex_grid_dt = item.rowIndex;
        this.openChargerDialog();
      }
    },

    openMngDialog() {
      this.$refs.managerDialog.dialogIsShow = true;
    },

    openChargerDialog() {
      this.$refs.chargerDialog.dialogIsShow = true;
    },

    formattedDate() {
      return this.date ? format(this.date, this.curLang.DATE_FORMAT) : "";
    },

    initNewRow(e) {
      e.data._rowstatus = "i";
      e.data.ACTIVE_YN = "Y";
      this.ins_obj_pk = "";
    },

    initNewRowDT(e) {
      e.data._rowstatus = "i";
      e.data.INS_OBJ_PK = this.ins_obj_pk;
      e.data.ACTIVE_YN = "Y";
    },

    rowInserted(e) {
      this.dataList.unshift(e.data);
      this.dataList.pop();
    },

    rowInsertedDT(e) {
      this.dataListC.unshift(e.data);
      this.dataListC.pop();
    },

    valueChanged(e, colName, data) {
      const newValue = e.srcElement.checked ? "Y" : "N";
      this.changeValue(newValue, colName, data.PK, true);
    },

    valueChangedDT(e, colName, data) {
      const newValue = e.srcElement.checked ? "Y" : "N";
      this.changeValueDT(newValue, colName, data.PK, true);
    },

    changeValueDT(value, key, pk, isModified) {
      this.dataListC.map((item, index) => {
        if (item.PK === pk) {
          this.$set(item, key, value);
          if (isModified && item.PK && item._rowstatus != "i") {
            item._rowstatus = "u";
          }
        }
      });
    },

    changeValue(value, key, pk, isModified) {
      this.dataList.map((item, index) => {
        if (item.PK === pk) {
          this.$set(item, key, value);
          if (isModified && item.PK && item._rowstatus != "i") {
            item._rowstatus = "u";
          }
        }
      });
    },

    onDeleteM() {
      this.$refs.grdMaster.deleteRows();
    },

    setMarkedDeleteRowColorDT(isMarked, idx) {
      if (isMarked) {
        this.$refs.grdCharger.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "#ff5252";
        this.dataListC[idx]._rowstatus = "d";
      } else {
        this.$refs.grdCharger.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "";
        this.dataListC[idx]._rowstatus = "";
      }
    },

    onDeleteC() {
      if (!this.selectedItemKeysDT) {
        return;
      }
      this.setMarkedDeleteRowColorDT(true, this.selectedItemKeysDT.rowIndex);
    },
    onDeleteD() {
      this.$refs.grdD.deleteRows();
    },

    selectionChangedDetailM(e) {
      if (this.ins_obj_pk != e.PK) {
        this.selectedItemKeys = e;
        this.ins_obj_pk = e.PK;
        this.getDataDetail();
        this.getDataCharger([e.PK]);
      }

    },

    selectionChangedDetailC(e) {
      this.selectedItemKeysDT = e;
    },

    confirmSaveM() {
      const arrOrigin = this.$refs.grdMaster.getDataSource();
      const arrFilterWithoutRowCurrent = arrOrigin.filter(item => item.PK != this.txtItemDuplicateTypeID.PK);
      let checkInsTypeIDDuplicate = false;
      arrFilterWithoutRowCurrent.forEach(ee1 => {
        if (ee1.INS_ID == this.txtItemDuplicateTypeID.INS_ID && this.txtItemDuplicateTypeID.INS_ID != "" && ee1.INS_ID != "") {
          checkInsTypeIDDuplicate = true;
        }
      });
      if (checkInsTypeIDDuplicate) {
        this.showNotification("warning", this.$t("duplicate_inspection_id", "", 3000));
      } else {
        this.$refs.confirm_dialog_m.showConfirm(this.$t("do_you_want_save"));
      }
    },

    confirmSaveD() {
      this.$refs.confirm_dialog_d.showConfirm(this.$t("do_you_want_save"));
    },
    confirmSaveC() {
      this.$refs.confirm_dialog_c.showConfirm(this.$t("do_you_want_save"));
    },

    mappingMng(item) {
      let tmpArray = [{
        MANAGER_PK: "",
        MANAGER_NAME: "",
      }, ];
      this.dataListC[this.rowIndex_grid_dt].MANAGER_PK = item.PK;
      this.dataListC[this.rowIndex_grid_dt].MANAGER_NAME = item.FULL_NAME;
      if (this.dataListC[this.rowIndex_grid_dt]._rowstatus !== "i") {
        this.dataListC[this.rowIndex_grid_dt]._rowstatus = "u";
      }
      this.$refs.grdCharger.instance.refresh();

      this.rowIndex_grid_dt = "";
    },

    mappingCharger(item) {
      this.dataListC[this.rowIndex_grid_dt].CHARGER_PK = item.PK;
      this.dataListC[this.rowIndex_grid_dt].CHARGER_NAME = item.FULL_NAME;
      if (this.dataListC[this.rowIndex_grid_dt]._rowstatus !== "i") {
        this.dataListC[this.rowIndex_grid_dt]._rowstatus = "u";
      }
      this.$refs.grdCharger.instance.refresh();

      this.rowIndex_grid_dt = "";
    },
    async initHeader() {
      this.headerM = [
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: true, visible: true, }, 
        { dataField: "PK", caption: this.$t("pk"), allowEditing: true, visible: false, }, 
        { dataField: "CRT_BY", caption: this.$t("crt_by"), allowEditing: true, visible: false, }, 
        { dataField: "CRT_DT", caption: this.$t("crt_dt"), allowEditing: true, visible: false, dataType: "date", }, 
        { dataField: "MOD_BY", caption: this.$t("mod_by"), allowEditing: true, visible: false, }, 
        { dataField: "MOD_DT", caption: this.$t("mod_dt"), allowEditing: true, visible: false, dataType: "date", }, 
        { dataField: "INS_ID", caption: this.$t("inspection_type_id"), allowEditing: true, visible: true, }, 
        { dataField: "INS_NM", caption: this.$t("inspection_type_name"), allowEditing: true, visible: true, }, 
        { dataField: "INS_LM", caption: this.$t("inspection_type_lname"), allowEditing: true, visible: true, }, 
        { dataField: "INS_FM", caption: this.$t("inspection_type_fname"), allowEditing: true, visible: true, },
      ];
      // sys_sel_common_code ('22134','LG9620061_1', 'ENG', 'vng-212', :p_rtn_cur)
      const resCommonCode = await this._getDataList("sys_sel_common_code", [
        this.user.TCO_COMPANY_PK,
        "LGINSPEC01",
      ]);
      if (resCommonCode.length > 0) {
        this.lstInspecTypeGrdD = resCommonCode;
        let colTmp2 = this.headerM;
        let arrColDynamicsTmp01 = [];
        for (let i = 0; i < 15; i++) {
          let check = true;
          for (let j = 0; j < resCommonCode.length; j++) {
            if (i + 1 == resCommonCode[j].VAL1) {
              check = false;
              let obj = {
                dataField: `ATT${i + 1}`,
                caption: this.$t(resCommonCode[j].NAME),
                allowEditing: true,
                visible: true,
                dataType: "checkbox",
              };
              colTmp2.push(obj);
              let objColDynamic = {
                ColName: `ATT${i + 1}`,
                Val1: resCommonCode[j].VAL1,
                Code: resCommonCode[j].CODE,
                Name: resCommonCode[j].NAME,
              };
              arrColDynamicsTmp01.push(objColDynamic);
            }
          }
          if (check) {
            let obj = {
              dataField: `ATT${i + 1}`,
              caption: this.$t("att" + (i + 1)),
              allowEditing: false,
              visible: false,
              dataType: "checkbox",
            };
            colTmp2.push(obj);
            let objColDynamic = {
              ColName: `ATT${i + 1}`,
              Val1: "",
              Code: "",
              Name: "",
            };
            arrColDynamicsTmp01.push(objColDynamic);
          }
        }
        this.arrColDynamics = arrColDynamicsTmp01;
        this.headerM = colTmp2;
      }
      const rightColM = [
        { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), allowEditing: true, visible: true, dataType: "checkbox", }, 
        { dataField: "DESCRITION", caption: this.$t("remark"), allowEditing: true, visible: true, },
      ];
      let colTmp1 = this.headerM;
      rightColM.forEach((ee1) => {
        colTmp1.push(ee1);
      });
      this.headerM = colTmp1;

      this.headerD = [
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: true, visible: false, }, 
        { dataField: "PK", caption: this.$t("pk"), allowEditing: true, visible: false, },  { dataField: "INS_TYPE_PK", caption: this.$t("ins_type_pk"), allowEditing: true, visible: false, }, 
        { dataField: "INS_TYPE_CATE", caption: this.$t("inspection_type_category"), allowEditing: false, visible: true, lookup: { dataSource: this.lstInspecTypeGrdD, displayExpr: "NAME", valueExpr: "CODE", }, }, 
        { dataField: "REQUEST_EVENT", caption: this.$t("request_event"), allowEditing: true, visible: true, }, 
        { dataField: "MANUAL_REQUEST_YN", caption: this.$t("manual_request"), allowEditing: true, visible: true, dataType: "checkbox" }, 
        { dataField: "COA_PRINT_YN", caption: this.$t("coa_print"), allowEditing: true, visible: true, dataType: "checkbox" }, 
        { dataField: "ACTIVE_YN", caption: this.$t("active_yn"), allowEditing: true, visible: true, dataType: "checkbox" }, 
        { dataField: "FROM_DT", caption: this.$t("from"), allowEditing: true, visible: false, dataType: "date" }, 
        { dataField: "TO_DT", caption: this.$t("to"), allowEditing: true, visible: false, dataType: "date" }, 
        { dataField: "CRT_BY", caption: this.$t("crt_by"), allowEditing: false, visible: true, }, 
        { dataField: "CRT_DT", caption: this.$t("crt_dt"), allowEditing: false, visible: true, dataType: "date" }, 
        { dataField: "MOD_BY", caption: this.$t("mod_by"), allowEditing: false, visible: true, }, 
        { dataField: "MOD_DT", caption: this.$t("mod_dt"), allowEditing: false, visible: true, dataType: "date" }, 
        { dataField: "DESCRIPTION", caption: this.$t("description"), allowEditing: true, visible: false, },
      ];
    },
  },
};
</script>
