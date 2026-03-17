<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-card class="pa-2 pt-0">
    <v-row align="center" justify="space-between" class="pt-2">
      <v-col md="1" class="pt-0">
        <BaseSelect :label="$t('factory')" v-model="modelSearch.lstFactory" :lstData="dataList.lstFactory" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseSelect :label="$t('date_type')" v-model="modelSearch.lstDateType" :lstData="dataList.lstDateType" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseDatePicker v-model="modelSearch.dtFrom" start :label="$t('date_from')"></BaseDatePicker>
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseDatePicker v-model="modelSearch.dtTo" default :label="$t('date_to')"></BaseDatePicker>
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseInput v-model="modelSearch.txtOrderNo" :label="$t('so_po_no')" />
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseInput :label="$t('bill_to')" v-model="modelSearch.txtBillToCode">
          <template v-slot:append>
            <BaseButton icon_type="find" onlyIcon @onclick="onPopup('DELI_TO')" />
          </template>
        </BaseInput>
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseSelect :label="$t('delivery')" v-model="modelSearch.lstDeliSearch" :lstData="dataList.lstDeliSearch" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseSelect :label="$t('close_yn')" v-model="modelSearch.lstCloseYN" :lstData="dataList.lstCloseYN" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col md="3" class="pt-0">
        <v-row align="center" justify="space-between" class="pt-0">
          <v-col md="2" class="pt-3">
            <BaseInput v-model="txtRecords" :label="$t('records')" number readonly />
          </v-col>
          <v-col md="9" class="pt-0">
            <v-row justify="end" class="mr-1">
              <BaseButton icon_type="search" :btn_text="$t('search')" onlyIcon :disabled="isProcessing" @onclick="onSearch(1)" />
              <BaseButton icon_type="process" :btn_text="modelSearch.lstCloseYN == 'N' ? $t('close') : $t('unclose')" :disabled="isProcessing" @onclick="onClickButton('btnUpdate')" />
              <v-dialog v-model="dialog" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn :dark="isdark" small :disabled="isProcessing" v-bind="attrs" v-on="on" @click.native="onViewDetail">{{ $t("view_detail") }}
                  </v-btn>
                </template>
                <v-card outlined tile v-resize="onResize">
                  <v-card-title class="headline grey lighten-2">{{ $t("sale_order_detail") }}
                  </v-card-title>
                  <v-container fluid class="pt-0">
                    <salteOrder ref="dialogSO"> </salteOrder>
                  </v-container>
                </v-card>
              </v-dialog>
            </v-row>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-card>
  <v-row align="center" justify="space-between" class="pt-0">
    <v-col cols="12" class="pt-0">
      <DataGridView ref="grdDetail01" column-resizing-mode="widget" :auto_load="false" select_mode="Multiple" :max_height="this.windowHeight * 0.8" sel_procedure="LG_SEL_2010190_NOCACHE" upd_procedure="LG_UPD_2010190" @onRowPrepared="onRowPreparedGrid11" @setDataSource="onAfterLoad" @cellClick="onCellCickgrdDetail01" :filter_paras="[ modelSearch.lstFactory, modelSearch.lstDateType, modelSearch.dtFrom, modelSearch.dtTo, modelSearch.txtOrderNo, modelSearch.lstDeliSearch, modelSearch.txtBillToCode, modelSearch.lstCloseYN ]" :update_paras="[ 'CHK', 'TLG_SA_SALEORDER_M_PK', 'CLOSE_YN', 'TLG_CO_SALEORDER_M_PK' ]" :header="header1" />
    </v-col>
  </v-row>
  <alert-dialog ref="alertDialog" />
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <partner-dialog ref="billtoDialog" @callBackData="mappingBillTo" />

</v-container>
</template>

<script>
import moment from "moment";
import salteOrder from "@/pages/20/10/2010021";
import AlertDialog from '@/components/dialog/AlertDialog'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import PartnerDialog from '@/components/dialog/PartnerDialog';
export default {
  layout: "default",
  middleware: "user",

  components: {
    AlertDialog,
    ConfirmDialog,
    PartnerDialog,
    salteOrder
  },
  data: () => ({
    header1: [],
    isBegin: 1,

    dataList: {

      lstDateType: [],
      lstFactory: [],
      lstDeliSearch: [],
      lstCloseYN: [],

    },
    isShowMess: "N",
    selectedTab: "1",

    txtRecords: 0,

    radType: '0',
    modelSearch: {
      lstFactory: '',
      txtDivisionPK: '',
      lstDateType: 'O',
      dtFrom: '',
      dtTo: '',
      txtOrderNo: '',
      lstDeliSearch: '',
      txtBillToCode: '',
      lstCloseYN: 'N',
    },
    TLG_CO_SALEORDER_M_PK: "",
    limitHeight01: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {

    this.dataList.lstDateType = [{ PK: 'O', TEXT: this.$t('order_date') }, { PK: 'ETD', TEXT: this.$t('etd_date') }];
    this.dataList.lstDeliSearch = [{ PK: '', TEXT: this.$t('all') }, { PK: 'Y', TEXT: this.$t('yes') }, { PK: 'N', TEXT: this.$t('no') }];
    this.dataList.lstCloseYN = [{ PK: 'Y', TEXT: this.$t('yes') }, { PK: 'N', TEXT: this.$t('no') }];
    this.onBodyInit();
    this.initHeader()
  },

  watch: {
    "modelSearch.lstCloseYN"(val) {
      this.onSearch(1);
    }
  },

  mounted() {

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {
    initHeader(){
      this.header1 = [
        { dataField: 'CHK', caption: this.$t('check'), width: '100', allowEditing: false, visible: false },
        { dataField: 'CLOSE_YN', caption: this.$t('close_yn'), width: '100', allowEditing: false },
        { dataField: 'SLIP_NO', caption: this.$t('slip_no_po'), width: '100', allowEditing: false },
        { dataField: 'ORDER_DT', caption: this.$t('order_date'), allowEditing: false, dataType: 'date' },
        { dataField: 'CUST', caption: this.$t('bill_to'), allowEditing: false },
        { dataField: 'STATUS', caption: this.$t('order_status'), allowEditing: false },
        { dataField: 'ITEMS', caption: this.$t('items'), allowEditing: false },
        { dataField: 'ORD_QTY', caption: this.$t('ord_qty'), allowEditing: false },
        { dataField: 'ITEM_AMOUNT', caption: this.$t('order_amt'), allowEditing: false, formatFloat: 2 },
        { dataField: 'TOTAL_AMOUNT', caption: this.$t('total_amt'), allowEditing: false, formatFloat: 2 },
        { dataField: 'DELI_QTY', caption: this.$t('deli_qty'), allowEditing: false },
        { dataField: 'DELI_AMT', caption: this.$t('deli_amt'), allowEditing: false, formatFloat: 2 },
        { dataField: 'DESCRIPTION', caption: this.$t('description'), allowEditing: false }
      ]
    },
    limitHeight() {
      this.limitHeight01 = this.windowHeight - 250;
    },

    onChangeDate(days) {
      let ToDate = new Date(this.modelSearch.dtTo.substring(0, 4), this.modelSearch.dtTo.substring(4, 6) - 1, this.modelSearch.dtTo.substring(6, 8));
      let FromDate = new Date();
      FromDate.setDate(ToDate.getDate() + days);
      this.modelSearch.dtFrom = moment(FromDate).format("YYYYMMDD");

    },

    onSearch(obj) {
      if (obj == '1') {
        this.$refs.grdDetail01.loadData();
      }
    },

    onAfterLoad() {
      this.txtRecords = this.$refs.grdDetail01.getDataSource().length;
      this.TLG_CO_SALEORDER_M_PK = "";
    },

    onRowPreparedGrid11(e) {
      if (e.rowType === "data") {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599";

        }
      }
    },
    onCellCickgrdDetail01(e) {
      this.TLG_CO_SALEORDER_M_PK = e.data.TLG_CO_SALEORDER_M_PK;
    },

    onClickButton(obj) {
      if (obj != 'btnAgreeCF') {
        this.objClick = obj;
      }
      switch (obj) {

        case 'btnUpdate':
          if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {
            for (let i = 0; i < this.$refs.grdDetail01.getDataSource().length; i++) {
              this.$refs.grdDetail01.getDataSource()[i].CHK = 'N';
              this.$refs.grdDetail01.getDataSource()[i]._rowstatus = '';
            }
            for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) {
              this.$refs.grdDetail01.getSelectRowsData()[i].CHK = 'Y';
              this.$refs.grdDetail01.getSelectRowsData()[i]._rowstatus = 'u';
            }
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_update"));
          } else {
            this.$refs.alertDialog.showAlert("error", "Error", this.$t("you_must_select_one_detail"));
            return false;
          }

          break;

        case "btnAgreeCF":
          switch (this.objClick) {
            case "btnUpdate":
              this.$refs.grdDetail01.saveData();
              break;

          }
      }
    },

    onPopup(obj) {
      this.$refs.billtoDialog.dialogIsShow = true;
    },
    mappingBillTo(item) {
      if (item) {
        this.modelSearch.txtBillToCode = item.PARTNER_ID;
      }
    },
    /*NOTE: */

    onViewDetail() {
      if (this.$refs.grdDetail01.getDataSource().length > 0 && this.TLG_CO_SALEORDER_M_PK != "") {
        this.$refs.dialogSO.isShowLeft = true;
        this.$refs.dialogSO.modelMaster.PK = this.TLG_CO_SALEORDER_M_PK;
        this.$refs.dialogSO.onUpdMaster('select');
        //this.$refs.dialogSO.DSO_GRD_2010020_2("select");
        this.$refs.dialogSO.isProcessing = false;
        this.$refs.dialogSO.isPopYN = true;
        this.$refs.dialogSO.onShowLeft();
      }
    },

    async onBodyInit() {
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);
      this.dataList.lstFactory.push({ PK: "", TEXT: "" });

      // let lstCommoncode = await this._getCommonCode2( ['LGSA1020'],  this.user.TCO_COMPANY_PK  );
      // this.dataList.lstDeliSearch = lstCommoncode[0];    
      // this.dataList.lstDeliSearch.unshift({CODE: "", NAME: ""}); 

    },

    async onReport() {
      let p_param = [
        this.modelSearch.lstFactory,
        this.modelSearch.txtDivisionPK,
        this.modelSearch.lstDateType,
        this.modelSearch.dtFrom,
        this.modelSearch.dtTo,
        this.modelSearch.txtOrderNo,
        this.modelSearch.lstDeliSearch,
        this.modelSearch.txtBillToCode,
        this.modelSearch.lstCloseYN,
        this.modelSearch.lstFactory,
        this.modelSearch.lstGridType
      ];
      let report_no = "01";
      let report_path = "";
      let report_name = "";
      let report_name_ext = "xlsx";
      let excel = [];

      switch (report_no) {
        case "01":
          report_path = "report/20/10/rpt_2010180_st01.xlsx";
          report_name = "rpt_2010180_st01." + report_name_ext;
          excel = [{
            sheet: 1,
            insertRange: [
              { range: "A1:T4", proc: "LG_RPT_COMPANY_INFO_02", params: [this.modelSearch.lstFactory], imageColumns: ["COM_PIC"] },
              { range: "A6:T6", proc: "LG_RPT_2010180_ST01_0_NOCACHE", params: [...p_param] }, //master
            ],
            insertRows: [{
              startRow: 9,
              proc: "LG_RPT_2010180_ST01_1_NOCACHE",
              params: [...p_param],
              subStyle: {
                font: {
                  bold: true
                },
                fill: {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: {
                    argb: 'FFE599'
                  },
                  bgColor: {
                    argb: 'FFE599'
                  }
                }
              }
            }],
          }, ];
          break;

        default:
          report_path = "";
          break;
      }

      if (!report_path) {
        this.showNotification( "danger", this.$t("please_select_report"), "", 4000 );
        return;
      }

      const res = await this.$axios.$get('/dso/makereport', {
        responseType: "blob",
        params: {
          template: report_path,
          excel: JSON.stringify(excel),
          convert: report_name_ext
        }
      });
      if (res) {
        this._ExcelSaveAs(res, report_name);
      } else {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }

    },

  }
};
</script>

<style>
.btn { min-width: 100px; min-height: 30px; max-width: 100px; max-height: 30px; }
</style>
