<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="1" class="px-1 py-2">
          <date-picker :inputValue="model_search.DATE" :label="$t('date')" @returnValue="model_search.DATE = $event" ></date-picker>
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
        <v-col cols="12">
          <DxDataGrid column-resizing-mode="widget" ref="grdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellPrepared="onCellPrepared">
                <DxPaging :enabled="false" />
                <DxColumn data-field="PARTNER_ID" :caption="$t('partner_id')" :group-index="0"
                            data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name')" 
                            data-type="string" :allow-editing="false" width="30%" css-class="cell-align-left"/>
                <DxColumn data-field="VOUCHERNO" :caption="$t('voucher_no')" 
                            data-type="string" :allow-editing="false" width="15%" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_TYPE" :caption="$t('item_type')" 
                            data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                <DxColumn data-field="AR_AMT" :caption="$t('ar_amt')" width="10%"
                            dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="REMARK" :caption="$t('description')" 
                            data-type="string" :allow-editing="false" width="25%" css-class="cell-align-left"/>
                          
                <DxSummary>
                  <DxGroupItem column="AR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryARAmt" />

                  <DxTotalItem column="AR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryARAmt_footer"/>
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
import DatePicker from '@/components/control/DatePicker';
import {
  DxGroupItem,
} from 'devextreme-vue/data-grid';
export default {
  layout: 'default',
  middleware: 'user',

  components: { DxGroupItem, CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                'date-picker': DatePicker,},
  data: () => ({
    
    model_search: {DATE: ""},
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
    summaryARAmt({ value }) {
      return `${this.$t('summary_ar_amt')}: ${parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    summaryARAmt_footer({ value }) {
      return `${this.$t('footer_ar_amt')}: ${parseFloat(value).toFixed(2).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
    },
    onBindDataList(){
      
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
           this.DSO_GRD_2010080_1('select');
          break;
        case 'btnExcel':
          this.onReport();
          break;
      }
    },
    async onReport(){
      try {
        this.processingDialog = true;
        const headerExcel = {DATE: this.model_search.DATE.substr(0,4)+"-"+this.model_search.DATE.substr(4,2)+"-"+this.model_search.DATE.substr(6,2)};
        const res = await this.$axios.$get("/report/rpt2010080/report1", {
          responseType: "blob",
          params: {
            proc: "LG_RPT_2010080_1",
            para: [this.model_search.DATE],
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
              
      }
    },
    async DSO_GRD_2010080_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010080_1',
        para: [this.model_search.DATE]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        this.dataGrid1 = row;
      }
    },
	},
}
</script>
