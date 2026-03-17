<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12" fluid class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelSearch.FACTORY" :items="dataList.lstFactory" item-text="CODEDESC" item-value="CODEKEY" :label="$t('factory')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="10" class="pa-0">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="3" class="px-1 py-2">
                  {{$t("cust_num")+"   "}}<span style="color:red">{{this._formatCurrency(this.modelSearch.CUST_NUM, "", 0)}}</span>
                </v-col>
                <v-col md="3" class="px-1 py-2">
                  {{$t("po_num")+"   "}}<span style="color:red">{{this._formatCurrency(this.modelSearch.PO_NUM, "", 0)}}</span>
                </v-col>
                <v-col md="3" class="px-1 py-2">
                  {{$t("po_qty")+"   "}}<span style="color:red">{{this._formatCurrency(this.modelSearch.PO_QTY, "", 0)}}</span>
                </v-col>
                <v-col md="3" class="px-1 py-2">
                  {{$t("po_amt")+"   "}}<span style="color:red">{{this._formatCurrency(this.modelSearch.PO_AMT, "", 0)}}</span>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelSearch.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company')"
                  @change="onChangeField('COMPANY')" placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelSearch.DATE_TYPE" :items="dataList.lstDateType" item-text="CODEDESC" item-value="CODEKEY" :label="$t('date_type')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="3" class="pa-0">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="6" class="px-1 py-2">
                  <date-picker :inputValue="modelSearch.FROM_DT" :label="$t('from_dt')" @returnValue="modelSearch.FROM_DT = $event" placeholder=" "></date-picker>
                </v-col>
                <v-col md="6" class="px-1 py-2">
                  <date-picker :label="$t('to_dt')" @returnValue="modelSearch.TO_DT = $event" placeholder=" " ></date-picker>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('po_item')" v-model="modelSearch.PO_ITEM" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelSearch.ORD_TYPE" :items="dataList.lstOrdType" item-text="CODEDESC" item-value="CODEKEY" :label="$t('ord_type')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="1" class="px-1 py-2" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="4" class="px-1 py-2" align="center">
              <input type="radio" id="oneWeek" value="0" v-model="modelSearch.PERIOD_TYPE">
                <label class="pl-1 pr-4" v-bind:style="{color: modelSearch.PERIOD_TYPE=='0' ? 'blue' : ''}"  for="oneWeek">{{$t('1_week')}}</label>
              <input type="radio" id="twoWeek" value="1" v-model="modelSearch.PERIOD_TYPE">
                <label class="pl-1 pr-4" v-bind:style="{color: modelSearch.PERIOD_TYPE=='1' ? 'blue' : ''}" for="twoWeek">{{$t('2_week')}}</label>
              <input type="radio" id="oneMonth" value="2" v-model="modelSearch.PERIOD_TYPE">
                <label class="pl-1 pr-4" v-bind:style="{color: modelSearch.PERIOD_TYPE=='2' ? 'blue' : ''}" for="oneMonth">{{$t('1_month')}}</label>
            </v-col>
            <v-col md="3" class="px-1 py-2" align="center">
              <v-text-field :label="$t('buyer')" v-model="modelSearch.BUYER" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2" align="right">
              <b style="color:blue">{{$t("deli_per")}}</b>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelSearch.GRD_TYPE" :items="dataList.lstGrdType" item-text="CODEDESC" item-value="CODEKEY" :label="$t('deli_per_type')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="1" class="px-1 py-2">

            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="pa-1">
              <DxDataGrid ref="refGrdApprove" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdDetail" 
                :height="heightGridDetail" :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true" >
                  <DxEditing :allow-updating="false" mode="cell" />
                  <DxPaging v-if="dsGrdDetail.length < 500" :page-size="dsGrdDetail.length" />
                  <DxScrolling v-else mode="infinite" />
                  <DxSelection mode="multiple" show-check-boxes-mode="none" />
                  
                  <DxColumn data-field="GRPBY" :allow-editing="false" :visible="false" :group-index="this.modelSearch.GRD_TYPE == '10' ? 0 : null"/>
                  <DxColumn  data-field="BILL_TO_NAME" :allow-editing="false" :caption="$t('grd_buyer')" width="150" :group-index="this.modelSearch.GRD_TYPE == '20' ? 0 : null"/>
                  <DxColumn data-field="TLG_CO_SALEORDER_M_PK" :allow-editing="false" :visible="false" />

                  <DxColumn  data-field="ORDER_DT" :allow-editing="false" :caption="$t('grd_ord_dt')" data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="PO_NO" :allow-editing="false" :caption="$t('grd_po_no')"/>
                  <DxColumn  data-field="ITEM_ETD" :allow-editing="false" :caption="$t('grd_item_etd')" data-type="date" format="yyyy-MM-dd" width="80"/>

                  <DxColumn  data-field="SEQ_NUM" :allow-editing="false" :caption="$t('grd_seq_num')"/>
                  <DxColumn data-field="TLG_IT_ITEM_PK" :allow-editing="false" :visible="false" />
                  <DxColumn  data-field="ITEM_CODE" :allow-editing="false" :caption="$t('grd_item_code')" width="120"/>
                  <DxColumn  data-field="ITEM_NAME" :allow-editing="false" :caption="$t('grd_item_name')" width="180"/>
                  <DxColumn  data-field="CUST_ITEM_NM" :allow-editing="false" :caption="$t('grd_cust_item_nm')" width="180"/>
                  <DxColumn  data-field="ORD_UOM" :allow-editing="false" :caption="$t('grd_ord_uom')" width="60"/>
                  <DxColumn data-field="UNIT_PRICE" :caption="$t('grd_u_price')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="ORD_QTY" :caption="$t('grd_ord_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="ITEM_AMOUNT" :caption="$t('grd_item_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="CANCEL_QTY" :caption="$t('grd_cancel_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="CANCEL_AMOUNT" :caption="$t('grd_cancel_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="OUT_QTY" :caption="$t('grd_out_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="DELI_AMOUNT" :caption="$t('grd_deli_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="BAL_QTY" :caption="$t('grd_bal_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="BAL_AMOUNT" :caption="$t('grd_bal_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn  data-field="DELI_PER" :allow-editing="false" :caption="$t('grd_deli_per')" width="80" alignment="right"/>

                  <DxSummary>

                  <DxGroupItem column="ORD_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpOrdQty" />
                  <DxGroupItem column="ITEM_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryGrpItemAmt" />
                  <DxGroupItem column="CANCEL_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpCancelQty" />
                  <DxGroupItem column="CANCEL_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryGrpCancelAmt" />
                  <DxGroupItem column="OUT_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpOutQty"/>
                  <DxGroupItem column="DELI_AMOUNT" summary-type="avg" value-format="currency" :customize-text="summaryGrpDeliAmt"/>
                  <DxGroupItem column="BAL_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpBalQty"/>
                  <DxGroupItem column="BAL_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryGrpBalAmt"/>
                  <DxGroupItem column="DELI_PER" summary-type="sum" value-format="currency" :customize-text="summaryGrpDeliPer"/>
                </DxSummary>
              </DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>


import { DxSelectBox } from 'devextreme-vue';
import CellGridCheckbox from '@/components/table/CellGridCheckbox';
import DatePicker from '@/components/control/DatePicker';
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxSelection,
  DxFilterRow,
  DxGroupItem
} from 'devextreme-vue/data-grid';

var selectedRow = []
var selectedRowCancel = []
export default {
  
  layout: 'default',
  middleware: 'user',
  
  components: { DxSelectBox,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxSelection,
    DxFilterRow,
    DxGroupItem,
    'date-picker': DatePicker,
    },

  data: () => ({   

    modelSearch: { FACTORY: "", COMPANY: "", DATE_TYPE: "", FROM_DT: "", TO_DT: "", PO_ITEM: "", ORD_TYPE: "", PERIOD_TYPE: "0", 
                    BUYER: "", GRD_TYPE: "", REPORT: "", CUST_NUM: 0, PO_NUM: 0, PO_QTY: 0, PO_AMT: 0},
                

    dataList: { lstCompany: [], lstFactory: [], lstDateType: [], lstOrdType: [], lstGrdType: [], lstReport: []},

    dsGrdDetail:[],



  }),
  watch:{
    "modelSearch.PERIOD_TYPE"(val){
      if(val == "0"){
        let today = new Date();
        this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
      }else if(val == "1"){
        let today = new Date();
        this.modelSearch.FROM_DT = this._plusdate(today,"","d",-14);
      }else if(val == "2"){
        let today = new Date();
        this.modelSearch.FROM_DT = this._plusdate(today,"","d",-30);
      }
    }
  },
  mounted() {   
    this.LG_LST_2010055(["COMPANY",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.LG_LST_2010055(["ORD_TYPE",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.LG_LST_2010055(["REPORT",this.user.TCO_COMPANY_PK, this.user.PK]);

    this.dataList.lstDateType.push({CODEKEY: "O", CODEDESC: this.$t("option_order_date")});
    this.dataList.lstDateType.push({CODEKEY: "E", CODEDESC: this.$t("option_etd")});
    this.modelSearch.DATE_TYPE = "O";

    this.dataList.lstGrdType.push({CODEKEY: "10", CODEDESC: this.$t("option_grand")});
    this.dataList.lstGrdType.push({CODEKEY: "20", CODEDESC: this.$t("option_by_partner")});
    this.modelSearch.GRD_TYPE = "10";

    let today = new Date();
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelSearch.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridDetail() { return this.windowHeight-250},
  },

  methods: { 
    summaryGrpOrdQty({ value }) {
      return `${this.$t('sumgrp_ord_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpItemAmt({ value }) {
      return `${this.$t('sumgrp_item_amt')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpCancelQty({ value }) {
      return `${this.$t('sumgrp_cancel_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpCancelAmt({ value }) {
      return `${this.$t('sumgrp_cancel_amt')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpOutQty({ value }) {
      return `${this.$t('sumgrp_out_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpDeliAmt({ value }) {
      return `${this.$t('sumgrp_deli_amt')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpBalQty({ value }) {
      return `${this.$t('sumgrp_bal_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpBalAmt({ value }) {
      return `${this.$t('sumgrp_bal_amt')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpDeliPer({ value }) {
      return `${this.$t('sumgrp_deli_per')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_2010055('select');
          break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'COMPANY':
          this.LG_LST_2010055(["FACTORY",this.modelSearch.COMPANY, this.user.PK]);
          break;
      }
    },
    async LG_LST_2010055(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_2010055',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.modelSearch.COMPANY = this.dataList.lstCompany.length > 0 ? this.dataList.lstCompany[0].CODEKEY : "";
          this.dataList.lstCompany.push({CODEKEY: "", CODEDESC: this.$t('option_all')});

          this.onChangeField("COMPANY");
        break;
        case "ORD_TYPE":
          this.dataList.lstOrdType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstOrdType.push({CODEKEY: "", CODEDESC: this.$t('option_all')});
          this.modelSearch.ORD_TYPE = "";
        break;
        case "REPORT":
          this.dataList.lstReport = await this._dsoCall(dso, 'select', false);
          this.modelSearch.REPORT = this.dataList.lstReport.length > 0 ? this.dataList.lstReport[0].CODEKEY : "";
        break;
        case 'FACTORY':
          this.dataList.lstFactory = await this._dsoCall(dso, 'select', false);
          this.modelSearch.FACTORY = this.dataList.lstFactory.length > 0 ? this.dataList.lstFactory[0].CODEKEY : "";
          this.dataList.lstFactory.push({CODEKEY: "", CODEDESC: this.$t('option_all')});
          break;
      }
    },
    
    /*NOTE: */
		async DSO_GRD_2010055(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010055',
        para: [this.modelSearch.COMPANY, this.modelSearch.DATE_TYPE, this.modelSearch.FROM_DT, this.modelSearch.TO_DT, 
              this.modelSearch.PO_ITEM, this.modelSearch.ORD_TYPE, this.modelSearch.BUYER, this.modelSearch.FACTORY]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdDetail = row;
        var tempBillTo = "";
        var tempPONo = "";
        this.modelSearch.CUST_NUM = 0;
        this.modelSearch.PO_NUM = 0;
        this.modelSearch.PO_QTY = 0;
        this.modelSearch.PO_AMT = 0;
        row.forEach(item => {
          if ( tempBillTo != item.BILL_TO_NAME )
          {
            this.modelSearch.CUST_NUM++;
            tempBillTo = item.BILL_TO_NAME;
          }
          if(tempPONo != item.TLG_CO_SALEORDER_M_PK){
            this.modelSearch.PO_NUM++;
            tempPONo = item.TLG_CO_SALEORDER_M_PK;
          }
          this.modelSearch.PO_QTY += item.ORD_QTY;
          this.modelSearch.PO_AMT += item.ITEM_AMOUNT;
        });
      }
    },
  }
}
</script>
