<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="4" class="px-1 py-2" align="right">
          
        </v-col>
        <v-col md="1" class="px-1 py-2" align="right">
          {{$t('today')}}
        </v-col>
        <v-col md="1" class="px-1 py-2">
          <DxDateBox type="date" dateSerializationFormat="yyyyMMdd" display-format="yyyy-MM-dd" :disabled="true" v-model="model_search.dtToDay"/>
        </v-col>
        <v-col md="1" class="px-1 py-2" align="right">
          {{$t('bal_yn')}}
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-checkbox v-model="model_search.chkBal" dense hide-details class="ma-0 pa-0" :color="currentTheme" @change="onClickButton('btnSearchMaster')"/>
        </v-col>
        <v-col md="3" class="px-1 py-2" align="right">
          
        </v-col>
      </v-row>
      <v-row>
        <v-col md="1" class="py-0">
          
        </v-col>
        <v-col md="2" class=" py-0" v-bind:style="{'background-color': blockSO.bgColor}">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" align="center" class="py-0">
                  {{$t('block_so_no')}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="4" align="left" class="py-0">
                  <v-checkbox v-model="blockSO.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                </v-col>
                <v-col md="8" align="right" class="py-0" style="color:red">
                  {{this._formatCurrency(dataHeader.SO_QTY, "", 0)}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.SO_AMT, "", 0)+" ("+this.$t('amt')+")"}}
                </v-col>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.SO_REC, "", 0)+" ("+this.$t('record')+")"}}
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class=" py-0" v-bind:style="{'background-color': blockDelied.bgColor}">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" align="center" class="py-0">
                  {{$t('deliveried')}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="4" align="left" class="py-0">
                  <v-checkbox v-model="blockDelied.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                </v-col>
                <v-col md="8" align="right" class="py-0" style="color:blue">
                  {{this._formatCurrency(dataHeader.DELIED_QTY, "", 0)}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELIED_AMT, "", 0)+" ("+this.$t('amt')+")"}} 
                </v-col>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELIED_REC, "", 0)+" ("+this.$t('record')+")"}}
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class=" py-0" v-bind:style="{'background-color': blockDeliBal.bgColor}">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" align="center" class="py-0">
                  {{$t('deli_bal')}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="4" align="left" class="py-0">
                  <v-checkbox v-model="blockDeliBal.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                </v-col>
                <v-col md="8" align="right" class="py-0" style="color:red">
                  {{this._formatCurrency(dataHeader.DELIBAL_QTY, "", 0)}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELIBAL_AMT, "", 0)+" ("+this.$t('amt')+")"}}
                </v-col>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELIBAL_REC, "", 0)+" ("+this.$t('record')+")"}}
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class=" py-0" v-bind:style="{'background-color': blockDeliReq.bgColor}">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" align="center" class="py-0">
                  {{$t('deli_req')}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="4" align="left" class="py-0">
                  <v-checkbox v-model="blockDeliReq.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                </v-col>
                <v-col md="8" align="right" class="py-0" style="color:red">
                  {{this._formatCurrency(dataHeader.DELIREQ_QTY, "", 0)}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELIREQ_AMT, "", 0)+" ("+this.$t('amt')+")"}}
                </v-col>
                <v-col md="6" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELIREQ_REC, "", 0)+" ("+this.$t('record')+")"}}
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class=" py-0" v-bind:style="{'background-color': blockDeliReqBal.bgColor}">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" align="center" class="py-0">
                  {{$t('deli_req_bal')}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="4" align="left" class="py-0">
                  <v-checkbox v-model="blockDeliReqBal.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                </v-col>
                <v-col md="8" align="right" class="py-0" style="color:red">
                  {{this._formatCurrency(dataHeader.DELI_REQ_BAL_QTY, "", 0)}}
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELI_REQ_BAL_AMT, "", 0)+" ("+this.$t('amt')+")"}}
                </v-col>
                <v-col md="12" align="center" class="py-0">
                  {{this._formatCurrency(dataHeader.DELI_REQ_BAL_REC, "", 0)+" ("+this.$t('record')+")"}}
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="1" class="py-0">
          
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="1">
          <v-btn class="ma-1" icon tile color="success" @click="gw_btnShowAllCol = !gw_btnShowAllCol">
								<v-icon>{{ gw_btnShowAllCol == false ? 'mdi-checkbox-multiple-blank-outline' : 'mdi-checkbox-multiple-marked-outline' }} </v-icon>
							</v-btn>
        </v-col>
        <v-col md="3" class="px-3 py-2">
          <v-text-field v-model="model_search.Cust" :label="$t('cust')" placeholder="''" clearable dense hide-details  />
        </v-col>
        <v-col md="3" class="px-3 py-2">
          <v-text-field v-model="model_search.SONo" :label="$t('so_no')" placeholder="''" clearable dense hide-details  />
        </v-col>
        <v-col md="3" class="px-3 py-2">
          <v-text-field v-model="model_search.Item" :label="$t('item')"  placeholder="''" clearable dense hide-details  />
        </v-col>
        <v-col md="1" class="px-1 py-2" align="right">
          <v-btn class="btn ma-1 rounded" tile dark :color="currentTheme"  @click="onClickButton('btnSearchDetail')">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>
        <v-col md="1" class="px-1 py-2" >
          <v-text-field v-model="model_search.LIMIT_ROW" :label="$t('limit_row')"  placeholder="''" clearable dense hide-details  />
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col cols="12">
          <DxDataGrid column-resizing-mode="widget" ref="grdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellPrepared="onCellPrepared" >

                <DxColumn data-field="ORDER_DT" :caption="$t('grd1_ord_dt')" 
                            dataType="date" format="yyyy-MM-dd" :allow-editing="false" width="8%" css-class="cell-align-center"/>
                <DxColumn data-field="SO_NO" :caption="$t('grd1_so_no')" 
                            data-type="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
                <DxColumn data-field="ORD_QTY" :caption="$t('grd1_ord_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
                <DxColumn data-field="DELI_QTY" :caption="$t('grd1_deli_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
                <DxColumn data-field="DELI_BAL" :caption="$t('grd1_deli_bal')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
                <DxColumn data-field="ITEM_CODE" :caption="$t('grd1_item_code')" 
                            dataType="string" :allow-editing="false" width="12%" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NAME" :caption="$t('grd1_item_name')" :visible="gw_btnShowAllCol"
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
								<DxColumn data-field="PARTNER_NAME" :caption="$t('grd1_cust_nm')" 
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
								<DxColumn data-field="UNIT_PRICE" :caption="$t('grd1_u_price')" :visible="gw_btnShowAllCol"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
								<DxColumn data-field="TOTAL_AMOUNT" :caption="$t('grd1_total_amt')" :visible="gw_btnShowAllCol"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
                <DxColumn data-field="SUPLIER" :caption="$t('grd1_supplier')" :visible="gw_btnShowAllCol"
                            dataType="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
                <DxColumn data-field="REQ_QTY" :caption="$t('grd1_req_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>
                <DxColumn data-field="REQ_BAL" :caption="$t('grd1_req_bal')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="8%" css-class="cell-align-right"/>

                <DxSummary>
                  <DxTotalItem column="ORD_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="DELI_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="DELI_BAL" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="UNIT_PRICE" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="TOTAL_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="REQ_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  <DxTotalItem column="REQ_BAL" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                  
                </DxSummary>
								<DxSelection mode="single" show-check-boxes-mode="none" />
                <DxPaging :enabled="false" />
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
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog},
  data: () => ({
    model_search: {chkBal: true, dtToDay: "", Cust: "", SONo: "", LIMIT_ROW: "", Item: ""},
    dataHeader: {SO_QTY: 0, DELIBAL_QTY: 0, DELIREQ_QTY: 0, DELI_REQ_BAL_QTY: 0, DELIED_QTY: 0,
                  SO_REC: 0, DELIBAL_REC: 0, DELIREQ_REC: 0, DELI_REQ_BAL_REC: 0, DELIED_REC: 0,
                  SO_AMT: 0, DELIBAL_AMT: 0, DELIREQ_AMT: 0, DELI_REQ_BAL_AMT: 0, DELIED_AMT: 0},
    blockSO: {chkBox: false, bgColor: "#EEEEEE"},
    blockProd: {chkBox: false, bgColor: "#76FF03"},
    blockDeliBal: {chkBox: false, bgColor: "#90A4AE"},
    blockDeliReq: {chkBox: false, bgColor: "#40C4FF"},
    blockDeliReqBal: {chkBox: false, bgColor: "#64FFDA"},
    blockPrepa: {chkBox: false, bgColor: "#F4FF81"},
    blockDelied: {chkBox: false, bgColor: "#FFA726"},
    dataGrid1: [],
    gw_btnShowAllCol: true,
  }),
  created() {
		/*TODO: */

  },
  watch: {
    
  },
  mounted(){
    /*TODO: */
    this.model_search.dtToDay = this._CurrentDate();
    this.model_search.LIMIT_ROW = 0;
    this.onClickButton('btnSearchMaster');
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-310 },
	},
  methods: {
    summaryFooter({ value }) {
      return `${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
      onClickButton(obj){
        switch(obj){
          case 'btnSearchMaster':
            this.DSO_GRD_2010050();
            break;
          case 'btnSearchDetail':
            this.DSO_GRD_2010050_1();
            break;
        }
      },
      onCellPrepared(e) {
      if (e.rowType == "data") {
        switch(e.column.dataField){
          case 'DELI_QTY':
            e.cellElement.style.backgroundColor = this.blockDelied.bgColor;
            break;
          case 'DELI_BAL':
            e.cellElement.style.backgroundColor = this.blockDeliBal.bgColor;
            break;
          case 'REQ_QTY':
            e.cellElement.style.backgroundColor = this.blockDeliReq.bgColor;
            break;
          case 'REQ_BAL':
            e.cellElement.style.backgroundColor = this.blockDeliReqBal.bgColor;
            break;
        }
          
      }
    },
      /*NOTE: */
      async DSO_GRD_2010050() {
        const dso = {
          type: 'control',
          selpro: 'LG_SEL_2010050_1',
          para: [this.model_search.chkBal ? 'Y' : 'N', this.model_search.dtToDay],
          data: this.modelMaster
        }
        let row = await this._dsoCall(dso, "select", false);
        if (row) {
          this.dataHeader = { ...row };
        }
      },
      async DSO_GRD_2010050_1(_param) {
        const dso = {
          type: 'grid',
          selpro: 'LG_SEL_2010050_2',
          para: [this.model_search.chkBal ? 'Y' : 'N', this.model_search.dtToDay,
                  this.blockSO.chkBox ? 'Y' : 'N', this.blockDelied.chkBox ? 'Y' : 'N', this.blockDeliBal.chkBox ? 'Y' : 'N', 
                  this.blockDeliReq.chkBox ? 'Y' : 'N', this.blockDeliReqBal.chkBox ? 'Y' : 'N',
                  this.model_search.Cust, this.model_search.SONo, this.model_search.Item, this.model_search.LIMIT_ROW]
        }
        this.dataGrid1 = await this._dsoCall(dso, 'select', false);
      },
		},
}
</script>

<style>
  .btn{
    min-width: 100px;
    min-height: 30px;
    max-width: 100px;
    max-height: 30px;
  }

</style>
