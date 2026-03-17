<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('goods_id')" v-model="txtGoodsID" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('goods_name')" v-model="txtGoodsName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('manufacturing_pro_id')" v-model="txtManuID" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="3">
      <BaseInput :label="$t('manufacturing_pro_nm')" v-model="txtManuName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00010_1_NOCACHE" :filter_paras="[
          this.txtGoodsID,
          this.txtGoodsName,
          this.txtManuID,
          this.txtManuName,
        ]">
    </BaseGridView>
  </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {},

  data: () => ({
    txtGoodsID: "",
    txtGoodsName: "",
    txtManuID: "",
    txtManuName: "",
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
          dataField: "GOODS_ID",
          caption: this.$t("goods_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "GOODS_NAME",
          caption: this.$t("goods_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MANUFACTURING_PROCESS_ID",
          caption: this.$t("manufacturing_process_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MANUFACTURING_PROCESS_NAME",
          caption: this.$t("manufacturing_process_name"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "CLASS_A",
          caption: this.$t("class_a"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "CLASS_B",
          caption: this.$t("class_b"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "BOM_ID",
          caption: this.$t("bom_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "KIND_GOODS",
          caption: this.$t("kind_goods"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "PRICE",
          caption: this.$t("price"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 2,
        },
        {
          dataField: "UNIT_QUANTITY",
          caption: this.$t("unit_quantity"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "UNIT_PRICE",
          caption: this.$t("unit_price"),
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
          dataField: "KIND_MATERIAL",
          caption: this.$t("kind_material"),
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
    },
  },
};
</script>

<style>
</style>
