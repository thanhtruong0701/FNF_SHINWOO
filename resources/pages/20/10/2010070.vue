<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="3" class="px-1 py-2">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="5" class="px-1 py-0">
              <date-picker :inputValue="model_search.FROM_DT" :label="$t('from_dt')" @returnValue="model_search.FROM_DT = $event" ></date-picker>
            </v-col>
            <v-col md="2" class="px-1 py-0" align="center">
              ~
            </v-col>
            <v-col md="5" class="px-1 py-0">
              <date-picker :inputValue="model_search.TO_DT" :label="$t('to_dt')" @returnValue="model_search.TO_DT = $event" ></date-picker>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="4" class="px-1 py-2" align="right">
          <v-text-field v-model="model_search.ITEM_NM" :label="$t('item')" @dblclick="onClickLabel('ITEM')" 
              :placeholder="$t('dblclick_to_select_item')" clearable dense hide-details  />
        </v-col>
        <v-col md="3" class="px-1 py-2" align="right">
          
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-btn icon tile :color="currentTheme"  @click="onClickButton('btnSearch')" :title="$t('btn_search')" :disabled="isProcessing">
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
                <DxColumn data-field="TR_DATE" :caption="$t('tr_date')" :group-index="0"
                                  data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="VOUCHERNO" :caption="$t('voucher_no')" 
                            data-type="string" :allow-editing="false" width="6%" css-class="cell-align-left"/>
                <DxColumn data-field="PARTNER_ID" :caption="$t('partner_id')" 
                            data-type="string" :allow-editing="false" width="8%" css-class="cell-align-left"/>
                <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name')" 
                            data-type="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
                <DxColumn data-field="QTY" :caption="$t('qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="6%" css-class="cell-align-right"/>
                <DxColumn data-field="UPRICE" :caption="$t('u_price')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
                <DxColumn data-field="NET_TR_AMT" :caption="$t('net_tr_amt')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
								<DxColumn data-field="TT_DC_AMT" :caption="$t('tt_dc_amt')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
								<DxColumn data-field="AR_AMT" :caption="$t('ar_amt')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="120px" css-class="cell-align-right"/>
                
                <DxSummary>
                  <DxGroupItem column="QTY" summary-type="sum" value-format="currency" :customize-text="summaryQty" />
                  <DxGroupItem column="NET_TR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryNetTRAmt" />
                  <DxGroupItem column="TT_DC_AMT" summary-type="sum" value-format="currency" :customize-text="summaryTotalDCAmt" />
                  <DxGroupItem column="AR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryARAmt" />

                  <DxTotalItem column="QTY" summary-type="sum" value-format="currency" :customize-text="summaryQty"/>
                  <DxTotalItem column="NET_TR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryNetTRAmt"/>
                  <DxTotalItem column="TT_DC_AMT" summary-type="sum" value-format="currency" :customize-text="summaryTotalDCAmt"/>
                  <DxTotalItem column="AR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryARAmt"/>
                </DxSummary>
					</DxDataGrid>
        </v-col>
      </v-row>
    </v-card>
    <item-logistic-dialog ref="refItemLogisticDialog"  @callBackData="callBackItemLogistic" />
  </v-container>
</template>

<script>

import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ItemLogisticDialog from '@/components/dialog/ItemLogisticDialog'
import DatePicker from '@/components/control/DatePicker';
import {
  DxGroupItem,
} from 'devextreme-vue/data-grid';
export default {
  layout: 'default',
  middleware: 'user',

  components: { DxGroupItem, CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                 ItemLogisticDialog,
                'date-picker': DatePicker,},
  data: () => ({
    
    model_search: {FROM_DT: "", TO_DT: "", ITEM_NM: "", ITEM_PK: ""},
    dataGrid1: [],
    
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "model_search.FROM_DT"(val){
      this.onChangeField('FROM_DT');
    },
    "model_search.TO_DT"(val){
      this.onChangeField('TO_DT');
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
    summaryQty({ value }) {
      return `${this.$t('summary_qty')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryNetTRAmt({ value }) {
      return `${this.$t('summary_net_tr_amt')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryTotalDCAmt({ value }) {
      return `${this.$t('summary_total_dc_amt')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryARAmt({ value }) {
      return `${this.$t('summary_ar_amt')}: ${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    onBindDataList(){
      
    },
    onChangeField(obj){
      switch(obj){
        case 'FROM_DT':
          this.dataGrid1 = [];
          break;
        case 'TO_DT':
          this.dataGrid1 = [];
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          if(this.model_search.ITEM_PK != ""){
            this.DSO_GRD_2010070_1('select');
          }else{
            this.showNotification("warning", "Information", this.$t('msg_please_select_item_first'));
          }
          
          break;
        case 'btnExcel':
          this.onReport();
          break;
      }
    },
    onClickLabel(obj){
      switch(obj){
        case 'ITEM':
          this.$refs.refItemLogisticDialog.dialogIsShow = true;
          this.$refs.refItemLogisticDialog.gw_GroupType.value = "||Y|Y||";
          break;
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data") {
        var dataField = e.column.dataField;
              
      }
    },
    callBackItemLogistic(obj){
      if(obj){
        this.model_search.ITEM_PK = obj.PK;
        this.model_search.ITEM_NM = obj.ITEM_CODE+" - "+obj.ITEM_NAME;
        this.dataGrid1 = [];
      }
    },
    async onReport(){
      try {
        this.processingDialog = true;
        const headerExcel = {ITEM_NM: this.model_search.ITEM_NM,
                            PERIOD: this.model_search.FROM_DT.substr(0,4)+"-"+this.model_search.FROM_DT.substr(4,2)+"-"+this.model_search.FROM_DT.substr(6,2)
                                  +" ~ "+this.model_search.TO_DT.substr(0,4)+"-"+this.model_search.TO_DT.substr(4,2)+"-"+this.model_search.TO_DT.substr(6,2)};
        const res = await this.$axios.$get("/report/rpt2010070/report1", {
          responseType: "blob",
          params: {
            proc: "LG_RPT_2010070_1",
            para: [this.model_search.FROM_DT, this.model_search.TO_DT, this.model_search.ITEM_PK],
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
    async DSO_GRD_2010070_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010070_1',
        para: [this.model_search.FROM_DT, this.model_search.TO_DT, this.model_search.ITEM_PK]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        this.dataGrid1 = row;
      }
    },
	},
}
</script>
