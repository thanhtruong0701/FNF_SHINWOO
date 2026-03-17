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
            <v-col md="6" class="px-1 py-2">
              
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
                :height="heightGridDetail" :allow-column-reordering="true" :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true" 
                :onRowPrepared="onRowPrepared">
                  <DxEditing :allow-updating="false" mode="cell" />
                  <DxPaging v-if="dsGrdDetail.length < 500" :page-size="dsGrdDetail.length" />
                  <DxScrolling v-else mode="infinite" />
                  <DxSelection mode="multiple" show-check-boxes-mode="none" />


                  <DxColumn  data-field="INSPECTION_DT" :allow-editing="false" :caption="$t('grd_inspection_dt')"
                                  data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="SLIP_NO" :allow-editing="false" :caption="$t('grd_slip_no')" width="120"/>
                  <DxColumn  data-field="AR_PARTNER_CODE" :allow-editing="false" :caption="$t('grd_ar_partner_code')" width="120"/>
                  <DxColumn  data-field="AR_PARTNER_NM" :allow-editing="false" :caption="$t('grd_ar_partner_name')" width="180"/>
                  <DxColumn  data-field="ITEM_CODE" :allow-editing="false" :caption="$t('grd_item_code')" width="100"/>
                  <DxColumn  data-field="ITEM_NAME" :allow-editing="false" :caption="$t('grd_item_name')"  min-width="180" max-width="100%"/>
                  <DxColumn data-field="DEFECT_QTY" :caption="$t('grd_deffect_qty')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="80" alignment="right"/>
                  <DxColumn data-field="UNIT_PRICE" :caption="$t('grd_u_price')" 
                                  dataType="number" format="###,###,###.##" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="DC_AMOUNT" :caption="$t('grd_dc_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="AMOUNT" :caption="$t('grd_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
                  <DxColumn data-field="AR_AMOUNT" :caption="$t('grd_ar_amt')" 
                                  dataType="number" format="###,###,###" :allow-editing="false" width="90" alignment="right"/>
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
    modelSearch: { FROM_DT: "", TO_DT: "",},
    dsGrdDetail:[],
  }),
  watch:{
    
  },
  mounted() {   
    let today = new Date();
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridDetail() { return this.windowHeight-170},
  },

  methods: { 
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_5020030('select');
          break;
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        if(!this._hasValue(e.data.INSPECTION_DT)){
          e.rowElement.style.backgroundColor = "#B3E5FC";
        }else if(!this._hasValue(e.data.SLIP_NO)){
          e.rowElement.style.backgroundColor = "#FFEBEE";
        }
      }
    },
    /*NOTE: */
		async DSO_GRD_5020030(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5020030',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdDetail = row;
        var dsTemp = this.dsGrdDetail.filter(item=> !this._hasValue(item.SLIP_NO));
        for(var i = 0; i < dsTemp.length; i++){
          if(!this._hasValue(dsTemp[i].INSPECTION_DT)){
            dsTemp[i].INSPECTION_DT = "";
            dsTemp[i].AR_PARTNER_NM = this.$t("data_g_total");
          }else if(!this._hasValue(dsTemp[i].SLIP_NO)){
            dsTemp[i].AR_PARTNER_NM = this.$t("data_s_total");
          }
        }
        debugger
      }
    },
  }
}
</script>
