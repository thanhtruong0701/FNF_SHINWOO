<template>
  <GwGridLayout dense colsPerRow="4" justify="space-between" @callBackHeight="gridHeight = _calculateHeight($event,90)">
    <div slot="1" class="d-flex align-center">
      <BaseDatePicker :label="$t('from_date')" default v-model="fromDate" readonly></BaseDatePicker>
      <div class="mx-2"></div>
      <BaseDatePicker :label="$t('to_date')" default v-model="toDate" readonly></BaseDatePicker>
    </div>
    <BaseInput slot="2" :label="$t('machine_id')" v-model="machineID" />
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
      sel_procedure="POP_SEL_MERF020" 
      :filter_paras="[
        fromDate, toDate, machineID
      ]"
      @rowCount="totalRows = $event"
    />
  </GwGridLayout>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  data: () => ({
    fromDate: "",
    toDate: "",
    machineID: "",
    gridHeight: 0,
    totalRows: 0
  }),

  computed: {
    headers() {
      return [
        {
          dataField: "ID",
          caption: this.$t('id'),
          allowEditing: false
        },
        {
          dataField: "ROLLID",
          caption: this.$t('roll_id'),
          allowEditing: false,
        },
        {
          dataField: "DEFECTTYPE",
          caption: this.$t('defect_type'),
          allowEditing: false,
        },
        {
          dataField: "ISDELETED",
          caption: this.$t('is_deleted'),
          allowEditing: false,
        },
        {
          dataField: "GRADINGPOINTS",
          caption: this.$t('grading_points'),
          allowEditing: false,
        },
        {
          dataField: "DEFECTLABEL",
          caption: this.$t('defect_label'),
          allowEditing: false,
        },
        {
          dataField: "YPOSITION",
          caption: this.$t('y_position'),
          allowEditing: false,
        },
        {
          dataField: "XPOSITION",
          caption: this.$t('x_position'),
          allowEditing: false,
        },
        {
          dataField: "LENGTH",
          caption: this.$t('length'),
          allowEditing: false,
        },
        {
          dataField: "WIDTH",
          caption: this.$t('width'),
          allowEditing: false,
        },
        {
          dataField: "AREA",
          caption: this.$t('area'),
          allowEditing: false
        },
        {
          dataField: "CONTRAST",
          caption: this.$t('contrast'),
          allowEditing: false,
        },
        {
          dataField: "BLACKCONTRAST",
          caption: this.$t('black_contrast'),
          allowEditing: false,
        },
        {
          dataField: "TIMESTAMP",
          caption: this.$t('time_stamp'),
          allowEditing: false,
        },
        {
          dataField: "CAMERASLIST",
          caption: this.$t('cameras_list'),
          allowEditing: false,
        },
        {
          dataField: "SPEED",
          caption: this.$t('speed'),
          allowEditing: false,
        },
        {
          dataField: "CODE",
          caption: this.$t('code'),
          allowEditing: false
        },
        {
          dataField: "DEFECTNUMBER",
          caption: this.$t('defect_number'),
          allowEditing: false,
        },
        {
          dataField: "BFADATARIGHT",
          caption: this.$t('bfadata_right'),
          allowEditing: false,
        },
        {
          dataField: "BFADATALEFT",
          caption: this.$t('bfadata_left'),
          allowEditing: false,
        },
        {
          dataField: "SLITS",
          caption: this.$t('slits'),
          allowEditing: false,
        },
        {
          dataField: "ISINCUTOUT",
          caption: this.$t('is_in_cut_out'),
          allowEditing: false,
        },
        {
          dataField: "ACTUALXPOSITION",
          caption: this.$t('actual_x_position'),
          allowEditing: false,
        },
        {
          dataField: "CRT_DT",
          caption: this.$t('crt_dt'),
          allowEditing: false,
        },
        {
          dataField: "CRT_BY",
          caption: this.$t('crt_by'),
          allowEditing: false,
        },
        {
          dataField: "MACHINE_ID",
          caption: this.$t('machine_id'),
          allowEditing: false,
        },
        {
          dataField: "YYYYMMDD",
          caption: this.$t('yyyymmdd'),
          dataType: "date",
          allowEditing: false,
        },
      ];
    },
    dataGridRefs() {
      return this.$refs.dataGrid;
    },
  },

  methods: {
    search() {
      this.dataGridRefs.loadData();
    },
  },
};
</script>

<style></style>
