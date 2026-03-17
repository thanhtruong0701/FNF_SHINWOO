<template>
  <div>
    <GwGridLayout dense align="start" justify="space-between" @callBackHeight="parentLayoutHeight = $event">
      <GwFlexBox colspan="2" justify="space-between">        
        <v-sheet class="mr-1" width="45%">
          <BaseSelect
            item-value="CODE"
            item-text="NAME"
            :label="$t('value')"
            :lstData="lstFactory"
            v-model="selectedFactory"            
          />
        </v-sheet>
        <v-sheet width="45%">
          <BaseSelect
            :label="$t('average_by')"
            v-model="average_by"
            :lstData="average_by_list"
            item-text="NAME"
            item-value="CODE"
          />
        </v-sheet>
      </GwFlexBox>

      <!-- <GwFlexBox colspan="2" justify="space-between">
        <v-sheet class="mr-1" width="30%">
          <BaseCheckbox
            :label="$t('Actual')"
            true-value="Y"
            false-value="N"
            v-model="actualYn"
          />
        </v-sheet>
        <v-sheet class="mr-1" width="30%">
          <BaseCheckbox
            :label="$t('Set')"
            true-value="Y"
            false-value="N"
            v-model="setYn"
          />
        </v-sheet>
        <v-sheet width="30%">
          <BaseCheckbox
            :label="$t('Gap')"
            true-value="Y"
            false-value="N"
            v-model="gapYn"
          />
        </v-sheet>
      </GwFlexBox> -->

      <GwFlexBox colspan="3">
        <span class="mr-2">{{ $t("standard_time") }}</span>
        <DxDateBox
          dense
          type="datetime"
          display-format="MM/dd/yyyy HH:mm"
          v-model="standard_time"
          :label="$t('standard_time')"
          :placeholder="$t('standard_time')"
          :hint="$t('standard_time')"
          @valueChanged="changedStandardTime"
          class="pr-2"
        />
      </GwFlexBox>

      <BaseSelect
        colspan="1"
        :label="$t('period')"
        v-model="period"
        :lstData="period_list"
        item-text="NAME"
        item-value="CODE"
      />

      <GwFlexBox colspan="3" justify="space-between">
        <v-sheet>
          <BaseButton
            btn_type="icon"
            icon_type="skip_prev"
            @onclick="minusPeriod"
          />
        </v-sheet>
        <v-sheet width="40%">
          <DxDateBox
            dense
            type="datetime"
            display-format="MM/dd/yyyy HH:mm"
            v-model="date_to"
            :label="$t('date_to')"
            :placeholder="$t('date_to')"
            :hint="$t('date_to')"
            @valueChanged="changedToDate"
            class=""
          />
        </v-sheet>
        <v-sheet width="40%">
          <DxDateBox
            dense
            type="datetime"
            display-format="MM/dd/yyyy HH:mm"
            v-model="date_from"
            :label="$t('date_from')"
            :placeholder="$t('date_from')"
            :hint="$t('date_from')"
            @valueChanged="changedFromDate"
            class=""
          />
        </v-sheet>
        <v-sheet>
          <BaseButton
            btn_type="icon"
            icon_type="skip_next"
            @onclick="addPeriod"
          />
        </v-sheet>
      </GwFlexBox>

      <BaseButton
        colspan="1"
        btn_type="icon"
        icon_type="search"
        :btn_text="$t('search')"
        :disabled="false"
        @onclick="onSearch"
      />

      <BaseGridView
        colspan="12"
        ref="gridCtdHistory"        
        :header="selectedFactory === 1 ? grdHeader : grdHeader2"
        sel_procedure=""
        :multiselect="true"
        :headertype="1"
        :filter_paras="[]"
        :height="gridHeight"        
        @cellDblClick="onDblClickCell"
      />

      <!-- <v-pagination
        colspan="12"
        v-if="average_by == 'min'"
        v-model="page"
        class="my-4"
        :length="page_length"
      /> -->
    </GwGridLayout>
    <ChartDialog ref="refChart" :data_tags="dataTags" :uom_tags="uomTags" :tag="tag" :time="time" :title="title" @onReport="onReport" />
  </div>
</template>

<script>
import moment from "moment";
export default {
  layout: "default",
  middleware: "user",

  components: {
    ChartDialog: () => import("@/components/dialog/ChartDialog_meyn140"),
  },

  data: () => ({
    parentLayoutHeight: 0,
    data: [
      {
        item: "Unit",
        "CTD_1_TE_1254": "℃",
        "CTD_RS485_1TIC_1252PV": "℃",
        "CTD_RS485_1BL_1200AHZ": "Hz",
        "CTD_RS485_1BL_1200BHZ": "Hz",
        "CTD_1_RF_1120RPM": "rpm",
        "CTD_RS485_1RF_1120SV": "Hz",
        "CTD_1_RF_1200RPM": "rpm",
        "CTD_RS485_1RF_1200SV": "Hz",

        "CTD_RS485_1LIC_1352PV": "%",
        "CTD_RS485_1FIC_1321PV": "Nm³/min",
        "CTD_1_TE_1360": "℃",
        "CTD_RS485_1TIC_1352MV": "MV",
        "CTD_RS485_1TIC_1352PV": "℃ (PV)",
        "CTD_RS485_1BL_1300AHZ": "Hz",
        "CTD_RS485_1BL_1300BHZ": "Hz",
        "CTD_1_RF_1300RPM": "rpm",
        "CTD_RS485_1RF_1300SV": "Hz",
        "CTD_1_1M_1300RPM": "rpm",

        "CTD_RS485_1LIC_1552PV": "%",
        "CTD_RS485_FQC1541PV": "Nm³/min",
        "CTD_RS485_1TIC_1542PV": "℃",
        "CTD_1_RF_1500RPM": "rpm",

        "CTD_RS485_1BL_1600AHZ": "Hz",
        "CTD_RS485_1BL_1600BHZ": "Hz",
        "CTD_1_RF_1610RPM": "rpm",

        "CTD_1_QIT_1701": "ppm",
        "CTD_1_QIT_1702": "ppm",
        "CTD_RS485_1TIC_1726PV": "℃",
        "CTD_RS485_1BL_1701AHZ": "Hz",
        "CTD_RS485_1BL_1701BHZ": "Hz",

        "CTD_RS485_1TIC_1877PV": "℃",
        "CTD_RS485_1TIC_1876PV": "℃",
        "CTD_1_QIT_1871": "℃",

        "CTD_RS485_1BL_1400AHZ": "Hz",
        "CTD_RS485_1BL_1400BHZ": "Hz",
        "CTD_RS485_1TIC_1462SV": "SV ℃",
        "CTD_RS485_1TIC_1462PV": "PV ℃"
      },
    ],
    data_tags: {
      "CTD_1_TE_1254": "CTD_1_TE_1254",
      "CTD_RS485_1TIC_1252PV": "CTD_RS485_1TIC_1252PV",
      "CTD_RS485_1BL_1200AHZ": "CTD_RS485_1BL_1200AHZ",
      "CTD_RS485_1BL_1200BHZ": "CTD_RS485_1BL_1200BHZ",
      "CTD_1_RF_1120RPM": "CTD_1_RF_1120RPM",
      "CTD_RS485_1RF_1120SV": "CTD_RS485_1RF_1120SV",
      "CTD_1_RF_1200RPM": "CTD_1_RF_1200RPM",
      "CTD_RS485_1RF_1200SV": "CTD_RS485_1RF_1200SV",

      "CTD_RS485_1LIC_1352PV": "CTD_RS485_1LIC_1352PV",
      "CTD_RS485_1FIC_1321PV": "CTD_RS485_1FIC_1321PV",
      "CTD_1_TE_1360": "CTD_1_TE_1360",
      "CTD_RS485_1TIC_1352MV": "CTD_RS485_1TIC_1352MV",
      "CTD_RS485_1TIC_1352PV": "CTD_RS485_1TIC_1352PV",
      "CTD_RS485_1BL_1300AHZ": "CTD_RS485_1BL_1300AHZ",
      "CTD_RS485_1BL_1300BHZ": "CTD_RS485_1BL_1300BHZ",
      "CTD_1_RF_1300RPM": "CTD_1_RF_1300RPM",
      "CTD_RS485_1RF_1300SV": "CTD_RS485_1RF_1300SV",
      "CTD_1_1M_1300RPM": "CTD_1_1M_1300RPM",

      "CTD_RS485_1LIC_1552PV": "CTD_RS485_1LIC_1552PV",
      "CTD_RS485_FQC1541PV": "CTD_RS485_FQC1541PV",
      "CTD_RS485_1TIC_1542PV": "CTD_RS485_1TIC_1542PV",
      "CTD_1_RF_1500RPM": "CTD_1_RF_1500RPM",

      "CTD_RS485_1BL_1600AHZ": "CTD_RS485_1BL_1600AHZ",
      "CTD_RS485_1BL_1600BHZ": "CTD_RS485_1BL_1600BHZ",
      "CTD_1_RF_1610RPM": "CTD_1_RF_1610RPM",

      "CTD_1_QIT_1701": "CTD_1_QIT_1701",
      "CTD_1_QIT_1702": "CTD_1_QIT_1702",
      "CTD_RS485_1TIC_1726PV": "CTD_RS485_1TIC_1726PV",
      "CTD_RS485_1BL_1701AHZ": "CTD_RS485_1BL_1701AHZ",
      "CTD_RS485_1BL_1701BHZ": "CTD_RS485_1BL_1701BHZ",

      "CTD_RS485_1TIC_1877PV": "CTD_RS485_1TIC_1877PV",
      "CTD_RS485_1TIC_1876PV": "CTD_RS485_1TIC_1876PV",
      "CTD_1_QIT_1871": "CTD_1_QIT_1871",

      "CTD_RS485_1BL_1400AHZ": "CTD_RS485_1BL_1400AHZ",
      "CTD_RS485_1BL_1400BHZ": "CTD_RS485_1BL_1400BHZ",
      "CTD_RS485_1TIC_1462SV": "CTD_RS485_1TIC_1462SV",
      "CTD_RS485_1TIC_1462PV": "CTD_RS485_1TIC_1462PV"
    },
    data2: [
      {
        item: "Unit",
        "CTD_2_TE_1254": "℃",
        "CTD_2RS485_2TIC_1252PV": "℃",
        "CTD_2RS485_2BL_1200AHZ": "Hz",
        "CTD_2RS485_2BL_1200BHZ": "Hz",
        "CTD_2_RF_1120RPM": "rpm",
        "CTD_2RS485_2RF_1120SV": "Hz",
        "CTD_2_RF_1200RPM": "rpm",
        "CTD_2RS485_2RF_1200SV": "Hz",

        "CTD_2RS485_2LIC_1352PV": "%",
        "CTD_2RS485_2FIC_1321PV": "Nm³/min",
        "CTD_2_TE_1360": "℃",
        "CTD_2RS485_2TIC_1352MV": "MV",
        "CTD_2RS485_2TIC_1352PV": "℃ (PV)",
        "CTD_2RS485_2BL_1300AHZ": "Hz",
        "CTD_2RS485_2BL_1300BHZ": "Hz",
        "CTD_2_RF_1300RPM": "rpm",
        "CTD_2RS485_2RF_1300SV": "Hz",
        "CTD_2_2M_1300RPM": "rpm",

        "CTD_2RS485_2LIC_1552PV": "%",
        "CTD_2RS485_2FQC_1541PV": "Nm³/min",
        "CTD_2RS485_2TIC_1542PV": "℃",
        "CTD_2_RF_1500RPM": "rpm",

        "CTD_2RS485_2BL_1600AHZ": "Hz",
        "CTD_2RS485_2BL_1600BHZ": "Hz",
        "CTD_2_RF_1610RPM": "rpm",

        "CTD_2_QIT_1701": "ppm",
        "CTD_2_QIT_1702": "ppm",
        "CTD_2RS485_2TIC_1726PV": "℃",
        "CTD_2RS485_2BL_1701AHZ": "Hz",
        "CTD_2RS485_2BL_1701BHZ": "Hz",

        "CTD_2RS485_2TIC_1877PV": "℃",
        "CTD_2RS485_2TIC_1876PV": "℃",
        "CTD_2_QIT_1871": "℃",

        "CTD_2RS485_2BL_1400AHZ": "Hz",
        "CTD_2RS485_2BL_1400BHZ": "Hz",
        "CTD_2RS4858_2TIC_1462SV": "SV ℃",
        "CTD_2RS485_2TIC_1462PV": "PV ℃"
      }
    ],
    data_tags2: {
      "CTD_2_TE_1254": "CTD_2_TE_1254",
      "CTD_2RS485_2TIC_1252PV": "CTD_2RS485_2TIC_1252PV",
      "CTD_2RS485_2BL_1200AHZ": "CTD_2RS485_2BL_1200AHZ",
      "CTD_2RS485_2BL_1200BHZ": "CTD_2RS485_2BL_1200BHZ",
      "CTD_2_RF_1120RPM": "CTD_2_RF_1120RPM",
      "CTD_2RS485_2RF_1120SV": "CTD_2RS485_2RF_1120SV",
      "CTD_2_RF_1200RPM": "CTD_2_RF_1200RPM",
      "CTD_2RS485_2RF_1200SV": "CTD_2RS485_2RF_1200SV",

      "CTD_2RS485_2LIC_1352PV": "CTD_2RS485_2LIC_1352PV",
      "CTD_2RS485_2FIC_1321PV": "CTD_2RS485_2FIC_1321PV",
      "CTD_2_TE_1360": "CTD_2_TE_1360",
      "CTD_2RS485_2TIC_1352MV": "CTD_2RS485_2TIC_1352MV",
      "CTD_2RS485_2TIC_1352PV": "CTD_2RS485_2TIC_1352PV",
      "CTD_2RS485_2BL_1300AHZ": "CTD_2RS485_2BL_1300AHZ",
      "CTD_2RS485_2BL_1300BHZ": "CTD_2RS485_2BL_1300BHZ",
      "CTD_2_RF_1300RPM": "CTD_2_RF_1300RPM",
      "CTD_2RS485_2RF_1300SV": "CTD_2RS485_2RF_1300SV",
      "CTD_2_2M_1300RPM": "CTD_2_2M_1300RPM",

      "CTD_2RS485_2LIC_1552PV": "CTD_2RS485_2LIC_1552PV",
      "CTD_2RS485_2FQC_1541PV": "CTD_2RS485_2FQC_1541PV",
      "CTD_2RS485_2TIC_1542PV": "CTD_2RS485_2TIC_1542PV",
      "CTD_2_RF_1500RPM": "CTD_2_RF_1500RPM",

      "CTD_2RS485_2BL_1600AHZ": "CTD_2RS485_2BL_1600AHZ",
      "CTD_2RS485_2BL_1600BHZ": "CTD_2RS485_2BL_1600BHZ",
      "CTD_2_RF_1610RPM": "CTD_2_RF_1610RPM",

      "CTD_2_QIT_1701": "CTD_2_QIT_1701",
      "CTD_2_QIT_1702": "CTD_2_QIT_1702",
      "CTD_2RS485_2TIC_1726PV": "CTD_2RS485_2TIC_1726PV",
      "CTD_2RS485_2BL_1701AHZ": "CTD_2RS485_2BL_1701AHZ",
      "CTD_2RS485_2BL_1701BHZ": "CTD_2RS485_2BL_1701BHZ",

      "CTD_2RS485_2TIC_1877PV": "CTD_2RS485_2TIC_1877PV",
      "CTD_2RS485_2TIC_1876PV": "CTD_2RS485_2TIC_1876PV",
      "CTD_2_QIT_1871": "CTD_2_QIT_1871",

      "CTD_2RS485_2BL_1400AHZ": "CTD_2RS485_2BL_1400AHZ",
      "CTD_2RS485_2BL_1400BHZ": "CTD_2RS485_2BL_1400BHZ",
      "CTD_2RS4858_2TIC_1462SV": "CTD_2RS4858_2TIC_1462SV",
      "CTD_2RS485_2TIC_1462PV": "CTD_2RS485_2TIC_1462PV"
    },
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
    line_list: [{ CODE: "#1", NAME: "#1" }],
    selected_position: "#11",
    selected_line: "#1",
    average_by_list: [
      { CODE: "min", NAME: "Min" },
      { CODE: "hour", NAME: "Hour" },
      { CODE: "day", NAME: "Day" },
      // {CODE:'week',VALUE:"Week"},
      { CODE: "month", NAME: "Month" },
    ],
    period_list: [
      { CODE: "1", NAME: "1 hour" },
      { CODE: "8", NAME: "8 hours" },
      { CODE: "24", NAME: "24 hours" },
      { CODE: "48", NAME: "48 hours" },
      { CODE: "72", NAME: "72 hours" },
      { CODE: "720", NAME: "30 days" },
    ],
    average_by: "min",
    scada_data: [],
    ctd_data: [],
    lstFactory: [
      { NAME: "Factory #1", CODE: 1 },
      { NAME: "Factory #2", CODE: 2 },
    ],
    selectedFactory: 1,
    /* grdHeader: [],
    grdHeader2: [] */
  }),

  created() {
    this.setDate();
    //this.getPosition();
    let reportjs = require("./js/meyn140.js");
    if(!!reportjs) {
      Object.assign(this, reportjs.default);
    }
    // this.createHeader();
  },

  mounted() {
    this.fisrtRow();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this._calculateHeight(this.parentLayoutHeight, 90)
    },
    grdHeader() {
      return [
        {
          field: "item",
          width: 150,
          title: this.$t("item"),
          alignment: "center",
          type: "text",
          pinned: true,
        },
        {
          field: "CTD_1_TE_1254",
          width: 100,
          title: this.$t("1TE-1254"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1TIC_1252PV",
          width: 100,
          title: this.$t("1TIC-1252"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1200AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1200BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_RF_1120RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },        
        {
          field: "CTD_RS485_1RF_1120SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_RF_1200RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1RF_1200SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_RS485_1LIC_1352PV",
          width: 100,
          title: this.$t("1LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1FIC_1321PV",
          width: 100,
          title: this.$t("1FIC-1321"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_TE_1360",
          width: 100,
          title: this.$t("1TE-1360"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1TIC_1352MV",
          width: 100,
          title: this.$t("1TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1TIC_1352PV",
          width: 100,
          title: this.$t("1TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1300AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1300BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_RF_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1RF_1300SV",
          width: 100,
          title: this.$t("P"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_1M_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1M-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_RS485_1LIC_1552PV",
          width: 100,
          title: this.$t("1LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "1T-1500",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_FQC1541PV",
          width: 100,
          title: this.$t("1FIA-1541"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1542PV",
          width: 100,
          title: this.$t("1TIC-1542"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "1EX-1510",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_RF_1500RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "1RF-1500",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_RS485_1BL_1600AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "1BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1600BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "1BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_RF_1610RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "1RF-1610",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_1_QIT_1701",
          width: 100,
          title: this.$t("1QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "O2",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_QIT_1702",
          width: 100,
          title: this.$t("1QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "CO",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1726PV",
          width: 100,
          title: this.$t("1TIC-1726"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "1EX-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1701AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "1BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1701BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "1BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_RS485_1TIC_1877PV",
          width: 100,
          title: this.$t("1TIC-1877"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "1T-1800A",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1876PV",
          width: 100,
          title: this.$t("1TIC-1876"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "1T-1800B",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_QIT_1871",
          width: 100,
          title: this.$t("1QIT-187"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "DEW POINT",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_RS485_1BL_1400AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "1BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1400BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "1BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1462SV",
          width: 100,
          title: this.$t("1TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1462PV",
          width: 100,
          title: this.$t("1TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
      ];
    },
    grdHeader2() {
      return [
        {
          field: "item",
          width: 150,
          title: this.$t("item"),
          alignment: "center",
          type: "text",
          pinned: true,
        },
        {
          field: "CTD_2_TE_1254",
          width: 100,
          title: this.$t("2TE-1254"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2TIC_1252PV",
          width: 100,
          title: this.$t("2TIC-1252"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1200AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1200BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_RF_1120RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },        
        {
          field: "CTD_2RS485_2RF_1120SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_RF_1200RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2RF_1200SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_2RS485_2LIC_1352PV",
          width: 100,
          title: this.$t("2LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2FIC_1321PV",
          width: 100,
          title: this.$t("2FIC-1321"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_TE_1360",
          width: 100,
          title: this.$t("2TE-1360"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2TIC_1352MV",
          width: 100,
          title: this.$t("2TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2TIC_1352PV",
          width: 100,
          title: this.$t("2TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1300AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1300BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_RF_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2RF_1300SV",
          width: 100,
          title: this.$t("P"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_2M_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2M-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_2RS485_2LIC_1552PV",
          width: 100,
          title: this.$t("2LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "2T-1500",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2FQC_1541PV",
          width: 100,
          title: this.$t("2FIA-1541"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1542PV",
          width: 100,
          title: this.$t("2TIC-1542"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "2EX-1510",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_RF_1500RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "2RF-1500",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2RS485_2BL_1600AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "2BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1600BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "2BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_RF_1610RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "2RF-1610",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2_QIT_1701",
          width: 100,
          title: this.$t("2QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "O2",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_QIT_1702",
          width: 100,
          title: this.$t("2QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "CO",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1726PV",
          width: 100,
          title: "2TIC-1726",
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "2EX-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1701AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "2BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1701BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "2BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2RS485_2TIC_1877PV",
          width: 100,
          title: this.$t("2TIC-1877"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "2T-1800A",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1876PV",
          width: 100,
          title: this.$t("2TIC-1876"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "2T-1800B",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_QIT_1871",
          width: 100,
          title: this.$t("2QIT-187"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "DEW POINT",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2RS485_2BL_1400AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "2BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1400BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "2BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS4858_2TIC_1462SV",
          width: 100,
          title: this.$t("2TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1462PV",
          width: 100,
          title: this.$t("2TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
      ];
    },
    dataTags() {
      const myDataTags = this.selectedFactory === 1 ? this.data_tags : this.data_tags2
      var result = [];
      const tags = Object.entries(myDataTags)
      tags.forEach(item => {
        result.push({
          id: item[0],
          name: item[1],
          table_name: "POP_SCADA_TAG_UPDATE"
        })
      })
      return result;
    },
    uomTags() {
      const myData = this.selectedFactory === 1 ? this.data : this.data2
      var result = [];
      const tags = Object.entries(_.omit(myData[0], "item"));
      tags.forEach(item => {
        result.push({
          id: item[0],
          uom: item[1]
        })
      })      
      return result;
    }    
  },

  watch: {
    page: async function () {
      this.getData();
    },
    selected_position: async function () {
      //this.getMachineTags();
    },
    /* gapYn: function () {
      let keysArr = [];
      for (const key in this.data[0]) {
        if (Object.hasOwnProperty.call(this.data[0], key)) {
          if (key.includes("_GV")) {
            keysArr.push(key);
          }
        }
      }
      this.$refs.gridCtdHistory.setColumnsHidden(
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

      this.$refs.gridCtdHistory.setColumnsHidden(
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

      this.$refs.gridCtdHistory.setColumnsHidden(
        keysArr,
        this.setYn == "Y" ? false : true
      );
    }, */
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
    async selectedFactory(val) {
      if(val) {
        await this.onSearch()
      }
    }
  },

  methods: {
    createHeader() {
      this.grdHeader = [
        {
          field: "item",
          width: 150,
          title: this.$t("item"),
          alignment: "center",
          type: "text",
          pinned: true,
        },
        {
          field: "CTD_1_TE_1254",
          width: 100,
          title: this.$("1TE-1254"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1TIC_1252PV",
          width: 100,
          title: this.$t("1TIC-1252"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1200AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1200BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_RF_1120RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },        
        {
          field: "CTD_RS485_1RF_1120SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_RF_1200RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1RF_1200SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "1RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_RS485_1LIC_1352PV",
          width: 100,
          title: this.$t("1LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1FIC_1321PV",
          width: 100,
          title: this.$t("1FIC-1321"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_TE_1360",
          width: 100,
          title: this.$t("1TE-1360"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1TIC_1352MV",
          width: 100,
          title: this.$t("1TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1TIC_1352PV",
          width: 100,
          title: this.$t("1TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1300AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1BL_1300BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_RF_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_RS485_1RF_1300SV",
          width: 100,
          title: this.$t("P"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_1_1M_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "1M-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_RS485_1LIC_1552PV",
          width: 100,
          title: this.$t("1LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "1T-1500",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_FQC1541PV",
          width: 100,
          title: this.$t("1FIA-1541"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1542PV",
          width: 100,
          title: this.$t("1TIC-1542"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "1EX-1510",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_RF_1500RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "1RF-1500",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_RS485_1BL_1600AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "1BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1600BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "1BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_RF_1610RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "1RF-1610",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_1_QIT_1701",
          width: 100,
          title: this.$t("1QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "O2",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_QIT_1702",
          width: 100,
          title: this.$t("1QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "CO",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1726PV",
          width: 100,
          title: this.$t("1TIC-1726"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "1EX-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1701AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "1BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1701BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "1BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_RS485_1TIC_1877PV",
          width: 100,
          title: this.$t("1TIC-1877"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "1T-1800A",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1876PV",
          width: 100,
          title: this.$t("1TIC-1876"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "1T-1800B",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_1_QIT_1871",
          width: 100,
          title: this.$t("1QIT-187"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "DEW POINT",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_RS485_1BL_1400AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "1BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1BL_1400BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "1BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1462SV",
          width: 100,
          title: this.$t("1TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_RS485_1TIC_1462PV",
          width: 100,
          title: this.$t("1TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
      ];
      this.grdHeader2 = [
        {
          field: "item",
          width: 150,
          title: this.$t("item"),
          alignment: "center",
          type: "text",
          pinned: true,
        },
        {
          field: "CTD_2_TE_1254",
          width: 100,
          title: this.$t("2TE-1254"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2TIC_1252PV",
          width: 100,
          title: this.$t("2TIC-1252"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2T-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1200AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1200BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2BL-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_RF_1120RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },        
        {
          field: "CTD_2RS485_2RF_1120SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1120",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_RF_1200RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2RF_1200SV",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("crysstallize"),
          group2: "2RF-1200",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_2RS485_2LIC_1352PV",
          width: 100,
          title: this.$t("2LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2FIC_1321PV",
          width: 100,
          title: this.$t("2FIC-1321"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_TE_1360",
          width: 100,
          title: this.$t("2TE-1360"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2TIC_1352MV",
          width: 100,
          title: this.$t("2TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2TIC_1352PV",
          width: 100,
          title: this.$t("2TIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2T-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1300AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2BL_1300BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2BL-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_RF_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2RS485_2RF_1300SV",
          width: 100,
          title: this.$t("P"),
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2RF-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },
        {
          field: "CTD_2_2M_1300RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pre_heater"),
          group2: "2M-1300",
          visible: true,
          cellclassname: this.cellClassName,
        },

        {
          field: "CTD_2RS485_2LIC_1552PV",
          width: 100,
          title: this.$t("2LIC-1352"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "2T-1500",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2FQC_1541PV",
          width: 100,
          title: this.$t("2FIA-1541"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "N₂ Flow",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1542PV",
          width: 100,
          title: this.$t("2TIC-1542"),
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "2EX-1510",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_RF_1500RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("reactor"),
          group2: "2RF-1500",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2RS485_2BL_1600AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "2BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1600BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "2BL-1600",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_RF_1610RPM",
          width: 100,
          title: "",
          alignment: "center",
          type: "text",
          group1: this.$t("pellet_cooler"),
          group2: "2RF-1610",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2_QIT_1701",
          width: 100,
          title: this.$t("2QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "O2",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_QIT_1702",
          width: 100,
          title: this.$t("2QIC-1701"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "CO",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1726PV",
          width: 100,
          title: "2TIC-1726",
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "2EX-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1701AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "2BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1701BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("catalyst_heater"),
          group2: "2BL-1701",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2RS485_2TIC_1877PV",
          width: 100,
          title: this.$t("2TIC-1877"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "2T-1800A",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1876PV",
          width: 100,
          title: this.$t("2TIC-1876"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "2T-1800B",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2_QIT_1871",
          width: 100,
          title: this.$t("2QIT-187"),
          alignment: "center",
          type: "text",
          group1: this.$t("gas_dryer"),
          group2: "DEW POINT",
          visible: true,
          cellclassname: this.cellClassName
        },

        {
          field: "CTD_2RS485_2BL_1400AHZ",
          width: 100,
          title: this.$t("A"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "2BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2BL_1400BHZ",
          width: 100,
          title: this.$t("B"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: "2BL-1400",
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS4858_2TIC_1462SV",
          width: 100,
          title: this.$t("2TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
        {
          field: "CTD_2RS485_2TIC_1462PV",
          width: 100,
          title: this.$t("2TIC-1462"),
          alignment: "center",
          type: "text",
          group1: this.$t("conveying"),
          group2: this.$t("gas_temperature"),
          visible: true,
          cellclassname: this.cellClassName
        },
      ];
    },

    onDblClickCell(cell) {
      //console.log(cell)
      const myDataTags = this.selectedFactory === 1 ? this.data_tags : this.data_tags2
      this.tag = myDataTags[cell.column.datafield];
      this.time = cell.data["item"];
      this.title = cell.column.datafield;
      // console.log(cell.data["item"])
      if (this.tag != undefined && this.tag != "") {
        this.$refs.refChart.dialogIsShow = true;
      }
    },
    /* async getPosition() {
      const position_lst = await this._callProcedure(
        "mes_sel_meyn110_select_position"
      );
      this.position_list = position_lst;
      this.selected_position = position_lst[0].pn;
      //   console.log(position_lst)
      this.getMachineTags();
    }, */
    /* async getMachineTags() {
      const tags_lst = await this._callProcedure(
        "mes_sel_meyn110_select_machine_tag_id",
        [this.selected_position, this.selected_line]
      );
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
          if (obj["value"] != "N/A" && obj["value"] != "") {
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
      console.log(res);
      this.additional_tags_data = tempArr;
      this.data_tags = res;
      this.data_tags2 = res3;
    }, */
    async getPagesCount() {
      const pageCount = await this._callProcedure("mes_sel_meyn140_ctd_page_count", [this.dt_to, this.dt_from]);
      this.full_limit = pageCount[0]["page_count"];
      if (this.average_by != "min") {
        this.limit = pageCount[0]["page_count"];
      }      
      if (pageCount[0]["page_count"] > 0) {
        this.page_length = Math.floor(pageCount[0]["page_count"] / this.limit);
      }
    },
    async getDataDynamicTables(
      tables,
      columns,
      date_from_scada,
      date_to_scada
    ) {
      const spinning_hiroty_data_2 = await this._callProcedure(
        "mes_sel_meyn110_select_spinning_mnhistory3",
        [
          0, //this.limit * (this.page - 1),
          this.full_limit, // this.limit,
          columns,
          tables,
          this.selected_position.charAt(this.selected_position.length - 1),
          date_from_scada,
          date_to_scada,
        ]
      );
      this.ctd_data.push(spinning_hiroty_data_2);
    },
    async getData() {
      this.ctd_data = [];

      let tagStr = "";
      const myDataTags = this.selectedFactory === 1 ? this.data_tags : this.data_tags2;
      const myData = this.selectedFactory === 1 ? this.data : this.data2;
      for (const key in myDataTags) {
        if (myDataTags.hasOwnProperty.call(myDataTags, key)) {
          const e = myDataTags[key];
          if (e != "") {
            tagStr = e + "," + tagStr;
          }
        }
      }

      const ctd_history_data = await this._callProcedure(
        "mes_sel_meyn140_ctd_history",
        [
          0,// this.limit * (this.page - 1),
          this.full_limit, // this.limit,
          tagStr,
          this.dt_to,
          this.dt_from,
        ]
      );
      
      this.ctd_data.push(ctd_history_data);
      
      let _tempArray = [];
      if (this.ctd_data.length > 0) {
        this.ctd_data.map((e) => {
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
      let ctd_data_array = [];
      ctd_data_array.push(myData[0]);
      _tempArray = _.sortBy(_tempArray, "crt_dt").reverse();
      _tempArray.forEach((e) => {
        switch (this.average_by) {
          case "min":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM-DD HH:mm');
            break;
          case "hour":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM-DD HH:00');
            break;
          case "day":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM-DD');
            break;
          case "month":
            e["item"] = moment(e.crt_dt, 'YYYYMMDDHHmmss').format('YYYY-MM');
            break;        
          default:
            break;
        }
        
        for (const key in myDataTags) {
          if(e.hasOwnProperty(key)) {
            if(e[key]) {              
              if (typeof e[key] == "string") {
                e[key] = parseFloat(e[key].replace(/[""]/g, ""));
              } else {
                e[key] = e[key];
              }
            } else {
              e[key] = "";
            }
          }          
        }
        ctd_data_array.push(e);
      });
      const arrayUniqueByKey = [...new Map(ctd_data_array.map((item) => [item["item"], item])).values()];    
      this.$refs.gridCtdHistory.setDataSource(arrayUniqueByKey);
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
          console.log("sadsadsa");
          break;
      }
      return date;
    },
    async onSearch() {
      this.page = 1;
      let loading = this.$refs.gridCtdHistory.getControl();
      loading.showloadelement();

      await this.getPagesCount();
      await this.getData();
      loading.hideloadelement();
    },
    addPeriod() {
      this.date_to = moment(this.date_to)
        .add(parseInt(this.period), "hours")
        .toDate();
    },
    minusPeriod() {
      this.date_to = moment(this.date_to)
        .subtract(parseInt(this.period), "hours")
        .toDate();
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
      this.date_to = moment(this.standard_time)
        .subtract(parseInt(this.period), "hours")
        .toDate();
      this.changedToDate(this.date_to);
      this.date_from = moment(this.standard_time).subtract(0, "hours").toDate();
    },
    fisrtRow() {
      this.$refs.gridCtdHistory.setDataSource(this.data);
      this.$refs.gridCtdHistory.rowCount(0);
    },
    async onReport(canvasURL, strTags, report_path, report_name) {
      try {
        this.print(this, canvasURL, strTags, report_path, report_name);        
      } catch (error) {
        console.log("onReport-catch exception:", error.message)
      }
    }
  },
};
</script>

<style>
  .cellSet {
    color:blue !important;
  }

  .cellGap {
    color:red !important;
  }
  .refill {
    color: #006400 !important;
  }
</style>
