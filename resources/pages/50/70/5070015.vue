<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12" fluid class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="3" class="px-1 py-2">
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
              <v-select v-model="modelSearch.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company')"
                  @change="onChangeField('COMPANY')" placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select v-model="modelSearch.WH_PK" :items="dataList.lstWH" item-text="TEXT" item-value="PK" :label="$t('wh')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="2" class="pa-0">
              <v-text-field :label="$t('slip_no')" v-model="modelSearch.SLIP_NO" placeholder=" " clearable dense hide-details  />
            </v-col>
            
            <v-col md="3" class="px-1 py-2" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="pa-1">
              <DxDataGrid ref="refGrdApprove" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdDetail" 
                :height="heightGridDetail" :allow-column-reordering="true" :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true" >
                  <DxEditing :allow-updating="false" mode="cell" />
                  <DxPaging v-if="dsGrdDetail.length < 500" :page-size="dsGrdDetail.length" />
                  <DxScrolling v-else mode="infinite" />
                  <DxSelection mode="multiple" show-check-boxes-mode="none" />


                  <DxColumn  data-field="INSPECTION_DT" :allow-editing="false" :caption="$t('grd_inspection_dt')"
                                  data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="SLIP_NO" :allow-editing="false" :caption="$t('grd_slip_no')" width="120"/>
                  <DxColumn  data-field="OUT_WH_NAME" :allow-editing="false" :caption="$t('grd_wh')" min-width="150" max-width="100%"/>
                  <DxColumn  data-field="CHARGER_NM" :allow-editing="false" :caption="$t('grd_charger')" width="100"/>
                  <DxColumn  data-field="ITEM_CODE" :allow-editing="false" :caption="$t('grd_item_code')" width="100"/>
                  <DxColumn  data-field="ITEM_NAME" :allow-editing="false" :caption="$t('grd_item_name')" width="180"/>
                  <DxColumn  data-field="PO_NO" :allow-editing="false" :caption="$t('grd_po_no')" width="100"/>
                  <DxColumn  data-field="LOT_NO" :allow-editing="false" :caption="$t('grd_lot_no')" width="100"/>
                  <DxColumn data-field="INSPECTION_TYPE" :caption="$t('grd_inspection_type')" 
                              dataType="string" :allow-editing="false" width="100" alignment="left" >
                    <DxLookup display-expr="CODEDESC" value-expr="CODEKEY" :data-source="dataList.lstInspectionType" />
                  </DxColumn>
                  <DxColumn  data-field="UOM" :allow-editing="false" :caption="$t('grd_uom')" width="60"/>
                  <DxColumn data-field="QC_QTY" :caption="$t('grd_qc_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="UNIT_PRICE" :caption="$t('grd_u_price')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="UNIT_PRICE_2" :caption="$t('grd_u_price_2')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="ITEM_AMOUNT" :caption="$t('grd_item_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>

                  <DxColumn data-field="DISCOUNT_RATE_1" :caption="$t('grd_dc_rate_1')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_AMT_1" :caption="$t('grd_dc_amt_1')" 
                              dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_RATE_2" :caption="$t('grd_dc_rate_2')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_AMT_2" :caption="$t('grd_dc_amt_2')" 
                              dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_RATE_3" :caption="$t('grd_dc_rate_3')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_AMT_3" :caption="$t('grd_dc_amt_3')" 
                              dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_RATE_4" :caption="$t('grd_dc_rate_4')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_AMT_4" :caption="$t('grd_dc_amt_4')" 
                              dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="TAX_RATE" :caption="$t('grd_tax_rate')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="DISCOUNT_AMT_TT" :caption="$t('grd_dc_amt_tt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="VAT_AMOUNT" :caption="$t('grd_vat_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="TOTAL_AMOUNT" :caption="$t('grd_total_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="100" alignment="right"/>
                  <DxColumn data-field="GOOD_QTY" :caption="$t('grd_good_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="DEFECT_QTY" :caption="$t('grd_deffect_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="DEFECT_TOTAL_QTY" :caption="$t('grd_deffect_total_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="REWORK_QTY" :caption="$t('grd_rework_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="DISCARD_QTY" :caption="$t('grd_discard_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn  data-field="DEFECT_ID1" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="DEFECT_ID1_QTY" :visible="false" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn  data-field="DEFECT_ID2" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="DEFECT_ID2_QTY" :visible="false"
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn  data-field="DEFECT_ID3" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="DEFECT_ID3_QTY" :visible="false"
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="DEFECT_OTHER_QTY" :visible="false"
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn  data-field="GOOD_IN_WH_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="IN_WH_GOOD" :allow-editing="false" :caption="$t('grd_in_wh_good')" width="100"/>
                  <DxColumn  data-field="GOOD_IN_LOCATION_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="IN_LOCATION_GOOD" :allow-editing="false" :caption="$t('grd_in_loc_good')" width="100"/>
                  <DxColumn  data-field="REWORK_IN_WH_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="IN_WH_REWORK" :allow-editing="false" :caption="$t('grd_in_wh_rework')" width="100"/>
                  <DxColumn  data-field="DEFECT_IN_WH_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="IN_WH_DEFECT" :allow-editing="false" :caption="$t('grd_in_wh_deffect')" width="100"/>
                  <DxColumn  data-field="DEFECT_IN_LOCTION_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="IN_LOCATION_DEFECT" :allow-editing="false" :caption="$t('grd_in_loc_deffect')" width="100"/>
                  <DxColumn  data-field="DESCRIPTION" :allow-editing="false" :caption="$t('grd_description')" :visible="false"/>
                  <DxColumn  data-field="RETURN_TYPE" :allow-editing="false" :visible="false" />
                  <DxColumn  data-field="REMARK" :allow-editing="false" :caption="$t('grd_remark')" width="150"/>
                  <DxColumn  data-field="TLG_SA_SALEORDER_M_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="OUT_LOCATION_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="OUT_LOCATION_NAME" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="TABLE_PK" :allow-editing="false" :visible="false"/>
                  <DxColumn  data-field="TABLE_NAME" :allow-editing="false" :visible="false"/>

                  <DxSummary>
                    <DxTotalItem column="QC_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="ITEM_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DISCOUNT_AMT_1" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DISCOUNT_AMT_2" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DISCOUNT_AMT_3" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DISCOUNT_AMT_4" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DISCOUNT_AMT_TT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="VAT_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="TOTAL_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="GOOD_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DEFECT_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DEFECT_TOTAL_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="REWORK_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DISCARD_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DEFECT_ID1_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DEFECT_ID2_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                    <DxTotalItem column="DEFECT_ID3_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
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
  DxFilterRow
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
    'date-picker': DatePicker,
    },

  data: () => ({
    modelSearch: { COMPANY: "", FROM_DT: "", TO_DT: "", SLIP_NO: "", WH_PK: ""},
    dataList: { lstCompany: [], lstWH: [], lstInspectionType: []},
    dsGrdDetail:[],
  }),
  watch:{
    
  },
  mounted() {   
    

    let today = new Date();
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelSearch.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;

    this.getListCodes();
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridDetail() { return this.windowHeight-160},
  },

  methods: { 
    async getListCodes() {
      this.LG_LST_5070015(["COMPANY",this.user.TCO_COMPANY_PK, this.modelSearch.WH_TYPE, this.user.PK]);
    },
    summaryFooter({ value }) {
      return `${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_5070015('select');
          break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'COMPANY':
          this.LG_LST_5070015(["WH",this.modelSearch.COMPANY, this.modelSearch.WH_TYPE, this.user.PK]);
          break;
        case 'WH_TYPE':
          this.LG_LST_5070015(["WH",this.modelSearch.COMPANY, this.modelSearch.WH_TYPE, this.user.PK]);
          break;
      }
    },
    async LG_LST_5070015(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5070015',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.modelSearch.COMPANY = this.dataList.lstCompany.length > 0 ? this.dataList.lstCompany[0].CODEKEY : "";
          this.dataList.lstCompany.push({CODEKEY: "", CODEDESC: this.$t('option_all')});

          this.onChangeField("COMPANY");
        break;
        case "WH":
          this.dataList.lstWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWH.push({PK: "", TEXT: this.$t('option_all')});

          this.modelSearch.WH_PK = "";
        break;
      }
    },
    
    /*NOTE: */
		async DSO_GRD_5070015(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5070015',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.COMPANY, this.modelSearch.WH_PK, this.modelSearch.SLIP_NO]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdDetail = row;
      }
    },
  }
}
</script>
