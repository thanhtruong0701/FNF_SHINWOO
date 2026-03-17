<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-1 pr-2">
      <v-select :label="$t('item_group')" v-model="lstItemGroup" :items="itemItemGroup" item-text="GRP_NM" item-value="PK" persistent-hint :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-1 pr-2">
      <v-autocomplete v-model="txtAssetID" :items="itemAssetID" item-text="ASSET_CODE" item-value="PK" dense filled clearable :label="$t('asset_id')" :disabled="isProcessing"></v-autocomplete>
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-1 pr-2">
      <v-select :label="$t('maintenance')" v-model="lstMaintenance" :items="itemMaintenance" item-text="CODE_NM" item-value="CODE" persistent-hint></v-select>
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-1 pr-2">
      <date-picker @returnValue="txtNextMain = $event" :label="$t('maintenance_req_to_date')" :isDisabled="false" :inputValue="txtNextMain" defaultType="startOfMonth" />
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-1 pr-2">
      <date-picker @returnValue="txtNextMainEnd = $event" :label="$t('maintenance_req_to_date')" :isDisabled="false" :inputValue="txtNextMainEnd" defaultType="endOfMonth" />
    </v-col>
    <v-col md="2" sm="2" lg="1" cols="12" class="pt-1 pr-2">
      <v-select :label="$t('institution')" v-model="lstInstitution" :items="itemInstitution" item-text="CODE_NM" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12" class="pt-1 pr-2">
      <v-btn icon tile :color="currentTheme" @click="onSearchGridMaster">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
    </v-col>
  </v-row>
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-menu ref="menuMainDate" v-model="menuMainDate" :close-on-content-click="false" :nudge-right="40" :return-value.sync="txtMainDate" transition="scale-transition" min-width="290px" offset-y>
        <template v-slot:activator="{ on }">
          <v-text-field v-model="txtMainDate" class="mt-3" :label="$t('maintenance_date')" :disabled="isProcessing" dense readonly outlined hide-details v-on="on"></v-text-field>
        </template>
        <v-date-picker v-model="txtMainDate" no-title scrollable>
          <v-spacer></v-spacer>
          <v-btn text color="primary" @click="menuMainDate = false">Cancel</v-btn>
          <v-btn text color="primary" @click="$refs.menuMainDate.save(txtMainDate)">OK</v-btn>
        </v-date-picker>
      </v-menu>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSetMainDate()">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>

    <v-col md="1" sm="1" lg="1" cols="12">
      <v-menu ref="menuNextMainDate" v-model="menuNextMainDate" :close-on-content-click="false" :nudge-right="40" :return-value.sync="txtNextMainDate" transition="scale-transition" min-width="290px" offset-y>
        <template v-slot:activator="{ on }">
          <v-text-field v-model="txtNextMainDate" class="mt-3" :label="$t('next_maintenance_date')" :disabled="isProcessing" dense readonly outlined hide-details v-on="on"></v-text-field>
        </template>
        <v-date-picker v-model="txtNextMainDate" no-title scrollable>
          <v-spacer></v-spacer>
          <v-btn text color="primary" @click="menuNextMainDate = false">{{
              $t("cancel")
            }}</v-btn>
          <v-btn text color="primary" @click="$refs.menuNextMainDate.save(txtNextMainDate)">OK</v-btn>
        </v-date-picker>
      </v-menu>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSetNextMainDate()">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>

    <v-col md="1" sm="1" lg="1" cols="12">
      <v-select :label="$t('result')" v-model="lstResult_set" :items="itemResult_set" item-text="CODE_NM" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onsetResult()">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>

    <v-col md="1" sm="1" lg="1" cols="12">
      <v-select :label="$t('institution')" v-model="lstInstitution_set" :items="itemInstitution_set" item-text="CODE_NM" item-value="CODE" persistent-hint :disabled="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onsetInstitution()">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-text-field clearable dense hide-details outlined :label="$t('amt')" v-model="txtAmount_set" type="number" :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSetAmount()">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-text-field dense hide-details outlined :label="$t('inspection_charger')" v-model="txtInscharger" @dblclick="openEmployeeDialog" :readonly="true" clearable @click:clear="onClearEmp" :placeholder="$t('double_click_open_popup')" :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSetInspectionCharger">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>
  </v-row>
  <v-row align="center" justify="space-between" no-gutters>
    <v-col cols="8"> </v-col>
    <v-col cols="4">
      <v-btn small @click="onsaveGridMaster" :disabled="isProcessing">{{
          $t("save")
        }}</v-btn>
      <v-btn small @click="ondeleteGridMaster" :disabled="isProcessing">{{
          $t("delete")
        }}</v-btn>
      <v-btn small :disabled="isProcessing" @click="onSubmit">{{
          $t("confirm")
        }}</v-btn>
      <v-btn small :disabled="isProcessing" @click="onCancel">{{
          $t("cancel")
        }}</v-btn>
      <!-- <v-btn color="error" :disabled="isProcessing" @click="onDeleteGridMaster" >Delete</v-btn>   -->
    </v-col>
  </v-row>
  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DataGridView column-resizing-mode="widget" ref="grdD" :header="headerGrdD" select_mode="Single" :auto_load="false" :max_height="heightGrdD" sel_procedure="LG_SEL_9610020_GRID_NOCACHE" upd_procedure="LG_UPD_9610020_GRID" @cellDblClick="onCellDbClickMasterGrid" @row-updated="checkUpdatedItem" @onCellPrepared="OnRowPrepared1" :filter_paras="filterParaGrdD" :update_paras="updParaGrdD" />
        <!-- <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :height="heightGrid" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :no-data-text="$t('no_data', 'common')" ref="grdMaster" :column-auto-width="true" @row-updated="checkUpdatedItem" @selection-changed="onSelectionGridMaster" dateSerializationFormat="yyyyMMdd" @cellDblClick="onCellDbClickMasterGrid" @cellPrepared="OnRowPrepared1" @rowPrepared="onrowPrepared2">
          <DxColumn data-field="NO" :allow-editing="false" :caption="$t('no')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="STATUS" :allow-editing="false" :caption="$t('status')" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="ASSET_NAME_SHORT" :allow-editing="false" :caption="$t('short_name')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ASSET_CODE" :allow-editing="false" :caption="$t('asset_id')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ASSET_NAME" :allow-editing="false" :caption="$t('asset_name')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="BRAND" :allow-editing="false" :caption="$t('brand')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ASSET_SERIAL_NUMBER" :allow-editing="false" :caption="$t('s_n')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ASSET_MODEL" :allow-editing="false" :caption="$t('model')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="DEGREE" :allow-editing="false" :caption="$t('degree')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="START_ORGANIZATION" :allow-editing="false" :caption="$t('start_organization')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="CHARGER" :allow-editing="false" :caption="$t('charger')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MA_TYPE" :allow-editing="false" :caption="$t('m_type')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MA_VALUE" :allow-editing="false" :caption="$t('m_value')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MAINTENANCE_DATE" :allow-editing="true" :caption="$t('maintenance_date')" :allow-filtering="true" data-type="date" format="dd-MM-yyyy"></DxColumn>
          <DxColumn data-field="NEXT_MAINTENANCE_DATE" :allow-editing="true" :caption="$t('next_maintenance_date')" :allow-filtering="true" data-type="date" format="dd-MM-yyyy"></DxColumn>
          <DxColumn data-field="AMT" :allow-editing="true" :caption="$t('amt')" :allow-filtering="false" data-type="number"></DxColumn>
          <DxColumn data-field="INSTITUTION" :allow-editing="false" :caption="$t('institution')" :allow-filtering="false">
            <DxLookup display-expr="CODE_NM" value-expr="CODE" :data-source="itemInstitution_grid" />
          </DxColumn>
          <DxColumn data-field="CURRENT_ORGANIZATION" :allow-editing="false" :caption="$t('current_organization')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="CURRENT_CHARGER" :allow-editing="false" :caption="$t('current_charger')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MANAGE_NO" :allow-editing="false" :caption="$t('manage_no')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="RESULT" :allow-editing="true" :caption="$t('result')" :allow-filtering="false">
            <DxLookup display-expr="CODE_NM" value-expr="CODE" :data-source="itemResult" />
          </DxColumn>
          <DxColumn data-field="INSPECTION_CHARGER" :allow-editing="true" :caption="$t('inspection_charger')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ASSET_DES" :allow-editing="false" :caption="$t('description')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="REMARK" :allow-editing="false" :caption="$t('remark')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ATTACH_FILE_QTY" :allow-editing="false" :caption="$t('attach_file_qty')" :allow-filtering="false"></DxColumn> -->
          <!-- <DxSelection mode="multiple" /> -->
          <!-- <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" /> -->
          <!-- <DxFilterRow :visible="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <DxPaging :enabled="false" :page-size="dataList.length" :page-index="1"/> -->
          <!-- <DxPager
            :show-page-size-selector="true"
            :allowed-page-sizes="[10, 20, 50]"
            :show-navigation-buttons="true"
           /> -->
        <!-- </DxDataGrid> -->
      </v-card>
    </v-col>
  </v-row>
  <employeedialog ref="employeeDialog" @callBackData="mappingEmp"></employeedialog>
  <employeedialog ref="employeeDialog_M" @callBackData="mappingChargerGrid_M"></employeedialog>

  <v-dialog v-model="dialog" max-width="800">
    <v-card>
      <v-card-title class="headline">
        {{ $t("attach file list") }}</v-card-title>

      <v-row no-gutters>
        <v-col md="12" class="d-flex align-center">
          <v-file-input show-size :label="$t('file_input')" @change="onFilePicked" v-model="txtFile" dense></v-file-input>
          <v-btn depressed small color="primary" @click="onCallUploadFile" :disabled="isDisUpload">
            {{ $t("upload") }}
          </v-btn>
          <v-btn icon tile color="error" @click="onDelete" :disabled="isDisUpload">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
          <v-btn icon tile :color="currentTheme" @click="onSaveFile" :disabled="isDisUpload">
            <v-icon>mdi-content-save</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row no-gutters>
        <v-col cols="12">
          <!-- Search Panel -->
          <!-- Table -->
          <v-row align="center" justify="center">
            <v-col cols="12" class="py-0">
              <v-card outlined tile v-resize="onResize">
                <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :columnAutoWidth="$vuetify.breakpoint.smAndDown" :data-source="dataListFile" :height="limitHeight" :row-alternation-enabled="true" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :repaintChangesOnly="true" ref="grdFile" @rowDblClick="onDbClickGridFile" @rowClick="selectionChangedGridFile">
                  <DxColumn data-field="FILE_NAME" :caption="$t('file name', 'common')">
                  </DxColumn>
                  <DxColumn data-field="FILE_TYPE" :caption="$t('file type', 'common')">
                  </DxColumn>
                  <DxColumn data-field="FILE_SIZE" :caption="$t('file size', 'common')">
                  </DxColumn>
                  <DxPaging :page-size="dataList.length" />
                  <DxSelection mode="multiple" v-if="multiSelectMode" />
                  <DxSelection mode="single" v-if="!multiSelectMode" />
                </DxDataGrid>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-card>
  </v-dialog>
</v-container>
</template>

<script>
import {
  DxDateBox,
  DxCalendarOptions
} from "devextreme-vue/date-box";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import DatePicker from "@/components/control/DatePicker";
import DxDataGrid, {
  DxExport
} from "devextreme-vue/data-grid";

export default {
  layout: "default",
  middleware: "user",

  components: {
    DatePicker,
    DxDataGrid,
    DxExport,
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    DxDateBox,
    DxCalendarOptions
  },

  data: () => ({
    lstResult: [{
        CODE: "O",
        CODE_NM: "O"
      },
      {
        CODE: "X",
        CODE_NM: "X"
      }
    ],
    headerGrdD: [],
    txtNextMain: "",
    menuMonth: false,
    menuMonthEnd: false,
    txtNextMainEnd: "",
    menuMainDate: false,
    txtMainDate: "",
    txtAssetID: "",
    lstItemGroup: "",
    itemItemGroup: [],
    lstMaintenance: "",
    itemMaintenance: [],
    lstInstitution: "",
    itemInstitution: [],
    lstInstitution_set: "",
    itemInstitution_set: [],
    txtAmount_set: "",
    txtInscharger: "",
    txtInscharger_pk: "",
    dataList: [],
    itemAssetID: [],
    itemInstitution_grid: [],
    currentSelectedRowKeys_M: [],
    currentDeselectedRowKeys_M: [],
    allSelectedRowKeys_M: [],
    allSelectedRowsData_M: [],
    selectedItemKeys_M: [],
    selectedRow_M: [],
    rowIndex_grid_m: "",
    itemResult: [{
        CODE: "O",
        CODE_NM: "O"
      },
      {
        CODE: "X",
        CODE_NM: "X"
      }
    ],

    menuNextMainDate: false,
    txtNextMainDate: "",
    lstResult_set: "",
    itemResult_set: [{
        CODE: "O",
        CODE_NM: "O"
      },
      {
        CODE: "X",
        CODE_NM: "X"
      }
    ],
    dateNextMain: new Date().toISOString().substr(0, 10),
    dateNextMainEnd: new Date().toISOString().substr(0, 10),
    dialog: false,
    txtFile: [],
    multiSelectMode: {
      type: Boolean,
      default: false
    },

    txtFileName: "",
    masterPK: "",
    table_name: "TLG_PRTY_INS_RESULT_FILEINFO",
    proc: "",
    dataListFile: [],
    isDisUpload: false
  }),

  computed: {
    updParaGrdD(){
      return [ "TLG_PRTY_INS_RESULT_PK", "TLG_PRTY_INS_REQUEST_PK", "TLG_MA_ASSET_PK", "TLG_MA_ASSET_PROCESS_PK", "NEXT_MAINTENANCE_DATE", "MAINTENANCE_DATE", "AMT", "INSPECTION_CHARGER_PK", "REMARK", "STATUS", "INSPECTION_CHARGER", "RESULT" ]
    },
    filterParaGrdD(){
     return [ this.lstItemGroup, this.txtAssetID, this.lstMaintenance, this.txtNextMain.split("-").join(""), this.txtNextMainEnd.split("-").join(""), this.lstInstitution ]
    },
    heightGrdD() {
      return this.windowHeight - 290
    },
    heightGrid() {
      return this.windowHeight - 290
    },
    user() {
      return this.$store.getters["auth/user"];
    },

    limitHeight() {
      return this.windowHeight - 320;
    }
  },

  mounted() {
    this.getItemGroup();
    this.getMaintenance();
    this.getInstitution();
    this.getAssetList([""]);
  },

  created() {
    this.initHeader()
  },
  watch: {
    dialog(val) {
      if (val) {
        this.onSearchGridFile();
      } else {
        this.onSearchGridMaster();
      }
    },

    dateNextMain(val) {
      this.txtNextMain = this.formatDate(this.dateNextMain);
    },

    dateNextMainEnd(val) {
      this.txtNextMainEnd = this.formatDate(this.dateNextMainEnd);
    },
    lstItemGroup(value) {
      this.getAssetList([value]);
    }
  },

  methods: {
    initHeader(){
      this.headerGrdD = [
        {
          dataField: "NO",
          caption: this.$t("no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_NAME_SHORT",
          caption: this.$t("short_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_CODE",
          caption: this.$t("asset_id"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_NAME",
          caption: this.$t("asset_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "BRAND",
          caption: this.$t("brand"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_SERIAL_NUMBER",
          caption: this.$t("s_n"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_MODEL",
          caption: this.$t("model"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "DEGREE",
          caption: this.$t("degree"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "START_ORGANIZATION",
          caption: this.$t("start_organization"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CHARGER",
          caption: this.$t("charger"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MA_TYPE",
          caption: this.$t("m_type"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MA_VALUE",
          caption: this.$t("m_value"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MAINTENANCE_DATE",
          caption: this.$t("maintenance_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "NEXT_MAINTENANCE_DATE",
          caption: this.$t("next_maintenance_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "AMT",
          caption: this.$t("amt"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "INSTITUTION",
          caption: this.$t("institution"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CURRENT_ORGANIZATION",
          caption: this.$t("current_organization"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "CURRENT_CHARGER",
          caption: this.$t("current_charger"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MANAGE_NO",
          caption: this.$t("manage_no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "RESULT",
          caption: this.$t("result"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "INSPECTION_CHARGER",
          caption: this.$t("inspection_charger"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ASSET_DES",
          caption: this.$t("description"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "REMARK",
          caption: this.$t("remark"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ATTACH_FILE_QTY",
          caption: this.$t("attach_file_qty"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
      ];
    },
    async onSearchGridFile() {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9610020_UPLOAD",
        para: [
          this.table_name,
          this.masterPK
        ]
      };
      // const dso = {
      //   type: "grid",
      //   selpro: "LG_SEL_9610020_UPLOAD",
      //   para: [
      //     this.table_name ? this.table_name : "",
      //     this.masterPK ? this.masterPK : ""
      //   ]
      // };
      this.dataListFile = await this._dsoCall(dso, "select", false);
    },

    openEmployeeDialog() {
      this.$refs.employeeDialog.dialogIsShow = true;
    },
    mappingEmp(item) {
      this.txtInscharger_pk = item.PK;
      this.txtInscharger = item.FULL_NAME;
    },
    onClearEmp() {
      this.txtInscharger_pk = "";
      this.txtInscharger = "";
    },

    openChargerGrid_M() {
      this.$refs.employeeDialog_M.dialogIsShow = true;
    },
    mappingChargerGrid_M(item) {
      this.dataList.filter(item2 => item2.NO == this.rowIndex_grid_m).forEach(element => {
        element.INSPECTION_CHARGER_PK = item.PK
        element.INSPECTION_CHARGER = item.FULL_NAME
        element._rowstatus = "u"
        this.rowIndex_grid_m = ""
      })

      /* this.dataList[this.rowIndex_grid_m].INSPECTION_CHARGER_PK = item.PK;
       this.dataList[this.rowIndex_grid_m].INSPECTION_CHARGER = item.FULL_NAME;
       this.dataList[this.rowIndex_grid_m]._rowstatus = "u";
       this.rowIndex_grid_m = "";*/
    },

    async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_ITEMGRP"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemItemGroup = result;
      } else {
        this.itemItemGroup = [];
      }
    },

    async getMaintenance() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_MAINTENANCE"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemMaintenance = result;
      } else {
        this.itemMaintenance = [];
      }
    },

    async getInstitution() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_INSTITUTION"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemInstitution = result;
        this.itemInstitution_set = result;
        this.itemInstitution_grid = result;
      } else {
        this.itemInstitution = [];
        this.itemInstitution_set = [];
        this.itemInstitution_grid = [];
      }
    },

    async getAssetList(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_ASSET",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemAssetID = result;
      } else {
        this.itemAssetID = [];
      }
    },

    async getDataMaster(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9610020_GRID",
        para: paramsData
      };
      this.dataList = await this._dsoCall(dso, "select", false);
      this.$refs.grdD.loadData()
    },

    onSearchGridMaster() {
      let param = [
        this.lstItemGroup,
        this.txtAssetID,
        this.lstMaintenance,
        this.txtNextMain.replace(/-/g, ""),
        this.txtNextMainEnd.replace(/-/g, ""),
        this.lstInstitution
      ];
      this.getDataMaster(param);
    },

    onsaveGridMaster() {
      this.saveRequest(this.dataList);
    },

    async saveRequest(dblist) {
      // this.$refs.grdMaster.instance.saveEditData();
      this.$refs.grdMaster.instance.saveEditData().then(async () => {
        let param = [
          this.lstItemGroup,
          this.txtAssetID,
          this.lstMaintenance,
          this.txtNextMain.split("-").join(""),
          this.txtNextMainEnd.split("-").join(""),
          this.lstInstitution
        ];

        const dso = {
          type: "grid",
          selpro: "LG_SEL_9610020_GRID",
          updpro: "LG_UPD_9610020_GRID",
          para: param,
          elname: [
            "_rowstatus",
            "TLG_PRTY_INS_RESULT_PK",
            "TLG_PRTY_INS_REQUEST_PK",
            "TLG_MA_ASSET_PK",
            "TLG_MA_ASSET_PROCESS_PK",
            "NEXT_MAINTENANCE_DATE",
            "MAINTENANCE_DATE",
            "AMT",
            "INSPECTION_CHARGER_PK",
            "REMARK",
            "STATUS",
            "INSPECTION_CHARGER",
            "RESULT"
          ],
          data: this.dataList
        };

        // this.dataList = await this._dsoCall(dso, "update", true);

        let result = await this._dsoCall(dso, "update", true);
        if (result) {
          this.dataList = result;
        }
      });
    },

    onSelectionGridMaster(e) {
      this.currentSelectedRowKeys_M = e.currentSelectedRowKeys;
      this.currentDeselectedRowKeys_M = e.currentDeselectedRowKeys;
      this.allSelectedRowKeys_M = e.selectedRowKeys;
      this.allSelectedRowsData_M = e.selectedRowsData;
      // this.selectedItemKeys_M = e.selectedRowKeys;

      this.selectedRow_M = e.selectedRowsData;
    },
    checkUpdatedItem(e) {
      e.data._rowstatus = "u";
      this.selectedItemKeys_M = e.data;
    },

    onSubmit() {
      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
      });
      this.onSubmitGridMaster(this.selectedRow_M);
    },

    async onSubmitGridMaster(dblist) {
      this.$refs.grdMaster.instance.saveEditData().then(async () => {
        let param = [
          this.lstItemGroup,
          this.txtAssetID,
          this.lstMaintenance,
          this.txtNextMain.replace("-", ""),
          this.txtNextMainEnd.replace("-", ""),
          this.lstInstitution
        ];

        const dso = {
          type: "grid",
          selpro: "LG_SEL_9610020_GRID",
          updpro: "LG_UPD_9610020_SUBMIT",
          para: param,
          elname: ["_rowstatus", "TLG_PRTY_INS_RESULT_PK", "STATUS"],
          data: this.dataList
        };

        // this.dataList = await this._dsoCall(dso, "update", true);

        const result = await this._dsoCall(dso, "update", true);
        if (result) {
          this.dataList = result;
        }
      });
    },

    onCancel() {
      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
      });
      this.onCancelGridMaster(this.selectedRow_M);
    },

    async onCancelGridMaster(dblist) {
      this.$refs.grdMaster.instance.saveEditData().then(async () => {
        let param = [
          this.lstItemGroup,
          this.txtAssetID,
          this.lstMaintenance,
          this.txtNextMain.split("-").join(""),
          this.txtNextMainEnd.split("-").join(""),
          this.lstInstitution
        ];

        const dso = {
          type: "grid",
          selpro: "LG_SEL_9610020_GRID",
          updpro: "LG_UPD_9610020_CANCEL",
          para: param,
          elname: ["_rowstatus", "TLG_PRTY_INS_RESULT_PK", "STATUS"],
          data: this.dataList
        };

        // this.dataList = await this._dsoCall(dso, "update", true);

        const result = await this._dsoCall(dso, "update", true);
        if (result) {
          this.dataList = result;
        }
      });
    },

    OnRowPrepared1(e) {
      // if(e.rowType === "header")
      // {
      //   e.cellElement.style.textAlign = 'center'
      // }
      switch (e.rowType) {
        case "header":
          e.cellElement.style.textAlign = "center";
          break;
        case "data":
          if (
            e.column.dataField == "MAINTENANCE_DATE" ||
            e.column.dataField == "NEXT_MAINTENANCE_DATE" ||
            e.column.dataField == "AMT" ||
            e.column.dataField == "INSTITUTION" ||
            e.column.dataField == "RESULT" ||
            e.column.dataField == "INSPECTION_CHARGER"
          )
            e.cellElement.style.background = "#ffe5e5";
          break;
      }
    },

    onCellDbClickMasterGrid(item) {
      if (item.column.dataField == "INSPECTION_CHARGER") {
        // this.rowIndex_grid_m = item.rowIndex;       
        this.rowIndex_grid_m = item.data.NO;
        this.openChargerGrid_M();
        // item.data.INSPECTION_CHARGER_PK = this.charger_PK_M
        // item.data.INSPECTION_CHARGER    = this.charger_name_M
      }
      if (item.column.dataField == "ATTACH_FILE_QTY") {
        // if (item.data.TLG_PRTY_INS_RESULT_PK != null) {
        //   this.masterPK = item.data.TLG_PRTY_INS_RESULT_PK;
        // }

        this.masterPK = item.data.TLG_PRTY_INS_RESULT_PK;

        // if(item.data.TLG_PRTY_INS_RESULT_PK == null)
        // {
        //   item.data._rowstatus="u"
        //    this.onsaveGridMaster()
        // }
        // this.onShowAttachFile(item.rowIndex)
        this.isDisUpload = false;
        if (item.data.STATUS != "SAVE") {
          this.isDisUpload = true;
        }
        this.dialog = true;
      }
    },

    onSetMainDate() {
      if (this.txtMainDate == "") {
        this.showNotification(
          "error",
          this.$t("plese input value"),
          "",
          10000
        );
        return;
      }

      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
        element.MAINTENANCE_DATE = this.txtMainDate.split("-").join("");
      });
    },

    onsetInstitution() {
      if (this.lstInstitution_set == "") {
        this.showNotification(
          "error",
          this.$t("plese input value"),
          "",
          10000
        );
        return;
      }

      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
        element.INSTITUTION = this.lstInstitution_set;
      });
    },

    onSetAmount() {
      if (this.txtAmount_set == "") {
        this.showNotification(
          "error",
          this.$t("plese input value"),
          "",
          10000
        );
        return;
      }

      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
        element.AMT = this.txtAmount_set;
      });
    },

    onSetInspectionCharger() {
      if (this.txtInscharger == "") {
        this.showNotification(
          "error",
          this.$t("plese input value"),
          "",
          10000
        );
        return;
      }

      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
        element.INSPECTION_CHARGER = this.txtInscharger;
        element.INSPECTION_CHARGER_PK = this.txtInscharger_pk;
      });
    },

    ondeleteGridMaster() {
      this.selectedRow_M.forEach(element => {
        element._rowstatus = "d";
      });
      this.onsaveGridMaster();
    },

    formattedDate() {
      return this.date ? format(this.date, this.curLang.DATE_FORMAT) : "";
    },

    onSetNextMainDate() {
      if (this.txtNextMainDate == "") {
        this.showNotification(
          "error",
          this.$t("plese input value"),
          "",
          10000
        );
        return;
      }

      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
        element.NEXT_MAINTENANCE_DATE = this.txtNextMainDate
          .split("-")
          .join("");
      });
    },

    onsetResult() {
      if (this.lstResult_set == "") {
        this.showNotification(
          "error",
          this.$t("plese input value"),
          "",
          10000
        );
        return;
      }

      this.selectedRow_M.forEach(element => {
        element._rowstatus = "u";
        element.RESULT = this.lstResult_set;
      });
    },

    formatDate(date) {
      if (!date) return null;

      const [year, month, day] = date.split("-");
      // return `${month}/${day}/${year}`
      return `${day}-${month}-${year}`;
    },

    onFilePicked(file) {
      if (file == "" || file == "undefined" || file.type == "undefined") {
        return;
      }

      //  "image/png"
      this.txtFileName = file;
    },
    selectionChangedGridFile(e) {
      this.selectedItemKeys = e;
    },

    onDbClickGridFile(item) {
      let url = window.location.origin + item.data.FILE_PATH_URL;
      //  window.location.href = url;
      window.open(url, "_blank");
    },

    onDeleteDialog() {
      this.deleteDialog = true;
    },

    onDelete() {
      if (!this.selectedItemKeys) {
        return;
      }
      this.setMarkedDeleteRowColor(true, this.selectedItemKeys.rowIndex);
    },

    setMarkedDeleteRowColor(isMarked, idx) {
      if (isMarked) {
        this.$refs.grdFile.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "#ff5252";
        this.dataListFile[idx]._rowstatus = "d";
      } else {
        this.$refs.grdFile.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "";
        this.dataListFile[idx]._rowstatus = "";
      }
    },

    onCallUploadFile() {
      if (this.currentSelectedRowKeys_M[0].TLG_PRTY_INS_RESULT_PK === null) {
        this.currentSelectedRowKeys_M[0]._rowstatus = "u";
        let param = [
          this.currentSelectedRowKeys_M[0]._rowstatus,
          this.currentSelectedRowKeys_M[0].TLG_PRTY_INS_RESULT_PK,
          this.currentSelectedRowKeys_M[0].TLG_PRTY_INS_REQUEST_PK,
          this.currentSelectedRowKeys_M[0].TLG_MA_ASSET_PK,
          this.currentSelectedRowKeys_M[0].TLG_MA_ASSET_PROCESS_PK,
          this.currentSelectedRowKeys_M[0].NEXT_MAINTENANCE_DATE,
          this.currentSelectedRowKeys_M[0].MAINTENANCE_DATE,
          this.currentSelectedRowKeys_M[0].AMT,
          this.currentSelectedRowKeys_M[0].INSPECTION_CHARGER_PK,
          this.currentSelectedRowKeys_M[0].REMARK,
          this.currentSelectedRowKeys_M[0].STATUS,
          this.currentSelectedRowKeys_M[0].INSPECTION_CHARGER,
          this.currentSelectedRowKeys_M[0].RESULT
        ];
        this.onInsertRequestByRow(param);
      }

      if (this.masterPK != "") {
        this.table_name = "TLG_PRTY_INS_RESULT_FILEINFO";
        this.proc = "LG_UPD_9610020_UPLOAD";
        if (this.txtFileName == "") {
          this.showNotification(
            "error",
            this.$t("error_occurs", "common"),
            "Please select file"
          );
          return;
        }
        this.UploadFile().then(() => {
          this.txtFileName = "";
          this.txtFile = [];
          this.onSearchGridFile();
        });
      }
    },

    async onSaveFile() {
      this.$refs.grdFile.instance.saveEditData().then(async () => {
        const dso = {
          type: "grid",
          selpro: "LG_SEL_9610020_UPLOAD",
          updpro: "LG_UPD_9610020_UPLOAD_2",
          para: [this.table_name, this.masterPK],
          elname: ["_rowstatus", "TES_FILEINFO_PK"],
          data: this.dataListFile
        };
        this.dataListFile = await this._dsoCall(dso, "update", true);
        this.selectedItemKeys = [];
      });
    },

    async UploadFile() {
      try {
        const params = [this.table_name, this.masterPK];
        const fd = new FormData();
        fd.append("file", this.txtFileName);
        fd.append("table_name", this.table_name);
        fd.append("table_pk", this.masterPK);
        fd.append("proc", this.proc);

        // fd.append('para', JSON.stringify(params))
        fd.append("folder", "inspection");

        const res = await this.$axios({
          method: "post",
          url: "/dso/uploadfilefolder",
          data: fd
        });
        if (res.data.data) {
          this.showNotification(
            "success",
            this.$t("upload sucessful"),
            "",
            10000
          );

          // console.log(res.data.data[0])
        } else {
          // this.isUploading = false
          this.showNotification(
            "danger",
            `${this.$t("upload_failed_at_file")} "${file.name}!"`,
            res.data.message,
            5000
          );
        }
      } catch (e) {
        // this.isUploading = false
        this.showNotification(
          "danger",
          this.$t("error_occurs", "common"),
          e.message
        );
      }
    },

    async onInsertRequestByRow(params) {
      const dso = {
        type: "process",
        updpro: "LG_UPD_9610020_GRID",
        para: params
      };
      const result = await this._dsoCall(dso, "process", false);

      if (result.length > 0) {
        this.masterPK = result[0].TLG_PRTY_INS_RESULT_PK;
      }
      // this.masterPK

      // if (result[0] != 0) {
      //   this.showNotification("success", this.$t("success"), "", 10000);
      //   this.txtFromDate_S = this.txtFromDate_P;
      //   this.txtToDate_S = this.txtToDate_P;
      //   this.lstCompanyS = this.lstCompany_p;
      //   this.lstProcess_s = this.lstProcess_P;
      //   this.getDataGridLeft();
      //   return;
      // }
    },

    onrowPrepared2(e) {
      e.component.refresh(true);
    }

    // onDeleteGridMaster()
    // {

    //   if(!this.selectedItemKeys_M)
    //   {
    //     return
    //   }
    //   this.setMarkedDeleteRowColor(true, this.selectedItemKeys_M.rowIndex);

    // },
    // setMarkedDeleteRowColor(isMarked, idx) {

    //   if (isMarked)
    //   {
    //     this.$refs.grdMaster.instance.getRowElement(idx)[0].style.backgroundColor = "#ff5252";
    //     this.dataList[idx]._rowstatus="d"
    //   }
    //   else
    //   {
    //     this.$refs.grdMaster.instance.getRowElement(idx)[0].style.backgroundColor = "";
    //     this.dataList[idx]._rowstatus=""

    //   }

    // }
  }
};
</script>
