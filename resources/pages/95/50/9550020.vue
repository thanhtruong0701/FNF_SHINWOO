<template>
<v-container fluid class="px-0 pt-2" v-resize="onResize">
  <v-row align="center" justify="space-between" no-gutters>
    <v-col md="12" sm="12" lg="12" cols="12" class="d-flex align-center">
      <date-picker :label="$t('955011190')" @returnValue="txtFromDate = $event" defaultType="today" :disabled="isProcessing"></date-picker>
      <span></span>
      <date-picker :label="$t('955011211')" @returnValue="txtToDate = $event" defaultType="today" :disabled="isProcessing"></date-picker>
      <v-select v-model="lstReqStatus" :items="itemReqStatus" item-text="CODE_NM" item-value="PK" :label="$t('status')" persistent-hint :disabled="isProcessing" :loading="isProcessing" dense hide-details class="pr-2"></v-select>
      <v-text-field :label="$t('955011204')" v-model="txtReq_No" clearable :disabled="isProcessing" :loading="isProcessing" persistent-hint class="pr-2" dense hide-details></v-text-field>
      <v-select v-model="lstProcess" :items="itemProcess" item-text="PROCESS_NAME" item-value="PK" :label="$t('955011200')" persistent-hint :disabled="isProcessing" :loading="isProcessing" class="pr-2" dense hide-details></v-select>
      <v-text-field :label="$t('mold')" v-model="txtMold" clearable :disabled="isProcessing" :loading="isProcessing" persistent-hint class="pr-2" dense hide-details></v-text-field>
      <v-text-field :label="$t('955011192')" v-model="txtLine" clearable :disabled="isProcessing" :loading="isProcessing" persistent-hint class="pr-2" dense hide-details></v-text-field>
      <v-text-field :label="$t('reqemp')" v-model="txtReqEmp" clearable :disabled="isProcessing" :loading="isProcessing" persistent-hint class="pr-2" dense hide-details></v-text-field>
      <v-text-field :label="$t('decisionemp')" v-model="txtDecEmp" clearable :disabled="isProcessing" :loading="isProcessing" persistent-hint class="pr-2" dense hide-details></v-text-field>
      <v-text-field :label="$t('qm')" v-model="txtQM" clearable :disabled="isProcessing" :loading="isProcessing" persistent-hint class="pr-2" dense hide-details></v-text-field>
      <v-text-field :label="$t('rnd')" v-model="txtRND" clearable :disabled="isProcessing" :loading="isProcessing" persistent-hint class="pr-2" dense hide-details></v-text-field>
      <v-btn icon tile :color="currentTheme" @click="onSearchGridMaster" :loading="isProcessing">
        <v-icon>mdi-magnify</v-icon>
      </v-btn>
    </v-col>
    <v-row align="center" justify="space-between" no-gutters>
      <v-col md="12" sm="12" lg="12" cols="12" class="d-flex align-center">
        <v-chip class="ma-2" small>
          {{ $t("slip_qty_by_status") }}
        </v-chip>
        <v-text-field :label="$t('total')" v-model="txtTotal" noclearable readonly class="centered-input pr-2"></v-text-field>
        <v-text-field :label="$t('request')" v-model="txtRequest" noclearable readonly class="centered-input pr-2"></v-text-field>
        <v-text-field :label="$t('decision')" v-model="txtDecision" noclearable readonly class="centered-input pr-2"></v-text-field>
        <v-text-field :label="$t('result')" v-model="txtResult" noclearable readonly class="centered-input pr-2"></v-text-field>
        <v-text-field :label="$t('completion')" v-model="txtCompletion" noclearable readonly class="centered-input pr-2"></v-text-field>
      </v-col>
    </v-row>
  </v-row>
  <v-row align="center" justify="center">
    <v-col cols="12" class="py-0">
      <v-card outlined tile v-resize="onResize">
				<DataGridView column-resizing-mode="widget" ref="grdSearch" :header="headerGrdS" :filterRow="true" select_mode="Single" :auto_load="false" :max_height="heightGrdD" sel_procedure="LG_SEL_9550020_GRID" @cellDblClick="onCellDbClickMasterGrid" :filter_paras=" [ txtFromDate, txtToDate, lstProcess, txtMold, txtLine, txtReq_No, lstReqStatus, txtReqEmp, txtDecEmp, txtQM, txtRND ]" />

        <!-- <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :no-data-text="$t('no_data', 'common')" ref="grdMaster" :column-auto-width="true" @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" @selection-changed="onSelectionGridMaster" dateSerializationFormat="yyyyMMdd" @cellDblClick="onCellDbClickMasterGrid" @cellPrepared="OnCellPrepared" @rowClick="selectionChangedDetail" :height="heightGrid" @rowPrepared="onrowPrepared">
          <DxColumn data-field="SEQ" :allow-editing="true" :caption="$t('seq')" data-type="number" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="STATUS_NM" :allow-editing="true" :caption="$t('status_nm')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="REQ_NO" :allow-editing="true" :caption="$t('955011204')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="REQ_DATE" :allow-editing="true" :caption="$t('955011202')" data-type="date" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MOLD_NAME" :allow-editing="true" :caption="$t('955011196')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="PROCESS_NAME" :allow-editing="true" :caption="$t('955011201')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="GROUP_NAME" :allow-editing="true" :caption="$t('955011193')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="LINE_NAME" :allow-editing="true" :caption="$t('955011192')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="REQ_EMP_NAME" :allow-editing="true" :caption="$t('req_emp_name')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="QM_DESC" :allow-editing="true" :caption="$t('qm_desc')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="RND_DESC" :allow-editing="true" :caption="$t('rnd_desc')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="REQ_DESC" :allow-editing="true" :caption="$t('955011203')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="RESPONSE" :allow-editing="true" :caption="$t('955011212')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="RESULT_MAIN_HOURS_TOTAL" :allow-editing="true" :caption="$t('955011208')" data-type="number" :allow-filtering="false" format="###,###,###.##"></DxColumn>
          <DxColumn data-field="RESULT_CURRENT_TASK" :allow-editing="true" :caption="$t('955011205')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MA_TASK_ID" :allow-editing="true" :caption="$t('955011210')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="MA_TASK_NAME" :allow-editing="true" :caption="$t('955011209')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="ORG_IN_CHARGE" :allow-editing="true" :caption="$t('955011198')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="NG_REPEAT_YN" :allow-editing="true" :caption="$t('955011197')" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="START_DATE" :allow-editing="true" :caption="$t('955011207')" data-type="date" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="END_DATE" :allow-editing="true" :caption="$t('955011213')" data-type="date" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="RESULT_MAIN_HOURS" :allow-editing="true" :caption="$t('955011194')" data-type="number" :allow-filtering="false" format="###,###,###.##"></DxColumn>
          <DxColumn data-field="IMG_QTY" :allow-editing="true" :caption="$t('955011199')" data-type="number" :allow-filtering="false"></DxColumn>
          <DxColumn data-field="CRT_BY" :allow-editing="true" :caption="$t('955011191')" :allow-filtering="false"></DxColumn>
          <DxPaging :enabled="false" />
          <DxSelection mode="single" />
          <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="false" />
          <DxFilterRow :visible="false" />
        </DxDataGrid> -->
      </v-card>
    </v-col>
  </v-row>
  <v-dialog v-model="dialog" width="600px">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ this.titleDialog }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialog = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text>
        <v-textarea readonly :value="this.dataDialog"></v-textarea>
      </v-card-text>
    </v-card>
  </v-dialog>
  <confirm-dialog ref="confirm_dialog" @onConfirm="saveGrid"></confirm-dialog>
  <UpdateFileImgdialog ref="UpdateFileImgdialog" @returnUploadFile="mappingImgUploadFile"></UpdateFileImgdialog>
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
import DatePicker from "@/components/control/DatePicker";

export default {
  layout: "default",
  middleware: "user",

  components: {
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    DxDateBox,
    DxCalendarOptions,
    CellGridCheckbox,
    CellGridTextField,
    confirmDialog,
    "date-picker": DatePicker,
    UpdateFileImgdialog: () =>
      import("@/components/part/95/50/9550020_upload_img")
  },

  data: () => ({
    headerGrdS: [],
    txtFromDate: "",
    txtToDate: "",
    lstProcess: "",
    itemProcess: [],
    txtMold: "",
    txtLine: "",
    txtReq_No: "",

    dataList: [],
    currentSelectedRowKeys_M: [],
    currentDeselectedRowKeys_M: [],
    allSelectedRowKeys_M: [],
    allSelectedRowsData_M: [],
    selectedItemKeys_M: [],
    selectedRow_M: [],
    rowIndex_grid_m: "",
    selectedItemKeys: [],
    itemReqStatus: [],
    lstReqStatus: "",
    txtReqEmp: "",
    txtDecEmp: "",
    txtQM: "",
    txtRND: "",
    txtTotal: 0,
    txtRequest: 0,
    txtDecision: 0,
    txtResult: 0,
    txtCompletion: 0,
    dialog: false,
    dataDialog: '',
    titleDialog: ''
  }),

  computed: {
    heightGrid() {
      /*switch (this.$vuetify.breakpoint.name) {
      	case "xl":

return this.windowHeight * 0.8;

break;
      	case "lg":

return this.windowHeight * 0.68;

break;
      	default:

return this.windowHeight * 0.68;
      } */
      //  alert(this.$vuetify.breakpoint.name)

      if (this.windowHeight >= 969) {
        //  return this.windowHeight * 0.75; 
        return this.windowHeight - 220
      } else {
        // return this.windowHeight * 0.7; 
        return this.windowHeight - 220
      }
    },
    user() {
      return this.$store.getters["auth/user"];
    }
  },

  mounted() {
    this.InnitList();
  },

  created() {
		this.initHeader()
	},
  watch: {},

  methods: {
		initHeader(){
			this.headerGrdS = [ 
				{ dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: false, }, 
				{ dataField: "STATUS_NM", caption: this.$t("status_nm"), width: 120, allowEditing: false, }, 
				{ dataField: "REQ_NO", caption: this.$t("req_no"), width: 120, allowEditing: false, }, 
				{ dataField: "REQ_DATE", caption: this.$t("req_date"), width: 120, allowEditing: false, dataType: "date",}, 
				{ dataField: "MOLD_NAME", caption: this.$t("mold_name"), width: 120, allowEditing: false, }, 
				{ dataField: "PROCESS_NAME", caption: this.$t("process_name"), width: 120, allowEditing: false, }, 
				{ dataField: "GROUP_NAME", caption: this.$t("group_name"), width: 120, allowEditing: false, }, 
				{ dataField: "LINE_NAME", caption: this.$t("line_name"), width: 120, allowEditing: false, }, 
				{ dataField: "REQ_EMP_NAME", caption: this.$t("req_emp_name"), width: 120, allowEditing: false, }, 
				{ dataField: "QM_DESC", caption: this.$t("qm_desc"), width: 120, allowEditing: false, }, 
				{ dataField: "RND_DESC", caption: this.$t("rnd_desc"), width: 120, allowEditing: false, }, 
				{ dataField: "REQ_DESC", caption: this.$t("req_desc"), width: 120, allowEditing: false, }, 
				{ dataField: "RESPONSE", caption: this.$t("response"), width: 120, allowEditing: false, }, 
				{ dataField: "RESULT_MAIN_HOURS_TOTAL", caption: this.$t("result_main_hours_total"), width: 120, allowEditing: false, dataType: "number", formatFloat: 2,}, 
				{ dataField: "RESULT_CURRENT_TASK", caption: this.$t("result_current_task"), width: 120, allowEditing: false, }, 
				{ dataField: "MA_TASK_ID", caption: this.$t("ma_task_id"), width: 120, allowEditing: false, }, 
				{ dataField: "MA_TASK_NAME", caption: this.$t("ma_task_name"), width: 120, allowEditing: false, }, 
				{ dataField: "MA_TASK_TYPE", caption: this.$t("task_type"), width: 120, allowEditing: false, }, 
				{ dataField: "DESCRIPTION", caption: this.$t("description"), width: 120, allowEditing: false, }, 
				{ dataField: "ORG_IN_CHARGE", caption: this.$t("org_in_charge"), width: 120, allowEditing: false, }, 
				{ dataField: "NG_REPEAT_YN", caption: this.$t("ng_repeat_yn"), width: 120, allowEditing: false, }, 
				{ dataField: "START_DATE", caption: this.$t("start_date"), width: 120, allowEditing: false, dataType: "date",}, 
				{ dataField: "END_DATE", caption: this.$t("end_date"), width: 120, allowEditing: false, dataType: "date",}, 
				{ dataField: "RESULT_MAIN_HOURS", caption: this.$t("result_main_hours"), width: 120, allowEditing: false, dataType: "number", formatFloat: 2,}, 
				{ dataField: "IMG_QTY", caption: this.$t("img_qty"), width: 120, allowEditing: false, }, 
				{ dataField: "CRT_BY", caption: this.$t("crt_by"), width: 120, allowEditing: false, }, 
			]
		},
    async InnitList() {
      const promises = [
        this.getProcess([
          this.user.TCO_COMPANY_PK === null ? "0" : this.user.TCO_COMPANY_PK,
          "35"
        ]),
        this.getReqStatus()
      ];
      await Promise.all(promises);
      this.lstReqStatus = this.itemReqStatus[this.itemReqStatus.length - 1].PK;
    },

    async getProcess(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550020_PROCESS",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemProcess = result;
      } else {
        this.itemProcess = [];
      }
    },

    async getDataMaster(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9550020_GRID",
        para: paramsData
      };
      this.dataList = await this._dsoCall(dso, "select", false);
      this.txtTotal = 0;
      this.txtRequest = 0;
      this.txtDecision = 0;
      this.txtResult = 0;
      this.txtCompletion = 0;
      if (this.dataList.length > 0) {
        this.dataList.forEach(element => {
          this.txtTotal = this.txtTotal + 1;
          if (element.STATUS == "1" || element.STATUS == "10") {
            this.txtRequest = this.txtRequest + 1;
          }
          if (element.STATUS == "20") {
            this.txtDecision = this.txtDecision + 1;
          }
          if (element.STATUS == "30") {
            this.txtResult = this.txtResult + 1;
          }
          if (element.STATUS == "40") {
            this.txtCompletion = this.txtCompletion + 1;
          }
        });
      }

    },
    onSearchGridMaster() {
			this.$refs.grdSearch.loadData()
      // let param = [ this.txtFromDate, this.txtToDate, this.lstProcess, this.txtMold, this.txtLine, this.txtReq_No, this.lstReqStatus, this.txtReqEmp, this.txtDecEmp, this.txtQM, this.txtRND ];
      // this.getDataMaster(param);
    },
    async saveGrid() {
      let param = [this.lstInput_Type, this.txtMethodID];

      const dso = {
        type: "grid",
        selpro: "LG_SEL_9620040_GRID",
        updpro: "LG_UPD_9620040_GRID",
        para: param,
        elname: [
          "_rowstatus",
          "PK",
          "METHOD_ID",
          "METHOD_NM",
          "METHOD_LNM",
          "METHOD_FNM",
          "INPUT_TYPE",
          "MIN",
          "MAX",
          "PASS_CONDITION",
          "SAMPLING_TIMES",
          "SAMPLING_PASS_TIMES",
          "FROM_DATE",
          "TO_DATE",
          "ACTIVE_YN"
        ],
        data: this.dataList
      };
      const result = await this._dsoCall(dso, "update", true);
      if (result) {
        this.dataList = result;
      }
      this.selectedItemKeys = [];
    },
    onSelectionGridMaster(e) {
      this.currentSelectedRowKeys_M = e.currentSelectedRowKeys;
      this.currentDeselectedRowKeys_M = e.currentDeselectedRowKeys;
      this.allSelectedRowKeys_M = e.selectedRowKeys;
      this.allSelectedRowsData_M = e.selectedRowsData;
      // this.selectedItemKeys_M = e.selectedRowKeys;

      this.selectedRow_M = e.selectedRowsData;
    },

    checkUpdated(e) {
      if (e.data._rowstatus !== "i") {
        e.data._rowstatus = "u";
      }
    },

    OnCellPrepared(e) {
      if (e.rowType === "header") {
        e.cellElement.style.textAlign = "center";
      }

      // if (e.rowType === "data") {
      //   if (
      //     e.column.dataField == "REQ_DESC" ||
      //     e.column.dataField == "RESPONSE"
      //   ) {
      //     e.cellElement.style.whiteSpace = "pre-line";
      //   }
      // }
    },

    onCellDbClickMasterGrid(item) {
      if (item.column.dataField == "IMG_QTY") {
        this.openImgFile();
        this.$refs.UpdateFileImgdialog.masterPK = item.data.TLG_MA_REQ_TASK_PK;
        this.$refs.UpdateFileImgdialog.table_name = "TES_FILEINFO";
      }
      switch (item.column.dataField) {
        case "REQ_DESC":
          this.titleDialog = this.$t("955011203")
          this.dataDialog = item.data.REQ_DESC
          this.dialog = true
          break;
        case "RESPONSE":
          this.titleDialog = this.$t("955011212")
          this.dataDialog = item.data.RESPONSE
          this.dialog = true
          break;
      }
    },

    onrowPrepared(e) {
      e.component.refresh(true);
    },

    formattedDate() {
      return this.date ? format(this.date, this.curLang.DATE_FORMAT) : "";
    },

    initNewRow(e) {
      e.data._rowstatus = "i";
    },

    rowInserted(e) {
      this.dataList.unshift(e.data);
      this.dataList.pop();
    },

    valueChanged(e, colName, data) {
      const newValue = e.srcElement.checked ? "Y" : "N";
      this.changeValue(newValue, colName, data.PK, true);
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

    setMarkedDeleteRowColor(isMarked, idx) {
      if (isMarked) {
        this.$refs.grdMaster.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "#ff5252";
        this.dataList[idx]._rowstatus = "d";
      } else {
        this.$refs.grdMaster.instance.getRowElement(
          idx
        )[0].style.backgroundColor = "";
        this.dataList[idx]._rowstatus = "";
      }
    },

    selectionChangedDetail(e) {
      this.selectedItemKeys = e;
    },

    mappingImgUploadFile(item) {},

    openImgFile() {
      this.$refs.UpdateFileImgdialog.dialogIsShow = true;
    },
    async getReqStatus() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_COMMON",
        para: ["LGMM0001"]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemReqStatus = result;
      } else {
        this.itemReqStatus = [];
      }
    },

  }
};
</script>

<style scoped>
.fontSize {
  font-size: 14;
  color: red;
}

.centered-input :deep() input {
  text-align: right;
}
</style>
