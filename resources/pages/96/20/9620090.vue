<template>
  <v-container fluid class="px-0 pt-0">
    <v-row align="center" justify="space-between" class="px-2">
      <v-col md="2" sm="2" lg="2" cols="12">
        <v-select
          :label="$t('inspection_type', _dictformid)"
          v-model="lstInsType"
          :items="itemInsType"
          item-text="INS_NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>

      <v-col md="2" sm="2" lg="2" cols="12">
        <v-select
          :label="$t('locale', _dictformid)"
          v-model="lstLocation"
          :items="itemLocation"
          item-text="INS_NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>

      <v-col md="1" sm="1" lg="1" cols="12">
        <v-select
          :label="$t('cycle', _dictformid)"
          v-model="lstCycle"
          :items="itemCycle"
          item-text="INS_NM"
          item-value="PK"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>

      <v-col md="1" sm="1" lg="1" cols="12">
        <v-select
          :label="$t('result_yn', _dictformid)"
          v-model="lstResultYN"
          :items="itemResultYN"
          item-text="NAME"
          item-value="CODE"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>

      <v-col md="1" sm="1" lg="1" cols="12">
        <v-select
          :label="$t('result', _dictformid)"
          v-model="lstResult"
          :items="itemResult"
          item-text="NAME"
          item-value="CODE"
          persistent-hint
          :disabled="isProcessing"
        ></v-select>
      </v-col>

      <v-col md="1" sm="1" cols="12" class="pt-2 pr-2">
        <date-picker
          :label="$t('from_date_req', 'common')"
          @returnValue="txtFromDate = $event"
          defaultType="today"
          :disabled="isProcessing"
        ></date-picker>
      </v-col>
      <v-col md="1" sm="1" cols="12" class="pt-2 pr-2">
        <date-picker
          :label="$t('to_date_req', 'common')"
          @returnValue="txtToDate = $event"
          defaultType="today"
          :disabled="isProcessing"
        ></date-picker>
      </v-col>

      <v-col md="2" sm="2" lg="2" cols="12" class="pt-2 pr-2">
        <v-text-field
          dense
          hide-details
          outlined
          :label="$t('', _dictformid)"
          v-model="txtSearch"
          clearable
          :disabled="isProcessing"
        ></v-text-field>
      </v-col>

      <v-col md="1" sm="1" lg="1" cols="12" class="pt-2 pr-2">
        <v-btn icon tile :color="currentTheme" @click="onSearchGridMaster">
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
        <v-btn icon tile :color="currentTheme" @click="onExcel">
          <v-icon>mdi-file-excel</v-icon>
        </v-btn>
      </v-col>
    </v-row>

    <v-row align="center" justify="center">
      <v-col cols="12" class="py-0">
        <v-card outlined tile v-resize="onResize">
          <DataGridView
            ref="gridContainer"
            :header="[
              {
                dataField: 'SEQ',
                caption: this.$t('seq'),
                width: '100',
                allowEditing: true,
              },
              {
                dataField: 'INS_DATE',
                caption: this.$t('result_date'),
                allowEditing: false,
              },
              {
                dataField: 'REQ_NO',
                caption: this.$t('request_no'),
                allowEditing: false,
              },
              {
                dataField: 'INSPECTION_TYPE',
                caption: this.$t('inspection_type'),
                allowEditing: false,
              },
              {
                dataField: 'LOCALE',
                caption: this.$t('locale'),
                allowEditing: false,
              },
              {
                dataField: 'INS_CYCLE',
                caption: this.$t('cycle_type'),
                allowEditing: false,
              },
              {
                dataField: 'LOCATION',
                caption: this.$t('location'),
                allowEditing: false,
              },
              {
                dataField: 'ASSET_NAME',
                caption: this.$t('asset_name'),
                allowEditing: false,
              },
              {
                dataField: 'MAINPOINT',
                caption: this.$t('mainpoint'),
                allowEditing: false,
              },
              {
                dataField: 'POINT',
                caption: this.$t('point'),
                allowEditing: false,
              },
              {
                dataField: 'SPEC1',
                caption: this.$t('spec1'),
                allowEditing: false,
              },
              {
                dataField: 'SPEC2',
                caption: this.$t('spec2'),
                allowEditing: false,
              },
              {
                dataField: 'SPEC3',
                caption: this.$t('spec3'),
                allowEditing: false,
              },
              {
                dataField: 'SPEC4',
                caption: this.$t('spec4'),
                allowEditing: false,
              },
              {
                dataField: 'MIN',
                caption: this.$t('min'),
                allowEditing: false,
              },
              {
                dataField: 'MAX',
                caption: this.$t('max'),
                allowEditing: false,
              },
              {
                dataField: 'INS_VAL',
                caption: this.$t('ins_val'),
                allowEditing: false,
              },
              {
                dataField: 'RESULT_YN',
                caption: this.$t('result_yn'),
                allowEditing: false,
              },
              {
                dataField: 'CHANGER_DT',
                caption: this.$t('changer_dt'),
                allowEditing: false,
              },
              {
                dataField: 'CHANGER_NM',
                caption: this.$t('changer_nm'),
                allowEditing: false,
              },
              {
                dataField: 'IMAGE',
                caption: this.$t('image'),
                allowEditing: false,
                dataType: 'popup',
              },
            ]"
            :filter_paras="[
              this.lstInsType,
              this.lstLocation,
              this.lstCycle,
              this.lstResultYN,
              this.lstResult,
              this.txtSearch,
              this.txtFromDate,
              this.txtToDate,
            ]"
            sel_procedure="lg_sel_9620090_grid_NOCACHE"
            @cellClick="onCellDbClickMasterGrid"
          />
        </v-card>
      </v-col>
    </v-row>

    <UpdateFileImgdialog
      ref="UpdateFileImgdialog"
      @returnUploadFile="mappingImgUploadFile"
    ></UpdateFileImgdialog>
  </v-container>
</template> 
 
<script>
import { DxDateBox, DxCalendarOptions } from "devextreme-vue/date-box";
import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import CellGridTextField from "@/components/table/CellGridTextField";
import confirmDialog from "@/components/dialog/ConfirmDialog";
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";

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
      import("@/components/part/96/20/9620090_upload_img"),
    DataGridView,
  },

  data: () => ({
    lstInsType: "",
    itemInsType: [],
    lstLocation: "",
    itemLocation: [],
    lstCycle: "",
    itemCycle: [],
    lstResultYN: "",
    itemResultYN: [
      {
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

    lstResult: "",
    itemResult: [
      {
        CODE: "",
        NAME: "",
      },
      {
        CODE: "Y",
        NAME: "PASS",
      },
      {
        CODE: "N",
        NAME: "FAIL",
      },
    ],
    txtFromDate: "",
    txtToDate: "",
    txtSearch: "",

    dataList: [],
    currentSelectedRowKeys_M: [],
    currentDeselectedRowKeys_M: [],
    allSelectedRowKeys_M: [],
    allSelectedRowsData_M: [],
    selectedItemKeys_M: [],
    selectedRow_M: [],
    rowIndex_grid_m: "",
    selectedItemKeys: [],
  }),

  computed: {
    heightGrid() {
      return this.windowHeight * 0.7;
    },
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  mounted() {
    this.onFirstCall();
  },

  created() {},
  watch: {},

  methods: {
    async onFirstCall() {
      const promises = [
        this.getIns_Type(),
        this.getLocation(),
        this.getCycle(),
      ];

      await Promise.all(promises);
    },

    async getIns_Type() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9620090_INS_TYPE",
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemInsType = result;
        this.lstInsType = result[0].PK;
      } else {
        this.itemInsType = [];
      }
    },

    async getLocation() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9620090_LOCATION",
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemLocation = result;
      } else {
        this.itemLocation = [];
      }
    },

    async getCycle() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9620090_CYCLE",
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemCycle = result;
      } else {
        this.itemCycle = [];
      }
    },

    async getDataMaster() {
      this.$refs.gridContainer.loadData();
    },
    onSearchGridMaster() {
      this.getDataMaster();
    },
    onExcel() {
      this.$refs.gridContainer.exportToExcelDefault();
    },

    onCellDbClickMasterGrid(item) {
      if (item.column.dataField) {
        if (item.column.dataField == "IMAGE") {
          //this.openImgFile()
          this.$refs.UpdateFileImgdialog.masterPK = item.data.PK;
          this.$refs.UpdateFileImgdialog.table_name = "ins_result_img";
          this.$refs.UpdateFileImgdialog.dialogIsShow = true;
        }
      }
    },

    formattedDate() {
      return this.date ? format(this.date, this.curLang.DATE_FORMAT) : "";
    },

    mappingImgUploadFile(item) {},
  },
};
</script>
