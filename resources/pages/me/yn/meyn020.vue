<template>
  <GwGridLayout dense colsPerRow="4" justify="space-between" @callBackHeight="gridHeight = _calculateHeight($event,90)">
    <div slot="1" class="d-flex align-center">
      <BaseDatePicker :label="$t('from_date')" default v-model="fromDate" readonly></BaseDatePicker>
      <div class="mx-2"></div>
      <BaseDatePicker :label="$t('to_date')" default v-model="toDate" readonly></BaseDatePicker>
    </div>
    <BaseInput slot="2" :label="$t('machine_name')" v-model="machineName" />
    <span slot="3" class="font-weight-bold error--text">{{totalRows}} {{ $t('rows') }}</span>
    <div slot="4" class="d-flex justify-end">
      <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
    </div>
    <DataGridView 
      slot="5"
      colspan="12"
      select_mode="Single" 
      ref="dataGrid" 
      :max_height="gridHeight" 
      :header="headers"
      sel_procedure="POP_SEL_MEYN020" 
      :filter_paras="[
        fromDate, toDate, machineName
      ]"
      @rowCount="totalRows = $event"
    />
  </GwGridLayout>
</template>

<script>
export default {
  layout: 'default',
  middleware: 'user',

  data:()=>({
    fromDate: "",
    toDate: "",
    machineName: "",
    gridHeight: 0,
    totalRows: 0
  }),

  computed: {
    headers() {
      return [
        {
          dataField: "NO",
          caption: this.$t("no"),
          allowEditing: false
        },
        {
          dataField: "TRANSACTION_TIME",
          caption: this.$t("transaction_time"),
          allowEditing: false
        },
        {
          dataField: "MACHINE_NAME",
          caption: this.$t("machine_name"),
          allowEditing: false
        },
        {
          dataField: "POSITION_NAME",
          caption: this.$t("position_name"),
          allowEditing: false
        },
        {
          dataField: "PRODUCTION",
          caption: this.$t("production"),
          allowEditing: false
        },
        {
          dataField: "WASTE",
          caption: this.$t("waste"),
          allowEditing: false
        },
        {
          dataField: "YIELD",
          caption: this.$t("yield"),
          allowEditing: false
        },
        {
          dataField: "FILENAME",
          caption: this.$t("file_name"),
          allowEditing: false
        },
        {
          dataField: "CRT_BY",
          caption: this.$t("crt_by"),
          allowEditing: false
        },
        {
          dataField: "CRT_DT",
          caption: this.$t("crt_dt"),
          allowEditing: false
        },
        {
          dataField: "YYYYMMDD",
          caption: this.$t("yyyymmdd"),
          dataType: "date",
          allowEditing: false
        }        
      ]
    },
    dataGridRefs() {
      return this.$refs.dataGrid;
    }
  },

  methods: {
    search() {
      this.dataGridRefs.loadData();
    }
  }
}
</script>

<style>

</style>