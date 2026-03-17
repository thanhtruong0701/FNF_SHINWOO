<template>
  <v-container fluid v-resize="onResize">
    <v-row dense>
      <v-col md="2">
        <BaseInput
          :label="$t('ro_no')"
          v-model="txtRoNo"
          @keyPressEnter="funcSearch"
        />
      </v-col>
      <v-col md="1"></v-col>
      <v-col md="1">
        <BaseDatePicker :label="$t('from_date')" v-model="fromDate" start />
      </v-col>
      <v-col md="1">
        <BaseDatePicker :label="$t('to_date')" v-model="toDate" end />
      </v-col>
      <v-col md="1">
        <BaseInput
          :label="$t('pallete_no')"
          v-model="txtPalleteNo"
          @keyPressEnter="funcSearch"
        />
      </v-col>
      <v-col md="1">
        <BaseInput
          :label="$t('new_pallete_no')"
          v-model="txtNewPalleteNo"
          @keyPressEnter="funcSearch"
        />
      </v-col>
      <!-- <v-col md="1"></v-col> -->
      <v-col md="2">
        <BaseInput
          :label="$t('item')"
          v-model="txtItem"
          @keyPressEnter="funcSearch"
        />
      </v-col>
      <v-col md="1">
        <BaseSelect
          :label="$t('complete')"
          item-text="NAME"
          item-value="VAL"
          :lstData="lstComplete"
          v-model="itemComplete"
          filter_off
        />
      </v-col>
      <v-col md="1" cols="12" class="text-left">
        <div class="d-flex justify-start">
          <BaseButton
            icon_type="search"
            :btn_text="$t('search')"
            :disabled="isProcessing"
            @onclick="funcSearch()"
          />
        </div>
      </v-col>
    </v-row>
    <BaseGridView
      ref="gridview"
      :auto_load="false"
      :height="heightGrid"
      :header="this.headerGrid"
      sel_procedure="CW_SEL_CS90060_1_NOCACHE"
      :filter_paras="[
        this.txtRoNo,
        this.fromDate,
        this.toDate,
        this.txtPalleteNo,
        this.txtNewPalleteNo,
        this.txtItem,
        this.itemComplete,
      ]"
    />
  </v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    DatePicker: () => import("@/components/control/DatePicker"),
  },
  data: () => ({
    txtRoNo: "",
    fromDate: "",
    toDate: "",
    txtPalleteNo: "",
    txtNewPalleteNo: "",
    txtItem: "",
    itemComplete: "Y",
    lstComplete: [
      {
        NAME: "YES",
        VAL: "Y",
      },
      {
        NAME: "NO",
        VAL: "N",
      },
      {
        NAME: "ALL",
        VAL: "null",
      },
    ],
    headerGrid: [],
  }),

  async created() {
    let month = parseInt(new Date().getMonth() + 1);
    if (month.length == 1) {
      month = "0" + month;
    }
    this.fromDate = "" + new Date().getFullYear() + month + "01";
    this.toDate = "" + new Date().getFullYear() + month + "31";
  },
  mounted() {
    this.onSetHeader();
  },
  watch: {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    // limitHeight() {
    //   if (this.$vuetify.breakpoint.smAndUp) {
    //     // return 570;
    //     return this.windowHeight - 100;
    //   }
    // },
    heightGrid() {
      return this.windowHeight-250;
    },
  },

  methods: {
    funcSearch() {
      this.$refs.gridview.loadData();
    },
    onSetHeader() {
      let headerObj = [
        {
          dataField: "SLIP_DATE",
          // allowEditing: false,
          caption: this.$t("slip_date"),
          dataType: "date",
          alignment: "left",
        },
        {
          dataField: "SLIP_NO",
          caption: this.$t("slip_no"),
          dataType: "string",
          alignment: "right",
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          dataType: "string",
          alignment: "left",
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          dataType: "string",
          alignment: "left",
        },
        {
          dataField: "PALLET_NO",
          caption: this.$t("pallet_no"),
          dataType: "string",
          alignment: "left",
        },
        {
          dataField: "NEW_PALLET_NO",
          caption: this.$t("new_pallet_no"),
          dataType: "string",
          alignment: "left",
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          dataType: "string",
          alignment: "left",
        },
        {
          dataField: "EXPIRE_DATE",
          caption: this.$t("expire_date"),
          dataType: "string",
          alignment: "left",
        },
        {
          dataField: "W_COUNT",
          caption: this.$t("w_count"),
          dataType: "string",
          alignment: "right",
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          dataType: "number",
          formatFloat: 0,
          alignment: "right",
        },
        {
          dataField: "TOTAL_WEIGHT",
          caption: this.$t("total_weight"),
          dataType: "string",
          alignment: "right",
        },
        {
          dataField: "WAITING_LOCAITON",
          caption: this.$t("waitting"),
          dataType: "string",
          alignment: "left",
        },
        {
          dataField: "COMPLETE_YN",
          caption: this.$t("complete_yn"),
          dataType: "checkbox",
          alignment: "left",
        },
      ];
      this.headerGrid = headerObj;
    },
  },
};
</script>
