<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('company_id')" v-model="txtComID" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('company_name')" v-model="txtComName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00014_1_NOCACHE" :filter_paras="[this.txtComID, this.txtComName]">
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
    txtComID: "",
    txtComName: "",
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
          dataField: "COMPANY_ID",
          caption: this.$t("company_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COMPANY_NAME",
          caption: this.$t("company_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COMPANY_ACCOUNT",
          caption: this.$t("company_account"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_SALES",
          caption: this.$t("kind_sales"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_PURCHASE",
          caption: this.$t("kind_purchase"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_IN",
          caption: this.$t("kind_in"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_OUT",
          caption: this.$t("kind_out"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_FACTORY",
          caption: this.$t("kind_factory"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_WORKPLACE",
          caption: this.$t("kind_workplace"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_TRACING",
          caption: this.$t("kind_tracing"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_ENGRAVING",
          caption: this.$t("kind_engraving"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "USE_YN",
          caption: this.$t("use_yn"),
          width: 120,
          allowEditing: false,
          dataType: "checkbox",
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
