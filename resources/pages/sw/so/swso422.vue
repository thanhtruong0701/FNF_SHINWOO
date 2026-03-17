<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-1 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">
        <v-col md="2" class="pt-0">
          <BaseSelect :label="$t('Customer')" v-model="tab01.lstCompany" :lstData="dataList.lstCompany" :text_all="$t('select_all')" item-text="NAME" item-value="CODE" />
        </v-col>
        <v-col md="2" class="pt-0">
          <BaseSelect :label="$t('Location')" v-model="tab01.lstLocation" :lstData="dataList.lstLocation" item-text="TEXT" item-value="PK" />
        </v-col>
        <v-col md="1" class="pt-0">
          <BaseSelect :label="$t('Date Type')" v-model="tab01.selectedDateType" :lstData="dataList.selectedDateType" item-text="TEXT" item-value="PK" />
        </v-col>
        <v-col md="1" class="pt-0">
          <BaseDatePicker v-model="tab01.dtOrderFrom" default :label="$t('order_date')"></BaseDatePicker>
        </v-col>
        <v-col md="1" class="pt-0">
          <BaseDatePicker v-model="tab01.dtOrderTo" default :label="$t('order_date')"></BaseDatePicker>
        </v-col>
        <v-col md="1" class="pt-0">
          <v-text-field clearable dense hide-details :label="$t('Container')" @keypress.enter="OnSearch(1)" v-model="tab01.txtOrderNo"></v-text-field>
        </v-col>
        <v-col md="2" class="pt-0">
          <BaseSelect :label="$t('Label_Type')" v-model="tab01.lstLabelType" :lstData="dataList.lstLabelType" :text_all="$t('select_all')" item-text="NAME" item-value="CODE" />
        </v-col>
      </v-row>

      <v-row align="center" justify="space-between" class="pt-0">
        <v-col md="2" class="pt-0">
          <v-row no-gutters>
            <v-col>
              <BaseInput v-model="tab01.txtContainer" :label="$t('PO_SW_01')"> </BaseInput>
            </v-col>
            <v-col cols="auto">
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set-container')" :disabled="isProcessing" @onclick="onSetCellValue('PO_SW_01', tab01.txtContainer)" class="ml-2" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class="pt-0">
          <v-row no-gutters>
            <v-col>
              <BaseInput v-model="tab01.txtCMB" :label="$t('PO_SW_02')"> </BaseInput>
            </v-col>
            <v-col cols="auto">
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set-CBM')" :disabled="isProcessing" @onclick="onSetCellValue('PO_SW_02', tab01.txtCMB)" class="ml-2" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class="pt-0">
          <v-row no-gutters>
            <v-col>
              <BaseInput v-model="tab01.txtUnit" :label="$t('ATTN')"> </BaseInput>
            </v-col>
            <v-col cols="auto">
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set-UNIT')" :disabled="isProcessing" @onclick="onSetCellValue('ATTN', tab01.txtUnit)" class="ml-2" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="3" class="pt-0">
          <v-row no-gutters>
            <v-col>
              <BaseSelect :label="$t('LOCATION')" v-model="tab01.txtDESCRIPTION" :lstData="dataList.txtDESCRIPTION" item-text="TEXT" item-value="PK" />
            </v-col>
            <v-col cols="auto">
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set-LOCATION')" :disabled="isProcessing" @onclick="onSetCellValue('DESCRIPTION', tab01.txtDESCRIPTION)" class="ml-2" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="3" class="pt-0">
          <v-row no-gutters>
            <v-col>
              <BaseDatePicker v-model="tab01.dtDelivery_SW" default :label="$t('delivery_date_sw')"></BaseDatePicker>
            </v-col>
            <v-col cols="auto">
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set-DELIVERY-DATE')" :disabled="isProcessing" @onclick="onSetCellValue('DELIVERY_DATE_SW', tab01.dtDelivery_SW)" class="ml-2" />
            </v-col>
          </v-row>
        </v-col>
      </v-row>

      <!-- Row for remaining buttons -->
      <v-row justify="end" class="mt-0">
        <v-col cols="12" class="d-flex justify-end">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)" class="mr-2" />
          <!--<BaseButton icon_type="add" :btn_text="$t('AddNew')" :disabled="isProcessing" @onclick="onAdd()" class="mr-2" />
          <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="OnSave()" class="mr-2" />
          <BaseButton icon_type="delete" :btn_text="$t('DELECT')" :disabled="isProcessing" @onclick="onDelete()" class="mr-2" />
          <BaseButton icon_type="excel" :btn_text="$t('excel')" :disabled="isProcessing" @onclick="onReport2" class="mr-2" />
          <BaseButton icon_type="excel" :btn_text="$t('Container')" :disabled="isProcessing" @onclick="onReport1" class="mr-2" />-->
          <BaseButton icon_type="excel" :btn_text="$t('excel-2')" :disabled="isProcessing" @onclick="onReport_1" />
        </v-col>
      </v-row>
    </v-card>

    <v-card class="pt-0">
      <v-row align="center" justify="space-between" class="pt-0">
        <v-col cols="12" class="pt-0">
          <DataGridView column-resizing-mode="widget" ref="grdDetail11" select_mode="Multiple" :autocheckbox="false" :data-source="gridData" :columns="dataList.headerGrid11" :auto_load="false" :gridfilter="false" @cell-value-changed="onCellValueChanged" :max_height="this.windowHeight * 0.65" sel_procedure="SW_SEL_SWSO422" upd_procedure="SW_UPD_SWSO422" @onRowPrepared="onRowPreparedGrid11" :filter_paras="[tab01.lstCompany, tab01.lstLocation, tab01.selectedDateType, tab01.dtOrderFrom, tab01.dtOrderTo, tab01.txtOrderNo, tab01.lstLabelType]" :update_paras="['PK', 'PO_SW_01', 'PO_SW_02', 'ATTN']" :header="dataList.headerGrid11" />
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
import 'devextreme/dist/css/dx.common.css';
import 'devextreme/dist/css/dx.light.css';
import { DxDataGrid } from 'devextreme-vue/data-grid';
import { format } from 'date-fns';
export default {
  layout: 'default',
  middleware: 'user',

  components: {},
  data: () => ({
    lastEditedRowIndex: -1,
    isBegin: 1,
    gridData: [],
    dataList: {
      headerGrid01: [],
      headerGrid11: [],

      lstLocation: [],
      lstLabelType: [],
      lstCompany: [],
      selectedDateType: [],
      txtDESCRIPTION: [],
      dtOrderTo: []
    },
    isShowMess: 'N',
    selectedTab: '1',
    tab01: {
      lstCompany: '',
      selectedDateType: '',
      lstLocation: '',
      lstLabelType: '',
      dtOrderFrom: '',
      txtBasicCCY: '',
      txtOrderNo: '',
      txtContainer: '',
      txtCMB: '',
      txtUnit: '',
      txtDESCRIPTION: '',
      dtDelivery_SW: '',
      lstCCY: '',
      txtExRateFrom: '',
      txtCustomerName: '',
      txtLocationName: '',
      dtOrderTo: '',
      txtExRateTo: ''
    },

    lstHeader01: [],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: '',
    cellDblClickgrdDetail01: {}
  }),
  async created() {
    [this.dataList.lstCompany, this.dataList.lstLabelType] = await this._getCommonCode2(['SZ008', 'SWSO421']);
    //[this.dataList.lstLabelType] = await this._getCommonCode2(["SZ008"]);
    //this.dataList.lstCompany = [{PK: '', TEXT: 'ALL'},{PK: 'PANKO', TEXT: 'PANKO'}, {PK: 'NOBLAND', TEXT: 'NOBLAND'}, {PK: 'YUPOONG', TEXT: 'YUPOONG'}, {PK: 'YAKJIN', TEXT: 'YAKJIN TRADING'}];
    this.dataList.lstLocation = [
      { PK: '', TEXT: 'ALL' },
      { PK: 'HÀ NỘI', TEXT: 'HÀ NỘI' },
      { PK: 'HỒ CHÍ MINH', TEXT: 'HỒ CHÍ MINH' },
      { PK: 'QUẢNG NAM', TEXT: 'QUẢNG NAM' },
      { PK: 'ĐỒNG NAI', TEXT: 'ĐỒNG NAI' },
      { PK: 'LONG AN', TEXT: 'LONG AN' }
    ];

    this.dataList.txtDESCRIPTION = [
      { PK: '', TEXT: 'ALL' },
      { PK: 'HÀ NỘI', TEXT: 'HÀ NỘI' },
      { PK: 'HỒ CHÍ MINH', TEXT: 'HỒ CHÍ MINH' },
      { PK: 'QUẢNG NAM', TEXT: 'QUẢNG NAM' },
      { PK: 'ĐỒNG NAI', TEXT: 'ĐỒNG NAI' },
      { PK: 'LONG AN', TEXT: 'LONG AN' }
    ];

    this.dataList.selectedDateType = [
      { PK: '1', TEXT: 'DELIVERY DATE-CUSTOMER' },
      { PK: '2', TEXT: 'ORDER DATE' },
      { PK: '3', TEXT: 'DELIVERY DATE-SHINWOO' }
    ];
    //this.dataList.lstLabelType = [{ PK: '', TEXT: 'ALL' }, { PK: '01', TEXT: '단독세탁라벨KK-Caution Label' }, { PK: '02', TEXT: '의류라벨EC-EC Carelabel' }, { PK: '03', TEXT: '의류라벨KK-Korean Carelabel' }, { PK: '04', TEXT: '합격증EC-Price Tag - China' }, { PK: '05', TEXT: '의류가격택1KK-Price Tag - Global' }, { PK: '06', TEXT: "GM-02 LABEL" }, { PK: '07', TEXT: 'TAG STRING' }];

    /*01 - 단독세탁라벨KK-Caution Label
    02 - 의류라벨EC-EC Carelabel
    03 - 의류라벨KK_Y-Korean Carelabel RFID
    04 - 의류라벨KK_N-Korean Carelabel Normal
    05 - 합격증EC_Y-Price Tag - China RFID
    06 - 합격증EC_N-Price Tag - China Normal
    07 - 의류가격택1KK_Y-Price Tag - Global RFID
    08 - 의류가격택1KK_N-Price Tag - Global Normal */

    //this.dataList.lstLabelType = [{PK: '', TEXT: 'ALL'},{PK: 'HANOI', TEXT: 'HÀ NỘI'}, {PK: 'HCM', TEXT: 'HỒ CHÍ MINH'}];

    //this.getListCodes();
    //this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
    this.initView();
  },

  watch: {
    'tab01.dtOrderTo'(val) {
      //this.onGetCCYUnit();
    },
    'tab01.dtOrderFrom'(val) {
      //this.onGetInfo1();
    }
  },

  mounted() {
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters['auth/user'];
    }
  },
  methods: {
    onSetCellValue(column, value) {
      const selectedRows = this.$refs.grdDetail11.getSelectRowsData();
      if (!selectedRows || selectedRows.length === 0) {
        this.showNotification('warning', this.$t('Please select at least one row'), '', 4000);
        return;
      }
      this.$refs.grdDetail11.setCellSelected(column, value);
    },
    onAdd() {
      const selectedCompany = this.dataList.lstCompany.find(company => company.CODE === this.tab01.lstCompany);
      const selectedLabelType = this.dataList.lstLabelType.find(labelType => labelType.CODE === this.tab01.lstLabelType);
      if (!selectedCompany) {
        this.showNotification('warning', this.$t("Please select a Customer other than 'Select All'"), '', 4000);
        return;
      }
      if (this.tab01.lstLabelType !== '06' && this.tab01.lstLabelType !== '07') {
        this.showNotification('warning', this.$t("Please select Label Type as 'GM-02 LABEL' or 'TAG STRING'"), '', 4000);
        return;
      }

      this.$refs.grdDetail11.addRowStruct({
        PK: '',
        CONTAINER_NAME: '',
        CONTAINER_NAME_02: '',
        CUST_NAME_ENG: selectedCompany.NAME,
        ORDERDATE: '',
        Z_REQ_DELIVERY_DATE: '',
        DELIVERY_DATE_SW: '',
        ORDERNO: '',
        STYLE_NO: '',
        COLOR: '',
        SIZES: '',
        KIND: selectedLabelType.NAME,
        QTY: '',
        TOTAL_QTY: '',
        CBM: '',
        UNIT: '',
        DESCRIPTION: '',
        LABEL_TYPE_02: ''
      });
    },
    onDelete() {
      this.$refs.grdDetail11.deleteRows();
    },

    //     {
    //   let arrDataSource = this.$refs.grdDetail11.getDataSource();
    //   for (let i = 0; i < arrDataSource.length; i++) {
    //     if (
    //       !this._hasValue(arrDataSource[i].ORDERDATE) ||
    //       !this._hasValue(arrDataSource[i].ORDERDATE)
    //     ) {
    //       this.showNotification("warning", this.$t("Please enter data for 'Order_date'"), "", 4000);
    //       return false;
    //     }
    //     if (
    //       !this._hasValue(arrDataSource[i].ORDERNO) ||
    //       !this._hasValue(arrDataSource[i].ORDERNO)
    //     ) {
    //       this.showNotification("warning", this.$t("Please enter data for'Order_no'"), "", 4000);
    //       return false;
    //     }
    //     if (
    //       !this._hasValue(arrDataSource[i].STYLE_NO) ||
    //       !this._hasValue(arrDataSource[i].STYLE_NO)
    //     ) {
    //       this.showNotification("warning", this.$t("Please enter data for'Style_no'"), "", 4000);
    //       return false;
    //     }
    //   }
    //   return true;
    // },

    OnValidate() {
      let arrDataSource = this.$refs.grdDetail11.getDataSource();

      // Kiểm tra tất cả các hàng, không chỉ hàng vừa được chỉnh sửa
      for (let i = 0; i < arrDataSource.length; i++) {
        let row = arrDataSource[i];

        if (!this._hasValue(row.ORDERDATE)) {
          this.showNotification('warning', this.$t("Please enter data for 'Order_date'"), '', 4000);
          return false;
        }

        if (!this._hasValue(row.ORDERNO)) {
          this.showNotification('warning', this.$t("Please enter data for 'Order_no'"), '', 4000);
          return false;
        }

        if (!this._hasValue(row.STYLE_NO)) {
          this.showNotification('warning', this.$t("Please enter data for 'Style_no'"), '', 4000);
          return false;
        }
      }

      return true;
    },

    limitHeight() {
      this.limitHeight01 = this.windowHeight - 250;
      this.limitHeight02 = this.windowHeight - 250;
    },

    processHeader1(id) {
      this.dataList.headerGrid01 = [
        {
          dataField: 'CONTAINER_NAME',
          caption: this.$t('CONTAINER_NAME'),
          allowEditing: true,
          allowMerge: true,
          bgColor: '#FFFFFF',
          width: 120
        },
        {
          dataField: 'FACTORY',
          caption: this.$t('FACTORY'),
          allowEditing: true,
          allowMerge: true,
          bgColor: '#FFFFFF',
          width: 120
        },
        {
          dataField: 'BUYER',
          caption: this.$t('BUYER'),
          allowEditing: true,
          allowMerge: true,
          bgColor: '#FFFFFF',
          width: 120
        },
        {
          dataField: 'ITEM',
          caption: this.$t('ITEM'),
          allowEditing: true,
          width: 120
        },
        {
          dataField: 'QTY',
          caption: this.$t('QTY'),
          allowEditing: true,
          width: 120
        },
        {
          dataField: 'TOTAL_QTY',
          caption: this.$t('TOTAL_QTY'),
          allowEditing: true,
          width: 120
        },
        {
          dataField: 'UNIT',
          caption: this.$t('UNIT'),
          allowEditing: true,
          width: 120
        },
        {
          dataField: 'STYLE_NO',
          caption: this.$t('STYLE_NO'),
          allowEditing: true,
          width: 100,
          formatFloat: 2
        },
        {
          dataField: 'PO_SW_01',
          caption: this.$t('PO_SW_01'),
          allowEditing: true,
          width: 100
        },
        {
          dataField: 'PO_SW_02',
          caption: this.$t('PO_SW_02'),
          allowEditing: true,
          width: 100
        },
        {
          dataField: 'ATTN',
          caption: this.$t('ATTN'),
          allowEditing: true,
          width: 100
        },
        {
          dataField: 'COUNTRY',
          caption: this.$t('COUNTRY'),
          allowEditing: true,
          width: 100,
          formatFloat: 2
        }
      ];
      let fieldCaption = '';
      let fieldName = '';
      let fieldWidth = 90;
      let next = 0;
      let i = 1;
      while (next == 0) {
        try {
          fieldName = 'COL' + i.toString().padStart(2, '0');
          fieldCaption = this.lstHeader01[0][fieldName];

          if (this._hasValue(fieldCaption)) {
            this.dataList.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));
          } else {
            next = 1;
          }
          i = i + 1;
        } catch {
          next = 1;
        }
      }
      this.dataList.headerGrid01.push({ dataField: 'ZZZZ', caption: '-', allowEditing: true });
      switch (id) {
        case 1:
          this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
          this.$refs.grdDetail11.reRender();
          this.$refs.grdDetail11.loadData();
          break;
      }
    },

    pushColumn(fieldName, fieldCaption, fieldWidth, isNumber) {
      let col;
      if (isNumber === 0) {
        col = {
          dataField: fieldName,
          caption: fieldCaption,
          allowEditing: true,
          width: fieldWidth
        };
      } else {
        col = {
          dataField: fieldName,
          caption: fieldCaption,
          allowEditing: true,
          width: fieldWidth,
          dataType: 'number',
          formatFloat: isNumber
        };
      }
      return col;
    },

    initView() {
      this.dataList.headerGrid01 = [
        {
          dataField: 'CONTAINER_NAME',
          caption: this.$t('CONTAINER_NAME'),
          allowEditing: true,
          allowMerge: false,
          bgColor: '#FFFFFF',
          width: 120
        },
        {
          dataField: 'FACTORY',
          caption: this.$t('FACTORY'),
          allowEditing: true,
          allowMerge: false,
          bgColor: '#FFFFFF',
          width: 120
        },
        {
          dataField: 'BUYER',
          caption: this.$t('BUYER'),
          allowEditing: true,
          allowMerge: false,
          bgColor: '#FFFFFF',
          width: 120
        },
        {
          dataField: 'ITEM',
          caption: this.$t('ITEM'),
          allowEditing: true,
          width: 120
        },
        {
          dataField: 'QTY',
          caption: this.$t('QTY'),
          allowEditing: true,
          width: 120,
          formatFloat: Number
        },
        {
          dataField: 'TOTAL_QTY',
          caption: this.$t('TOTAL_QTY'),
          allowEditing: true,
          width: 120,
          formatFloat: Number
        },
        {
          dataField: 'UNIT',
          caption: this.$t('UNIT'),
          allowEditing: true,
          width: 120,
          formatFloat: Number
        },
        {
          dataField: 'STYLE_NO',
          caption: this.$t('STYLE_NO'),
          allowEditing: true,
          width: 100
        },
        {
          dataField: 'PO_SW_01',
          caption: this.$t('PO_SW_01'),
          allowEditing: true,
          width: 100
        },
        {
          dataField: 'PO_SW_02',
          caption: this.$t('PO_SW_02'),
          allowEditing: true,
          width: 100
        },
        {
          dataField: 'ATTN',
          caption: this.$t('ATTN'),
          allowEditing: true,
          width: 100
        },
        {
          dataField: 'COUNTRY',
          caption: this.$t('COUNTRY'),
          allowEditing: true,
          width: 100
        }
      ];
      this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
    },

    OnSearch(obj) {
      if (obj == '1') {
        //this.getHeader01(1);
        this.$refs.grdDetail11.loadData();
      }
    },

    onRowClickDetail(row) {
      this.tab02.txtPartnerPK = row.data.CUST_PK;
      this.$refs.grdDetail22.loadData();
    },

    onRowPreparedGrid11(e) {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid22(e) {
      this.onRowPreparedGrid_ALL(e);
    },

    onRowPreparedGrid_ALL(e) {
      if (e.rowType === 'data') {
        if (e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = 'bold';
          e.rowElement.style.background = '#FFE599';
        }
      }
    },

    async onGetCCYUnit() {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_9020OTM180_03',
        para: [this.tab01.dtOrderTo]
      };
      let result01 = await this._dsoCall(dso, 'process', false);
      if (result01.length > 0) {
        this.tab01.txtOrderNo = result01[0].CCY_UNIT;
      }
    },

    async getHeader01(obj) {
      if (obj === 1) {
        const dso = {
          type: 'process',
          updpro: 'LG_PRO_9020OTM180_01',
          para: [this.tab01.dtOrderFrom]
        };
        this.lstHeader01 = await this._dsoCall(dso, 'process', false);
        if (this.lstHeader01.length > 0) {
          this.processHeader1(obj);
        }
      }
    },

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: 'list',
        selpro: 'GSF20_LG_GET_COMMON_LIST',
        para: _param
      };
      this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
      //this.dataList.lstCompany.unshift({PK: "", TEXT: ""});
      if (this.dataList.lstCompany.length > 0) {
        this.tab01.lstCompany = this.dataList.lstCompany[0]['PK'];
      }
    },

    async SYS_SEL_LIST_COMPANY_ALL() {
      const dso = {
        type: 'list',
        selpro: 'sys_get_company',
        para: null
      };
      this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
      this.dataList.lstCompany.unshift({ PK: '', TEXT: this.$t('all') });
      if (this.dataList.lstCompany.length > 0) {
        this.tab01.lstCompany = this.dataList.lstCompany[0]['PK'];
      }
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(['LGCM0100'], this.user.TCO_COMPANY_PK);
      this.dataList.dtOrderTo = lstCommoncode[0];
    },
    async OnSave() {
      // Đợi một chút để đảm bảo grid đã cập nhật dữ liệu
      await new Promise(resolve => setTimeout(resolve, 0));
      await this.$refs.grdDetail11.saveData();
      //   if (this.OnValidate()) {
      //     try {
      //       await this.$refs.grdDetail11.saveData();
      //       this.showNotification("success", this.$t("Data saved successfully"), "", 4000);
      //     } catch (error) {
      //       console.error("Error saving data:", error);
      //       this.showNotification("error", this.$t("Error saving data"), "", 4000);
      //     }
      //   }
    },

    ///

    async onReport_1() {
      try {
        if (!this.$refs.grdDetail11) {
          this.showNotification('warning', 'Please select data first', '', 4000);
          return;
        }

        const selectedRows = this.$refs.grdDetail11.getSelectRowsData();
        if (!selectedRows || selectedRows.length === 0) {
          this.showNotification('warning', 'Please select at least one row', '', 4000);
          return;
        }

        const selectedConTs = selectedRows.map(row => row.CONTAINER_NAME);
        const data_search = {
          P_RPT_FILE: 'rpt_Shipping_Mart',
          P_FILE_TYPE: '.xlsx',
          P_CUSTOMER_NAME: this.tab01.lstCompany,
          P_LOCATION_NAME: this.tab01.lstLocation,
          P_DATE_TYPE: this.tab01.selectedDateType,
          P_DT_FROM: this.tab01.dtOrderFrom,
          P_DT_TO: this.tab01.dtOrderTo,
          P_ORDER_NO: this.tab01.txtOrderNo,
          P_LABEL_TYPE: this.tab01.lstLabelType,
          P_LIST_CONTAINER: selectedConTs
        };

        const reportUrl = this.tab01.lstCompany === 'NOBLAND' 
          ? '/report/rptswso422/onReportShippingMart_NobLand' 
          : '/report/rptswso422/onReportShippingMart';
        const result = await this.$axios.$get(reportUrl, {
          responseType: 'blob',
          params: {
            para: JSON.stringify(data_search)
          },
          timeout: 300000
        });

        if (result) {
          this._ExcelSaveAs(result, 'rpt_Shipping_Mart.xlsx');
        }
      } catch (error) {
        this.showNotification('danger', error.message || 'Export failed', '', 4000);
      }
    },
    //SW_SEL_SWSO420_RPT_CONTAINER
    async onReport2() {
      let p_param = [this.tab01.lstCompany, this.tab01.lstLocation, this.tab01.selectedDateType, this.tab01.dtOrderFrom, this.tab01.dtOrderTo, this.tab01.txtOrderNo, this.tab01.lstLabelType];
      let report_no = '01';
      let report_path = '';
      let report_name = '';
      let report_name_ext = 'xlsx';
      let excel = [];

      /*{PK: '01', TEXT: '단독세탁라벨KK-Caution Label'}, {PK: '02', TEXT: '의류라벨EC-EC Carelabel'}, 
    {PK: '03', TEXT: '의류라벨KK-Korean Carelabel'},  {PK: '04', TEXT: '합격증EC-Price Tag - China'}, {PK: '05', TEXT: '의류가격택1KK-Price Tag - Global'}];*/
      let report = '';
      if (this.tab01.lstLabelType === '01' || this.tab01.lstLabelType === '02' || this.tab01.lstLabelType === '03' || this.tab01.lstLabelType === '04' || this.tab01.lstLabelType === '05') {
        report = 'rpt_swso421__delivery';
      }
      if (this.tab01.lstLabelType === '06' || this.tab01.lstLabelType === '07') {
        report = 'rpt_swso421__delivery_hand';
      }

      if (this.tab01.lstLabelType === '') {
        report_name = 'rpt_swso421_delivery_ALL_Label';
      }
      if (this.tab01.lstLabelType === '01') {
        report_name = 'rpt_swso421_delivery_Caution_Label';
      }
      if (this.tab01.lstLabelType === '02') {
        report_name = 'rpt_swso421_delivery_EC_Carelabel';
      }
      if (this.tab01.lstLabelType === '03') {
        report_name = 'rpt_swso421_delivery_Korean_Carelabel';
      }
      if (this.tab01.lstLabelType === '04') {
        report_name = 'rpt_swso421_delivery_Price_Tag_China';
      }
      if (this.tab01.lstLabelType === '05') {
        report_name = 'rpt_swso421_delivery_Price_Tag_Global';
      }
      if (this.tab01.lstLabelType === '06') {
        report_name = 'rpt_swso421_Price_Tag_China_Normal_06';
      }
      if (this.tab01.lstLabelType === '07') {
        report_name = 'rpt_swso421_Price_Tag_Global_RFID_07';
      }
      /* if(this.tab01.lstLabelType==="08")
       {
         report = "rpt_swso410_Price_Tag_Global_Normal_08";
       }*/
      //rpt_swso410_EC_Carelabel_02

      try {
        //alert(p_param);
        this._ExcelSaveAs(
          await this.$axios.$get('/dso/makereport', {
            responseType: 'blob',
            params: {
              template: 'report/sw/10/' + report + '.xlsx',
              excel: JSON.stringify([
                {
                  insertRange: [
                    {
                      range: 'A1:AJ2',
                      proc: 'SW_SEL_SWSO421_01',
                      params: [...p_param] //SW_SEL_SW10110_export_custom
                    }
                  ],
                  insertRows: [
                    {
                      startRow: 8,
                      proc: 'SW_SEL_SWSO421_01',
                      params: [...p_param],
                      stringColumns: ['CONTAINER_NAME', 'ORDERNO'],
                      subStyle: {
                        font: { bold: true },
                        fill: {
                          type: 'pattern',
                          pattern: 'solid',
                          fgColor: { argb: 'FFE599' },
                          bgColor: { argb: 'FFE599' }
                        }
                      } /*,
									  
									sumColumns: [ "QTY","TOTAL_QTY"],
									   total: [
										  {   column: "CONTAINER_NAME", isDisplay: false, type: null, text:  null  , isMerge: true    },            
										  {   column: "CONTAINER_NAME_02", isDisplay: false, type: null, text: null , isMerge: true   },               
										  {   column: null, isDisplay: false, type: "SUM", text: this.$t("total"), isGrandTotal: true  }        
										] */

                      //startRow: 8, proc: "SW_SEL_SW10090_REPORT_FACT_DT", params: [...p_param]
                    }
                  ]
                }
              ]),
              convert: 'xlsx'
            }
          }),
          report_name + '.' + 'xlsx'
        );
      } catch (e) {
        this.showNotification('danger', this.$t('fail_to_export_report'), '', 4000);
      }
    },
    //=========container=========================
    async onReport1() {
      let p_param = [this.tab01.lstCompany, this.tab01.lstLocation, this.tab01.dtOrderFrom, this.tab01.dtOrderTo, this.tab01.txtOrderNo, this.tab01.lstLabelType];
      let p_param2 = [
        this.tab01.lstCompany,
        this.tab01.lstLocation,
        this.tab01.dtOrderFrom,
        this.tab01.dtOrderTo,
        '100000', //contaner--not use
        this.tab01.lstLabelType
      ];
      let report_no = '01';
      let report_path = '';
      let report_name = '';
      let report_name_ext = 'xlsx';
      let excel = [];

      /*{PK: '01', TEXT: '단독세탁라벨KK-Caution Label'}, {PK: '02', TEXT: '의류라벨EC-EC Carelabel'}, 
    {PK: '03', TEXT: '의류라벨KK-Korean Carelabel'},  {PK: '04', TEXT: '합격증EC-Price Tag - China'}, {PK: '05', TEXT: '의류가격택1KK-Price Tag - Global'}];*/

      let report = 'rpt_swso450_sumary_container';
      if (this.tab01.lstLabelType === '01') {
        report_name = 'rpt_swso450_sumary_container_Caution_Label';
      }
      if (this.tab01.lstLabelType === '02') {
        report_name = 'rpt_swso450_sumary_container_EC_Carelabel';
      }
      if (this.tab01.lstLabelType === '03') {
        report_name = 'rpt_swso450_sumary_container_Korean_Carelabel';
      }
      if (this.tab01.lstLabelType === '04') {
        report_name = 'rpt_swso450_sumary_container_Price_Tag_China';
      }
      if (this.tab01.lstLabelType === '05') {
        report_name = 'rpt_swso450_sumary_container_Price_Tag_Global';
      }
      if (this.tab01.lstLabelType === '') {
        alert('Pls,select type label to print report for container!');
        return;
      }
      if (this.tab01.txtOrderNo === '') {
        alert('Pls,input container to export container fo report!');
        return;
      }
      /*if(this.tab01.lstLabelType==="06")
      {
        report = "rpt_swso410_Price_Tag_China_Normal_06";
      }
      if(this.tab01.lstLabelType==="07")
      {
        report = "rpt_swso410_Price_Tag_Global_RFID_07";
      }
      if(this.tab01.lstLabelType==="08")
      {
        report = "rpt_swso410_Price_Tag_Global_Normal_08";
      }*/
      //rpt_swso410_EC_Carelabel_02

      try {
        //alert(p_param);
        this._ExcelSaveAs(
          await this.$axios.$get('/dso/makereport', {
            responseType: 'blob',
            params: {
              template: 'report/sw/10/' + report + '.xlsx',
              excel: JSON.stringify([
                {
                  insertRange: [
                    {
                      range: 'A1:F13',
                      proc: 'SW_SEL_SWSO420_RPT_CONTAINER',
                      params: [...p_param] //SW_SEL_SW10110_export_custom
                    }
                  ],
                  insertRows: [
                    {
                      startRow: 7,
                      proc: 'SW_SEL_SWSO420_RPT_CONTAINER',
                      params: [...p_param2],
                      stringColumns: ['CONTAINER_NAME', 'ORDERNO'],
                      subStyle: {
                        font: { bold: true },
                        fill: {
                          type: 'pattern',
                          pattern: 'solid',
                          fgColor: { argb: 'FFE599' },
                          bgColor: { argb: 'FFE599' }
                        }
                      } /*,
									  
									sumColumns: [ "QTY","TOTAL_QTY"],
									   total: [
										  {   column: "CONTAINER_NAME", isDisplay: false, type: null, text:  null  , isMerge: true    },            
										  {   column: "CONTAINER_NAME_02", isDisplay: false, type: null, text: null , isMerge: true   },               
										  {   column: null, isDisplay: false, type: "SUM", text: this.$t("total"), isGrandTotal: true  }        
										] */

                      //startRow: 8, proc: "SW_SEL_SW10090_REPORT_FACT_DT", params: [...p_param]
                    }
                  ]
                }
              ]),
              convert: 'xlsx'
            }
          }),
          report_name + '.' + 'xlsx'
        );
      } catch (e) {
        this.showNotification('danger', this.$t('fail_to_export_report'), '', 4000);
      }
    },
    print() {}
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
