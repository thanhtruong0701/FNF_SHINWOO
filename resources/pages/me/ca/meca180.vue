<template>
<div>
  <GwGridLayout dense flat containerClass="py-0" @callBackHeight="parentLayoutHeight = $event">
    <!-- <BaseTabs @changed="tabChanged">
      <BaseTab :name="$t('leak')" tabname="leak" :eager="true"> -->
    <GwGridLayout child dense flat align="start" colsPerRow="2" containerClass="py-0 px-1" percentHeight="100" @callBackHeight="childrenLayoutHeight = $event">
      <BaseSelect :label="$t('machine')" colspan="1" v-model="selectedMachine" :lstData="machineList" item-text="name" item-value="id" @change="onSearch" />
      <BaseSelect :label="$t('cavity')" colspan="1" v-model="selectedCavity" :lstData="cavityList" item-text="name" item-value="id" />
      <div colspan="2">
        <v-col lg="12" cols="12" class="px-0 py-0">
          <v-row dense class="px-0 py-0">
            <v-col lg="9" cols="12" class="px-0 py-0">
              <BaseInput :label="$t('employee')" v-model="set_emp_name" />
            </v-col>

            <v-col lg="3" cols="12" class="px-0 py-0">
              <v-row class="px-0 py-0">
                <BaseButton icon_type="find" onlyIcon @onclick="onPopEmp" />
                <BaseButton icon_type="set" onlyIcon @onclick="onSetLine('EMP')" />
              </v-row>
            </v-col>
          </v-row>
        </v-col>
      </div>
      <DxDateBox type="datetime" display-format="MM/dd/yyyy HH:mm" v-model="date_from" colspan="1" :label="$t('from')" :placeholder="$t('from')" :hint="$t('from')" @valueChanged="changedFromDate" />
      <DxDateBox type="datetime" display-format="MM/dd/yyyy HH:mm" v-model="date_to" colspan="1" :label="$t('to')" :placeholder="$t('to')" :hint="$t('to')" @valueChanged="changedToDate" />

      <GwFlexBox colspan="3" justify="start">
        <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('report')" @onclick="onReport" />
      </GwFlexBox>

      <GwFlexBox colspan="3" align="center" justify="space-between">
        <v-btn outlined small color="info" @click="onUpdate('REWORK')">
          {{ $t("rework") }}
        </v-btn>
        <v-btn outlined small color="success" @click="onUpdate('TEST')">
          {{ $t("calibration_test") }}
        </v-btn>
        <v-btn outlined small color="error" @click="onUpdate('CLEAR')">
          {{ $t("cancel") }}
        </v-btn>
      </GwFlexBox>
      <BaseTabs colspan="2">
        <BaseTab :name="$t('summary_info')">
          <BaseGridView ref="gridSum" :headertype="1" :editable="false" :selectionmode="'singlerow'" :height="gridHeight" :header="sumHeaders" />
        </BaseTab>
      </BaseTabs>
      <BaseTabs colspan="10">
        <BaseTab :name="$t('item_info')">
          <BaseGridView ref="gridLeak" :headertype="1" :editable="false" :multiselect="true" :selectionmode="'checkbox'" @onSelectionDataChanged="onGridSelectionChanged" :height="gridHeight" :header="leakHeaders" sel_procedure="mes_sel_meca180_leak_nocache" :filter_paras="[selectedMachine, fromDate, toDate]" />
        </BaseTab>
      </BaseTabs>

      <v-card colspan="12">
        <line-chart ref="abctest" :data="data" :legendDisplay="false" :legendPos="'top'" :height="chartHeight" @chartResetZoom="resetZoom" @chartDisplayPoint="displayPoint"></line-chart>
      </v-card>
    </GwGridLayout>
    <!-- </BaseTab>
    </BaseTabs> -->
  </GwGridLayout>
  <employee-dialog ref="refEmployeeDialog" @callBackData="callBackMapEmp"></employee-dialog>
</div>
</template>

<script>
import moment from "moment";
import LineChart from "@/components/control/LineChart.vue";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";
import "chartjs-adapter-date-fns";
import {
  vi
} from "date-fns/locale";
export default {
  layout: "default",
  middleware: "user",
  components: {
    "line-chart": LineChart,
    EmployeeDialog,
  },

  data: () => ({
    parentLayoutHeight: 0,
    childrenLayoutHeight: 0,
    selectedTab: null,
    machineList: [],
    selectedCavity: "1-1",
    cavityList: [{
        name: "Cavity 1-1",
        id: "1-1"
      },
      {
        name: "Cavity 1-2",
        id: "1-2"
      },
    ],
    selectedMachine: "",
    fromDate: "",
    date_from: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      0,
      0,
      0
    ),
    set_emp_pk: "",
    set_emp_id: "",
    set_emp_name: "",
    item_id: "",

    interval: null,
    reNewData: null,
    realData: null,
    data: {},
    toDate: "",
    point: false,
    date_to: new Date(),
  }),

  created() {
    this.getMachine();
    //console.log("currentHour:", this.currentHour)
    
    if(this.currentHour >= 8 && this.currentHour <= 20) {
      //console.log("case 1")
      this.date_from = moment().hours(8).startOf('hour').toString(); // new Date( new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 8, 0, 0 )
      this.date_to =  moment().hours(20).startOf('hour').toString() // new Date( new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 20, 0, 0 )
    }     
    if(this.currentHour > 20 && this.currentHour <= 23) {
      //console.log("case 2.1")
      this.date_from = moment().hours(21).startOf('hour').toString()
      this.date_to = moment().add(1, 'days').hours(7).startOf('hour').toString()
    } 
    if(this.currentHour <= 0 && this.currentHour <= 7) {
      //console.log("case 2.2")
      this.date_from = moment().subtract(1, 'days').hours(21).startOf('hour').toString()
      this.date_to = moment().add(1, 'days').hours(7).startOf('hour').toString()
    }    
    //console.log(this.date_from, this.date_to)
    this.changedFromDate(this.date_from);
    this.changedToDate(this.date_to);
  },

  beforeDestroy() {
    clearInterval(this.interval);
  },
  
  mounted() {
    this.autoRefresh();
  },

  computed: {
    gridHeight() {
      return this._calculateHeight(this.childrenLayoutHeight, 35);
    },
    chartHeight() {
      return this._calculateHeight(this.childrenLayoutHeight, 45);
    },
    sumHeaders() {
      return [{
          title: this.$t("type"),
          dataField: "type",
          width: "70%",
          alignment: "left",
        },
        {
          title: this.$t("sum"),
          dataField: "sum",
          alignment: "right",
          type: "number",
          width: "30%",
        },
      ];
    },
    leakHeaders() {
      return [{
          title: this.$t("shift"),
          dataField: "shift_day",
          width: "10%",
          cellclassname: this.cellClassName,
        },
        {
          title: this.$t("date_time"),
          dataField: "date_time",
          width: "16%",
          cellclassname: this.cellClassName,
        },
        {
          title: this.$t("test_pressure"),
          dataField: "bar",
          width: "10%",
          alignment: "right",
          cellclassname: this.cellClassName,
        },
        {
          title: this.$t("leak"),
          dataField: "pressure",
          width: "10%",
          alignment: "right",
          cellclassname: this.cellClassName,
        },
        {
          title: this.$t("cavity"),
          dataField: "cavity",
          width: "10%",

          cellclassname: this.cellClassName,
        },
        {
          title: this.$t("employee"),
          dataField: "employee_nm",
          width: "20%",
          cellclassname: this.cellClassName,
        },
        {
          title: this.$t("result"),
          dataField: "result",
          width: "10%",
          cellclassname: this.cellClassName,
        },
        {
          title: this.$t("status"),
          dataField: "status",
          width: "10%",
          cellclassname: this.cellClassName,
        },
      ];
    },
    currentHour() {
      return moment().hour();
    }
  },

   
  methods: {
    autoRefresh() {
      this.interval = setInterval(() => {
        this.onSearch();
      }, 50 * 1000);
    },
    resetZoom() {
      this.onDrawChart();
    },
    displayPoint() {
      this.point = !this.point;
      this.onDrawChart();
    },
    onPopEmp() {
      this.$refs.refEmployeeDialog.dialogIsShow = true;
    },
    onSetLine(obj) {
      this.onUpdate("SET");
    },
    callBackMapEmp(objData) {
      //console.log(objData)
      this.set_emp_pk = objData.PK;
      this.set_emp_name = objData.FULL_NAME;
      this.set_emp_id = objData.EMP_ID;
    },

    changedFromDate(obj) {
      let date_from = "";
      if (obj.value == undefined) {
        date_from = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_from = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.fromDate = date_from;
    },

    changedToDate(obj) {
      let date_to = "";
      if (obj.value == undefined) {
        date_to = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_to = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.toDate = date_to;
    },

    async getMachine() {
      this.machineList = await this._callProcedure(
        "mes_sel_mes_machine",
        [""],
        "Y"
      );
    },
    getDate(x) {
      const dateString = x;
      var year = dateString.substring(6, 10);
      var month = dateString.substring(3, 5);
      var day = dateString.substring(0, 2);
      var hour = dateString.substring(11, 13);
      var minute = dateString.substring(14, 16);
      //var second = dateString.substring(17, 19);
      var date = new Date(year, month - 1, day, hour, minute);
      return date;
    },
    // cellClick(data) {
    //   ///console.log(data.data)
    //   let row = data.data;
    //   this.item_id = row.id;
    // },
    async onGridSelectionChanged(data, type) {
      let itemIdStr = "";
      for (let i = 0; i < data.length; i++) {
        const e = data[i];
        if (itemIdStr == "") {
          itemIdStr = e.id;
        } else {
          itemIdStr = itemIdStr + "," + e.id;
        }
        this.item_id = itemIdStr;
      }
    },
    async onUpdate(type) {
      switch (type) {
        case "CLEAR":
          await this._callProcedure(
            "mes_upd_meca180_leak",
            [this.item_id, "CLEAR", "", "", ""],
            "Y"
          );
          this.onSearch();
          break;
        case "TEST":
        case "REWORK":
          if (this.set_emp_name != "") {
            if (this.item_id != "") {
              await this._callProcedure(
                "mes_upd_meca180_leak",
                [
                  this.item_id,
                  type,
                  this.set_emp_name,
                  this.set_emp_pk,
                  this.selectedCavity,
                ],
                "Y"
              );
              this.onSearch();
            } else {
              this.showNotification(
                "warning",
                this.$t("please_select_a_row_to_update"),
                "",
                5000
              );
            }
          } else {
            this.showNotification(
              "warning",
              this.$t("please_select_employee"),
              "",
              5000
            );
          }

          break;
        case "SET":
          if (this.set_emp_name != "") {
            if (this.item_id != "") {
              await this._callProcedure(
                "mes_upd_meca180_leak",
                [
                  this.item_id,
                  "SET",
                  this.set_emp_name,
                  this.set_emp_pk,
                  this.selectedCavity,
                ],
                "Y"
              );
              this.onSearch();
            } else {
              this.showNotification(
                "warning",
                this.$t("please_select_a_row_to_update"),
                "",
                5000
              );
            }
          } else {
            this.showNotification(
              "warning",
              this.$t("please_select_employee"),
              "",
              5000
            );
          }
          break;
        default:
          break;
      }
      // this.$refs.gridSum.instance.clearSelection();
    },
    async onSearch() {
      let result = await this._callProcedure(
        "mes_sel_meca180_leak_nocache",
        [
          this.selectedMachine,
          this.selectedCavity,
          this.set_emp_name,
          this.set_emp_pk,
          this.fromDate,
          this.toDate,
        ],
        "Y"
      );
      if (result) {
        this.$refs.gridLeak.setDataSource(result);
        this.realData = result;
        this.onDrawChart();
        this.$refs.gridSum.setDataSource(this.summaryCalculate(result));
      }
    },

    cellClassName(row, columnfield, value, rowdata) {
      if (rowdata.status == "REWORK") {
        return "rework";
      } else if (rowdata.status == "TEST") {
        return "test";
      }

      return this.cellClassStatus(rowdata);
    },
    summaryCalculate(data) {
      let result = [{
          type: "Total test times",
          sum: 0
        },
        {
          type: "Total product",
          sum: 0
        },
        {
          type: "OK",
          sum: 0
        },
        {
          type: "NG",
          sum: 0
        },
        {
          type: "Re-work",
          sum: 0
        },
        {
          type: "Calibration-test",
          sum: 0
        },
      ];
      for (let i = 0; i < data.length; i++) {
        const e = data[i];
        result[0].sum++;
        switch (e.result) {
          case "(OK)":
            if (e.status == "" || e.status == null) {
              result[2].sum++;
            } else if (e.status == "REWORK") {
              result[4].sum++;
            } else {
              result[5].sum++;
            }

            break;
          default:
            if (e.status == "" || e.status == null) {
              result[3].sum++;
            } else {
              if (e.status == "REWORK") {
                result[4].sum++;
              } else {
                result[5].sum++;
              }
            }
            break;
        }
      }
      result[1].sum = result[2].sum + result[3].sum;
      return result;
    },
    async onDrawChart() {
      let data = JSON.parse(JSON.stringify(this.realData));
      data = data.filter(function (obj) {
        return obj.status !== "TEST" && obj.status !== "REWORK";
      });
      let datasets = [];
      let resultData = [];
      let labels = [];
      data.forEach((e) => {
        let date = this.getDate(e.date_time).getTime();
        labels.push(date);
        resultData.push(e.pressure);
      });
      let color = "#3171D3";
      let color_trans = "transparent";
      datasets = [{
        label: "Pressure",
        data: resultData,
        // hidden: hiddenYn,
        //spanGaps: true,
        backgroundColor: color,
        borderColor: color,
        pointBackgroundColor: this.point ? color : color_trans,
        pointBorderColor: this.point ? color : color_trans,
        borderWidth: 1.2,
        // borderDash: [0, 0],
        pointHoverRadius: 4,
        pointHoverBackgroundColor: color,
        yAxisID: "y",
        pointRadius: 1.5,
        fill: false,
        tension: 0.1,
      }, ];

      let finalObj = {};
      finalObj.labels = labels; //gán data cho trục X
      finalObj.datasets = datasets; //gán data cho chart để vẽ
      finalObj.labelsFunc = {
        label: function (tooltipItem, chart) {
          var datasetLabel =
            chart.datasets[tooltipItem.datasetIndex].label || "";
          return (
            datasetLabel + " : " + parseInt(tooltipItem.value).toLocaleString()
          );
        },
      };
      finalObj.annotation = {
        annotations: {
          line1: {
            type: "line",
            yMin: 1,
            yMax: 1,
            borderColor: "rgb(255, 99, 132)",
            borderWidth: 1.2,
          },
        },
      };
      finalObj.title = "";
      finalObj.scales = {
        x: {
          type: "time",
          time: {
            tooltipFormat: "dd-MM-yyyy HH:mm:ss",
            unit: "hour",
            //unitStepSize: 1,
            displayFormats: {
              // millisecond: "MM-YYYY",
              second: "dd-MM-yyyy HH:mm:ss",
              minute: "dd-MM-yyyy HH:mm",
              hour: "dd-MM-yy HH:00",
              day: "dd-MM-yyyy",
              //week: "MM-YYYY",
              month: "MM-yyyy",
              // quarter: "MM-YYYY",
              year: "yyyy",
            },
          },
          ticks: {
            autoSkip: false,
            maxRotation: 50,
            minRotation: 50,
          },
          adapters: {
            date: {
              locale: vi,
            },
          },
        },
        y: {
          title: {
            display: false,
            // text: "Value",
          },
          position: "left",
          type: "linear",
          scaleLabel: {
            display: true,
            labelString: "",
            beginAtZero: true,
          },
          //min: 0,
          //max: 100,
          ticks: {
            stepSize: this.chartStepSize,
            callback: function (value, index, values) {
              return value.toLocaleString();
            },
          },
        },
      };
      this.reNewData = finalObj;
      this.data = {
        ...finalObj
      }; //bung lụa
    },
    cellDataUpdate(cellData, startRow, exceljs, type) {
      let quality = "O";
      if (
        cellData.result == "(OK)" &&
        (cellData.status == "" || cellData.status == null)
      ) {
        quality = "O";
      } else {
        quality = "X";
      }
      switch (type) {
        case 1:
          exceljs.getCellByAddress(this, `C${startRow}`).value =
            cellData.cavity;
          exceljs.getCellByAddress(this, `D${startRow}`).value =
            cellData.pressure;
          exceljs.getCellByAddress(this, `E${startRow}`).value = quality == "O" ? "O" : "";
          exceljs.getCellByAddress(this, `F${startRow}`).value =
            quality == "X" ? "X" : "";
          break;
        case 2:
          exceljs.getCellByAddress(this, `H${startRow}`).value =
            cellData.cavity;
          exceljs.getCellByAddress(this, `I${startRow}`).value =
            cellData.pressure;
          exceljs.getCellByAddress(this, `J${startRow}`).value = quality == "O" ? "O" : "";
          exceljs.getCellByAddress(this, `K${startRow}`).value =
            quality == "X" ? "X" : "";
          break;
        case 3:
          exceljs.getCellByAddress(this, `M${startRow}`).value =
            cellData.cavity;
          exceljs.getCellByAddress(this, `N${startRow}`).value =
            cellData.pressure;
          exceljs.getCellByAddress(this, `O${startRow}`).value = quality == "O" ? "O" : "";
          exceljs.getCellByAddress(this, `P${startRow}`).value =
            quality == "X" ? "X" : "";
          break;
        case 4:
          exceljs.getCellByAddress(this, `R${startRow}`).value =
            cellData.cavity;
          exceljs.getCellByAddress(this, `S${startRow}`).value =
            cellData.pressure;
          exceljs.getCellByAddress(this, `T${startRow}`).value = quality == "O" ? "O" : "";
          exceljs.getCellByAddress(this, `U${startRow}`).value =
            quality == "X" ? "X" : "";
          break;
        case 5:
          exceljs.getCellByAddress(this, `W${startRow}`).value =
            cellData.cavity;
          exceljs.getCellByAddress(this, `X${startRow}`).value =
            cellData.pressure;
          exceljs.getCellByAddress(this, `Y${startRow}`).value = quality == "O" ? "O" : "";
          exceljs.getCellByAddress(this, `Z${startRow}`).value =
            quality == "X" ? "X" : "";
          break;
        default:
          break;
      }
    },
    arrayCutter(arr, size) {
      var myArray = [];
      for (var i = 0; i < arr.length; i += size) {
        myArray.push(arr.slice(i, i + size));
      }
      return myArray;
    },
    async onReport() {
      let exceljs = require("@/plugins/exceljs.js");
      if (!!exceljs) {
        exceljs = exceljs.default;
      }
      let report_path = "report/me/ca/rpt_meca180.xlsx";
      //let startrow = 8; //from excel template
      let num = 0;
      await exceljs.createWorkbook(this, report_path);

      exceljs.setWorksheet("Report");
      let worksheet = exceljs.worksheet();

      let result = await this._callProcedure(
        "mes_sel_meca180_rpt",
        [this.selectedMachine, this.fromDate, this.toDate],
        "Y"
      );
      if (result) {
        result = this.arrayCutter(result, 165);

        let tmp = result.map((q) => {
          return {};
        });

        exceljs.insertRange2(this, "A1:AA40", tmp);

        result.forEach((x, i) => {
          let startrow = 8 + 40 * i;
          for (let i = 0; i < x.length; i++) {
            const e = x[i];
            let type = 1;
            num++;
            if (num > 165) {
              num = 1;
            }

            if (num <= 33) {
              type = 1;
              this.cellDataUpdate(e, startrow + i - 0, exceljs, type);
            } else if (num > 33 && num <= 66) {
              type = 2;
              this.cellDataUpdate(e, startrow + i - 33, exceljs, type);
            } else if (num > 66 && num <= 99) {
              type = 3;
              this.cellDataUpdate(e, startrow + i - 66, exceljs, type);
            } else if (num > 99 && num <= 132) {
              type = 4;
              this.cellDataUpdate(e, startrow + i - 99, exceljs, type);
            } else if (num > 132 && num <= 165) {
              type = 5;
              this.cellDataUpdate(e, startrow + i - 132, exceljs, type);
            }
          }

          if (i + 1 < result.length) {
            worksheet.getRow((i + 1) * 40).addPageBreak();
          }
        });
      }

      exceljs.dowloadWorkbook(this, "report_.xlsx");
    },
  },
};
</script>

<style>
.rework {
  background-color: #3bb7ff !important;
}

.test {
  background-color: #3bff76 !important;
}
</style>
