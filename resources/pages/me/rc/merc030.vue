<template>
  <v-container fluid v-resize="onResize">
    <v-row>
      <v-col :md="cols_left" :lg="cols_left">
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
              <BaseDatePicker
                :label="$t('form_to')"
                default
                v-model="form_to"
              />
            </v-col>
            <v-col md="1" class="d-flex justify-end">
              <BaseButton icon_type="search" btn_type="icon" />
            </v-col>
          </v-row>
          <v-row>
            <v-col>
              <BaseGridView
                ref="gridview"
                :header="this.headerGrid"
                :setting="true"
                :autoresize="false"
                :headertype="1"
                :height="limitHeight"
                @cellClick="onCellClick"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="cols_right" :lg="cols_right" class="clsRight">
        <v-card>
          <v-row>
            <v-col cols="" align="left">
              <v-btn
                icon
                color="success"
                @click="onHideRight"
                :disabled="isPopYN || isProcessing"
              >
                <v-icon
                  >{{
                    this.isShowRight == true
                      ? "mdi-arrow-left-thick"
                      : "mdi-arrow-right-thick"
                  }}
                </v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row>
            <v-col>
              <BaseGridView
                ref="grid_detail"
                :autoresize="false"
                :header="this.detailGrid"
                :setting="true"
                :multiselect="true"
                :headertype="1"
                :height="limitHeightmin"
              />
            </v-col>
          </v-row>
        </v-card>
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
    headerGrid: [],
    detailGrid: [],
    showHilden: true,
    isShowRight: false,
    isPopYN: "",
    form_date: "",
    form_to: "",
    cols_right: 0,
    cols_left: 12,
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
    $(".clsRight").hide();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.69; //1366x768
      } else {
        return this.windowHeight * 0.78; //1920x1080
      }
    },
    limitHeightmin() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.74; //1366x768
      } else {
        return this.windowHeight * 0.76; //1920x1080
      }
    },
  },
  methods: {
    // onDblClickCell() {
    //   this.showHilden.false
    // },
    async onCellClick() {
      this.onShowRight();
    },
    onShowRight() {
      $(".clsRight").show();
      if (this.windowWidth > 1919) {
        this.cols_left = 8;
        this.cols_right = 4;
        this.$nextTick(() => {
          this.$refs.gridview.resizeColumns();
        });
      } else {
        this.cols_left = 8;
        this.cols_right = 4;
        this.$nextTick(() => {
          this.$refs.gridview.resizeColumns();
        });
      }
    },
    onHideRight() {
      $(".clsRight").hide();

      this.cols_left = 12;
      this.$nextTick(() => {
        this.$refs.gridview.resizeColumns();
      });
    },
    fisrtRow() {
      this.$refs.gridview.setDataSource(this.data);
    },
    onSetHeader() {
      this.headerGrid = [
        {
          field: "",
          title: this.$t("item"),
          width: 80,
          alignment: "right",
          type: "text",
          width: "auto",
        },
        {
          field: "INVOICE_TYPE",
          title: this.$t("cc4#101"),
          width: 200,
          alignment: "left",
          type: "text",
          width: "auto",
        },
        {
          field: "INVOICE_NAME",
          title: this.$t("cc4#102"),
          width: 200,
          alignment: "left",
          type: "text",
        },
        {
          field: "FORM_NO",
          title: this.$t("cc4#103"),
          width: 100,
          alignment: "left",
          type: "number",
        },
        {
          field: "SERIAL_NO",
          title: this.$t("cc4#104"),
          width: 100,
          alignment: "center",
          type: "text",
        },
        {
          field: "STD_YM",
          title: this.$t("cc4#105"),
          width: 100,
          alignment: "left",
          type: "text",
        },
        {
          field: "CLOSE_YN",
          title: this.$t("cc4#106"),
          width: 100,
          alignment: "left",
          type: "text",
          width: "auto",
        },
        {
          field: "CRT_BY",
          title: this.$t("cc4#107"),
          width: 100,
          alignment: "left",
          type: "text",
        },
        {
          field: "CRT_DT",
          title: this.$t("cc4#108"),
          width: 200,
          alignment: "center",
          type: "text",
        },
        {
          field: "MOD_BY",
          title: this.$t("cc4#109"),
          width: 300,
          alignment: "left",
          type: "text",
        },
        {
          field: "MOD_BY1",
          title: this.$t("cc4#1010"),
          width: 300,
          alignment: "right",
          type: "text",
        },
        {
          field: "MOD_BY2",
          title: this.$t("cc4#111"),
          width: 300,
          alignment: "right",
          type: "text",
        },
        {
          field: "MOD_BY3",
          title: this.$t("cc4#112"),
          width: 300,
          alignment: "right",
          type: "text",
        },
      ];
      this.detailGrid = [
        {
          field: "CLOSE_YN",
          title: this.$t("spindle"),
          width: 100,
          alignment: "left",
          type: "text",
        },
        {
          field: "CRT_BY",
          title: this.$t("switch_off_cause"),
          width: 200,
          alignment: "left",
          type: "text",
        },
        {
          field: "CRT_DT",
          title: this.$t("spindle_speed"),
          width: 200,
          alignment: "center",
          type: "text",
        },
        {
          field: "MOD_BY",
          title: this.$t("act_length"),
          width: 150,
          alignment: "left",
          type: "text",
        },
        {
          field: "MOD_DT",
          title: this.$t("act_value_tension"),
          width: 200,
          alignment: "right",
          type: "text",
        },
      ];
    },
  },
};
</script>
