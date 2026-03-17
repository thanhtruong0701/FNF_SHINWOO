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
        <v-col md="12" class="py-1">
          <DxDataGrid column-resizing-mode="widget" ref="refGrdSummary" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSummary" 
                :height="limitHeightGrdSummary" :no-data-text="$t('no_data')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                <DxPaging :enabled="false" />
                <DxColumn data-field="INFO_DATE" :caption="$t('info_date')"
                            data-type="string" :allow-editing="false" width="20%" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_TYPE_10" :caption="$t('item_type_10')" width="20%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="ITEM_TYPE_20" :caption="$t('item_type_20')" width="20%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="ITEM_TYPE_30" :caption="$t('item_type_30')" width="20%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="AR_AMT" :caption="$t('ar_amt')" width="20%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
					</DxDataGrid>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="12" class="py-1">
          <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="limitHeightGrdDetail" :no-data-text="$t('no_data')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowPrepared="onRowPrepared">
                <DxPaging :enabled="false" />
                <DxColumn data-field="PARTNER_ID" :caption="$t('partner_id')"
                            data-type="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
                <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name')" 
                            data-type="string" :allow-editing="false" width="25%" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_TYPE_10" :caption="$t('item_type_10')" width="15%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="ITEM_TYPE_20" :caption="$t('item_type_20')" width="15%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="ITEM_TYPE_30" :caption="$t('item_type_30')" width="15%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="AR_AMT" :caption="$t('ar_amt')" width="15%"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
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
    
    model_search: {AR_DT: ""},
    dsGrdSummary: [],
    dsGrdDetail: [],
    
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
    limitHeightGrdSummary() { return (this.windowHeight-170)*0.3 },
    limitHeightGrdDetail() { return (this.windowHeight-170)*0.7 },
	},
  methods: {
    onBindDataList(){
      
    },
    onChangeField(obj){
      switch(obj){
        case 'AR_DT':
          this.dsGrdSummary = [];
          this.dsGrdDetail = [];
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
           this.DSO_GRD_2010090_1('select');
           this.DSO_GRD_2010090_2('select');
          break;
        case 'btnExcel':
          this.onReport();
          break;
      }
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        if(!this._hasValue(e.data.PARTNER_ID)){
          e.rowElement.style.backgroundColor = "#F4FF81";
        }
      }
    },
    async onReport(){
      try {
        this.processingDialog = true;
        const res = await this.$axios.$get("/report/rpt2010090/report1", {
          responseType: "blob",
          params: {
            para: [{AR_DT: this.model_search.AR_DT}]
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
    async DSO_GRD_2010090_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010090_1',
        para: [this.model_search.AR_DT]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        this.dsGrdDetail =row;
      }
    },
    async DSO_GRD_2010090_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010090_2',
        para: [this.model_search.AR_DT]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        this.dsGrdSummary = row;
      }
    },
	},
}
</script>
