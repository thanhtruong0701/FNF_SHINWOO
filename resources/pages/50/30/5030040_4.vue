<template>
<v-dialog id="bank-dialog" max-width="1000" v-model="dialogIsShow">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("get_business_pl_center") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col md="3">
          <BaseInput :label="$t('search')" v-model="txtCenter" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="4">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
            <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onClick('select')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdView" :setting="true" :height="limitHeightGrdView" :header="headerGrdView" selectionmode="singlerow" sel_procedure="LG_SEL_9510020_4_NOCACHE" :filter_paras="[this.txtCenter]" @cellDblClick="onDblClickCell">
        </BaseGridView>
      </v-row>
      <v-row dense>
      </v-row>
      <v-row dense>
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default () {
        return [];
      },
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    headerGrdView: [],
    txtCenter: "",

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
    limitHeightGrdView() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
  },

  methods: {
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdView.loadData();
          break;
        case "delete":
          let _data2 = [{ PK: 0, PL_CD: "", PL_NM: "", }, ];
          this.$emit("callBackData", _data2);
          this.dialogIsShow = false;
          break;
        case "select":
          let _data = this.$refs.grdView.getSelectedRows();
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {},
    initHeader() {
      this.headerGrdView = [
        { dataField: "PK", caption: this.$t("pk"), width: 120, hidden: true, },
        { dataField: "PL_CD", caption: this.$t("code"), width: 120, hidden: false, },
        { dataField: "PL_NM", caption: this.$t("pl_name"), width: 120, hidden: false, },
      ];
    },
  },
};
</script>

<style>
</style>
