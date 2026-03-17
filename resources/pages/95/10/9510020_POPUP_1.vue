<template>
<v-container>
  <v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("task_entry") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pa-2" v-resize="onResize">
        <v-row dense>
          <v-col md="3">
            <BaseSelect @iconclick="onClick('task_type')" :label="$t('task_type')" v-model="itemTaskType" :lstData="lstTaskType" item-text="CODE_NM" item-value="CODE" :icon="true" disableSearch />
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('process')" v-model="txtTask" @keyPressEnter="onClick('search')" />
          </v-col>
          <v-col md="5">
            <div class="d-flex justify-center">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
              <BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick('add')" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick('delete')" />
              <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClick('undelete')" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick('save')" />
              <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onClick('select')" />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView column-resizing-mode="widget" ref="grdTask" :setting="true" :multiselect="true" :selectionmode="'multiplerows'" :height="limitHeightGrdTask" :header="headerGrdTask" sel_procedure="LG_SEL_9510020_POPUP_1_NOCACHE" upd_procedure="LG_UPD_9510020_POPUP_1" :filter_paras="[this.itemTaskType, this.txtTask]" :update_paras="paraUpdGrdTask">
          </BaseGridView>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
  <dialogLogistic ref="dialogLogistic" :txtTypeGrpID="'LGPC1120'"> </dialogLogistic>
</v-container>
</template>

<script>
import dialogLogistic from "@/components/dialog/ChangeLogisticCode";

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

  components: {
    dialogLogistic
  },

  data: () => ({
    itemTaskType: "",
    lstTaskType: [],
    lstTaskType2: [],
    txtTask: "",
    headerGrdTask: [],
    paraUpdGrdTask: [
      "PK",
      "MA_TASK_ID",
      "MA_TASK_NAME",
      "MA_TASK_TYPE",
      "DESCRIPTION",
    ],
    dialogIsShow: false,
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
          this.$refs.grdTask.Clear();
          this.$refs.grdTask.loadData();
        }, 10);
      }
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdTask() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.8;
      }
    },
    // limitHeightGrdTaskSel() {
    //   if (this.windowHeight <= 768) {
    //     return this.windowHeight * 0.38;
    //   } else {
    //     return this.windowHeight * 0.8;
    //   }
    // },
  },

  methods: {
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onClick(action) {
      switch (action) {
        case "task_type":
          this.$refs.dialogLogistic.dialogIsShow = true;
          break;
        case "search":
          this.$refs.grdTask.Clear();
          this.$refs.grdTask.loadData();
          break;
        case "add":
          const randPK2 = Math.random(2) * 10000;
          this.$refs.grdTask.addRowStruct({
            PK: randPK2,
            MA_TASK_ID: "",
            MA_TASK_NAME: "",
            MA_TASK_TYPE: this.lstTaskType[0].CODE,
            DESCRIPTION: "",
          });
          break;
        case "delete":
          this.$refs.grdTask.deleteRows();
          break;
        case "undelete":
          this.$refs.grdTask.unDeleteRows();
          break;
        case "save":
          this.$refs.grdTask.saveData();
          break;
        case "select":
          let _data = this.$refs.grdTask.getSelectedRows();
          this.$emit("callBackData", _data);
          this.dialogIsShow = false;
          break;
      }
    },
    async getDataList() {
      const resTaskType = await this._getDataList(
        "LG_SEL_9510020_ALL_SELBOX_NOCACHE",
        ["5"]
      );
      if (resTaskType.length > 0) {
        this.lstTaskType = resTaskType;
      }
      const resTaskType2 = await this._getDataList(
        "LG_SEL_9510020_ALL_SELBOX_NOCACHE",
        ["6"]
      );
      if (resTaskType2.length > 0) {
        this.lstTaskType2 = resTaskType2;
      }
    },
    initHeader() {
      this.headerGrdTask = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          hidden: true,
        },
        {
          dataField: "MA_TASK_ID",
          caption: this.$t("ma_task_id"),
          width: 120,
          hidden: false,
          allowEditing: true,
        },
        {
          dataField: "MA_TASK_NAME",
          caption: this.$t("ma_task_name"),
          width: 120,
          hidden: false,
          allowEditing: true,
        },
        {
          dataField: "MA_TASK_TYPE",
          caption: this.$t("ma_task_type"),
          width: 120,
          hidden: false,
          lookup: {
            dataSource: this.lstTaskType2,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
          allowEditing: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          width: 120,
          hidden: false,
          allowEditing: true,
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
