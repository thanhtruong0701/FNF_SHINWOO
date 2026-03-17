<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
    <v-row
      cols="12"
      sm="12"
      md="12"
      lg="12"
      justify="space-between"
      class="px-2"
      no-gutters
    >
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-select
          :label="$t('type')"
          v-model="txtType"
          :items="itemType"
          item-value="PK"
          item-text="TYPE_NAME"
          persistent-hint
          :disabled="isProcessing"
          :loading="isProcessing"
          dense
          hide-details
          class="pr-1"
        ></v-select>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-text-field
          v-model="txtObject"
          clearable
          dense
          hide-details
          :label="$t('object')"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <v-text-field
          v-model="txtSchedule"
          clearable
          dense
          hide-details
          :label="$t('shedule')"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <DateControl
          :label="$t('from')"
          @returnValue="txtFrom = $event"
          :value="txtFrom"
          type="months"
          :disabled="isProcessing"
        ></DateControl>
      </v-col>
      <v-col cols="12" sm="6" md="3" lg="2">
        <DateControl
          :label="$t('to')"
          @returnValue="txtTo = $event"
          type="months"
          :disabled="isProcessing"
        ></DateControl>
      </v-col>
      <v-col cols="12" sm="6" md="2" lg="1">
        <v-row>
          <v-col cols="4" sm="4" md="4" lg="4">
            <v-btn
              icon
              tile
              :color="currentTheme"
              :disabled="isProcessing"
              @click="onSearch"
            >
              <v-icon>mdi-magnify</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="4" sm="4" md="4" lg="4">
            <v-btn
              icon
              tile
              :color="currentTheme"
              :disabled="isProcessing"
              @click="onReport"
            >
              <v-icon>mdi-file-excel</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="4" sm="4" md="4" lg="4">
            <v-btn
              icon
              tile
              :color="currentTheme"
              :disabled="isProcessing"
              @click="onSave"
            >
              <v-icon>mdi-content-save</v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <v-row cols="12">
      <v-col cols="12">
        <DataGridView
          ref="gridMonth"
          :header="headerMonth"
          :max_height="height_gridMonth"
          sel_procedure="LG_SEL_9630087_1"
          :filter_paras="[
            this.txtFrom,
            this.txtTo,
            this.txtType,
            this.txtObject,
            this.txtSchedule,
          ]"
          :is_allow_paste="false"
          @is_process="isProcessing = $event"
          @cellDblClick="onCellDbClick"
          @savedEditData="doSave"
        />
      </v-col>
    </v-row>
    <requestFileDialog
      ref="RequestFile"
      @returnUploadFile="mappingRequestFile"
    ></requestFileDialog>
    <DatePickerDialog ref="dpd" @returnData="returnData"> </DatePickerDialog>
  </v-container>
</template>
<script>
import DateControl from "@/components/control/DateControl";
import DatePickerDialog from "@/components/dialog/DatePickerDialog";
import DataGridView from "@/components/control/DataGridView";

import moment from "moment";

export default {
  layout: "default",
  components: {
    DateControl,
    DatePickerDialog,
    DataGridView,
    requestFileDialog: () =>
      import("@/components/part/95/50/9550010_request_file"),
  },

  data: () => ({
    txtSchedule: null,
    txtObject: null,
    txtType: "",
    txtFrom: null,
    txtTo: null,
    headerMonth: null,

    lstSpecGrp: [],
    selectedRowKeys: null,
    lstSpec: [],
    masterPK: null,

    ercentage_company: 50,
    show_setting: false,
    dialogIsShow: false,
    modelGrid: {
      P_DATAFIELD: "",
      P_VALUE: "",
      P_PK: "",
      P_FIELD_NAME: "",
    },
    FILE_QTY_OLD: 0,
    itemType: [],
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    height_gridMonth() {
      return this.windowHeight - 210;
    },
  },

  created() {
    this.lstCompany = this.user.TCO_COMPANY_PK;
  },
  mounted() {
    this.txtFrom = this.txtFrom.substring(0, 4) + "01";
    this.bodyInit();
  },
  watch: {
    txtYear(val) {},

    // txtFrom(val) {
    //   console.log(val);
    // },
    // txtTo(val) {
    //  // console.log(val);
    // },
  },

  methods: {
    async bodyInit() {
      const promises = [
        (this.itemType = await this.getDataList("LG_SEL_9630087_4")),
      ];
      this.itemType.unshift({
        PK: "",
        TYPE_NAME: "ALL",
      });
      await Promise.all(promises);
    },

    mappingRequestFile() {
      this.modelGrid.P_VALUE = this.$refs.RequestFile.FILE_QTY;
      if (Number(this.FILE_QTY_OLD) != Number(this.modelGrid.P_VALUE)) {
        this.$refs.gridMonth.setCellValue(
          this.modelGrid.P_DATAFIELD,
          this.modelGrid.P_VALUE,
          this.modelGrid.P_PK,
          this.modelGrid.P_FIELD_NAME
        );
        setTimeout(() => {
          this.onSave();
          this.modelGrid.P_DATAFIELD = "";
          this.modelGrid.P_VALUE = "";
          this.modelGrid.P_PK = "";
          this.modelGrid.P_FIELD_NAME = "";
        }, 500);
      }
    },
    onCellDbClick(item) {
      if (item.columnIndex < 4) {
        return;
      }

      if (item.data.CODE_NM == "ATTACH") {
        this.modelGrid.P_DATAFIELD = item.column.dataField;
        this.modelGrid.P_PK = item.data.UNIQUEID;
        this.modelGrid.P_FIELD_NAME = "UNIQUEID";

        this.FILE_QTY_OLD = this.$refs.gridMonth.getCellValue(
          item.column.dataField,
          item.rowIndex
        );
        item.data._rowstatus = "u";
        let params = [
          item.data._rowstatus,
          item.data.TLG_PLAN_INFO_OTM_PK,
          item.data.TLG_PLAN_PROP_OTM_PK,
          item.data.TLG_PLAN_SCH_OTM_PK,
          item.data.CODE_NM,
          item.column.dataField,
          this.FILE_QTY_OLD,
        ];
        this.$refs.RequestFile.dialogIsShow = true;
        this.$refs.RequestFile.masterPK = null;
        this.$refs.RequestFile.isCreateMaster = true;
        this.$refs.RequestFile.table_name = "TLG_PLAN_OTM";
        this.$refs.RequestFile.procedure_upload = "LG_UPD_9630087_2";
        this.$refs.RequestFile.folder = "9630087";
        this.$refs.RequestFile.procedure_search = "LG_SEL_9630087_3";
        this.$refs.RequestFile.procedure_save = "LG_UPD_9630087_3";
        this.$refs.RequestFile.radioGroup = "1";
        this.$refs.RequestFile.isCreateMaster = true;
        this.$refs.RequestFile.procedure_create_master = "lg_upd_9630087_1";
        this.$refs.RequestFile.params_create_master = params;
      } else if (item.data.CODE_NM == "PLAN" || item.data.CODE_NM == "RESULT") {
        this.modelGrid.P_DATAFIELD = item.column.dataField;
        this.modelGrid.P_PK = item.data.UNIQUEID;
        this.modelGrid.P_FIELD_NAME = "UNIQUEID";

        this.FILE_QTY_OLD = this.$refs.gridMonth.getCellValue(
          item.column.dataField,
          item.rowIndex
        );

        this.$refs.dpd.value = this.FILE_QTY_OLD;
        this.$refs.dpd.dialogIsShow = true;
      }
    },
    returnData(val) {
      if (val != this.modelGrid.FILE_QTY_OLD) {
        this.$refs.gridMonth.setCellValue(
          this.modelGrid.P_DATAFIELD,
          val,
          this.modelGrid.P_PK,
          this.modelGrid.P_FIELD_NAME
        );
      }
    },

    onSearch() {
      this.processHeader();
    },
    onReport() {
      this.$refs.gridMonth.exportToExcelDefault();
    },
    onSave() {
      this.$refs.gridMonth.saveEditDataBefore();
    },

    async doSave() {
      let dataUpdate = [];
      let data = this.$refs.gridMonth.getDataSource();
      let cells = this.$refs.gridMonth.getCellEditHistory();
      data.forEach(function (entry) {
        if (entry._rowstatus == "u") {
          if (cells[entry.UNIQUEID]) {
            cells[entry.UNIQUEID].forEach(function (e) {
              dataUpdate.push({
                _rowstatus: entry._rowstatus,
                TLG_PLAN_INFO_OTM_PK: entry.TLG_PLAN_INFO_OTM_PK,
                TLG_PLAN_PROP_OTM_PK: entry.TLG_PLAN_PROP_OTM_PK,
                TLG_PLAN_SCH_OTM_PK: entry.TLG_PLAN_SCH_OTM_PK,
                PLAN_TYPE: entry.CODE_NM,
                KEY: e,
                DATA: entry[e],
              });
            });
          }
        }
      });

      let dso = {
        type: "grid",
        updpro: "lg_upd_9630087_1",

        elname: [
          "_rowstatus",
          "TLG_PLAN_INFO_OTM_PK",
          "TLG_PLAN_PROP_OTM_PK",
          "TLG_PLAN_SCH_OTM_PK",
          "PLAN_TYPE",
          "KEY",
          "DATA",
        ],
        data: dataUpdate,
      };

      const result = await this._dsoCall(dso, "update", false);

      this.$refs.gridMonth.loadData();
    },
    openpopup(data) {},

    processHeader() {
      let header2 = [
        {
          dataField: "TYPE_NAME",
          caption: this.$t("type"),
          width: "100",
          allowMerge: true,
        },
        {
          dataField: "ASSET_NAME",
          caption: this.$t("property"),
          width: "200",
          allowMerge: true,
        },
        {
          dataField: "SCH_NAME",
          caption: this.$t("schedule"),
          width: "100",
          allowMerge: true,
        },
        {
          dataField: "CODE_NM",
          caption: this.$t("factor"),
          width: "100",
          allowEditing: false,
        },
      ];

      //this.date_type = "months";
      let formYear1 = this.txtFrom <= this.txtTo ? this.txtFrom : this.txtTo;
      let toYear1 = this.txtFrom <= this.txtTo ? this.txtTo : this.txtFrom;

      var fy = formYear1.substring(0, 4);
      var ty = toYear1.substring(0, 4);

      var fm = formYear1.substring(4, 6);
      var tm = toYear1.substring(4, 6);

      if (fy === ty) {
        for (var i = fm; i <= tm; i++) {
          var iInt = parseInt(i);
          let fieldCaption = ty + "-" + (iInt < 10 ? "0" + iInt : iInt);
          let fieldName = ty + "" + (iInt < 10 ? "0" + iInt : iInt);

          header2.push(this.createObj2(fieldName, fieldCaption));
        }
      } else {
        for (var i = fm; i <= 12; i++) {
          var iInt = parseInt(i);
          let fieldCaption = ty + "-" + (iInt < 10 ? "0" + iInt : iInt);
          let fieldName = ty + "" + (iInt < 10 ? "0" + iInt : iInt);

          header2.push(this.createObj2(fieldName, fieldCaption));
        }

        for (var i = fy + 1; i < ty; i++) {
          for (var j = 1; j <= 12; j++) {
            var iInt = parseInt(j);
            let fieldCaption = i + "-" + (iInt < 10 ? "0" + iInt : iInt);
            let fieldName = i + "" + (iInt < 10 ? "0" + iInt : iInt);

            header2.push(this.createObj2(fieldName, fieldCaption, false));
          }
        }

        for (var i = 1; i <= tm; i++) {
          var iInt = parseInt(i);
          let fieldCaption = ty + "-" + (iInt < 10 ? "0" + iInt : iInt);
          let fieldName = ty + "" + (iInt < 10 ? "0" + iInt : iInt);

          header2.push(this.createObj2(fieldName, fieldCaption));
        }
      }

      this.headerMonth = header2;

      this.$refs.gridMonth.loadData();
    },
    formatDate(date) {
      var d = new Date(date - 1),
        month = "" + (d.getMonth() + 1),
        day = "" + d.getDate(),
        year = d.getFullYear();

      if (month.length < 2) month = "0" + month;
      if (day.length < 2) day = "0" + day;

      return [year, month, day].join("");
    },
    formatDate2(date) {
      var d = new Date(date - 1),
        month = "" + (d.getMonth() + 1),
        day = "" + d.getDate(),
        year = d.getFullYear();

      if (month.length < 2) month = "0" + month;
      if (day.length < 2) day = "0" + day;

      return [day, month, year].join("/");
    },
    getISOWeeks(y) {
      var d, isLeap;

      d = new Date(y, 0, 1);
      isLeap = new Date(y, 1, 29).getMonth() === 1;
      return d.getDay() === 4 || (isLeap && d.getDay() === 3) ? 53 : 52;
    },

    createObj2(fieldName, fieldCaption) {
      let seft = this;
      let o2 = {
        dataField: fieldName,
        caption: fieldCaption,
        allowEditing: true,
        customizeText: function (cellInfo, self) {
          if (cellInfo.value == null || cellInfo.value === "") {
            return "";
          }

          const userKeyRegExp = /^[0-9]{8}$/;

          const valid = userKeyRegExp.test(cellInfo.value);

          if (valid) {
            // console.log(seft.curLang.DATE_FORMAT);
            // return seft._formatDate(cellInfo.value, seft.curLang.DATE_FORMAT);

            return cellInfo.value.substring(0, 4) + "-" + cellInfo.value.substring(4, 6) + "-" + cellInfo.value.substring(6, 8);
          }

          return cellInfo.value;
        },

        // ,dataTypeLazy: {
        //   keyField: "CODE_NM",
        //   keyData: [
        //     { data: "PLAN", type: "date" },
        //     { data: "RESULT", type: "date" },
        //     { data: "ATTACH", type: "popup" },
        //     { data: "REMARK", type: "string" },
        //   ],
        // },
      };
      return o2;
    },
    _formatDate(date, monthFormatString) {
      return date ? moment(date).format(monthFormatString) : "";
    },
    async getDataList(p_procedure, p_param = []) {
      let dso = {};

      if (p_param.length == 0) {
        dso = {
          type: "list",
          selpro: p_procedure,
        };
      } else {
        dso = {
          type: "list",
          selpro: p_procedure,
          para: p_param,
        };
      }

      let result = await this._dsoCall(dso, "select", false);

      if (result) {
        return result;
      } else {
        return [];
      }
    },
  },
};
</script> 
<style scoped>
.tabs-class {
  border-bottom: 1px solid #1c6ea4;
}
.tabs-class div {
  padding-bottom: 0px;
}
</style>
