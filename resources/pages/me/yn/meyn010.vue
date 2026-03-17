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
      sel_procedure="POP_SEL_MEYN010" 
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
          dataField: "DOFF_NO",
          caption: this.$t("doff_no"),
          allowEditing: false
        },
        {
          dataField: "CHUCK_NO",
          caption: this.$t("chuck_no"),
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
          dataField: "PACKAGE_TYPE",
          caption: this.$t("package_type"),
          allowEditing: false
        },
        {
          dataField: "PACKAGE_WEIGHT",
          caption: this.$t("package_weight"),
          allowEditing: false
        },
        {
          dataField: "WINDING_TIME",
          caption: this.$t("winding_time"),
          allowEditing: false
        },
        {
          dataField: "MERGE_NO",
          caption: this.$t("merge_no"),
          allowEditing: false
        },
        {
          dataField: "YARN_TYPE",
          caption: this.$t("yarn_type"),
          allowEditing: false
        },
        {
          dataField: "PAPER_TUBE",
          caption: this.$t("paper_tube"),
          allowEditing: false
        },
        {
          dataField: "THROUGHPUT",
          caption: this.$t("throughput"),
          allowEditing: false
        },
        {
          dataField: "NO_OF_END",
          caption: this.$t("no_of_end"),
          allowEditing: false
        },
        {
          dataField: "PACKAGE_DIAMETER",
          caption: this.$t("package_diameter"),
          allowEditing: false
        },
        {
          dataField: "PLY",
          caption: this.$t("ply"),
          allowEditing: false
        },
        {
          dataField: "WINDING_END",
          caption: this.$t("winding_end"),
          allowEditing: false
        },
        {
          dataField: "PALNED_PACK_DIAM",
          caption: this.$t("palned_pack_diam"),
          allowEditing: false
        },
        {
          dataField: "WINDER_ID",
          caption: this.$t("winder_id"),
          allowEditing: false
        },
        {
          dataField: "YARN_SPEED",
          caption: this.$t("yarn_speed"),
          allowEditing: false
        },
        {
          dataField: "WINDING_INFO",
          caption: this.$t("winding_info"),
          allowEditing: false
        },
        {
          dataField: "ADDITIONAL_INFO",
          caption: this.$t("additional_info"),
          allowEditing: false
        },
        {
          dataField: "OVER_TIME",
          caption: this.$t("over_time"),
          allowEditing: false
        },
        {
          dataField: "TUBE_WEIGHT",
          caption: this.$t(""),
          allowEditing: false
        },
        {
          dataField: "SHIFT_NO",
          caption: this.$t(""),
          allowEditing: false
        },
        {
          dataField: "CODENO",
          caption: this.$t("code_no"),
          allowEditing: false
        },
        {
          dataField: "YBPATTERN",
          caption: this.$t("yb_pattern"),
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