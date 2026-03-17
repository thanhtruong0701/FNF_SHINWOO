<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="2" sm="2" lg="2" cols="12">
      <v-select :label="$t('item_group')" v-model="lstItemGroup" :items="itemItemGroup" item-text="GRP_NM" item-value="PK" persistent-hint hide-details dense :disabled="isProcessing" :loading="isProcessing" class="pr-2"></v-select>
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12">
      <v-autocomplete v-model="txtAssetID" :items="itemAssetID" item-text="ASSET_CODE" item-value="PK" persistent-hint dense filled clearable :label="$t('asset id')" :disabled="isProcessing" :loading="isProcessing"></v-autocomplete>
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12">
      <v-select :label="$t('maintenance')" v-model="lstMaintenance" :items="itemMaintenance" item-text="CODE_NM" item-value="CODE" persistent-hint hide-details dense :loading="isProcessing" class="pr-2"></v-select>
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
      <date-control type="months" :value="txtNextMain" @returnValue="txtNextMain = $event" :loading="isProcessing" :label="$t('next_maintenance_begin_month')" @keypress.enter="onSearchGridMaster" />
    </v-col>
    <v-col md="2" sm="2" lg="2" cols="12">
      <date-control type="months" :value="txtNextMainEnd" @returnValue="txtNextMainEnd = $event" :loading="isProcessing" :label="$t('next_maintenance_end_month')" />
    </v-col>
    <v-col md="2" sm="2" lg="1" cols="12">
      <v-select :label="$t('institution')" v-model="lstInstitution" :items="itemInstitution" item-text="CODE_NM" item-value="CODE" :disabled="isProcessing" persistent-hint hide-details dense :loading="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :loading="isProcessing" @click="onSearchGridMaster">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
    </v-col>
  </v-row>
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="1" sm="1" lg="1" cols="12">
      <date-picker :label="$t('maintenance date')" @returnValue="txtMainDate = $event" :inputValue="txtMainDate" defaultType="null"></date-picker>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" :loading="isProcessing" @click="onSetMainDate()">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-select :label="$t('institution')" v-model="lstInstitution_set" :items="itemInstitution_set" item-text="CODE_NM" item-value="CODE" :disabled="isProcessing" persistent-hint hide-details dense :loading="isProcessing"></v-select>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onsetInstitution()" :loading="isProcessing">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-text-field clearable :label="$t('amt')" v-model="txtAmount_set" type="number" :disabled="isProcessing" persistent-hint hide-details dense :loading="isProcessing"></v-text-field>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSetAmount()" :loading="isProcessing">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>
    <v-col md="1" sm="1" lg="2" cols="12">
      <v-text-field :label="$t('inspection charger')" v-model="txtInscharger" @dblclick="openEmployeeDialog" :readonly="true" clearable @click:clear="onClearEmp" placeholder="Double Click Open PopUp" :disabled="isProcessing" persistent-hint hide-details dense :loading="isProcessing">
      </v-text-field>
    </v-col>
    <v-col md="1" sm="1" lg="1" cols="12">
      <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSetInspectionCharger" :loading="isProcessing">
        <v-icon>mdi-grease-pencil</v-icon>
      </v-btn>
    </v-col>

    <v-col md="1" sm="1" lg="3" cols="12">
      <v-btn small @click="onsaveGridMaster" :disabled="isProcessing" :loading="isProcessing">Save</v-btn>
      <v-btn small :disabled="isProcessing" @click="onSubmit" :loading="isProcessing">Submit</v-btn>
      <v-btn small :disabled="isProcessing" @click="onCancel" :loading="isProcessing">Cancel</v-btn>
      <!-- <v-btn color="error" :disabled="isProcessing" @click="onDeleteGridMaster" >Delete</v-btn>   -->
    </v-col>
  </v-row>
  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :height="heightGrid" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :no-data-text="$t('no_data', 'common')" ref="grdMaster" :column-auto-width="true" @row-updated="checkUpdatedItem" @selection-changed="onSelectionGridMaster" dateSerializationFormat="yyyyMMdd" @cellDblClick="onCellDbClickMasterGrid" @cellPrepared="OnRowPrepared" @rowPrepared="onrowPrepared2">
          <DxKeyboardNavigation :edit-on-key-press="true" />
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
          <DxColumn data-field="MA_TYPE" :allow-editing="false" :caption="$t('m_type')" :allow-filtering="false">
            <DxLookup display-expr="CODE_NM" value-expr="CODE" :data-source="itemMA_TYPE" />
          </DxColumn>
          <DxColumn data-field="MA_VALUE" :allow-editing="false" :caption="$t('m_value')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="LAST_DATE" :allow-editing="false" :caption="$t('last_date')" :allow-filtering="true" data-type="date" format="dd/MM/yyyy"></DxColumn>
          <DxColumn data-field="NEXT_MAINTENANCE_DATE" :allow-editing="false" :caption="$t('next_maintenance_date')" :allow-filtering="true" data-type="date" format="dd/MM/yyyy"></DxColumn>
          <DxColumn data-field="REMAINED_DAYS" :allow-editing="false" :caption="$t('remained_days')" :allow-filtering="true" data-type="number"></DxColumn>
          <DxColumn data-field="MAINTENANCE_DATE" :allow-editing="true" :caption="$t('maintenance_date')" :allow-filtering="true" data-type="date" format="dd/MM/yyyy"></DxColumn>
          <DxColumn data-field="AMT" :allow-editing="true" :caption="$t('amt')" :allow-filtering="false" data-type="number"></DxColumn>
          <DxColumn data-field="INSTITUTION" :allow-editing="true" :caption="$t('institution')" :allow-filtering="false">
            <DxLookup display-expr="CODE_NM" value-expr="CODE" :data-source="itemInstitution_grid" />
          </DxColumn>
          <DxColumn data-field="CURRENT_ORGANIZATION" :allow-editing="false" :caption="$t('current_organization')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="CURRENT_CHARGER" :allow-editing="false" :caption="$t('current_charger')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MANAGE_NO" :allow-editing="false" :caption="$t('manage_no')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="INSPECTION_CHARGER" :allow-editing="true" :caption="$t('inspection_charger')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ASSET_DES" :allow-editing="false" :caption="$t('apply_item_name')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="REMARK" :allow-editing="false" :caption="$t('remark')" :allow-filtering="false"></DxColumn>
          <!-- <DxSelection mode="multiple" show-check-boxes-mode="always" :deferred="false" /> -->
          <DxSelection mode="multiple" />
          <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
          <DxFilterRow :visible="true" />
          <DxExport :enabled="true" :allow-export-selected-data="true" />
          <!-- <DxPaging :enabled="false"/>              
                  <DxFilterRow 
              :visible="true" 
              apply-filter="onClick"
          /> -->

          <!-- <DxSelection mode="multiple" show-check-boxes-mode="always" /> -->
          <!-- <DxEditing mode="cell"  :allow-updating="true" start-edit-action="dblClick" /> -->
          <!-- <DxScrolling mode="virtual" row-rendering-mode="virtual" /> -->
        </DxDataGrid>
      </v-card>
    </v-col>
  </v-row>
  <v-dialog v-model="dialog_bom" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t("request_history") }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialog_bom = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card class="pa-2 py-0" tile>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col cols="11" class="d-flex align-center"></v-col>
          <v-col cols="1" class="d-flex align-center">
            <v-btn icon tile color="success" :disabled="isProcessing" @click="onPopConfirmDel">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-card>
      <DataGridView ref="grdData2" :header="[
            {
              dataField: 'NO',
              caption: this.$t('status'),
              allowEditing: false
            },
            {
              dataField: 'STATUS',
              caption: this.$t('status'),
              allowEditing: false
            },            
            {
              dataField: 'RESULT_STATUS',
              caption: this.$t('result_status'),
              allowEditing: false
            },
            {
              dataField: 'ASSET_NAME_SHORT',
              caption: this.$t('asset_name_short'),
              allowEditing: false
            },
            {
              dataField: 'ASSET_NAME',
              caption: this.$t('asset_name'),
              allowEditing: false
            },
            {
              dataField: 'BRAND',
              caption: this.$t('brand'),
              allowEditing: false
            },
            {
              dataField: 'ASSET_SERIAL_NUMBER',
              caption: this.$t('asset_serial_number'),
              allowEditing: false
            },
            {
              dataField: 'ASSET_MODEL',
              caption: this.$t('asset_model'),
              allowEditing: false
            },
            {
              dataField: 'DEGREE',
              caption: this.$t('degree'),
              allowEditing: false
            },
            {
              dataField: 'START_ORGANIZATION',
              caption: this.$t('start_organization'),
              allowEditing: false
            },
            {
              dataField: 'CHARGER',
              caption: this.$t('charger'),
              allowEditing: false
            },
            {
              dataField: 'MA_TYPE',
              caption: this.$t('ma_type'),
              allowEditing: false
            },
            {
              dataField: 'MA_VALUE',
              caption: this.$t('ma_value'),
              allowEditing: false
            },
            {
              dataField: 'LAST_DATE',
              caption: this.$t('last_date'),
              allowEditing: false
            },
            {
              dataField: 'NEXT_MAINTENANCE_DATE',
              caption: this.$t('next_maintenance_date'),
              allowEditing: false
            },
            {
              dataField: 'REMAINED_DATE',
              caption: this.$t('remained_date'),
              allowEditing: false
            },
            {
              dataField: 'REMAINED_DAYS',
              caption: this.$t('remained_days'),
              allowEditing: false
            },
            {
              dataField: 'MAINTENANCE_DATE',
              caption: this.$t('maintenance_date'),
              allowEditing: false
            },
            {
              dataField: 'AMT',
              caption: this.$t('amt'),
              allowEditing: false
            },
            {
              dataField: 'INSTITUTION',
              caption: this.$t('institution'),
              allowEditing: false
            },
            {
              dataField: 'CURRENT_ORGANIZATION',
              caption: this.$t('current_organization'),
              allowEditing: false
            },
            {
              dataField: 'CURRENT_CHARGER',
              caption: this.$t('current_charger'),
              allowEditing: false
            },
            {
              dataField: 'MANAGE_NO',
              caption: this.$t('manage_no'),
              allowEditing: false
            },
            {
              dataField: 'INSPECTION_CHARGER',
              caption: this.$t('inspection_charger'),
              allowEditing: false
            },
            {
              dataField: 'ASSET_DES',
              caption: this.$t('asset_des'),
              allowEditing: false
            },
            {
              dataField: 'REMARK',
              caption: this.$t('remark'),
              allowEditing: false
            }
          ]" sel_procedure="LG_SEL_9610010_GRID_2" upd_procedure="LG_UPD_9610010_GRID" select_mode="MultipleHideBox" :filter_paras="[this.txtAssetID]" :update_paras="[                   
                    'TLG_PRTY_INS_REQUEST_PK'
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ,
                    ]" @is_process="isProcessing = $event" />
    </v-card>
  </v-dialog>
  <employeedialog ref="employeeDialog" @callBackData="mappingEmp"></employeedialog>
  <employeedialog ref="employeeDialog_M" @callBackData="mappingChargerGrid_M"></employeedialog>
  <confirm-dialog ref="confirm_dialog_detail" @onConfirm="onDelete(1)"></confirm-dialog>

</v-container>
</template>

<script>
import DataGridView from "@/components/control/DataGridView";
import {
  DxDateBox,
  DxCalendarOptions
} from "devextreme-vue/date-box";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import DxDataGrid, {
  DxExport
} from "devextreme-vue/data-grid";
import DateControl from "@/components/control/DateControl";
import DatePicker from "@/components/control/DatePicker";
import confirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    DataGridView,
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    DxDateBox,
    DxCalendarOptions,
    DxDataGrid,
    DxExport,
    "date-control": DateControl,
    "date-picker": DatePicker,
    confirmDialog
  },

  data: () => ({
    txtNextMain: new Date().toISOString().substr(0, 7),
    menuMonth: false,
    menuMonthEnd: false,
    txtNextMainEnd: new Date().toISOString().substr(0, 7),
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
    itemMA_TYPE: [],
    currentSelectedRowKeys_M: [],
    currentDeselectedRowKeys_M: [],
    allSelectedRowKeys_M: [],
    allSelectedRowsData_M: [],
    selectedItemKeys_M: [],
    selectedRow_M: [],
    rowIndex_grid_m: "",
    dialog_bom: false
  }),

  computed: {
    heightGrid() {
      if (this.windowHeight >= 969) {
        return this.windowHeight - 217;
      } else {
        return this.windowHeight - 217;
      }
    },
    user() {
      return this.$store.getters["auth/user"];
    }
  },

  mounted() {
    this.getItemGroup();
    this.getMaintenance();
    this.getInstitution();
    this.getAssetList([""]);
    this.getMA_TYPE();
  },

  created() {

  },
  watch: {
    lstItemGroup(value) {
      this.getAssetList([value]);
    },
    txtNextMainEnd(value) {
      console.log(value);
      this.onSearchGridMaster();
    },
    dialog_bom(value) {
      if (value) {
        setTimeout(() => {
          this.onSearch(1);
        }, 500)
      }
    }
  },

  methods: {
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
      /*this.dataList[this.rowIndex_grid_m].INSPECTION_CHARGER_PK = item.PK;
      this.dataList[this.rowIndex_grid_m].INSPECTION_CHARGER = item.FULL_NAME;
      this.dataList[this.rowIndex_grid_m]._rowstatus = "u";
      this.rowIndex_grid_m = "";*/
    },

    async getItemGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_ITEMGRP",
        para: ['']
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

    async getMA_TYPE() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9610010_MA_TYPE",
        para: ['']
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemMA_TYPE = result;
      } else {
        this.itemMA_TYPE = [];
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
        selpro: "LG_SEL_9610010_GRID",
        para: paramsData
      };
      this.dataList = await this._dsoCall(dso, "select", false);
    },

    onSearchGridMaster() {
      let param = [
        this.lstItemGroup,
        this.txtAssetID,
        this.lstMaintenance,
        this.txtNextMain.replace("-", ""),
        this.txtNextMainEnd.replace("-", ""),
        this.lstInstitution
      ];
      this.getDataMaster(param);
    },

    onsaveGridMaster() {
      this.saveRequest(this.dataList);
    },

    async saveRequest(dblist) {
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
          selpro: "LG_SEL_9610010_GRID",
          updpro: "LG_UPD_9610010_GRID",
          para: param,
          elname: [
            "_rowstatus",
            "TLG_PRTY_INS_REQUEST_PK",
            "TLG_MA_ASSET_PK",
            "TLG_MA_ASSET_PROCESS_PK",
            "MA_TYPE",
            "MA_VALUE",
            "LAST_DATE",
            "NEXT_MAINTENANCE_DATE",
            "REMAINED_DATE",
            "MAINTENANCE_DATE",
            "AMT",
            "INSTITUTION",
            "INSPECTION_CHARGER_PK",
            "REMARK",
            "STATUS",
            "INSPECTION_CHARGER"
          ],
          data: dblist
        };

        // this.dataList = await this._dsoCall(dso, "update", true);

        const result = await this._dsoCall(dso, "update", true);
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
          selpro: "LG_SEL_9610010_GRID",
          updpro: "LG_UPD_9610010_SUBMIT",
          para: param,
          elname: ["_rowstatus", "TLG_PRTY_INS_REQUEST_PK", "STATUS"],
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
          this.txtNextMain.replace("-", ""),
          this.txtNextMainEnd.replace("-", ""),
          this.lstInstitution
        ];

        const dso = {
          type: "grid",
          selpro: "LG_SEL_9610010_GRID",
          updpro: "LG_UPD_9610010_CANCEL",
          para: param,
          elname: ["_rowstatus", "TLG_PRTY_INS_REQUEST_PK", "STATUS"],
          data: this.dataList
        };

        // this.dataList = await this._dsoCall(dso, "update", true);

        const result = await this._dsoCall(dso, "update", true);
        if (result) {
          this.dataList = result;
        }
      });
    },

    OnRowPrepared(e) {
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
            e.column.dataField == "AMT" ||
            e.column.dataField == "INSTITUTION" ||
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
      }

      if (item.column.dataField == "ASSET_CODE" ||
        item.column.dataField == "ASSET_NAME" ||
        item.column.dataField == "ASSET_NAME_SHORT"
      ) {
        this.dialog_bom = true;
        // this.$refs.grdData2.loadData()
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

    formattedDate() {
      return this.date ? format(this.date, this.curLang.DATE_FORMAT) : "";
    },

    onrowPrepared2(e) {
      e.component.refresh(true);
    },

    onSearch(pos) {
      switch (pos) {
        case 1:
          this.$refs.grdData2.loadData();
          break;
      }
    },

    onDelete(pos) {
      switch (pos) {
        case 1:
          setTimeout(() => {
            this.$refs.grdData2.deleteRows()
          }, 200)
          setTimeout(() => {
            this.$refs.grdData2.saveData()
          }, 200)
          break;
      }
    },

    onPopConfirmDel() {
      this.$refs.confirm_dialog_detail.showConfirm(this.$t("do_you_want_to_delete"), "warning");
    },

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
