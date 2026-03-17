<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <div>  
    <v-container fluid class="py-0">      
      <v-row dense align="center" justify="space-between">
        <v-col cols="12">
          <v-card outlined>
            <v-container fluid class="py-1">
              <v-row dense align="center" justify="space-between">
                <v-col lg="2" cols="12">
                  <v-sheet tile color="transparent" class="d-flex justify-between align-center" width="100%" height="100%"> 
                    <BaseSelect :label="$t('machine')" class="mr-2" v-model="selected_line" :lstData="line_list" item-text="NAME" item-value="CODE" />
                    <BaseSelect :label="$t('position')" class="mr-2" v-model="selected_position" :lstData="position_list" item-text="pn" item-value="pn" />
                    <BaseSelect :label="$t('average_by')" v-model="average_by" :lstData="average_by_list" item-text="NAME" item-value="CODE" />
                  </v-sheet>
                </v-col>
                <v-col lg="2" cols="12">
                  <v-sheet tile color="transparent" class="d-flex justify-between align-center" width="100%" height="100%">
                    <BaseCheckbox class="mr-2" :label="$t('actual')" true-value="Y" false-value="N" v-model="actualYn" />
                    <BaseCheckbox class="mr-2" :label="$t('set')" true-value="Y" false-value="N" v-model="setYn" />
                    <BaseCheckbox class="mr-2" :label="$t('gap')" true-value="Y" false-value="N" v-model="gapYn" />
                  </v-sheet>
                </v-col>
                <v-col lg="3" cols="12">
                  <v-sheet tile color="transparent" class="d-flex align-center" width="100%" height="100%">
                    <span class="mr-2">{{ $t("standard_time") }}:</span>
                    <DxDateBox              
                      type="datetime"
                      display-format="MM/dd/yyyy HH:mm"
                      v-model="standard_time"
                      :label="$t('standard_time')"
                      :placeholder="$t('standard_time')"
                      :hint="$t('standard_time')"
                      @valueChanged="changedStandardTime"              
                    />
                  </v-sheet>
                </v-col>
                <v-col lg="1" cols="12">
                  <BaseSelect :label="$t('period')" v-model="period" :lstData="period_list" item-text="NAME" item-value="CODE" />
                </v-col>
                <v-col lg="3" cols="12">
                  <v-sheet tile color="transparent" class="d-flex justify-between align-center" width="100%" height="100%">
                    <v-btn icon tile color="success" @click="minusPeriod">
                      <v-icon>mdi-skip-previous</v-icon>
                    </v-btn>
                    <DxDateBox              
                      type="datetime"
                      display-format="MM/dd/yyyy HH:mm"
                      v-model="date_to"
                      :label="$t('date_to')"
                      :placeholder="$t('date_to')"
                      :hint="$t('date_to')"
                      @valueChanged="changedToDate"
                      class="mx-2"
                    />            
                    <DxDateBox              
                      type="datetime"
                      display-format="MM/dd/yyyy HH:mm"
                      v-model="date_from"
                      :label="$t('date_from')"
                      :placeholder="$t('date_from')"
                      :hint="$t('date_from')"
                      @valueChanged="changedFromDate"
                      class="mx-2"
                    />
                    <v-btn icon tile color="success" @click="addPeriod">
                      <v-icon>mdi-skip-next</v-icon>
                    </v-btn>
                  </v-sheet>
                </v-col>
                <v-col lg="1" cols="12">
                  <v-sheet color="transparent" class="d-flex align-center justify-center" width="100%" height="100%">
                    <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" />
                  </v-sheet>
                </v-col>
              </v-row>
            </v-container>
          </v-card>
        </v-col>       

        <v-col cols="12">
          <BaseGridView
            ref="grdSpHistory"
            :header="grdHeader"
            sel_procedure=""
            :multiselect="true"
            :headertype="1"
            :filter_paras="[]"
            :height="gridHeight"
            @cellDblClick="onDblClickCell"
          />
        </v-col>
      </v-row>
    </v-container>
    <ChartDialog ref="refChart" :tag="tag" :time="time" :title="title" :position="{ list: position_list, selected: selected_position }" :line="selected_line" />
  </div>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= -->

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",
  components: {
    ChartDialog: () => import("@/components/dialog/ChartDialog")
  },
  data: () => ({
    data: [
      {
        item: "Unit",
        ETRTemp_Zone1: "℃",
        ETRTemp_Zone1_SV: "℃",
        ETRTemp_Zone1_GV: "℃",
        ETRTemp_Zone2: "℃",
        ETRTemp_Zone2_SV: "℃",
        ETRTemp_Zone2_GV: "℃",
        ETRTemp_Zone3: "℃",
        ETRTemp_Zone3_SV: "℃",
        ETRTemp_Zone3_GV: "℃",
        ETRTemp_Zone4: "℃",
        ETRTemp_Zone4_SV: "℃",
        ETRTemp_Zone4_GV: "℃",
        ETRTemp_Zone5: "℃",
        ETRTemp_Zone5_SV: "℃",
        ETRTemp_Zone5_GV: "℃",
        ETRTemp_Zone6: "℃",
        ETRTemp_Zone6_SV: "℃",
        ETRTemp_Zone6_GV: "℃",
        ETRHeadPres: "psi",
        ETRHeadPres_SV: "psi",
        ETRHeadPres_GV: "psi",
        ETRHeadTemp: "℃",
        SpinBlockTemp: "℃",
        SpinBlockTemp_SV: "℃",
        SpinBlockTemp_GV: "℃",
        GPHeaterTemp_1: "℃",
        GPHeaterTemp_1_SV: "℃",
        GPHeaterTemp_1_GV: "℃",
        GPHeaterTemp_2: "℃",
        GPHeaterTemp_2_SV: "℃",
        GPHeaterTemp_2_GV: "℃",
        GPHeaterTemp_3: "℃",
        GPInPres: "psi",
        GPInTemp: "℃",
        GPOutPres: "psi",
        GPOutTemp: "℃",
        HoodTemp_1: "℃",
        HoodTemp_1_SV: "℃",
        HoodTemp_1_GV: "℃",
        HoodTemp_2: "℃",
        HoodTemp_2_SV: "℃",
        HoodTemp_2_GV: "℃",
        HoodTemp_3: "℃",
        HoodTemp_3_SV: "℃",
        HoodTemp_3_GV: "℃",
        HoodTemp_4: "℃",
        HoodTemp_4_SV: "℃",
        HoodTemp_4_GV: "℃",
        HoodTemp_5: "℃",
        HoodTemp_6: "℃",
        QuenchAirPress: "mmH2O",
        QuenchAirPress_SV: "mmH2O",
        QuenchAirPress_GV: "mmH2O",
        QuenchAirTemp: "℃",
        QuenchAirLevel_1: "mmH2O",
        QuenchAirLevel_2: "mmH2O",
        QuenchAirLevel_3: "mmH2O",
        QuenchAirLevel_4: "mmH2O",
        QuenchAirLevel_5: "mmH2O",
        QuenchAirLevel_6: "mmH2O",
        // GPRPM_1: "rpm",
        // GPRPM_2: "rpm",
        // GPRPM_3: "rpm",
        // OilRollRPM_1: "rpm",
        // OilRollRPM_2: "rpm",
        // OilRollRPM_3: "rpm",
        GRSpeed_TGR: "mpm",
        GRSpeed_GR1: "mpm",
        GRSpeed_GR2: "mpm",
        GRSpeed_GR3: "mpm",
        GRSpeed_GR4: "mpm",
        GRSpeed_GR5: "mpm",
        WinderSpeed_WD: "mpm",
        GRTemp_GR1: "℃",
        GRTemp_GR2: "℃",
        GRTemp_GR3: "℃",
        GRTemp_GR4: "℃",
        GRTemp_GR5: "℃",
        GRTemp_GL1: "℃",
        GRTemp_GL2: "℃",
        GRTemp_GL3: "℃",
        GRTemp_GL4: "℃",
        GRTemp_GL5: "℃",
        THROUGHPUT: "g/min",
        // Tensionvalue_TD: "-",
        // Doffingtime_Set: "Min:Sec",
      },
    ],
    data_tags: {
      item: "",
      ETRTemp_Zone1: "DSD_RS485_1TIC_2111PV",
      ETRTemp_Zone1_SV: "DSD_RS485_1TIC_2111SV",
      ETRTemp_Zone1_GV: "",
      ETRTemp_Zone2: "DSD_RS485_1TIC_2112PV",
      ETRTemp_Zone2_SV: "DSD_RS485_1TIC_2112SV",
      ETRTemp_Zone2_GV: "",
      ETRTemp_Zone3: "DSD_RS485_1TIC_2113PV",
      ETRTemp_Zone3_SV: "DSD_RS485_1TIC_2113SV",
      ETRTemp_Zone3_GV: "",
      ETRTemp_Zone4: "DSD_RS485_1TIC_2114PV",
      ETRTemp_Zone4_SV: "DSD_RS485_1TIC_2114SV",
      ETRTemp_Zone4_GV: "",
      ETRTemp_Zone5: "DSD_RS485_1TIC_2115PV",
      ETRTemp_Zone5_SV: "DSD_RS485_1TIC_2115SV",
      ETRTemp_Zone5_GV: "",
      ETRTemp_Zone6: "DSD_RS485_1TIC_2116PV",
      ETRTemp_Zone6_SV: "DSD_RS485_1TIC_2116SV",
      ETRTemp_Zone6_GV: "",
      ETRHeadPres: "DSD_RS485_1PIC_2110PV",
      ETRHeadPres_SV: "DSD_RS485_1PIC_2110SV",
      ETRHeadPres_GV: "",
      ETRHeadTemp: "DSD_1_TPT_2110T",
      SpinBlockTemp: "DSD_RS485_1TIC_2211PV",
      SpinBlockTemp_SV: "DSD_RS485_1TIC_2211SV",
      SpinBlockTemp_GV: "",
      GPHeaterTemp_1: "DSD_RS485_1TIC_2212aPV",
      GPHeaterTemp_1_SV: "DSD_RS485_1TIC_2212aSV",
      GPHeaterTemp_1_GV: "",
      GPHeaterTemp_2: "DSD_RS485_1TIC_2212bPV",
      GPHeaterTemp_2_SV: "DSD_RS485_1TIC_2212bSV",
      GPHeaterTemp_2_GV: "",
      GPHeaterTemp_3: "",
      GPInPres: "DSD_1_TPT_2210P",
      GPInTemp: "DSD_1_TPT_2210T",
      GPOutPres: "DSD_1_TPT_2211P",
      GPOutTemp: "DSD_1_TPT_2211T",
      HoodTemp_1: "DSD_RS485_1TIC_2311PV",
      HoodTemp_1_SV: "DSD_RS485_1TIC_2311SV",
      HoodTemp_1_GV: "",
      HoodTemp_2: "DSD_RS485_1TIC_2312PV",
      HoodTemp_2_SV: "DSD_RS485_1TIC_2312SV",
      HoodTemp_2_GV: "",
      HoodTemp_3: "DSD_RS485_1TIC_2313PV",
      HoodTemp_3_SV: "DSD_RS485_1TIC_2313SV",
      HoodTemp_3_GV: "",
      HoodTemp_4: "DSD_RS485_1TIC_2314PV",
      HoodTemp_4_SV: "DSD_RS485_1TIC_2314SV",
      HoodTemp_4_GV: "",
      HoodTemp_5: "",
      HoodTemp_6: "",
      QuenchAirPress: "DSD_RS485_PIC_2310PV",
      QuenchAirPress_SV: "DSD_RS485_PIC_2310SV",
      QuenchAirPress_GV: "",
      QuenchAirTemp: "DSD_1_TE_2310T",
      QuenchAirLevel_1: "DSD_1_DPT_2311P",
      QuenchAirLevel_2: "DSD_1_DPT_2312P",
      QuenchAirLevel_3: "DSD_1_DPT_2313P",
      QuenchAirLevel_4: "DSD_1_DPT_2314P",
      QuenchAirLevel_5: "",
      QuenchAirLevel_6: "",
      // GPRPM_1: "",
      // GPRPM_2: "",
      // GPRPM_3: "",
      // OilRollRPM_1: "",
      // OilRollRPM_2: "",
      // OilRollRPM_3: "",
      GRSpeed_TGR: "",
      GRSpeed_GR1: "",
      GRSpeed_GR2: "",
      GRSpeed_GR3: "",
      GRSpeed_GR4: "",
      GRSpeed_GR5: "",
      WinderSpeed_WD: "",
      GRTemp_GR1: "",
      GRTemp_GR2: "",
      GRTemp_GR3: "",
      GRTemp_GR4: "",
      GRTemp_GR5: "",
      GRTemp_GL1: "",
      GRTemp_GL2: "",
      GRTemp_GL3: "",
      GRTemp_GL4: "",
      GRTemp_GL5: "",
      THROUGHPUT: "",
      // Tensionvalue_TD: "",
      // Doffingtime_Set: "",
    },
    data_tags2: {},
    additional_tags_data: [],
    tag: "",
    time: "",
    title: "",
    page_length: 10,
    limit: 50,
    full_limit: 0,
    page: 1,
    date_from: "",
    date_to: "",
    dt_from: "",
    dt_to: "",
    standard_time: new Date(),
    position_list: [],
    actualYn: "Y",
    setYn: "N",
    gapYn: "N",
    period: "1",
    line_list: [
      {
        CODE: "#1",
        NAME: "#1",
      },
      {
        CODE: "#2",
        NAME: "#2",
      },
    ],
    selected_position: "",
    selected_line: "#1",
    average_by_list: [
      {
        CODE: "min",
        NAME: "Min",
      },
      {
        CODE: "hour",
        NAME: "Hour",
      },
      {
        CODE: "day",
        NAME: "Day",
      },
      // {CODE:'week',VALUE:"Week"},
      {
        CODE: "month",
        NAME: "Month",
      },
    ],
    period_list: [
      {
        CODE: "1",
        NAME: "1 hour",
      },
      {
        CODE: "8",
        NAME: "8 hours",
      },
      {
        CODE: "24",
        NAME: "24 hours",
      },
      {
        CODE: "48",
        NAME: "48 hours",
      },
      {
        CODE: "72",
        NAME: "72 hours",
      },
      {
        CODE: "720",
        NAME: "30 days",
      },
    ],
    average_by: "min",
    scada_data: [],
    spinning_data: [],
  }),

  created() {
    this.setDate();
    this.getPosition();
  },
  watch: {
    /* page: async function () {
      this.getData();
    }, */
    gapYn: function () {
      let keysArr = [];
      for (const key in this.data[0]) {
        if (Object.hasOwnProperty.call(this.data[0], key)) {
          if (key.includes("_GV")) {
            keysArr.push(key);
          }
        }
      }
      this.$refs.grdSpHistory.setColumnsHidden(
        keysArr,
        this.gapYn == "Y" ? false : true
      );
    },
    actualYn: function () {
      let keysArr = [];
      for (const key in this.data[0]) {
        if (Object.hasOwnProperty.call(this.data[0], key)) {
          if (!key.includes("_GV") && !key.includes("_SV")) {
            keysArr.push(key);
          }
        }
      }

      this.$refs.grdSpHistory.setColumnsHidden(
        keysArr,
        this.actualYn == "Y" ? false : true
      );
    },
    setYn: function () {
      let keysArr = [];
      for (const key in this.data[0]) {
        if (Object.hasOwnProperty.call(this.data[0], key)) {
          if (key.includes("_SV")) {
            keysArr.push(key);
          }
        }
      }

      this.$refs.grdSpHistory.setColumnsHidden(
        keysArr,
        this.setYn == "Y" ? false : true
      );
    },
    period() {
      //this.date_from=moment(this.standard_time).add(0, 'hours').toDate();
      this.date_to = moment(this.standard_time)
        .subtract(parseInt(this.period), "hours")
        .toDate();
    },
    standard_time() {
      this.changedFromDate(this.standard_time);

      this.date_to = moment(this.standard_time)
        .subtract(parseInt(this.period), "hours")
        .toDate();
      this.changedToDate(this.date_to);
      this.date_from = moment(this.standard_time).subtract(0, "hours").toDate();
    },
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this._calculateHeight(this.formContainerHeight, 85);
    },
    masterContainerHeight() {
      return this.formContainerHeight - 200;
    },
    grdHeader() {
      return [
        {
          field: "item",
          width: 100,
          title: this.$t("Item"),
          alignment: "center",
          type: "text",
          pinned: true,
        },
        {
          field: "ETRTemp_Zone1",
          width: 100,
          title: this.$t("Zone #1"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone1_SV",
          width: 100,
          title: this.$t("Zone #1 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone1_GV",
          width: 100,
          title: this.$t("Zone #1 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone2",
          width: 100,
          title: this.$t("Zone #2"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone2_SV",
          width: 100,
          title: this.$t("Zone #2 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone2_GV",
          width: 100,
          title: this.$t("Zone #2 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone3",
          width: 100,
          title: this.$t("Zone #3"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone3_SV",
          width: 100,
          title: this.$t("Zone #3 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone3_GV",
          width: 100,
          title: this.$t("Zone #3 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone4",
          width: 100,
          title: this.$t("Zone #4"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone4_SV",
          width: 100,
          title: this.$t("Zone #4 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone4_GV",
          width: 100,
          title: this.$t("Zone #4 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone5",
          width: 100,
          title: this.$t("Zone #5"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone5_SV",
          width: 100,
          title: this.$t("Zone #5 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone5_GV",
          width: 100,
          title: this.$t("Zone #5 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone6",
          width: 100,
          title: this.$t("Zone #6"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone6_SV",
          width: 100,
          title: this.$t("Zone #6 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRTemp_Zone6_GV",
          width: 100,
          title: this.$t("Zone #6 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("ETR"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRHeadPres",
          width: 100,
          title: this.$t("ETR Head"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRHeadPres_SV",
          width: 100,
          title: this.$t("ETR Head SV"),
          alignment: "center",
          type: "text",
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRHeadPres_GV",
          width: 100,
          title: this.$t("ETR Head GV"),
          alignment: "center",
          type: "text",
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "ETRHeadTemp",
          width: 100,
          title: this.$t("ETR Head Temp"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "SpinBlockTemp",
          width: 100,
          title: this.$t("Spin Block Temp"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "SpinBlockTemp_SV",
          width: 100,
          title: this.$t("Spin Block Temp SV"),
          alignment: "center",
          type: "text",
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "SpinBlockTemp_GV",
          width: 100,
          title: this.$t("Spin Block Temp GV"),
          alignment: "center",
          type: "text",
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPHeaterTemp_1",
          width: 100,
          title: this.$t("#1"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/P Heater Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPHeaterTemp_1_SV",
          width: 100,
          title: this.$t("#1 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/P Heater Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPHeaterTemp_1_GV",
          width: 100,
          title: this.$t("#1 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/P Heater Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPHeaterTemp_2",
          width: 100,
          title: this.$t("#2"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/P Heater Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPHeaterTemp_2_SV",
          width: 100,
          title: this.$t("#2 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/P Heater Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPHeaterTemp_2_GV",
          width: 100,
          title: this.$t("#2 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/P Heater Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPHeaterTemp_3",
          width: 100,
          title: this.$t("#3"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/P Heater Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPInPres",
          width: 100,
          title: this.$t("G/P-In Pres"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPInTemp",
          width: 100,
          title: this.$t("G/P-In Temp"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPOutPres",
          width: 100,
          title: this.$t("G/P-Out Pres"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GPOutTemp",
          width: 100,
          title: this.$t("G/P-Out Temp"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_1",
          width: 100,
          title: this.$t("#1"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_1_SV",
          width: 100,
          title: this.$t("#1 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_1_GV",
          width: 100,
          title: this.$t("#1 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_2",
          width: 100,
          title: this.$t("#2"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_2_SV",
          width: 100,
          title: this.$t("#2 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_2_GV",
          width: 100,
          title: this.$t("#2 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_3",
          width: 100,
          title: this.$t("#3"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_3_SV",
          width: 100,
          title: this.$t("#3 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_3_GV",
          width: 100,
          title: this.$t("#3 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_4",
          width: 100,
          title: this.$t("#4"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_4_SV",
          width: 100,
          title: this.$t("#4 SV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_4_GV",
          width: 100,
          title: this.$t("#4 GV"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_5",
          width: 100,
          title: this.$t("#5"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "HoodTemp_6",
          width: 100,
          title: this.$t("#6"),
          alignment: "center",
          type: "text",
          group1: this.$t("Hood Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirPress",
          width: 100,
          title: this.$t("Quench Air Press"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirPress_SV",
          width: 100,
          title: this.$t("Quench Air Press SV"),
          alignment: "center",
          type: "text",
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirPress_GV",
          width: 100,
          title: this.$t("Quench Air Press GV"),
          alignment: "center",
          type: "text",
          visible: false,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirTemp",
          width: 100,
          title: this.$t("Quench Air Temp"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirLevel_1",
          width: 100,
          title: this.$t("#1"),
          alignment: "center",
          type: "text",
          group1: this.$t("Quench Air Level"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirLevel_2",
          width: 100,
          title: this.$t("#2"),
          alignment: "center",
          type: "text",
          group1: this.$t("Quench Air Level"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirLevel_3",
          width: 100,
          title: this.$t("#3"),
          alignment: "center",
          type: "text",
          group1: this.$t("Quench Air Level"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirLevel_4",
          width: 100,
          title: this.$t("#4"),
          alignment: "center",
          type: "text",
          group1: this.$t("Quench Air Level"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirLevel_5",
          width: 100,
          title: this.$t("#5"),
          alignment: "center",
          type: "text",
          group1: this.$t("Quench Air Level"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "QuenchAirLevel_6",
          width: 100,
          title: this.$t("#6"),
          alignment: "center",
          type: "text",
          group1: this.$t("Quench Air Level"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        //{  field: "GPRPM_1",  width: 100,  title: this.$t("#1"),  alignment: "center",  type: "text",  group1: this.$t("G/P RPM"),visible:true,cellclassname: this.cellClassName},
        //{  field: "GPRPM_2",  width: 100,  title: this.$t("#2"),  alignment: "center",  type: "text",  group1: this.$t("G/P RPM"),visible:true,cellclassname: this.cellClassName},
        //{  field: "GPRPM_3",  width: 100,  title: this.$t("#3"),  alignment: "center",  type: "text",  group1: this.$t("G/P RPM"),visible:true,cellclassname: this.cellClassName},
        //{  field: "OilRollRPM_1",  width: 100,  title: this.$t("#1"),  alignment: "center",  type: "text",  group1: this.$t("Oil Roll RPM"),visible:true,cellclassname: this.cellClassName},
        //{  field: "OilRollRPM_2",  width: 100,  title: this.$t("#2"),  alignment: "center",  type: "text",  group1: this.$t("Oil Roll RPM"),visible:true,cellclassname: this.cellClassName},
        //{  field: "OilRollRPM_3",  width: 100,  title: this.$t("#3"),  alignment: "center",  type: "text",  group1: this.$t("Oil Roll RPM"),visible:true,cellclassname: this.cellClassName},
        {
          field: "GRSpeed_TGR",
          width: 100,
          title: this.$t("TGR"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Speed"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRSpeed_GR1",
          width: 100,
          title: this.$t("GR1"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Speed"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRSpeed_GR2",
          width: 100,
          title: this.$t("GR2"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Speed"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRSpeed_GR3",
          width: 100,
          title: this.$t("GR3"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Speed"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRSpeed_GR4",
          width: 100,
          title: this.$t("GR4"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Speed"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRSpeed_GR5",
          width: 100,
          title: this.$t("GR5"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Speed"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "WinderSpeed_WD",
          width: 100,
          title: this.$t("Winder Speed"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GR1",
          width: 100,
          title: this.$t("GR1"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GL1",
          width: 100,
          title: this.$t("GL1"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GR2",
          width: 100,
          title: this.$t("GR2"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GL2",
          width: 100,
          title: this.$t("GL2"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GR3",
          width: 100,
          title: this.$t("GR3"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GL3",
          width: 100,
          title: this.$t("GL3"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GR4",
          width: 100,
          title: this.$t("GR4"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GL4",
          width: 100,
          title: this.$t("GL4"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GR5",
          width: 100,
          title: this.$t("GR5"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "GRTemp_GL5",
          width: 100,
          title: this.$t("GL5"),
          alignment: "center",
          type: "text",
          group1: this.$t("G/R Temp"),
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "THROUGHPUT",
          width: 100,
          title: this.$t("Through put"),
          alignment: "center",
          type: "text",
          visible: true,
          cellclassname: this.cellClassName,
        },
        //{  field: "Tensionvalue_TD",  width: 100,  title: this.$t("T/D"),  alignment: "center",  type: "text",  group1: this.$t("T/D set value"),visible:true,cellclassname: this.cellClassName},
        //{  field: "Doffingtime_Set",  width: 100,  title: this.$t("Set"),  alignment: "center",  type: "text",  group1: this.$t("Doffing time"),visible:true,cellclassname: this.cellClassName},
      ];
    },
  },
  mounted() {
    // console.log(this.grdHeader)
    this.fisrtRow();
  },
  watch: {
    async selected_line(val) {
      if (val) {
        await this.getMachineTags();
      }
    },
    async selected_position(val) {
      if (val) {
        await this.getMachineTags();
      }
    }
  },
  methods: {
    onDblClickCell(cell) {
      // console.log("onDblClickCell:", cell)
      this.tag = this.data_tags2[cell.column.datafield];
      this.time = cell.data["item"];
      this.title = cell.column.datafield;
      // console.log(cell.data["item"])
      /* console.log("tag:", this.tag);
      console.log("time:", this.time);
      console.log("title:", this.title); */
      if (this.tag != undefined && this.tag != "") {
        this.$refs.refChart.dialogIsShow = true;
      }
    },
    async getPosition() {
      const position_lst = await this._callProcedure(
        "mes_sel_meyn110_select_position"
      );
      this.position_list = position_lst;
      this.selected_position = position_lst[0].pn;
      //   console.log(position_lst)
      await this.getMachineTags();
    },
    async getMachineTags() {
      // console.log("==> getMachineTags");
      const tags_lst = await this._callProcedure(
        "mes_sel_meyn110_select_machine_tag_id",
        [this.selected_position, this.selected_line]
      );
      // console.log("tags_lst:", tags_lst)
      let res = {};
      let res2 = {};
      let res3 = {};
      let tempArr = [];
      tags_lst.forEach((obj) => {
        if (obj["table_name"] == "POP_SCADA_TAG_UPDATE") {
          if (obj["value"] == "N/A") {
            res[obj["item_name"]] = "";
            res3[obj["item_name"]] = "";
          } else {
            res[obj["item_name"]] = obj["value"].replace(/\./g, "_");
            res[obj["item_name"] + "_SV"] = obj["set_value"].replace(
              /\./g,
              "_"
            );
            res3[obj["item_name"]] = obj["value"].replace(/\./g, "_");
            res3[obj["item_name"] + "_SV"] = obj["set_value"].replace(
              /\./g,
              "_"
            );
          }
        } else {
          if (obj["value"] && obj["value"] != "N/A" && obj["value"] != "") {
            //debugger;
            res3[obj["item_name"]] = obj["value"].replace(/\./g, "_");
            res2 = {
              columns: obj["value"].replace(/\./g, "_"),
              tables: obj["table_name"].replace(/\./g, "_"),
            };
            tempArr.push(res2);
          }
        }
      });
      res["item"] = "";
      // console.log("res:", JSON.stringify(res));
      this.additional_tags_data = tempArr;
      // console.log("additional_tags_data:", JSON.stringify(this.additional_tags_data));
      this.data_tags = res;
      // console.log("data_tags:", JSON.stringify(this.data_tags));
      this.data_tags2 = res3;
      // console.log("data_tags2:", JSON.stringify(this.data_tags2));
    },
    async getPagesCount() {
      const spinning_hiroty_page_count = await this._callProcedure(
        "mes_sel_meyn110_select_spinning_mnhistory",
        [this.dt_to, this.dt_from]
      );
      this.full_limit = spinning_hiroty_page_count[0]["page_count"];
      if (this.average_by != "min") {
        this.limit = spinning_hiroty_page_count[0]["page_count"];
      }
      //console.log(spinning_hiroty_page_count)
      if (spinning_hiroty_page_count[0]["page_count"] > 0) {
        this.page_length = Math.floor(
          spinning_hiroty_page_count[0]["page_count"] / this.limit
        );
      }
    },
    async getDataDynamicTables(tables, columns, date_from_scada, date_to_scada ) {
      const spinning_hiroty_data_2 = await this._callProcedure(
        "mes_sel_meyn110_select_spinning_mnhistory3",
        [
          0,
          this.full_limit,
          columns,
          tables,
          this.selected_position.charAt(this.selected_position.length - 1),
          date_from_scada,
          date_to_scada,
        ]
      );
      this.spinning_data.push(spinning_hiroty_data_2);
    },
    async getData() {
      // console.log("===> getData");
      this.spinning_data = [];
      //this to get the tables name
      let tables_name = [
        ...new Set(this.additional_tags_data.map((item) => item.tables)),
      ];
      //tables_name.push("POP_SCADA_TAG_UPDATE");
      //END-this to get the tables name

      //this part is for the SCADA data only
      // console.log("data_tags:", JSON.stringify(this.data_tags))
      const tagStr = Object.values(this.data_tags).filter(item => item).join(",");
      // console.log("tagStr:", tagStr)
      const spinning_history_data = await this._callProcedure(
        "mes_sel_meyn110_select_spinning_mnhistory2",
        [0, this.full_limit, tagStr, this.dt_to, this.dt_from]
      );
      // console.log("spinning_history_data:", spinning_history_data)
      //END-this part is for the SCADA data only

      //this is to take the columns names
      let date_from_scada = spinning_history_data[this.limit - 1].crt_dt;
      let date_to_scada = spinning_history_data[0].crt_dt;
      let query_obj = {};
      tables_name.forEach((e) => {
        let _str = "";
        this.additional_tags_data.forEach((x) => {
          if (x.tables == e) {
            if (_str != "") {
              _str = _str + "," + x.columns;
            } else {
              _str = x.columns;
            }
          }
        });
        query_obj[e] = _str;
      });
      //END-this is to take the columns names

      //this is for calling the procedure depends on tables
      let promises = tables_name.map(async (e) => {
        if (e != "POP_SCADA_TAG_UPDATE") {
          await this.getDataDynamicTables(
            e,
            query_obj[e],
            date_from_scada,
            date_to_scada
          );
        }
      });
      await Promise.all(promises);
      //END-this is for calling the procedure depends on tables

      //this part merge the SCADA data and other tables data
      this.spinning_data.push(spinning_history_data);
      let _tempArray = [];
      if (this.spinning_data.length > 0) {
        this.spinning_data.map((e) => {
          e.forEach((x) => {
            let newarray = e.filter((date) => date.crt_dt == x.crt_dt);
            if (newarray.length > 1) {
              _tempArray.push(newarray[1]);
            } else {
              _tempArray.push(x);
            }
          });
        });
      }

      let spinning_data_array = [];
      spinning_data_array.push(this.data[0]);
      _tempArray = _.sortBy(_tempArray, "crt_dt").reverse();
      _tempArray.forEach((e) => {
        let data_tag = JSON.parse(JSON.stringify(this.data_tags2));
        for (const key in data_tag) {
          if (data_tag.hasOwnProperty.call(data_tag, key)) {
            const x = data_tag[key];
            if (e.hasOwnProperty(x)) {
              if (e[x] != null) {
                if (typeof e[x] == "string") {
                  data_tag[key] = parseFloat(e[x].replace(/["']/g, ""));
                } else {
                  data_tag[key] = e[x];
                }
              } else {
                data_tag[key] = "";
              }

              data_tag["item"] = e.crt_dt;
            }
          }
        }
        spinning_data_array.push(data_tag);
      });
      //END-this part merge the SCADA data and other tables data

      //this part creating a new final data array for the grid
      const uniqueDate = [
        ...new Set(spinning_data_array.map((item) => item.item)),
      ];
      uniqueDate.splice(0, 1);
      let finalArray = [];
      finalArray.push(this.data[0]);
      uniqueDate.forEach((e) => {
        let data_tag_final = JSON.parse(JSON.stringify(this.data_tags2));

        spinning_data_array.forEach((x) => {
          if (x.item == e) {
            for (const key in data_tag_final) {
              if (data_tag_final.hasOwnProperty.call(data_tag_final, key)) {
                if (typeof x[key] != "string") {
                  data_tag_final[key] = x[key];
                }
              }
            }
          }
        });
        data_tag_final["item"] = e;
        finalArray.push(data_tag_final);
      });

      if (this.average_by != "min") {
        let timeArray = [];
        let fisrtRowObj = {};
        let timelimit = 8;
        switch (this.average_by) {
          case "hour":
            timelimit = 10;
            break;
          case "day":
            timelimit = 8;
            break;
          case "month":
            timelimit = 6;
            break;
          default:
            break;
        }

        for (let index = 0; index < finalArray.length; index++) {
          const e = finalArray[index];
          fisrtRowObj = finalArray[0];
          for (const key in e) {
            if (e.hasOwnProperty.call(e, key)) {
              const _e = e[key];
              if (key != "item" && index != 0) {
                if (typeof _e == "string") {
                  e[key] = "-";
                }
              }
            }
          }
          if (index > 0) {
            let dateFormat = e["item"];
            timeArray.push(dateFormat.substring(0, timelimit));
          }
        }
        for (let i = finalArray.length - 1; i > 0; i--) {
          let e = finalArray[i];
          for (const key in e) {
            if (Object.hasOwnProperty.call(e, key)) {
              const _e = e[key];
              if (i - 1 >= 0) {
                if (
                  _e != "-" &&
                  _e != "" &&
                  _e != 0 &&
                  (finalArray[i - 1][key] == "-" ||
                    finalArray[i - 1][key] == "" ||
                    finalArray[i - 1][key] == 0)
                ) {
                  //   check=true;

                  finalArray[i - 1][key] = finalArray[i][key];
                }
              }
            }
          }
        }
        const uniqueDateArr = [...new Set(timeArray)];

        let temp_arr = [];
        uniqueDateArr.forEach((e) => {
          temp_arr.push({
            date: e,
            value: finalArray.filter(
              (p) => p["item"].substring(0, timelimit) == e
            ),
          });
        });

        let tmp_obj = {};
        let final_array_of_average = [];
        final_array_of_average.push(fisrtRowObj);

        temp_arr.forEach((e) => {
          if (this.selected_line === "#1") {
            tmp_obj = {
              item: "",
              ETRTemp_Zone1: "DSD_RS485_1TIC_2111PV",
              ETRTemp_Zone1_SV: "DSD_RS485_1TIC_2111SV",
              ETRTemp_Zone1_GV: "",
              ETRTemp_Zone2: "DSD_RS485_1TIC_2112PV",
              ETRTemp_Zone2_SV: "DSD_RS485_1TIC_2112SV",
              ETRTemp_Zone2_GV: "",
              ETRTemp_Zone3: "DSD_RS485_1TIC_2113PV",
              ETRTemp_Zone3_SV: "DSD_RS485_1TIC_2113SV",
              ETRTemp_Zone3_GV: "",
              ETRTemp_Zone4: "DSD_RS485_1TIC_2114PV",
              ETRTemp_Zone4_SV: "DSD_RS485_1TIC_2114SV",
              ETRTemp_Zone4_GV: "",
              ETRTemp_Zone5: "DSD_RS485_1TIC_2115PV",
              ETRTemp_Zone5_SV: "DSD_RS485_1TIC_2115SV",
              ETRTemp_Zone5_GV: "",
              ETRTemp_Zone6: "DSD_RS485_1TIC_2116PV",
              ETRTemp_Zone6_SV: "DSD_RS485_1TIC_2116SV",
              ETRTemp_Zone6_GV: "",
              ETRHeadPres: "DSD_RS485_1PIC_2110PV",
              ETRHeadPres_SV: "DSD_RS485_1PIC_2110SV",
              ETRHeadPres_GV: "",
              ETRHeadTemp: "DSD_1_TPT_2110T",
              SpinBlockTemp: "DSD_RS485_1TIC_2211PV",
              SpinBlockTemp_SV: "DSD_RS485_1TIC_2211SV",
              SpinBlockTemp_GV: "",
              GPHeaterTemp_1: "DSD_RS485_1TIC_2212aPV",
              GPHeaterTemp_1_SV: "DSD_RS485_1TIC_2212aSV",
              GPHeaterTemp_1_GV: "",
              GPHeaterTemp_2: "DSD_RS485_1TIC_2212bPV",
              GPHeaterTemp_2_SV: "DSD_RS485_1TIC_2212bSV",
              GPHeaterTemp_2_GV: "",
              GPHeaterTemp_3: "",
              GPInPres: "DSD_1_TPT_2210P",
              GPInTemp: "DSD_1_TPT_2210T",
              GPOutPres: "DSD_1_TPT_2211P",
              GPOutTemp: "DSD_1_TPT_2211T",
              HoodTemp_1: "DSD_RS485_1TIC_2311PV",
              HoodTemp_1_SV: "DSD_RS485_1TIC_2311SV",
              HoodTemp_1_GV: "",
              HoodTemp_2: "DSD_RS485_1TIC_2312PV",
              HoodTemp_2_SV: "DSD_RS485_1TIC_2312SV",
              HoodTemp_2_GV: "",
              HoodTemp_3: "DSD_RS485_1TIC_2313PV",
              HoodTemp_3_SV: "DSD_RS485_1TIC_2313SV",
              HoodTemp_3_GV: "",
              HoodTemp_4: "DSD_RS485_1TIC_2314PV",
              HoodTemp_4_SV: "DSD_RS485_1TIC_2314SV",
              HoodTemp_4_GV: "",
              HoodTemp_5: "",
              HoodTemp_6: "",
              QuenchAirPress: "DSD_RS485_PIC_2310PV",
              QuenchAirPress_SV: "DSD_RS485_PIC_2310SV",
              QuenchAirPress_GV: "",
              QuenchAirTemp: "DSD_1_TE_2310T",
              QuenchAirLevel_1: "DSD_1_DPT_2311P",
              QuenchAirLevel_2: "DSD_1_DPT_2312P",
              QuenchAirLevel_3: "DSD_1_DPT_2313P",
              QuenchAirLevel_4: "DSD_1_DPT_2314P",
              QuenchAirLevel_5: "",
              QuenchAirLevel_6: "",
              // GPRPM_1: "",
              // GPRPM_2: "",
              // GPRPM_3: "",
              // OilRollRPM_1: "",
              // OilRollRPM_2: "",
              // OilRollRPM_3: "",
              GRSpeed_TGR: "",
              GRSpeed_GR1: "",
              GRSpeed_GR2: "",
              GRSpeed_GR3: "",
              GRSpeed_GR4: "",
              GRSpeed_GR5: "",
              WinderSpeed_WD: "",
              GRTemp_GR1: "",
              GRTemp_GR2: "",
              GRTemp_GR3: "",
              GRTemp_GR4: "",
              GRTemp_GR5: "",
              GRTemp_GL1: "",
              GRTemp_GL2: "",
              GRTemp_GL3: "",
              GRTemp_GL4: "",
              GRTemp_GL5: "",
              THROUGHPUT: "",
              //Tensionvalue_TD: "",
              //Doffingtime_Set: "",
            };
          } else {
            tmp_obj = {
              item: "",
              ETRTemp_Zone1: "DSD_RS485_2_TIC_2111PV",
              ETRTemp_Zone1_SV: "DSD_RS485_2_TIC_2111SV",
              ETRTemp_Zone1_GV: "",
              ETRTemp_Zone2: "DSD_RS485_2_TIC_2112PV",
              ETRTemp_Zone2_SV: "DSD_RS485_2_TIC_2112SV",
              ETRTemp_Zone2_GV: "",
              ETRTemp_Zone3: "DSD_RS485_2_TIC_2113PV",
              ETRTemp_Zone3_SV: "DSD_RS485_2_TIC_2113SV",
              ETRTemp_Zone3_GV: "",
              ETRTemp_Zone4: "DSD_RS485_2_TIC_2114PV",
              ETRTemp_Zone4_SV: "DSD_RS485_2_TIC_2114SV",
              ETRTemp_Zone4_GV: "",
              ETRTemp_Zone5: "DSD_RS485_2_TIC_2115PV",
              ETRTemp_Zone5_SV: "DSD_RS485_2_TIC_2115SV",
              ETRTemp_Zone5_GV: "",
              ETRTemp_Zone6: "DSD_RS485_2_TIC_2116PV",
              ETRTemp_Zone6_SV: "DSD_RS485_2_TIC_2116SV",
              ETRTemp_Zone6_GV: "",
              ETRHeadPres: "DSD_RS485_1PIC_2110PV",
              ETRHeadPres_SV: "DSD_RS485_1PIC_2110SV",
              ETRHeadPres_GV: "",
              ETRHeadTemp: "DSD_2_TPT_2110T",
              SpinBlockTemp: "DSD_RS485_2_TIC_2211PV",
              SpinBlockTemp_SV: "DSD_RS485_2_TIC_2211SV",
              SpinBlockTemp_GV: "",
              GPHeaterTemp_1: "DSD_RS485_2_TIC_2212aPV",
              GPHeaterTemp_1_SV: "DSD_RS485_2_TIC_2212aSV",
              GPHeaterTemp_1_GV: "",
              GPHeaterTemp_2: "DSD_RS485_2_TIC_2212bPV",
              GPHeaterTemp_2_SV: "DSD_RS485_2_TIC_2212bSV",
              GPHeaterTemp_2_GV: "",
              GPHeaterTemp_3: "",
              GPInPres: "DSD_2_TPT_2210P",
              GPInTemp: "DSD_2_TPT_2210T",
              GPOutPres: "DSD_2_TPT_2211P",
              GPOutTemp: "DSD_2_TPT_2211T",
              HoodTemp_1: "DSD_RS485_2_TIC_2311PV",
              HoodTemp_1_SV: "DSD_RS485_2_TIC_2311SV",
              HoodTemp_1_GV: "",
              HoodTemp_2: "DSD_RS485_2_TIC_2312PV",
              HoodTemp_2_SV: "DSD_RS485_2_TIC_2312SV",
              HoodTemp_2_GV: "",
              HoodTemp_3: "DSD_RS485_2_TIC_2313PV",
              HoodTemp_3_SV: "DSD_RS485_2_TIC_2313SV",
              HoodTemp_3_GV: "",
              HoodTemp_4: "DSD_RS485_2_TIC_2314PV",
              HoodTemp_4_SV: "DSD_RS485_2_TIC_2314SV",
              HoodTemp_4_GV: "",
              HoodTemp_5: "",
              HoodTemp_6: "",
              QuenchAirPress: "DSD_RS485_PIC_2310PV",
              QuenchAirPress_SV: "DSD_RS485_PIC_2310SV",
              QuenchAirPress_GV: "",
              QuenchAirTemp: "DSD_2_TE_2310T",
              QuenchAirLevel_1: "DSD_2_DPT_2311P",
              QuenchAirLevel_2: "DSD_2_DPT_2312P",
              QuenchAirLevel_3: "DSD_2_DPT_2313P",
              QuenchAirLevel_4: "DSD_2_DPT_2314P",
              QuenchAirLevel_5: "",
              QuenchAirLevel_6: "",
              // GPRPM_1: "",
              // GPRPM_2: "",
              // GPRPM_3: "",
              // OilRollRPM_1: "",
              // OilRollRPM_2: "",
              // OilRollRPM_3: "",
              GRSpeed_TGR: "",
              GRSpeed_GR1: "",
              GRSpeed_GR2: "",
              GRSpeed_GR3: "",
              GRSpeed_GR4: "",
              GRSpeed_GR5: "",
              WinderSpeed_WD: "",
              GRTemp_GR1: "",
              GRTemp_GR2: "",
              GRTemp_GR3: "",
              GRTemp_GR4: "",
              GRTemp_GR5: "",
              GRTemp_GL1: "",
              GRTemp_GL2: "",
              GRTemp_GL3: "",
              GRTemp_GL4: "",
              GRTemp_GL5: "",
              THROUGHPUT: "",
              // Tensionvalue_TD: "",
              // Doffingtime_Set: "",
            };
          }
          tmp_obj["item"] = this.dateFormatFunc(e.date, this.average_by);
          for (const key in tmp_obj) {
            if (Object.hasOwnProperty.call(tmp_obj, key)) {
              if (key != "item") {
                e.value.forEach((_e) => {
                  if (_e[key] == "" || _e[key] == "-") {
                    _e[key] = 0;
                  }
                });
                let avg =
                  e.value.reduce((r, c) => r + c[key], 0) / e.value.length;
                tmp_obj[key] = this._formatNumber(avg, 1);
              }
            }
          }

          final_array_of_average.push(tmp_obj);
        });
        //console.log(final_array_of_average)
        final_array_of_average.forEach((e, i) => {
          if (i > 0) {
            for (const key in e) {
              if (Object.hasOwnProperty.call(e, key)) {
                if (key != "item") {
                  if (key.includes("_SV")) {
                    let actualValueKey = key.slice(0, key.length - 3);
                    e[actualValueKey + "_GV"] = parseFloat(
                      this._formatNumber(
                        parseFloat(e[key]) - parseFloat(e[actualValueKey]),
                        1
                      )
                    );
                  }
                }
              }
            }
          }
        });

        this.$refs.grdSpHistory.setDataSource(final_array_of_average);
        // this.$refs.grdSpHistory.rowCount(this.$refs.grdSpHistory.getData().length-1)
      } else {
        for (let index = 0; index < finalArray.length; index++) {
          const e = finalArray[index];
          if (index > 0) {
            let dateFormat = e["item"];
            let year = dateFormat.substring(0, 4);
            let month = dateFormat.substring(4, 6);
            let day = dateFormat.substring(6, 8);
            let hour = dateFormat.substring(8, 10);
            let min = dateFormat.substring(10, 12);
            let date = year + "-" + month + "-" + day + " " + hour + ":" + min;
            e["item"] = date;

            for (const key in e) {
              if (Object.hasOwnProperty.call(e, key)) {
                if (key != "item") {
                  if (key.includes("_SV")) {
                    let actualValueKey = key.slice(0, key.length - 3);
                    e[actualValueKey + "_GV"] = parseFloat(
                      this._formatNumber(e[key] - e[actualValueKey], 1)
                    );
                  }
                }
              }
            }
          }
          for (const key in e) {
            if (e.hasOwnProperty.call(e, key)) {
              const _e = e[key];
              if (key != "item" && index != 0) {
                if (typeof _e == "string") {
                  e[key] = "-";
                }
              }
            }
          }
        }

        //END-this part creating a new final data array for the grid
        // console.log("finalArray:", finalArray)
        for (let i = finalArray.length - 1; i > 0; i--) {
          let e = finalArray[i];
          for (const key in e) {
            if (Object.hasOwnProperty.call(e, key)) {
              const _e = e[key];
              if (i - 1 >= 0) {
                if (
                  _e != "-" &&
                  _e != "" &&
                  (finalArray[i - 1][key] == "-" ||
                    finalArray[i - 1][key] == "")
                ) {
                  //   check=true;

                  finalArray[i - 1][key] = finalArray[i][key].toString();
                }
              }
            }
          }
        }
        this.$refs.grdSpHistory.setDataSource(finalArray);
        // this.$refs.grdSpHistory.rowCount(this.$refs.grdSpHistory.getData().length-1)
      }
    },
    cellClassName(row, columnfield, value, rowdata) {
      //console.log(columnfield)

      if (
        typeof value == "string" &&
        (value != "" || value != "-") &&
        parseInt(value) > 0
      ) {
        return "refill";
      }
      if (columnfield.includes("_SV")) {
        return "cellSet";
      } else if (columnfield.includes("_GV")) {
        return "cellGap";
      }

      return this.cellClassStatus(rowdata);
    },
    dateFormatFunc(dateFormat, type) {
      let year = "";
      let month = "";
      let day = "";
      let hour = "";
      let date = "";
      let min = "";
      switch (type) {
        case "min":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          day = dateFormat.substring(6, 8);
          hour = dateFormat.substring(8, 10);
          min = dateFormat.substring(10, 12);
          date = year + "-" + month + "-" + day + " " + hour + ":" + min;
          break;
        case "hour":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          day = dateFormat.substring(6, 8);
          hour = dateFormat.substring(8, 10);
          date = year + "-" + month + "-" + day + " " + hour + ":00";
          break;
        case "day":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          day = dateFormat.substring(6, 8);
          date = year + "-" + month + "-" + day;
          break;
        case "month":
          year = dateFormat.substring(0, 4);
          month = dateFormat.substring(4, 6);
          date = year + "-" + month;
          break;
        default:
          // console.log("sadsadsa")
          break;
      }
      return date;
    },
    async onSearch() {
      this.page = 1;
      let loading = this.$refs.grdSpHistory.getControl();
      loading.showloadelement();

      await this.getPagesCount();
      await this.getData();
      loading.hideloadelement();
    },
    addPeriod() {
      this.date_to = moment(this.date_to).add(parseInt(this.period), "hours").toDate();
    },
    minusPeriod() {
      this.date_to = moment(this.date_to).subtract(parseInt(this.period), "hours").toDate();
    },
    changedFromDate(obj) {
      // console.log("a", obj);
      let date_from = "";
      if (obj.value == undefined) {
        date_from = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_from = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.dt_from = date_from;
    },
    changedToDate(obj) {
      //console.log("b", obj);
      let date_to = "";
      if (obj.value == undefined) {
        date_to = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        date_to = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.dt_to = date_to;
    },
    changedStandardTime(obj) {
      let standardtime = "";
      if (obj.value == undefined) {
        standardtime = moment(obj).format("YYYYMMDDHHmmss");
      } else {
        standardtime = moment(obj.value).format("YYYYMMDDHHmmss");
      }
      this.st_time = standardtime;
    },
    setDate() {
      this.changedFromDate(this.standard_time);
      this.date_to = moment(this.standard_time).subtract(parseInt(this.period), "hours").toDate();
      this.changedToDate(this.date_to);
      this.date_from = moment(this.standard_time).subtract(0, "hours").toDate();
    },
    fisrtRow() {
      this.$refs.grdSpHistory.setDataSource(this.data);
      this.$refs.grdSpHistory.rowCount(0);
    }
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>

<style>
.cellSet {
  color: blue !important;
}

.cellGap {
  color: red !important;
}

.refill {
  color: #006400 !important;
}
</style>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
