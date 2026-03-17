<template>
<v-container fluid class="px-0 pt-0">
  <v-row align="center" justify="space-between" no-gutters v-show="true">
    <v-col :md="cols_left" class="pa-1 py-0" v-show="this.isShowLeft">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="1" class="px-2 py-1">

          </v-col>
          <v-col md="10" class="px-2 py-1">
            <v-card class="pt-0" width="100%" color="#6FA8DC">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="12" class="pt-0" align="center">
                  <b>{{ $t('company_sale_order') }}</b>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
          <v-col md="1" class="px-2 py-1">
            <v-btn class="ma-1" icon color="success" @click="onShowLeft" :disabled="isProcessing">
              <v-icon>{{ this.isLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
            </v-btn>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="3" class="px-2 py-1" align="right">
            <BaseSelect :label="$t('factory')" v-model="modelSearch1.P_FACTORY" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('from_date')" v-model="modelSearch1.P_FROM_DT" start />
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('to_date')" v-model="modelSearch1.P_TO_DT" default />
          </v-col>
          <v-col md="3" class="px-2 py-1">
            <BaseInput :label="$t('po_no')" v-model="modelSearch1.P_SO_NO" />
          </v-col>
          <v-col md="2" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdDetail01')" />
            </v-row>
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_2010160_01_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="heightGrd01" @cellClick="onCellCickgrdDetail01" :filter_paras="[ modelSearch1.P_FACTORY, modelSearch1.P_FROM_DT, modelSearch1.P_TO_DT, modelSearch1.P_SO_NO ]" :update_paras="[]" :header="headerLeft1" />
          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_2010160_02_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="heightGrd02" @setDataSource="onAfterLoadGrid('grdDetail03')" :filter_paras="[modelSearch2.P_MASTER_PK]" :update_paras="[ ]" :header="headerLeft2" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
    <v-col :md="cols_right" class="pa-1" v-show="this.isShowRight">
      <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="1" class="px-2 py-1">
            <v-btn class="ma-1" icon color="success" @click="onShowRight" :disabled="isProcessing">
              <v-icon>{{ this.isRight == true ? 'mdi-arrow-right-thick' : 'mdi-arrow-left-thick' }} </v-icon>
            </v-btn>
          </v-col>
          <v-col md="10" class="px-2 py-1">
            <v-card class="pt-0" width="100%" color="#6FA8DC">
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col md="12" class="pt-0" align="center">
                  <b>{{ $t('production_order') }}</b>
                </v-col>
              </v-row>
            </v-card>
          </v-col>
          <v-col md="1" class="px-2 py-1">

          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('from_date')" v-model="modelSearch2.P_FROM_DT" start />
          </v-col>
          <v-col md="2" class="px-2 py-1">
            <BaseDatePicker :label="$t('to_date')" v-model="modelSearch2.P_TO_DT" default />
          </v-col>
          <v-col md="3" class="px-2 py-1">
            <BaseInput :label="$t('so_no')" v-model="modelSearch2.P_SO_NO" />
          </v-col>

          <v-col md="5" class="px-2 py-1" align="right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdDetail03')" />
            </v-row>
          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail03" sel_procedure="LG_SEL_2010160_03_NOCACHE" upd_procedure="" select_mode="Single" :auto_load="false" :max_height="heightGrd02" @cellClick="onCellCickgrdDetail03" @setDataSource="onAfterLoadGrid('grdDetail03')" :filter_paras="[ modelSearch2.P_MASTER_PK, modelSearch2.P_FROM_DT, modelSearch2.P_TO_DT, modelSearch2.P_SO_NO ]" :update_paras="[
                            ]" :header="headerRight1" />

          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" no-gutters class="py-1">
          <v-col md="12" class="py-1">
            <DataGridView column-resizing-mode="widget" ref="grdDetail04" sel_procedure="LG_SEL_2010160_04_NOCACHE" upd_procedure="" select_mode="Multiple" :auto_load="false" :max_height="heightGrd02" @setDataSource="onAfterLoadGrid('grdDetail03')" :filter_paras="[modelSearch3.P_MASTER_PK]" :update_paras="[
                            ]" :header="headerRight2" />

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
    headerLeft1: [],
    headerLeft2: [],
    headerRight1: [],
    headerRight2: [],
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
      P_MASTER_PK: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SO_NO: "",
      P_PO_NO: "",
    },
    modelSearch3: {
      P_MASTER_PK: ""
    },

    isShowLeft: true,
    isShowRight: true,
    isLeft: false,
    isRight: false,
    cols_right: 6,
    cols_left: 6,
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
      return this.windowHeight * 0.38
    },
    heightGrd02() {
      return this.windowHeight * 0.38
    },
    heightLeft() {
      return this.windowHeight * 0.9
    },
  },

  watch: {

  },
  methods: {
    initHeader(){
      this.headerLeft1 = [
        { dataField: 'PK', caption: 'PK', allowEditing: false, visible: false },
        { dataField: 'PO_NO', caption: this.$t('po_no'), allowEditing: false },
        { dataField: 'ORDER_DT', caption: this.$t('order_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PARTNER', caption: this.$t('partner'), allowEditing: false },
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('so_no'), allowEditing: false },
      ]
      this.headerLeft2 = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'SO_ITEM_NO', caption: this.$t('so_item_no'), allowEditing: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'ORD_QTY', caption: this.$t('order_qty'), allowEditing: true, formatFloat: 0 },
      ]
      this.headerRight1 = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'PO_NO', caption: this.$t('co_po_no'), allowEditing: false },
        { dataField: 'PO_NO2', caption: this.$t('po_no'), allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('so_no'), allowEditing: false },
        { dataField: 'ORDER_DT', caption: this.$t('product_dt'), allowEditing: false, dataType: 'date' },
        { dataField: 'MAKE_WI_YN', caption: this.$t('make_wi'), allowEditing: false },
      ]
      this.headerRight2 = [
        { dataField: 'PK', caption: 'pk', allowEditing: false, visible: false },
        { dataField: 'SO_ITEM_NO', caption: this.$t('so_item_no'), allowEditing: false },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code'), allowEditing: false },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name'), allowEditing: false },
        { dataField: 'ORD_QTY', caption: this.$t('order_qty'), allowEditing: false, formatFloat: 0 },
        { dataField: 'ORDER_DT', caption: this.$t('product_dt'), allowEditing: false, dataType: 'date' },
        { dataField: 'WORK_PLAN_DATE', caption: this.$t('work_plan_dt'), allowEditing: false, dataType: 'date' },
        { dataField: 'WI_NO', caption: this.$t('wi_no'), allowEditing: false },
      ]
    },
    callBackData(obj) {
      if (obj == 1) {
        this.$refs.grdDetail01.loadData();
      }
    },

    onShowLeft() {
      this.isLeft = !this.isLeft;
      if (this.isLeft) {
        this.isShowRight = false;
        this.cols_right = 0;
        this.cols_left = 12;
      } else {
        this.isShowRight = true;
        this.cols_right = 6;
        this.cols_left = 6;
      }
    },
    onShowRight() {
      this.isRight = !this.isRight;
      if (this.isRight) {
        this.isShowLeft = false;
        this.cols_right = 12;
        this.cols_left = 0;
      } else {
        this.isShowLeft = true;
        this.cols_right = 6;
        this.cols_left = 6;
      }
    },

    onCellCickgrdDetail01(e) {
      this.modelSearch2.P_MASTER_PK = e.data.PK;
      this.$refs.grdDetail04.Clear();
      this.onSearch('grdDetail02');
      this.onSearch('grdDetail03');
    },
    onCellCickgrdDetail03(e) {
      this.modelSearch3.P_MASTER_PK = e.data.PK;
      this.onSearch('grdDetail04');
    },

    onCellDblCickgrdDetail01(e) {
      this.onMSelect('grdDetail01');
    },
    onAfterLoadGrid(pos) {
      switch (pos) {
        case 'grdDetail03':
          break;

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
        case 'grdDetail03':
          this.$refs.grdDetail03.loadData();
          break;
        case 'grdDetail04':
          this.$refs.grdDetail04.loadData();
          break;

      }
    },
    //============================================

    async onBodyInit() {
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
      this.dataList.lstFactory.push({ PK: "", TEXT: "" });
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

  }
}
</script>
