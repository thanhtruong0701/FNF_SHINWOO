<template>
  <v-dialog id="bank-dialog" max-width="1000" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("get_process_entry") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col>
            <v-row dense>
              <v-col md="1"> </v-col>
              <v-col md="3">
                <BaseInput
                  :label="$t('process')"
                  v-model="txtProcess"
                  @keyPressEnter="onClick('search')"
                />
              </v-col>
              <v-col md="4"> </v-col>
              <v-col md="2">
                <div class="d-flex justify-center">
                  <BaseButton
                    icon_type="search"
                    :btn_text="$t('search')"
                    :disabled="isProcessing"
                    @onclick="onClick('search')"
                  />
                  <BaseButton
                    icon_type="select"
                    :btn_text="$t('select')"
                    :disabled="isProcessing"
                    @onclick="onClick('select')"
                  />
                </div>
              </v-col>
            </v-row>
            <v-row dense>
              <BaseGridView
                column-resizing-mode="widget"
                ref="grdViewProcess"
                :setting="true"
                :height="limitHeightGrdProcess"
                :header="headerGrdView"
                selectionmode="singlerow"
                sel_procedure="LG_SEL_9525010_POPUP_5_NOCACHE"
                :filter_paras="[this.txtProcess, this.user.PROCESS_TYPE]"
                @cellDblClick="onDblClickCell"
                @cellClick="onClickCell"
              >
              </BaseGridView>
            </v-row>
          </v-col>
        </v-row>
        <v-row dense>
          <v-col>
            <BaseTabs ref="tabs" @tabchanged="tabChanged">
              <BaseTab :name="$t('task_of_process')">
                <BaseGridView
                  column-resizing-mode="widget"
                  ref="grdViewTask"
                  :setting="true"
                  :height="limitHeightGrdTask"
                  :header="headerGrdTask"
                  selectionmode="singlerow"
                  sel_procedure="LG_SEL_9525010_POPUP_5_2_NOCACHE"
                  :filter_paras="[this.txtProcessPK]"
                  @cellDblClick="onDblClickCell"
                  @cellClick="onClickCell"
                >
                </BaseGridView>
              </BaseTab>
              <BaseTab :name="$t('maintenance_tools_of_process')">
                <BaseGridView
                  column-resizing-mode="widget"
                  ref="grdViewMain"
                  :setting="true"
                  :height="limitHeightGrdMain"
                  :header="headerGrdMain"
                  selectionmode="singlerow"
                  sel_procedure="LG_SEL_9525010_POPUP_5_3_NOCACHE"
                  :filter_paras="[this.txtProcessPK]"
                  @cellDblClick="onDblClickCell"
                  @cellClick="onClickCell"
                >
                </BaseGridView>
              </BaseTab>
            </BaseTabs>
          </v-col>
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
    dialogIsShow: false,
    headerGrdView: [],
    txtProcess: "",
    txtProcessPK: 0,
    itemCell: {},
    headerGrdMain:[],
    headerGrdTask:[],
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
    limitHeightGrdProcess() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.35;
      }
    },
    limitHeightGrdTask() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.3;
      }
    },
    limitHeightGrdMain() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.3;
      }
    },
  },

  methods: {
    tabChanged(val) {},
    onClickCell(cell) {
      if (this.txtProcessPK!=cell.data.PK) {
        this.itemCell = cell.data;
        this.txtProcessPK = cell.data.PK;
        setTimeout(() => {
          this.$refs.grdViewTask.loadData();
          this.$refs.grdViewMain.loadData();
        }, 10);
      }
    },
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "search":
          setTimeout(() => {
            this.$refs.grdViewProcess.loadData();
          }, 10);
          break;
        case "select":
          let _data = [this.itemCell];
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
        case "delete":
          let _data2 = [
            {
              PK: "",
              ITEM_CODE: "",
              ITEM_NAME: "",
              TLG_IT_ITEMGRP_PK: "",
              IT_GRP: "",
              UOM: "",
              UNIT_PRICE: "",
              DESCRIPTION: "",
            },
          ];
          this.$emit("callBackData", _data2);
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
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PROCESS_TYPE",
          caption: this.$t("process_type"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PROCESS_ID",
          caption: this.$t("process_id"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ST_AMOUNT",
          caption: this.$t("st_amount"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ISSELECTED",
          caption: this.$t("isselected"),
          width: 120,
          hidden: true,
        },
      ];
      this.headerGrdTask = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TLG_MA_PROCESS_PK",
          caption: this.$t("tlg_ma_process_pk"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "MA_TASK_TYPE",
          caption: this.$t("ma_task_type"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "MA_TASK_NAME",
          caption: this.$t("ma_task_name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TLG_MA_TASK_PK",
          caption: this.$t("tlg_ma_task_pk"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "MA_TASK_IDNM",
          caption: this.$t("ma_task_idnm"),
          width: 120,
          hidden: false,
        },
      ];
      this.headerGrdMain = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "PART_PK",
          caption: this.$t("part_pk"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          width: 120,
          hidden: false,
        },
        {
          dataField: "TLG_MA_PROCESS_PK",
          caption: this.$t("tlg_ma_process_pk"),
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
