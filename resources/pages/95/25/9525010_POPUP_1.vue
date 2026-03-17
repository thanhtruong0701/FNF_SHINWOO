<template>
  <v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_cost_center") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="4">
            <BaseInput
              :label="$t('name')"
              v-model="txtName"
              @keyPressEnter="onClick('search')"
            />
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('search')"
              />
            </div>
          </v-col>
          <v-col md="7">
            <b>{{ $t("double_click_to_select") }}</b>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            column-resizing-mode="widget"
            ref="grdView"
            :setting="true"
            :multiselect="true"
            :height="limitHeightGrdView"
            :header="headerGrdView"
            sel_procedure="LG_SEL_9525010_POPUP_1_NOCACHE"
            :filter_paras="[this.txtName, '']"
            @cellDblClick="onDblClickCell"
          >
          </BaseGridView>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
// form tham khảo 4025000, 5070010, 8040070, 8050050
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default() {
        return [];
      },
    },
  },

  components: {},

  data: () => ({
    headerGrdView: [],
    dialogIsShow: false,
    txtName: "",
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    dialogIsShow(val) {
      if (val) {
        // bi loi delay nen phai setimeout, code chay nhanh nen chua kip load ref cua popup.
        setTimeout(() => {
          // this.$refs.grdView.loadData();
        }, 10);
      }
    },
  },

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
        case "select":
          let _data = [this.itemCell];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {},
    initHeader() {
      this.headerGrdView = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "PL_CD",
          caption: this.$t("name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PL_NM",
          caption: this.$t("kname"),
          width: 120,
          hidden: false,
        },
      ];
    },
  },
};
</script>

<style>
</style>
