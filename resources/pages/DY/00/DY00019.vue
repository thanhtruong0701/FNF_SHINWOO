<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('process_name')" v-model="txtProName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="1">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00019_1_NOCACHE" :filter_paras="[this.txtProName]">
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
    txtProName: "",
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
      this.headerGrdD = [
        {
          dataField: "KEY_CODE",
          caption: this.$t("key_code"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "COLOR_NO",
          caption: this.$t("color_no"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PROCESS_ID",
          caption: this.$t("process_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WORK_TIME",
          caption: this.$t("work_time"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "COST_CENTER",
          caption: this.$t("cost_center"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PROCESS_PRICE",
          caption: this.$t("process_price"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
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
    },
  },
};
</script>

<style>
</style>
