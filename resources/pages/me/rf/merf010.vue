<template>
  <GwGridLayout dense colsPerRow="4" justify="space-between" @callBackHeight="gridHeight = _calculateHeight($event,90)">
    <div slot="1" class="d-flex align-center">
      <BaseDatePicker :label="$t('from_date')" default v-model="fromDate" readonly></BaseDatePicker>
      <div class="mx-2"></div>
      <BaseDatePicker :label="$t('to_date')" default v-model="toDate" readonly></BaseDatePicker>
    </div>
    <BaseInput slot="2" :label="$t('roll_info_id')" v-model="rollInfoID" />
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
      sel_procedure="POP_SEL_MERF010" 
      :filter_paras="[
        fromDate, toDate, rollInfoID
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
    rollInfoID: "",
    gridHeight: 0,
    totalRows: 0
  }),

  computed: {
    headers() {
      return [
        {
          dataField: "ID",
          caption: this.$t("id"),
          allowEditing: false
        },
        {
          dataField: "ROLLINFOID",
          caption: this.$t("roll_info_id"),
          allowEditing: false
        },
        {
          dataField: "STATE",
          caption: this.$t("state"),
          allowEditing: false
        },
        {
          dataField: "CCNUMBER",
          caption: this.$t("cc_number"),
          allowEditing: false
        },
        {
          dataField: "HASCOMPLETEDCORRECTLY",
          caption: this.$t("has_completed_correctly"),
          allowEditing: false,
        },
        {
          dataField: "STYLE",
          caption: this.$t("style"),
          allowEditing: false
        },
        {
          dataField: "MACHINEID",
          caption: this.$t("machine_id"),
          allowEditing: false
        },
        {
          dataField: "STARTTIME",
          caption: this.$t("start_time"),
          allowEditing: false
        },
        {
          dataField: "UPDATETIME",
          caption: this.$t("update_time"),
          allowEditing: false
        },
        {
          dataField: "ROLLLENGTH",
          caption: this.$t("roll_length"),
          allowEditing: false
        },
        {
          dataField: "ENDTIME",
          caption: this.$t("end_time"),
          allowEditing: false
        },
        {
          dataField: "WIDTHNOMINAL",
          caption: this.$t("width_nominal"),
          allowEditing: false,
        },
        {
          dataField: "WIDTHMINIMUM",
          caption: this.$t("width_minimum"),
          allowEditing: false,
        },
        {
          dataField: "WITHAVERAGE",
          caption: this.$t("with_average"),
          allowEditing: false,
        },
        {
          dataField: "WITHMAXIMUM",
          caption: this.$t("with_maximum"),
          allowEditing: false,
        },
        {
          dataField: "WIDTHNOMINALEXPECTED",
          caption: this.$t("width_nominal_expected"),
          allowEditing: false,
        },
        {
          dataField: "WIDTHNOMINALTOLERANCELOWD1",
          caption: this.$t("width_nominal_tolerance_low_d1"),
          allowEditing: false,
        },
        {
          dataField: "WIDTHNOMINALTOLERANCELOWD2",
          caption: this.$t("width_nominal_tolerance_low_d2"),
          allowEditing: false,
        },
        {
          dataField: "WIDTHNOMINALTOLERANCEHIGHD1",
          caption: this.$t("width_nominal_tolerance_high_d1"),
          allowEditing: false,
        },
        {
          dataField: "WIDTHNOMINALTOLERANCEHIGHD2",
          caption: this.$t("width_nominal_tolerance_high_d2"),
          allowEditing: false,
        },
        {
          dataField: "INSPECTORNAME",
          caption: this.$t("inspector_name"),
          allowEditing: false,
        },
        {
          dataField: "ROLLSOURCE",
          caption: this.$t("roll_source"),
          allowEditing: false
        },
        {
          dataField: "NUMBEROFDEFECTS",
          caption: this.$t("number_of_defects"),
          allowEditing: false,
        },
        {
          dataField: "AVERAGEQUALITYPOINTS",
          caption: this.$t("average_quality_points"),
          allowEditing: false,
        },
        {
          dataField: "MAXIMUMMAJORS",
          caption: this.$t("maximum_majors"),
          allowEditing: false,
        },
        {
          dataField: "ORIGINALGRADING",
          caption: this.$t("original_grading"),
          allowEditing: false,
        },
        {
          dataField: "GRADING",
          caption: this.$t("grading"),
          allowEditing: false
        },
        {
          dataField: "EXPORTED",
          caption: this.$t("exported"),
          allowEditing: false
        },
        {
          dataField: "IMPORTED",
          caption: this.$t("imported"),
          allowEditing: false
        },
        {
          dataField: "OCCDONE",
          caption: this.$t("occdone"),
          allowEditing: false
        },
        {
          dataField: "OCCSYNCINTERVAL",
          caption: this.$t("occ_sync_interval"),
          allowEditing: false,
        },
        {
          dataField: "OCCSTARTSYNCY",
          caption: this.$t("occ_start_syncy"),
          allowEditing: false,
        },
        {
          dataField: "OCCSTARTSYNC",
          caption: this.$t("occ_start_sync"),
          allowEditing: false,
        },
        {
          dataField: "OCCENDSYNC",
          caption: this.$t("occ_end_sync"),
          allowEditing: false
        },
        {
          dataField: "ALIASSTYLE",
          caption: this.$t("alias_style"),
          allowEditing: false
        },
        {
          dataField: "TOTALNUMMAJORS",
          caption: this.$t("total_num_majors"),
          allowEditing: false,
        },
        {
          dataField: "POINTSPER100INTERVAL",
          caption: this.$t("point_sper100_interval"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD1",
          caption: this.$t("general_field_1"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD2",
          caption: this.$t("general_field_2"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD3",
          caption: this.$t("general_field_3"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD4",
          caption: this.$t("general_field_4"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD5",
          caption: this.$t("general_field_5"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD6",
          caption: this.$t("general_field_6"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD7",
          caption: this.$t("general_field_7"),
          allowEditing: false,
        },
        {
          dataField: "GENERALFIELD8",
          caption: this.$t("general_field_8"),
          allowEditing: false,
        },
        {
          dataField: "COMMENT1",
          caption: this.$t("comment_1"),
          allowEditing: false
        },
        {
          dataField: "MEASUREMENTSLOWERLIMIT",
          caption: this.$t("measurements_lower_limit"),
          allowEditing: false,
        },
        {
          dataField: "MEASUREMENTSLOWERACCEPTANCEL",
          caption: this.$t("measurements_lower_acceptancel"),
          allowEditing: false,
        },
        {
          dataField: "MEASUREMENTSUPPERACCEPTANCEL",
          caption: this.$t("measurement_supper_acceptancel"),
          allowEditing: false,
        },
        {
          dataField: "MEASUREMENTSUPPERLIMIT",
          caption: this.$t("measurement_supper_limit"),
          allowEditing: false,
        },
        {
          dataField: "MIRRORCENTER",
          caption: this.$t("mirror_center"),
          allowEditing: false,
        },
        {
          dataField: "INSPECTIONSOURCE",
          caption: this.$t("inspection_source"),
          allowEditing: false,
        },
        {
          dataField: "NUMOFCAMERAS",
          caption: this.$t("num_of_cameras"),
          allowEditing: false,
        },
        {
          dataField: "NUMOFSLITS",
          caption: this.$t("num_of_slits"),
          allowEditing: false
        },
        {
          dataField: "NUMOFDELETEDDEFECTS",
          caption: this.$t("num_of_deleted_defects"),
          allowEditing: false,
        },
        {
          dataField: "PICKDENSITY",
          caption: this.$t("pick_density"),
          allowEditing: false,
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
        },
        {
          dataField: "CRT_BY",
          caption: this.$t("crt_by"),
          allowEditing: false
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
