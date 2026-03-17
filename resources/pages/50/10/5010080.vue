<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12" fluid class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="3" class="px-1 py-2">
              <v-select :label="$t('company')" v-model="modelSearch.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" 
                  @change="onChangeField('COMPANY')" placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('in_item')" v-model="modelSearch.IN_ITEM" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelSearch.SLIP_NO" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-select :label="$t('grid_type')" v-model="modelSearch.GRD_TYPE" :items="dataList.lstGrdType" item-text="CODEDESC" item-value="CODEKEY" 
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="3" class="px-1 py-2" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="3" class="pa-0" align="center">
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
              <v-select :label="$t('out_wh')" v-model="modelSearch.OUT_WH" :items="dataList.lstOutWH" item-text="TEXT" item-value="PK" 
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field :label="$t('out_item')" v-model="modelSearch.OUT_ITEM" placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">

            </v-col>
            <v-col md="3" class="px-1 py-2">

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
                  
                  <DxColumn  data-field="EX_DATE" :allow-editing="false" :caption="$t('grd_ex_date')" data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="SLIP_NO" :allow-editing="false" :caption="$t('grd_slip_no')" width="150"/>
                  <DxColumn  data-field="REF_NO" :allow-editing="false" :caption="$t('grd_ref_no')"/>

                  <DxColumn  data-field="PARTNER_NM" :allow-editing="false" :caption="$t('grd_partner')"/>
                  <DxColumn  data-field="CCY" :allow-editing="false" :caption="$t('grd_ccy')"/>
                  <DxColumn  data-field="OUT_WH_NM" :allow-editing="false" :caption="$t('grd_out_wh')"/>
                  <DxColumn  data-field="OUT_PL_NM" :allow-editing="false" :caption="$t('grd_out_pl')"/>
                  <DxColumn  data-field="CHARGER_NM" :allow-editing="false" :caption="$t('grd_charger')"/>
                  <DxColumn  data-field="DESCRIPTION" :allow-editing="false" :caption="$t('grd_description')"/>
                  <DxColumn  data-field="SEQ" :allow-editing="false" :caption="$t('grd_seq')"/>
                  
                  <DxColumn :caption="$t('grd_return')">
                    <DxColumn  data-field="IN_ITEM_CODE" :allow-editing="false" :caption="$t('grd_in_item_code')" width="100"/>
                    <DxColumn  data-field="IN_ITEM_NM" :allow-editing="false" :caption="$t('grd_in_item_nm')" width="150"/>
                    <DxColumn  data-field="IN_UOM" :allow-editing="false" :caption="$t('grd_in_uom')" width="60"/>
                    <DxColumn  data-field="IN_LOT_NO" :allow-editing="false" :caption="$t('grd_in_lot_no')" width="100"/>
                    <DxColumn  data-field="IN_PO_NO" :allow-editing="false" :caption="$t('grd_in_po_no')" width="100"/>
                    <DxColumn  data-field="IN_GRADE" :allow-editing="false" :caption="$t('grd_in_grade')" width="60"/>
                    <DxColumn data-field="IN_QTY" :caption="$t('grd_in_qty')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                    <DxColumn data-field="IN_UNIT_PRICE" :caption="$t('grd_in_u_price')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                    <DxColumn data-field="IN_DISCOUNT_AMT_TT" :caption="$t('grd_in_dc_amt')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                    <DxColumn data-field="IN_VAT_AMOUNT" :caption="$t('grd_in_vat_amt')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                    <DxColumn data-field="IN_TOTAL_AMOUNT" :caption="$t('grd_in_total_amt')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  </DxColumn>
                  <DxColumn :caption="$t('grd_stock_out')">
                    <DxColumn  data-field="OUT_ITEM_CODE" :allow-editing="false" :caption="$t('grd_out_item_code')" width="100"/>
                    <DxColumn  data-field="OUT_ITEM_NM" :allow-editing="false" :caption="$t('grd_out_item_nm')" width="150"/>
                    <DxColumn  data-field="OUT_UOM" :allow-editing="false" :caption="$t('grd_out_uom')" width="60"/>
                    <DxColumn  data-field="OUT_LOT_NO" :allow-editing="false" :caption="$t('grd_out_lot_no')" width="100"/>
                    <DxColumn  data-field="OUT_PO_NO" :allow-editing="false" :caption="$t('grd_out_po_no')" width="100"/>
                    <DxColumn  data-field="OUT_GRADE" :allow-editing="false" :caption="$t('grd_out_grade')" width="60"/>
                    <DxColumn data-field="OUT_QTY" :caption="$t('grd_out_qty')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                    <DxColumn data-field="OUT_UNIT_PRICE" :caption="$t('grd_out_u_price')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                    <DxColumn data-field="OUT_DISCOUNT_AMT_TT" :caption="$t('grd_out_dc_amt')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                    <DxColumn data-field="OUT_VAT_AMOUNT" :caption="$t('grd_out_vat_amt')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                    <DxColumn data-field="OUT_TOTAL_AMOUNT" :caption="$t('grd_out_total_amt')" 
                                    dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  </DxColumn>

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
    modelSearch: { COMPANY: "", IN_ITEM: "", FROM_DT: "", TO_DT: "", SLIP_NO: "", OUT_WH: "", OUT_ITEM: "", 
                    GRD_TYPE: "", REPORT: ""},
    dataList: { lstCompany: [], lstOutWH: [], lstGrdType: [], lstReport: []},
    dsGrdDetail:[],
  }),
  watch:{
    
  },
  mounted() {   
    this.LG_LST_5010080(["COMPANY",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.LG_LST_5010080(["REPORT",this.user.TCO_COMPANY_PK, this.user.PK]);


    this.dataList.lstGrdType.push({CODEKEY: "10", CODEDESC: this.$t("option_grand")});
    this.dataList.lstGrdType.push({CODEKEY: "20", CODEDESC: this.$t("option_wh_subtotal")});
    this.dataList.lstGrdType.push({CODEKEY: "30", CODEDESC: this.$t("option_wh_date_subtotal")});
    this.modelSearch.GRD_TYPE = "10";

    let today = new Date();
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelSearch.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridDetail() { return this.windowHeight-200},
  },

  methods: { 
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_5010080('select');
          break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'COMPANY':
          this.LG_LST_5010080(["OUT_WH",this.modelSearch.COMPANY, this.user.PK]);
          break;
      }
    },
    async LG_LST_5010080(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5010080',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.modelSearch.COMPANY = this.dataList.lstCompany.length > 0 ? this.dataList.lstCompany[0].CODEKEY : "";
          this.dataList.lstCompany.push({CODEKEY: "", CODEDESC: this.$t('option_all')});

          this.onChangeField("COMPANY");
        break;
        case "OUT_WH":
          this.dataList.lstOutWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstOutWH.push({PK: "", TEXT: this.$t('option_all')});
          this.modelSearch.OUT_WH = "";
        break;
        case "REPORT":
          this.dataList.lstReport = await this._dsoCall(dso, 'select', false);
          this.modelSearch.REPORT = this.dataList.lstReport.length > 0 ? this.dataList.lstReport[0].CODEKEY : "";
        break;
      }
    },
    /*NOTE: */
		async DSO_GRD_5010080(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010080',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.SLIP_NO, this.modelSearch.IN_ITEM, 
              this.modelSearch.OUT_ITEM, this.modelSearch.OUT_WH, this.modelSearch.COMPANY, this.user.PK]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdDetail = row;
      }
    },
  }
}
</script>
