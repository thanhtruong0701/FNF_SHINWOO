<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row dense align="start" justify="space-between">
      <!-- Left Side -->
      <v-col lg="4" cols="12">
        <v-card outlined tile>
          <v-container fluid class="pt-1 pb-0">
            <!-- Search Bar -->
            <v-row dense align="center" justify="space-between" id="leftSearchPanel">
              <!-- Company -->
              <v-col cols="12" class="pt-2">
                <div class="d-flex justify-space-between">
                  <BaseSelect :label="$t('Company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany"  />
                  <div class="mx-2"></div>
                  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('GRD_LEFT')" />
                </div>
              </v-col>
              <!-- Biz Center -->
              <v-col cols="12" class="pt-2">
                <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz" />
              </v-col>
              <!-- Consignor -->
              <v-col cols="12" class="pt-2">
                <v-text-field clearable dense hide-details :label="$t('consignor')" v-model="left_consignor" @keypress.enter="On_Click('GRD_LEFT')"></v-text-field>
              </v-col>
              <!-- Closing Date -->
              <v-col cols="8" class="pt-2">
                <div class="d-flex align-center justify-space-between">
                  <date-picker :label="$t('closing_from_date')" @returnValue="fromDate = $event"></date-picker>
                  <div class="mx-2"></div>
                  <date-picker :label="$t('closing_to_date')" @returnValue="toDate = $event"></date-picker>
                </div>
              </v-col>
               <v-col cols="4" class="pt-2">
                <BaseSelect :label="$t('status')" v-model="sel_status" :lstData="cbo_status" item-text="NAME" item-value="CODE" :text_all="$t('select_all')" />
              </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="space-between">
              <v-col cols="12" class="px-0 pt-0">
                <DataGridView 
                  ref="dataGridLeft" 
                  :header="[  {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                              {  dataField: 'CLOSE_DT',       caption: this.$t('date') , allowEditing: false },
                              {  dataField: 'PARTNER_ID',     caption: this.$t('partner_id') , allowEditing: false }, 
                              {  dataField: 'PARTNER_NAME',   caption: this.$t('partner_name') , allowEditing: false },
                              {  dataField: 'STATUS',   caption: this.$t('status') , allowEditing: false },
                              {  dataField: 'TLG_CS_DEBITNOTE_M_PK',   caption: this.$t('bill_no') , allowEditing: false },
                              {  dataField: 'SETTLE_YN',   caption: this.$t('settle_yn') , allowEditing: false },
                            ]"
                  sel_procedure="CW_SEL_CS50030_11_NOCACHE" 
                  :filter_paras="[this.selectedCompany, this.selectedBiz, this.left_consignor, this.fromDate, this.toDate,this.sel_status ]" 
                  :max_height="this.windowHeight-1350" 
                  select_mode="Multiple"
                  @onRowPrepared="onRowPrepared_0"
                  @cellClick="onCellClickGrdSearch"
                  @is_process="isProcessing = $event"
                />
              </v-col>
            </v-row>
          </v-container>
        </v-card>
      </v-col>
      <!-- Right Side -->
      <v-col lg="8" cols="12">
        <v-card outlined tile class="w-100" :min-height="limitHeightRight" :max-height="limitHeightRight" style="overflow-y: auto;">
         
          <div class="d-flex flex-column justify-space-between">
            <!-- Action Panel -->
            <v-container fluid class="py-0">
               <v-row dense align="center" justify="space-between">
                 <v-col lg="5" cols="12" class="pt-2">
                 
                </v-col>
                 <v-col lg="12" cols="12" class="pt-2"> 
                   <div class="d-flex justify-end">
                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_sasve_m" @onclick="On_Click('SAVE_M')" />
                   
                    <BaseButton icon_type="sync"    :btn_text="$t('load_one')"  :disabled="btn_load_one"       @onclick="On_Click('RELOAD_ONE')" />
                    
                    <BaseButton icon_type="sync"    :btn_text="$t('load')"       :disabled="btn_load"       @onclick="On_Click('RELOAD')" />
                    <BaseButton icon_type="delete"  :btn_text="$t('delete')" :disabled="btn_delete"     @onclick="On_Click('DELETE')" />

                    <BaseButton icon_type="confirm" :btn_text="$t('confirm')"    :disabled="btn_confirm"    @onclick="On_Click('CONFIRM')" />
                    <BaseButton icon_type="cancel"  :btn_text="$t('unconfirm')"  :disabled="btn_unconfirm"  @onclick="On_Click('UNCONFIRM')" />
                    <BaseButton icon_type="print" :btn_text="$t('pdf')" :disabled="btn_excel"  @onclick="On_Click('PDF')"  />
                    <BaseButton icon_type="print" :btn_text="$t('excel')" :disabled="btn_pdf"  @onclick="On_Click('EXCEL')" />
                  </div>
                </v-col>
              </v-row>  
              <v-row dense align="center" justify="space-between">
                 <v-col lg="7" cols="12" class="pt-2">
                    <BaseSelect :label="$t('Company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany_2"  />
                </v-col>
                 <v-col lg="2" cols="12" class="pt-2">
                  <BaseDatePicker v-model="mstData.closingDate" :label="$t('closing_date')"    />
                     <!-- <date-picker :label="$t('closing_date')" @returnValue="mstData.closingDate = $event"></date-picker> -->
                </v-col>
                 <v-col lg="3" cols="12" class="pt-2">
                     <v-text-field clearable dense hide-details class="mt-auto" :label="$t('status')" v-model="mstData.status"></v-text-field>
                     
                </v-col>
               
              
              </v-row>  
              <v-row>             
                <v-col lg="7" cols="12" class="pt-2">
                    <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz_2" />
                </v-col>
                 <v-col lg="2" cols="12" class="pt-2">
                    <v-text-field clearable dense hide-details class="mb-auto" :label="$t('make_by')" v-model="mstData.make_by"></v-text-field>
                    
                </v-col>
                 <v-col lg="3" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details class="mb-auto" :label="$t('make_time')" v-model="mstData.make_time"></v-text-field>
                </v-col>
               
              
              </v-row>    
              <v-row> 
                 
                 <v-col md="7" class="pt-2">
                      <v-text-field
                        v-model="mstData.consignor"
                        :label="$t('consignor')"                   
                        :readonly="_hasValue(L_TCO_BUSPARTNER_PK)"
                        dense
                        hide-details
                       >
                         <template v-slot:append>
                            <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                            <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                        </template>
                      </v-text-field>
                 </v-col>
                  <v-col lg="2" cols="12" class="pt-2">
                    <v-text-field clearable dense hide-details class="mb-auto" :label="$t('confirm_by')" v-model="mstData.confirm_by"></v-text-field>
                    
                </v-col>
                 <v-col lg="3" cols="12" class="pt-2">
                    <v-text-field clearable dense hide-details class="mb-auto" :label="$t('confirm_time')" v-model="mstData.confirm_time"></v-text-field>
                </v-col>
              </v-row>
              <v-row>
                <v-col lg="12" cols="12" class="pt-2">
                  <BaseInput v-model="DESCRIPTION" :label="$t('description')" />
                </v-col>
              </v-row>
            </v-container>
            <div class="my-2"></div>
            <!-- Tabs & Tab Contents -->
            <div>
              <!-- Tabs -->
              <v-tabs fixed-tabs background-color="#EEEEEE" class="mb-2" height="30" next-icon="mdi-arrow-right-bold-box-outline" prev-icon="mdi-arrow-left-bold-box-outline" :color="currentTheme" :show-arrows="$vuetify.breakpoint.xsOnly" v-model="pop_tab_idx">
                <v-tab>{{ $t('summary') }}</v-tab>
                <v-tab>{{ $t('stock_detail') }}</v-tab> 
                <v-tab>{{ $t('group') }}</v-tab> 
                <v-tab>{{ $t('in_out_charge') }}</v-tab>
                <v-tab>{{ $t('service_detail') }}</v-tab>
                <v-tab>{{ $t('sync_compare') }}</v-tab>
                <v-tab>{{ $t('slip_no_group') }}</v-tab>
              </v-tabs>
              <!-- Tab Contents -->
              <v-tabs-items  v-model="pop_tab_idx" v-resize="onResize">
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridSummary" 
                    :header="[ {  dataField: 'CATEGORY_NAME',  caption: this.$t('category') , allowEditing: false, allowMerge: true },
                               {  dataField: 'GRP_CD',  caption: this.$t('grp_cd') , allowEditing: false, allowMerge: true },
                               {  dataField: 'GRP_NM',  caption: this.$t('grp_nm') , allowEditing: false, allowMerge: true },
                               {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                               {  dataField: 'SERVICE_CODE',     caption: this.$t('service_code') , allowEditing: false }, 
                               {  dataField: 'ITEM_NAME',     caption: this.$t('item_name') , allowEditing: false }, 
                               
                               {  dataField: 'UOM',   caption: this.$t('service_uom') , allowEditing: false },
                               {  dataField: 'SERVICE_QTY',   caption: this.$t('service_qty') , allowEditing: false , summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM4},
                               {  dataField: 'QTY_PALLET',   caption: this.$t('pallet') , allowEditing: false , summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM4},
                               {  dataField: 'QTY',   caption: this.$t('qty') , allowEditing: false , summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM2},
                               {  dataField: 'TOTAL_WEIGHT',   caption: this.$t('total_weight') , allowEditing: false, summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM3 },
                               {  dataField: 'GROSS_WEIGHT',   caption: this.$t('gross_weight') , allowEditing: false, summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM3 },
                               
                               {  dataField: 'AMT',   caption: this.$t('amt') , allowEditing: false , summaryType:'sum' ,formatFloat:'0'},
                              
                           ]" 
                    sel_procedure="CW_SEL_CS50030_3_NOCACHE" 
                    :filter_paras="[this.SETTLE_DD_M_PK ]" 
                    :max_height="limitHeightRight-300" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridStockDetail" 
                    :header="headers"    
                    sel_procedure="CW_SEL_CS50031_4_NOCACHE" 
                    :filter_paras="[this.SETTLE_DD_M_PK,
                                    this.mstData.closingDate,
                                    this.L_TCO_BUSPARTNER_PK, 
                                    this.selectedCompany_2, 
                                    this.selectedBiz_2 ]" 
                    :max_height="limitHeightRight-275" 
                    @is_process="isProcessing=$event"
                    @onRowPrepared="onRowPrepared_1"
                  />
                </v-tab-item>
                 <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridStockSummay" 
                    :header="headers_stocksummary"    
                    sel_procedure="CW_SEL_CS50031_4_GRP" 
                    :filter_paras="[this.SETTLE_DD_M_PK,this.mstData.closingDate,this.L_TCO_BUSPARTNER_PK, this.selectedCompany_2, this.selectedBiz_2 ]" 
                    :max_height="limitHeightRight-200" 
                    @is_process="isProcessing=$event"
                    @onRowPrepared="onRowPrepared_1"
                    @cellDblClick="dataCellDblClick" 
                  />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridInOutCharge" 
                    :header="[ {  dataField: 'SERVICE_CODE',       caption: this.$t('service_code') , allowEditing: false  },
                               {  dataField: 'SERVICE_NAME',       caption: this.$t('service_name') , allowEditing: false  },
                               {  dataField: 'RO_NO',       caption: this.$t('ro_no') , allowEditing: false},
                               {  dataField: 'DO_NO',       caption: this.$t('do_no') , allowEditing: false},
                               {  dataField: 'ITEM_CODE',   caption: this.$t('item_code') , allowEditing: false },
                               {  dataField: 'ITEM_NAME',   caption: this.$t('item_name') , allowEditing: false }, 
                               {  dataField: 'UOM',         caption: this.$t('uom') , allowEditing: false },
                               {  dataField: 'WEIGHT_UNIT', caption: this.$t('weight_unit') , allowEditing: false ,formatFloat: this.cwCommonParam.CW_F_NUM1},
                               {  dataField: 'IN_QTY',      caption: this.$t('in_qty') , allowEditing: false ,formatFloat:this.cwCommonParam.CW_F_NUM2},
                               {  dataField: 'OUT_QTY',     caption: this.$t('out_qty') , allowEditing: false ,formatFloat:this.cwCommonParam.CW_F_NUM2},
                               {  dataField: 'U_PRICE',     caption: this.$t('u_price') , allowEditing: false, formatFloat:'0' },
                               {  dataField: 'AMT',         caption: this.$t('amt') , allowEditing: false,  formatFloat:'0' },
                               
                           ]" 
                     sel_procedure="CW_SEL_CS50031_5_NOCACHE" 
                    :filter_paras="[this.SETTLE_DD_M_PK,
                                    this.mstData.consignor_pk,
                                    this.mstData.closingDate ,
                                    this.mstData.status_value,
                                  ]" 
                    :max_height="limitHeightRight-255" 
                    @onRowPrepared="onRowPrepared_2"
                    @is_process="isProcessing=$event"
                    
                   
                  />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridServiceItemDetail" 
                    :header="[
                               {  dataField: 'CATEGORY_NAME',   caption: this.$t('category_name') , allowEditing: false , allowMerge: true}, 
                               {  dataField: 'ITEM_CODE',   caption: this.$t('item_code') , allowEditing: false , allowMerge: true},
                               {  dataField: 'ITEM_NAME',   caption: this.$t('item_name') , allowEditing: false , allowMerge: true}, 
                               {  dataField: 'GRP_NM',   caption: this.$t('group') , allowEditing: false , allowMerge: true}, 
                               {  dataField: 'RO_NO',       caption: this.$t('ro_no')     , allowEditing: false , allowMerge: true},
                               {  dataField: 'UOM',         caption: this.$t('uom') , allowEditing: false },
                               {  dataField: 'QTY',         caption: this.$t('qty') , allowEditing: false , summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM4},
                               {  dataField: 'GROSS_WEIGHT', caption: this.$t('gross_weight') , allowEditing: false , summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM2},
                               {  dataField: 'U_PRICE',     caption: this.$t('u_price') , allowEditing: false, formatFloat:'0' },
                               {  dataField: 'AMT',         caption: this.$t('amt') , allowEditing: false, summaryType:'sum', formatFloat:'0' },
                                 
                           ]" 
                    sel_procedure="CW_SEL_CS50031_6_NOCACHE" 
                    :filter_paras="[this.SETTLE_DD_M_PK]" 
                    :max_height="limitHeightRight-315" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="GRD_SYNC_COMPARE" 
                    :header="[
                               {  dataField: 'LOCATION_ID',   caption: this.$t('location') , allowEditing: false , allowMerge: true}, 
                               {  dataField: 'RO_NO',       caption: this.$t('ro_no')     , allowEditing: false , allowMerge: true},
                               {  dataField: 'ITEM_CODE',   caption: this.$t('item_code') , allowEditing: false , allowMerge: true},
                               {  dataField: 'ITEM_NAME',   caption: this.$t('item_name') , allowEditing: false , allowMerge: true}, 
                               {  dataField: 'WEIGHT_UNIT',   caption: this.$t('weight_unit') , allowEditing: false , formatFloat:this.cwCommonParam.CW_F_NUM1}, 
                               {  dataField: 'QTY',         caption: this.$t('qty') , allowEditing: false , summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM2},
                               {  dataField: 'UOM',         caption: this.$t('uom') , allowEditing: false },
                               {  dataField: 'SLIP_NO', caption: this.$t('slip_no') , allowEditing: false ,},
                                 
                           ]" 
                    sel_procedure="CW_SEL_CS50031_SYN_CP_NOCACHE" 
                    :filter_paras="[ this.mstData.closingDate ,
                                     this.L_TCO_BUSPARTNER_PK, 
                                    this.selectedCompany_2, 
                                    this.selectedBiz_2
                                  ]" 
                    :max_height="limitHeightRight-255" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <v-row dense>
                                    <v-col cols="11"></v-col>
                                    <v-col cols="1">
                                        <div class="d-flex">
                                         
                                            <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="On_Click('SAVE_GROUP')" />
                                         
                                        </div>
                                    </v-col>
                                </v-row>
                  <DataGridView 
                    ref="GRD_NO_GROUP" 
                    :header="[
                               {  dataField: 'SLIP_NO', caption: this.$t('slip_no') , allowEditing: false ,},
                               {  dataField: 'RO_NO',       caption: this.$t('ro_no')     , allowEditing: false , allowMerge: true},
                               {  dataField: 'SERVICE_CODE',   caption: this.$t('service_code') , allowEditing: false , allowMerge: true},
                               {  dataField: 'SERVICE_NAME',   caption: this.$t('service_name') , allowEditing: false , allowMerge: true}, 
                               {  dataField: 'SERVICE_QTY',         caption: this.$t('service_qty') , allowEditing: false , summaryType:'sum' ,formatFloat:this.cwCommonParam.CW_F_NUM4},
                               {  dataField: 'UOM',         caption: this.$t('uom') , allowEditing: false },
                               {  dataField: 'U_PRICE',         caption: this.$t('u_price') , allowEditing: false ,formatFloat:'2'},
                               {  dataField: 'AMT',         caption: this.$t('amt') , allowEditing: false , summaryType:'sum' ,formatFloat:'2'},
                               {  dataField: 'GRP_NM', caption: this.$t('group') , allowEditing: false ,},
                              
                           ]" 
                    sel_procedure="CW_SEL_CS50031_NO_GRP" 
                    :filter_paras="[ this.mstData.closingDate ,
                                     this.L_TCO_BUSPARTNER_PK, 
                                    this.selectedCompany_2, 
                                    this.selectedBiz_2
                                  ]" 
                    :max_height="limitHeightRight-255" 
                    @is_process="isProcessing=$event"
                    @cellDblClick="openDialog_grp"
                    upd_procedure="CW_UPD_CS50031_GROUP" 
                     :update_paras="[
                      'PK',
                      'TLG_IT_ITEMGRP_PK'
                    ]"
                  />
                </v-tab-item>
              </v-tabs-items>
            </div>
          </div>
         
        </v-card>
      </v-col>
    </v-row>
      <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
      <alert-dialog ref="alertDialog"></alert-dialog>
     
    
    <v-dialog v-model="dlg_group" max-width="800">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("get_group") }}</span>
                <v-spacer></v-spacer>
                <v-icon dark @click="dlg_group = false">mdi-close-thick</v-icon>
            </v-card-title>
            <v-card-actions>
                <v-container fluid class="pt-2">
                    <v-row no-gutters>
                        <v-col cols="3">
                          
                        </v-col>
                        <v-col cols="3">
                           
                        </v-col>
                        <v-col cols="2">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="" />
                        </v-col>
                        <v-spacer></v-spacer>
                        <v-col cols="2">
                           
                        </v-col>
                      
                    </v-row>

                    <v-row>
                        <v-col cols="12">
                            <DataGridView ref="gridGroup" 
                                    :header="[  {  dataField: 'GRP_CD',   caption: this.$t('group_code') , allowEditing: false ,  width:60},
                                                {  dataField: 'GRP_NM',   caption: this.$t('group_name') , allowEditing: false,  width:200 },
                                               
                                            ]"      
                                     sel_procedure="CW_SEL_CS50031_P_GRP_NOCACHE" 
                                     :filter_paras="[mstData.consignor_pk]" 
                                     :per_height="100" @is_process="isProcessing=$event" 
                                     @onSelectionChanged=""
                                     @returnData="onSelectItemInfo"
                                     @cellDblClick="onSelectItemInfo"
                                     />

                        </v-col>
                    </v-row>
                </v-container>
            </v-card-actions>
        </v-card>
    </v-dialog>

  </v-container>
</template>

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import DynamicDialog        from "@/components/dialog/DynamicDialog";
    import AlertDialog          from "@/components/dialog/AlertDialog";  
    import DatePicker           from '@/components/control/DatePicker';
    import PartnerDialog        from "@/components/dialog/CWERPPartnerDialog";

import { DxFilterRow } from 'devextreme-vue/data-grid';
/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/  

export default 
{
        /*############### DEFAULT #######################*/
            layout: "default",
            middleware: "user",
        /*############### components ####################*/
          components: 
          {    
                AlertDialog, 
                DynamicDialog, 
                DatePicker,
                PartnerDialog,
          },
        /*############### data ####################*/    
          data: () => 
          ({  
                dynamicHeader       : [],
                selectedCompany: null,
                selectedCompany_2: null,
                companyList: [],
                selectedBiz: null,
                selectedBiz_2:null,
                bizList: [],
                left_consignor: '',
                SETTLE_DD_M_PK:'',
                L_TCO_BUSPARTNER_PK:'',
                fromDate: '',
                toDate: '',
                cbo_status: [],
                cbo_company_report: [],
                lstSTATUS:'',
                sel_status: "",
                LST_PK: "",
                DESCRIPTION: "",
                cellDblClickgrdDetail: {},
                selectedAccount: "",
                btn_save_detail: false,
                mstData: {
                            company: '',
                            bizCenter: '',
                            consignor: '',
                            closingDate: '',
                            make_time: '',
                            make_by: '',
                            status: '',
                            status_value:'',
                            consignor_pk: '',
                            DESCRIPTION: "",
                            confirm_by:'',
                            confirm_time:'',
                            
                          },
                tab: null,
                pop_tab_idx         : 0,
                f_lag0              : true,
                f_lag1              : true,
                f_lag2              : true,
                f_lag3              : true,
                f_lag4              : true,
                f_lag5              : true,
                f_lag6              : true,
                btn_load_one: false,
                btn_release_one: true,
                btn_load: false,
                btn_release: true,
                btn_confirm: true,
                btn_unconfirm: true,
                btn_sasve_m: false,
                btn_excel: false,
                btn_pdf: false,
                btn_delete : false,
                dlg_group: false,

          }),
        /*############### created #######################*/
          created() 
          {    
              this.selectedCompany = this.user.TCO_COMPANY_PK
              this.getListCodes() 
          },
        /*############### watch ######################*/
          watch:
          { 
              async "POP_DATA.CCY"(val)  
              {
                  if(val)
                  { 
                      this.getExrate()
                  }
              }, 
              dlg_item(val) {
              setTimeout(() => {
                  this.$refs.gridGroup.Clear();
              }, 100);
             }, 
              async "mstData.closingDate"(value)
              {
                if(value)
                {
                  this.GetStatus();                 
                }
              },

              //------------------------------
              pop_tab_idx(val)
              {
                this.searchTab();
             } ,
             //-------end pop_tab_idx------------ 
          },
        /*############### computed ######################*/
          computed:
          {  
                user() { return this.$store.getters["auth/user"] },
                cwCommonParam() {
                  return {...this.$store.getters["auth/cwCommonParam"]}
                },
                limitHeight()  { return (this.windowHeight -370)},   
                scroll_height(){ return (this.windowHeight /2)+20} ,
                limitHeightp() { return (this.windowHeight -400)},  
                limitHeight3() { return (this.windowHeight -650)}, 
                limitHeightLeft(){return (this.windowHeight -370)},
              
                  limitHeightRight() {
                    if(this.$vuetify.breakpoint.lgAndUp) { 
                      return this.formContainerHeight - 10
                    } else if(this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) { 
                      return (this.formContainerHeight * 0.5) - 10
                    } else { return; }
                  },
                  /*headers_stocksummary*/
                  headers_stocksummary() 
                  {
                      return [  
                      
                        {dataField: 'GRP_CD',caption: this.$t('group_cd'), allowEditing: false, allowMerge: true}, 
                        {dataField: 'GRP_NM',caption: this.$t('group_nm'), allowEditing: false, allowMerge: true}, 
                        {
                          caption: this.$t("begin"),
                          alignment: "center",
                          columns: [                        
                            {dataField: 'BEGIN_CNTS',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'BEGIN_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'BEGIN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                            {dataField: 'BEGIN_CBM',caption: this.$t('cbm'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                            
                          ],
                        },
                        {
                          caption: this.$t("in_bill_y"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'IN_CNTS_Y',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2  },
                            {dataField: 'IN_WEIGHT_Y',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'IN_PLTS_Y',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                            {dataField: 'IN_CBM',caption: this.$t('cbm'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },
                         {
                          caption: this.$t("in_bill_n"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'IN_CNTS_N',caption: this.$t('ctn'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM2   },
                            {dataField: 'IN_WEIGHT_N',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM3  },
                            {dataField: 'IN_PLTS_N',caption: this.$t('plts'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                            {dataField: 'IN_CBM_N',caption: this.$t('cbm'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                          ],
                        },
                        {
                          caption: this.$t("internal_moving_in"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'IN_INTERNAL_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM2   },
                            {dataField: 'IN_INTERNAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM3  },
                            {dataField: 'IN_INTERNAL_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                            {dataField: 'IN_CBM_PLTS',caption: this.$t('cbm'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                          ],
                        },
                        {
                          caption: this.$t("internal_moving_out"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'OUT_INTERNAL_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM2   },
                            {dataField: 'OUT_INTERNAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM3  },
                            {dataField: 'OUT_INTERNAL_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                            {dataField: 'OUT_CBM_PLTS',caption: this.$t('cbm'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                          ],
                        },
                        {
                          caption: this.$t("out_bill_y"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2   },
                            {dataField: 'OUT_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM3  },
                            {dataField: 'OUT_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                            {dataField: 'OUT_CBM',caption: this.$t('cbm'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4  },
                          ],
                        },
                         {
                          caption: this.$t("out_bill_n"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'OUT_QTY_N',caption: this.$t('ctn'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM2   },
                            {dataField: 'OUT_WEIGHT_N',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'OUT_PLTS_N',caption: this.$t('plts'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4 },
                            {dataField: 'OUT_CBM_N',caption: this.$t('cbm'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },
                         {
                          caption: this.$t("end"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'END_CNTS',caption: this.$t('ctn'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM2   },
                            {dataField: 'END_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat:  this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'END_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4 },
                            {dataField: 'END_CBM',caption: this.$t('cbm'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },                  
                                                                                    
                      ];
                  },
                  /* headers*/
                  headers() 
                  {
                      return [  
                      
                        {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false, allowMerge: true}, 
                        {dataField: 'ITEM_CODE',caption: this.$t('item_code') , allowEditing: false },                        
                        {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false },  
                       // {dataField: 'LOCATION_ID',caption: this.$t('location') , allowEditing: false },                       
                        {dataField: 'WEIGHT_UNIT',caption: this.$t('w/ctn)'), allowEditing: false, formatFloat:this.cwCommonParam.CW_F_NUM1  },
                        {dataField: 'UOM',caption: this.$t('uom') , allowEditing: false },                      
                        {
                          caption: this.$t("begin"),
                          alignment: "center",
                          columns: [                        
                            {dataField: 'BEGIN_CNTS',caption: this.$t('ctn'), allowEditing: false, formatFloat:this.cwCommonParam.CW_F_NUM2},
                            {dataField: 'BEGIN_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'BEGIN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                            
                          ],
                        },
                        {
                          caption: this.$t("in"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'IN_CNTS',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2  },
                            {dataField: 'IN_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'IN_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },
                        {
                          caption: this.$t("internal_moving_in"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'IN_INTERNAL_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2  },
                            {dataField: 'IN_INTERNAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'IN_INTERNAL_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },
                        {
                          caption: this.$t("internal_moving_out"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'OUT_INTERNAL_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2  },
                            {dataField: 'OUT_INTERNAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'OUT_INTERNAL_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },
                         {
                          caption: this.$t("out"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2  },
                            {dataField: 'OUT_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'OUT_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },
                         {
                          caption: this.$t("end"),
                          alignment: "center",
                          columns: [                      
                            {dataField: 'END_CNTS',caption: this.$t('ctn'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM2  },
                            {dataField: 'END_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false,  formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'END_PLTS',caption: this.$t('plts'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM4 },
                          ],
                        },                  
                                                                                    
                      ];
                  },
                

          },
        /*############### mounted #######################*/
          mounted() 
          {      
              this.selectedCompany   = this.user.TCO_COMPANY_PK
              this.selectedCompany_2 = this.user.TCO_COMPANY_PK
           },  
        /*############### methods #######################*/
          methods: 
          {   
                onScroll () 
                {
                    this.scrollInvoked++;
                },
                //------------------------------------------------------------------
                async getListCodes() 
                {
                    const dsoCompany = { type: "list", selpro: "sys_sel_list_company", para: [ this.user.PK ] }
                    const resultCompany = await this._dsoCall(dsoCompany, "select", false);
                    this.companyList = resultCompany ? resultCompany : []
                    const dsoBiz = { type: "list", selpro: "LG_SEL_WMS_BIZ", para: [ this.selectedCompany ] }
                    const resultBiz = await this._dsoCall(dsoBiz, "select", false);
                    this.bizList = resultBiz ? resultBiz : []
                    let lstCommoncode = await this._getCommonCode2( ['CS0027','CS0046'],  this.user.TCO_COMPANY_PK  );
                    this.cbo_status= lstCommoncode[0];
                    this.cbo_company_report = lstCommoncode[1];
                },
                
                //------------------------------------------
               
                BuildDynamicHeader(p_table_nm) 
                {
                    /*let header = [];
                    if (p_table_nm == "GRP_NM") 
                    {
                        header = [
                      
                        {
                            dataField: "ITEMGRP_NAME",
                            caption: this.$t("item_grp"),
                        }
                    
                        ];
                        return header;
                    }*/
                    
                  },
                 /*---------------------------------------------------*/
                onSelectItemInfo(item)
                {
                      this.$refs.GRD_NO_GROUP.setCellSelected("TLG_IT_ITEMGRP_PK", item.data.TLG_IT_ITEMGRP_PK)  	
                      this.$refs.GRD_NO_GROUP.setCellSelected("GRP_NM",    item.data.GRP_CD + '-' + item.data.GRP_NM) 
                      this.dlg_group = false;
                },  
                 /*-----------------------------------------------------------------------*/ 
                async openDialog_grp(row) 
                {
                  
                     this.dlg_group = true;
                     setTimeout(() => {
                      this.$refs.gridGroup.loadData();
                    }, 100);
                    this.selectedAccount = { ...row };
               
                }, 
                //-------------------------------------------
                dataCellDblClick(e) {
                  if (e.column.dataField == "IN_CNTS_Y" || e.column.dataField == "IN_WEIGHT_Y" || e.column.dataField == "IN_WEIGHT_Y")
                  {
                  //  this.callBackData();
                  }
                },
                //-------------------------------------------------------------------
                               
                On_Click(obj)     
                {
                    this.action_dlg = obj;
                    switch(obj)
                    { 
                        case "CONSIGNOR": 
                        case "CONSIGNOR_POP": 
                            this.$refs.partnerDialog.dialogIsShow = true
                        break; 
                        case "GRD_LEFT": 
                           this.$refs.dataGridLeft.loadData();
                        break;
                        case "SAVE_GROUP": 
                           this.$refs.GRD_NO_GROUP.saveData();
                        break;
                        case "RELOAD": 
                           /* if (!this.$refs.entryForm.validate()) {
                              return this.showNotification(
                                "warning",
                                this.$t("please_input_closing_date", "common"),
                                ""
                              );
                            }*/
                            //console.log('setttle date =' + this.mstData.closingDate);
                            if (!this._hasValue(this.mstData.closingDate))
                              {
                                this.showNotification(
                                      "danger",
                                      this.$t("please_input_settlement_date"),
                                      "",
                                      4000
                                    );
                                return;
                              }
                           this.OnReload('Reload');
                           this.$refs.dataGridLeft.loadData();
                        break;
                        case "RELOAD_ONE": 
                           // console.log('setttle date =' + this.mstData.closingDate);
                            /*if (!this.$refs.entryForm.validate()) {
                              return this.showNotification(
                                "warning",
                                this.$t("please_input_closing_date", "common"),
                                ""
                              );
                            }*/
                             if (!this._hasValue(this.mstData.closingDate))
                              {
                                this.showNotification(
                                      "danger",
                                      this.$t("please_input_settlement_date"),
                                      "",
                                      4000
                                    );
                                return;
                              }
                           this.OnReload_One('Reload');
                           this.$refs.dataGridLeft.loadData();
                            this.searchTab();
                        break;
                        case "CONFIRM": 
                           this.LST_PK = "";
                           var arrRowSelected =  this.$refs.dataGridLeft.getSelectRowsData();
                           for(var i = 0; i < arrRowSelected.length; i++){
                              this.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
                           }
                           
                           this.OnConfirm('CONFIRM');
                           this.GetStatus() ;
                           this.$refs.dataGridLeft.loadData();
                           this.searchTab();
                        break;
                        case "UNCONFIRM": 
                          this.LST_PK = "";
                           var arrRowSelected =  this.$refs.dataGridLeft.getSelectRowsData();
                           for(var i = 0; i < arrRowSelected.length; i++){
                              if (arrRowSelected[i].STATUS_VALUE !='1' && arrRowSelected[i].TLG_CS_DEBITNOTE_M_PK=='' )
                              {
                                this.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
                              }  
                           }
                           //alert(this.LST_PK);
                           this.OnUnConfirm('UNCONFIRM');
                           this.GetStatus() ;
                           this.$refs.dataGridLeft.loadData();
                           this.searchTab();
                        break;
                        case "DELETE": 
                           this.LST_PK = "";
                           var arrRowSelected =  this.$refs.dataGridLeft.getSelectRowsData();
                           for(var i = 0; i < arrRowSelected.length; i++){
                              this.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
                           }
                          this.OnDelete_MUL('DELETE');
                          this.GetStatus() ;
                          this.$refs.dataGridLeft.loadData();
                          this.searchTab();  
                        break;
                        case "SAVE_M":
                           this.On_Savem();
                        break;
                        case "EXCEL":
                            var obj = this.$refs.dataGridLeft.getSelectRowsData();
                            if (obj.length == 0) {
                              this.showNotification(
                                "danger",
                                this.$t("pls_choose_one_detail_first"),
                                ""
                              );
                              return;
                            }
                            this.onReportExcel(
                              this.$refs.dataGridLeft.getSelectRowsData()[0].PK,
                              this.$refs.dataGridLeft.getSelectRowsData()[0].TCO_COMPANY_PK
                            );
                        break;
          
                        case "PDF":
                            var obj = this.$refs.dataGridLeft.getSelectRowsData();
                            if (obj.length == 0) {
                              this.showNotification(
                                "danger",
                                this.$t("pls_choose_one_detail_first"),
                                ""
                              );
                              return;
                            }
                            this.onReportPDF(
                              this.$refs.dataGridLeft.getSelectRowsData()[0].PK,
                              this.$refs.dataGridLeft.getSelectRowsData()[0].TCO_COMPANY_PK
                            );
                        break;  
                                      
                    }
                }, 
                //-------------------------------------------------------------------
                async On_Savem() {
                  const dso = {
                    type: "process",
                    selpro: "CW_SEL_CS50030_15_NOCACHE",
                    updpro: "CW_UPD_CS50030_16",
                    para: [this.SETTLE_DD_M_PK, this.DESCRIPTION],
                  };
                  // console.log(dso);
                  const result = await this._dsoCall(dso, "update", true);
                  this.$refs.dataGridLeft.loadData();
                  // console.log(result);
                },
                //----------------------------------------------
                onRowPrepared_0(e) 
                {      
                    if(e.rowType === "data") 
                    {
                     // console.log(e.data.SETTLE_YN);
                      
                      if(e.data.SETTLE_YN >=1 ) 
                      {
                        // console.log('SETTLE_YN' + e.data.SETTLE_YN);
                          e.rowElement.style.background = "YELLOW";
                      }
                      if(e.data.TLG_CS_DEBITNOTE_M_PK !='0' ) 
                      {
                        e.rowElement.style.fontWeight = "bold"
                        //e.rowElement.style.background = "#FFECD9";
                        e.rowElement.style.color = "RED";
                      }else{
                        if(e.data.STATUS_VALUE =='2')
                        {
                            //e.rowElement.style.background = "#FFECD9";
                            e.rowElement.style.color = "BLUE";
                            e.rowElement.style.fontWeight = "bold"
                        }

                      }
                   }
                },
                //----------------------------------------------
                onRowPrepared_1(e) 
                {      
                    if(e.rowType === "data") 
                    {
                      if(e.data.ORD =="0" ) 
                      {
                        e.rowElement.style.fontWeight = "bold"
                        e.rowElement.style.background = "#FFECD9";
                        e.rowElement.style.color = "RED";
                      }
                   }
                },
                //----------------------------------------------
                onRowPrepared_2(e) 
                {      
                    if(e.rowType === "data") 
                    {
                      if(e.data.ORD =="0" || e.data.ORD =="1") 
                      {
                        e.rowElement.style.fontWeight = "bold"
                        e.rowElement.style.background = "#FFECD9";
                        e.rowElement.style.color = "RED";
                      }
                   }
                },
                //----------------------------------------------
                onCellClickGrdSearch(_event)
                {
                    this.SETTLE_DD_M_PK = _event.data.PK;
                    this.mstData.consignor = _event.data.PARTNER_NAME;
                    this.mstData.closingDate = _event.data.CLOSE_DT ;
                    this.mstData.make_time = _event.data.MAKE_TIME ;
                    this.mstData.make_by = _event.data.MAKE_BY ;
                    this.mstData.confirm_by = _event.data.CONFIRM_BY ;
                    this.mstData.confirm_time = _event.data.CONFIRM_DT ;
                    this.mstData.status = _event.data.STATUS ;
                    this.mstData.status_value = _event.data.STATUS_VALUE ;
                    this.mstData.consignor_pk = _event.data.TCO_BUSPARTNER_PK ;
                    this.L_TCO_BUSPARTNER_PK= _event.data.TCO_BUSPARTNER_PK ;
                    this.selectedCompany_2 =  _event.data.TCO_COMPANY_PK; 
                    this.selectedBiz_2 =  _event.data.TCO_BUSPLACE_PK; 
                    this.DESCRIPTION = _event.data.DESCRIPTION; 
                    /* */
                    this.f_lag0   =  true;       
                    this.f_lag1   =  true;          
                    this.f_lag2   =  true;          
                    this.f_lag3   =  true; 
                    this.searchTab();         
                    // this.$refs.dataGridSummary.loadData();
                    // this.$refs.dataGridStockDetail.loadData();
                    // this.$refs.dataGridInOutCharge.loadData();
                    // this.$refs.dataGridServiceItemDetail.loadData();
                    // this.$refs.dataGridStockSummay.loadData(); 
                    this.GetStatus_one();
                    this.On_SetButton() ;
                }, 

                async OnReload(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50031_2_SUM", 
                        para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.mstData.closingDate] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                   // console.log(result);
                    var color_msg = result[0].ERRCODE == 'E'? "success":"warning";
                    this.showNotification(  color_msg,  result[0].ERRMSG, "", 5000 ); 
                   
                },
               /*OnReload one*/
               async OnReload_One(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50031_2_LOAD_ONE", 
                        para: ["INSERT" ,
                                this.selectedCompany_2, 
                                this.selectedBiz_2, 
                                this.mstData.closingDate,
                                this.L_TCO_BUSPARTNER_PK,
                              ] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].ERRCODE == 'E'? "success":"warning";
                    this.showNotification(  color_msg,  result[0].ERRMSG, "", 5000 ); 
                   
                },
              /* */  
                async OnConfirm(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50031_7_CONFIRM_MUL", 
                        para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.LST_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                   
                },

                async OnUnConfirm(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50031_8_UNCONFIRM_MUL", 
                        para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.LST_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                },
                /*DELETE*/
                async OnDelete_MUL(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50030_DELETE_MUL", 
                        para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.LST_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                },
                /**/
                async OnDeleteAll(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50030_2_DELETE", 
                        para: ["DELETE" ,this.selectedCompany_2, this.selectedBiz_2,  this.mstData.closingDate] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'FINISH'? "success": "warning";
                    this.showNotification(  color_msg,  result[0].ERRMSG, "", 5000 ); 
                },

                async GetStatus()
                {
                    if (this.L_TCO_BUSPARTNER_PK== "")
                    { 
                      const dso = 
                      { 
                          type: "process",  
                          updpro: "CW_PRO_CS50030_9_D_STATUS", 
                          para: [this.selectedCompany_2, this.selectedBiz_2, this.mstData.closingDate] 
                      };  
                      const result = await this._dsoCall(dso, "process", false); 
                      if(result && result.length > 0){
                        this.mstData.status = result[0].DAY_STATUS ;
                        this.On_SetButton() ;
                      }
                    }else{

                        this.GetStatus_one();
                    }  
                    
                },
                async GetStatus_one()
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50030_9_D_STATUS_ONE", 
                        para: [this.selectedCompany_2, this.selectedBiz_2, this.mstData.closingDate,this.L_TCO_BUSPARTNER_PK,this.SETTLE_DD_M_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false); 
                     if(result && result.length > 0){
                      this.mstData.status = result[0].DAY_STATUS ;
                      this.On_SetButton() ;
                     }
                },

                On_SetButton() 
                {
                 
                   switch (this.mstData.status) 
                   {
                      case "Unconfirm":
                          this.btn_load = false;
                          this.btn_confirm = false;
                          this.btn_unconfirm = true;
                          this.btn_load_one = false;
                          this.btn_release_one= true;
                      break;  
                      case "Confirm":
                          this.btn_load      = true;
                          this.btn_confirm   = true;
                          this.btn_unconfirm = false;
                          this.btn_load_one = true;
                          this.btn_release_one= false;
                      break;    
                   }
                } ,   
               onPopup(obj)
              {    
                   this.objClick = obj;
                   switch(obj)
                   {        
                        case 'CUSTOMER01':          
                           this.$refs.delitoDialog.dialogIsShow = true;
                        break;      
                   }
              },
              /*-------------------*/
              callBackData(item) 
              {      
                if(item)
                {    
                  if (this.objClick == 'CUSTOMER01')
                  {
                    this.L_TCO_BUSPARTNER_PK = item.PK;
                    this.mstData.consignor = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
                  }       
                }
             },
            /************************/
            onClearData(obj)
            {    
              switch (obj)
              {
                case 'CUSTOMER01':
                  this.mstData.consignor = "";
                  this.L_TCO_BUSPARTNER_PK = "";        
                break;
              }       
            }, 
            /******************************** */
            searchTab()
            {
              //setTimeout(() => {
                   
                switch(this.pop_tab_idx)
                {
                    case 0:
                       this.$refs.dataGridSummary.loadData(); 
                    break;
                    case 1:
                         this.$refs.dataGridStockDetail.loadData(); 
                    break;
                    case 2:
                         this.$refs.dataGridStockSummay.loadData(); 
                    break;
                    case 3:
                       this.$refs.dataGridInOutCharge.loadData();
                     break;
                    case 4:
                       this.$refs.dataGridServiceItemDetail.loadData(); 
                    break; 
                    case 5:
                       this.$refs.GRD_SYNC_COMPARE.loadData(); 
                    break; 
                    case 6:
                       this.$refs.GRD_NO_GROUP.loadData(); 
                    break;     
                                  
                }   
                //}, 500); 
            },
            /* REPORT PDF*/
            async onReportPDF(PK, TCO_COMPANY_PK) {
                var param = [
                {
                  P_RPT_ID: "rptCS50031_1",
                  P_RPT_URL: "report/CS/50",
                  P_RPT_FILE: "rpt_CS50031_Billing_1",
                  P_M_PK: PK,
                  P_COMPANY: TCO_COMPANY_PK,
                  P_FILE_TYPE: ".pdf",
                  P_SECOND_DB_YN :this.SECOND_DB_YN,

                },
              ];
              
               var file_nm =  "rpt_CS50031_Billing_1" + this.user.USER_ID  + ".pdf";
             
              var url_path =  "/report/" + "rptCS50031_1"+ "/" + "rpt_CS50031_Billing_1";
              
              try {
                const result = await this.$axios.$get(url_path, {
                  responseType: "blob",
                  params: { para: param },
                });
                this._ExcelSaveAs(result, file_nm);
              } catch (e) {
                this.showNotification("danger", e.message, "", 4000);
              }
            },
           /* End PDF */

           /* REPORT excel*/
           async onReportExcel(PK, TCO_COMPANY_PK) {
          
            var param = [
              {
                P_RPT_ID: "rptCS50031_1",
                P_RPT_URL: "report/CS/50",
                P_RPT_FILE: "rpt_CS50031_Billing_1",
                P_M_PK: PK,
                P_COMPANY: TCO_COMPANY_PK,
                P_FILE_TYPE: ".xlsx",
                P_SECOND_DB_YN :this.SECOND_DB_YN,

              },
            ];
            
            var file_nm =  "rpt_CS50031_Billing_1" + this.user.USER_ID  + ".xlsx";
          
            var url_path =  "/report/" + "rptCS50031_1"+ "/" + "rpt_CS50031_Billing_1";
          
            try {
              const result = await this.$axios.$get(url_path, {
                responseType: "blob",
                params: { para: param },
              });
              this._ExcelSaveAs(result, file_nm);
            } catch (e) {
              this.showNotification("danger", e.message, "", 4000);
            }
          },
        /* End excel */
                
         }                         
};
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
