<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select v-model="model_search.WH_PK" :label="$t('warehouse')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstWH" 
                        @dblclick="onClickLabel('RTN_WH_PK')" placeholder=" " readonly dense hide-details />
        </v-col>
        <v-col md="1" class="px-1 py-2">
          <date-picker :inputValue="model_search.DATE" :label="$t('date')" @returnValue="model_search.DATE = $event" ></date-picker>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          
        </v-col>
        <v-col md="3" class="px-1 py-2" align="right">
          
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-btn icon tile :color="currentTheme"  @click="onClickButton('btnSearch')" :title="$t('btn_search')" :disabled="isProcessing">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col cols="12">
          <DxDataGrid column-resizing-mode="widget" ref="grdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                :height="limitHeightGrd1" :loadPanel="{ enabled: true, text: $t('is_loading', 'common') }" :no-data-text="$t('no_data', 'common')" 
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowPrepared="onRowPrepared">
                <DxPaging :enabled="false" />
                <DxSelection mode="single" show-check-boxes-mode="none" />

                <DxColumn :caption="$t('tr_type')">
                  <DxColumn data-field="TR_TYPE" :caption="$t('transaction')"
                              data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                  <DxColumn data-field="TR_DATE" :caption="$t('tr_date')" 
                              data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                </DxColumn>
                <DxColumn :caption="$t('item_type_10')">
                  <DxColumn data-field="QTY_10" :caption="$t('qty_10')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                  <DxColumn data-field="AMT_10" :caption="$t('amt_10')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                </DxColumn>
                <DxColumn :caption="$t('item_type_20')">
                  <DxColumn data-field="QTY_20" :caption="$t('qty_20')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                  <DxColumn data-field="AMT_20" :caption="$t('amt_20')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                </DxColumn>
                <DxColumn :caption="$t('item_type_30')">
                  <DxColumn data-field="QTY_30" :caption="$t('qty_30')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                  <DxColumn data-field="AMT_30" :caption="$t('amt_30')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                </DxColumn>
                <DxColumn :caption="$t('item_total')">
                  <DxColumn data-field="QTY_TT" :caption="$t('qty_tt')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                  <DxColumn data-field="AMT_TT" :caption="$t('amt_tt')" width="10%"
                              dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                </DxColumn>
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
import DatePicker from '@/components/control/DatePicker';
export default {
  layout: 'default',
  middleware: 'user',

  components: {  CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                'date-picker': DatePicker,},
  data: () => ({
    
    dataList: {lstWH: []},
    model_search: {DATE: "", WH_PK: ""},
    dataGrid1: [],
    
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "model_search.DATE"(val){
      this.onChangeField('DATE');
    },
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
    onBindDataList(){
      this.LG_LST_5060060( ["WAREHOUSE",this.user.TCO_COMPANY_PK,this.user.PK]);
    },
    onChangeField(obj){
      switch(obj){
        case 'DATE':
          this.dataGrid1 = [];
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
           this.DSO_GRD_5060060('select');
          break;
      }
    },
    onRowPrepared(e) {
        if (e.rowType == "data") {
          var _color_code = "";
          e.rowElement.style.backgroundColor = (Number(e.data.STT)%2 == 0) ? "#E1F5FE" : "#FBE9E7";
        }
      },
    async DSO_GRD_5060060(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5060060',
        para: [this.model_search.WH_PK, this.model_search.DATE]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        this.dataGrid1 = row;
      }
    },
    /*NOTE: */
		async LG_LST_5060060(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5060060',
        para: _param
			}
			switch(_param[0]){
        case "WAREHOUSE":
          this.dataList.lstWH = await this._dsoCall(dso, 'select', false);
          this.model_search.WH_PK = 335;//default warehouse: WH400
          break;
      }
    },
	},
}
</script>
