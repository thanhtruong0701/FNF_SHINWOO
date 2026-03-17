<template>
  <GwGridLayout dense colsPerRow="4" justify="space-between" @callBackHeight="gridHeight = _calculateHeight($event,90)">
    <div slot="1" class="d-flex align-center">
      <BaseDatePicker :label="$t('from_date')" default v-model="fromDate" readonly></BaseDatePicker>
      <div class="mx-2"></div>
      <BaseDatePicker :label="$t('to_date')" default v-model="toDate" readonly></BaseDatePicker>
    </div>
    <BaseInput slot="2" :label="$t('file_name')" v-model="fileName" />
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
      sel_procedure="POP_SEL_MEYN060" 
      :filter_paras="[
        fromDate, toDate, fileName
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
    fileName: "",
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
          dataField: "DATETIME",
          caption: this.$t("date_time"),
          allowEditing: false
        },
        {
          dataField: "POSNO",
          caption: this.$t("pos_no"),
          allowEditing: false
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          allowEditing: false
        },
        {
          dataField: "RATIO",
          caption: this.$t("ratio"),
          allowEditing: false
        },
        {
          dataField: "SINGLE",
          caption: this.$t("single"),
          allowEditing: false
        },
        {
          dataField: "COPS",
          caption: this.$t("cops"),
          allowEditing: false
        },
        {
          dataField: "THROUGHPUT",
          caption: this.$t("through_put"),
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