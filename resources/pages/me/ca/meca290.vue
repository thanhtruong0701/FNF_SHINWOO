<template>
  <div>
    <GwGridLayout dense align="start" colsPerRow="1" containerHeight="auto" @callBackHeight="parentHeight = $event">
      <BaseSelect colspan="1" outlined :label="$t('machine')" v-model="selectedMachine" :lstData="machineList" item-text="name" item-value="id" />
      <BaseSelect colspan="1" outlined :label="$t('cavity')" v-model="selectedCavity" :lstData="cavityList" item-text="name" item-value="id" />
      <GwFlexBox colspan="3">
        <v-sheet width="80%">
          <BaseInput outlined :label="$t('employee')" v-model="set_emp_name" />
        </v-sheet>
        <GwFlexBox width="20%">
          <BaseButton icon_type="find" onlyIcon @onclick="onPopEmp" />
          <BaseButton icon_type="set" onlyIcon @onclick="onUpdate" />
        </GwFlexBox>        
      </GwFlexBox>
      <BaseSelect colspan="1" outlined :label="$t('phi')" :lstData="phiList" item-text="text" item-value="value" v-model="selectedPhi" /> 
      <GwFlexBox colspan="3">
        <BaseDatePicker outlined default :clearable="false" :label="$t('from_date')" v-model="fromDate" />
        <div class="mx-2"></div>
        <BaseDatePicker outlined default :clearable="false" :label="$t('to_date')" v-model="toDate" />
      </GwFlexBox>
      <GwFlexBox colspan="3" justify="start">
        <v-sheet width="50%" class="d-flex align-end font-weight-bold font-italic py-2" :class="status === 0 ? 'blue--text' : 'red--text'">
          {{ workingStatus }}          
        </v-sheet>
        <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
        <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('report')" @onclick="onReport" />
      </GwFlexBox>

      <v-card colspan="2" outlined class="d-flex flex-column pa-1" :height="gridHeight">
        <v-sheet tile color="transparent">
          <v-chip dark label small :color="currentTheme">{{$t('summary_info')}}</v-chip>
        </v-sheet>
        <v-card outlined tile class="my-1" :height="summaryInfoGridHeight">
          <v-data-table dense hide-default-header hide-default-footer :height="summaryInfoGridHeight" :headers="summaryInfoHeaders1" :items="summaryGridInfoDS"></v-data-table>
        </v-card>
        <v-card outlined tile :height="summaryInfoGridHeight">
          <v-data-table dense hide-default-header hide-default-footer :height="summaryInfoGridHeight" :headers="summaryInfoHeaders2" :items="summaryGridInfoDS2">
            <template v-slot:item="{index, item}">
              <tr>
                <td v-for="(head,i) in summaryInfoHeaders2" :key="i" :class="renderClass(index, i)">
                  {{ item[head.value] }}
                </td>
              </tr>
            </template>
          </v-data-table>
        </v-card>
        <!-- <DataGridView ref="summaryInfoGrid1" column-resizing-mode="widget" :showColumnHeaders="false" :header="summaryInfoHeaders1" :max_height="summaryInfoGridHeight" sel_procedure="" :filter_paras=[] @onRowPrepared="onRowPrepared" />
        <DataGridView ref="summaryInfoGrid2" column-resizing-mode="widget" :showColumnHeaders="false" :header="summaryInfoHeaders2" :max_height="summaryInfoGridHeight" sel_procedure="" :filter_paras=[] @onRowPrepared="onRowPrepared" /> -->
      </v-card>

      <v-card colspan="10" outlined class="d-flex flex-column pa-1" :height="gridHeight">
        <v-sheet tile color="transparent">
          <v-chip dark label small :color="currentTheme">{{$t('item_info')}}</v-chip>
          <BaseGridView ref="itemInfoGrid" :autoresize="true" :header="itemInfoHeaders" :headertype="1" :height="Math.floor(gridHeight - 8 - 24)" />
        </v-sheet>
      </v-card>

      <v-card colspan="12" outlined class="d-flex flex-column pa-1 overflow-y-auto" :height="chartWrapperHeight">
        <v-sheet tile color="transparent">
          <v-chip dark label small :color="currentTheme">{{$t('r_chart')}}</v-chip>
          <LineChart ref="rChart" :options="addtionalOptions" :data="chartData" :height="chartHeight" />

          <v-chip dark label small :color="currentTheme">{{$t('s_chart')}}</v-chip>
          <LineChart ref="sChart" :options="addtionalOptions" :data="chartData2" :height="chartHeight" />
        </v-sheet>
      </v-card>
    </GwGridLayout>
    <employee-dialog ref="refEmployeeDialog" @callBackData="callBackMapEmp"></employee-dialog>
  </div>  
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    LineChart: () => import("@/components/control/LineChartV2"),
  },

  data:(vm)=>({
    parentHeight: 0,
    machineList: [
      { id: 1, name: "#01" },
      { id: 2, name: "#02" }
    ],
    selectedCavity: "1-1",
    cavityList: [
      { name: "Cavity 1-1", id: "1-1" },
      { name: "Cavity 1-2", id: "1-2" }
    ],
    selectedMachine: "",
    phiList: [
      { text: "Φ77", value: 77 },
      { text: "Φ75", value: 75 },
      { text: "Φ19", value: 19 }
    ],
    selectedPhi: "",
    fromDate: moment().subtract(1, "week").format("YYYYMMDD"),    
    toDate: "",
    set_emp_pk: "",
    set_emp_id: "",
    set_emp_name: "",
    itemInfoHeaders: [],
    status: 0,
    chartData: {
      labels: [],
      datasets: []
    },
    chartData2: {
      labels: [],
      datasets: []
    },
    summaryGridInfoDS: [],
    summaryGridInfoDS2: []
  }),

  /* async mounted() {
    await this.$nextTick();
  }, */

  computed: {
    gridHeight() {
      return this._calculateHeight(this.parentHeight, 40);
    },
    chartWrapperHeight() {
      return Math.floor(this._calculateHeight(this.parentHeight, 52) - 8 - 24); // Math.floor(this.gridHeight - 8 - 24);
    },
    chartHeight() {
      return this._calculateHeight(this.chartWrapperHeight, 40)
    },
    summaryInfoGridHeight() {
      return Math.floor((this.gridHeight-48)/2);
    },
    summaryInfoHeaders1() {
      return [
        { value: "title", text: "title", align: "center", divider: true },
        { value: "value", text: "value", align: "center", divider: true }
      ]
    },
    summaryInfoHeaders2() {
      return [
        { value: "title", title: "title", align: "center", divider: true },
        { value: "unit", title: "unit", align: "center", divider: true },
        { value: "value", title: "value", align: "center", divider: true }
      ]
    },
    summaryInfoValue() {
      const sUCL = 0.005;
      const sCL = this.convertFloat((sUCL / 2), 4)
      const sLCL = 0;
      var xUSL = 0;
      var xLSL = 0;
      var ratio1 = 0;
      var ratio2 = 0;
      var ratio3 = 0;
      if(this.selectedPhi === 77) {
        ratio1 = 0.02;
        ratio2 = 0.01;
        ratio3 = 0.15;
        xUSL = this.selectedPhi + ratio1;
        xLSL = this.selectedPhi - ratio2;
      } else if(this.selectedPhi === 75) {
        ratio1 = 0.12;
        ratio2 = 0.16;
        ratio3 = 0.25;
        xUSL = 75.15 - ratio1;
        xLSL = 75.15 - ratio2;        
      } else {
        xUSL = 19.025;
        xLSL = 19.005;
        ratio3 = 0.25;
      }
      const xUCL = xUSL - (xUSL - xLSL) * ratio3;
      const xCL = (xUSL + xLSL) / 2;
      const xLCL = xLSL + (xUSL - xLSL) * ratio3;
      return {
        x: {
          USL: this.convertFloat(xUSL),
          UCL: this.convertFloat(xUCL),
          CL: this.convertFloat(xCL),
          LCL: this.convertFloat(xLCL),
          LSL: this.convertFloat(xLSL)
        },
        s: {
          UCL: sUCL,
          CL: sCL,
          LCL: sLCL
        }
      };
    },
    summaryGridInfoDs2() {
      return [
        { title: "", unit: "USL", value: this.summaryInfoValue.x.USL },
        { title: "", unit: "UCL", value: this.summaryInfoValue.x.UCL },
        { title: "x̄", unit: "CL", value: this.summaryInfoValue.x.CL },
        { title: "", unit: "LCL", value: this.summaryInfoValue.x.LCL },
        { title: "", unit: "LSL", value: this.summaryInfoValue.x.LSL },
        { title: "", unit: "UCL", value: this.summaryInfoValue.s.UCL },
        { title: "s", unit: "CL", value: this.summaryInfoValue.s.CL },
        { title: "", unit: "LCL", value: this.summaryInfoValue.s.LCL }
      ]
    },
    workingStatus() {
      return this.status === 0 ? this.$t("viewing") : this.$t("working");
    },
    chartMinMaxRange() {
      switch (this.selectedPhi) {
        case 77:
          return {
            min: 76.980,
            max: 77.030
          };
        case 75:
          return {
            min: 74.980,
            max: 75.050
          };
        case 19:
          return {
            min: 10,
            max: 20
          }
        default:
          return {
            min: 0, 
            max: 100
          };
      }
    },
    addtionalOptions() {
      return {
        scales: {
          x: {
            ticks: {
              display: false
            }
          },
          y: {
            ticks: {
              beginAtZero: false,
              suggestedMin: this.chartMinMaxRange.min,
              suggestedMax: this.chartMinMaxRange.max,
            }
          }
        }
      }
    }
  },

  methods: {
    async onSearch() {
      try {
        var res = await this._callProcedure("mes_sel_air_micrometer", [ this.selectedMachine, this.fromDate, this.toDate, this.selectedPhi ], "Y");
        var avgObj = {};        
        var stdObj = {}; // Standard Deviation
        if(res && res.length) {
          const keys = Object.keys(res[0]).filter(key => key !== "seq");
          const [dateHeaders, timeZoneObject, chartLabels] = this.initHeaders(keys);          
          if(dateHeaders.length) {
            this.itemInfoHeaders = [...dateHeaders];
            await this.$nextTick();
            /* Tính dòng trung bình cộng & độ lệch chuẩn */
            keys.forEach(key => {
              const avg = this.calcAvg(res, key);
              avgObj = Object.assign(avgObj, { [key]: avg })
              const std = this.getStandardDeviation(res, key);
              stdObj = Object.assign(stdObj, { [key]: std });
            })
            /* ### */
            
            /* Set data into Summary Info Grid */
            let summaryGridInfoDS = [];
            const avgValues = Object.values(avgObj);
            const stdValues = Object.values(stdObj);

            if(avgValues.length && stdValues.length) {
              var xValue = avgValues.reduce((previos, value) => previos + value, 0) / (avgValues.length);
              // console.log("xValue:", xValue);
              var sxValue = this.getStandardDeviation(avgValues, "");
              // console.log("sxValue:", sxValue);
              var sValue = stdValues.reduce((previos, value) => previos + value, 0) / (stdValues.length);
              // console.log("sValue:", sValue);

              // console.log("summaryInfoValue", this.summaryInfoValue);
              var cpValue = (this.summaryInfoValue.x.USL - this.summaryInfoValue.x.LSL) / (6 * sxValue); // (USL - LSL) / (6 * sValue);
              // console.log("cpValue:", cpValue);
              if(xValue > 0) {
                const value1 = (this.summaryInfoValue.x.USL - xValue) / (3 * sValue); // (USL - xValue) / (3 * sValue) 
                // console.log("value1:", value1)
                const value2 = (xValue - this.summaryInfoValue.x.LSL) / (3 * sValue); // (xValue - LSL) / (3 * sValue)
                // console.log("value2:", value2)
                var cpkValue = Math.min(value1, value2);
                // console.log("cpkValue:", cpkValue);
              }
              summaryGridInfoDS = [
                { title: "x̄", value: this.convertFloat(xValue, 9) },
                { title: "\u{0053}\u{035E}\u{0078}", value: this.convertFloat(sxValue, 9) },
                { title: "\u{0073}\u{0304}", value: this.convertFloat(sValue, 9) },
                { title: "Cp", value: this.convertFloat(cpValue) },
                { title: "Cpk", value: this.convertFloat(cpkValue) }
              ];

              /* Vẽ chart */
              if(chartLabels.length) {
                this.loadChart(chartLabels, avgValues, stdValues);
              }
              /* ### */
            } else {
              summaryGridInfoDS = [
                { title: "x̄", value: 0 },
                { title: "\u{0053}\u{035E}\u{0078}", value: 0 },
                { title: "\u{0073}\u{0304}", value: 0 },
                { title: "Cp", value: 0 },
                { title: "Cpk", value: 0 }
              ]; 
            }
            /* this.$refs.summaryInfoGrid1.setDataSource(summaryGridInfoDS);
            this.$refs.summaryInfoGrid2.setDataSource(this.summaryGridInfoDS2) */

            this.summaryGridInfoDS = [...summaryGridInfoDS];
            this.summaryGridInfoDS2 = [...this.summaryGridInfoDs2];
            /* ### */

            avgObj = Object.assign(avgObj, { "addition_column": "x̄" })
            stdObj = Object.assign(stdObj, { "addition_column": "s" })

            /* Add cột dọc */
            res.forEach((item, index) => { 
              item = Object.assign(item, { "addition_column": `x${index+1}` });
            })
            /* ### */

            /* Add dòng trung bình cộng & độ lệch chuẩn */
            res.push(avgObj, stdObj);
            /* ### */

            /* Add dòng time zone */
            if(Object.keys(timeZoneObject).length) {
              res.unshift(timeZoneObject);              
              this.$refs.itemInfoGrid.setDataSource(res);
            }
            /* ### */
          }
        } else {
          this.$refs.itemInfoGrid.setDataSource([]);
          /* this.$refs.summaryInfoGrid1.setDataSource([]);
          this.$refs.summaryInfoGrid2.setDataSource(this.summaryGridInfoDs2); */
          this.summaryGridInfoDS = [];
          this.summaryGridInfoDS2 = [...this.summaryGridInfoDs2];
          this.clearChart();
        }
      } 
      catch (error) {
        console.log("onSearch-catch exception:", error.message);
      }     
    },

    initHeaders(headers) {
      try {
        var dateHeaders = [];
        var chartLabels = [];
        var timeZoneObject = { "addition_column": this.$t("sample_time") };
        if(headers.length) {
          headers.forEach(item => {
            const [day, timeZone] = item.split("_");
            dateHeaders.push({
              field: item, 
              title: moment(day).format("M-D"),
              allowEditing: false,
              alignment: "center"
            });
            timeZoneObject = { ...timeZoneObject, [item]: this.renderTimeZone(timeZone) };
            chartLabels.push(`${moment(day).format("M-D")}_${this.renderTimeZone(timeZone)}`)
          })       
          dateHeaders.unshift({
            field: "addition_column", 
            title: this.$t("date"),
            allowEditing: false,
            alignment: "center",
            fixed: true
          })             
          return [dateHeaders, timeZoneObject, chartLabels];
        }
      } catch (error) {
        console.log("initHeaders-catch exception:", error.message);
      }
    },

    renderTimeZone(timeZone) {
      switch (timeZone) {
        case "timeZone1":
          return "8:00";
        case "timeZone2":
          return "12:00";
        case "timeZone3":
          return "20:00";
        case "timeZone4":
          return "0:00";
        default:
          break;
      }
    },

    calcAvg(data, key) {      
      try {
        const n = data.filter(item => item[key] > 0).length;
        let sum = 0;
        for (let element of data) {
          sum += element[key];
        }
        return this.convertFloat((sum/n));
      } catch (error) {
        console.log("calcAvg- catch exception:", error.message)
      }
    },

    getStandardDeviation(array, key) {
      // console.log("getStandardDeviation!")
      try {
        const newArray = array.filter(x => key ? x[key] > 0 : x).map(y => ((key ? y[key] : y)));
        // console.log("newArray:", newArray)
        const std = math.std(newArray);
        /* const mean = newArray.reduce((acc, val) => acc + val, 0) / (newArray.length);
        console.log("mean:", mean)
        const std = Math.sqrt(newArray.reduce((acc, val) => acc.concat((val - mean) ** 2), []).reduce((acc, val) => acc + val, 0) / (newArray.length)); */
        // console.log("std", std)
        return this.convertFloat(std);
      } catch (error) {
        console.log("getStandardDeviation-catch exception:", error.message);
      }
    },

    convertFloat(value, precision = 3) {
      try {
        return value ? parseFloat(value.toFixed(precision)) : 0;
      } catch (error) {
        console.log("convertFloat-catch exception:", error.message)
      }
    },

    loadChart(chartLabels, avgValues, stdValues) {
      /* Vẽ rChart */
      const color1 = this._randomRGB();
      this.chartData.labels = [...chartLabels];
      this.chartData.datasets = [
        { label: "USL", borderColor: this._randomRGB(), data: Array(chartLabels.length).fill(this.summaryInfoValue.x.USL), pointRadius: 0 },
        { label: "UCL", borderColor: this._randomRGB(), data: Array(chartLabels.length).fill(this.summaryInfoValue.x.UCL), pointRadius: 0 },
        { label: "CL", borderColor: this._randomRGB(), data: Array(chartLabels.length).fill(this.summaryInfoValue.x.CL), borderDash: [5, 5], pointRadius: 0 },
        { label: "LCL", borderColor: this._randomRGB(), data: Array(chartLabels.length).fill(this.summaryInfoValue.x.LCL), pointRadius: 0 },
        { label: "LSL", borderColor: this._randomRGB(), data: Array(chartLabels.length).fill(this.summaryInfoValue.x.LSL), pointRadius: 0 },
        { label: "x̄", borderColor: color1, backgroundColor: color1, data: [...avgValues] }
      ]
      /* Vẽ sChart */
      const color2 = this._randomRGB();
      this.chartData2.labels = [...chartLabels];
      this.chartData2.datasets = [
        { label: "UCL", borderColor: this._randomRGB(), data: Array(chartLabels.length).fill(this.summaryInfoValue.s.UCL), pointRadius: 0 },
        { label: this.$t('std'), borderColor: color2, backgroundColor: color2, data: [...stdValues] }
      ];      
    },

    clearChart() {
      this.chartData.labels, this.chartData.datasets = [];
      this.chartData2.labels, this.chartData2.datasets = [];
    },

    onReport() {},

    onPopEmp() {
      this.$refs.refEmployeeDialog.dialogIsShow = true;
    },

    async onUpdate() {
      try {
        if (this.set_emp_name !== "") {
          const res = await this._callProcedure("mes_upd_air_micrometer_set_machine", [ this.selectedMachine, this.selectedCavity, this.set_emp_name ], "Y");
          if(res && res.length && res[0].status === "OK") {
            this.status = 1;
            this.onSearch();
          }
        } else {
          this.status = 0;
          this.showNotification("warning", this.$t("please_select_employee"), "", 6000);
        }
      } catch (error) {
        this.status = 0;
        console.log("onUpdate-catch exception:", error.message)
      }
    },

    callBackMapEmp({ PK, FULL_NAME, EMP_ID }) {
      this.set_emp_pk = PK;
      this.set_emp_name = FULL_NAME;
      this.set_emp_id = EMP_ID;
      // console.log(`set_emp_pk: ${this.set_emp_pk} - set_emp_name: ${this.set_emp_name} - set_emp_id: ${this.set_emp_id}`);
    },

    /* cellClassName(row, columnfield, value, rowdata) {
      switch (row) {
        case 0:
          return "mergeCell";
        case 1:
          return "mergeCell";
        case 2:
          return "mergeCell";
        case 3:
          return "mergeCell";
        case 4:
          break;
        case 5:
          return "mergeCell";
        case 6:
          return "mergeCell";
        case 7:
          break;
        default:
          break;
      }
    }, */

    /* onRowPrepared({ rowType, rowElement }) {
      if(rowType === "header") {
        rowElement.css("display", 'none');
      }
    } */

    renderClass(index, columnIndex) {
      switch (index) {
        case 0:
          return columnIndex === 0 ? "noBorderBottom borderRight" : "borderRight";
        case 1:
          return columnIndex === 0 ? "noBorderBottom borderRight" : "borderRight";
        case 2:
          return columnIndex === 0 ? "noBorderBottom borderRight" : "borderRight";
        case 3:
          return columnIndex === 0 ? "noBorderBottom borderRight" : "borderRight";
        case 4:
          return "borderRight";
        case 5:
          return columnIndex === 0 ? "noBorderBottom borderRight" : "borderRight";
        case 6:
          return columnIndex === 0 ? "noBorderBottom borderRight" : "borderRight";
        case 7:
          return "borderBottom borderRight";
        default:
          break;
      }
    }
  }
}
</script>