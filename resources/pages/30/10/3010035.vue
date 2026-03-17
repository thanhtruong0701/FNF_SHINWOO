<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-row no-gutters>
    <v-col md="12" fluid class="pa-1">
      <v-card class="pa-1" outlined tile>
        <v-row class="pt-1" dense>
          <v-col md="1">
            <BaseSelect :label="$t('date_type')" v-model="modelApprove.P_DATE_TYPE" :lstData="dataList.lstDateType" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="1">
            <BaseDatePicker start v-model="modelApprove.P_FROM_DT" :label="$t('from_date')"></BaseDatePicker>
          </v-col>
          <v-col md="1">
            <BaseDatePicker default v-model="modelApprove.P_TO_DT" :label="$t('to_date')"></BaseDatePicker>
          </v-col>

          <v-col md="2">
            <BaseInput :label="$t('search_no')" v-model="modelApprove.P_SEARCH_NO" />
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('item')" v-model="modelApprove.P_ITEM" />
          </v-col>
          <v-col md="2">
            <BaseSelect :label="$t('budget')" v-model="modelApprove.P_TLG_PO_DEPT_PK" :lstData="dataList.lstDept" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="1" style="text-align:center">
            <i style="color:red; "> {{ this.modelApprove.ITEMS }} {{ $t('records') }}</i>
          </v-col>
          <v-col md="3">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearchApprove')" :disabled="isProcessing" />
              <BaseButton icon_type="confirm" :btn_text="$t('approve')" @onclick="onClickButton('btnApprove')" :disabled="isProcessing" />
              <BaseButton icon_type="undelete" :btn_text="$t('return')" @onclick="onClickButton('btnReturn')" :disabled="isProcessing" />
              <BaseButton icon_type="view" :btn_text="$t('view_detail')" @onclick="onClickButton('btnViewDetailApprove')" :disabled="isProcessing" v-show="false" />
            </v-row>

          </v-col>
        </v-row>
        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <DataGridView column-resizing-mode="widget" ref="refGrdApprove" sel_procedure="LG_SEL_3010035_1" upd_procedure="" select_mode="Multiple" :auto_load="false" :max_height="heightGridApprove" @setDataSource="setDataSource1" :filter_paras="[this.modelApprove.P_DATE_TYPE, this.modelApprove.P_FROM_DT, this.modelApprove.P_TO_DT, this.modelApprove.P_TLG_PO_DEPT_PK, this.modelApprove.P_SEARCH_NO, this.modelApprove.P_ITEM]" :update_paras="[ 'PK' ]" :header="headerUp" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <v-row no-gutters>
    <v-col md="12" fluid class="pa-1">
      <v-card class="pa-2 py-0" outlined tile>
        <v-row class="pt-1" dense>
          <v-col md="1">
            <BaseSelect :label="$t('date_type')" v-model="modelCancel.P_DATE_TYPE" :lstData="dataList.lstDateType" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="1">
            <BaseDatePicker start v-model="modelCancel.P_FROM_DT" :label="$t('from_date')"></BaseDatePicker>
          </v-col>
          <v-col md="1">
            <BaseDatePicker default v-model="modelCancel.P_TO_DT" :label="$t('to_date')"></BaseDatePicker>
          </v-col>

          <v-col md="2">
            <BaseInput :label="$t('search_no')" v-model="modelCancel.P_SEARCH_NO" />
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('item')" v-model="modelCancel.P_ITEM" />
          </v-col>
          <v-col md="2">
            <BaseSelect :label="$t('budget')" v-model="modelCancel.P_TLG_PO_DEPT_PK" :lstData="dataList.lstDept" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="1" style="text-align:center">
            <i style="color:red; "> {{ this.modelCancel.ITEMS }} {{ $t('records') }}</i>
          </v-col>
          <v-col md="3">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearchCancel')" :disabled="isProcessing" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" @onclick="onClickButton('btnCancel')" :disabled="isProcessing" />
              <BaseButton icon_type="view" :btn_text="$t('view_detail')" @onclick="onClickButton('btnViewDetailCancel')" :disabled="isProcessing" v-show="false" />
            </v-row>

          </v-col>
        </v-row>

        <v-row align="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <DataGridView column-resizing-mode="widget" ref="refGrdCancel" sel_procedure="LG_SEL_3010035_2" upd_procedure="" select_mode="Multiple" :auto_load="false" :max_height="heightGridCancel" @setDataSource="setDataSource2" :filter_paras="[this.modelCancel.P_DATE_TYPE, this.modelCancel.P_FROM_DT, this.modelCancel.P_TO_DT, this.modelCancel.P_TLG_PO_DEPT_PK, this.modelCancel.P_SEARCH_NO, this.modelCancel.P_ITEM]" :update_paras="[ 'PK' ]" :header="headerDown" />
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <v-dialog v-model="isShowGDDialog" max-width="1500">
    <v-card outlined tile v-resize="onResize">
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('gd_dialog') }}</v-card-title>
      <v-container fluid class="pt-0">
        <GoodsDeliPage ref="refGDDialog"> </GoodsDeliPage>
      </v-container>
    </v-card>
  </v-dialog>
  <alert-dialog ref="alertDialog" />
</v-container>
</template>

<script>
import AlertDialog from '@/components/dialog/AlertDialog';
import GoodsDeliPage from '@/pages/50/10/5010020';

export default {

  layout: 'default',
  middleware: 'user',

  components: {
    GoodsDeliPage,
    'alert-dialog': AlertDialog,
  },

  data: () => ({
    headerUp: [],
    headerDown: [],
    modelApprove: {
      P_DATE_TYPE: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_TLG_PO_DEPT_PK: "",
      P_SEARCH_NO: "",
      P_ITEM: "",
      LST_PK: "",
      ITEMS: 0
    },

    modelCancel: {
      P_DATE_TYPE: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_TLG_PO_DEPT_PK: "",
      P_SEARCH_NO: "",
      P_ITEM: "",
      LST_PK: "",
      ITEMS: 0
    },

    dataList: {
      lstCompany: [],
      lstDept: [],
      lstDateType: []
    },

    dsGrdApprove: [],
    dsGrdCancel: [],

    isShowGDDialog: false,
    MasterPK: "",

  }),
  created() {
    let today = new Date();
    this.modelApprove.P_FROM_DT = this._plusdate(today, "", "d", -7);
    this.modelCancel.P_FROM_DT = this._plusdate(today, "", "d", -7);
    this.dataList.lstDateType = [{ PK: 1, TEXT: this.$t('req') }, { PK: 2, TEXT: this.$t('deli') }];
    this.onBodyInit();
    this.initHeader()
  },

  mounted() {

  },

  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    heightGridApprove() {
      return (this.windowHeight - 90) * 0.4
    },
    heightGridCancel() {
      return (this.windowHeight - 90) * 0.4
    },
  },

  methods: {
    initHeader(){
      this.headerUp = [
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false },
        { dataField: 'REQ_DATE', caption: this.$t('pr_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PR_NO', caption: this.$t('pr_no'), allowEditing: false },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('amount'), allowEditing: false, formatFloat: 0 },
        { dataField: 'CCY', caption: this.$t('ccy'), allowEditing: false },
        { dataField: 'BUDGET_NM', caption: this.$t('budget_nm'), allowEditing: false },
        { dataField: 'EMP_ID', caption: this.$t('emp_id'), allowEditing: false },
        { dataField: 'FULL_NAME', caption: this.$t('emp_name'), allowEditing: false },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: false },
        { dataField: 'CRT_BY', caption: this.$t('create_by'), allowEditing: false },
        { dataField: 'SUBMITTED_BY', caption: this.$t('submitted_by'), allowEditing: false },
        { dataField: 'APPROVED_BY', caption: this.$t('approved_by'), allowEditing: false },
        { dataField: 'CANCEL_BY', caption: this.$t('cancel_by'), allowEditing: false },
      ]
      this.headerDown = [
        { dataField: 'STATUS', caption: this.$t('status'), allowEditing: false },
        { dataField: 'REQ_DATE', caption: this.$t('pr_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'PR_NO', caption: this.$t('pr_no'), allowEditing: false },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('amount'), allowEditing: false, formatFloat: 0 },
        { dataField: 'CCY', caption: this.$t('ccy'), allowEditing: false },
        { dataField: 'BUDGET_NM', caption: this.$t('budget_nm'), allowEditing: false },
        { dataField: 'EMP_ID', caption: this.$t('emp_id'), allowEditing: false },
        { dataField: 'FULL_NAME', caption: this.$t('emp_name'), allowEditing: false },
        { dataField: 'DESCRIPTION', caption: this.$t('remark'), allowEditing: false },
        { dataField: 'CLOSE_YN', caption: this.$t('close_yn'), allowEditing: false },
        { dataField: 'CRT_BY', caption: this.$t('create_by'), allowEditing: false },
        { dataField: 'SUBMITTED_BY', caption: this.$t('submitted_by'), allowEditing: false },
        { dataField: 'APPROVED_BY', caption: this.$t('approved_by'), allowEditing: false },
        { dataField: 'CANCEL_BY', caption: this.$t('cancel_by'), allowEditing: false },
      ]
    },
    async onBodyInit() {

      this.dataList.lstDept = await this._execSQL("select pk,BUDGET_NM || ' * '|| BUDGET_LNM TEXT from TAC_ABBUDGET a where  del_if=0 AND LEAF_YN = 'T' order by BUDGET_NM");
      this.dataList.lstDept.unshift({ PK: "", TEXT: "" });

    },
    setDataSource1(e) {
      this.modelApprove.ITEMS = Number(this.$refs.refGrdApprove.getDataSource().length);
    },
    setDataSource2(e) {
      this.modelCancel.ITEMS = Number(this.$refs.refGrdCancel.getDataSource().length);
    },

    onClickButton(obj) {
      switch (obj) {
        case 'btnSearchApprove':
          this.$refs.refGrdApprove.loadData();
          break;
        case 'btnSearchCancel':
          this.$refs.refGrdCancel.loadData();
          break;
        case 'btnReturn':
          this.modelApprove.LST_PK = "";
          var arrRowSelected = this.$refs.refGrdApprove.getSelectRowsData();
          for (var i = 0; i < arrRowSelected.length; i++) {
            this.modelApprove.LST_PK += arrRowSelected[i].PK + (i < (arrRowSelected.length - 1) ? "," : "");
          }
          this.LG_PRO_3010035_1('update');
          break;
        case 'btnApprove':
          this.modelApprove.LST_PK = "";
          var arrRowSelected = this.$refs.refGrdApprove.getSelectRowsData();
          for (var i = 0; i < arrRowSelected.length; i++) {
            this.modelApprove.LST_PK += arrRowSelected[i].PK + (i < (arrRowSelected.length - 1) ? "," : "");
          }
          this.LG_PRO_3010035_2('update');
          break;
        case 'btnCancel':
          this.modelCancel.LST_PK = "";
          var arrRowSelected = this.$refs.refGrdCancel.getSelectRowsData();
          for (var i = 0; i < arrRowSelected.length; i++) {
            this.modelCancel.LST_PK += arrRowSelected[i].PK + (i < (arrRowSelected.length - 1) ? "," : "");
          }
          this.LG_PRO_3010035_3();
          break;
        case 'btnViewDetailApprove':
          return
          this.MasterPK = this.getPKGD('APPROVE');
          debugger
          if (this.MasterPK != "") {
            this.$refs.refGDDialog.modelMaster.PK = this.MasterPK;
            this.$refs.refGDDialog.isPopup = true;
            this.$refs.refGDDialog.isShowLeft = false;
            this.$refs.refGDDialog.DSO_LG_5010020_1('select');
            this.$refs.refGDDialog.DSO_LG_5010020_2("select");
          } else {
            this.showNotification("warning", "Information", this.$t("please_select_slip_to_view_detail"));
          }

          break;
        case 'btnViewDetailCancel':
          return
          this.MasterPK = this.getPKGD('CANCEL');
          if (this.MasterPK != "") {
            this.$refs.refGDDialog.modelMaster.PK = this.MasterPK;
            this.$refs.refGDDialog.isPopup = true;
            this.$refs.refGDDialog.DSO_LG_5010020_1('select');
            this.$refs.refGDDialog.DSO_LG_5010020_2("select");
          } else {
            this.showNotification("warning", "Information", this.$t("please_select_slip_to_view_detail"));
          }

          break;
      }
    },
    onSelectionChangedGrdApprove(e) {
      this.MasterPK = e.selectedRowsData.length > 0 ? e.selectedRowsData[0].PK : "";
    },
    onSelectionChangedGrdCancel(e) {
      this.MasterPK = e.selectedRowsData.length > 0 ? e.selectedRowsData[0].PK : "";
    },
    getPKGD(obj) {
      switch (obj) {
        case 'APPROVE':
          var arrRowSelected = this.$refs.refGrdApprove.instance.getSelectedRowsData();
          if (arrRowSelected.length > 0) {
            return arrRowSelected[0].PK;
          }
          break;
        case 'CANCEL':
          var arrRowSelected = this.$refs.refGrdCancel.instance.getSelectedRowsData();
          if (arrRowSelected.length > 0) {
            return arrRowSelected[0].PK;
          }
          break;
      }
      return "";
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch01":
          break;
        case "lstCompanySearch02":
          break;
      }
    },

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param
      };
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany.length > 0) {
        this.modelApprove.TCO_COMPANY_PK = this.dataList.lstCompany[0].PK;
        this.modelCancel.TCO_COMPANY_PK = this.dataList.lstCompany[0].PK;
      }

    },

    /*NOTE: */

    async LG_PRO_3010035_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_3010035_1',
        para: [this.modelApprove.LST_PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
        this.$refs.refGrdApprove.loadData();
        //this.$refs.refGrdCancel.loadData();
      }
    },
    async LG_PRO_3010035_2(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_3010035_2',
        para: [this.modelApprove.LST_PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
        this.$refs.refGrdApprove.loadData();
        this.$refs.refGrdCancel.loadData();
      }
    },
    async LG_PRO_3010035_3(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_3010035_3',
        para: [this.modelCancel.LST_PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t(row[0].RTN_MESS));
        this.$refs.refGrdApprove.loadData();
        this.$refs.refGrdCancel.loadData();
      }

    },
  }
}
</script>
