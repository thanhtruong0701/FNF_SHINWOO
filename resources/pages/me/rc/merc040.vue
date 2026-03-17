<template>
    
  <v-container fluid v-resize="onResize">
   <v-row class="pa-2">
        <v-col md="5">
          <v-text-field
            clearable
            dense
            hide-details
            :label="$t('???')"
          ></v-text-field>
        </v-col>
        <v-col md="3">
          <BaseDatePicker
            :label="$t('form_date')"
            default
            v-model="form_date"
          />
        </v-col>
        <v-col md="3">
          <BaseDatePicker :label="$t('form_to')" default v-model="form_to" />
        </v-col>
        <v-col md="1" class="d-flex justify-end">
          <BaseButton icon_type="search" btn_type="icon" />
        </v-col>
      </v-row>
    <v-row>
      <v-col>
        <BaseGridView
          ref="set_data"
          :header="this.grid_set_data"
          :setting="true"
          :autoresize="false"
          :headertype="1"
          :height="200"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <BaseGridView
          ref="diag_data"
          :header="this.grid_diag_data"
          :setting="true"
          :autoresize="false"
          :headertype="1"
          :height="200"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <BaseGridView
          ref="period_generated_date"
          :header="this.grid_period_generated_date"
          :setting="true"
          :autoresize="false"
          :headertype="1"
          :height="200"
        />
      </v-col>
    </v-row>
     <v-row>
      <v-col>
        <BaseGridView
          ref="gridProductivity"
          :header="this.grid_productivity"
          :setting="true"
          :autoresize="false"
          :headertype="1"
          :height="200"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {},

  data: () => ({
    grid_set_data: [],
    grid_diag_data: [],
    grid_period_generated_date:[],
    grid_productivity:[],
    dlg_View: false,
    data: [
      {
        item: "Unit",
      },
    ],
  }),

  async created() {
    this.onSetHeader();
  },
  watch: {},
  async mounted() {
    this.fisrtRow();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.69; //1366x768
      } else {
        return this.windowHeight * 0.82; //1920x18/080
      }
    },
  },
  methods: {
    onDblClickCell() {
      this.dlg_View = true;
    },
    fisrtRow() {
    //   this.$refs.gridview.setDataSource(this.data);
    },
    onSetHeader() {
      this.grid_set_data = [
        {
          field: "item",
          title: this.$t(""),
          width: 80,
          alignment: "right",
          type: "text",
        },
        {
          field: "item1",
          title: this.$t("spindle_speed"),
          width: 200,
          alignment: "left",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item2",
          title: this.$t("turns"),
          width: 200,
          alignment: "left",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item3",
          title: this.$t("direction"),
          width: 100,
          alignment: "left",
          type: "number",
          group1: this.$t("set_data"),
        },
        {
          field: "item4",
          title: this.$t("overfeed"),
          width: 100,
          alignment: "center",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item5",
          title: this.$t("cy_tensioner"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item6",
          title: this.$t("crossing_angle"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item7",
          title: this.$t("angle_alpha"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item8",
          title: this.$t("number_of_traverses_n1"),
          width: 200,
          alignment: "center",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item9",
          title: this.$t("number_of_traverses_n2"),
          width: 300,
          alignment: "left",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item10",
          title: this.$t("cordguard_nominal_value"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item11",
          title: this.$t("cordguard_tolerance"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item12",
          title: this.$t("cordguard_measurement_time"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item13",
          title: this.$t("cordguard_operation_mode"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item14",
          title: this.$t("cordguard_delta_mean_vaule"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item15",
          title: this.$t("tol_spindle_speed_switch_off_limit"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item16",
          title: this.$t("number_of_spindles"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item17",
          title: this.$t("소비전력"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item18",
          title: this.$t("만관율"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
        {
          field: "item19",
          title: this.$t("가동율"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("set_data"),
        },
      ];
      this.grid_diag_data = [
        {
          field: "CLOSE_YN",
          title: this.$t("검색"),
          width: 100,
          alignment: "left",
          type: "text",
          
        },
        {
          field: "CRT_BY",
          title: this.$t("mean_spindle_speed"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("diag_data"),
        },
        {
          field: "CRT_DT",
          title: this.$t("mean_spindle_current"),
          width: 200,
          alignment: "center",
          type: "text",
          group1: this.$t("diag_data"),
        },
        {
          field: "MOD_BY",
          title: this.$t("status_machine"),
          width: 300,
          alignment: "left",
          type: "text",
          group1: this.$t("diag_data"),
        },
        {
          field: "MOD_DT",
          title: this.$t("act_error_number"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("diag_data"),
        },
         {
          field: "MOD_DT1",
          title: this.$t("act_error_code_fc"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("diag_data"),
        },
         {
          field: "MOD_DT2",
          title: this.$t("deivery_speed"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("diag_data"),
        },
         {
          field: "MOD_DT3",
          title: this.$t("winding_speed"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("diag_data"),
        },
      ];
       this.grid_period_generated_date = [
        {
          field: "CLOSE_YN",
          title: this.$t("검색"),
          width: 100,
          alignment: "left",
          type: "text",
          
        },
        {
          field: "CRT_BY",
          title: this.$t("start_date"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("period"),
        },
        {
          field: "CRT_DT",
          title: this.$t("start"),
          width: 200,
          alignment: "center",
          type: "text",
          group1: this.$t("period"),
        },
        {
          field: "MOD_BY",
          title: this.$t("stopp_date"),
          width: 300,
          alignment: "left",
          type: "text",
          group1: this.$t("period"),
        },
        {
          field: "MOD_DT",
          title: this.$t("stopp_time"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("period"),
        },
         {
          field: "MOD_DT1",
          title: this.$t("number_of_spindles"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT3",
          title: this.$t("nominal_length"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT4",
          title: this.$t("active_shift"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT10",
          title: this.$t("shift_counter"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT5",
          title: this.$t("number_of_spindles_standstills"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT6",
          title: this.$t("standstills_re_thread_breaks"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT18",
          title: this.$t("standstills_re_nominal_length"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT7",
          title: this.$t("time_of_spindle_standstills"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
         {
          field: "MOD_DT11",
          title: this.$t("mean_spandle_speed"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
        {
          field: "MOD_DT8",
          title: this.$t("delivery_speed"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
        {
          field: "MOD_DT9",
          title: this.$t("direction"),
          width: 300,
          alignment: "right",
          type: "text",
          group1: this.$t("generated_data"),
        },
      ];
      this.grid_productivity = [
        {
          field: "CLOSE_YN",
          title: this.$t("검색"),
          width: 100,
          alignment: "left",
          type: "text",
          
        },
        {
          field: "CRT_BY",
          title: this.$t("full_drum"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("productivity"),
        },
        {
          field: "CRT_DT",
          title: this.$t("operation_ratio"),
          width: 200,
          alignment: "center",
          type: "text",
          group1: this.$t("productivity"),
        },
      ];
    },
  },
};
</script>
