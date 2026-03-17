<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="1" class="px-1 py-2">
          <date-picker :label="$t('month')" @returnValue="model_search.MONTH = $event" :type="'month'" :defaultType="'startOfMonth'" :monthFormatString="'YYYY-MM'"></date-picker>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-text-field v-model="model_search.ITEM" :label="$t('item')"  placeholder=" " clearable dense hide-details  />
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('item_type')" v-model="model_search.ITEM_TYPE" :items="dataList.lstItemType" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('plan_qty')" v-model="model_search.PLAN_QTY" :items="dataList.lstPlanQty" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-select :label="$t('sort_by')" v-model="model_search.SORT_BY" :items="dataList.lstSortBy" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="3" class="px-1 py-2" align="right">
          <v-btn icon tile :color="currentTheme"  @click="onClickButton('btnSearch')" :title="$t('btn_search')">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
          <v-btn icon tile color="success" @click="onClickButton('btnExcel')" :title="$t('btnexcel')">
            <v-icon>mdi-file-excel</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col cols="12">
          <DxDataGrid column-resizing-mode="widget" ref="grdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellPrepared="onCellPrepared">
                <DxPaging :enabled="false" />
                <DxColumn data-field="ITEM_TYPE" :caption="$t('item_type')" :group-index="0"
                            data-type="string" :allow-editing="false" width="6%" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_TYPE_SHOW" :caption="$t('item_type')"
                            data-type="string" :allow-editing="false" width="6%" css-class="cell-align-center"/>
                <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                            data-type="string" :allow-editing="false" width="8%" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                            data-type="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
                <DxColumn data-field="PLAN_QTY" :caption="$t('plan_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="6%" css-class="cell-align-right"/>
                <DxColumn data-field="PROD_PLAN_QTY" :caption="$t('prod_plan_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
                <DxColumn data-field="PROD_QTY" :caption="$t('prod_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
								<DxColumn data-field="DELI_QTY" :caption="$t('main_deli_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
								<DxColumn data-field="STOCK_QTY" :caption="$t('stock_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>
                <DxColumn data-field="DELI_PER" :caption="$t('deli_per')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>
                <DxColumn data-field="ACT_BF_3" :caption="dataHeader.ACT_BF_3" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>
                <DxColumn data-field="ACT_BF_2" :caption="dataHeader.ACT_BF_2" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>
                <DxColumn data-field="PLAN_BF_1" :caption="dataHeader.PLAN_BF_1" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>
                <DxColumn data-field="ACT_BF_12" :caption="dataHeader.ACT_BF_12" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>
                <DxColumn data-field="ACT_BF_11" :caption="dataHeader.ACT_BF_11" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>

                <DxSummary>

                  <DxGroupItem column="PLAN_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpPlanQty" />
                  <DxGroupItem column="PROD_PLAN_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpProdPlanQty" />
                  <DxGroupItem column="PROD_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpProdQty" />
                  <DxGroupItem column="DELI_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpDeliQty" />
                  <DxGroupItem column="STOCK_QTY" summary-type="sum" value-format="currency" :customize-text="summaryGrpStockQty"/>
                  <DxGroupItem column="DELI_PER" summary-type="avg" value-format="currency" :customize-text="summaryGrpDeliPer"/>
                  <DxGroupItem column="ACT_BF_3" summary-type="sum" value-format="currency" :customize-text="summaryGrpActBf3"/>
                  <DxGroupItem column="ACT_BF_2" summary-type="sum" value-format="currency" :customize-text="summaryGrpActBf2"/>
                  <DxGroupItem column="PLAN_BF_1" summary-type="sum" value-format="currency" :customize-text="summaryGrpPlanBf1"/>
                  <DxGroupItem column="ACT_BF_12" summary-type="sum" value-format="currency" :customize-text="summaryGrpActBf12"/>
                  <DxGroupItem column="ACT_BF_11" summary-type="sum" value-format="currency" :customize-text="summaryGrpActBf11"/>

                  <DxTotalItem column="PLAN_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="PROD_PLAN_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="PROD_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="DELI_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="STOCK_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="DELI_PER" summary-type="avg" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="ACT_BF_3" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="ACT_BF_2" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="PLAN_BF_1" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="ACT_BF_12" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="ACT_BF_11" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  
                </DxSummary>
					</DxDataGrid>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>

import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import AlertDialog from '@/components/dialog/AlertDialog'
import DatePicker from '@/components/control/DatePicker';
import {
  DxGroupItem,
} from 'devextreme-vue/data-grid';
export default {
  layout: 'default',
  middleware: 'user',

  components: { DxGroupItem, CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog,
                'date-picker': DatePicker,},
  data: () => ({
    dataList: {lstItemType: [], lstPlanQty: [], lstSortBy: []},
    model_search: {MONTH: "", ITEM: "", ITEM_TYPE: "", PLAN_QTY: "", SORT_BY: ""},
    dataGrid1: [],
    dataHeader: {ACT_BF_3: "", ACT_BF_2: "", PLAN_BF_1: "", ACT_BF_12: "", ACT_BF_11: ""},
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "model_search.MONTH"(val){
      this.onChangeField('MONTH');
    }
  },
  mounted(){
    /*TODO: */
    this.onBindDataList();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-160 },
	},
  methods: {
    summaryGrpPlanQty({ value }) {
      return `${this.$t('sumgrp_plan_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpProdPlanQty({ value }) {
      return `${this.$t('sumgrp_prod_plan_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpProdQty({ value }) {
      return `${this.$t('sumgrp_prod_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpDeliQty({ value }) {
      return `${this.$t('sumgrp_deli_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpStockQty({ value }) {
      return `${this.$t('sumgrp_stock_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpDeliPer({ value }) {
      return `${this.$t('sumgrp_deli_per')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpActBf3({ value }) {
      //return `${this.$t('sumgrp_act_bf_3')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
      return `${this.dataHeader.ACT_BF_3}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpActBf2({ value }) {
      //return `${this.$t('sumgrp_act_bf_2')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
      return `${this.dataHeader.ACT_BF_2}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpPlanBf1({ value }) {
      //return `${this.$t('sumgrp_plan_bf_1')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
      return `${this.dataHeader.PLAN_BF_1}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpActBf12({ value }) {
      //return `${this.$t('sumgrp_act_bf_12')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
      return `${this.dataHeader.ACT_BF_12}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryGrpActBf11({ value }) {
      //return `${this.$t('sumgrp_act_bf_11')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
      return `${this.dataHeader.ACT_BF_11}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryFooter({ value }) {
      return `${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    onBindDataList(){
      this.dataList.lstPlanQty.unshift({CODEKEY: "ALL", CODEDESC: this.$t("all")});
      this.dataList.lstPlanQty.unshift({CODEKEY: ">0", CODEDESC:  this.$t("plan_qty(>0)")});
      this.dataList.lstPlanQty.unshift({CODEKEY: "=0", CODEDESC: this.$t("plan_qty(=0)")});
      this.model_search.PLAN_QTY = ">0";

      this.dataList.lstSortBy.unshift({CODEKEY: "1", CODEDESC: this.$t("item_type")});
      this.dataList.lstSortBy.unshift({CODEKEY: "2", CODEDESC: this.$t("sales_qty")});
      this.model_search.SORT_BY = "1";

      this.LG_LST_2010060(["ITEM_TYPE",this.user.TCO_COMPANY_PK, this.user.PK]);
    },
    onChangeField(obj){
      switch(obj){
        case 'MONTH':
          this.dataGrid1 = [];
          this.dataHeader.ACT_BF_3 = this.convertToHeader(this.addsMonth(this.model_search.MONTH,-3));
          this.dataHeader.ACT_BF_2 = this.convertToHeader(this.addsMonth(this.model_search.MONTH,-2));
          this.dataHeader.PLAN_BF_1 = this.convertToHeader(this.addsMonth(this.model_search.MONTH,-1));
          this.dataHeader.ACT_BF_12 = this.convertToHeader(this.addsMonth(this.model_search.MONTH,-12));
          this.dataHeader.ACT_BF_11 = this.convertToHeader(this.addsMonth(this.model_search.MONTH,-11));
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_2010060_1('select');
          break;
        case 'btnExcel':
          this.onReport();
          break;
      }
    },
    async onReport(){
      try {
        this.processingDialog = true;
        const headerExcel = {ACT_BF_3: this.dataHeader.ACT_BF_3,
                            ACT_BF_2: this.dataHeader.ACT_BF_2,
                            PLAN_BF_1: this.dataHeader.PLAN_BF_1,
                            ACT_BF_12: this.dataHeader.ACT_BF_12,
                            ACT_BF_11: this.dataHeader.ACT_BF_11,
                            MONTH: this.model_search.MONTH};
        const res = await this.$axios.$get("/report/rpt2010060/report1", {
          responseType: "blob",
          params: {
            proc: "LG_RPT_2010060_1",
            para: [this.model_search.MONTH, this.model_search.ITEM_TYPE, this.model_search.ITEM, this.model_search.PLAN_QTY, this.model_search.SORT_BY],
            paraHeader: [headerExcel]
          }
        });
        if (res) {
          this.processingDialog = false;
          this.showNotification(
            "success",
            this.$t("export_report_successful"),
            "",
            4000
          );
          let blob = new Blob([res], {
            type:
              "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          });
          let url = window.URL.createObjectURL(blob);
          //console.log(url)
          window.open(url);
        } else {
          this.processingDialog = false;
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }
      } catch (e) {
        this.processingDialog = false;
        this.showNotification("danger", e.message, "", 4000);
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data") {
        var dataField = e.column.dataField;
        if(dataField == 'PLAN_QTY' || dataField == 'PROD_PLAN_QTY' || dataField == 'PROD_QTY' || dataField == 'DELI_QTY' 
            || dataField == 'STOCK_QTY' || dataField == 'DELI_PER'){
          e.cellElement.style.backgroundColor = "#FFA726";
          if(dataField == 'DELI_PER'){
            e.cellElement.style.color = e.value < 0 ? "#F44336" : (e.value == 0 ? "" : "#2196F3");
          }
        }else if(dataField == 'ACT_BF_3' || dataField == 'ACT_BF_2' || dataField == 'PLAN_BF_1'){
          e.cellElement.style.backgroundColor = "#40C4FF";
        }else if(dataField == 'ACT_BF_12' || dataField == 'ACT_BF_11'){
          e.cellElement.style.backgroundColor = "#64FFDA";
        }          
      }
    },
    convertToHeader(_yyyymm){//"202006", "202011"
      _yyyymm = ""+_yyyymm;
      var year = _yyyymm.substr(0,4);
      var month = _yyyymm.substr(4,2);
      switch(month){
        case '01':
          return this.$t('deli_qty')+'-'+year+this.$t("jan");
        break;
        case '02':
          return this.$t('deli_qty')+'-'+year+this.$t("feb");
        break;
        case '03':
          return this.$t('deli_qty')+'-'+year+this.$t("mar");
        break;
        case '04':
          return this.$t('deli_qty')+'-'+year+this.$t("apr");
        break;
        case '05':
          return this.$t('deli_qty')+'-'+year+this.$t("may");
        break;
        case '06':
          return this.$t('deli_qty')+'-'+year+this.$t("jun");
        break;
        case '07':
          return this.$t('deli_qty')+'-'+year+this.$t("jul");
        break;
        case '08':
          return this.$t('deli_qty')+'-'+year+this.$t("aug");
        break;
        case '09':
          return this.$t('deli_qty')+'-'+year+this.$t("sep");
        break;
        case '10':
          return this.$t('deli_qty')+'-'+year+this.$t("oct");
        break;
        case '11':
          return this.$t('deli_qty')+'-'+year+this.$t("nov");
        break;
        case '12':
          return this.$t('deli_qty')+'-'+year+this.$t("dec");
        break;
      }
    },
    addsMonth(_date, _val_add){
      var _mm = Number(_date.substr(4,2))-1;
      var _yyyy = Number(_date.substr(0,4));
      var isYYYYMMDD = _date.length == 8 ? true : false;
      var _day = isYYYYMMDD ? Number(_date.substr(6,2)) : 1;
      _date = new Date(_yyyy,_mm,_day);
      var d = new Date(_date.setMonth(_date.getMonth() + _val_add));
      
      _yyyy = ""+d.getFullYear();
      _mm = ""+(d.getMonth()+1);
      _mm = _mm.length == 1 ? "0"+_mm : _mm;
      _day = ""+d.getDate();
      if(isYYYYMMDD){
        _day = _day.length == 1 ? "0"+_day : _day;
      }else{
        _day = "";
      }
      return ""+_yyyy+_mm+_day;
    },
    async DSO_GRD_2010060_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010060_1',
        para: [this.model_search.MONTH, this.model_search.ITEM_TYPE, this.model_search.ITEM, this.model_search.PLAN_QTY, this.model_search.SORT_BY]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        this.dataGrid1 = row;
      }
    },
    /*NOTE: */
		async LG_LST_2010060(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_2010060',
        para: _param
			}
			switch(_param[0]){
        case 'ITEM_TYPE':
          this.dataList.lstItemType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstItemType.unshift({CODEKEY: "", CODEDESC: this.$t("all")});
          break;
      }
    },
	},
}
</script>
