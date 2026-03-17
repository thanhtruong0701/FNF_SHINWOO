<template>
  <v-container fluid class="pa-0 pt-1" v-resize="onResize" >
    <v-card class="pa-1" outlined tile>
      <v-row align="center" justify="space-between" no-gutters>
         <v-col md="1" class="px-1 py-2" align="left">
          <v-btn icon tile color="#F57F17" dark @click="isShowPriceSO = !isShowPriceSO" :title="$t('btn_get_price_from_sale_order')">
            <v-icon>{{ isShowPriceSO == true ? 'mdi-eye' : 'mdi-eye-off' }}</v-icon>
          </v-btn>
        </v-col>
        <v-col :md="isShowPriceSO ? 2:0" class="px-1 py-2" align="right" v-show="isShowPriceSO">
          <date-control type='months' :value="model_search.FROM_MONTH" @returnValue="model_search.FROM_MONTH = $event" :label="$t('from_month')"  />
        </v-col>
        <v-col :md="isShowPriceSO ? 1:0" class="px-1 py-2" align="left" v-show="isShowPriceSO">
          <v-btn icon tile color="#F57F17" dark @click="onClickButton('btnGetPriceFromSO')" :title="$t('btn_get_price_from_sale_order')">
            <v-icon>mdi-tag-outline</v-icon>
          </v-btn>
        </v-col>
        <v-col :md="isShowPriceSO? 2:5" class="px-1 py-0" align="right">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="2" class="px-1 py-2" align="right">
              <v-btn icon tile color="success" @click="onClickLabel('CUST_NM')" dark>
                <v-icon>mdi-information-outline</v-icon>
              </v-btn>
            </v-col>
            <v-col md="10" class="px-1 py-2" align="left">
              <v-text-field :label="$t('customer')" v-model="model_search.CUST_NM"  @dblclick="onClickLabel('CUST_NM')"
                  :placeholder="$t('doubleclick_to_get_data')"  @click:clear="model_search.CUST_NM = '';model_search.CUST_PK = ''" readonly clearable dense hide-details />
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('price_type')" v-model="model_search.PRICE_TYPE" :items="dataList.lstPriceType" item-text="NAME" item-value="CODE"
                placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('ccy')" v-model="model_search.CCY" :items="dataList.lstCCY" item-text="NAME" item-value="CODE"
                placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('trans_type')" v-model="model_search.TRANS_TYPE" :items="dataList.lstTransType" item-text="NAME" item-value="CODE"
                placeholder=" " persistent-hint dense hide-details/>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('item_grp')" v-model="model_search.ITEM_GRP" :items="dataList.lstItemGrp" item-text="CODEDESC" item-value="CODEKEY"
                placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('search_by')" v-model="model_search.SEARCH_BY" :items="dataList.lstSearchBy" item-text="CODEDESC" item-value="CODEKEY"
                placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
           <v-text-field :label="$t('item_search')"  v-model="model_search.ITEM_SEARCH" 
                            placeholder=" "  clearable dense hide-details />
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <v-select :label="$t('confirm_yn')" v-model="model_search.CONFIRM_YN" :items="dataList.lstConfirm" item-text="CODEDESC" item-value="CODEKEY"
                placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <date-picker :inputValue="model_search.CRT_DT" :label="$t('date')" @returnValue="model_search.CRT_DT = $event" :defaultType="'null'" :placeholder="' '"/>
        </v-col>
        <v-col md="2" class="px-1 py-2" align="right">
          <b style="color:red">{{this.dsGrdDetail.length+" "+this.$t('record')}}</b>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="1" class="px-1 py-0" align="center">
          <v-btn icon tile color="#F44336" @click="isCheckAll = !isCheckAll" :title="$t('check_all')">
            <v-icon>{{ isCheckAll ? 'mdi-checkbox-marked-outline' : 'mdi-checkbox-blank-outline' }} </v-icon>
          </v-btn>
        </v-col>
        <v-col md="3" class="px-1 py-0" align="right">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="2" class="px-1 py-2" align="right">
              <v-btn icon tile color="success" @click="onClickLabel('SET_CUST_NM')" dark>
                <v-icon>mdi-information-outline</v-icon>
              </v-btn>
            </v-col>
            <v-col md="8" class="px-1 py-2" align="left">
              <v-text-field :label="$t('customer')" v-model="modelSet.CUST_NM"  @dblclick="onClickLabel('SET_CUST_NM')"
                  :placeholder="$t('doubleclick_to_get_data')"  @click:clear="modelSet.CUST_NM = '';modelSet.CUST_PK = ''" 
                  readonly clearable dense hide-details />
            </v-col>
            <v-col md="2" class="px-1 py-2" align="left">
              <v-btn icon tile color="#42A5F5" dark  :title="$t('btn_set_data')" @click="onClickButton('btnSetCust')">
                <v-icon>mdi-table-edit</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class="px-1 py-2">
          <v-select :label="$t('set_option')" v-model="modelSet.SET_OPTION" :items="dataList.lstSetOption" item-text="CODEDESC" item-value="CODEKEY"
                placeholder=" " persistent-hint dense hide-details/>
        </v-col>
        <v-col md="4" class="px-1 py-0">
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="5" class="px-1 py-2" >
              <v-select :label="$t('ord_uom')" v-model="modelSet.ORD_UOM" :items="dataList.lstOrdUOM" item-text="CODEDESC" item-value="CODEKEY"
                    v-show="modelSet.SET_OPTION == 'ORD_UOM' ? true : false" placeholder=" " persistent-hint dense hide-details/>
              <v-select :label="$t('price_type')" v-model="modelSet.PRICE_TYPE" :items="dataList.lstPriceType" item-text="NAME" item-value="CODE"
                    v-show="modelSet.SET_OPTION == 'PRICE_TYPE' ? true : false" placeholder=" " persistent-hint dense hide-details/>
              <v-select :label="$t('trans_type')" v-model="modelSet.TRANS_TYPE" :items="dataList.lstTransType" item-text="NAME" item-value="CODE"
                    v-show="modelSet.SET_OPTION == 'TRANS_TYPE' ? true : false" placeholder=" " persistent-hint dense hide-details/>
              <v-select :label="$t('ccy')" v-model="modelSet.CCY" :items="dataList.lstCCY" item-text="NAME" item-value="CODE"
                    v-show="modelSet.SET_OPTION == 'CCY' ? true : false" placeholder=" " persistent-hint dense hide-details/>
              <v-select :label="$t('apply_date')" v-model="modelSet.APPLY_DATE_OPTION" :items="dataList.lstSetApplyDt" item-text="CODEDESC" item-value="CODEKEY"
                    v-show="modelSet.SET_OPTION == 'APPLY_DATE' ? true : false" placeholder=" " persistent-hint dense hide-details/>
              <v-select :label="$t('ratio')" v-model="modelSet.RATIO_OPTION" :items="dataList.lstRatio" item-text="CODEDESC" item-value="CODEKEY"
                    v-show="modelSet.SET_OPTION == 'RATIO' ? true : false" placeholder=" " persistent-hint dense hide-details/>
            </v-col>
            <v-col :md="(modelSet.SET_OPTION == 'APPLY_DATE' || modelSet.SET_OPTION == 'RATIO') ? 5 : 0" class="px-1 py-2" v-show="(modelSet.SET_OPTION == 'APPLY_DATE' || modelSet.SET_OPTION == 'RATIO') ? true : false">
              <date-picker :inputValue="modelSet.APPLY_DT" :label="$t('date')"  @returnValue="modelSet.CRT_DT = $event" 
                    :isShow="modelSet.SET_OPTION == 'APPLY_DATE' ? true : false"/>
              <v-text-field :label="$t('ratio_value')"  v-model="modelSet.RATIO" 
                    v-show="modelSet.SET_OPTION == 'RATIO' ? true : false" placeholder=" "  clearable dense hide-details />
            </v-col>
            <v-col :md="(modelSet.SET_OPTION == 'APPLY_DATE' || modelSet.SET_OPTION == 'RATIO') ? 2 : 7" class="px-1 py-2" align="left">
              <v-btn icon tile color="#42A5F5" dark  :title="$t('btn_set_data')" @click="onClickButton('btnSetOption')">
                <v-icon>mdi-table-edit</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
        <v-col md="2" class="px-1 py-0" align="right">
          <v-btn icon tile :color="currentTheme"  @click="onClickButton('btnSearch')" :disabled="isProcessing">
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
          <v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnAddNew')">
            <v-icon>mdi-plus-thick</v-icon>
          </v-btn>
          <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSave')">
            <v-icon>mdi-content-save</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row align="center" justify="space-between" no-gutters>
        <v-col md="12">
          <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="limitHeightGrd1" :no-data-text="$t('no_data', 'common')"
                :paging="{ pageSize: 300 }"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellPrepared="onCellPrepared"
                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onRowUpdating="onEditingGrid">
                <DxKeyboardNavigation :edit-on-key-press="true" />
                <DxSelection mode="multiple" show-check-boxes-mode="none"/>
                <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />

                <DxColumn data-field="APPROVE" :caption="$t('approve')"
                            data-type="boolean" :allow-editing="true" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="ITEM_GROUP" :caption="$t('item_group')" 
                            data-type="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="CUS_ITEM" :caption="$t('cus_item')" 
                            data-type="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                
                <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                            data-type="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="ORD_UOM" :caption="$t('ord_uom')" 
                            data-type="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
                <DxColumn data-field="CUSTOMER" :caption="$t('customer')" 
                            data-type="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="DELI_TO" :caption="$t('deli_to')" 
                            data-type="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="INTERNAL_TRANS" :caption="$t('internal_trans')" 
                            data-type="string" :allow-editing="true" width="100" css-class="cell-align-left">
                  <DxLookup display-expr="NAME" value-expr="CODE" :data-source="dataList.lstTransType" />
                </DxColumn>
                <DxColumn data-field="INTERNAL_TRANS_YN" :caption="$t('internal_trans_yn')" 
                            data-type="boolean" :allow-editing="true" width="60" css-class="cell-align-center"/>
                <DxColumn data-field="PRICE_TYPE" :caption="$t('price_type')" 
                            data-type="string" :allow-editing="true" width="100" css-class="cell-align-left">
                  <DxLookup display-expr="NAME" value-expr="CODE" :data-source="dataList.lstPriceType" />
                </DxColumn>


                <DxColumn data-field="ORD_MIN_QTY" :caption="$t('ord_min_qty')" width="80"
                            dataType="number" format="###,###,###" :allow-editing="true" css-class="cell-align-right"/>
                <DxColumn data-field="TRANS_PRICE" :caption="$t('trans_price')" width="90"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="UNIT_PRICE" :caption="$t('unit_price')" width="90"
                            dataType="number" format="###,###,###" :allow-editing="true" css-class="cell-align-right"/>
                <DxColumn data-field="CCY" :caption="$t('ccy')" 
                            data-type="string" :allow-editing="true" width="80" css-class="cell-align-left">
                  <DxLookup display-expr="NAME" value-expr="CODE" :data-source="dataList.lstCCY" />
                </DxColumn>
                <DxColumn data-field="PRICE_DT" :caption="$t('price_dt')" 
                                  data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="FROM_DT" :caption="$t('from_dt')" 
                                  data-type="date" format="yyyy-MM-dd"  :allow-editing="true" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="TO_DT" :caption="$t('to_dt')" 
                                  data-type="date" format="yyyy-MM-dd"  :allow-editing="true" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="MINUS_RATIO" :caption="$t('minus_ratio')" width="80"
                            dataType="number" format="###,###,###" :allow-editing="true" css-class="cell-align-right"/>
                <DxColumn data-field="PLUS_RATIO" :caption="$t('plus_ratio')" width="80"
                            dataType="number" format="###,###,###" :allow-editing="true" css-class="cell-align-right"/>
                <DxColumn data-field="PRICE_FROM" :caption="$t('price_from')" width="90"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="PRICE_TO" :caption="$t('price_to')" width="90"
                            dataType="number" format="###,###,###" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="ORDER_NO" :caption="$t('order_no')" :visible="false"
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="TLG_IT_ITEM_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="BILL_TO_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="DELI_TO_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="PRICE_TYPE_CODE" :caption="$t('price_type')" :visible="false"
                            data-type="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="CONFIRM_YN" :caption="$t('confirm_yn')" :visible="false"
                            data-type="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                <DxColumn data-field="PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="DATA_SOURCE" :caption="$t('data_source')" 
                            data-type="string" :allow-editing="false" width="80" css-class="cell-align-left"/>
					</DxDataGrid>
        </v-col>
      </v-row>
    </v-card>
    <partner-dialog ref="refCustomerDialog" @callBackData="callBackDataCustomer" />
    <partner-dialog ref="refSetCustomerDialog" @callBackData="callBackDataSetCustomer" />
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem" />
    <process-dialog ref="refGetPriceSO" :dialogInfo="[$t('do_you_want_to_get_price_from_sale_order')]" @onConfirm="onGetPrice()" />
  </v-container>
</template>

<script>

import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import DatePicker from '@/components/control/DatePicker';
import DateControl from '@/components/control/DateControl';
import PartnerDialog from '@/components/dialog/PartnerDialog';
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                'date-picker': DatePicker,
                'date-control': DateControl,
                'partner-dialog' : PartnerDialog,
                'free-item-dialog': FreeItemDialog,
                'process-dialog': ConfirmDialog},
  data: () => ({
    dataList: {lstPriceType: [], lstCCY: [], lstTransType: [], lstItemGrp: [], lstSearchBy: [], lstSetOption: [], lstSetApplyDt: [], lstConfirm: [], 
                lstOrdUOM: [], lstRatio: []},
    model_search: {CRT_DT: "", FROM_MONTH: "", CUST_PK: "", CUST_NM: "", PRICE_TYPE: "", CCY: "", TRANS_TYPE: "", ITEM_GRP: "", SEARCH_BY: "",
                  ITEM_SEARCH: "", CONFIRM_YN: ""},
    modelSet: {CUST_PK: "", CUST_NM: "", RATIO_OPTION: "", RATIO: "", APPLY_DATE_OPTION: "", APPLY_DT: "", CCY: "", TRANS_TYPE: "", PRICE_TYPE: "",
                ORD_UOM: "", SET_OPTION: ""},
    dsGrdDetail: [],
    isShowPriceSO: false,
    isCheckAll: false,
  }),
  created() {
		/*TODO: */

  },
  watch: {
    "model_search.DATE"(val){
      this.onChangeField('DATE');
    },
    isCheckAll(val){
      for(var i =0; i<this.dsGrdDetail.length; i++){
        this.dsGrdDetail[i].APPROVE = (val ? 1 : 0);
      }
    }
  },
  mounted(){
    /*TODO: */
    this.onBindDataList();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-250 },
	},
  methods: {
    onClickLabel(obj){
      switch(obj){
        case 'CUST_NM':
          this.$refs.refCustomerDialog.dialogIsShow = true;
          break;
        case 'SET_CUST_NM':
          this.$refs.refSetCustomerDialog.dialogIsShow = true;
          break;
      }
    },
    async onBindDataList(){
      this.dataList.lstSetOption.push({CODEKEY: "ORD_UOM", CODEDESC: this.$t("ord_uom")});
      this.dataList.lstSetOption.push({CODEKEY: "PRICE_TYPE", CODEDESC: this.$t("price_type")});
      this.dataList.lstSetOption.push({CODEKEY: "TRANS_TYPE", CODEDESC: this.$t("trans_type")});
      this.dataList.lstSetOption.push({CODEKEY: "CCY", CODEDESC: this.$t("ccy")});
      this.dataList.lstSetOption.push({CODEKEY: "APPLY_DATE", CODEDESC: this.$t("apply_date")});
      this.dataList.lstSetOption.push({CODEKEY: "RATIO", CODEDESC: this.$t("ratio")});
      this.modelSet.SET_OPTION = "ORD_UOM";

      this.dataList.lstSearchBy.push({CODEKEY: "1", CODEDESC: this.$t("item_code")});
      this.dataList.lstSearchBy.push({CODEKEY: "2", CODEDESC: this.$t("item_name")});
      this.model_search.SEARCH_BY = "1";

      this.dataList.lstConfirm.push({CODEKEY: "Y", CODEDESC: this.$t("confirm_yes")});
      this.dataList.lstConfirm.push({CODEKEY: "N", CODEDESC: this.$t("confirm_no")});
      this.dataList.lstConfirm.push({CODEKEY: "ALL", CODEDESC: this.$t("confirm_all")});
      this.model_search.CONFIRM_YN = "ALL";

      this.dataList.lstSetApplyDt.push({CODEKEY: "1", CODEDESC: this.$t("apply_from")});
      this.dataList.lstSetApplyDt.push({CODEKEY: "2", CODEDESC: this.$t("apply_to")});
      this.modelSet.APPLY_DATE_OPTION = "1";

      this.dataList.lstRatio.push({CODEKEY: "1", CODEDESC: this.$t("minus_ratio")});
      this.dataList.lstRatio.push({CODEKEY: "2", CODEDESC: this.$t("plus_ratio")});
      this.modelSet.RATIO_OPTION = "1";
      

      //let lstCommoncode = await this._getCommonCode2( ['LGCM0130','LGCM0100','BPG001'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPriceType = await this._getCommonCode( 'LGCM0130',  this.user.TCO_COMPANY_PK  ); 
      this.dataList.lstPriceType.push({CODE: "ALL", NAME: ""});
      this.model_search.PRICE_TYPE = "ALL";
      this.modelSet.PRICE_TYPE = "ALL";

      this.dataList.lstCCY = await this._getCommonCode( 'LGCM0100',  this.user.TCO_COMPANY_PK  ); 
      this.dataList.lstCCY.push({CODE: "ALL", NAME: ""});
      this.model_search.CCY = "ALL";
      this.modelSet.CCY = "ALL";

      this.dataList.lstTransType = await this._getCommonCode( 'BPG001',  this.user.TCO_COMPANY_PK  ); 
      this.dataList.lstTransType.push({CODE: "", NAME: ""});
      this.model_search.TRANS_TYPE = "";
      this.modelSet.TRANS_TYPE = "";

      this.LG_LST_2020010(['ITEMGRP',this.user.TCO_COMPANY_PK,this.user.PK]);
      this.LG_LST_2020010(['ORD_UOM',this.user.TCO_COMPANY_PK,this.user.PK]);
      
    },
    onChangeField(obj){
      switch(obj){
        case 'DATE':
          this.dsGrdDetail = [];
          break;
      }
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.dsGrdDetail = [];
           this.DSO_GRD_2020010_1('select');
          break;
        case 'btnGetPriceFromSO':
          this.$refs.refGetPriceSO.dialogIsShow = true;
          break;
        case 'btnAddNew':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case 'btnSave':
          this.DSO_GRD_2020010_1('update');
          break;
        case 'btnSetCust':
          var arrRowSelected =  this.$refs.refGrdDetail.instance.getSelectedRowsData();
          if(arrRowSelected.length>0){
            for(var i = 0; i < arrRowSelected.length; i++){
              if(this._hasValue(arrRowSelected[i].PK)){
                var arrIdx = this.dsGrdDetail.findIndex(e => e.PK == arrRowSelected[i].PK);
                this.dsGrdDetail[arrIdx].CUSTOMER = this.modelSet.CUST_NM;
                this.dsGrdDetail[arrIdx].BILL_TO_PK = this.modelSet.CUST_PK;
                if(!this._hasValue(this.dsGrdDetail[arrIdx].DELI_TO_PK)){
                  this.dsGrdDetail[arrIdx].DELI_TO = this.modelSet.CUST_NM;
                  this.dsGrdDetail[arrIdx].DELI_TO_PK = this.modelSet.CUST_PK;
                  this.dsGrdDetail[arrIdx]._rowstatus = (this.dsGrdDetail[arrIdx]._rowstatus != "INSERT" ? "UPDATE" : this.dsGrdDetail[arrIdx]._rowstatus);
                }
              }else{
                var arrIdx = this.dsGrdDetail.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dsGrdDetail[arrIdx].CUSTOMER = this.modelSet.CUST_NM;
                this.dsGrdDetail[arrIdx].BILL_TO_PK = this.modelSet.CUST_PK;
                if(!this._hasValue(this.dsGrdDetail[arrIdx].DELI_TO_PK)){
                  this.dsGrdDetail[arrIdx].DELI_TO = this.modelSet.CUST_NM;
                  this.dsGrdDetail[arrIdx].DELI_TO_PK = this.modelSet.CUST_PK;
                }
              }
            }
          }else{
            for(var i = 0; i < this.dsGrdDetail.length; i++){
              this.dsGrdDetail[i].CUSTOMER = this.modelSet.CUST_NM;
              this.dsGrdDetail[i].BILL_TO_PK = this.modelSet.CUST_PK;
              if(!this._hasValue(this.dsGrdDetail[i].DELI_TO_PK)){
                this.dsGrdDetail[i].DELI_TO = this.modelSet.CUST_NM;
                this.dsGrdDetail[i].DELI_TO_PK = this.modelSet.CUST_PK;
              }
              this.dsGrdDetail[i]._rowstatus = (this.dsGrdDetail[i]._rowstatus != "INSERT" ? "UPDATE" : this.dsGrdDetail[i]._rowstatus);
            }
          }
          break;
        case 'btnSetOption':
          if(this.modelSet.SET_OPTION == "ORD_UOM"){
            this.onSetData("ORD_UOM", this.modelSet.ORD_UOM);
          }else if(this.modelSet.SET_OPTION == "PRICE_TYPE"){
            this.onSetData("PRICE_TYPE", this.modelSet.PRICE_TYPE);
          }else if(this.modelSet.SET_OPTION == "TRANS_TYPE"){
            this.onSetData("INTERNAL_TRANS", this.modelSet.TRANS_TYPE);
          }else if(this.modelSet.SET_OPTION == "CCY"){
            this.onSetData("CCY", this.modelSet.CCY);
          }else if(this.modelSet.SET_OPTION == "APPLY_DATE"){
            if(this.modelSet.APPLY_DATE_OPTION == "1"){
              this.onSetData("FROM_DT", this.modelSet.APPLY_DT);
            }else if(this.modelSet.APPLY_DATE_OPTION == "2"){
              this.onSetData("TO_DT", this.modelSet.APPLY_DT);
            }
          }else if(this.modelSet.SET_OPTION == "RATIO"){
            if(this.modelSet.RATIO_OPTION == "1"){
              this.onSetData("MINUS_RATIO", this.modelSet.RATIO);
            }else if(this.modelSet.RATIO_OPTION == "2"){
              this.onSetData("PLUS_RATIO", this.modelSet.RATIO);
            }
          }
          break;
      }
    },
    onGetPrice(){
      this.LG_PRO_2020010_1('update');
    },
    onSetData(columnSet, valueSet){
      //modelSet.SET_OPTION
      var arrRowSelected =  this.$refs.refGrdDetail.instance.getSelectedRowsData();
      if(arrRowSelected.length>0){
        for(var i = 0; i < arrRowSelected.length; i++){
          if(this._hasValue(arrRowSelected[i].PK)){
            var arrIdx = this.dsGrdDetail.findIndex(e => e.PK == arrRowSelected[i].PK);
            this.dsGrdDetail[arrIdx][columnSet] = valueSet;
            this.dsGrdDetail[arrIdx]._rowstatus = (this.dsGrdDetail[arrIdx]._rowstatus != "INSERT" ? "UPDATE" : this.dsGrdDetail[arrIdx]._rowstatus);
          }else{
            var arrIdx = this.dsGrdDetail.findIndex(e => e.RowID == arrRowSelected[i].RowID);
            this.dsGrdDetail[arrIdx][columnSet] = valueSet;
          }
        }
      }else{
        for(var i = 0; i < this.dsGrdDetail.length; i++){
          this.dsGrdDetail[i][columnSet] = valueSet;
          this.dsGrdDetail[i]._rowstatus = (this.dsGrdDetail[i]._rowstatus != "INSERT" ? "UPDATE" : this.dsGrdDetail[i]._rowstatus);
        }
      }
      this.$refs.refGrdDetail.instance.refresh();
    },
    callBackDataCustomer(item) {      
      if(item){    
        this.model_search.CUST_PK = item.PK;
        this.model_search.CUST_NM = item.PARTNER_ID+" - "+item.PARTNER_NAME;
      }
    },
    callBackDataSetCustomer(item) {      
      if(item){    
        this.modelSet.CUST_PK = item.PK;
        this.modelSet.CUST_NM = item.PARTNER_ID+" - "+item.PARTNER_NAME;
      }
    },
    callBackFreeItem(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = "";
          insertRow.APPROVE = 0;
          insertRow.ITEM_GROUP = item.ITEMGRP_NAME;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ERP_ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUS_ITEM = item.CUST_ITEM_CODE;
          insertRow.ORD_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.CCY = item.CCY;
          insertRow.INTERNAL_TRANS_YN = 0;

          insertRow.CONFIRM_YN = "N";
          insertRow.DATA_SOURCE = "N";
          insertRow._rowstatus = "INSERT";

          if(this.modelSet.CUST_PK != ""){
            insertRow.CUSTOMER = this.modelSet.CUST_NM;
            insertRow.BILL_TO_PK = this.modelSet.CUST_PK;

            insertRow.DELI_TO = this.modelSet.CUST_NM;
            insertRow.DELI_TO_PK = this.modelSet.CUST_PK;
          }

          insertRow.RowID = this._uniqueID();
          this.dsGrdDetail.unshift(insertRow);
        });
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data") {
        var dataField = e.column.dataField;
        if(e.data.CONFIRM_YN == "N" && (dataField=="INTERNAL_TRANS" || dataField=="ORD_MIN_QTY" || dataField=="UNIT_PRICE" || dataField=="MINUS_RATIO" 
              || dataField=="MINUS_RATIO" || dataField=="PLUS_RATIO" || dataField=="FROM_DT" || dataField=="TO_DT" || dataField=="PRICE_TYPE")){
          e.cellElement.style.backgroundColor = "#F9FBE7";
        }else{
          e.cellElement.style.backgroundColor = "";
        }
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },
    rowInserted(e) {
      this.dsGrdDetail.unshift(e.data);
      this.dsGrdDetail.pop();
    },
    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
      }
    },
    onEditingGrid(e){
      if(e.key.CONFIRM_YN == "Y"){
        e.newData = e.oldData;
      }
    },
    async DSO_GRD_2020010_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2020010_1',
        updpro: "LG_UPD_2020010_1",
        para: [this.model_search.CUST_PK, this.model_search.PRICE_TYPE, this.model_search.CCY, this.model_search.ITEM_GRP, this.model_search.SEARCH_BY,
              this.model_search.ITEM_SEARCH, this.model_search.CONFIRM_YN, this.model_search.CRT_DT, this.model_search.TRANS_TYPE],
        elname: ["_rowstatus", "APPROVE", "ORD_UOM", "INTERNAL_TRANS",  "PRICE_TYPE", "ORD_MIN_QTY", "TRANS_PRICE", "UNIT_PRICE", "CCY", "FROM_DT", "TO_DT", 
                  "MINUS_RATIO", "PLUS_RATIO", "TLG_IT_ITEM_PK", "BILL_TO_PK", "DELI_TO_PK", "CONFIRM_YN", "PK", "DATA_SOURCE"],
        data: this.dsGrdDetail
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.dsGrdDetail = row;
        if(action == 'update'){
          this.showNotification("success", "Information", this.$t('success'));
        }
      }
    },
    async LG_PRO_2020010_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_2020010_1',
        para: [this.model_search.FROM_MONTH],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
      }
    },
    /*NOTE: */
    async LG_LST_2020010(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_2020010',
        para: _param
			}
			switch(_param[0]){
        case "ITEMGRP":
          this.dataList.lstItemGrp = await this._dsoCall(dso, 'select', false);
          this.dataList.lstItemGrp.push({CODEKEY: "ALL", CODEDESC: "All"});         
          this.model_search.ITEM_GRP = "ALL";
        break;
        case "ORD_UOM":
          this.dataList.lstOrdUOM =  await this._dsoCall(dso, 'select', false);
          this.dataList.lstOrdUOM.push({CODEKEY: "ALL", CODEDESC: ""});
          this.modelSet.ORD_UOM = "ALL";        
      }
    },
		async LG_LST_2020010_OLD(obj) {
			switch(obj){
        case "ITEMGRP":
          const result = await this._dsoCall(
                                          "LG_LST_2020010",
                                          [
                                            "ITEMGRP",
                                            this.user.TCO_COMPANY_PK,
                                            this.user.PK
                                          ],
                                          2
                                        );
          this.dataList.lstItemGrp = result.p_rtn_cur0;
          this.dataList.lstItemGrp.push({CODEKEY: "ALL", CODEDESC: ""});
          this.model_search.ITEM_GRP = "ALL";

          this.dataList.lstOrdUOM = result.p_rtn_cur1;
          this.dataList.lstOrdUOM.push({CODEKEY: "ALL", CODEDESC: ""});
          this.modelSet.ORD_UOM = "ALL";
        break;
      }
    },
	},
}
</script>
