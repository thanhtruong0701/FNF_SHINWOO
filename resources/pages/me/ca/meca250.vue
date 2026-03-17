<template>
  <div>
    <GwGridLayout dense align="start" colsPerRow="1" containerHeight="auto" @callBackHeight="parentHeight = $event">
      <BaseDatePicker colspan="3" outlined default year :clearable="false" :label="$t('year')" v-model="selectedYear" />
      <GwFlexBox colspan="9" align-self="center">
        <BaseButton :btn_text="$t('search')" :disabled="isProcessing" :loading="isProcessing" @onclick="search" />
        <BaseButton :btn_text="$t('setting_color')" :disabled="isProcessing" :loading="isProcessing" @onclick="$refs.seqSettingDialog.dialogIsShow = true" />
      </GwFlexBox>
      <BarChart colspan="12" ref="barChart" :data="chartData" :stacked="true" :height="chartHeight" />
      <BaseGridView 
        :autoresize="true"
        colspan="12"
        ref="sumGrid" 
        :header="sumGridHeader"          
        :headertype="1"
        :height="gridHeight"
        @cellDblClick="onCellDblClick"
      />
    </GwGridLayout>
    <SeqSettingDialog ref="seqSettingDialog" :seqSetingList="seqSetingList" @onAfterSaved="onAfterSaved" />
    <meca270_popup ref="refMECA270_POPUP" />
  </div>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    BarChart: () => import("@/components/control/BarChart"),
    SeqSettingDialog: () => import("@/components/part/me/ca/meca230/SeqSettingDialog"),
    meca270_popup: () => import("@/pages/me/ca/meca270_popup"),
  },

  data:()=>({
    parentHeight: 0,
    chartData: {
      labels: [],
      datasets: []
    },
    selectedYear: "",
    noneWorkTypeList: [],
    seqSetingList: [],
    totalTimeDS: [],
    noneWorkingTimeDS: [],
    noneWorkingRateDS: [],
    itemHeader: [],
  }),

  async created() {
    await this.getNoneWorkTypeList();
  },

  async mounted() {
    await this.$nextTick();
    await this.search();
  },

  computed: {
    chartHeight() {
      return this._calculateHeight(this.parentHeight,45);
    },
    gridHeight() {
      return this._calculateHeight(this.parentHeight,45)
    },
    sumGridHeader() {
      let headers = [
        {
          field: "TYPE",
          title: this.$t("type"),
          width: "8%",
          allowEditing: false,
          cellclassname: this.cellClassName
        },
        {
          field: "WORK_SHIFT",
          title: "",
          width: "5%",
          allowEditing: false,
          cellsrenderer: this.renderCellColor
        },
        {
          field: "TOTAL_TIME",
          title: this.$t("total_none_work_time"),
          width: "8%",
          allowEditing: false,
          cellsrenderer: this.renderCellColor
        }
      ];
      for(let i = 0; i < 12; i++) {
        headers.push({
          field: `M${i+1}`,
          title: `M${i+1}`,
          width: `${Math.round(100/12)}%`,
          allowEditing: false,
          cellsrenderer: this.renderCellColor          
        })
        this.itemHeader.push(`M${i + 1}`);
      };
      this.itemHeader.push("TOTAL_TIME");
      return headers;
    }
  },

  methods: {
    async getNoneWorkTypeList() {
      this.noneWorkTypeList = [...await this._callProcedure("LG_SEL_ALL_NONE_WORK_TYPE_NOCACHE", [''])];
      if(this.noneWorkTypeList.length) {
        this.seqSetingList = this.noneWorkTypeList.map((item,idx) => item ? { VALUE: idx+1, NAME: (idx+1).toString() } : {});
        this.seqSetingList.push({ VALUE: "", NAME: "OTHERS" });
      }
    },
    async search() {
      await this.loadChart();
      await this.loadGrid();
    },
    async loadChart() {
      try {
        this.isProcessing = true;
        const self = this;
        this.chartData.labels, this.chartData.datasets = [];
        let noneExistsNoneWorkType = [];
        var result = await this._callProcedure("LG_SEL_YEARLY_NONE_WORK_RATE_CHART_NOCACHE", [this.selectedYear]);      
        //console.log(result);
        
        if(result.length) {
          const numberOfMonths = result[result.length-1]["MONTH"];
          //console.log("numberOfMonths:", numberOfMonths);

          /* Add Lables */
          var monthsArr = [];
          for (let index = 0; index < numberOfMonths; index++) {
            monthsArr.push(`[${index+1}/${this.selectedYear}] Day Shift`, "Night Shift", "Total");          
          }
          this.chartData.labels = [...monthsArr];
          /* #Add Lables */
          
          /* Refill with noneWorkTypeList */
          /* this.noneWorkTypeList.forEach(x => {
            result.forEach(y => {
              if(x.NONE_WORK_TYPE_ID !== y.NONE_WORK_TYPE_ID) {
                noneExistsNoneWorkType.push(
                  {
                    GRP_NAME: x.GRP_NAME,
                    NONE_WORK_TYPE_ID: x.NONE_WORK_TYPE_ID,
                    NONE_WORK_TYPE_NAME: x.NONE_WORK_TYPE_NAME,
                    SUM_NONE_WORK_TIME: 0,                  
                    MONTH: y.MONTH,
                    SEQ_SETTING: x.SEQ_SETTING,
                    COLOR_CODE: x.COLOR_CODE,
                    WORK_SHIFT: "Day Shift"
                  },
                  {
                    GRP_NAME: x.GRP_NAME,
                    NONE_WORK_TYPE_ID: x.NONE_WORK_TYPE_ID,
                    NONE_WORK_TYPE_NAME: x.NONE_WORK_TYPE_NAME,
                    SUM_NONE_WORK_TIME: 0,                  
                    MONTH: y.MONTH,
                    SEQ_SETTING: x.SEQ_SETTING,
                    COLOR_CODE: x.COLOR_CODE,
                    WORK_SHIFT: "Night Shift"
                  }
                )
              }
            })
          }) */
          /* #Refill with noneWorkTypeList */
          
          /* Remove duplicates */
          // noneExistsNoneWorkType = this._removeDuplicates(noneExistsNoneWorkType, ['NONE_WORK_TYPE_ID','MONTH','WORK_SHIFT']);
          //console.log("noneExistsNoneWorkType:", noneExistsNoneWorkType);
          /* #Remove duplicates */

          /* Merge with noneExistsNoneWorkType & remove duplicates */
          var newResult = [...result];
          newResult = this._removeDuplicates(newResult, ['NONE_WORK_TYPE_ID','MONTH','WORK_SHIFT']);
          // console.log("newResult:", newResult);
          /* #Merge with noneExistsNoneWorkType & remove duplicates */

          /* Group & create Total Sum None Work Type (Day Shift + Night Shift) */
          const grouped = this._groupBy(newResult, function(item) {
            return [item.MONTH, item.NONE_WORK_TYPE_ID];
          });
          var totalSumNoneWorkTime = [];
          grouped.forEach(([a, b]) => {
            totalSumNoneWorkTime.push({
              GRP_NAME: a.GRP_NAME,
              NONE_WORK_TYPE_ID: a.NONE_WORK_TYPE_ID,
              NONE_WORK_TYPE_NAME: a.NONE_WORK_TYPE_NAME,
              SUM_NONE_WORK_TIME: (a?.SUM_NONE_WORK_TIME ? a.SUM_NONE_WORK_TIME : 0) + (b?.SUM_NONE_WORK_TIME ? b.SUM_NONE_WORK_TIME : 0),
              MONTH: a.MONTH,
              SEQ_SETTING: a.SEQ_SETTING,
              COLOR_CODE: a.COLOR_CODE,
              WORK_SHIFT: "Total"
            })
          });
          /* #Group & create Total Sum None Work Type (Day Shift + Night Shift) */

          /* Sort */
          newResult = _.sortBy([...newResult, ...totalSumNoneWorkTime], ["MONTH", "NONE_WORK_TYPE_ID", "WORK_SHIFT"])        
          /* #Sort */

          /* Rename none mapping NONE_WORK_TYPE_ID into "Others" */
          newResult.forEach(item => {
            if(!item.SEQ_SETTING) {
              item.NONE_WORK_TYPE_ID = "OTHERS"
            }
          })
          /* #Rename none mapping NONE_WORK_TYPE_ID into "Others" */

          // console.log("newResult-1:", newResult);

          /* Add to datasets (labels & backgroundColor) */
          this.noneWorkTypeList.forEach(item => {
            if(item.SEQ_SETTING) {
              self.chartData.datasets.push({
                label: item.NONE_WORK_TYPE_NAME,
                backgroundColor: item.COLOR_CODE,
                barPercentage: ((100 - numberOfMonths) / (numberOfMonths < 12 ? (numberOfMonths*2) : 1)) / 100,
                data: []
              })
            }          
          })
          this.chartData.datasets.push({
            label: "OTHERS",
            backgroundColor: this._randomRGB(),
            barPercentage: ((100 - numberOfMonths) / (numberOfMonths < 12 ? (numberOfMonths*2) : 1)) / 100,
            data: []
          })
          /* #Add to datasets (labels & backgroundColor) */

          /* Add to datasets (data) */
          this.noneWorkTypeList.forEach(x => {
            self.chartData.datasets.forEach(y => {
              if(x.NONE_WORK_TYPE_NAME === y.label) {
                y.data = newResult.filter(a => a.NONE_WORK_TYPE_NAME === y.label).map(b => b.SUM_NONE_WORK_TIME)
              }
            })
          })
          var others = this.chartData.datasets.find(item => item.label === "OTHERS");
          others.data = newResult.filter(a => a.NONE_WORK_TYPE_ID === "OTHERS").map(b => b.SUM_NONE_WORK_TIME); 
          await this.$nextTick();     
          // this.$refs.barChart.resetZoom();
          // console.log("chartData:", this.chartData.datasets)
          this.isProcessing = false;
          /* #Add to datasets (data) */
        } else {
          this.isProcessing = false;
          this.chartData.labels = [];
          this.chartData.datasets = [];
        }
      } catch (error) {
        this.isProcessing = false;
        console.log(error)
      }
    },
    async onAfterSaved() {
      await this.getNoneWorkTypeList();
      await this.loadChart();
    },
    async loadGrid() {
      try {
        this.$refs.sumGrid.setDataSource([]);
        let result = [];
        const noneWorkingTime = await this._callProcedure("LG_SEL_YEARLY_NONE_WORK_RATE_GRID_NOCACHE", [ this.selectedYear ]);
        // console.log("noneWorkingTime", noneWorkingTime)
        let totalTime = await this._callProcedure("mes_sel_meca250_total_time_by_year", [ this.selectedYear ], "Y");      
        // console.log("totalTime:", totalTime);
        let noneWorkingRate = [];
        if(noneWorkingTime.length && totalTime.length) {
          totalTime.forEach((item, index) => {
            for (const key in item) {
              if (item.hasOwnProperty(key)) {
                if(typeof item[key] === "number") {
                  /* console.log(`item[${key}]`, item[key])
                  console.log(`noneWorkingTime[${key}]`, noneWorkingTime[index][key]) */
                  item[key] = item[key] + noneWorkingTime[index][key]
                } else {
                  item[key] = item[key]
                }
              }
            }
          })
          
          noneWorkingTime.forEach((x, index) => {
            let obj = {};
            if(index !== 2) {
              obj = {
                TYPE: "NONE WORK RATE",
                WORK_SHIFT: x.WORK_SHIFT,
                TOTAL_TIME: this.checkValue((x.TOTAL_TIME ? x.TOTAL_TIME : 0) / (totalTime[index].TOTAL_TIME ? totalTime[index].TOTAL_TIME : 0) * 100)
              };
              for(let i = 0; i < 12; i++) {
                obj = {...obj, [`M${i+1}`]: this.checkValue((x[`M${i+1}`] ? x[`M${i+1}`] : 0) / (totalTime[index][`M${i+1}`] ? totalTime[index][`M${i+1}`] : 0) * 100) }
              }
              noneWorkingRate.push(obj);
            } else {
              const value = (parseFloat(noneWorkingRate[0].TOTAL_TIME) + parseFloat(noneWorkingRate[1].TOTAL_TIME)) / 2;
              obj = {
                TYPE: "NONE WORK RATE",
                WORK_SHIFT: x.WORK_SHIFT,
                TOTAL_TIME: value ? this._formatNumber(value) : 0
              };
              for(let i = 0; i < 12; i++) {
                const value = (parseFloat(noneWorkingRate[0][`M${i+1}`]) + parseFloat(noneWorkingRate[1][`M${i+1}`])) / 2;
                obj = {...obj, [`M${i+1}`]: value ? this._formatNumber(value) : 0 }
              }
              noneWorkingRate.push(obj);
            }
          })
        }
        // console.log("noneWorkingRate:", noneWorkingRate)
        result = [...totalTime, ...noneWorkingTime, ...noneWorkingRate];
        result.forEach((item,index) => {
          item.TYPE2 = item.TYPE;
          if(index !== 1 && index !== 4 && index !== 7) {
            item.TYPE = ""
          }
          for (const key in item) {
            if (item.hasOwnProperty(key)) {
              if(typeof item[key] === "number") {
                item[key] = this._formatNumber(item[key]) // parseFloat(item[key]).toFixed(2)
              } else {
                item[key] = item[key]
              }
            }
          }
        })
        // console.log("result:", result)
        this.$refs.sumGrid.setDataSource(result);
        
        setTimeout(() => {
          this.$refs.sumGrid.resizeColumns();
        }, 1000);
      } catch (error) {
        console.log("loadGrid-catch exception", error)
      }
    },
    renderCellColor(row, column, value, cellhtml) {
      let grid = this.$refs.sumGrid.getControl();
      let rowData = grid.getrowdata(row);
      if(rowData.WORK_SHIFT === "Sum") {
        if(column === "WORK_SHIFT") {
          return `<div class="px-1 d-flex align-center white--text" style="height:100%; background-color: grey;">${value}</div>`
        } else {
          return `<div class="px-1 d-flex align-center justify-end white--text" style="height:100%; background-color: grey;">${value}</div>`
        }
      } else {
        if(column === "WORK_SHIFT") {
          return `<div class="px-1 d-flex align-center" style="height:100%;">${value}</div>`
        } else {
          return `<div class="px-1 d-flex align-center justify-end" style="height:100%;">${value}</div>`
        }
      }
    },
    cellClassName(row, columnfield, value, rowdata) {
      switch (row) {
        case 0:
          return "mergeCell"
        case 1:
          return "mergeCell";
        case 2:
          break;
        case 3:
          return "mergeCell";
        case 4:
          return "mergeCell";
        case 5:
          break;
        case 6:
          return "mergeCell";
        case 7:
          return "mergeCell";
        case 8:
          break;
        default:
          break;
      }
    },
    checkValue(value) {
      if(!value || value === NaN || value === Infinity || value === null) {
        return 0
      }
      return this._formatNumber(value) // parseFloat(value).toFixed(2);
    },

    onCellDblClick({ column, data }) {
      if (data.TYPE2 == "NONE WORK TIME") {
        let year = this.selectedYear;
        if (this.itemHeader.find((item) => item == column.datafield))
        {
          switch (column.datafield) {
            case "TOTAL_TIME":
              this.$refs.refMECA270_POPUP.date_from = moment(new Date(year, 0, 1)).format("YYYYMMDD");
              this.$refs.refMECA270_POPUP.date_to = moment(new Date(year, 11, 31)).format("YYYYMMDD");
              break;
            default:
              this.$refs.refMECA270_POPUP.date_from = moment(new Date(year, Number(column.datafield.substring(1)) - 1, 1)).format("YYYYMMDD");
              this.$refs.refMECA270_POPUP.date_to = moment(new Date(year, Number(column.datafield.substring(1)), 0)).format("YYYYMMDD");
              break;
          }

          switch (data.WORK_SHIFT) {
            case "Day Shift":
              this.$refs.refMECA270_POPUP.shift = "X";
              break;
            case "Night Shift":
              this.$refs.refMECA270_POPUP.shift = "Y";
              break;
            case "Sum":
              this.$refs.refMECA270_POPUP.shift = null;
              break;
          }
          this.$refs.refMECA270_POPUP.dialogIsShow = true;
        }
      }
    },
  }
}
</script>