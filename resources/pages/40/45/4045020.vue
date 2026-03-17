<template>
<v-container fluid class="pa-2" v-resize="onResize">
  <v-row dense>
    <v-col md="4">
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('factory')" v-model="model.FACTORY" :lstData="dataList.factoryList" item-text="TEXT" item-value="PK"/>
    </v-col>
    <v-col md="2">
      <BaseDatePicker :label="$t('wi_date')" v-model="model.DATE" today/>
    </v-col>
    <v-col md="4">
    </v-col>
  </v-row>
  <v-row dense>
    <v-col md="12">
      <BaseTabs>
        <BaseTab :name="$t('material')">
          <v-row dense>
            <v-col md="2">
              <BaseInput :label="$t('work_process')" v-model="modelTab2.WORK_PROCESS"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('mat_item')" v-model="modelTab2.MAT_ITEM"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('product_item')" v-model="modelTab2.PRODUCT_ITEM"/>
            </v-col>
            <v-col md="6">
              <div class="d-flex justify-start">
                <BaseButton icon_type="search" @onclick="onAction('tab2Search1')"/>
                <v-spacer></v-spacer>
                <BaseButton icon_type="confirm" :btn_text="$t('make_out_request')" @onclick="onAction('tab2Confirm1')"/>
                <BaseButton icon_type="view" :btn_text="$t('view_out_request')" @onclick="onAction('tab2View1')"/>
                <BaseButton icon_type="confirm" :btn_text="$t('make_stock_transfer')" @onclick="onAction('tab2Confirm2')"/>
                <BaseButton icon_type="view" :btn_text="$t('view_stock_transfer')" @onclick="onAction('tab2View2')"/>
              </div>
            </v-col>
            <v-col md="12">
              <DataGridView
                ref="grd1Tab2" :header="header.grd1Tab2" :autoresize="true" :max_height="heightGrdTab2" select_mode="Multiple"
                @cellClick="grd1Tab2Click"
                sel_procedure="LG_SEL_4045020_3"
                :filter_paras="[
                  model.FACTORY,
                  model.DATE,
                  modelTab2.WORK_PROCESS,
                  modelTab2.MAT_ITEM,
                  modelTab2.PRODUCT_ITEM
                ]"
              />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grd2Tab2" :header="header.grd2Tab2" :autoresize="true" :max_height="heightGrdTab2"
                sel_procedure="LG_SEL_4045020_4"
                :filter_paras="[
                  model.FACTORY,
                  model.DATE,
                  modelTab2.PRODUCT_ITEM,
                  modelTab2.MAT_ITEM_PK,
                  modelTab2.LINE_PK,
                  modelTab2.WORK_PROCESS_PK
                ]"
              />
            </v-col>
          </v-row>
        </BaseTab>
        <BaseTab :name="$t('issue_wi')">
          <v-row dense>
            <v-col md="2">
              <BaseInput :label="$t('order_no')" v-model="modelTab1.ORDER_NO"/>
            </v-col>
            <v-col md="2">
              <BaseInput :label="$t('item')" v-model="modelTab1.ITEM"/>
            </v-col>
            <v-col md="4">
              <BaseInput :label="$t('wi_no')" v-model="modelTab1.WI_NO"/>
            </v-col>
            <v-col md="2">
              <BaseDatePicker :label="$t('order_date_from')" v-model="modelTab1.FROM_DATE"/>
            </v-col>
            <v-col md="2">
              <BaseDatePicker :label="$t('order_date_to')" v-model="modelTab1.TO_DATE"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('process')" v-model="modelTab1.PROCESS" :lstData="dataListTab1.processList" item-text="TEXT" item-value="PK" :text_all="$t('all')"/>
            </v-col>
            <v-col md="6">
              <BaseSelect :label="$t('work_process')" v-model="modelTab1.WORK_PROCESS" :lstData="dataListTab1.workProcessList" item-text="TEXT" item-value="PK" :text_all="$t('all')"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('closing')" v-model="modelTab1.CLOSING_YN" :lstData="dataListTab1.closingList" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('confirm')" v-model="modelTab1.CONFIRM_YN" :lstData="dataListTab1.confirmList" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('confirm')" v-model="modelTab1.SET_CONFIRM_YN" :lstData="dataListTab1.setConfirmList" item-text="NAME" item-value="CODE" :text_all="$t('choose')">
                <template v-slot:append>
                  <BaseButton btn_type="icon" icon_type="set" @onclick="onAction('tab1SetConfirm')"/>
                </template>
              </BaseSelect>
            </v-col>
            <v-col md="10">
              <div class="d-flex justify-end">
                <BaseButton icon_type="search" @onclick="onAction('tab1Search1')"/>
                <BaseButton icon_type="save" @onclick="onAction('tab1Save1')"/>
                <BaseButton icon_type="delete" @onclick="onAction('tab1Delete1')"/>
              </div>
            </v-col>
            <v-col md="12">
              <DataGridView
                ref="grd1Tab1" :header="header.grd1Tab1" :autoresize="true" :max_height="heightGrdTab1" select_mode="Multiple"
                @cellClick="grd1Tab1Click"
                sel_procedure="LG_SEL_4045020_1"
                upd_procedure="LG_UPD_4045020_1"
                :filter_paras="[
                  model.FACTORY,
                  model.DATE,
                  modelTab1.ORDER_NO,
                  modelTab1.ITEM,
                  modelTab1.WI_NO,
                  modelTab1.FROM_DATE,
                  modelTab1.TO_DATE,
                  modelTab1.PROCESS,
                  modelTab1.WORK_PROCESS,
                  modelTab1.CLOSING_YN,
                  modelTab1.CONFIRM_YN
                ]"
                :update_paras="[
                  'MOLD_PK',
                  'WI_QTY',
                  'CONFIRM_YN',
                  'WORK_DT',
                  'WI_PK',
                  'OLD_CONFIRM',
                  'TLG_PR_FACTORY_PK',
                ]"
              />
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="4">
              <BaseInput :label="$t('copy_mat_from_wi_no')" v-model="modelTab1.WI_NO_COPY"/>
            </v-col>
            <v-col md="1">
              <div class="d-flex justify-start">
                <BaseButton icon_type="copy" @onclick="onAction('tab1Copy2')"/>
              </div>
            </v-col>
            <v-col md="7">
              <div class="d-flex justify-end">
                <BaseButton icon_type="new" @onclick="onAction('tab1Add2')"/>
                <BaseButton icon_type="save" @onclick="onAction('tab1Save2')"/>
                <BaseButton icon_type="delete" @onclick="onAction('tab1Delete2')"/>
              </div>
            </v-col>
          </v-row>
          <v-row dense>
            <v-col md="12">
              <DataGridView
                ref="grd2Tab1" :header="header.grd2Tab1" :autoresize="true" :max_height="heightGrdTab1"
                sel_procedure="LG_SEL_4045020_2"
                upd_procedure="LG_UPD_4045020_2"
                :filter_paras="[
                  modelTab1.WI_PK
                ]"
                :update_paras="[
                  'PK',
                  'TLG_WI_PLAN_PK',
                  'MAT_ITEM_PK',
                  'CONS_QTY',
                  'MAT_QTY',
                  'CHILD_MAIN_YN'
                ]"
              />
            </v-col>
          </v-row>
        </BaseTab>
      </BaseTabs>
    </v-col>
  </v-row>
  <ConfirmDialog ref="refConfirmTab1Save1" @onConfirm="onAction('tab1Save1Do')"/>
  <ConfirmDialog ref="refConfirmTab1Copy2" @onConfirm="onAction('tab1Copy2Do')"/>
  <ConfirmDialog ref="refConfirmTab1Save2" @onConfirm="onAction('tab1Save2Do')"/>
  <ConfirmDialog ref="refConfirmTab2Confirm1" @onConfirm="onAction('tab2Confirm1Do')"/>
  <ConfirmDialog ref="refConfirmTab2Confirm2" @onConfirm="onAction('tab2Confirm2Do')"/>
  <FreeItemDialog ref="refFreeItem" @callBackData="callBackFreeItem"/>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    FreeItemDialog: () => import("@/components/dialog/FreeItemDialog"),
  },

  data: () => ({
    header: {
      grd1Tab1: [],
      grd2Tab1: [],
      grd1Tab2: [],
      grd2Tab2: [],
    },
    dataList: {
      factoryList: [],
    },
    model: {
      FACTORY: null,
      DATE: null,
    },
    dataListTab1: {
      processList: [],
      workProcessList: [],
      confirmList: [],
      setConfirmList: [],
    },
    modelTab1: {
      ORDER_NO: null,
      ITEM: null,
      WI_NO: null,
      FROM_DATE: null,
      TO_DATE: null,
      PROCESS: null,
      WORK_PROCESS: null,
      CLOSING_YN: null,
      CONFIRM_YN: null,
      SET_CONFIRM_YN: null,
      WI_NO_COPY: null,

      WI_PK: null,
    },
    modelTab2: {
      WORK_PROCESS: null,
      MAT_ITEM: null,
      PRODUCT_ITEM: null,

      MAT_ITEM_PK: null,
      LINE_PK: null,
      WORK_PROCESS_PK: null,
    },
  }),

  watch: {
    async "modelTab1.PROCESS" (val) {
      this.dataListTab1.workProcessList = await this._callProcedure("LG_LST_4045020", ["WORK_PROCESS", this.modelTab1.PROCESS]);
      this.modelTab1.WORK_PROCESS = null;
    },
  },

  async created(){
      await this.initDataList();
      await this.initHeader();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdTab1() {
      return this.windowHeight * 0.3;
    },
    heightGrdTab2() {
      return this.windowHeight * 0.36;
    },
  },

  methods: {
    async onAction(action) {
      switch (action) {
        case "tab1SetConfirm":
          if (!this.modelTab1.SET_CONFIRM_YN) {
            this.showNotification(this.$t("warning"), this.$t("please_choose_confirm_yn"));
          }
          else{
            this.$refs.grd1Tab1.selectedDatas.forEach(data => {
              data._rowstatus = "u";
              data.CONFIRM_YN = this.modelTab1.SET_CONFIRM_YN;
            });
          }
          break;
        case "tab1Search1":
          this.$refs.grd1Tab1.loadData();
          break;
        case "tab1Save1":
          this.$refs.refConfirmTab1Save1.showConfirm(this.$t("do_you_want_to_update"));
          break;
        case "tab1Save1Do":
          this.$refs.grd1Tab1.saveData();
          break;
        case "tab1Delete1":
          this.$refs.grd1Tab1.deleteRows();
          break;
        case "tab1Delete1":
          this.$refs.grd1Tab1.deleteRows();
          break;
        case "tab1Search2":
          this.$refs.grd2Tab1.loadData();
          break;
        case "tab1Copy2":
          if (!this.$refs.grd1Tab1.selectedDatas.length) {
            this.showNotification(this.$t("warning"), this.$t("please_select_wi_first"));
          }
          else{
            this.$refs.refConfirmTab1Copy2.showConfirm(this.$t("do_you_want_to_copy_material_from_this_wi"));
          }
          break;
        case "tab1Copy2Do":
          await this._dsoCall({type: "process", updpro: "LG_PRO_4045020_1", para: [this.modelTab1.WI_NO_COPY, this.modelTab1.WI_PK]}, "process", true).then((res) => {
            this.onAction("tab1Search2");
          });
          break;
        case "tab1Add2":
          if (this.$refs.grd1Tab1.selectedDatas.length) {
            this.$refs.refFreeItem.dataGrid1 = [];
            this.$refs.refFreeItem.dataGrid2 = [];
            this.$refs.refFreeItem.dialogIsShow = true;
          }
          break;
        case "tab1Save2":
          this.$refs.refConfirmTab1Save2.showConfirm(this.$t("do_you_want_to_update"));
          break;
        case "tab1Save2Do":
          this.$refs.grd2Tab1.saveData();
          break;
        case "tab1Delete2":
          this.$refs.grd2Tab1.deleteRows();
          break;
        case "tab2Search1":
          this.$refs.grd1Tab2.loadData();
          break;
        case "tab2Confirm1":
          if (this.$refs.grd1Tab2.selectedDatas) {
            this.$refs.refConfirmTab2Confirm1.showConfirm(this.$t("do_you_want_to_confirm_out_request"));
          }
          break;
        case "tab2Confirm1Do":
          var MAT_PK_LIST = "", LINE_PK_LIST = "", WP_PK_LIST = "", EXEC_KEY = new Date().getTime().toString();
          this.$refs.grd1Tab2.selectedDatas.forEach(data => {
            if (data.MAT_QTY != data.REQED_QTY) {
              MAT_PK_LIST += "," + data.MAT_ITEM_PK;
              LINE_PK_LIST += "," + data.TLG_PB_LINE_PK;
              WP_PK_LIST += "," + data.TLG_PB_WORK_PROCESS_PK;
            }
          });
          await this._dsoCall({type: "process", updpro: "LG_PRO_4045020_2", para: [this.model.FACTORY, this.model.DATE, this.modelTab2.PRODUCT_ITEM, EXEC_KEY, MAT_PK_LIST, LINE_PK_LIST, WP_PK_LIST]}, "process", true).then((res) => {
            this.onAction("tab2Search1");
          });
          break;
        case "tab2View1":
          break;
        case "tab2Confirm2":
          if (this.$refs.grd1Tab2.selectedDatas) {
            this.$refs.refConfirmTab2Confirm2.showConfirm(this.$t("do_you_want_to_confirm_stock_transfer"));
          }
          break;
        case "tab2Confirm2Do":
          var MAT_PK_LIST = "", LINE_PK_LIST = "", WP_PK_LIST = "", EXEC_KEY = new Date().getTime().toString();
          var datas = this.$refs.grd1Tab2.selectedDatas;
          for (let i = 0; i < datas.length; i++) {
            if (datas[i].MAT_QTY != datas[i].TRANS_REQED_QTY) {
              // if (!datas[i].TRANS_OUT_WH_PK || !datas[i].INCOME_WH_PK) {
              //   this.showNotification(this.$t("warning"), this.$t("Please set Out/In Transfer W/H for line " + datas[i].LINE_NAME + " before Make Stock Transfer Request!"));
              //   return;
              // }
              // if (datas[i].TRANS_OUT_WH_PK == datas[i].INCOME_WH_PK) {
              //   this.showNotification(this.$t("warning"), this.$t("Out/In Transfer W/H for line " + datas[i].LINE_NAME + " must different, please check again!"));
              //   return;
              // }
              // if (datas[i].TRANS_OUT_WH_PK == datas[i].INCOME_WH_PK) {
              //   this.showNotification(this.$t("warning"), this.$t("Out/In Transfer W/H for line " + datas[i].LINE_NAME + " must different, please check again!"));
              //   return;
              // }
              MAT_PK_LIST += "," + datas[i].MAT_ITEM_PK;
              LINE_PK_LIST += "," + datas[i].TLG_PB_LINE_PK;
              WP_PK_LIST += "," + datas[i].TLG_PB_WORK_PROCESS_PK;
            }
          }
          await this._dsoCall({type: "process", updpro: "LG_PRO_4045020_3", para: [this.model.FACTORY, this.model.DATE, this.modelTab2.PRODUCT_ITEM, EXEC_KEY, MAT_PK_LIST, LINE_PK_LIST, WP_PK_LIST]}, "process", true).then((res) => {
            this.onAction("tab2Search1");
          });
          break;
        case "tab2View2":
          break;
        case "tab2Search2":
          this.$refs.grd2Tab2.loadData();
          break;
      }
    },

    async grd1Tab1Click(row){
      this.modelTab1.WI_PK = await row.data.WI_PK;
      this.onAction("tab1Search2");
    },

    async grd1Tab2Click(row){
      this.modelTab2.MAT_ITEM_PK = await row.data.MAT_ITEM_PK;
      this.modelTab2.LINE_PK = await row.data.TLG_PB_LINE_PK;
      this.modelTab2.WORK_PROCESS_PK = await row.data.TLG_PB_WORK_PROCESS_PK;
      this.onAction("tab2Search2");
    },

    callBackFreeItem(datas) {
      datas.forEach(data => {
        this.$refs.grd2Tab1.addRowStruct({
          TLG_WI_PLAN_PK: this.modelTab1.WI_PK,
          MAT_ITEM_PK: data.TLG_IT_ITEM_PK,
          ITEM_CODE: data.ITEM_CODE,
          ITEM_NAME: data.ITEM_NAME,
          UOM: data.UOM,
        });
      });
    },

    async initDataList() {
      this.dataList.factoryList = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
      this.dataListTab1.processList = await this._callProcedure("LG_LST_4045020", ["PROCESS", ""]);
      this.dataListTab1.workProcessList = await this._callProcedure("LG_LST_4045020", ["WORK_PROCESS", this.modelTab1.PROCESS]);
      this.dataListTab1.closingList = [{CODE: "Y", NAME: this.$t("Yes")}, {CODE: "N", NAME: this.$t("No")}];
      this.dataListTab1.confirmList = [{CODE: "Y", NAME: this.$t("Yes")}, {CODE: "N", NAME: this.$t("No")}];
      this.dataListTab1.setConfirmList = [{CODE: "Y", NAME: this.$t("Yes")}, {CODE: "N", NAME: this.$t("No")}];
    },

    initHeader() {
      this.header.grd1Tab1 = [
        {dataField: "WP_NAME", caption: this.$t("wp_name"), allowEditing: false, fixed: true},
        {dataField: "LINE_NAME", caption: this.$t("line_name"), allowEditing: false, fixed: true},
        {dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false, fixed: true},
        {dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, fixed: true},
        {dataField: "MOLD_CODE", caption: this.$t("mold_code"), allowEditing: false, fixed: true},
        {dataField: "WORK_SHIFT", caption: this.$t("work_shift"), allowEditing: false, fixed: true},
        {dataField: "WI_QTY", caption: this.$t("wi_qty"), allowEditing: false, formatFloat: 0, summaryType: "sum"},
        {dataField: "CONFIRM_YN", caption: this.$t("confirm_yn"), allowEditing: false, dataType: "checkbox"},
        {dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false},
        {dataField: "ITEM_CODE_1", caption: this.$t("item_code_1"), allowEditing: false},
        {dataField: "ITEM_NAME_1", caption: this.$t("item_name_1"), allowEditing: false},
        {dataField: "REVISION_NO", caption: this.$t("revision_no"), allowEditing: false},
        {dataField: "WI_NO", caption: this.$t("wi_no"), allowEditing: false},
        {dataField: "WORK_DT", caption: this.$t("work_dt"), allowEditing: false},
        {dataField: "REQ_QTY", caption: this.$t("req_qty"), allowEditing: false},
        {dataField: "RECEIVE_QTY", caption: this.$t("receive_qty"), allowEditing: false},
        {dataField: "STOP_YN", caption: this.$t("stop_yn"), allowEditing: false},
      ];
      this.header.grd2Tab1 = [
        {dataField: "ITEM_CODE", caption: this.$t("item_code"), allowEditing: false},
        {dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false},
        {dataField: "UOM", caption: this.$t("uom"), allowEditing: false},
        {dataField: "CONS_QTY", caption: this.$t("cons_qty"), allowEditing: true, formatFloat: 0},
        {dataField: "MAT_QTY", caption: this.$t("mat_qty"), allowEditing: true, formatFloat: 0},
        {dataField: "CHILD_MAIN_YN", caption: this.$t("child_main_yn"), allowEditing: false, dataType: "checkbox"},
      ];
      this.header.grd1Tab2 = [
        {dataField: "WP_NAME", caption: this.$t("wp_name"), allowEditing: false},
        {dataField: "LINE_NAME", caption: this.$t("line_name"), allowEditing: false},
        {dataField: "MAT_CODE", caption: this.$t("mat_code"), allowEditing: false},
        {dataField: "MAT_NAME", caption: this.$t("mat_name"), allowEditing: false},
        {dataField: "MAT_UOM", caption: this.$t("mat_uom"), allowEditing: false},
        {dataField: "MAT_QTY", caption: this.$t("mat_qty"), allowEditing: false, formatFloat: 2},
        {dataField: "REQED_QTY", caption: this.$t("reqed_qty"), allowEditing: false, formatFloat: 2},
        {dataField: "OUT_QTY", caption: this.$t("out_qty"), allowEditing: false, formatFloat: 2},
        {dataField: "BAL_QTY", caption: this.$t("bal_qty"), allowEditing: false, formatFloat: 2},
        {dataField: "TRANS_REQED_QTY", caption: this.$t("trans_reqed_qty"), allowEditing: false, formatFloat: 2},
        {dataField: "CUR_STOCK", caption: this.$t("cur_stock"), allowEditing: false, formatFloat: 2},
        {dataField: "TRANS_OUT_WH", caption: this.$t("trans_out_wh"), allowEditing: false},
        {dataField: "TRANS_IN_WH", caption: this.$t("trans_in_wh"), allowEditing: false},
      ];
      this.header.grd2Tab2 = [
        {dataField: "PO_NO", caption: this.$t("PO_NO"), allowEditing: false},
        {dataField: "ITEM_CODE", caption: this.$t("ITEM_CODE"), allowEditing: false},
        {dataField: "ITEM_NAME", caption: this.$t("ITEM_NAME"), allowEditing: false},
        {dataField: "CUST_ITEM_NM", caption: this.$t("CUST_ITEM_NM"), allowEditing: false},
        {dataField: "UOM", caption: this.$t("UOM"), allowEditing: false},
        {dataField: "WI_QTY", caption: this.$t("WI_QTY"), allowEditing: false},
        {dataField: "WORK_SHIFT", caption: this.$t("WORK_SHIFT"), allowEditing: false},
        {dataField: "LINE_NAME", caption: this.$t("LINE_NAME"), allowEditing: false},
        {dataField: "WH_NAME", caption: this.$t("WH_NAME"), allowEditing: false},
        {dataField: "MAT_QTY", caption: this.$t("MAT_QTY"), allowEditing: false, formatFloat: 2, summaryType: "sum"},
        {dataField: "CONS_QTY", caption: this.$t("CONS_QTY"), allowEditing: false, formatFloat: 5},
        {dataField: "REQ_OUT_YN", caption: this.$t("REQ_OUT_YN"), allowEditing: false, dataType: "checkbox"},
        {dataField: "TRANS_REQ_YN", caption: this.$t("TRANS_REQ_YN"), allowEditing: false, dataType: "checkbox"},
      ];
    },
  }
};
</script>
