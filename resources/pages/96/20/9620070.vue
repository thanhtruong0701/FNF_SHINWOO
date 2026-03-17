<template>
<v-container fluid class="px-0 pt-0">
  <v-row dense class="pt-2">
    <v-col md="2">
      <date-picker :label="$t('from date', 'common')" @returnValue="txtFromDate = $event" defaultType='startOfMonth' :disabled="isProcessing"></date-picker>
    </v-col>
    <v-col md="2">
      <date-picker :label="$t('to date', 'common')" @returnValue="txtToDate = $event" defaultType='endOfMonth' :disabled="isProcessing"></date-picker>
    </v-col>
    <v-col md="2">
      <v-select :label="$t('inspection type', _dictformid)" v-model="lstInsType" :items="itemInsType" item-text="INS_NM" item-value="PK" persistent-hint dense hide-details :disabled="isProcessing"></v-select>
    </v-col>

    <v-col md="1">
      <v-btn small @click="onSearchAll">Search</v-btn>
    </v-col>
    <v-col md="1">
      <v-btn small @click="onProcess">Process</v-btn>
    </v-col>
    <!--  <v-col md="2">
      <v-btn small @click="onUpdate">Update</v-btn>
    </v-col> -->
  </v-row>

  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :height="heightGrid" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :no-data-text="$t('no_data', 'common')" ref="grdMaster" :column-auto-width="true" @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" @selection-changed="onSelectionGridMaster" dateSerializationFormat="yyyyMMdd" @cellDblClick="onCellDbClickMasterGrid" @cellPrepared="OnRowPrepared" @rowClick="selectionChangedDetail">
          <DxColumn data-field="INS_ID" :allow-editing="true" :caption="$t('inspection_type_id', this._dictformid)" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="CYCLE" :allow-editing="true" :caption="$t('cycle', this._dictformid)" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="REQ_ID" :allow-editing="true" :caption="$t('req_id', this._dictformid)" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="DATE_1" data-type="text" :caption="$t(header_DATE_1, this._dictFormID)" :visible.sync='isShow_DATE_1'></DxColumn>
          <DxColumn data-field="DATE_2" data-type="text" :caption="$t(header_DATE_2, this._dictFormID)" :visible.sync='isShow_DATE_2'></DxColumn>
          <DxColumn data-field="DATE_3" data-type="text" :caption="$t(header_DATE_3, this._dictFormID)" :visible.sync='isShow_DATE_3'></DxColumn>
          <DxColumn data-field="DATE_4" data-type="text" :caption="$t(header_DATE_4, this._dictFormID)" :visible.sync='isShow_DATE_4'></DxColumn>
          <DxColumn data-field="DATE_5" data-type="text" :caption="$t(header_DATE_5, this._dictFormID)" :visible.sync='isShow_DATE_5'></DxColumn>
          <DxColumn data-field="DATE_6" data-type="text" :caption="$t(header_DATE_6, this._dictFormID)" :visible.sync='isShow_DATE_6'></DxColumn>
          <DxColumn data-field="DATE_7" data-type="text" :caption="$t(header_DATE_7, this._dictFormID)" :visible.sync='isShow_DATE_7'></DxColumn>
          <DxColumn data-field="DATE_8" data-type="text" :caption="$t(header_DATE_8, this._dictFormID)" :visible.sync='isShow_DATE_8'></DxColumn>
          <DxColumn data-field="DATE_9" data-type="text" :caption="$t(header_DATE_9, this._dictFormID)" :visible.sync='isShow_DATE_9'></DxColumn>
          <DxColumn data-field="DATE_10" data-type="text" :caption="$t(header_DATE_10, this._dictFormID)" :visible.sync='isShow_DATE_10'></DxColumn>
          <DxColumn data-field="DATE_11" data-type="text" :caption="$t(header_DATE_11, this._dictFormID)" :visible.sync='isShow_DATE_11'></DxColumn>
          <DxColumn data-field="DATE_12" data-type="text" :caption="$t(header_DATE_12, this._dictFormID)" :visible.sync='isShow_DATE_12'></DxColumn>
          <DxColumn data-field="DATE_13" data-type="text" :caption="$t(header_DATE_13, this._dictFormID)" :visible.sync='isShow_DATE_13'></DxColumn>
          <DxColumn data-field="DATE_14" data-type="text" :caption="$t(header_DATE_14, this._dictFormID)" :visible.sync='isShow_DATE_14'></DxColumn>
          <DxColumn data-field="DATE_15" data-type="text" :caption="$t(header_DATE_15, this._dictFormID)" :visible.sync='isShow_DATE_15'></DxColumn>
          <DxColumn data-field="DATE_16" data-type="text" :caption="$t(header_DATE_16, this._dictFormID)" :visible.sync='isShow_DATE_16'></DxColumn>
          <DxColumn data-field="DATE_17" data-type="text" :caption="$t(header_DATE_17, this._dictFormID)" :visible.sync='isShow_DATE_17'></DxColumn>
          <DxColumn data-field="DATE_18" data-type="text" :caption="$t(header_DATE_18, this._dictFormID)" :visible.sync='isShow_DATE_18'></DxColumn>
          <DxColumn data-field="DATE_19" data-type="text" :caption="$t(header_DATE_19, this._dictFormID)" :visible.sync='isShow_DATE_19'></DxColumn>
          <DxColumn data-field="DATE_20" data-type="text" :caption="$t(header_DATE_20, this._dictFormID)" :visible.sync='isShow_DATE_20'></DxColumn>
          <DxColumn data-field="DATE_21" data-type="text" :caption="$t(header_DATE_21, this._dictFormID)" :visible.sync='isShow_DATE_21'></DxColumn>
          <DxColumn data-field="DATE_22" data-type="text" :caption="$t(header_DATE_22, this._dictFormID)" :visible.sync='isShow_DATE_22'></DxColumn>
          <DxColumn data-field="DATE_23" data-type="text" :caption="$t(header_DATE_23, this._dictFormID)" :visible.sync='isShow_DATE_23'></DxColumn>
          <DxColumn data-field="DATE_24" data-type="text" :caption="$t(header_DATE_24, this._dictFormID)" :visible.sync='isShow_DATE_24'></DxColumn>
          <DxColumn data-field="DATE_25" data-type="text" :caption="$t(header_DATE_25, this._dictFormID)" :visible.sync='isShow_DATE_25'></DxColumn>
          <DxColumn data-field="DATE_26" data-type="text" :caption="$t(header_DATE_26, this._dictFormID)" :visible.sync='isShow_DATE_26'></DxColumn>
          <DxColumn data-field="DATE_27" data-type="text" :caption="$t(header_DATE_27, this._dictFormID)" :visible.sync='isShow_DATE_27'></DxColumn>
          <DxColumn data-field="DATE_28" data-type="text" :caption="$t(header_DATE_28, this._dictFormID)" :visible.sync='isShow_DATE_28'></DxColumn>
          <DxColumn data-field="DATE_29" data-type="text" :caption="$t(header_DATE_29, this._dictFormID)" :visible.sync='isShow_DATE_29'></DxColumn>
          <DxColumn data-field="DATE_30" data-type="text" :caption="$t(header_DATE_30, this._dictFormID)" :visible.sync='isShow_DATE_30'></DxColumn>
          <DxColumn data-field="DATE_31" data-type="text" :caption="$t(header_DATE_31, this._dictFormID)" :visible.sync='isShow_DATE_31'></DxColumn>
          <DxSelection mode="single" />
          <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="false" />
          <DxFilterRow :visible="false" />
        </DxDataGrid>
      </v-card>
    </v-col>
  </v-row>
  <v-row dense class="pt-2">
    <v-col md="2">
      <v-text-field dense hide-details :label="$t('locale', _dictformid)" v-model="txtLocale" clearable :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="2">
      <v-text-field dense hide-details :label="$t('object', _dictformid)" v-model="txtObject" clearable :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="2">
      <v-text-field dense hide-details :label="$t('inspection_point', _dictformid)" v-model="txtIns_point" clearable :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="2">
      <v-text-field dense hide-details :label="$t('input_type', _dictformid)" v-model="txtInput_type" clearable :disabled="isProcessing"></v-text-field>
    </v-col>
    <v-col md="1">
      <v-btn small @click="onSearchAll2">Fillter</v-btn>
    </v-col>
  </v-row>
  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
        <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataListDT" :height="windowHeight * 0.50" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :paging="{pageSize:dataListDT.length}" :no-data-text="$t('no_data', 'common')" ref="grdDetail" :column-auto-width="true" @init-new-row="initNewRowDT" @row-inserted="rowInsertedDT" @row-updated="checkUpdatedDT" @selection-changed="onSelectionGridMasterDT" dateSerializationFormat="yyyyMMdd" @cellDblClick="onCellDbClickMasterGridDT" @cellPrepared="OnRowPreparedDT" @rowClick="selectionChangedDetailDT">
          <DxColumn data-field="SEQ" :allow-editing="false" :caption="$t('seq', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="INS_TYPE_NM" :allow-editing="false" :caption="$t('infla_checklist', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="LOCALE" :allow-editing="false" :caption="$t('locale', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="LOCATION" :allow-editing="false" :caption="$t('location', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="INS_PROPERTY_NM" :allow-editing="false" :caption="$t('inspection _property', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="RECODE_SEQ" :allow-editing="false" :caption="$t('recode_num ', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="MAINPOINT" :allow-editing="false" :caption="$t('maintenance_point_x4', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="POINT" :allow-editing="false" :caption="$t('point', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="SPEC1" :allow-editing="false" :caption="$t('inspection_contents_x7', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="SPEC2" :allow-editing="false" :caption="$t('inspection_standard_x8', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="SPEC3" :allow-editing="false" :caption="$t('inspection_method_x9', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="SPEC4" :allow-editing="false" :caption="$t('unit_x11', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxColumn data-field="INS_CYCLE" :allow-editing="false" :caption="$t('inspection_cycle_x10', this._dictformid)" :allow-filtering="true"></DxColumn>
          <DxSelection mode="single" />
          <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="false" />
          <DxFilterRow :visible="false" />
        </DxDataGrid>
      </v-card>
    </v-col>
  </v-row>

  <!-- <confirm-dialog ref="confirm_dialog" @onConfirm="saveGrid"></confirm-dialog>
<confirm-dialog ref="confirm_dialog_dt" @onConfirm="saveGridDT"></confirm-dialog> -->

  <!-- <EmployeeDialog ref="managerDialog" @callBackData="mappingMng"></EmployeeDialog>
<EmployeeDialog ref="chargerDialog" @callBackData="mappingCharger"></EmployeeDialog> -->

</v-container>
</template>

<script>
import moment from "moment";
import {
  DxDateBox,
  DxCalendarOptions
} from "devextreme-vue/date-box";
import CellGridCheckbox from '@/components/table/CellGridCheckbox';
import CellGridTextField from "@/components/table/CellGridTextField";
// import confirmDialog from "@/components/dialog/ConfirmDialog";
// import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import DatePicker from '@/components/control/DatePicker';
import DxDataGrid, {
  DxColumn
} from 'devextreme-vue/data-grid';

export default {
  layout: 'default',
  middleware: 'user',

  components: {
    DxDateBox,
    DxCalendarOptions,
    CellGridCheckbox,
    CellGridTextField,
    // confirmDialog,
    // EmployeeDialog,
    'date-picker': DatePicker,
    DxDataGrid,
    DxColumn
  },

  data: () => ({
    lstInsType: '',
    itemInsType: [],
    txtLocale: '',
    txtObject: '',
    txtIns_point: '',
    txtInput_type: '',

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
    dataListDT: [],
    currentSelectedRowKeys_DT: [],
    currentDeselectedRowKeys_DT: [],
    allSelectedRowKeys_DT: [],
    allSelectedRowsData_DT: [],
    selectedRow_DT: [],
    rowIndex_grid_dt: '',
    isNewDT: false,
    txtFromDate: '',
    txtToDate: '',

    /*header dong */
    isShow_DATE_1: true,
    isShow_DATE_2: true,
    isShow_DATE_3: true,
    isShow_DATE_4: true,
    isShow_DATE_5: true,
    isShow_DATE_6: true,
    isShow_DATE_7: true,
    isShow_DATE_8: true,
    isShow_DATE_9: true,
    isShow_DATE_10: true,
    isShow_DATE_11: true,
    isShow_DATE_12: true,
    isShow_DATE_13: true,
    isShow_DATE_14: true,
    isShow_DATE_15: true,
    isShow_DATE_16: true,
    isShow_DATE_17: true,
    isShow_DATE_18: true,
    isShow_DATE_19: true,
    isShow_DATE_20: true,
    isShow_DATE_21: true,
    isShow_DATE_22: true,
    isShow_DATE_23: true,
    isShow_DATE_24: true,
    isShow_DATE_25: true,
    isShow_DATE_26: true,
    isShow_DATE_27: true,
    isShow_DATE_28: true,
    isShow_DATE_29: true,
    isShow_DATE_30: true,
    isShow_DATE_31: true,
    header_DATE_1: "1",
    header_DATE_2: "2",
    header_DATE_3: "3",
    header_DATE_4: "4",
    header_DATE_5: "5",
    header_DATE_6: "6",
    header_DATE_7: "7",
    header_DATE_8: "8",
    header_DATE_9: "9",
    header_DATE_10: "10",
    header_DATE_11: "11",
    header_DATE_12: "12",
    header_DATE_13: "13",
    header_DATE_14: "14",
    header_DATE_15: "15",
    header_DATE_16: "16",
    header_DATE_17: "17",
    header_DATE_18: "18",
    header_DATE_19: "19",
    header_DATE_20: "20",
    header_DATE_21: "21",
    header_DATE_22: "22",
    header_DATE_23: "23",
    header_DATE_24: "24",
    header_DATE_25: "25",
    header_DATE_26: "26",
    header_DATE_27: "27",
    header_DATE_28: "28",
    header_DATE_29: "29",
    header_DATE_30: "30",
    header_DATE_31: "31",

    processResult: [],
    cycle_type: "",
    colIndex: ""

  }),

  computed: {
    heightGrid() {
      return this.windowHeight * 0.28
    },
    heightGridDT() {
      return this.windowHeight * 0.55
    },
    user() {
      return this.$store.getters["auth/user"];
    }

  },

  mounted() {
    this.onFirstCall()
  },

  created() {

  },
  watch: {

  },

  methods: {
    onSearchAll() {
      // this.txtLocale = ""
      // this.txtObject = ""
      // this.txtIns_point = ""
      // this.txtInput_type = ""
      this.getDataMaster()
    },
    onSearchAll2() {
      this.onCellDbClickMasterGrid()
    },
    onSetHeader() {
      let dt_to = moment(this.txtToDate, "YYYYMMDD");
      let dt_from = moment(this.txtFromDate, "YYYYMMDD");
      let dt_s = Number(dt_from.format("DD"))
      let diffDays = parseInt((dt_to - dt_from) / (1000 * 60 * 60 * 24)) + 1; //gives day difference 
      let seq = 1;
      diffDays = diffDays + dt_s
      let day = 1;

      this.isShow_DATE_1 = false,
        this.isShow_DATE_2 = false,
        this.isShow_DATE_3 = false,
        this.isShow_DATE_4 = false,
        this.isShow_DATE_5 = false,
        this.isShow_DATE_6 = false,
        this.isShow_DATE_7 = false,
        this.isShow_DATE_8 = false,
        this.isShow_DATE_9 = false,
        this.isShow_DATE_10 = false,
        this.isShow_DATE_11 = false,
        this.isShow_DATE_12 = false,
        this.isShow_DATE_13 = false,
        this.isShow_DATE_14 = false,
        this.isShow_DATE_15 = false,
        this.isShow_DATE_16 = false,
        this.isShow_DATE_17 = false,
        this.isShow_DATE_18 = false,
        this.isShow_DATE_19 = false,
        this.isShow_DATE_20 = false,
        this.isShow_DATE_21 = false,
        this.isShow_DATE_22 = false,
        this.isShow_DATE_23 = false,
        this.isShow_DATE_24 = false,
        this.isShow_DATE_25 = false,
        this.isShow_DATE_26 = false,
        this.isShow_DATE_27 = false,
        this.isShow_DATE_28 = false,
        this.isShow_DATE_29 = false,
        this.isShow_DATE_30 = false,
        this.isShow_DATE_31 = false;

      for (let i = dt_s; i < diffDays; i++) {

        if (seq > 31) {
          return
        }
        switch (seq) {
          case 1:
            this.header_DATE_1 = dt_from.add(0, 'day').format("DD")
            this.isShow_DATE_1 = true;
            break;
          case 2:
            this.header_DATE_2 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_2 = true;
            break;
          case 3:
            this.header_DATE_3 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_3 = true;
            break;
          case 4:
            this.header_DATE_4 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_4 = true;
            break;
          case 5:
            this.header_DATE_5 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_5 = true;
            break;
          case 6:
            this.header_DATE_6 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_6 = true;
            break;
          case 7:
            this.header_DATE_7 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_7 = true;
            break;
          case 8:
            this.header_DATE_8 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_8 = true;
            break;
          case 9:
            this.header_DATE_9 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_9 = true;
            break;
          case 10:
            this.header_DATE_10 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_10 = true;
            break;
          case 11:
            this.header_DATE_11 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_11 = true;
            break;
          case 12:
            this.header_DATE_12 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_12 = true;
            break;
          case 13:
            this.header_DATE_13 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_13 = true;
            break;
          case 14:
            this.header_DATE_14 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_14 = true;
            break;
          case 15:
            this.header_DATE_15 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_15 = true;
            break;
          case 16:
            this.header_DATE_16 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_16 = true;
            break;
          case 17:
            this.header_DATE_17 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_17 = true;
            break;
          case 18:
            this.header_DATE_18 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_18 = true;
            break;
          case 19:
            this.header_DATE_19 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_19 = true;
            break;
          case 20:
            this.header_DATE_20 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_20 = true;
            break;
          case 21:
            this.header_DATE_21 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_21 = true;
            break;
          case 22:
            this.header_DATE_22 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_22 = true;
            break;
          case 23:
            this.header_DATE_23 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_23 = true;
            break;
          case 24:
            this.header_DATE_24 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_24 = true;
            break;
          case 25:
            this.header_DATE_25 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_25 = true;
            break;
          case 26:
            this.header_DATE_26 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_26 = true;
            break;
          case 27:
            this.header_DATE_27 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_27 = true;
            break;
          case 28:
            this.header_DATE_28 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_28 = true;
            break;
          case 29:
            this.header_DATE_29 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_29 = true;
            break;
          case 30:
            this.header_DATE_30 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_30 = true;
            break;
          case 31:
            this.header_DATE_31 = dt_from.add(day, 'day').format("DD")
            this.isShow_DATE_31 = true;
            break;
        }
        seq++;
      }

    },

    onProcess() {
      this.isProcessing = true
      this.$axios.$post("dso/callproc", {
          proc: "LG_PRO_9620070_PROCESS",
          para: [
            this.txtFromDate,
            this.txtToDate,
            this.lstInsType
          ]
        })
        .then((res) => {
          if (res.data && res.data.length) {
            this.processResult = res.data
            this.getDataMaster()
          } else {
            this.processResult = []
          }
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs', 'common'), e.message)
        })
        .then(() => {
          this.isProcessing = false
        })
    },

    onUpdate() {
      this.isProcessing = true
      this.$axios.$post("dso/callproc", {
          proc: "LG_PRO_9620070_UPDATE",
          para: [
            this.txtFromDate,
            this.txtToDate,
            this.lstInsType
          ]
        })
        .then((res) => {
          if (res.data && res.data.length) {
            this.processResult = res.data
            this.getDataMaster()
          } else {
            this.processResult = []
          }
        })
        .catch((e) => {
          this.showNotification('danger', this.$t('error_occurs', 'common'), e.message)
        })
        .then(() => {
          this.isProcessing = false
        })
    },

    async onFirstCall() {
      const promises = [
        this.getInput_Type()

      ];
      await Promise.all(promises);

      if (this.itemInsType.length > 0) {
        this.lstInsType = this.itemInsType[0].PK
      }

    },

    async getInput_Type() {
      const dso = {
        type: 'list',
        selpro: 'LG_SEL_9620070_INS_TYPE'
      }
      const result = await this._dsoCall(dso, 'select', false)
      if (result) {
        this.itemInsType = result
      } else {
        this.itemInsType = []
      }
    },

    async getDataMaster() {
      this.onSetHeader()
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620070_GRID",
        para: [
          this.txtFromDate,
          this.txtToDate,
          this.lstInsType,
          this.txtLocale,
          this.txtObject,
          this.txtIns_point,
          this.txtInput_type
        ]
      };

      this.dataList = await this._dsoCall(dso, "select", false);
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

    checkUpdated(e) {
      if (e.data._rowstatus !== "i") {
        e.data._rowstatus = "u";
      }
    },

    checkUpdatedDT(e) {
      if (e.data._rowstatus !== "i") {
        e.data._rowstatus = "u";
      }
    },

    OnRowPrepared(e) {

      if (e.rowType === "header") {
        e.cellElement.style.textAlign = 'center'
      }

    },

    OnRowPreparedDT(e) {

      if (e.rowType === "header") {
        e.cellElement.style.textAlign = 'center'
      }

    },

    onCellDbClickMasterGrid(item = null) {
      if (item) {
        this.cycle_type = item.data.CYCLE_TYPE
        this.colIndex = item.columnIndex - 2
      }
      let para = [
        this.txtFromDate,
        this.txtToDate,
        this.lstInsType,
        this.cycle_type,
        this.colIndex,
        this.txtLocale,
        this.txtObject,
        this.txtIns_point,
        this.txtInput_type
      ]

      this.getDataDetail(para)

      //  console.log(item.columnIndex)
      //  console.log(item.rowIndex)
      //   console.log(item.data.CYCLE_TYPE)
      //    console.log(item.data.INS_PK)
      //      console.log(this.txtFromDate)
      //    console.log(this.txtToDate)
    },
    async getDataDetail(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620070_GRID_2",
        para: this._formatNullValuesToEmpty(paramsData)
      };
      this.dataListDT = await this._dsoCall(dso, "select", false);
    },

    onCellDbClickMasterGridDT(item) {

    },

    formattedDate() {
      return this.date ? format(this.date, this.curLang.DATE_FORMAT) : ''
    },

    initNewRow(e) {
      e.data._rowstatus = "i";

    },

    initNewRowDT(e) {
      e.data._rowstatus = "i";

    },

    rowInserted(e) {
      this.dataList.unshift(e.data);
      this.dataList.pop();
    },

    rowInsertedDT(e) {

      this.dataListDT.unshift(e.data);
      this.dataListDT.pop();
    },

    selectionChangedDetail(e) {
      this.selectedItemKeys = e;
    },

    selectionChangedDetailDT(e) {
      this.selectedItemKeysDT = e;

    },

    // confirmSave() {
    //  this.$refs.confirm_dialog.showConfirm(this.$t("do_you_want_save"));
    // },

  }

}
</script>
