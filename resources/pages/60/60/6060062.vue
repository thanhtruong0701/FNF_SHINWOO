<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row>
      <v-col :md="cols_left" class="clsLeft pa-1">
        <v-row align="center" justify="space-between" no-gutters >
          <v-col md="12" class="pa-0">
            <v-card class="pa-2 py-0" outlined tile>
                 <v-row align="center" justify="space-between" no-gutters class="py-1">
                    <v-col md="12" class="py-1">
                        <v-select v-model="lstCompany" :items="companyList" 
                            item-text="TEXT" item-value="PK" :label="$t('company')"
                            persistent-hint dense hide-details outlined />
                    </v-col>    
                    <v-row align="center" justify="space-between" no-gutters class="py-1">
                    <v-col md="12" class="py-1">
                        <v-text-field clearable dense hide-details :label="$t('customer')" v-model="modelSearch.customer" />
                    </v-col>                 
                    </v-row>
                    <v-row align="center" justify="space-between" no-gutters >
                        <v-col md="4" class="pt-2">
                          <date-picker persistent-hint dense hide-details :inputValue="modelSearch.FROM_DT" :label="$t('from_dt')" @returnValue="modelSearch.FROM_DT = $event"></date-picker>
                        </v-col>
                        <v-col md="1" class="pt-2" align="center">
                          ~
                        </v-col>
                        <v-col md="4" class="pt-2">
                          <date-picker :label="$t('to_dt')" @returnValue="modelSearch.TO_DT = $event"></date-picker>
                        </v-col>
                        <v-col md="3" class="pt-2">
                          <v-btn icon tile :color="currentTheme" @click="onClickButton('1')">
                            <v-icon>mdi-magnify</v-icon>                     
                          </v-btn>
                        </v-col>
                    </v-row>
                </v-row>
                <v-row>
                     <v-col md="12" class="py-1">
                        <DxDataGrid ref="refGrdSearch" column-resizing-mode="widget" :allow-column-resizing="true" 
                          :data-source="dsGrdSearch" 
                          :height="heightGridLeft" :row-alternation-enabled="false" 
                          :show-borders="true" :show-row-lines="true"
                          @rowPrepared="OnRowPrepared" :column-auto-width="true" 
                          @cell-click="onCellClickGrdSearch"
                          :columns="grd1Header"
                          >
                        <DxPaging :page-size="dsGrdSearch.length" />
                        <DxKeyboardNavigation :edit-on-key-press="true" />
                        <DxSelection mode="single" v-if="true" />
              
                        </DxDataGrid>
                    </v-col>
               </v-row>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      <v-col :md="cols_right" class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters > 
              <v-col md="1" class="pa-1" align="left">
                <v-btn class="ma-1" icon tile color="success" @click="onShowLeft" :disabled="isPopYN||isProcessing" >
                  <v-icon>{{ this.isShowLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
                </v-btn>
              </v-col>  
              <v-col md="6" class="pa-1" >  
                 <input type="radio" id="radDeliID" value="0" v-model="radType">
                <label class="px-1" v-bind:style="{color: radType=='0' ? 'blue' : ''}"  for="radDeliID"> Goods Delivery</label>
              <input type="radio" id="radSpec" value="1" v-model="radType">
                <label class="px-1" v-bind:style="{color: radType=='1' ? 'blue' : ''}" for="radSpec">Spec</label>
              <input type="radio" id="radItem" value="2" v-model="radType">
                <label class="px-1" v-bind:style="{color: radType=='2' ? 'blue' : ''}" for="radItem">Item</label>
              <input type="radio" id="radPartner" value="3" v-model="radType">
              <label class="px-1" v-bind:style="{color: radType=='3' ? 'blue' : ''}" for="radPartner">Partner</label>
            
              </v-col>
           
                     
              <v-col  md="5" class="pa-1" align="right">
              
                <v-btn icon tile color="error" :disabled="isPopYN||isProcessing" @click="onClickButton('6')">
                    <v-icon>mdi-magnify</v-icon>
                </v-btn>
            
                   <v-btn icon tile :color="currentTheme" :disabled="isPopYN||isProcessing"  v-show="isEnabled" @click="onClickButton('make_AR')" :title="$t('make_ar')">
                 <v-icon>mdi-check</v-icon>
                </v-btn>
                <v-btn icon tile :color="currentTheme" :disabled="isPopYN||isProcessing"  v-show="isEnabled_C"  @click="onClickButton('cancel_AR')" :title="$t('cancel_ar')">
                 <v-icon>mdi-close-thick</v-icon>
                </v-btn>
                 <v-btn
                  icon
                  tile
                  color="success"
                  :disabled="isProcessing"
                  @click="onExportExcel"
                  :title="$t('excel')"
                >
                  <v-icon>mdi-file-excel</v-icon>
                </v-btn>
              </v-col>         
          </v-row>
          <v-row align="center" justify="space-between" no-gutters > 
              <v-col md="2" class="pa-1" >  
                  <v-text-field dense hide-details :label="$t('so_no')" v-model="so_no"  @keypress.enter="onClickButton('6')" />
              </v-col>
              <v-col md="2" class="pa-1" >  
                  <v-text-field dense hide-details :label="$t('deli_no')" v-model="deli_no" @keypress.enter="onClickButton('6')" />
              </v-col>
              <v-col md="2" class="pa-1" >  
                  <v-text-field dense hide-details :label="$t('item')" v-model="item" @keypress.enter="onClickButton('6')" />
              </v-col>
              <v-col md="2" class="pa-1" >  
                  <date-picker :inputValue="deli_fr_date" @returnValue="deli_fr_date = $event"  :label="$t('deli_fr_date')" :disabled="isProcessing" />
              </v-col>
              <v-col md="2" class="pa-1" >  
                  <date-picker :inputValue="deli_to_date" @returnValue="deli_to_date = $event"  :label="$t('deli_to_date')" :disabled="isProcessing" />
              </v-col>
               <v-col md="2" class="pa-1" >  
                
              </v-col>
                         
                 
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >            
            <v-col md="8" class="px-1 py-2">
             
           
            </v-col>
            <v-col md="4" class="px-1 py-2">
            
            </v-col>
          </v-row>
          <!-- Delivery  -->                  
          <v-row  align="center" justify="space-between" no-gutters class="clsDelivery" >
              <v-col md="12" class="py-0">
                
                       
                        <v-row>
                            <v-col md="12" class="py-1">
                                <DataGridView ref="gridAAR"  
                                    :header="[
                                              {  dataField: 'DELI_NO',  caption: this.$t('deli_no') , allowEditing: false },
                                              {  dataField: 'SO_NO',     caption: this.$t('so_no') , allowEditing: false},
                                              {  dataField: 'OUT_DATE',  caption: this.$t('out_date') , allowEditing: false},
                                              {  dataField: 'ITEM_CODE',  caption: this.$t('item_code') , allowEditing: false},
                                              {  dataField: 'ITEM_NAME',  caption: this.$t('item_name') , allowEditing: false},
                                              {  dataField: 'ITEM_UOM',  caption: this.$t('item_uom') , allowEditing: false},
                                              {  dataField: 'OUT_QTY',  caption: this.$t('out_qty') , allowEditing: false, summaryType:'sum' , formatFloat: 2},
                                            
                                              {  dataField: 'UNIT_PRICE',  caption: this.$t('unit_price') , allowEditing: false,formatFloat: 0},
                                              {  dataField: 'UNIT_PRICE_2',  caption: this.$t('unit_price_2') , allowEditing: false , formatFloat: 0},
                                              {  dataField: 'ITEM_AMOUNT',  caption: this.$t('item_amount') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_1',  caption: this.$t('discount_rate_1') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_1',  caption: this.$t('discount_amt_1') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_2',  caption: this.$t('discount_rate_2') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_2',  caption: this.$t('discount_amt_2') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_3',  caption: this.$t('discount_rate_3') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_3',  caption: this.$t('discount_amt_3') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_4',  caption: this.$t('discount_rate_4') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_4',  caption: this.$t('discount_amt_4') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'TT_DC_AMT',  caption: this.$t('tt_dc_amt') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'VAT_TR_AMT',  caption: this.$t('vat_tr_amt') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'AR_AMT',  caption: this.$t('ar_amt') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              /*{  dataField: 'TCO_ITEM_PK',  caption: this.$t('tco_item_pk') , allowEditing: false},
                                              {  dataField: 'TLG_GD_OUTGO_D_PK',  caption: this.$t('tlg_gd_outgo_d_pk') , allowEditing: false},
                                              {  dataField: 'TAC_CRCAD_OTHER_PK',  caption: this.$t('tac_crcad_other_pk') , allowEditing: false},
                                              {  dataField: 'TAC_CRCA_OTHER_PK',  caption: this.$t('tac_crca_other_pk') , allowEditing: false},
                                              {  dataField: 'SPEC02_PK',  caption: this.$t('spec02_pk') , allowEditing: false},*/
                                           ]"
                                    sel_procedure="ac_rpt_6060062_9"
                                   
                                    select_mode="Multiple"
                                    :update_paras="['PK']"
                                    :filter_paras="[this.TLG_BILL_M_PK,this.deli_no, this.item, this.deli_fr_date, this.deli_to_date, this.so_no]"
                                    :is_allow_paste="false"
                                    :max_height="windowHeight * 0.3"
                                   
                                   /> 
                            </v-col>
                        </v-row>
                        <v-row align="center" justify="space-between" no-gutters>
                            <v-col md="2" class="px-1 py-2">
                                                
                            </v-col>
                            <v-col md="4" class="px-1 py-2">
                            
                            </v-col> 
                           
                            <v-col md="2" class="px-1 py-2">
                              <v-text-field :label="$t('updated_unit_price')" v-model="UNIT_PRICE_2"  
                                  placeholder="''"  clearable dense hide-details />
                            </v-col>
                            <v-col md="1" class="px-1 py-2">
                                  <v-btn icon tile color="success" dark @click="onClickButton('update_up')" :disabled="isPopYN||isProcessing" v-show="isEnabled" :title="$t('btn_save')">
                                  <v-icon>mdi-arrow-down-bold</v-icon>
                                </v-btn>
                            </v-col>
                            <v-col md="1" class="px-1 py-2">
                                <v-btn icon tile color="success" dark @click="onClickButton('save_up2')" :disabled="isPopYN||isProcessing" v-show="isEnabled" :title="$t('btn_save')">
                                <v-icon>mdi-content-save</v-icon>
                                </v-btn>
                            </v-col>
                            <v-col md="1" class="px-1 py-2">
                                 <v-btn icon tile color="success" :disabled="isPopYN||isProcessing"  v-show="isEnabled"  @click="onClickButton('2')" :title="$t('add_new')">
                                <v-icon>mdi-plus-box</v-icon>
                                </v-btn>
                            </v-col>
                             <v-col md="1" class="px-1 py-2">
                                 <v-btn icon tile color="error" :disabled="isPopYN||isProcessing"  v-show="isEnabled"  @click="onClickButton('delele_d')" :title="$t('delete')"  >
                                <v-icon>mdi-delete</v-icon>
                                </v-btn>
                            </v-col>
                           
                        </v-row>
                        <v-row>
                            <v-col md="12" class="py-1">
                                 <DataGridView ref="refgrd2Deli"  
                                    :header="[
                                              {  dataField: 'DELI_NO',  caption: this.$t('deli_no') , allowEditing: false },
                                              {  dataField: 'SO_NO',     caption: this.$t('so_no') , allowEditing: false},
                                              {  dataField: 'OUT_DATE',  caption: this.$t('out_date') , allowEditing: false},
                                              {  dataField: 'ITEM_CODE',  caption: this.$t('item_code') , allowEditing: false},
                                              {  dataField: 'ITEM_NAME',  caption: this.$t('item_name') , allowEditing: false},
                                              {  dataField: 'ITEM_UOM',  caption: this.$t('item_uom') , allowEditing: false},
                                              {  dataField: 'OUT_QTY',  caption: this.$t('out_qty') , allowEditing: false, summaryType:'sum' , formatFloat: 2},
                                            
                                              {  dataField: 'UNIT_PRICE',  caption: this.$t('unit_price') , allowEditing: false,formatFloat: 0},
                                              {  dataField: 'UNIT_PRICE_2',  caption: this.$t('unit_price_2') , allowEditing: true , formatFloat: 0},
                                              {  dataField: 'ITEM_AMOUNT',  caption: this.$t('item_amount') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_1',  caption: this.$t('discount_rate_1') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_1',  caption: this.$t('discount_amt_1') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_2',  caption: this.$t('discount_rate_2') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_2',  caption: this.$t('discount_amt_2') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_3',  caption: this.$t('discount_rate_3') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_3',  caption: this.$t('discount_amt_3') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'DISCOUNT_RATE_4',  caption: this.$t('discount_rate_4') , allowEditing: false},
                                              {  dataField: 'DISCOUNT_AMT_4',  caption: this.$t('discount_amt_4') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'TT_DC_AMT',  caption: this.$t('tt_dc_amt') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'VAT_TR_AMT',  caption: this.$t('vat_tr_amt') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              {  dataField: 'AR_AMT',  caption: this.$t('ar_amt') , allowEditing: false , summaryType:'sum' , formatFloat: 0},
                                              /*{  dataField: 'TCO_ITEM_PK',  caption: this.$t('tco_item_pk') , allowEditing: false},
                                              {  dataField: 'TLG_GD_OUTGO_D_PK',  caption: this.$t('tlg_gd_outgo_d_pk') , allowEditing: false},
                                              {  dataField: 'TAC_CRCAD_OTHER_PK',  caption: this.$t('tac_crcad_other_pk') , allowEditing: false},
                                              {  dataField: 'TAC_CRCA_OTHER_PK',  caption: this.$t('tac_crca_other_pk') , allowEditing: false},
                                              {  dataField: 'SPEC02_PK',  caption: this.$t('spec02_pk') , allowEditing: false},*/
                                           ]"
                                    sel_procedure="ac_sel_6060062_2"
                                    upd_procedure="AC_UPD_6060062_11"
                                    select_mode="Multiple"
                                    :update_paras="[ 'PK',
                                                     'DELI_NO' ,
                                                      'SO_NO'             ,
                                                      'OUT_DATE'          ,
                                                      'AR_CONFIRM_DT'          ,
                                                      'ITEM_CODE'           ,
                                                      'ITEM_NAME'           ,
                                                      'ITEM_UOM'               ,
                                                      'OUT_QTY'           ,
                                                      'UNIT_PRICE'           ,
                                                      'UNIT_PRICE_2'    ,
                                                      'ITEM_AMOUNT'          ,
                                                      'DISCOUNT_RATE_1'         ,
                                                      'DISCOUNT_AMT_1'          ,
                                                      'DISCOUNT_RATE_2'         ,
                                                      'DISCOUNT_AMT_2'          ,
                                                      'DISCOUNT_RATE_3'         ,
                                                      'DISCOUNT_AMT_3'          ,
                                                      'DISCOUNT_RATE_4'         ,
                                                      'DISCOUNT_AMT_4'          ,
                                                      'TT_DC_AMT'               ,
                                                      'VAT_TR_AMT'              ,
                                                      'AR_AMT'                  ,
                                                      'TCO_ITEM_PK'             ,
                                                      'TLG_GD_OUTGO_D_PK'       ,
                                                      'TAC_CRCAD_OTHER_PK'      ,
                                                      'TAC_CRCA_OTHER_PK'       ,
                                                      'SPEC02_PK'               ,
                                                      'TLG_BILL_M_PK'           ,

                                                      ]"
                                    :filter_paras="[this.TLG_BILL_M_PK,this.deli_no, this.item, this.deli_fr_date, this.deli_to_date, this.so_no]"
                                    :is_allow_paste="false"
                                    :max_height="windowHeight * 0.3"
                                   
                                   /> 
                             
                            </v-col>
                        </v-row>
             
             </v-col>
          </v-row>
          <v-row  align="center" justify="space-between" no-gutters class="clsSpec" >
              <v-col md="12" class="py-0">
                     <v-row>
                        <v-col md="12" class="py-1">
                            <DxDataGrid ref="refgrd3_Spec" column-resizing-mode="widget" 
                                  :allow-column-resizing="true" 
                                  :data-source="dsGrdSpec" 
                                  :height="heightGridLeft" 
                                  :row-alternation-enabled="false" 
                                  :show-borders="true" 
                                  :show-row-lines="true"
                                  @rowPrepared="OnRowPrepared" :column-auto-width="true" 
                                  :columns="grd3_Spec"
                                  >
                                  <DxPaging :page-size="dsGrdSpec.length" />
                                  <DxKeyboardNavigation :edit-on-key-press="true" />
                                  <DxSelection mode="single" v-if="true" />
                                  <DxSummary>
                                        <DxTotalItem column="NET_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="DC_AMT_TT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="TOTAL_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                  </DxSummary>
                            </DxDataGrid>
                        </v-col>
                    </v-row>
             </v-col>
          </v-row>
          <!-- BY ITEM -->
          <v-row align="center" justify="space-between" no-gutters class="clsItem">  
            <v-col md="12" class="py-0">
                  <v-row>
                        <v-col md="12" class="py-1">
                            <DxDataGrid ref="refgrd5_item" column-resizing-mode="widget" 
                                  :allow-column-resizing="true" 
                                  :data-source="dsGrdiItem" 
                                  :height="heightGridLeft" 
                                  :row-alternation-enabled="false" 
                                  :show-borders="true" 
                                  :show-row-lines="true"
                                  @rowPrepared="OnRowPrepared" 
                                  :column-auto-width="true" 
                                  :columns="grd5_item"
                                  >
                                  <DxPaging :page-size="dsGrdiItem.length" />
                                  <DxKeyboardNavigation :edit-on-key-press="true" />
                                  <DxSelection mode="single" v-if="true" />
                                  <DxSummary>
                                        <DxTotalItem column="OUT_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="NET_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="DC_AMT_TT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="VAT_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="AR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                  </DxSummary>
                            </DxDataGrid>
                        </v-col>
                    </v-row>
            </v-col>                                              
          </v-row>

          <!-- BY  -->
          <v-row align="center" justify="space-between" no-gutters class="clsPartner">  
            <v-col md="12" class="py-0">
                  <v-row>
                        <v-col md="12" class="py-1">
                            <DxDataGrid ref="refgrdPartner" column-resizing-mode="widget" 
                                  :allow-column-resizing="true" 
                                  :data-source="dsGrdPartner" 
                                  :height="heightGridLeft" 
                                  :row-alternation-enabled="false" 
                                  :show-borders="true" 
                                  :show-row-lines="true"
                                  @rowPrepared="OnRowPrepared" 
                                  :column-auto-width="true" 
                                  :columns="grd4_Partner"
                                  >
                                  <DxPaging :page-size="dsGrdPartner.length" />
                                  <DxKeyboardNavigation :edit-on-key-press="true" />
                                  <DxSelection mode="single" v-if="true" />
                                  <DxSummary>
                                        <DxTotalItem column="OUT_QTY" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="ITEM_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="DISCOUNT_AMT_TT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="VAT_AMOUNT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                        <DxTotalItem column="AR_AMT" summary-type="sum" value-format="currency" :customize-text="summaryFooter"/>
                                  </DxSummary>
                            </DxDataGrid>
                        </v-col>
                    </v-row>
            </v-col>                                              
          </v-row>
         
            
          
          </v-card>
        </v-col>       
      </v-row>        
    <submit-dialog ref="refMakeAR" :dialogInfo="[$t('do_you_want_to_make_ar')]" @onConfirm="onMakeAR()" />
    <delete-confirm-dialog ref="refCancelAR" :dialogInfo="[$t('do_you_want_to_cancel_selected_ar'),'warning']" @onConfirm="onCancelAR()" />
  </v-container>  
</template> 
 
<script>
import DatePicker from '@/components/control/DatePicker';
import AlertDialog from '@/components/dialog/AlertDialog'
import { DxGroupItem,} from 'devextreme-vue/data-grid';
import DataGridView from '@/components/control/DataGridView'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import {exportDataGrid } from 'devextreme/excel_exporter';
import saveAs from 'file-saver';
import ExcelJS from 'exceljs';

export default {
  layout: 'default',
  middleware: 'user',
  /*--------------- components ------------------------------*/
  components: 
  {     
    'date-picker': DatePicker,
    'alert-dialog': AlertDialog,
    'submit-dialog': ConfirmDialog,
    'delete-confirm-dialog': ConfirmDialog,
     DateControl: () => import("@/components/control/DateControl"),
     DxGroupItem,
     DataGridView,
  },
  /*--------------- data ------------------------------*/
  data: () => 
  ({
   
    radType:'',

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false,
                    DC_RATE_1: false, DC_RATE_2: false, DC_RATE_3: false, DC_RATE_4: false, 
                    DC_AMT_1: false, DC_AMT_2: false, DC_AMT_3: false, DC_AMT_4: false, DC_AMT_TT: false},

    modelSearch: { FROM_DT: "", TO_DT: "", SLIP_NO: "", SEARCH_NO: "", STATUS: "", customer: ""},

    dsGrdSearch: [],
    dsGrdDeli:[],
    dsGrdSpec:[],
    dsGrdiItem:[],
    dsGrdPartner:[],
    dsGrdAAR:[],
    selected_AAR_Datas: [],
    selected_BILLD_Datas: [],
    isShowLeft:true,
    cols_right:9,
    cols_left:3,
    lstCompany:'' ,
    companyList:[],
    TLG_BILL_M_PK:'',
    so_no:'',
    deli_no:'',
    item:'',
    deli_fr_date:'',
    deli_to_date:'',
    isPopYN:false ,
    isEnabled: true,
    isEnabled_C: true,
    UNIT_PRICE_2:'',
  }),
  /*--------------- computed ------------------------------*/
  computed:
  {
      /*------ user------------------*/
      user() 
      { 
        return this.$store.getters["auth/user"] 
      },    
      /*------ searchTypeList------------------*/  
      searchTypeList() 
      {
        return [
          { text: this.$t('obj_id'), value: 'OBJ_ID' },
          { text: this.$t('obj_name'), value: 'OBJ_NAME' }
        ]
         
      },
       /*------ searchTypeList------------------*/  
      heightGridLeft() { return this.windowHeight-270 },
      heightGridDeli() { return this.windowHeight-320 },
      
      /*---------grd1Header ------------*/
      grd1Header() 
      {
          const self = this;
          let head1 = [];
           head1 = [
            {
              dataField: "PK",
              caption: this.$t("pk"),
              width: 0
           
            },
            {
              dataField: "PARTNER_ID",
              caption: this.$t("partner_id"),
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name"),
             
            },
            {
              dataField: "TR_DATE",
              caption: this.$t("issue_date"),
            },
            {
              dataField: "ITEM_QTY",
              caption: this.$t("item_qty"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "ITEM_AMOUNT",
              caption: this.$t("item_amount"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "TR_CCY",
              caption: this.$t("tr_ccy"),
            },
            {
              dataField: "AR_YN",
              caption: this.$t("ar_yn"),
            },
            {
              dataField: "AR_DATE",
              caption: this.$t("ar_date"),
            },
            {
              dataField: "AR_SLIP",
              caption: this.$t("ar_slip"),
            },
            {
              dataField: "AR_STATUS",
              caption: this.$t("ar_status"),
            },
            {
              dataField: "EMAIL_YN",
              caption: this.$t("email_yn"),
            },
            {
              dataField: "DELI_FROM_DT",
              caption: this.$t("deli_from_dt"),
            },
            {
              dataField: "DELI_TO_DT",
              caption: this.$t("deli_to_dt"),
            },
          ];
          return head1;
    },


    /*---------------grd3_Spec------------------------------ */
    grd3_Spec() 
    {
          const self = this;
          const head1 = [];
          head1= [
            {
              dataField: "OUT_DATE",
              caption: this.$t("out_date"),
            },
            {
              dataField: "DC_RATE_1",
              caption: this.$t("dc_rate_1"),
             
            },
            {
              dataField: "DC_RATE_2",
              caption: this.$t("dc_rate_2"),
            },
            {
              dataField: "DC_RATE_3",
              caption: this.$t("dc_rate_3"),
            },
            {
              dataField: "DC_RATE_4",
              caption: this.$t("dc_rate_4"),
            },
            {
              dataField: "SPEC_NM",
              caption: this.$t("spec_nm"),
            },
           
            {
              dataField: "NET_AMT",
              caption: this.$t("net_amt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "DC_AMT_TT",
              caption: this.$t("dc_amt_tt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "TOTAL_AMT",
              caption: this.$t("total_amt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            }
           
          ];
          return head1;
     },
    /*---------------grd4_Partner------------------------------ */
    grd4_Partner() 
    {
          const self = this;
          const head1 = [];
          head1 = [
            {
              dataField: "PARTNER_ID",
              caption: this.$t("partner_id"),
            },
            {
              dataField: "PARTNER_NAME",
              caption: this.$t("partner_name"),
             
            },
            {
              dataField: "SALE_TYPE",
              caption: this.$t("sale_type"),
              width: 0
            },
                      
            {
              dataField: "OUT_QTY",
              caption: this.$t("out_qty"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 2)}`;
              }
            },
            {
              dataField: "ITEM_AMOUNT",
              caption: this.$t("item_amount"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "DISCOUNT_AMT_TT",
              caption: this.$t("discount_amt_tt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "VAT_AMOUNT",
              caption: this.$t("vat_amount"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "AR_AMT",
              caption: this.$t("ar_amt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            }
           
          ];
          return head1;
    },
    /*---------------grd5_item------------------------------ */
    grd5_item() 
    {
          const self = this;
          const head1 = [
            {
              dataField: "ITEM_CODE",
              caption: this.$t("item_code"),
            },
            {
              dataField: "ITEM_NAME",
              caption: this.$t("item_name"),
             
            },
            {
              dataField: "UOM",
              caption: this.$t("uom"),
            },
                       
            {
              dataField: "NET_AMT",
              caption: this.$t("net_amt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "DC_AMT_TT",
              caption: this.$t("dc_amt_tt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
            {
              dataField: "VAT_AMOUNT",
              caption: this.$t("vat_amount"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            },
             {
              dataField: "AR_AMT",
              caption: this.$t("ar_amt"),
              customizeText: function({ value }) {
                return `${self._formatNumber(value, 0)}`;
              }
            }
           
          ];
          return head1;
       },
   },
  /*--------------- mounted ------------------------------*/
  mounted() 
  {    
    
    let today = new Date();
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-31);
    this.deli_fr_date = this._plusdate(today,"","d",-31);
    
  },
  /*--------------- created ------------------------------*/
  created() 
  {       
    let today = new Date();
    this.getCompanyList();
    this.radType = "0";
    this.lstCompany = this.user.TCO_COMPANY_PK;
    
  },
  /*--------------- watch ------------------------------*/
  watch: 
  {
    _dictFormID(val) {
      if(val) {
        this.$refs.refGrdSearch.instance.refresh()
      }
    },
     radType(value)
     {       
       this.onShowMaster(value)
     },
  },
  /*--------------- methods ------------------------------*/
  methods:
   {
        /*-------Get company list   ---------------*/
        async getCompanyList() {
          this.companyList = await this._getCompany();
          this.lstCompany =  this.companyList[0].PK;
        },
        /*------------------onClickButton----------------------- */
        onClickButton(obj)
        {
            switch(obj)
            {
                case '1':
                    this.DSO_GRD_6060062_1('select');
                break;
                case '2':
                  
                    let rtn_data =this.$refs.gridAAR.getSelectRowsData();
                     for (let i = 0; i < rtn_data.length; i++) 
                     {
                        this.$refs.refgrd2Deli.addRowStruct({
                              DELI_NO: rtn_data[i].DELI_NO,
                              SO_NO: rtn_data[i].SO_NO,
                              OUT_DATE: rtn_data[i].OUT_DATE, 
                              AR_CONFIRM_DT: rtn_data[i].AR_CONFIRM_DT, 
                              ITEM_CODE: rtn_data[i].ITEM_CODE, 
                              ITEM_NAME: rtn_data[i].ITEM_NAME,
                              ITEM_UOM: rtn_data[i].ITEM_UOM,
                              OUT_QTY: rtn_data[i].OUT_QTY,
                              UNIT_PRICE: rtn_data[i].UNIT_PRICE,
                              UNIT_PRICE_2: rtn_data[i].UNIT_PRICE_2,
                              ITEM_AMOUNT: rtn_data[i].ITEM_AMOUNT,
                              DISCOUNT_RATE_1: rtn_data[i].DISCOUNT_RATE_1,
                              DISCOUNT_AMT_1: rtn_data[i].DISCOUNT_AMT_1,
                              DISCOUNT_RATE_2: rtn_data[i].DISCOUNT_RATE_2,
                              DISCOUNT_AMT_2: rtn_data[i].DISCOUNT_AMT_2,
                              DISCOUNT_RATE_3: rtn_data[i].DISCOUNT_RATE_3,
                              DISCOUNT_AMT_3: rtn_data[i].DISCOUNT_AMT_3,
                              DISCOUNT_RATE_4: rtn_data[i].DISCOUNT_RATE_4,
                              DISCOUNT_AMT_4: rtn_data[i].DISCOUNT_AMT_4,
                              TT_DC_AMT: rtn_data[i].TT_DC_AMT,
                              VAT_TR_AMT: rtn_data[i].VAT_TR_AMT,
                              AR_AMT: rtn_data[i].AR_AMT,
                              TCO_ITEM_PK: rtn_data[i].TCO_ITEM_PK,
                              TLG_GD_OUTGO_D_PK: rtn_data[i].TLG_GD_OUTGO_D_PK,
                              TAC_CRCAD_OTHER_PK: rtn_data[i].TAC_CRCAD_OTHER_PK,
                              TAC_CRCA_OTHER_PK: rtn_data[i].TAC_CRCA_OTHER_PK,
                              SPEC02_PK: rtn_data[i].SPEC02_PK,
                              TLG_GD_OUTGO_D_PK: rtn_data[i].TLG_GD_OUTGO_D_PK,
                              TLG_BILL_M_PK: this.TLG_BILL_M_PK
                            });
                      }
                    this.$refs.refgrd2Deli.saveData();
                   this.$refs.gridAAR.loadData();
                   this.$refs.refgrd2Deli.loadData();
                break;
                case 'save_up2':
                   this.$refs.refgrd2Deli.saveData();
                   this.$refs.gridAAR.loadData();
                break;
                case 'delele_d':
                   this.$refs.refgrd2Deli.deleteRows();
                   this.$refs.refgrd2Deli.saveData();
                   this.$refs.gridAAR.loadData();
                   this.$refs.refgrd2Deli.loadData();

                break;
                case 'update_up':
                   // let rtn_data_dl =this.$refs.refgrd2Deli.getSelectRowsData();
                     this.$refs.refgrd2Deli.setCellSelected('UNIT_PRICE_2',this.UNIT_PRICE_2);
                break;
                case '6':
                    this.$refs.gridAAR.loadData();
                    this.$refs.refgrd2Deli.loadData();
                break;
                case 'make_AR':
                    this.$refs.refMakeAR.dialogIsShow = true;
                break;
                case 'cancel_AR':
                    this.$refs.refCancelAR.dialogIsShow = true;
                break;
            }
        },
        /*--------------- onMakeAR ------------------------------*/
        onMakeAR()
        {
          this.DSO_MAKE_AR('update');
        },
        /*-------------onCancelAR--------------------------------*/
         onCancelAR()
        {
          this.DSO_CANCEL_AR('update');
        },
        /*------------ onShowMaster -----------------------------*/
        onShowMaster(value)
        {
            $(".clsDelivery").hide()
            $(".clsItem").hide()
            $(".clsSpec").hide()
            $(".clsPartner").hide() ;
            switch(value)
            {
              case "0" :        
                    $(".clsDelivery").show() ;
                   // this.$refs.gridAAR.loadData();
                  //  this.$refs.refgrd2Deli.loadData();
              break;
              case "1" :
                    $(".clsSpec").show() ;
                    this.DSO_GRD_6060062_3('select');
              break;
              case "2" : 
                    $(".clsItem").show() ;
                     this.DSO_GRD_6060062_4('select');
              break;
              case "3" : 
                   $(".clsPartner").show() ;
                   this.DSO_GRD_6060062_5('select');
              break;
             
            }
        },
        /*-------summaryFooter ---------------*/
        summaryFooter({ value }) 
        {
          return `${parseFloat(value).toFixed(0).replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")}`
        },
        /*--------------- OnRowPrepared ------------------------------*/
        OnRowPrepared(e)
        {          
                                     
        },
        /*--------------- onShowLeft ------------------------------*/
        onShowLeft()    
        { 
            if(this.isShowLeft)
            {
              $(".clsLeft").hide()      
              this.isShowLeft = false
              this.cols_right = 12
            }
            else 
            {
              $(".clsLeft").show()
              this.isShowLeft = true      
              if(this.windowWidth >1919) { 
                  this.cols_left = 3
                  this.cols_right = 9
              }
              else
              {
                this.cols_left = 4
                this.cols_right = 8

              }
            }
        
        },
        
        /**---------onCellClickGrdSearch------- */
        onCellClickGrdSearch(_event)
        {
            this.TLG_BILL_M_PK = _event.data.PK;
           // this.DSO_GRD_6060062_2('select');
           // this.DSO_GRD_6060062_3('select');
           // this.DSO_GRD_6060062_4('select');
           // this.DSO_GRD_6060062_5('select');
            this.$refs.gridAAR.loadData();
            this.$refs.refgrd2Deli.loadData();
            this.isEnabled = (_event.data.AR_YN == "Y" ? false : true);
            this.isEnabled_C = (_event.data.AR_YN == "N" ? false : true);
        },

        /**---------onCellPrepared------- */
        onCellPrepared(e) 
        {
      
        },
        /*-------onExportExcel ---------------*/
        async onExportExcel() {
          try {
            if (!this.TLG_BILL_M_PK) {
              this.$refs.modelSearch.customer.focus();
              return this.showNotification(
                "warning",
                this.$t("please_select_partner"),
                "",
                4000
              );
            }
            const data_seach = [ this.TLG_BILL_M_PK, ];
            this.processingDialog = true;
            const res = await this.$axios.$get("/report/rpt6060062_1/report1", {
              responseType: "blob",
              params: {
                proc: "ac_rpt_6060062_8_d",
                para: data_seach
              }
            });
            //console.log(res);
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
        /*NOTE: grid1 left */
        async DSO_GRD_6060062_1(action = 'select') 
        {
            const dso = 
            {
                  type: 'grid',
                  selpro: 'ac_sel_6060062_1',
                  para: [this.lstCompany, 
                        this.modelSearch.FROM_DT, 
                        this.modelSearch.TO_DT, 
                        this.modelSearch.customer, 
                        ]
            }
            this.dsGrdSearch = await this._dsoCall(dso, action, false);
            this.$refs.refGrdSearch.instance.refresh()
        },
   
        /*DSO_GRD_6060062_2: deli grid*/
        async DSO_GRD_6060062_2(action = 'select') 
        {
              const dso = 
              {
                  type: 'grid',
                  selpro: 'ac_sel_6060062_2',
                  updpro: 'AC_UPD_6060062_6',
                  para: [this.TLG_BILL_M_PK,this.deli_no, this.item, this.deli_fr_date,this.deli_to_date,this.so_no],
                  elname: [ '_rowstatus', 'PK'        ,'BILL_D_PK'     ,'DELI_NO'   ,'SO_NO',
                            'OUT_DATE'  , 'AR_CF_DT'  ,'ITEM_CD'       ,'ITEM_NM'   ,'UOM',
                            'OUT_QTY'   , 'U_PRICE'   ,'UPDATE_U_PRICE','ITEM_AMT'  ,'DC_RATE_1',
                            'DC_AMT_1'  , 'DC_RATE_2' ,'DC_AMT_2'      ,'DC_RATE_3' ,'DC_AMT_3',
                            'DC_RATE_4' , 'DC_AMT_4'  ,'DC_AMT_TT'     ,'TAX_AMT'   ,'TT_AMT',],
                  data: this.dsGrdDeli
              }
              this.dsGrdDeli = await this._dsoCall(dso, action, false);
        },
        /*DSO_GRD_6060062_3: spec grid*/
        async DSO_GRD_6060062_3(action = 'select') 
        {
              const dso = 
              {
                  type: 'grid',
                  selpro: 'ac_SEL_6060062_3',
                  para: [this.TLG_BILL_M_PK,this.deli_no, this.item, this.deli_fr_date,this.deli_to_date,this.so_no],
              }
              this.dsGrdSpec = await this._dsoCall(dso, action, false);
        },
        /*DSO_GRD_6060062_4: item grid*/
        async DSO_GRD_6060062_4(action = 'select') 
        {
              const dso = 
              {
                  type: 'grid',
                  selpro: 'ac_SEL_6060062_5',
                  para: [this.TLG_BILL_M_PK,this.deli_no, this.item, this.deli_fr_date,this.deli_to_date,this.so_no],
              }
              this.dsGrdiItem = await this._dsoCall(dso, action, false);
        },
        /*DSO_GRD_6060062_5: partner grid*/
        async DSO_GRD_6060062_5(action = 'select') 
        {
              const dso = 
              {
                  type: 'grid',
                  selpro: 'ac_SEL_6060062_4',
                   para: [this.TLG_BILL_M_PK,this.deli_no, this.item, this.deli_fr_date,this.deli_to_date,this.so_no],

              }
              this.dsGrdPartner = await this._dsoCall(dso, action, false);
        },
        
        /* Make AR */
        async DSO_MAKE_AR(action = 'update') 
        {
            const dso = {
              type: 'process',
              updpro: 'AC_PRO_6060062_CF',
              para: ['INSERT',this.TLG_BILL_M_PK,this.lstCompany,''],
            }
            let row = await this._dsoCall(dso, action, false);
            if (row) {
              this.showNotification("success", "Information", this.$t('success'));
            }
        },
        /* End Make AR*/
        /* CANCEL AR */
        async DSO_CANCEL_AR(action = 'update') 
        {
            const dso = {
              type: 'process',
              updpro: 'AC_PRO_6060062_CF',
              para: ['DELETE',this.TLG_BILL_M_PK,this.lstCompany,''],
            }
            let row = await this._dsoCall(dso, action, false);
            if (row) {
              this.showNotification("success", "Information", this.$t('success'));
            }
        },
        /* End CANCEL AR*/
  }


}
</script>
