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
            <BaseInput :label="$t('po_no')" v-model="modelSearch1.P_PO_NO" />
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
          <v-col md="4" class="px-2 py-1" align="right">
            <BaseSelect :label="$t('plan_type')" v-model="modelSearch1.P_PLAN_TYPE" :lstData="dataList.lstPlanType" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="8" class="px-2 py-1">
            <v-row justify="begin" class="mr-1">
              <BaseButton icon_type="process" :btn_text="$t('auto_generate_1_1')" :disabled="isProcessing" @onclick="onPopGenerate" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_2010120_NOCACHE" upd_procedure="" select_mode="Multiple" :auto_load="false" :max_height="heightGrdUser" @cellClick="onCellCickgrdDetail01" @onSelectionChanged="selectionDataChanged" :filter_paras="[ modelSearch1.P_FACTORY, modelSearch1.P_FROM_DT, modelSearch1.P_TO_DT, modelSearch1.P_SO_NO, modelSearch1.P_PO_NO, modelSearch1.P_PARTNER, modelSearch1.P_ITEM, modelSearch1.P_PLAN_TYPE ]" :update_paras="[]" :header="headerLeft" />
          </v-col>
        </v-row>
        <v-divider class="my-2"></v-divider>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-1">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('delivery_date')" v-model="modelSet.DELIVERY_DATE" start />
          </v-col>
          <v-col md="1" class="px-2 py-1">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="onSetDate" />
            </v-row>
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseSelect :label="$t('plan_type')" v-model="modelSet.PLAN_TYPE" :lstData="dataList.lstPlanType2" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col md="1" class="px-2 py-1">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="set" :btn_text="$t('set')" :disabled="isProcessing" @onclick="onSetPlan" />
            </v-row>
          </v-col>
          <v-col md="6" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onAddNew" />
              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete" />
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSave" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="2" class="px-2 py-1">
            <v-btn class="ma-1" icon tile color="success" @click="onShowLeft" :disabled="isProcessing">
              <v-icon>{{ this.isShowLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
            </v-btn>
          </v-col>
          <v-col md="2" class="px-2 py-1">
            {{ $t('qty') }} {{ txtQty }}
          </v-col>

          <v-col md="4" class="px-2 py-1" align="right">

          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_2010120_1_NOCACHE" upd_procedure="LG_UPD_2010120_1" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrdMapp" @setDataSource="onAfterLoadGrid('grdDetail02')" :filter_paras="[modelSearch2.P_SO_DETAIL_PK_ARRAY]" 
            :update_paras="[ 'PK', 'PLAN', 'SLIP_NO', 'SEQ_NUM', 'PLAN_QTY', 'ITEM_CODE', 'PLAN_DATE', 'DESCRIPTION', 'CRT_BY', 'CRT_DT', 'MOD_BY', 'MOD_DT', 'TLG_IT_ITEM_PK', 'TLG_CO_SALEORDER_D_PK', 'PLAN_TYPE' ]" :header="headerRight" />

          </v-col>
        </v-row>
      </v-card>
    </v-col>

  </v-row>
  <generatedialog ref="refGenerateDialog" @callBackData="callBackData" />
</v-container>
</template>

<script>
import generatedialog from "@/pages/20/10/2010120_POP01";
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    generatedialog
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
      P_SO_DETAIL_PK_ARRAY: ""
    },
    isShowLeft: true,
    cols_right: 6,
    cols_left: 6,
    txtQty: 0,
    txtRefresh: 0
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
    this.initHeader();
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() {
      return this.windowHeight * 0.6
    },
    heightGrdEntry() {
      return this.windowHeight * 0.3
    },
    heightGrdMapp() {
      return this.windowHeight * 0.73
    },
    heightLeft() {
      return this.windowHeight * 0.85
    },
  },

  watch: {
    isShowLeft(val) {
      if (val) {
        this.cols_right = 6;
        this.cols_left = 6;
      } else {
        this.cols_right = 12;
        this.cols_left = 0;
      }
    }

  },
  methods: {
    initHeader(){
      this.headerLeft = [
        { dataField: 'TLG_CO_SALEORDER_M_PK', caption: this.$t('so_m_pk'), allowEditing: false, visible: false },
        { dataField: 'TLG_CO_SALEORDER_D_PK', caption: this.$t('so_d_pk'), allowEditing: false, visible: false },
        { dataField: 'TLG_IT_ITEM_PK', caption: this.$t('item_pk'), allowEditing: false, visible: false },
        { dataField: 'SLIP_NO', caption: this.$t('so_no'), allowEditing: false },
        { dataField: 'SEQ_NUM', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'CUST_ITEM_NAME', caption: this.$t('cust_name'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'ORD_UOM', caption: this.$t('ord uom'), allowEditing: false },
        { dataField: 'ORD_QTY', caption: this.$t('order_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'PLAN_QTY', caption: this.$t('planned_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'BAL_QTY', caption: this.$t('balance_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'VIRTUAL_NAME', caption: this.$t('customers_item'), allowEditing: false, formatFloat: 0 },
        { dataField: 'ETD', caption: this.$t('etd_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'ORDER_DT', caption: this.$t('so_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
        { dataField: 'ST_UOM', caption: this.$t('item_uom'), allowEditing: false },
        { dataField: 'ST_ORD_QTY', caption: this.$t('item_qty'), allowEditing: false },
        { dataField: 'PARTNER_ID', caption: this.$t('partner'), allowEditing: false },
      ]
      this.headerRight = [
        { dataField: 'PLAN', caption: this.$t('plan'), allowEditing: true },
        { dataField: 'SLIP_NO', caption: this.$t('so_no'), allowEditing: false },
        { dataField: 'SEQ_NUM', caption: this.$t('seq'), allowEditing: false },
        { dataField: 'PLAN_QTY', caption: this.$t('deli_qty'), allowEditing: true, formatFloat: 0 },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'PLAN_DATE', caption: this.$t('deli_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: true },
        {
          dataField: 'PLAN_TYPE', caption: this.$t('plan_type'), allowEditing: true,
          lookup: { dataSource: this.dataList.lstPlanType2, displayExpr: 'NAME', valueExpr: 'CODE' }
        },
      ]
    },
    selectionDataChanged({
      selectedRowsData
    }) {
      //this.selectedItemKeys = selectedRowsData;
      //console.log(selectedRowsData);
      if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {
        this.modelSearch2.P_SO_DETAIL_PK_ARRAY = "";
        for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) {
          if (this.modelSearch2.P_SO_DETAIL_PK_ARRAY == "") {
            this.modelSearch2.P_SO_DETAIL_PK_ARRAY = this.$refs.grdDetail01.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK;
          } else {
            this.modelSearch2.P_SO_DETAIL_PK_ARRAY = this.modelSearch2.P_SO_DETAIL_PK_ARRAY + "," + this.$refs.grdDetail01.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK;
          }
        }
        this.onSearch('grdDetail02');
      } else {
        this.$refs.grdDetail02.Clear();
      }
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
      //console.log(e);
      if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {
        this.modelSearch2.P_SO_DETAIL_PK_ARRAY = "";
        for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) {
          if (this.modelSearch2.P_SO_DETAIL_PK_ARRAY == "") {
            this.modelSearch2.P_SO_DETAIL_PK_ARRAY = this.$refs.grdDetail01.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK;
          } else {
            this.modelSearch2.P_SO_DETAIL_PK_ARRAY = this.modelSearch2.P_SO_DETAIL_PK_ARRAY + "," + this.$refs.grdDetail01.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK;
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
          let rows = this.$refs.grdDetail02.getDataSource().length;
          let total_qty = 0;
          for (var i = 0; i < rows; i++) {
            total_qty = total_qty + Number(this.$refs.grdDetail02.getDataSource()[i].PLAN_QTY);
          }

          this.txtQty = total_qty;
          break;

      }
    },

    //============================================
    onSetDate() {
      for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++) {
        this.$refs.grdDetail02.setCellValue("PLAN_DATE", this.modelSet.DELIVERY_DATE, this.$refs.grdDetail02.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK, "TLG_CO_SALEORDER_D_PK");
        //this.$refs.grdDetail02.getSelectRowsData()[i].PLAN_DATE = this.modelSet.DELIVERY_DATE;
      }
    },
    onSetPlan() {
      for (let i = 0; i < this.$refs.grdDetail02.getSelectRowsData().length; i++) {
        this.$refs.grdDetail02.setCellValue("PLAN_TYPE", this.modelSet.PLAN_TYPE, this.$refs.grdDetail02.getSelectRowsData()[i].TLG_CO_SALEORDER_D_PK, "TLG_CO_SALEORDER_D_PK");
        //this.$refs.grdDetail02.getSelectRowsData()[i].PLAN_TYPE = this.modelSet.PLAN_TYPE;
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
        insertRow.PK = "";
        insertRow.PLAN = "";
        insertRow.SLIP_NO = item.SLIP_NO;
        insertRow.SEQ_NUM = item.SEQ_NUM;
        insertRow.PLAN_QTY = item.BAL_QTY;
        insertRow.ITEM_CODE = item.ITEM_CODE;
        insertRow.PLAN_DATE = this.modelSet.DELIVERY_DATE;
        insertRow.DESCRIPTION = "";
        insertRow.CRT_BY = "";
        insertRow.CRT_DT = "";
        insertRow.MOD_BY = "";
        insertRow.MOD_DT = "";
        insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
        insertRow.TLG_CO_SALEORDER_D_PK = item.TLG_CO_SALEORDER_D_PK;
        insertRow.PLAN_TYPE = this.modelSet.PLAN_TYPE;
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
    }

  }
}
</script>
