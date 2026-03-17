<template>
<v-container fluid v-resize="onResize" class="pa-2">
  <v-row dense>
    <v-col md="6">
      <v-row dense>
        <v-col md="3">
          <BaseInput :label="$t('process')" v-model="txtProcess" @keyPressEnter="onClick('search')" />
        </v-col>
        <!-- <v-col md="2">
          <div class="d-flex justify-center">
            <BaseButton :btn_text="$t('process_type')" @onclick="onClick('process_type')" />
          </div>
        </v-col> -->
        <v-col md="6">
          <BaseSelect @iconclick="onClick('process_type')" :label="$t('process_type')" v-model="itemProType" :lstData="lstProType" item-text="CODE_NM" item-value="CODE" :icon="true" disableSearch />
        </v-col>
        <v-col md="3">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('search')" btn_type="icon" />
            <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onClick('add')" btn_type="icon" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('delete')" btn_type="icon" />
            <BaseButton icon_type="undelete" :btn_text="$t('undelete')" @onclick="onClick('undelete')" btn_type="icon" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('save')" btn_type="icon" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView ref="grdProInfo" :setting="true" :multiselect="true" :selectionmode="'singlerow'" :height="limitHeightGrdProInfo" :header="headerGrdProInfo" sel_procedure="LG_SEL_9510020_1_NOCACHE" upd_procedure="LG_UPD_9510020_1" :filter_paras="[this.txtProcess, this.itemProType]" :update_paras="paraUpdGrdProInfo" @cellClick="onClickRow">
        </BaseGridView>
      </v-row>
    </v-col>
    <v-col md="6">
      <v-row dense>
        <v-col md="2">
          <BaseInput :label="$t('process')" v-model="txtCodePro" @keyPressEnter="onClick('search')" readonly />
        </v-col>
        <v-col md="4">
          <BaseInput :label="$t('process')" v-model="txtNamePro" @keyPressEnter="onClick('search')" readonly />
        </v-col>
        <v-col md="3"> </v-col>
        <v-col md="3">
          <div class="d-flex justify-center">
            <!-- <BaseButton
                icon_type="attach"
                :btn_text="$t('attach')"
                @onclick="onClick('attachGrdPT')"
                btn_type="icon"
              /> -->
            <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onClick('addGrdPT')" btn_type="icon" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('deleteGrdPT')" btn_type="icon" />
            <BaseButton icon_type="undelete" :btn_text="$t('undelete')" @onclick="onClick('undeleteGrdPT')" btn_type="icon" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('saveGrdPT')" btn_type="icon" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView ref="grdPT" :setting="true" :multiselect="true" :autoresize="false" :height="limitHeightGrdPT" :header="headerGrdPT" :selectionmode="'singlerow'" sel_procedure="LG_SEL_9510020_2_NOCACHE" upd_procedure="LG_UPD_9510020_2" :filter_paras="[this.txtPK]" :update_paras="paraUpdGrdPT" @cellClick="onClickRowGrdPT">
        </BaseGridView>
      </v-row>
      <v-row dense>
        <v-col md="9"></v-col>
        <v-col md="3">
          <div class="d-flex justify-center">
            <BaseButton icon_type="add" :btn_text="$t('add')" @onclick="onClick('addGrdMT')" btn_type="icon" />
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onClick('deleteGrdMT')" btn_type="icon" />
            <BaseButton icon_type="undelete" :btn_text="$t('undelete')" @onclick="onClick('undeleteGrdMT')" btn_type="icon" />
            <BaseButton icon_type="save" :btn_text="$t('save')" @onclick="onClick('saveGrdMT')" btn_type="icon" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView ref="grdMT" :setting="true" :multiselect="true" :autoresize="false" :height="limitHeightGrdMT" :header="headerGrdMT" :selectionmode="'singlerow'" sel_procedure="LG_SEL_9510020_3_NOCACHE" upd_procedure="LG_UPD_9510020_3" :filter_paras="[this.txtPK]" :update_paras="paraUpdGrdMT">
        </BaseGridView>
      </v-row>
    </v-col>
  </v-row>
  <dialogTaskEntry ref="dialogTaskEntry" @callBackData="receiveDataDialogTaskEntry">
  </dialogTaskEntry>
  <dialogLogistic ref="dialogLogistic" :txtTypeGrpID="'LGPC1150'">
  </dialogLogistic>
  <dialogGetManyItem ref="dialogGetManyItem" @callBackData="receiveDataDialogGetManyItem">
  </dialogGetManyItem>
  <dialogAttachFile ref="dialogAttachFile" :txtProcessTaskPK="txtProcessTaskPK"> </dialogAttachFile>
</v-container>
</template>

<script>
import dialogTaskEntry from "@/pages/95/10/9510020_POPUP_1";
import dialogLogistic from "@/components/dialog/ChangeLogisticCode";
import dialogGetManyItem from "@/pages/95/10/9510020_POPUP_3";
import dialogAttachFile from "@/pages/95/10/9510020_POPUP_4";

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: {
    dialogTaskEntry,
    dialogLogistic,
    dialogGetManyItem,
    dialogAttachFile,
  },

  data: () => ({
    txtProcess: "",
    itemProType: "",
    lstProType: [],
    itemMappingCode: "",
    lstMappingCode: [],
    headerGrdProInfo: [],
    paraUpdGrdProInfo: [
      "PK",
      "SEQ",
      "PROCESS_TYPE",
      "PROCESS_ID",
      "PROCESS_NAME",
      "TLG_LG_CODE_PK",
      "DESCRIPTION",
      "ST_AMOUNT",
    ],
    txtCodePro: "",
    txtNamePro: "",
    headerGrdPT: [],
    txtPK: 0,
    paraUpdGrdPT: [
      "PK",
      "SEQ",
      "TLG_MA_PROCESS_PK",
      "TLG_MA_TASK_PK",
      "TLG_PO_DEPT_PK",
      "NG_REPEAT_YN",
      "MAIN_TASK_YN",
    ],
    headerGrdMT: [],
    paraUpdGrdMT: ["PK", "SEQ", "PART_PK", "QTY", "TLG_MA_PROCESS_PK"],
    lstDept: [],
    lstTaskType: [],
    txtProcessTaskPK: 0,
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    itemProType(val) {
      this.$refs.grdProInfo.Clear();
      this.$refs.grdProInfo.loadData();
    },
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeightGrdProInfo() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.4;
      } else {
        return this.windowHeight * 0.86;
      }
    },
    limitHeightGrdPT() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.2;
      } else {
        return this.windowHeight * 0.4;
      }
    },
    limitHeightGrdMT() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.2;
      } else {
        return this.windowHeight * 0.4;
      }
    },
  },

  methods: {
    receiveDataDialogGetManyItem(data) {
      if (data.length > 0) {
        data.forEach((ee1) => {
          const randPK2 = Math.random(2) * 10000;
          this.$refs.grdMT.addRowStruct({
            PK: randPK2,
            SEQ: this.$refs.grdMT.getDataSource().length + 1,
            PART_PK: ee1.PK,
            ITEM_CODE: ee1.ITEM_CODE,
            ITEM_NAME: ee1.ITEM_NAME,
            QTY: ee1.PUR_PRICE,
            TLG_MA_PROCESS_PK: this.txtPK,
          });
        });
      }
    },
    receiveDataDialogTaskEntry(data) {
      const lstTaskOld = this.$refs.grdPT.getDataSource();
      data.forEach((row) => {
        let check = true;
        lstTaskOld.forEach((ee1) => {
          if (ee1.TLG_MA_TASK_PK == row.PK) {
            check = false;
          }
        });
        if (check) {
          const randPK2 = Math.random(2) * 10000;
          this.$refs.grdPT.addRowStruct({
            PK: randPK2,
            SEQ: this.$refs.grdPT.getDataSource().length + 1,
            TLG_MA_PROCESS_PK: this.txtPK,
            MA_TASK_TYPE: row.MA_TASK_TYPE,
            MA_TASK_NAME: row.MA_TASK_TYPE,
            TLG_MA_TASK_PK: row.PK,
            MA_TASK_ID: row.MA_TASK_ID,
            MA_TASK_NAME_1: row.MA_TASK_NAME,
            TLG_PO_DEPT_PK: this.lstDept[0].CODE,
            NG_REPEAT_YN: "N",
            MAIN_TASK_YN: "N",
          });
        }
      });
    },
    onClickRowGrdPT(row) {
      this.txtProcessTaskPK = row.data.PK;
    },
    onClickRow(row) {
      if (row.data.PK != this.txtPK) {
        this.txtPK = row.data.PK;
        this.txtCodePro = row.data.PROCESS_ID;
        this.txtNamePro = row.data.PROCESS_NAME;
        this.$refs.grdPT.Clear();
        this.$refs.grdMT.Clear();
        this.$refs.grdPT.loadData();
        this.$refs.grdMT.loadData();
      }
    },
    onClick(action) {
      switch (action) {
        case "process_type":
          this.$refs.dialogLogistic.dialogIsShow = true;
          break;
        case "search":
          this.$refs.grdProInfo.Clear();
          this.$refs.grdProInfo.loadData();
          break;
        case "add":
          const randPK = Math.random(2) * 10000;
          this.$refs.grdProInfo.addRowStruct({
            PK: randPK,
            SEQ: "",
            PROCESS_TYPE: "",
            PROCESS_ID: "",
            PROCESS_NAME: "",
            TLG_LG_CODE_PK: "",
            DESCRIPTION: "",
            ST_AMOUNT: "",
          });
          break;
        case "delete":
          // this.$refs.grdProInfo.deleteRows(); // hàm này bị chập 1 nhịp khi grid xài :selectionmode="'singlerow'"
          this.$refs.grdProInfo.onSetMarkedDelete();
          break;
        case "undelete":
          this.$refs.grdProInfo.unDeleteRows();
          break;
        case "save":
          this.$refs.grdProInfo.saveData();
          break;
        case "attachGrdPT":
          // chức năng chưa hoàn thiện, tạm ngưng để convert form khác.
          if (this.txtProcessTaskPK != 0) {
            this.$refs.dialogAttachFile.dialogIsShow = true;
          }
          break;
        case "addGrdPT":
          this.$refs.dialogTaskEntry.dialogIsShow = true;
          break;
        case "deleteGrdPT":
          // this.$refs.grdPT.deleteRows(); // hàm này bị chập 1 nhịp khi grid xài :selectionmode="'singlerow'"
          this.$refs.grdPT.onSetMarkedDelete();
          break;
        case "undeleteGrdPT":
          this.$refs.grdPT.unDeleteRows();
          break;
        case "saveGrdPT":
          this.$refs.grdPT.saveData();
          break;
        case "addGrdMT":
          this.$refs.dialogGetManyItem.dialogIsShow = true;
          break;
        case "deleteGrdMT":
          // this.$refs.grdMT.deleteRows(); // hàm này bị chập 1 nhịp khi grid xài :selectionmode="'singlerow'"
          this.$refs.grdMT.onSetMarkedDelete();
          break;
        case "undeleteGrdMT":
          this.$refs.grdMT.unDeleteRows();
          break;
        case "saveGrdMT":
          this.$refs.grdMT.saveData();
          break;
      }
    },
    async getDataList() {
      const resProType = await this._getDataList(
        "LG_SEL_9510020_ALL_SELBOX_NOCACHE",
        ["1"]
      );
      if (resProType.length > 0) {
        this.lstProType = resProType;
      }
      const resMappingCode = await this._getDataList(
        "LG_SEL_9510020_ALL_SELBOX_NOCACHE",
        ["2"]
      );
      if (resMappingCode.length > 0) {
        this.lstMappingCode = resMappingCode;
      }
      const resDept = await this._getDataList(
        "LG_SEL_9510020_ALL_SELBOX_NOCACHE",
        ["3"]
      );
      if (resDept.length > 0) {
        this.lstDept = resDept;
      }
      const resTaskType = await this._getDataList(
        "LG_SEL_9510020_ALL_SELBOX_NOCACHE",
        ["4"]
      );
      if (resTaskType.length > 0) {
        this.lstTaskType = resTaskType;
      }
    },
    initHeader() {
      this.headerGrdProInfo = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "PROCESS_TYPE",
          caption: this.$t("process_type"),
          width: 120,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstProType,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "PROCESS_ID",
          caption: this.$t("process_id"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "PROCESS_NAME",
          caption: this.$t("process_name"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "TLG_LG_CODE_PK",
          caption: this.$t("mapping_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
          lookup: {
            dataSource: this.lstMappingCode,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "ST_AMOUNT",
          caption: this.$t("amount"),
          width: 120,
          allowEditing: true,
          hidden: false,
          formatFloat: 2,
          dataType: "number",
        },
      ];
      this.headerGrdPT = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 60,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "TLG_MA_PROCESS_PK",
          caption: this.$t("tlg_ma_process_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "MA_TASK_TYPE",
          caption: this.$t("ma_task_type"),
          width: 120,
          allowEditing: false,
          hidden: true,
          lookup: {
            dataSource: this.lstTaskType,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "MA_TASK_NAME",
          caption: this.$t("task_type"),
          width: 100,
          allowEditing: false,
          hidden: false,
          lookup: {
            dataSource: this.lstTaskType,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "TLG_MA_TASK_PK",
          caption: this.$t("tlg_ma_task_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "MA_TASK_ID",
          caption: this.$t("task_id"),
          width: 80,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "MA_TASK_NAME_1",
          caption: this.$t("task_name_1"),
          width: 200,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "TLG_PO_DEPT_PK",
          caption: this.$t("org_in_charge"),
          width: 160,
          allowEditing: true,
          hidden: false,
          lookup: {
            dataSource: this.lstDept,
            displayExpr: "CODE_NM",
            valueExpr: "CODE",
          },
        },
        {
          dataField: "NG_REPEAT_YN",
          caption: this.$t("ng_repeat_yn"),
          width: 80,
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
        {
          dataField: "MAIN_TASK_YN",
          caption: this.$t("main_task_yn"),
          width: 80,
          allowEditing: true,
          hidden: false,
          dataType: "checkbox",
        },
      ];
      this.headerGrdMT = [{
          dataField: "PK",
          caption: this.$t("pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "SEQ",
          caption: this.$t("seq"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "PART_PK",
          caption: this.$t("part_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 240,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 360,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "QTY",
          caption: this.$t("qty"),
          width: 120,
          allowEditing: true,
          hidden: false,
        },
        {
          dataField: "TLG_MA_PROCESS_PK",
          caption: this.$t("tlg_ma_process_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
          dataType: "number",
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
