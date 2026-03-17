<template>
  <v-container fluid v-resize="onResize">
    <v-card>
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
          ref="gridview"
          :header="this.grid_set_data"
          :setting="true"
          :autoresize="false"
          :headertype="1"
          :height="limitHeight"
        />
      </v-col>
    </v-row>
    </v-card>
    
  </v-container>
</template>

<script>
import { Row } from 'jspdf-autotable';
export default {
  layout: "default",
  middleware: "user",

  components: {},

  data: () => ({
    grid_set_data: [],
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
          field: "item1",
          title: this.$t("unit"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("items") ,
          group2: this.$t("items") ,

        },
        {
          field: "item2",
          title: this.$t(""),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("machine_type"),
          group2: this.$t("직기 기종"),
          
        },
        {
          field: "item3",
          title: this.$t(""),
          width: 100,
          alignment: "left",
          type: "number",
          group1: this.$t("customer"),
          group2: this.$t("거래선"),
        },
        {
          field: "item4",
          title: this.$t(""),
          width: 100,
          alignment: "center",
          type: "text",
          group1: this.$t("item"),
          group2: this.$t("품종"),
        },
        {
          field: "item5",
          title: this.$t(""),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("reed_no"),
          group2: this.$t("바듸 번호"),
        },
        {
          field: "item6",
          title: this.$t("rpm"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("rpm"),
          group2: this.$t("직기 속도"),
        },
        {
          field: "item7",
          title: this.$t("pick_5cm"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("fillings_density"),
          group2: this.$t("위사 밀도"),
        },
        {
          field: "item8",
          title: this.$t("m"),
          width: 100,
          alignment: "center",
          type: "text",
          group1: this.$t("weaving_length"),
          group2: this.$t("제직 길이"),
        },
        {
          field: "item9",
          title: this.$t("mm"),
          width: 100,
          alignment: "left",
          type: "text",
          group1: this.$t("weaving_width"),
          group2: this.$t("제직 폭"),
        },
        {
          field: "item10",
          title: this.$t("nC"),
          width: 100,
          alignment: "right",
          type: "text",
          group1: this.$t("warp_tension"),
          group2: this.$t("경사 장력"),
        },
        {
          field: "item11",
          title: this.$t("˚"),
          width: 100,
          alignment: "right",
          type: "text",
          group1: this.$t("weaving_shed"),
          group2: this.$t("개구 각도"),
        },
        {
          field: "item12",
          title: this.$t("%"),
          width: 100,
          alignment: "right",
          type: "text",
          group1: this.$t("operation"),
          group2: this.$t("가동율"),
        },
        {
          field: "item13",
          title: this.$t(""),
          width: 100,
          alignment: "right",
          type: "text",
          group1: this.$t("no_of_mc_stop"),
          group2: this.$t("직기 정대 회수"),
        },
        {
          field: "item14",
          title: this.$t("designation"),
          width: 300,
          alignment: "right",
          type: "text",
          
        },
        // {
        //   field: "item15",
        //   title: this.$t("#202"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item16",
        //   title: this.$t("#203"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item17",
        //   title: this.$t("#204"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item18",
        //   title: this.$t("#205"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item19",
        //   title: this.$t("#206"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item20",
        //   title: this.$t("#207"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item21",
        //   title: this.$t("#208"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item22",
        //   title: this.$t("#209"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item23",
        //   title: this.$t("#210"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item24",
        //   title: this.$t("#211"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
        // {
        //   field: "item25",
        //   title: this.$t("#212"),
        //   width: 100,
        //   alignment: "right",
        //   type: "text",
        //   group1: this.$t("kib2_picanol"),
        // },
      ];
    },
  },
};
</script>
