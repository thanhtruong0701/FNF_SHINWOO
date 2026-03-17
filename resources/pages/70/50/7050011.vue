<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense align="center" justify="space-between">
        <v-col cols="12">
          <div class="d-flex align-center">
            <BaseDatePicker month start :label="$t('period_from')" v-model="periodFrom" />
            <div class="mx-3"></div>
            <BaseDatePicker month default :label="$t('period_to')" v-model="periodTo" />
            <div class="mx-3"></div>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
          </div>
        </v-col>
        <v-col cols="12">
          <BaseChart 
            id="salePurchaseChart"
            :dataSource="chartResult"
            :commonSeriesSettings="commonSeriesSettings"
            legendPosition="bottomCenter"
            :series="seriesSettings"
            :size="{ height: chartHeight }"
            :valueAxisSettings="valueAxisSettings"
            :title="$t('chart_of_sales_and_purchase')"
          />
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="Single" 
            ref="salePurchaseGrid" 
            :max_height="chartHeight" 
            :header="headers"
          />
        </v-col>
      </v-row>
    </v-container>
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  data:()=>({
    periodFrom: '',
    periodTo: '',
    chartResult: [],
    commonSeriesSettings: {
      argumentField: "MM", 
      type:"bar"
    },
    valueAxisSettings: { 
      label: {
        font: {
          color: "#000",
          size: 14
        },
        format: {
          type: 'fixedPoint',
          precision: 0
        }
      }
    }
  }),

  async mounted() {
    await this.search()
  },

  computed: {
    seriesSettings() {
      return [
        { valueField: "AP_AMT", name: this.$t('ap'), color: "#007DFE" },
        { valueField: "AR_AMT", name: this.$t('ar'), color: "#375875" }
      ]
    },
    chartHeight() {
      return Math.floor((this.formContainerHeight*45)/100)
    },
    headers() {
      return [
        {
          dataField: "MM",
          caption: '',
          allowEditing: false
        },
        {
          dataField: "AP_AMT",
          caption: this.$t('ap'),
          allowEditing: false,
          dataType: 'number',
          formatFloat: 0
        },
        {
          dataField: "AR_AMT",
          caption: this.$t('ar'),
          allowEditing: false,
          dataType: 'number',
          formatFloat: 0
        },
      ]
    }
  },

  methods: {
    async search() {
      const dso = { type: "list", selpro: "LG_SEL_7050011_1", para: [ this.periodFrom, this.periodTo ] };
      const result = await this._dsoCall(dso, "select", false);
      this.chartResult = result ? [...result] : [];
      this.$refs.salePurchaseGrid.setDataSource(this.chartResult)
    }
  }
}
</script>