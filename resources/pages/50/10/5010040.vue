<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="pa-2 py-0">
      <v-row  align="center">
        <v-col md="1">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="6" align="right" class="px-0" style="color:red">
              {{$t('bal_yn')}}
            </v-col>
            <v-col md="6" align="left" class="px-0">
              <v-checkbox v-model="model_search.chkBal" dense hide-details class="ma-0 pa-0" :color="currentTheme" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="3" >
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" align="right">
              {{$t('order_dt')}}
            </v-col>
            <v-col md="4" class="px-0">
              <DxDateBox type="date" dateSerializationFormat="yyyyMMdd" display-format="yyyy-MM-dd" v-model="model_search.dtOrdFrom"/>
            </v-col>
            <v-col md="4" class="px-0">
              <DxDateBox type="date" dateSerializationFormat="yyyyMMdd" display-format="yyyy-MM-dd" v-model="model_search.dtOrdTo" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="3">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" align="right">
              {{$t('etd_dt')}}
            </v-col>
            <v-col md="4" class="px-0">
              <DxDateBox type="date" dateSerializationFormat="yyyyMMdd" display-format="yyyy-MM-dd" v-model="model_search.dtETDFrom" />
            </v-col>
            <v-col md="4" class="px-0">
              <DxDateBox type="date" dateSerializationFormat="yyyyMMdd" display-format="yyyy-MM-dd" v-model="model_search.dtETDTo" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="3">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" align="right">
              {{$t('slip_dt')}}
            </v-col>
            <v-col md="4" class="px-0">
              <DxDateBox type="date" dateSerializationFormat="yyyyMMdd" display-format="yyyy-MM-dd" v-model="model_search.dtSlipFrom" />
            </v-col>
            <v-col md="4" class="px-0">
              <DxDateBox type="date" dateSerializationFormat="yyyyMMdd" display-format="yyyy-MM-dd" v-model="model_search.dtSlipTo" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2">
          <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchMaster')">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="5">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" class="block-status py-0" v-bind:style="{'background-color': blockSO.bgColor}">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="py-0">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{$t('so_no')}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4" align="left" class="px-1 py-0">
                      <v-checkbox v-model="blockSO.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                    </v-col>
                    <v-col md="8" align="right" class="px-1 py-0" style="color:red">
                      {{this._formatCurrency(dataHeader.SO_QTY, "", 0)}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{this._formatCurrency(dataHeader.SO_REC, "", 0)+$t('rec')}}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="block-status py-0" v-bind:style="{'background-color': blockProd.bgColor}">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="py-0">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{$t('production')}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4" align="left" class="px-1 py-0">
                      <v-checkbox v-model="blockProd.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                    </v-col>
                    <v-col md="8" align="right" class="px-1 py-0" style="color:red">
                      {{this._formatCurrency(dataHeader.PROD_QTY, "", 0)}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{this._formatCurrency(dataHeader.PROD_REC, "", 0)+$t('rec')}}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="block-status py-0" v-bind:style="{'background-color': blockFGStock.bgColor}">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="py-0">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{$t('fg_stock')}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4" align="left" class="px-1 py-0">
                      <v-checkbox v-model="blockFGStock.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                    </v-col>
                    <v-col md="8" align="right" class="px-1 py-0" style="color:red">
                      {{this._formatCurrency(dataHeader.FGSTOCK_QTY, "", 0)}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{this._formatCurrency(dataHeader.FGSTOCK_REC, "", 0)+$t('rec')}}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="block-status py-0" v-bind:style="{'background-color': blockDeliReq.bgColor}">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="py-0">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{$t('deli_req')}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4" align="left" class="px-1 py-0">
                      <v-checkbox v-model="blockDeliReq.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                    </v-col>
                    <v-col md="8" align="right" class="px-1 py-0" style="color:red">
                      {{this._formatCurrency(dataHeader.DELIREQ_QTY, "", 0)}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{this._formatCurrency(dataHeader.DELIREQ_REC, "", 0)+$t('rec')}}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="5">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" class="block-status py-0" v-bind:style="{'background-color': blockPPWaiting.bgColor}">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="py-0">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{$t('pp_waiting')}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4" align="left" class="px-1 py-0">
                      <v-checkbox v-model="blockPPWaiting.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                    </v-col>
                    <v-col md="8" align="right" class="px-1 py-0" style="color:red">
                      {{this._formatCurrency(dataHeader.PPWAITING_QTY, "", 0)}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{this._formatCurrency(dataHeader.PPWAITING_REC, "", 0)+$t('rec')}}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="block-status py-0" v-bind:style="{'background-color': blockPrepa.bgColor}">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="py-0">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{$t('preparation')}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4" align="left" class="px-1 py-0">
                      <v-checkbox v-model="blockPrepa.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')" />
                    </v-col>
                    <v-col md="8" align="right" class="px-1 py-0" style="color:red">
                      {{this._formatCurrency(dataHeader.PREPA_QTY, "", 0)}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{this._formatCurrency(dataHeader.PREPA_REC, "", 0)+$t('rec')}}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="block-status py-0" v-bind:style="{'background-color': blockDelied.bgColor}">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="py-0">
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{$t('deliveried')}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="4" align="left" class="px-1 py-0">
                      <v-checkbox v-model="blockDelied.chkBox" dense hide-details class="mt-0" :color="currentTheme" @change="onClickButton('btnSearchDetail')"/>
                    </v-col>
                    <v-col md="8" align="right" class="px-1 py-0" style="color:blue">
                      {{this._formatCurrency(dataHeader.DELIED_QTY, "", 0)}}
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between" no-gutters>
                    <v-col md="12" align="center" class="px-1 py-0">
                      {{this._formatCurrency(dataHeader.DELIED_REC, "", 0)+$t('rec')}}
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="2" class="px-1 py-2">
          <v-text-field v-model="model_search.SlipNo"  :label="$t('slip_no')" placeholder=" " clearable dense hide-details  />
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-text-field v-model="model_search.Cust" :label="$t('cust')" placeholder=" " clearable dense hide-details  />
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-text-field v-model="model_search.SONo" :label="$t('so_no')" placeholder=" " clearable dense hide-details  />
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-text-field v-model="model_search.Grade" :label="$t('grade')" placeholder=" " clearable dense hide-details  />
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-text-field v-model="model_search.Item" :label="$t('item')"  placeholder=" " clearable dense hide-details  />
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchDetail')" :title="$t('btn_search')">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="12" class="pa-1">
          <DxDataGrid column-resizing-mode="widget" ref="grdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowPrepared="onRowPrepared">

								<DxColumn data-field="CUST_NM" :caption="$t('grd1_cust_nm')" 
                            dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
								<DxColumn data-field="ORD_DT" :caption="$t('grd1_ord_dt')" 
                            dataType="date" format="yyyy-MM-dd" :allow-editing="false" width="80" css-class="cell-align-center"/>
								<DxColumn data-field="SO_NO" :caption="$t('grd1_so_no')" 
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="ORD_QTY" :caption="$t('grd1_ord_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="DELI_QTY" :caption="$t('grd1_deli_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="TRANS_DT" :caption="$t('grd1_trans_dt')" 
                            dataType="date" format="yyyy-MM-dd" :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="TRANS_TYPE" :caption="$t('grd1_trans_type')" 
                            dataType="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                <DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="REF_NO" :caption="$t('grd1_ref_no')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_CODE" :caption="$t('grd1_item_code')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NM" :caption="$t('grd1_item_name')" 
                            dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="UOM" :caption="$t('grd1_uom')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="LOT_NO" :caption="$t('grd1_lot_no')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="PO_NO" :caption="$t('grd1_po_no')" 
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="GRADE" :caption="$t('grd1_grade')" 
                            dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="TRANS_QTY" :caption="$t('grd1_trans_qty')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="100" css-class="cell-align-right"/>
                <DxColumn data-field="WH_NM" :caption="$t('grd1_wh_nm')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="CHARGER_NM" :caption="$t('grd1_charger')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="DESCRIPTION" :caption="$t('grd1_description')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="TLG_GD_OUTGO_M_PK" :visible="false"
                            dataType="number" :allow-editing="false" width="0" css-class="cell-align-right"/>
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
    model_search: {chkBal: false, dtOrdFrom: "", dtOrdTo: "", dtETDFrom: "", dtETDTo: "", dtSlipFrom: "", dtSlipTo: "",
                  SlipNo: "", Cust: "", SONo: "", Grade: "", Item: ""},
    dataHeader: {SO_QTY: 0, PROD_QTY: 0, FGSTOCK_QTY: 0, DELIREQ_QTY: 0, PPWAITING_QTY: 0, PREPA_QTY: 0, DELIED_QTY: 0,
                  SO_REC: 0, PROD_REC: 0, FGSTOCK_REC: 0, DELIREQ_REC: 0, PPWAITING_REC: 0, PREPA_REC: 0, DELIED_REC: 0},
    blockSO: {chkBox: false, bgColor: "#EEEEEE"},
    blockProd: {chkBox: false, bgColor: "#76FF03"},
    blockFGStock: {chkBox: false, bgColor: "#90A4AE"},
    blockDeliReq: {chkBox: false, bgColor: "#40C4FF"},
    blockPPWaiting: {chkBox: false, bgColor: "#64FFDA"},
    blockPrepa: {chkBox: false, bgColor: "#F4FF81"},
    blockDelied: {chkBox: false, bgColor: "#FFA726"},
    dataGrid1: [],
  }),
  created() {
		/*TODO: */

  },
  watch: {
    
  },
  mounted(){
    /*TODO: */
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-290 },
	},
  methods: {
      onClickButton(obj){
        switch(obj){
          case 'btnSearchMaster':
            this.DSO_GRD_5010040();
            break;
          case 'btnSearchDetail':
            this.DSO_GRD_5010040_1();
            break;
        }
      },
      onRowPrepared(e) {
        if (e.rowType == "data") {
          var _color_code = "";
          switch(e.data.TRANS_TYPE){
            case 'SO':
              _color_code = this.blockSO.bgColor;
              break;
            case 'PRODUCTION':
              _color_code = this.blockProd.bgColor;
              break;
            case 'F.G STOCK':
              _color_code = this.blockFGStock.bgColor;
              break;
            case 'DELI REQ':
              _color_code = this.blockDeliReq.bgColor;
              break;
            case 'PP WAITING':
              _color_code = this.blockPPWaiting.bgColor;
              break;
            case 'PREPARATION':
              _color_code = this.blockPrepa.bgColor;
              break;
            case 'DELIVERED':
              _color_code = this.blockDelied.bgColor;
              break;
          }
          e.rowElement.style.backgroundColor = _color_code;
        }
      },
      /*NOTE: */
      async DSO_GRD_5010040() {
        const dso = {
          type: 'control',
          selpro: 'LG_SEL_5010040',
          para: [this.model_search.chkBal ? 'Y' : 'N', this.model_search.dtOrdFrom, this.model_search.dtOrdTo, this.model_search.dtETDFrom, this.model_search.dtETDTo,
                                  this.model_search.dtSlipFrom, this.model_search.dtSlipTo],
          data: this.modelMaster
        }
        let row = await this._dsoCall(dso, "select", false);
        if (row) {debugger
          this.dataHeader = { ...row };
        }
      },
      async DSO_GRD_5010040_1(_param) {
        const dso = {
          type: 'grid',
          selpro: 'LG_SEL_5010040_1',
          para: [this.model_search.chkBal ? 'Y' : 'N', this.model_search.dtOrdFrom, this.model_search.dtOrdTo, this.model_search.dtETDFrom, this.model_search.dtETDTo,
                                  this.blockSO.chkBox ? 'Y' : 'N', this.blockProd.chkBox ? 'Y' : 'N', this.blockFGStock.chkBox ? 'Y' : 'N', this.blockDeliReq.chkBox ? 'Y' : 'N', 
                                  this.blockPPWaiting.chkBox ? 'Y' : 'N', this.blockPrepa.chkBox ? 'Y' : 'N', this.blockDelied.chkBox ? 'Y' : 'N', 
                                  this.model_search.Cust, this.model_search.SONo, this.model_search.Grade, this.model_search.Item, 
                                  this.model_search.dtSlipFrom, this.model_search.dtSlipTo, this.model_search.SlipNo, ]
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

  .block-status{
    min-width: 100px;
    min-height: 80px;
    max-height: 100px;
  }
</style>
