<template>
<v-container fluid class="pa-1">
  <v-row align="center" justify="center">
    <v-col cols="12">
      <v-card outlined tile class="pa-1">
        <v-row align="center" justify="space-between">
          <v-col md="1" sm="1" cols="12">
            <BaseSelect :label="$t('factory')" v-model="modelSearch1.P_FACTORY" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="1" sm="1" cols="12">
            <BaseDatePicker :label="$t('so_from_date')" v-model="modelSearch1.P_FROM_DT" start />
          </v-col>
          <v-col md="1" sm="1" cols="12">
            <BaseDatePicker :label="$t('so_to_date')" v-model="modelSearch1.P_TO_DT" default />
          </v-col>
          <v-col md="2" sm="2" cols="12">
            <BaseInput :label="$t('search_no')" v-model="modelSearch1.P_SEARCH_NO" />
          </v-col>
          <v-col md="2" sm="2" cols="12">
            <BaseInput :label="$t('partner')" v-model="modelSearch1.P_PARTNER" />
          </v-col>
          <v-col md="1" sm="1" cols="12">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch1.P_EMP_YN" />
          </v-col>
          <v-col md="1" sm="1" cols="12">
            <BaseInput :label="$t('records')" v-model="modelSearch1.RECORDS" number="0" />
          </v-col>
          <v-col md="3" sm="3" cols="12" class="text-right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="searchApprove" />
              <BaseButton icon_type="confirm" :btn_text="$t('approve')" :disabled="isProcessing" @onclick="onClickButton('btnApprove')" />
              <v-dialog v-model="dialogIsShow" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn :dark="isdark" small :disabled="isProcessing" v-bind="attrs" v-on="on" @click.native="onViewDetail1">{{ $t("view_detail") }}
                  </v-btn>
                </template>
                <v-card outlined tile v-resize="onResize">
                  <v-card-title class="headline grey lighten-2">{{ $t("sale_order_detail") }}
                  </v-card-title>
                  <v-container fluid class="pt-0">
                    <salesorder ref="refSalesOrder"> </salesorder>
                  </v-container>
                </v-card>
              </v-dialog>
            </v-row>
          </v-col>
        </v-row>
      </v-card>
    </v-col>
  </v-row>
  <!-- Data Table -->
  <v-row align="center" justify="center">
    <v-col md="12" class="pt-0">
      <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_2010031_1_NOCACHE" select_mode="Multiple" :auto_load="false" @setDataSource="onAfterLoadGrid(1)" @cellClick="onCellCickgrdDetail01" :max_height="300" :update_paras="[]" :filter_paras="[ modelSearch1.P_FACTORY, modelSearch1.P_FROM_DT, modelSearch1.P_TO_DT, modelSearch1.P_SEARCH_NO, modelSearch1.P_PARTNER, modelSearch1.P_EMP_PK, modelSearch1.P_EMP_YN, ]" :header="headerApprove" />
    </v-col>
  </v-row>

  <!-- Cancel -->
  <v-row align="center" justify="center">
    <v-col cols="12">
      <v-card outlined tile>
        <v-row align="center" justify="space-between">
          <v-col md="1" sm="1" cols="12">
            <BaseSelect :label="$t('factory')" v-model="modelSearch2.P_FACTORY" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col md="1" sm="1" cols="12">
            <BaseDatePicker :label="$t('so_from_date')" v-model="modelSearch2.P_FROM_DT" start />
          </v-col>
          <v-col md="1" sm="1" cols="12">
            <BaseDatePicker :label="$t('so_to_date')" v-model="modelSearch2.P_TO_DT" default />
          </v-col>
          <v-col md="2" sm="2" cols="12">
            <BaseInput :label="$t('search_no')" v-model="modelSearch2.P_SEARCH_NO" />
          </v-col>
          <v-col md="2" sm="2" cols="12">
            <BaseInput :label="$t('partner')" v-model="modelSearch2.P_PARTNER" />
          </v-col>

          <v-col md="1" sm="1" cols="12">
            <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch2.P_EMP_YN" />
          </v-col>
          <v-col md="1" sm="1" cols="12">
            <BaseInput :label="$t('records')" v-model="modelSearch2.RECORDS" number="0" />
          </v-col>
          <v-col md="3" sm="3" cols="12" class="text-right">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="searchCancel" />
              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onClickButton('btnCancel')" />
              <v-dialog v-model="dialog" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn :dark="isdark" small :disabled="isProcessing" v-bind="attrs" v-on="on" @click.native="onViewDetail2">{{ $t("view_detail") }}
                  </v-btn>

                </template>
                <v-card outlined tile v-resize="onResize">
                  <v-card-title class="headline grey lighten-2">{{ $t("sale_order_detail") }}
                  </v-card-title>
                  <v-container fluid class="pt-0">
                    <salesorder ref="refCancelSalesOrder"> </salesorder>
                  </v-container>
                </v-card>
              </v-dialog>
            </v-row>
          </v-col>
        </v-row>

      </v-card>
    </v-col>
  </v-row>

  <!-- Data Table -->
  <v-row align="center" justify="center">
    <v-col md="12" class="pt-0">
      <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_2010031_2_NOCACHE" select_mode="Single" :auto_load="false" @setDataSource="onAfterLoadGrid(2)" @cellClick="onCellCickgrdDetail02" :max_height="300" :filter_paras="[ modelSearch2.P_FACTORY, modelSearch2.P_FROM_DT, modelSearch2.P_TO_DT, modelSearch2.P_SEARCH_NO, modelSearch2.P_PARTNER, modelSearch2.P_EMP_PK, modelSearch2.P_EMP_YN, ]" :header="headerCancel" />
    </v-col>
  </v-row>

  <alert-dialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>

</v-container>
</template>

<script>
import salesorder from "@/pages/20/10/2010021";
import AlertDialog from '@/components/dialog/AlertDialog'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'

export default {
  layout: "default",
  middleware: "user",

  components: {
    AlertDialog,
    ConfirmDialog,
    salesorder
  },

  data: () => ({
    headerApprove:[],
    headerCancel:[],
    dataList: {
      lstFactory: [],
    },
    modelSearch1: {
      P_FACTORY: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SEARCH_NO: "",
      P_PARTNER: "",
      P_EMP_PK: "",
      P_EMP_YN: "Y",
      RECORDS: 0,
    },
    modelSearch2: {
      P_FACTORY: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SEARCH_NO: "",
      P_PARTNER: "",
      P_EMP_PK: "",
      P_EMP_YN: "Y",
      RECORDS: 0,
    },
    P_ARRAY_CO_M_PK: "",
    objClick: "",
    dialog: false,
    testDialog: "",
    TLG_CO_SALEORDER_M_PK: "",
    CANCEL_TLG_CO_SALEORDER_M_PK: "",
    dialogIsShow: false
  }),
created(){
  this.headerApprove = [
    {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false }, 
    {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false }, 
    {dataField: 'ORDER_DT',caption: this.$t('order_date'), allowEditing: false, dataType: 'date' }, 
    {dataField: 'ITEM_CODE',caption: this.$t('style_code'), allowEditing: false},  
    {dataField: 'ITEM_NAME',caption: this.$t('style_name'), allowEditing: false }, 
    {dataField: 'TOTAL_ORD_QTY',caption: this.$t('order_qty'), allowEditing: true }, 
    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },
    {dataField: 'APPROVED_BY',caption: this.$t('approve'), allowEditing: false },
    {dataField: 'CANCEL_BY',caption: this.$t('cancel'), allowEditing: false }
  ]
  this.headerCancel = [
    {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false}, 
    {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false}, 
    {dataField: 'ORDER_DT',caption: this.$t('order_date'), allowEditing: false, dataType: 'date' }, 
    {dataField: 'ITEM_CODE',caption: this.$t('style_code'), allowEditing: false},  
    {dataField: 'ITEM_NAME',caption: this.$t('style_name'), allowEditing: false }, 
    {dataField: 'TOTAL_ORD_QTY',caption: this.$t('order_qty'), allowEditing: true }, 
    {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },
    {dataField: 'APPROVED_BY',caption: this.$t('approve'), allowEditing: false },
    {dataField: 'CANCEL_BY',caption: this.$t('cancel'), allowEditing: false }
  ]
},
  mounted() {
    this.onBodyInit();
    this.modelSearch1.P_EMP_PK = this.user.THR_ABEMP_PK;
    this.modelSearch2.P_EMP_PK = this.user.THR_ABEMP_PK;
  },

  filters: {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGridApprove() {
      return this.windowHeight * 0.62
    },
    heightGridCancel() {
      return this.windowHeight * 0.2;
    },
  },

  methods: {
    onAfterLoadGrid(id) {
      if (id == 1) {
        this.modelSearch1.RECORDS = this.$refs.grdDetail01.getDataSource().length;
        this.TLG_CO_SALEORDER_M_PK = "";
      } else if (id == 2) {
        this.modelSearch2.RECORDS = this.$refs.grdDetail02.getDataSource().length;
        this.CANCEL_TLG_CO_SALEORDER_M_PK = "";
      }
    },

    onCellCickgrdDetail01(e) {
      this.TLG_CO_SALEORDER_M_PK = e.data.PK;
    },
    onCellCickgrdDetail02(e) {
      this.CANCEL_TLG_CO_SALEORDER_M_PK = e.data.PK;
    },

    searchApprove() {
      this.$refs.grdDetail01.loadData();
    },

    searchCancel() {
      this.$refs.grdDetail02.loadData();
    },

    /*NOTE: */
    onClickButton(obj) {
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }
      switch (obj) {

        case 'btnApprove':
          this.P_ARRAY_CO_M_PK = "";
          for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) {
            if (this.P_ARRAY_CO_M_PK == "") {
              this.P_ARRAY_CO_M_PK = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
            } else {
              this.P_ARRAY_CO_M_PK = this.P_ARRAY_CO_M_PK + "," + this.$refs.grdDetail01.getSelectRowsData()[i].PK;
            }
          }

          if (this.P_ARRAY_CO_M_PK == "") {
            this.$refs.alertDialog.showAlert("error", "Error", this.$t("you_must_select_one_po"));
            return false;
          } else {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_approve_this_po"));
          }

          break;
        case 'btnCancel':
          this.P_ARRAY_CO_M_PK = "";

          if (this.$refs.grdDetail02.getSelectRowsData().length > 0) {
            this.P_ARRAY_CO_M_PK = this.$refs.grdDetail02.getSelectRowsData()[0].PK;
          }

          if (this.P_ARRAY_CO_M_PK == "") {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("you_must_select_one_po"));
            return false;
          } else {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_cancel_this_po"), "warning");
          }

          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnApprove":
              this.onApprove();
              break;
            case "btnCancel":
              this.onCancel();
              break;

          }
      }
    },

    async onApprove() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_2010031_1",
        para: [this.P_ARRAY_CO_M_PK, this.user.PK, 'N'],
      };
      let row = await this._dsoCall(dso, 'update', false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.searchApprove();
      }
    },

    async onCancel() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_2010031_2",
        para: [this.P_ARRAY_CO_M_PK, this.modelSearch1.P_EMP_PK],
      };
      let row = await this._dsoCall(dso, 'update', false);
      if (row) {
        this.showNotification("success", "Information", this.$t("success"));
        this.searchApprove();
        this.searchCancel();
      }
    },

    onViewDetail1() {
      if (this.TLG_CO_SALEORDER_M_PK != "") {
        this.$refs.refSalesOrder.isShowLeft = true;
        this.$refs.refSalesOrder.isProcessing = false;
        this.$refs.refSalesOrder.isPopYN = true;
        this.$refs.refSalesOrder.onShowLeft();
        this.$refs.refSalesOrder.modelMaster.PK = this.TLG_CO_SALEORDER_M_PK;
        this.$refs.refSalesOrder.onUpdMaster("select");
      }

    },
    onViewDetail2() {

      if (this.CANCEL_TLG_CO_SALEORDER_M_PK != "") {
        this.$refs.refCancelSalesOrder.isShowLeft = true;
        this.$refs.refCancelSalesOrder.modelMaster.PK = this.CANCEL_TLG_CO_SALEORDER_M_PK;
        this.$refs.refCancelSalesOrder.onUpdMaster("select");
        this.$refs.refCancelSalesOrder.isProcessing = false;
        this.$refs.refCancelSalesOrder.isPopYN = true;
        this.$refs.refCancelSalesOrder.onShowLeft();
      }
    },

    async onBodyInit() {
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
      this.dataList.lstFactory.push({
        PK: "",
        TEXT: ""
      });
      //this.modelSearch1.P_FACTORY = ''

    },

  }
};
</script>
