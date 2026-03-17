<template>
  <div>
    <GwGridLayout dense align="start" colsPerRow="1" containerHeight="auto" @callBackHeight="parentHeight = $event">
      <BaseDatePicker colspan="3" outlined default month :clearable="false" :label="$t('month')" v-model="selectedMonth" />
      <GwFlexBox colspan="9" align-self="center">
        <BaseButton :btn_text="$t('search')" :disabled="isProcessing" :loading="isProcessing" @onclick="search" />
      </GwFlexBox>
      <BarChart colspan="12" ref="barChart" :options="addtionalOptions" :data="chartData" :height="chartHeight" />
      <BaseGridView 
        colspan="12"
        ref="sumGrid" 
        :header="sumGridHeader"          
        :headertype="1"
        :height="gridHeight"
      />
    </GwGridLayout>
  </div>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    BarChart: () => import("@/components/control/BarChart"),
  },

  data:()=>({
    parentHeight: 0,
    chartData: {
      labels: [],
      datasets: []
    },
    selectedMonth: "",
    sumGridHeader: [],
    weeksInMonth: 0
  }),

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
    addtionalOptions() {
      return {
        scales: {
          time: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: this.$t("time")
            }
          },
          rate: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: this.$t("rate")
            }
          }
        }
      }
    }
  },

  methods: {
    async search() {
      await this.initHeaders();
      await this.loadChart();
      await this.loadGrid();
    },    
    async initHeaders() {
      this.weeksInMonth = this._getNumberOfWeeksInMonth();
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
      for(let i = 0; i < this.weeksInMonth; i++) {
        headers.push({
          field: `W${i+1}`,
          title: `W${i+1}`,
          width: `${Math.floor((100-8-5-8)/this.weeksInMonth)}%`,
          allowEditing: false,
          cellsrenderer: this.renderCellColor          
        })
      }      
      this.sumGridHeader = [...headers];
    },
    async loadChart() {
      try {
        this.isProcessing = true;
        this.chartData.labels, this.chartData.datasets = [];
        const result = await this._callProcedure("mes_sel_meco005_chart", [ this.selectedMonth ], "Y");
        const noneWorkTime = await this._callProcedure("LG_SEL_MEOC005_NWT_2_NOCACHE", [ this.selectedMonth ], "N");
        //console.log("result", result)
        if(result.length) {
          var weeksArr = [];
          var operatingRate = [];
          for (let index = 0; index < this.weeksInMonth; index++) {
            weeksArr.push(`Week ${index+1}`);          
          }          
          this.chartData.labels = [...weeksArr];
          this.chartData.datasets.push(
            {
              label: "Day Shift",
              backgroundColor: this._randomRGB(),
              barPercentage: 1,
              categoryPercentage: 0.33,
              data: [],
              order: 1,
              yAxisID: "time"
            },
            {
              label: "Night Shift",
              backgroundColor: this._randomRGB(),
              barPercentage: 1,
              categoryPercentage: 0.33,
              data: [],
              order: 1,
              yAxisID: "time"
            },
            {
              label: "Sum",
              backgroundColor: this._randomRGB(),
              barPercentage: 1,
              categoryPercentage: 0.33,
              data: [],
              order: 1,
              yAxisID: "time"
            },
            {
              label: "Day Shift Rate",
              borderColor: this._randomRGB(),
              borderWidth: 2,
              data: [],
              type: "line",
              order: 0,
              yAxisID: "rate"
            },
            {
              label: "Night Shift Rate",
              borderColor: this._randomRGB(),
              borderWidth: 2,
              data: [],
              type: "line",
              order: 0,
              yAxisID: "rate"
            },
            {
              label: "Sum Rate",
              borderColor: this._randomRGB(),
              borderWidth: 2,
              data: [],
              type: "line",
              order: 0,
              yAxisID: "rate"
            }
          )
          const [ resultOperating, resultTotal ] = _.partition(result, ['type', 'Operating']);
          /* console.log("resultOperating", resultOperating)
          console.log("resultTotal", resultTotal)
          console.log("noneWorkTime:", noneWorkTime); */
          if(resultOperating.length && resultTotal.length) {
            if(noneWorkTime.length) {
              for (let i = 0; i < noneWorkTime.length; i++) {
                const nwt = noneWorkTime[i];                
                const total = resultTotal[i];                
                if(total) {
                  total.sum_hour = total.sum_hour + nwt.NONE_WORK_TIME
                }                
              }
            }
            await this.$nextTick();
            for (let i = 0; i < resultOperating.length; i++) {
              const operating = resultOperating[i];
              const total = resultTotal[i];
              let rate = null;
              if(operating.work_shift === "Sum") {
                rate = {
                  week: operating.week,
                  work_shift: operating.work_shift,
                  value: 0
                }
              } else {
                rate = {
                  week: operating.week,
                  work_shift: operating.work_shift,
                  value: this.checkValue((operating.sum_hour ? operating.sum_hour : 0) / (total.sum_hour ? total.sum_hour : 0) * 100)
                }
              }
              operatingRate.push(rate)          
            }
            operatingRate.forEach(item => {
              if(item.work_shift === "Sum") {
                item.value = ((parseFloat(operatingRate.find(x => x.week === item.week && x.work_shift === "Day Shift")["value"]) + parseFloat(operatingRate.find(x => x.week === item.week && x.work_shift === "Night Shift")["value"])) / 2).toFixed(2)
              }
            })
            // console.log("operatingRate:", operatingRate)

            var [ dayShift, nightShift, sum, dayShiftRate, nightShiftRate, sumRate ] = this.chartData.datasets;          
            dayShift.data = resultOperating.filter(a => a.work_shift === "Day Shift").map(b => b.sum_hour);          
            nightShift.data = resultOperating.filter(a => a.work_shift === "Night Shift").map(b => b.sum_hour);          
            sum.data = resultOperating.filter(a => a.work_shift === "Sum").map(b => b.sum_hour)

            dayShiftRate.data = operatingRate.filter(a => a.work_shift === "Day Shift").map(b => b.value);
            nightShiftRate.data = operatingRate.filter(a => a.work_shift === "Night Shift").map(b => b.value);
            sumRate.data = operatingRate.filter(a => a.work_shift === "Sum").map(b => b.value);
          }
          // console.log(this.chartData);
          this.isProcessing = false;
        } else {
          this.isProcessing = false;
          this.chartData.labels = [];
          this.chartData.datasets = [];
        }
      } catch (error) {
        this.isProcessing = false;
        console.log("loadChart-catch exception", error)
      } 
    },    
    async loadGrid() {
      try {
        this.$refs.sumGrid.setDataSource([]);
        let result = [];
        let totalTime = await this._callProcedure("mes_sel_meca230_total_time_by_week", [ this.selectedMonth ], "Y");  
        let operatingTime = await this._callProcedure("mes_sel_meco005_operating_time", [ this.selectedMonth ], "Y");
        let noneWorkTime = await this._callProcedure("LG_SEL_MEOC005_NWT_NOCACHE", [ this.selectedMonth ], "N");
        let operatingRate = [];

        if(totalTime.length) {
          totalTime.forEach((item, index) => {
            for (const key in item) {
              if (item.hasOwnProperty(key)) {
                if(typeof item[key] === "number") {
                  /* console.log(`item[${key}]`, item[key])
                  console.log(`noneWorkTime[${key}]`, noneWorkTime[index][key]) */
                  item[key] = item[key] + noneWorkTime[index][key]
                } else {
                  item[key] = item[key]
                }
              }
            }
          })
        }

        // console.log("totalTime:", totalTime);

        if(operatingTime.length && totalTime.length) {
          operatingTime.forEach((x, index) => {
            let obj = {};
            if(index !== 2) {
              obj = {
                TYPE: "OPERATING RATE",
                WORK_SHIFT: x.WORK_SHIFT,
                TOTAL_TIME: this.checkValue((x.TOTAL_TIME ? x.TOTAL_TIME : 0) / (totalTime[index].TOTAL_TIME ? totalTime[index].TOTAL_TIME : 0) * 100)
              };
              for(let i = 0; i < this.weeksInMonth; i++) {
                obj = {...obj, [`W${i+1}`]: this.checkValue((x[`W${i+1}`] ? x[`W${i+1}`] : 0) / (totalTime[index][`W${i+1}`] ? totalTime[index][`W${i+1}`] : 0) * 100) }
              }
              operatingRate.push(obj);
            } else {
              const value = (parseFloat(operatingRate[0].TOTAL_TIME) + parseFloat(operatingRate[1].TOTAL_TIME)) / 2
              obj = {
                TYPE: "OPERATING RATE",
                WORK_SHIFT: x.WORK_SHIFT,
                TOTAL_TIME: value ? this._formatNumber(value) : 0
              };
              for(let i = 0; i < this.weeksInMonth; i++) {
                const value = (parseFloat(operatingRate[0][`W${i+1}`]) + parseFloat(operatingRate[1][`W${i+1}`])) / 2
                obj = {...obj, [`W${i+1}`]: value ? this._formatNumber(value) : 0 }
              }
              operatingRate.push(obj);
            }
          })
        }        

        result = [...totalTime, ...operatingTime, ...operatingRate];
        result.forEach((item,index) => {
          if(index !== 1 && index !== 4 && index !== 7) {
            item.TYPE = ""
          }
          for (const key in item) {
            if (item.hasOwnProperty(key)) {
              if(typeof item[key] === "number") {
                item[key] = this._formatNumber(item[key])
              } else {
                item[key] = item[key]
              }
            }
          }
        });
        this.$refs.sumGrid.setDataSource(result);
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
      return this._formatNumber(value); //parseFloat(value).toFixed(2);
    }
  }
}
</script>