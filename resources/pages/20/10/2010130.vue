<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters v-show="true">
    <v-col :md="cols_left" class="pa-1 py-0" v-show="this.isShowLeft">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="4" class="px-2 py-1" align="right">
            <BaseSelect :label="$t('factory')" v-model="modelSearch1.P_FACTORY" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('from_date')" v-model="modelSearch1.P_FROM_DT" start />
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('to_date')" v-model="modelSearch1.P_TO_DT" default />
          </v-col>
          <v-col md="4" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdDetail01')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="6" class="px-2 py-1">
            <BaseInput :label="$t('so_no')" v-model="modelSearch1.P_SO_NO" />
          </v-col>
          <v-col md="6" class="px-2 py-1">
            <BaseInput :label="$t('po_num')" v-model="modelSearch1.P_PO_NO" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="6" class="px-2 py-1">
            <BaseInput :label="$t('partner_no')" v-model="modelSearch1.P_PARTNER" />
          </v-col>
          <v-col md="6" class="px-2 py-1">
            <BaseInput :label="$t('item')" v-model="modelSearch1.P_ITEM" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_2010130_NOCACHE" upd_procedure="" select_mode="Multiple" :auto_load="false" :max_height="heightGrd01" @cellClick="onCellCickgrdDetail01" :filter_paras="[ modelSearch1.P_FACTORY, modelSearch1.P_FROM_DT, modelSearch1.P_TO_DT, modelSearch1.P_SO_NO, modelSearch1.P_PO_NO, modelSearch1.P_PARTNER, modelSearch1.P_ITEM ]" :update_paras="[]" :header="headerLeft" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-1">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="2" class="px-2 py-1">
            <v-btn class="ma-1" icon tile color="success" @click="onShowLeft" :disabled="isProcessing">
              <v-icon>{{ this.isShowLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
            </v-btn>
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('prod_plan_dt')" v-model="modelSet.DELIVERY_DATE" start />
          </v-col>

          <v-col md="8" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onAddNew" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSave" />
              <BaseButton icon_type="approve" :btn_text="$t('approve')" :disabled="isProcessing" @onclick="onApprove" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onCancel" />
            </v-row>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_2010130_1_NOCACHE" upd_procedure="LG_UPD_2010130_1" select_mode="Multiple" :auto_load="false" :max_height="heightGrd02" @setDataSource="onAfterLoadGrid('grdDetail02')" :filter_paras="[modelSearch2.P_TLG_GD_PLAN_M_PK_ARRAY]" :update_paras="[ 'ITEM_CODE', 'PLAN_DATE', 'PLAN_QTY', 'TLG_IT_ITEM_PK', 'TLG_GD_PLAN_M_PK', 'TLG_CO_SALEORDER_D_PK', 'PK', 'STATUS', 'SO_ITEM_NO', 'SLIP_NO', 'WORK_PLAN_DATE' ]" :header="headerRight" />

          </v-col>
        </v-row>
      </v-card>
    </v-col>

  </v-row>
  <alert-dialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
</v-container>
</template>

<script>
import AlertDialog from '@/components/dialog/AlertDialog'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'

export default {
  layout: 'default',
  middleware: 'user',

  components: {
    AlertDialog,
    ConfirmDialog
  },

  data: () => ({
    headerLeft: [],
    headerRight: [],
    dataList: {
      lstFactory: [],
      lstPlanType: [],
      lstPlanType2: [],
      lstStorageType: [],
    },

    modelSearch1: {
      P_FACTORY: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SO_NO: "",
      P_PO_NO: "",
      P_PARTNER: "",
      P_ITEM: "",
      P_PLAN_TYPE: "ALL",
    },
    modelSet: {
      DELIVERY_DATE: "",
      PLAN_TYPE: ""
    },
    modelSearch2: {
      P_TLG_GD_PLAN_M_PK_ARRAY: ""
    },
    P_TLG_PRODUCTION_PLAN_PK: "",
    isShowLeft: true,
    cols_right: 7,
    cols_left: 5,
    txtQty: 0,
    txtRefresh: 0,
    objClick: ""
  }),

  mounted() {
    this.onResize();
  },

  created() {
    this.dataList.lstPlanType = [{ CODE: "ALL", NAME: "All Plan" }, { CODE: "01", NAME: "Actual Plan" }, { CODE: "02", NAME: "Temp Plan" }, ];
    this.dataList.lstPlanType2 = [{ CODE: "01", NAME: "Actual Plan" }, { CODE: "02", NAME: "Temp Plan" }];
    this.onBodyInit();
    //this.modelSearch1.P_PLAN_TYPE = "ALL";
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    //this.getListCodes();
    this.initHeader()
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrd01() {
      return this.windowHeight * 0.685
    },
    heightGrd02() {
      return this.windowHeight * 0.72
    },
    heightLeft() {
      return this.windowHeight * 0.85
    },
  },

  watch: {
    isShowLeft(val) {
      if (val) {
        this.cols_right = 7;
        this.cols_left = 5;
      } else {
        this.cols_right = 12;
        this.cols_left = 0;
      }
    }

  },
  methods: {
    initHeader(){
      this.headerLeft = [
        { dataField: 'TLG_GD_PLAN_M_PK', caption: 'plan_m_pk', allowEditing: false, visible: false },
        { dataField: 'SLIP_NO', caption: this.$t('so_no'), allowEditing: false },
        { dataField: 'BUYER', caption: this.$t('buyer'), allowEditing: false },
        { dataField: 'SEQ_NUM', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'PLAN_QTY', caption: this.$t('deli_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'PLAN_DETAIL_QTY', caption: this.$t('plan_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'BAL_QTY', caption: this.$t('balance_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'PLAN_DATE', caption: this.$t('deli_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false },
        { dataField: 'CRT_BY', caption: this.$t('crt_by'), allowEditing: false, visible: false },
        { dataField: 'CRT_DT', caption: this.$t('crt_dt'), allowEditing: false, visible: false },
        { dataField: 'MOD_BY', caption: this.$t('mod_by'), allowEditing: false, visible: false },
        { dataField: 'MOD_DT', caption: this.$t('mod_dt'), allowEditing: false, visible: false },
        { dataField: 'TLG_CO_SALEORDER_D_PK', caption: 'so_d_pk', allowEditing: false, visible: false },
        { dataField: 'TLG_IT_ITEM_PK', caption: 'item_pk', allowEditing: false, visible: false },
      ]
      this.headerRight = [
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'PLAN_DATE', caption: this.$t('plan_date'), allowEditing: true, dataType: 'date' },
        { dataField: 'PLAN_QTY', caption: this.$t('qty'), allowEditing: true, formatFloat: 0 },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false },
        { dataField: 'SO_ITEM_NO', caption: this.$t('so_item_no'), allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_no'), allowEditing: false },
        { dataField: 'WORK_PLAN_DATE', caption: this.$t('work_plan_date'), allowEditing: true, dataType: 'date' },
      ]
    },
    callBackData(obj) {
      if (obj == 1) {
        this.$refs.grdDetail01.loadData();
      }
    },

    onPopGenerate() {
      this.$refs.refGenerateDialog.dialogIsShow = true;
    },

    onShowLeft() {
      this.isShowLeft = !this.isShowLeft;
    },

    onCellCickgrdDetail01(e) {
      if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {
        this.modelSearch2.P_TLG_GD_PLAN_M_PK_ARRAY = "";
        for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) {
          if (this.modelSearch2.P_TLG_GD_PLAN_M_PK_ARRAY == "") {
            this.modelSearch2.P_TLG_GD_PLAN_M_PK_ARRAY = this.$refs.grdDetail01.getSelectRowsData()[i].TLG_GD_PLAN_M_PK;
          } else {
            this.modelSearch2.P_TLG_GD_PLAN_M_PK_ARRAY = this.modelSearch2.P_TLG_GD_PLAN_M_PK_ARRAY + "," + this.$refs.grdDetail01.getSelectRowsData()[i].TLG_GD_PLAN_M_PK;
          }
        }
        this.onSearch('grdDetail02');
      } else {
        this.$refs.grdDetail02.Clear();
      }

    },

    onCellDblCickgrdDetail01(e) {
      this.onMSelect('grdDetail01');
    },
    onAfterLoadGrid(pos) {
      switch (pos) {
        case 'grdDetail02':
          break;

      }
    },

    //============================================
    onSetDate() {
      for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++) {
        this.$refs.grdDetail02.getSelectRowsData()[i].PLAN_DATE = this.modelSet.DELIVERY_DATE;
      }
    },
    onSetPlan() {
      for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++) {
        this.$refs.grdDetail02.getSelectRowsData()[i].PLAN_TYPE = this.modelSet.PLAN_TYPE;
      }
    },

    //============================================
    onSearch(pos) {
      switch (pos) {
        case 'grdDetail01':
          this.$refs.grdDetail01.loadData();
          break;
        case 'grdDetail02':
          this.$refs.grdDetail02.loadData();
          break;

      }
    },
    //============================================
    onAddNew() {
      let selectRows = 0;

      selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
      if (selectRows == 0) {
        this.showNotification("danger", this.$t("pls_select_so_detail_first"), "");
        return;
      }

      this.$refs.grdDetail01.getSelectRowsData().forEach(item => {
        let insertRow = {};
        insertRow.ITEM_CODE = item.ITEM_CODE;
        insertRow.PLAN_DATE = this.modelSet.DELIVERY_DATE;
        insertRow.PLAN_QTY = item.BAL_QTY;
        insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
        insertRow.TLG_GD_PLAN_M_PK = item.TLG_GD_PLAN_M_PK;
        insertRow.TLG_CO_SALEORDER_D_PK = item.TLG_CO_SALEORDER_D_PK;
        insertRow.PK = "";

        this.$refs.grdDetail02.addRowStruct(insertRow);
      });

    },
    //============================================

    onDelete() {
      this.$refs.grdDetail02.deleteRows();
    },
    //==================================================
    onUnDelete() {

      this.$refs.grdDetail02.unDeleteRows();
    },
    //===============================================
    onSave() {
      this.$refs.grdDetail02.saveData();
    },

    async onBodyInit() {
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
      this.dataList.lstFactory.push({
        PK: "",
        TEXT: ""
      });
      //this.modelSearch1.P_FACTORY = ''

    },
    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstFactory = await this._dsoCall(dso, "select", false);
      if (this.lstFactory.length > 0) {
        this.lstFactory = this.lstFactory[0]["PK"];
      }
    },
    async getListCodes() {
      //let lstCommoncode = await this._getCommonCode2( ['CODC0010', 'LGIN0220'],   this.user.TCO_COMPANY_PK  );
      // this.lstPlanType = lstCommoncode[0];
      // this.lstStorageType = lstCommoncode[1];

      // this.lstPlanType.unshift({ CODE: "", NAME: "All" });  

      // this.onSearch('grdDetail01');
    },

    onClickButton(obj) {

      if (obj == 'btnAgreeCF') {
        if (this.objClick == "APPROVE") {

          this.onProcess('APPROVE');
        } else if (this.objClick == "CANCEL") {
          this.onProcess('CANCEL');
        }

      }
    },

    async onProcess(p_action) {
      if (p_action == 'APPROVE') {
        const dso = {
          type: "process",
          updpro: "LG_PRO_2010130_APPROVE",
          para: [this.P_TLG_PRODUCTION_PLAN_PK],
        };
        let row = await this._dsoCall(dso, 'update', false);
        if (row) {
          this.txtRefresh = 1;
          this.showNotification("success", "Information", this.$t("success"));
          this.onCellCickgrdDetail01(null);
        }
      } else if (p_action == 'CANCEL') {
        const dso = {
          type: "process",
          updpro: "LG_PRO_2010130_CANCEL",
          para: [this.P_TLG_PRODUCTION_PLAN_PK],
        };
        let row = await this._dsoCall(dso, 'update', false);
        if (row) {
          this.txtRefresh = 1;
          this.showNotification("success", "Information", this.$t("success"));
          this.onCellCickgrdDetail01(null);
        }
      }
    },

    onApprove() {
      if (this.$refs.grdDetail02.getSelectRowsData().length > 0) {
        this.P_TLG_PRODUCTION_PLAN_PK = "";
        for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++) {
          if (this.P_TLG_PRODUCTION_PLAN_PK == "") {
            this.P_TLG_PRODUCTION_PLAN_PK = this.$refs.grdDetail02.getSelectRowsData()[i].PK;
          } else {
            this.P_TLG_PRODUCTION_PLAN_PK = this.P_TLG_PRODUCTION_PLAN_PK + "," + this.$refs.grdDetail02.getSelectRowsData()[i].PK;
          }
        }

        if (this.P_TLG_PRODUCTION_PLAN_PK != "") {
          this.objClick = "APPROVE";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_approve"));
        }
      } else {

        this.showNotification("danger", this.$t("pls_select_detail_first"), "");
      }
    },

    onCancel() {
      if (this.$refs.grdDetail02.getSelectRowsData().length > 0) {
        this.P_TLG_PRODUCTION_PLAN_PK = "";
        for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++) {
          if (this.P_TLG_PRODUCTION_PLAN_PK == "") {
            this.P_TLG_PRODUCTION_PLAN_PK = this.$refs.grdDetail02.getSelectRowsData()[i].PK;
          } else {
            this.P_TLG_PRODUCTION_PLAN_PK = this.P_TLG_PRODUCTION_PLAN_PK + "," + this.$refs.grdDetail02.getSelectRowsData()[i].PK;
          }
        }

        if (this.P_TLG_PRODUCTION_PLAN_PK != "") {
          this.objClick = "CANCEL";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_cancel"));
        }
      } else {
        this.showNotification("danger", this.$t("pls_select_detail_first"), "");
      }
    },

  }
}
</script>
