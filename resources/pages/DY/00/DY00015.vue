<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="3">
      <BaseInput :label="$t('warehouse_id')" v-model="txtWarehouseID" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('warehouse_name')" v-model="txtWarehouseName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('warehouse_group')" v-model="txtWarehouseGroup" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00015_1_NOCACHE" :filter_paras="[
          this.txtWarehouseID,
          this.txtWarehouseName,
          this.txtWarehouseGroup,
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
    txtWarehouseID: "",
    txtWarehouseName: "",
    txtWarehouseGroup: "",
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
          dataField: "WAREHOUSE_ID",
          caption: this.$t("warehouse_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WAREHOUSE_NAME",
          caption: this.$t("warehouse_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "WAREHOUSE_GROUP",
          caption: this.$t("warehouse_group"),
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
