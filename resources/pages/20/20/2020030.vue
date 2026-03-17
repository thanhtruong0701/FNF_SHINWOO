<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="2">
          <date-control type='years' :value="modelSearch.YEAR" @returnValue="modelSearch.YEAR = $event" :label="$t('year')" />
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-select :label="$t('company')" v-model="modelSearch.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" >
          <v-select :label="$t('item_type')" v-model="modelSearch.ITEM_TYPE" :items="dataList.lstItemType" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" >
          <v-text-field v-model="modelSearch.ITEM" :label="$t('item')"  placeholder=" " clearable dense hide-details  />
        </v-col>
        <v-col md="2" class="px-1 py-2" align="center">
          <b style="color:red;">{{dsGrdDetail.length+" "+this.$t('record')}}</b>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSearch')" :title="$t('btn_search')">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="3" class="pa-0" >
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="6" class="px-1 py-2">
              <date-picker :inputValue="modelSearch.FROM_DT" :label="$t('ave_from_dt')" @returnValue="modelSearch.FROM_DT = $event" />
            </v-col>
            <v-col md="6" class="px-1 py-2">
              <date-picker :inputValue="modelSearch.TO_DT" :label="$t('ave_to_dt')" @returnValue="modelSearch.TO_DT = $event" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="8" class="pa-0" >
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="3" class="px-1 py-2" >
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('show_trans_amt')" v-model="modelSearch.TRAMS_AMT_YN" />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('show_ave_amt')" v-model="modelSearch.AVE_AMT_YN" />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-checkbox dense hide-details class="mt-0" v-show="false" :color="currentTheme" :label="$t('show_plan_amt')" v-model="modelSearch.PLAN_AMT_YN" />
            </v-col>
            <v-col md="3" class="px-1 py-2" >
              <v-checkbox dense hide-details class="mt-0" v-show="false"  :color="currentTheme" :label="$t('show_accu_qty')" v-model="modelSearch.ACCU_QTY_YN" />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="1" class="px-1 py-2">
          <v-text-field :label="$t('limit_row')" v-model="modelSearch.LIMIT_ROW"  type="number" placeholder=" " dense  hide-details />
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col cols="12">
          <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :paging="{ pageSize: 300 }"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowPrepared="onRowPrepared">
                <DxSelection mode="single" show-check-boxes-mode="none" />
                <DxKeyboardNavigation :edit-on-key-press="true" />
                <DxPaging v-if="dsGrdDetail.length < 500" :page-size="dsGrdDetail.length" />
                <DxScrolling v-if="dsGrdDetail.length >= 500" mode="infinite" />
                <DxSorting mode="none"/>
                <DxColumn data-field="TLG_BPG_PLAN_M_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="COMPANY_NAME" :caption="$t('company')" :visible="false"
                            data-type="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="INTERNAL_TRANS" :caption="$t('internal_transaction')" :visible="false"
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-center"/>
                <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                            data-type="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_TYPE" :caption="$t('item_type')" 
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="RAW_MAT_STR" :caption="$t('raw_material')" 
                            data-type="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="UNIT_COST" :caption="$t('unit_price')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="AVE_PRICE" :caption="$t('ave_price')" 
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="CCY" :caption="$t('grid_ccy')" 
                            data-type="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                <DxColumn data-field="SEQ" :visible="false"
                            dataType="number" format="###,###,###.##" :allow-editing="false" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="DATA_TYPE" :caption="$t('data_type')" 
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>


                <DxColumn data-field="JAN_QTY" :caption="$t('jan_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
								<DxColumn data-field="FEB_QTY" :caption="$t('feb_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
								<DxColumn data-field="MAR_QTY" :caption="$t('mar_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="APR_QTY" :caption="$t('apr_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="MAY_QTY" :caption="$t('may_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="JUN_QTY" :caption="$t('jun_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="JUL_QTY" :caption="$t('jul_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="AUG_QTY" :caption="$t('aug_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="SEP_QTY" :caption="$t('sep_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="OCT_QTY" :caption="$t('oct_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="NOV_QTY" :caption="$t('nov_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="DEC_QTY" :caption="$t('dec_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="TTL_QTY_YEAR" :caption="$t('ttl_qty_year')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="100" css-class="cell-align-right"/>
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
import DateControl from '@/components/control/DateControl';
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                'date-picker': DatePicker,
                'date-control': DateControl,},
  data: () => ({
    dataList: {lstCompany: [], lstItemType: [], lstCCY: []},
    modelSearch: {YEAR: "", COMPANY: "", ITEM: "", ITEM_TYPE: "", CCY: "", CCY_UNIT: 1, CCY_FROM: "", RATE_CCY_FROM: 1, LIMIT_ROW: 20000,
                  CCY_TO: "", RATE_CCY_TO: 1, FROM_DT: "", TO_DT: "", TRAMS_AMT_YN: true, AVE_AMT_YN: true, PLAN_AMT_YN: false, ACCU_QTY_YN: false},
    dsGrdDetail: [],
    colorCode: {COLOR_USE: "#E1F5FE", COLOR_LIB_1: "#E1F5FE", COLOR_LIB_2: "#FFFDE7" },
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "modelSearch.CCY"(val){
      this.onChangeField('CCY');
    }
  },
  mounted(){
    /*TODO: */
    this.onSetDate_from_to();
    this.onBindDataList();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-200 },
	},
  methods: {
    async onBindDataList(){
      this.BPG_LST_2020030(['COMPANY',this.user.TCO_COMPANY_PK, this.user.PK]);
      this.BPG_LST_2020030(['ITEM_TYPE',this.user.TCO_COMPANY_PK, this.user.PK]);
      this.dataList.lstCCY = await this._getCommonCode( 'LGCM0100',  this.user.TCO_COMPANY_PK  );
      if(this.dataList.lstCCY.length>0){
        this.modelSearch.CCY = this.dataList.lstCCY[0].CODE;
        this.modelSearch.CCY_FROM = this.dataList.lstCCY[0].CODE;
        this.modelSearch.CCY_TO = this.dataList.lstCCY[0].CODE;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'YEAR':
          this.dsGrdDetail = [];
          
          break;
        case 'CCY':
          this.modelSearch.CCY_FROM = this.modelSearch.CCY;
          this.BPG_PRO_2020030_1('update');
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_2020030_1('select');
          break;
      }
    },
    onSetDate_from_to()
    {
      var l_to_dt = this.modelSearch.TO_DT;
      var mm = l_to_dt.substr(4, 2);
      var yyyy = Number(l_to_dt.substr(0, 4));
      var dd = Number(l_to_dt.substr(6, 2));
      var l_last_day=this.getDaysInMonth(l_to_dt.substr(0, 6));

      var l_return_yyyy,l_return_mm,l_return_dd;
      if(mm=='01')
      {
        l_return_mm='12';
        l_return_yyyy=yyyy-1;
      }
      else
      {
        l_return_mm=(""+(Number(mm)-1)).padStart(2,'0');
        l_return_yyyy=yyyy;
      }

      if(l_last_day==Number(dd))
        l_return_dd=this.getDaysInMonth(yyyy+''+l_return_mm);
      else
        l_return_dd=(""+(Number(dd)+1)).padStart(2,'0');

      if(this.getDaysInMonth(l_return_yyyy+''+l_return_mm)<Number(l_return_dd))
        l_return_dd=this.getDaysInMonth(l_return_yyyy+''+l_return_mm)

      this.modelSearch.FROM_DT=l_return_yyyy+''+l_return_mm+l_return_dd;
    },
    getDaysInMonth(yyyymm) //xac dinh thang do co bao nhieu ngay
    {
        // returns the last day of a given month
        var m, y, tmpDate, checkMonth, lastDay

        m = Number(yyyymm.substr(4, 2)) - 1;
        if (m == -1)
            m = Number(yyyymm.substr(5, 1)) - 1;

        y = Number(yyyymm.substr(0, 4));
        tmpDate = new Date(y, m, 28);
        checkMonth = tmpDate.getMonth();
        lastDay = 27;

        while (lastDay <= 31) {
            if (checkMonth != tmpDate.getMonth())
                break;
            lastDay++
        }
        return lastDay;
    },
    onRowPrepared(e) {
      if (e.rowType == "data") {
        //var colorCode = "#E3F2FD";
        var RowGroup = 1;
        RowGroup += (this.modelSearch.TRAMS_AMT_YN ? 1 : 0) + (this.modelSearch.AVE_AMT_YN ? 1 : 0) 
                    + (this.modelSearch.PLAN_AMT_YN ? 1 : 0) + (this.modelSearch.ACCU_QTY_YN ? 1 : 0);
        if(e.dataIndex%RowGroup==0){
          this.colorCode.COLOR_USE = (this.colorCode.COLOR_USE == this.colorCode.COLOR_LIB_1 ? this.colorCode.COLOR_LIB_2 : this.colorCode.COLOR_LIB_1);
        }
        e.rowElement.style.backgroundColor = this.colorCode.COLOR_USE;
      }
    },
    async DSO_GRD_2020030_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'BPG_SEL_2020030_1',
        para: [this.modelSearch.YEAR, this.modelSearch.COMPANY, this.modelSearch.ITEM, this.modelSearch.ITEM_TYPE, this.modelSearch.CCY,
              this.modelSearch.TRAMS_AMT_YN ? "Y" : "N", this.modelSearch.AVE_AMT_YN ? "Y" : "N", this.modelSearch.PLAN_AMT_YN ? "Y" : "N", 
              this.modelSearch.ACCU_QTY_YN ? "Y" : "N", this.modelSearch.CCY_FROM, this.modelSearch.RATE_CCY_FROM, this.modelSearch.CCY_TO,
              this.modelSearch.RATE_CCY_TO, this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.LIMIT_ROW]
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.dsGrdDetail = row;
      }
    },
    async BPG_PRO_2020030_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'BPG_PRO_2020030_1',
        para: [this.modelSearch.YEAR, this.modelSearch.CCY],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.modelSearch.CCY_UNIT = row[0].CCY_UNIT;
      }
    },
    /*NOTE: */
		async BPG_LST_2020030(_param) {
			const dso = {
        type: 'list',
        selpro: 'BPG_LST_2020030',
        para: _param
			}
			switch(_param[0]){
        case 'COMPANY':
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCompany.unshift({CODEKEY: "", CODEDESC: this.$t("option_all")});
          this.modelSearch.COMPANY = "";
          break;
        case 'ITEM_TYPE':
          this.dataList.lstItemType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstItemType.unshift({CODEKEY: "", CODEDESC: this.$t("option_all")});
          this.modelSearch.ITEM_TYPE = "";
          break;
      }
    },
	},
}
</script>
