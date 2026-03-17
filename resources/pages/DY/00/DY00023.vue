<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('booking_no')" v-model="txtBookingNo" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('booking_type')" v-model="txtBookingType" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('carrier_no')" v-model="txtCarrierNo" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('consignee')" v-model="txtConsignee" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('destination')" v-model="txtDestination" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00023_1_NOCACHE" :filter_paras="[
          this.txtBookingNo,
          this.txtBookingType,
          this.txtCarrierNo,
          this.txtConsignee,
          this.txtDestination,
        ]">
    </BaseGridView>
  </v-row>
</v-container>
</template>

<script>
export default {
  // form tham khảo 4025000, 5070010, 8040070
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
    txtBookingNo: "",
    txtBookingType: "",
    txtCarrierNo: "",
    txtConsignee: "",
    txtDestination: "",
    headerGrdD: [],
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {},

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdD() {
      return this.windowHeight * 0.8;
    },
  },

  methods: {
    onClick(action) {
      switch (action) {
        case "searchD":
          this.$refs.grdViewD.loadData();
          break;
        case "select":
          this.$refs.grdViewD.loadData();
          break;
        case "excel":
          this.$refs.grdViewD.loadData();
          break;
      }
    },
    async getDataList() {},
    initHeader() {
      this.headerGrdD = [{
          dataField: "KEY_CODE",
          caption: this.$t("key_code"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "BOOKING_ID",
          caption: this.$t("booking_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "BOOKING_NO",
          caption: this.$t("booking_no"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "SHIP_DATE",
          caption: this.$t("ship_date"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "SHIP_CUSTOMER_ID",
          caption: this.$t("ship_customer_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "SHIP_CUSTOMER_NAME",
          caption: this.$t("ship_customer_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "FORWARDER",
          caption: this.$t("forwarder"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "CONSIGNEE",
          caption: this.$t("consignee"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "CARRIER_NO",
          caption: this.$t("carrier_no"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ETD",
          caption: this.$t("etd"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ETA",
          caption: this.$t("eta"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ORIGIN",
          caption: this.$t("origin"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "DESTINATION",
          caption: this.$t("destination"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "METHOD",
          caption: this.$t("method"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "BOOKING_TYPE",
          caption: this.$t("booking_type"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "ISUD",
          caption: this.$t("isud"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WORKPLACE",
          caption: this.$t("workplace"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "TRANSMIT_TIME",
          caption: this.$t("transmit_time"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "RECEIVE_TIME",
          caption: this.$t("receive_time"),
          width: 120,
          allowEditing: false,
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
