<template>
  <div>
    <GwGridLayout dense align="start" colsPerRow="1" containerHeight="auto" @callBackHeight="parentHeight = $event">
      <BaseDatePicker colspan="3" outlined start :clearable="false" :label="$t('from_date')" v-model="fromDate" />
      <BaseDatePicker colspan="3" outlined default :clearable="false" :label="$t('to_date')" v-model="toDate" />
      <GwFlexBox colspan="6" align-self="center">
        <BaseButton :btn_text="$t('search')" :disabled="isProcessing" @onclick="search" />
        <BaseButton :btn_text="$t('setting_color')" :disabled="isProcessing" @onclick="$refs.seqSettingDialog.dialogIsShow = true" />
      </GwFlexBox>
      <PieChart colspan="6" ref="pieChartByWorkType" :data="chartDataByWorkType" :height="chartHeight" :title="$t('top_5_none_work_type')" />
      <PieChart colspan="6" ref="pieChartByLine" :data="chartDataByLine" :height="chartHeight" :title="$t('top_5_none_work_type_by_machine')" />
      <BaseGridView 
        colspan="12"
        ref="dataGrid"
        sel_procedure="LG_SEL_MECA260_GRID_NOCACHE"
        :filter_paras="[fromDate, toDate]"
        :header="gridHeader"          
        :headertype="1"
        :height="gridHeight"
      />
    </GwGridLayout>
    <SeqSettingDialog ref="seqSettingDialog" :seqSetingList="seqSetingList" @onAfterSaved="onAfterSaved" />
  </div>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    PieChart: () => import("@/components/control/PieChart"),
    SeqSettingDialog: () => import("@/components/part/me/ca/meca230/SeqSettingDialog")
  },

  data:()=>({
    parentHeight: 0,
    chartDataByWorkType: {
      labels: [],
      datasets: []
    },
    chartDataByLine: {
      labels: [],
      datasets: []
    },
    fromDate: "",
    toDate: "",
    noneWorkTypeList: [],
    seqSetingList: [],
    gridHeader: []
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
      await this.$nextTick();
      await this.initHeaders();
      this.loadGrid();
    },
    async loadChart() {
      try {
        this.chartDataByWorkType.labels, this.chartDataByWorkType.datasets, this.chartDataByLine.labels, this.chartDataByLine.datasets = [];
        const result = await this._callProcedure("LG_SEL_MECA260_CHART_NOCACHE", [this.fromDate, this.toDate]);
        // console.log("result:", result)
        const [ resultByWorkType, resultByLine ] = _.partition(result, ['TYPE', 'WORK TYPE']);
        /* console.log("resultByWorkType:", resultByWorkType);
        console.log("resultByLine:", resultByLine); */
        this.chartDataByWorkType.labels = resultByWorkType.map(item => item.NONE_WORK_TYPE_NAME);
        this.chartDataByWorkType.datasets = [
          {            
            data: resultByWorkType.map(item => item.SUM_NONE_WORK_TIME),
            backgroundColor: resultByWorkType.map(item => item.COLOR_CODE ? (item.COLOR_CODE) : (item.NONE_WORK_TYPE_ID === "OTHERS" ? this._randomRGB() : this._randomRGB())),
            hoverOffset: 4,
            spacing: 1
          }
        ];
        //console.log("chartDataByWorkType:", this.chartDataByWorkType)
        this.chartDataByLine.labels = resultByLine.map(item => item.LINE_ID);
        this.chartDataByLine.datasets = [
          {
            data: resultByLine.map(item => item.SUM_NONE_WORK_TIME),
            backgroundColor: resultByLine.map(item => this._randomRGB()),
          }
        ]
        //console.log("chartDataByLine:", this.chartDataByLine)
      } catch (error) {
        console.log(error)
      }
    },
    async onAfterSaved() {
      await this.loadChart();
    },
    async initHeaders() {
      await this.getNoneWorkTypeList();
      const newNoneWorkTypeList = this.noneWorkTypeList.sort((a,b) => {
        if(a.TLG_PR_NONE_WORK_TYPE_GRP_PK < b.TLG_PR_NONE_WORK_TYPE_GRP_PK) {
          return -1
        } else {
          return 1
        }
        return 0;
      })
      let headers = [
        {
          field: "LINE_ID",
          title: this.$t("machine_no"),
          allowEditing: false
        },
        {
          field: "TOTAL_NONE_WORK_TIME",
          title: this.$t("total_none_working"),
          type: "number",
          allowEditing: false
        }
      ];      
      for (let i = 0; i < newNoneWorkTypeList.length; i++) {
        const element = newNoneWorkTypeList[i];
        headers.push({
          field: element.NONE_WORK_TYPE_ID,
          title: element.NONE_WORK_TYPE_NAME,
          group1: element.GRP_NAME,
          type: "number",
          allowEditing: false
        })
      }
      this.gridHeader = [...headers];
    },
    loadGrid() {
      this.$refs.dataGrid.loadData();
    }    
  }
}
</script>

