<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="2">
      <BaseInput :label="$t('material_id')" v-model="txtMateriID" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('material_nm')" v-model="txtMateriName" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('class_a')" v-model="txtClsA" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('class_b')" v-model="txtClsB" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('class_c')" v-model="txtClsC" @keyPressEnter="onClick('searchD')" />
    </v-col>
    <v-col md="2">
      <div class="d-flex justify-center">
        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('searchD')" />
      </div>
    </v-col>
  </v-row>
  <v-row dense>
    <BaseGridView ref="grdViewD" :setting="true" :multiselect="true" :height="limitHeightGrdD" :header="headerGrdD" sel_procedure="LG_SEL_DY00011_1_NOCACHE" :filter_paras="[
          this.txtMateriID,
          this.txtMateriName,
          this.txtClsA,
          this.txtClsB,
          this.txtClsC,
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
    txtMateriID: "",
    txtMateriName: "",
    txtClsA: "",
    txtClsB: "",
    txtClsC: "",
    para1: "",
    para2: "",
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
          dataField: "MATERIAL_ID",
          caption: this.$t("material_id"),
          width: 120,
          allowEditing: false,
        },
        {
          dataField: "MATERIAL_NAME",
          caption: this.$t("material_name"),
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
          dataField: "CLASS_C",
          caption: this.$t("class_c"),
          width: 120,
          allowEditing: false,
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
          dataField: "PRICE",
          caption: this.$t("price"),
          width: 120,
          allowEditing: false,
          dataType: "number",
          formatFloat: 4,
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
