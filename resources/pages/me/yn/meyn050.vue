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
      sel_procedure="POP_SEL_MEYN050" 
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
          dataField: "LINENAME",
          caption: this.$t("line_name"),
          allowEditing: false
        },
        {
          dataField: "POSNUM",
          caption: this.$t("pos_num"),
          allowEditing: false
        },
        {
          dataField: "EVENTCODE",
          caption: this.$t("event_code"),
          allowEditing: false
        },
        {
          dataField: "TUERR",
          caption: this.$t("tu_err"),
          allowEditing: false
        },
        {
          dataField: "TUSTATUS",
          caption: this.$t("tu_status"),
          allowEditing: false
        },
        {
          dataField: "WDERROR",
          caption: this.$t("wd_error"),
          allowEditing: false
        },
        {
          dataField: "WDSTATUS",
          caption: this.$t("wd_status"),
          allowEditing: false
        },
        {
          dataField: "GR1SPEED",
          caption: this.$t("gr1_speed"),
          allowEditing: false
        },
        {
          dataField: "GR2SPEED",
          caption: this.$t("gr2_speed"),
          allowEditing: false
        },
        {
          dataField: "GPSPEED",
          caption: this.$t("gp_seed"),
          allowEditing: false
        },
        {
          dataField: "NOSPEED",
          caption: this.$t("no_speed"),
          allowEditing: false
        },
        {
          dataField: "ORSPEED",
          caption: this.$t("or_speed"),
          allowEditing: false
        },
        {
          dataField: "HT1TEMP",
          caption: this.$t("ht1_temp"),
          allowEditing: false
        },
        {
          dataField: "HT2TEMP",
          caption: this.$t("ht2_temp"),
          allowEditing: false
        },
        {
          dataField: "CRSPEED",
          caption: this.$t("cr_speed"),
          allowEditing: false
        },
        {
          dataField: "BH1SPEED",
          caption: this.$t("bh1_speed"),
          allowEditing: false
        },
        {
          dataField: "BH2SPEED",
          caption: this.$t("bh2_speed"),
          allowEditing: false
        },
        {
          dataField: "TRSPEED",
          caption: this.$t("tr_speed"),
          allowEditing: false
        },
        {
          dataField: "WINDTIME",
          caption: this.$t("wind_time"),
          allowEditing: false
        },
        {
          dataField: "REMTIME",
          caption: this.$t("rem_time"),
          allowEditing: false
        },
        {
          dataField: "DOFFNO",
          caption: this.$t("doff_no"),
          allowEditing: false
        },
        {
          dataField: "PACKTYPE",
          caption: this.$t("pack_type"),
          allowEditing: false
        },
        {
          dataField: "PACKWEIGHT",
          caption: this.$t("pack_weight"),
          allowEditing: false
        },
        {
          dataField: "YBPATTERN",
          caption: this.$t("yb_pattern"),
          allowEditing: false
        },
        {
          dataField: "START_TIME",
          caption: this.$t("start_time"),
          allowEditing: false
        },
        {
          dataField: "END_TIME",
          caption: this.$t("end_time"),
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
          caption: this.$t("yyyymm"),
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