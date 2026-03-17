<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-card class="pa-2 pt-0">
    <v-row align="center" justify="space-between" class="pt-2">
      <v-col md="2" class="pt-0">
        <BaseSelect :label="$t('company')" v-model="common.lstCompany" :lstData="dataList.lstCompany1" item-text="TEXT" item-value="PK" />
      </v-col>
      <v-col cols="1" class="pt-0">
        <BaseDatePicker v-model="common.dtDateFrom" start :label="$t('date_from')"></BaseDatePicker>
      </v-col>
      <v-col cols="1" class="pt-0">
        <BaseDatePicker v-model="common.dtDateTo" default :label="$t('date_to')"></BaseDatePicker>
      </v-col>
      <v-col md="2" class="pt-0">
        <BaseInput v-model="common.txtItemName" :label="$t('item')" readonly>
          <template v-slot:append>
            <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('ITEM1')" />
            <BaseButton icon_type="find" onlyIcon @onclick="onPopup('ITEM1')" />
          </template>
        </BaseInput>
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseInput  :label="$t('pallet_no')" v-model="common.pallet_no"></BaseInput>
      </v-col>
      <v-col md="1" class="pt-0">
        <BaseInput  :label="$t('box_barcode_no')" v-model="common.box_barcode_no"></BaseInput>
      </v-col>
      <v-col cols="3" class="pt-0">
        <v-row justify="end" class="mr-1">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)" />
        </v-row>
      </v-col>
    </v-row>
  </v-card>
  <v-row align="center" justify="space-between" class="pt-0">
    <v-col cols="12" class="pt-0">
      <DataGridView ref="grdDetail31" column-resizing-mode="widget" :auto_load="false" select_mode="MultipleHideBox" :max_height="this.windowHeight * 0.8" :header="dataList.headerGrid31" sel_procedure="LG_SEL_MEPD150_01_1_NOCACHE" :filter_paras="[ execkey03 ]" @onRowPrepared="onRowPreparedGrid31" />
    </v-col>
  </v-row>
  <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>

  <itemdialog ref="refItemDialog" @callBackData="callBackItem" />
</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";

import itemdialog from '@/pages/90/20/9020OTM070_POP_ITEM';
export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    itemdialog
  },
  data: () => ({
    isBegin: 1,
    dtMFrom: "",
    dtMTo: "",
    dtDateFrom: "",
    dtDateTo: "",
    dtYFrom: "",
    dtYTo: "",
    dtWFrom: "",
    dtWTo: "",
    headerGrid01: [],
    dataList: {
      headerGrid02: [],
      headerGrid03: [],
      headerGrid11: [],
      headerGrid12: [],
      headerGrid13: [],
      headerGrid21: [],
      headerGrid22: [],
      headerGrid23: [],
      headerGrid31: [],
      headerGrid32: [],
      headerGrid33: [],
      lstCompany1: [],
      lstWeek01: [],
      lstWeek02: [],
      lstWeekDF: [],
      lstWorkProcess: [],
      lstCCYConvert: [],
      pallet_no: [],
      lstShowYN: []
    },
    isShowMess: "N",
    selectedTab: "1",
    common: {
      dtDateFrom: "",
      dtDateTo: "",
      lstCompany: "",
      txtCustomerPK: "",
      txtCustomerName: "",
      txtItemPK: "",
      txtItemName: "",
      pallet_no: "",
      box_barcode_no: "",
    },

    lstHeader01: [],
    execkey01: "",
    execkey02: "",
    execkey03: "",
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */
  //   this.dataList.pallet_no = [
  //     { PK: "", TEXT: this.$t('all') }, 
  //     { PK: "1", TEXT: this.$t('save') }, 
  //     { PK: "3", TEXT: this.$t('confirm') }, 
  //     { PK: "4", TEXT: this.$t('prod_in') }, 
  //     { PK: "5", TEXT: this.$t('stock_out') }, 
  //     { PK: "2", TEXT: this.$t('cancel') }
  // ]
    this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
    //this.getListCodes();
    //this.GSF20_LG_SEL_WORK_PROCESS_01();
    this.limitHeight();
    // this.initView();
    this.getWorkProcess();
    //this.getWeekDF();
  },

  watch: {

  },

  mounted() {
    /*TODO: */
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01";
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {

    limitHeight() {
      this.limitHeight01 = this.windowHeight - 250;
      this.limitHeight02 = this.windowHeight - 250;
    },

    onAfterLoad(obj) {
      switch (obj) {
        case "12":
          this.$refs.grdDetail12.reFresh();
          break;
        case "13":
          this.$refs.grdDetail13.reFresh();
          break;
      }
    },

    onPopup(obj) {
      if (obj == "ITEM1") {
        this.$refs.refItemDialog.multiSelectMode = true;
        this.$refs.refItemDialog.dialogIsShow = true;
      }
    },
    onClearData(obj) {
      if (obj == "ITEM1") {
        this.common.txtItemPK = '';
        this.common.txtItemName = '';
      }
    },
    callBackItem(item) {
      if (item) {
        this.common.txtItemPK = item[0].PK;
        this.common.txtItemName = item[0].ITEM_CODE;
        for (var i = 1; i < item.length; i++) {
          this.common.txtItemPK = this.common.txtItemPK + "," + item[i].PK;
          this.common.txtItemName = this.common.txtItemName + "," + item[i].ITEM_CODE;
        }
        this.common.txtCustomerPK = "";
        this.common.txtCustomerName = "";
      }
    },

    processHeader(id) {
      this.headerGrid01 = [
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, width: 40, fixed: true }, 
        { dataField: "WORK_DATE", caption: this.$t("work_date"), allowEditing: false, width: 80, fixed: true, dataType: 'date' },  
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, width: 250, fixed: true }, 
        { dataField: "PALLET_NO", caption: this.$t("pallet_no"), allowEditing: false, width: 80, fixed: true }, 
        { dataField: "BOX_BARCODE_NO", caption: this.$t("box_barcode_no"), allowEditing: false, width: 120, fixed: true },
      ];
      let fieldCaption = "";
      let fieldName = "";
      let fieldWidth = 60;
      let next = 0;
      let i = 1;
      for (let i = 0; i < this.dataList.lstWorkProcess.length; i++) {
        fieldName = this.dataList.lstWorkProcess[i].PK;
        fieldCaption = this.dataList.lstWorkProcess[i].SHORT_NAME;
        if (this._hasValue(fieldCaption)) {
          this.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, i));
        }
      }

      this.headerGrid01.push(
        {
          caption: 'balance_barcode',
          alignment: 'center',         
          columns: [         
            { dataField: 'END_WP_NAME', caption: this.$t('work_process'), allowEditing: false, width: 130 }, 
            { dataField: 'END_GOOD_QTY', caption: this.$t('good_qty'), allowEditing: false, formatFloat: 0, width: 70 }
          ]
        }
      );
      this.dataList.headerGrid31 = [...this.headerGrid01];
      this.$refs.grdDetail31.reRender();

    },
    pushColumn(fieldName, fieldCaption, fieldWidth, i) {
      let col = {
        caption: fieldCaption,
        alignment: 'center',
        visible: this.dataList.lstShowYN[i].SHOW_YN == 'Y',
        columns: [         
          { dataField: 'C' + fieldName + '_01', caption: this.$t('good_qty'), allowEditing: false, formatFloat: 0, width: fieldWidth, visible: this.dataList.lstShowYN[i].SHOW_YN == 'Y' }, 
          { dataField: 'C' + fieldName + '_02', caption: this.$t('status'), allowEditing: false, width: fieldWidth, visible: this.dataList.lstShowYN[i].SHOW_YN == 'Y' }
        ]
      };
      return col;
    },
    initView() {
      this.headerGrid01 = [
        { dataField: "SEQ", caption: this.$t("seq"), allowEditing: false, width: 40, fixed: true }, 
        { dataField: "WORK_DATE", caption: this.$t("work_date"), allowEditing: false, width: 80, fixed: true }, 
        { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false, width: 250, fixed: true },  
        { dataField: "PALLET_NO", caption: this.$t("pallet_no"), allowEditing: false, width: 100, fixed: true }, 
        { dataField: "BOX_BARCODE_NO", caption: this.$t("box_barcode_no"), allowEditing: false, width: 120},
        {
          caption: "CASTING",
          alignment: 'center',
          columns: [          
            { dataField: "C53_01", caption: this.$t('good_qty'), allowEditing: false, formatFloat: 0, width: 85 }, 
            { dataField: "C53_02", caption: this.$t('status'), allowEditing: false, formatFloat: 0, width: 85 }
          ]
        },
        { dataField: "ZZZZ", caption: "-", allowEditing: false }
      ];
      this.dataList.headerGrid31 = [...this.headerGrid01];
    },

    OnSearch(obj) {
      this.getHeader01(obj);
    },

    onRowPreparedGrid31(e) {
      this.onRowPreparedGrid_ALL(e);
    },

    onRowPreparedGrid_ALL(e) {
      if (e.rowType === "data") {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599";
        } else if (e.data.ISTOTAL === 2) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#F9CB9C";
        }
      }
    },

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstCompany1.unshift({
        PK: "",
        TEXT: ""
      });
      this.common.lstCompany = "";
      // if (this.dataList.lstCompany1.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */
    async getWorkProcess() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_MEPD150_00_1_NOCACHE",
        para: null,
      };
      this.dataList.lstWorkProcess = await this._dsoCall(dso, "select", false);
      this.dataList.lstShowYN = [...this.dataList.lstWorkProcess];

      this.processHeader(1);

    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(['LGCM0100'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCCYConvert = lstCommoncode[0];
    },

    async getHeader01(obj) {

      const dso3 = {
        type: "list",
        selpro: "LG_PRO_MEPD150_01_1_NOCACHE",
        para: [this.common.lstCompany,
          this.common.dtDateFrom,
          this.common.dtDateTo,
          this.common.txtItemPK,
          this.common.pallet_no,
          this.common.box_barcode_no
        ]
      };
      this.dataList.lstShowYN = await this._dsoCall(dso3, "select", false);

      if (this.dataList.lstShowYN.length > 0) {
        if (Number(this.dataList.lstShowYN[0].HAS_DATA) == 1) {

          this.execkey03 = this.dataList.lstShowYN[0].EXECKEY;
          //this.$refs.grdDetail31.reRender();                 
          this.processHeader(1);
          this.$refs.grdDetail31.loadData();
        }
      }

    },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
