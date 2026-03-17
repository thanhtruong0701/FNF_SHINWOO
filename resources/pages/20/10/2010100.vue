<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="1" class="px-1 py-2">
          <date-picker :inputValue="model_search.AR_DT" :label="$t('ar_date')" @returnValue="model_search.AR_DT = $event" ></date-picker>
        </v-col>
        <v-col md="4" class="px-1 py-2" align="right">
          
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
        <v-tabs center-active color="red" class="py-0" v-model="model_search.TAB_KEY">
          <v-tab key="0">{{$t('sales_person')}}</v-tab>
          <v-tab key="1">{{$t('area')}}</v-tab>
          <v-tab-item key="0">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col cols="12">
                <DxDataGrid column-resizing-mode="widget" ref="refGrdSalesPerson" 
                      :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSalesPerson" 
                      :height="limitHeightGrd1" :no-data-text="$t('no_data')"
                      :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowPrepared="onRowPreparedGrdSalesPerson">
                      <DxPaging :enabled="false" />
                      <DxColumn data-field="SALESPERSON" :caption="$t('sales_person')" 
                                  data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                      <DxColumn data-field="PARENT_CODE" :caption="$t('parent_code')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="CUS_AREA_NM" :caption="$t('cus_area_name')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn :caption="$t('ar_date_total')" alignment="center">
                        <DxColumn data-field="DATE_TYPE_10" :caption="$t('date_type_10')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="DATE_TYPE_20" :caption="$t('date_type_20')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="DATE_TYPE_30" :caption="$t('date_type_30')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="DATE_TYPE_TT" :caption="$t('date_type_total')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      </DxColumn>
                      <DxColumn :caption="$t('current_month_total')" alignment="center">
                        <DxColumn data-field="CURR_MONTH_10" :caption="$t('curr_month_10')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="CURR_MONTH_20" :caption="$t('curr_month_20')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="CURR_MONTH_30" :caption="$t('curr_month_30')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="CURR_MONTH_TT" :caption="$t('curr_month_total')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      </DxColumn>
                </DxDataGrid>
              </v-col>
            </v-row>
          </v-tab-item>
          <v-tab-item key="1">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col cols="12">
                <DxDataGrid column-resizing-mode="widget" ref="refGrdArea" 
                      :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdArea" 
                      :height="limitHeightGrd1" :no-data-text="$t('no_data')" :onRowPrepared="onRowPreparedGrdArea"
                      :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                      <DxPaging :enabled="false" />
                      <DxColumn data-field="PARENT_CODE" :caption="$t('partner_id')"
                                  data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                      <DxColumn data-field="CUS_AREA_NM" :caption="$t('cus_area_name')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name')" 
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn :caption="$t('ar_date_total')" alignment="center">
                        <DxColumn data-field="DATE_TYPE_10" :caption="$t('date_type_10')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="DATE_TYPE_20" :caption="$t('date_type_20')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="DATE_TYPE_30" :caption="$t('date_type_30')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="DATE_TYPE_TT" :caption="$t('date_type_total')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      </DxColumn>
                      <DxColumn :caption="$t('current_month_total')" alignment="center">
                        <DxColumn data-field="MONTH_TYPE_10" :caption="$t('curr_month_10')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="MONTH_TYPE_20" :caption="$t('curr_month_20')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="MONTH_TYPE_30" :caption="$t('curr_month_30')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="MONTH_TYPE_TT" :caption="$t('curr_month_total')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      </DxColumn>
                </DxDataGrid>
              </v-col>
            </v-row>
          </v-tab-item>
        </v-tabs>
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

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                'date-picker': DatePicker,},
  data: () => ({
    
    model_search: {AR_DT: "", TAB_KEY: ""},
    dsGrdSalesPerson: [],
    dsGrdArea: [],
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "model_search.AR_DT"(val){
      this.onChangeField('AR_DT');
    },
  },
  mounted(){
    /*TODO: */
    this.onBindDataList();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-200 },
	},
  methods: {
    onBindDataList(){
      
    },
    onChangeField(obj){
      switch(obj){
        case 'DATE':
          this.dsGrdSalesPerson = [];
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          if(this.model_search.TAB_KEY == "0"){
            this.DSO_GRD_2010100_1('select');
          }else if(this.model_search.TAB_KEY == "1"){
            this.DSO_GRD_2010100_2('select');
          }
          
          break;
        case 'btnExcel':
          this.onReport();
          break;
      }
    },
    onRowPreparedGrdSalesPerson(e) {
      if (e.rowType == "data") {
        if(e.data.COLOR_LV == 1){
          e.rowElement.style.backgroundColor = "#EF9A9A";
        }else if(e.data.COLOR_LV == 2){
          e.rowElement.style.backgroundColor = "#A5D6A7";
        }else if(e.data.COLOR_LV == 3){
          e.rowElement.style.backgroundColor = "#F0F4C3";
        }
      }
    },
    onRowPreparedGrdArea(e) {
      if (e.rowType == "data") {
        if(e.data.COLOR_LV == 1){
          e.rowElement.style.backgroundColor = "#EF9A9A";
        }else if(e.data.COLOR_LV == 2){
          e.rowElement.style.backgroundColor = "#A5D6A7";
        }else if(e.data.COLOR_LV == 3){
          e.rowElement.style.backgroundColor = "#F0F4C3";
        }
      }
    },
    async onReport(){
      try {
        this.processingDialog = true;
        var res = null;
        if(this.model_search.TAB_KEY == "0"){
          res = await this.$axios.$get("/report/rpt2010100/report1", {
            responseType: "blob",
            params: {
              para: [{AR_DT: this.model_search.AR_DT}]
            }
          });
        }else if(this.model_search.TAB_KEY == "1"){
          res = await this.$axios.$get("/report/rpt2010100/report2", {
            responseType: "blob",
            params: {
              para: [{AR_DT: this.model_search.AR_DT}]
            }
          });
        }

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
    async DSO_GRD_2010100_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010100_1',
        para: [this.model_search.AR_DT]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        for(var i = 0; i < row.length; i++){
          row[i].COLOR_LV = 0;
          if(!this._hasValue(row[i].SALESPERSON)){
            row[i].SALESPERSON = this.$t('sum_total');
            row[i].COLOR_LV = 1;
          }else if(!this._hasValue(row[i].PARENT_CODE)){
            row[i].PARENT_CODE = this.$t('total_sales_person')+': '+row[i].SALESPERSON;
            row[i].COLOR_LV = 2;
          }else if(!this._hasValue(row[i].CUS_AREA_NM)){
            row[i].CUS_AREA_NM = this.$t('total_parent_code')+': '+row[i].PARENT_CODE;
            row[i].COLOR_LV = 3;
          }
        }
        this.dsGrdSalesPerson = row ;
        /*for(var i = 0; i < this.dsGrdSalesPerson.length; i++){
          this.dsGrdSalesPerson[i].COLOR_LV = 0;
          if(!this._hasValue(this.dsGrdSalesPerson[i].SALESPERSON)){
            this.dsGrdSalesPerson[i].SALESPERSON = this.$t('sum_total');
            this.dsGrdSalesPerson[i].COLOR_LV = 1;
          }else if(!this._hasValue(this.dsGrdSalesPerson[i].PARENT_CODE)){
            this.dsGrdSalesPerson[i].PARENT_CODE = this.$t('total_sales_person')+': '+this.dsGrdSalesPerson[i].SALESPERSON;
            this.dsGrdSalesPerson[i].COLOR_LV = 2;
          }else if(!this._hasValue(this.dsGrdSalesPerson[i].CUS_AREA_NM)){
            this.dsGrdSalesPerson[i].CUS_AREA_NM = this.$t('total_parent_code')+': '+this.dsGrdSalesPerson[i].PARENT_CODE;
            this.dsGrdSalesPerson[i].COLOR_LV = 2;
          }
        }*/
      }
    },
    async DSO_GRD_2010100_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010100_2',
        para: [this.model_search.AR_DT]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        for(var i = 0; i < row.length; i++){
          row[i].COLOR_LV = 0;
          if(!this._hasValue(row[i].PARENT_CODE)){
            row[i].PARENT_CODE = this.$t('sum_total');
            row[i].COLOR_LV = 1;
          }else if(!this._hasValue(row[i].CUS_AREA_NM)){
            row[i].CUS_AREA_NM = this.$t('total_parent_code')+': '+row[i].PARENT_CODE;
            row[i].COLOR_LV = 2;
          }else if(!this._hasValue(row[i].PARTNER_NAME)){
            row[i].PARTNER_NAME = this.$t('total_area')+': '+row[i].CUS_AREA_NM;
            row[i].COLOR_LV = 3;
          }
        }
        this.dsGrdArea = row;

        /*for(var i = 0; i < this.dsGrdArea.length; i++){
          this.dsGrdArea[i].COLOR_LV = 0;
          if(!this._hasValue(this.dsGrdArea[i].PARENT_CODE)){
            this.dsGrdArea[i].PARENT_CODE = this.$t('sum_total');
            this.dsGrdArea[i].COLOR_LV = 1;
          }else if(!this._hasValue(this.dsGrdArea[i].CUS_AREA_NM)){
            this.dsGrdArea[i].CUS_AREA_NM = this.$t('total_parent_code')+': '+this.dsGrdArea[i].PARENT_CODE;
            this.dsGrdArea[i].COLOR_LV = 2;
          }else if(!this._hasValue(this.dsGrdArea[i].PARTNER_NAME)){
            this.dsGrdArea[i].PARTNER_NAME = this.$t('total_area')+': '+this.dsGrdArea[i].CUS_AREA_NM;
            this.dsGrdArea[i].COLOR_LV = 2;
          }
        }*/
      }
    },
	},
}
</script>
