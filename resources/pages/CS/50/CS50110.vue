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
                  <BaseSelect :label="$t('company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany"  />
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
                <v-text-field clearable dense hide-details :label="$t('consignor')" v-model="left_consignor"  @keypress.enter="On_Click('GRD_LEFT')"></v-text-field>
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
                              {  dataField: 'TR_DATE',        caption: this.$t('date') , allowEditing: false , dataType:'date'},
                              {  dataField: 'PARTNER_ID',     caption: this.$t('partner_id') , allowEditing: false }, 
                              {  dataField: 'PARTNER_NAME',   caption: this.$t('partner_name') , allowEditing: false },
                              {  dataField: 'SCYCLE',         caption: this.$t('scycle') , allowEditing: false },
                              {  dataField: 'YYYYMM',         caption: this.$t('month') , allowEditing: false },
                              {  dataField: 'STIME',          caption: this.$t('stime') , allowEditing: false },
                              {  dataField: 'DESCRIPTION',    caption: this.$t('description') , allowEditing: false },
                           ]"
                  sel_procedure="CW_SEL_CS50040_1_NOCACHE" 
                  :filter_paras="[this.selectedCompany, this.selectedBiz, this.left_consignor, this.fromDate, this.toDate ]" 
                  :max_height="limitHeightLeft" 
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
           <v-form lazy-validation ref="entryForm" v-model="formIsValid">
           <div class="d-flex flex-column justify-space-between">
            <!-- Action Panel -->
            <v-container fluid class="py-0">
              <v-row dense align="center" justify="space-between">
                 <v-col lg="1" cols="12" class="pt-2">
                  
                </v-col>
              
                 <v-col lg="11" cols="12" class="pt-2">
                   <div class="d-flex justify-end">
                    <BaseButton icon_type="sync"    :btn_text="$t('load_one')"       :disabled="btn_load_one"       @onclick="On_Click('RELOAD_ONE')" />                     
                    <BaseButton icon_type="delete"  :btn_text="$t('release_one')"    :disabled="btn_release_one"    @onclick="On_Click('RELEASE_ONE')" />
                    <BaseButton icon_type="save"    :btn_text="$t('save')"       :disabled="btn_sasve_m"    @onclick="On_Click('SAVE_M')" />   
                    <BaseButton icon_type="sync"    :btn_text="$t('load')"       :disabled="btn_load"       @onclick="On_Click('RELOAD')" />                    
                    <BaseButton icon_type="delete"  :btn_text="$t('release')"    :disabled="btn_release"    @onclick="On_Click('RELEASE')" />
                    <BaseButton icon_type="confirm" :btn_text="$t('confirm')"    :disabled="btn_confirm"    @onclick="On_Click('CONFIRM')" />
                    <BaseButton icon_type="cancel"  :btn_text="$t('cancel')"     :disabled="btn_cancel"     @onclick="On_Click('CANCEL')" />
                    <BaseButton icon_type="print"   :btn_text="$t('excel')"      :disabled="btn_print"      @onclick="On_Click('PRINT')"  />
                    <BaseButton icon_type="print"   :btn_text="$t('pdf')"        :disabled="btn_print_pdf"  @onclick="On_Click('PDF')"  />
                   
                  </div>
                </v-col>
              </v-row>  
              <v-row dense align="center" justify="space-between">
                 <v-col lg="5" cols="12" class="pt-2">
                    <BaseSelect :label="$t('company')" :lstData="companyList" item-text="TEXT" item-value="PK" v-model="selectedCompany_2"  />
                </v-col>
                 <v-col lg="3" cols="12" class="pt-2">
                    <BaseDatePicker v-model="mstData.stock_fromDate" :label="$t('stock_from')" validate-on-blur  :rules="validationRule.require" />
                 </v-col>
                 <v-col lg="3" cols="12" class="pt-2">
                   <BaseDatePicker v-model="mstData.stock_toDate" :label="$t('stock_to')" validate-on-blur  :rules="validationRule.require" />
                 </v-col>
                 <v-col lg="1" cols="12" class="pt-2">
                  
                </v-col>
              </v-row>  
              <v-row>             
                <v-col lg="5" cols="12" class="pt-2">
                    <BaseSelect item-text="TEXT" item-value="PK" :label="$t('biz_center')" :lstData="bizList" v-model="selectedBiz_2" />
                </v-col>
                <v-col lg="2" cols="12" class="pt-2">
                   <BaseInput v-model="Slip_no" :label="$t('slip_no')"  />
                  
                     <!-- <date-picker :label="$t('closing_date')" @returnValue="mstData.closingDate = $event"></date-picker> -->
                </v-col>
                 <v-col lg="2" cols="12" class="pt-2">
                     <v-text-field clearable dense hide-details class="mt-auto" :label="$t('status')" v-model="mstData.status"></v-text-field>
                     
                </v-col>
               
                <v-col lg="3" cols="12" class="pt-2">
                    <v-text-field clearable dense hide-details class="mb-auto" :label="$t('make_by')" v-model="mstData.make_by"></v-text-field>
                    
                </v-col>
              </v-row>    
              <v-row> 
                
                
                 <v-col md="5" class="pt-2">
                          <v-text-field
                            v-model="mstData.consignor"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(mstData.TCO_BUSPARTNER_PK)"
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
                   <BaseDatePicker v-model="mstData.closingDate" :label="$t('closing_date')" validate-on-blur  :rules="validationRule.require" />
                 
                 </v-col>
                 <v-col lg="3" cols="12" class="pt-2">
                 
                    <BaseInput v-model="Settlement_cycle" :label="$t('settlement_cycle')"  />
                 </v-col>
                <v-col lg="2" cols="12" class="pt-2">
                   <v-text-field clearable dense hide-details class="mb-auto" :label="$t('make_time')" v-model="mstData.make_time"></v-text-field>
                </v-col>
              </v-row>
              <v-row> 
               
                 <v-col lg="12" cols="12" class="pt-2">
                 
                    <BaseInput v-model="DESCRIPTION" :label="$t('description')"  />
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
                <v-tab>{{ $t('service_item_detail') }}</v-tab>
                <v-tab>{{ $t('Adjust') }}</v-tab>
              </v-tabs>
              <!-- Tab Contents -->
              <v-tabs-items  v-model="pop_tab_idx" v-resize="onResize">
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridSummary" 
                    :header="[ {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                               {  dataField: 'SERVICE_NAME',     caption: this.$t('item_name') , allowEditing: false }, 
                               {  dataField: 'UOM',   caption: this.$t('uom') , allowEditing: false },
                               {  dataField: 'QTY',   caption: this.$t('qty') , allowEditing: false , summaryType:'sum' ,formatFloat:'0'},
                               {  dataField: 'AMT',   caption: this.$t('amt') , allowEditing: false , summaryType:'sum' ,formatFloat:'0'},
                               {  dataField: 'TOTAL_WEIGHT',   caption: this.$t('total_weight') , allowEditing: false, summaryType:'sum' ,formatFloat:'0' },
                           ]" 
                    sel_procedure="CW_SEL_CS50040_2_NOCACHE" 
                    :filter_paras="[this.SETTLE_DD_M_PK ]" 
                    :max_height="limitHeightRight-175" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridStockDetail" 
                    :header="[ {  dataField: 'ITEM_CODE',     caption: this.$t('item_code')     , allowEditing: false },
                               {  dataField: 'ITEM_NAME',     caption: this.$t('item_name')     , allowEditing: false }, 
                               {  dataField: 'RO_NO',         caption: this.$t('ro_no')         , allowEditing: false },
                               {  dataField: 'UOM',           caption: this.$t('uom')           , allowEditing: false },
                               {  dataField: 'QTY',           caption: this.$t('qty')           , allowEditing: false , summaryType:'sum' ,formatFloat:'0'},
                               {  dataField: 'BEGIN_QTY',     caption: this.$t('begin_qty')     , allowEditing: false , summaryType:'sum' ,formatFloat:'0'},
                               {  dataField: 'IN_QTY',        caption: this.$t('in_qty')        , allowEditing: false , summaryType:'sum' ,formatFloat:'0' },
                               {  dataField: 'OUT_QTY',       caption: this.$t('out_qty')       , allowEditing: false , summaryType:'sum' ,formatFloat:'0' },
                               {  dataField: 'END_QTY',       caption: this.$t('end_qty')       , allowEditing: false , summaryType:'sum' ,formatFloat:'0' },
                               {  dataField: 'STORAGE_FROM' , caption: this.$t('storage_from')  , allowEditing: false  ,dataType:'date'  },
                               {  dataField: 'STORAGE_TO'  ,  caption: this.$t('storage_to')    , allowEditing: false  ,dataType:'date'  },
                               {  dataField: 'STORAGE_DAYS',  caption: this.$t('storage_days')  , allowEditing: false, summaryType:'sum' ,formatFloat:'0' },
                               {  dataField: 'U_PRICE',       caption: this.$t('u_price')       , allowEditing: false, formatFloat:'0' },
                               {  dataField: 'AMT',           caption: this.$t('amt')           , allowEditing: false, summaryType:'sum', formatFloat:'0' },
                               {  dataField: 'TOTAL_WEIGHT',  caption: this.$t('total_weight')  , allowEditing: false, summaryType:'sum', formatFloat:'0' },
                           ]" 
                    sel_procedure="CW_SEL_CS50040_4_NOCACHE" 
                    :filter_paras="[this.SETTLE_DD_M_PK ]" 
                    :max_height="limitHeightRight-175" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
               
                <v-tab-item eager transition="fade-transition" reverse-transition="fade-transition">
                  <DataGridView 
                    ref="dataGridServiceItemDetail" 
                    :header="[ {  dataField: 'ITEM_CODE',   caption: this.$t('item_code') , allowEditing: false, allowMerge: true },
                               {  dataField: 'ITEM_NAME',   caption: this.$t('item_name') , allowEditing: false, allowMerge: true }, 
                               {  dataField: 'RO_NO',       caption: this.$t('ro_no') , allowEditing: false },
                               {  dataField: 'UOM',         caption: this.$t('uom') , allowEditing: false },
                               {  dataField: 'QTY',         caption: this.$t('qty') , allowEditing: false , summaryType:'sum' ,formatFloat:'0'},
                               {  dataField: 'U_PRICE',     caption: this.$t('u_price') , allowEditing: false, formatFloat:'0' },
                               {  dataField: 'AMT',         caption: this.$t('amt') , allowEditing: false, summaryType:'sum', formatFloat:'0' },
                               
                           ]" 
                    sel_procedure="CW_SEL_CS50040_3_NOCACHE" 
                    :filter_paras="[this.SETTLE_DD_M_PK]" 
                    :max_height="limitHeightRight-175" 
                    @is_process="isProcessing=$event"
                  />
                </v-tab-item>
                 <v-tab-item eager>
                        <v-row dense>
                            <v-col cols="8"></v-col>
                            <v-col cols="4">
                                <div class="d-flex">
                                    <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="btn_new_detail" @onclick="On_Click('NEW_SERVICE')" />
                                    <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="On_Click('SAVE_SERVICE')" />
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete_detail" @onclick="On_Click('DELETE_SERVICE')" />
                                </div>
                            </v-col>
                        </v-row>
                        <DataGridView ref="gridAdjust" 
                                    :header="[   
                                        {  dataField: 'SERVICE_CODE'           ,  caption: this.$t('service_item_code') , allowEditing: false },
                                        {  dataField: 'SERVICE_NAME'           ,  caption: this.$t('service_item_name') , allowEditing: false },
                                        {  dataField: 'U_PRICE'            ,  caption: this.$t('unit_price')         , allowEditing: true, formatFloat:'0'  },
                                        {  dataField: 'QTY'                ,  caption: this.$t('quantity')           , allowEditing: true , formatFloat:'0'  },
                                        {  dataField: 'AMT'             ,  caption: this.$t('amount')             , allowEditing: true, summaryType:'sum' ,formatFloat:'0'    },
                                        {  dataField: 'DESCRIPTION'        ,  caption: this.$t('remark')             , allowEditing: true   }, 
                                    ]" :max_height="scroll_height - 36" 
                                    @is_process="isProcessing=$event" 
                                    sel_procedure="CW_SEL_CS50040_ADJ_NOCACHE" 
                                    :filter_paras="[this.SETTLE_DD_M_PK]" 
                                    upd_procedure="CW_UPD_CS50040_ADJ" 
                                    :update_paras="['PK', 
                                                    'TLG_CS_DEBITNOTE_M_PK ', 
                                                    'TCS_ITEM_PK',
                                                    'QTY',
                                                    'UOM',
                                                    'SERVICE_TYPE',
                                                    'U_PRICE',
                                                    'AMT',
                                                    'VAT_RATE',
                                                    'VAT_AMT',
                                                    'ADJ_ITEM_YN',
                                                    'DESCRIPTION']" 
                                    @row-updated="On_CalGridSerItem" 
                                    select_mode="Multiple"
                                    @cellDblClick="openDialog"
                                    @selection-changed="selectionChanged"
                                      />

  
                    </v-tab-item>
              </v-tabs-items>
            </div>
          </div>
           </v-form>
        </v-card>
      </v-col>
    </v-row>
      <v-dialog v-model="dlg_item" max-width="1400">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("get_item") }}</span>
                <v-spacer></v-spacer>
                <v-icon dark @click="dlg_item = false">mdi-close-thick</v-icon>
            </v-card-title>
            <v-card-actions>
                <v-container fluid class="pt-2">
                    <v-row no-gutters>
                        <v-col cols="3">
                            <BaseSelect :label="$t('item_group')" v-model="sel_item_group" :lstData="cbo_item_group" item-text="CODEDESC" item-value="CODEKEY" :text_all="$t('select_all')" />
                        </v-col>
                        <v-col cols="3">
                            <v-text-field :label="$t('item_code_name')" v-model="txt_item" clearable dense hide-details />
                        </v-col>
                        <v-col cols="2">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH_ITEM')" />
                        </v-col>
                        <v-spacer></v-spacer>
                        <v-col cols="2">
                            {{item_rows}}
                        </v-col>
                        <v-col cols="2">
                            <BaseButton icon_type="set" :btn_text="$t('select')" @onclick="On_Click('SET_ITEM_SERVICE')" />
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="12">
                            <DataGridView ref="gridItem" 
                                    :header="[  {  dataField: 'ITEM_CODE',   caption: this.$t('service_code') , allowEditing: false ,  width:60},
                                                {  dataField: 'SERVICE_NAME',   caption: this.$t('service_name') , allowEditing: false,  width:200 },
                                                {  dataField: 'SERVICE_LNAME',  caption: this.$t('service_lname') , allowEditing: false, width:200, fixed:true },
                                                {  dataField: 'SERVICE_TYPE',   caption: this.$t('service_type') , allowEditing: false },
                                                {  dataField: 'STANDARD_PRICE', caption: this.$t('standard_price') , allowEditing: false,formatFloat:'0', }, 
                                                {  dataField: 'OT_RATE', caption: this.$t('ot_rate') , allowEditing: false }, 
                                                {  dataField: 'UOM', caption: this.$t('uom') , allowEditing: false }, 
                                                {  dataField: 'UOM_VN', caption: this.$t('uom_vn') , allowEditing: false }, 
                                                {  dataField: 'AUTO_CAL_YN', caption: this.$t('auto_cal_yn') , allowEditing: false }, 
                                                {  dataField: 'CALCULATED_', caption: this.$t('calculated_') , allowEditing: false },
                                                {  dataField: 'SCOPE_OF_WORK', caption: this.$t('scope_of_work') , allowEditing: false },
                                                {  dataField: 'VN_SCOPE_OF_WORK', caption: this.$t('vn_scope_of_work') , allowEditing: false },
                                                {  dataField: 'VALID_FROM', caption: this.$t('valid_from') , allowEditing: false },
                                                {  dataField: 'VALID_TO', caption: this.$t('valid_to') , allowEditing: false },
                                                 ]" 
                                     sel_procedure="CW_SEL_CS50040_SERVICE_NOCACHE" 
                                    :filter_paras="[this.sel_item_group, this.txt_item]" 
                                    :per_height="100" @is_process="isProcessing=$event" 
                                    @onSelectionChanged="On_CountItem" select_mode="Multiple" />
                        </v-col>
                    </v-row>
                   
                </v-container>
              
            </v-card-actions>
       
        </v-card>
         
    </v-dialog>
      <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
      <alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
    import DynamicDialog        from "@/components/dialog/DynamicDialog";
    import AlertDialog          from "@/components/dialog/AlertDialog";  
    import DatePicker           from '@/components/control/DatePicker';
    //import PartnerDialog        from "@/components/dialog/PartnerDialog";
    import PartnerDialog from '@/components/dialog/CWPartnerDialog'; 
    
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
                fromDate: '',
                toDate: '',
                Settlement_cycle:'',
                Slip_no:'',
                sel_item_group: "",
                cbo_item_group: [],
                txt_item: "",
                item_rows: "",
                cbo_service_type: [],
                cbo_storage_type:[],
                cbo_ccy: [],
                cbo_vat_rate: [],
                DESCRIPTION:'',
                cbo_uom: [],
                dlg_item: false,
                cbo_status: [],
                lstSTATUS:'',
                sel_status: "",
                mstData: {
                            company: '',
                            bizCenter: '',
                            consignor: '',
                            closingDate: '',
                            make_time: '',
                            make_by: '',
                            status: '',
                            stock_fromDate: '',
                            stock_toDate: '',
                            settle_month:'',
                            TCO_BUSPARTNER_PK:'',
                            TLG_CS_DEBITNOTE_M_PK:'',
                          },
                tab: null,
                pop_tab_idx         : 0,
                f_lag0              : true,
                f_lag1              : true,
                f_lag2              : true,
                f_lag3              : true,
                f_lag4              : true,
                btn_sasve_m: false,
                btn_load: false,
                btn_release: false,
                btn_load_one: false,
                btn_release_one: false,
                btn_confirm: false,
                btn_cancel: false,
                btn_print: false,
                btn_print_p: false,
                btn_print_pdf: false,
                btn_new_detail: false,
                btn_save_detail: false,
                btn_delete_detail: false,
                btn_new_cycle: true,
                dlg_comm_policy: false,
         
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
             async "this.selectedCompany"(val) 
              {
                  if (val) {
                    
                      this.getCommonCode("CCY");
                      this.getCommonCode("VAT_RATE");
                      this.getCommonCode("SERVICE_TYPE");
                      this.getCommonCode("STORAGE_TYPE");
                    
                  }
              },
              //------------------------------
              pop_tab_idx(val)
              {
                 setTimeout(() => {
                   
                switch(val)
                {
                    case 0:
                       
                            this.$refs.dataGridSummary.loadData(); 
                        
                    break;
                    case 1:
                        
                        
                            this.$refs.dataGridStockDetail.loadData(); 
                        
                            
                    break;
                    case 2:
                         
                            this.$refs.dataGridServiceItemDetail.loadData(); 
                        
                    break;
                    case 3:
                       
                            this.$refs.gridAdjust.loadData(); 
                          
                    break;
                   
                    
                }   
                }, 500); 
             } ,
             //-------end pop_tab_idx------------ 
          },
        /*############### computed ######################*/
          computed:
          {  
                user() { return this.$store.getters["auth/user"] },
                limitHeight()  { return (this.windowHeight -370)},   
                scroll_height(){ return (this.windowHeight /2)+20} ,
                limitHeightp() { return (this.windowHeight -400)},  
                limitHeight3() { return (this.windowHeight -650)}, 
                                
                limitHeightLeft() 
                {
                    if(this.$vuetify.breakpoint.lgAndUp) 
                    { 
                      return (this.formContainerHeight - $("#leftSearchPanel").height()) - 50
                    } else if(this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) 
                    { 
                      return ((this.formContainerHeight * 0.5) - $("#leftSearchPanel").height()) - 50
                    } else 
                    {
                      return;
                    }
                },

                limitHeightRight() 
                {
                    if(this.$vuetify.breakpoint.lgAndUp) 
                    { 
                      return this.formContainerHeight - 10
                    } else if(this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) 
                    { 
                      return (this.formContainerHeight * 0.5) - 10
                    } else { return; }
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
                    let lstCommoncode = await this._getCommonCode2( ['CS0027'],  this.user.TCO_COMPANY_PK  );
                    this.cbo_status= lstCommoncode[0];
                },
                //-------------------------------------------------------------------
                async getCommonCode(obj) {
                      var Param = [];
                      switch (obj) {
                          
                          case "CCY":
                              this.Param = "ACAB0110";
                              break;
                          case "VAT_RATE":
                              this.Param = "ACCR0110";
                              break;
                          case "SERVICE_TYPE":
                              this.Param = "CS0018";
                              break;
                          case "STORAGE_TYPE":
                              this.Param = "CS0019";
                              break;    

                      }
                      const result = await this._getCommonCode(this.Param, this.selectedCompany);
                      if (result.length > 0) {
                        switch (obj) {
                            
                            case "CCY":
                                this.cbo_ccy = result;
                                break;
                            case "VAT_RATE":
                                this.cbo_vat_rate = result;
                                break;
                          case "SERVICE_TYPE":
                                this.cbo_service_type = result;
                                break;
                            case "STORAGE_TYPE":
                                this.cbo_storage_type = result;
                                break;    
                                

                        }
                    }
                },
                //------------------------------------------------------------------
                On_CountItem() 
                {
                    this.item_rows = (this.$refs.gridItem.getSelectRowsData().length) + "  " + this.$t("row(s)");
                },
                //------------------------------------------------------------------
                selectionChanged(data) 
                {
                    
                    this.cellDblClickgrdDetail = row;
                    this.selectedItemAcc = {...data};  
                    this.selectedItemKeys = data.selectedRowKeys;
                    if(data.selectedRowKeys.length > 0)
                    {
                        this.focusedRowKeyMaster = this.selectedItemKeys[0].PK;
                    }  
                },
                //-------------------------------------------------------------------
                async On_Savem() {
                    const dso = {
                        type: 'process',
                        selpro: 'CW_SEL_CS50040_15_NOCACHE',
                        updpro: 'CW_UPD_CS50040_16',
                        para: [this.SETTLE_DD_M_PK,this.DESCRIPTION]
                    }
                   // console.log(dso);
                    const result = await this._dsoCall(dso, 'update', true);      
                    this.$refs.dataGridLeft.loadData();    
                   // console.log(result);             
                },
                //-------------------------------------------------------------------
                async openDialog(row) 
                {
                    this.cellDblClickgrdDetail = row;
                   /* if (row.column.dataField === "ST_ITEM_NM") 
                    {
                        //this.$refs.itemInfoDialog.dialogIsShow = true; 
                        this.listData = await this._callProcedure("lg_sel_itemgroup_list", [ this.selectedCompany,]);
                        this.dialogTitle = this.$t("item_code");
                        this.listLabel = this.$t("item_group");
                        this.codeLabel = this.$t("item_code");
                        this.nameLabel = this.$t("item_name");
                        this.dynamicHeader = this.BuildDynamicHeader("TLG_IT_ITEM");
                        this.procedure = "CW_sel_CS20020_STITEM2_NOCACHE";
                        this.moreParas = null;
                        this.autoSearch = true;
                        this.multiSelectMode = false;
                        this.$refs.refDynamicDialog.dialogIsShow = true;
                        this.selectedAccount = { ...row };
                      
                    }*/
                }, 
                //------------------------------------------------------------------
                 On_CalGridSerItem(e) {

                    e.data.AMT = Number(e.data.QTY) * Number(e.data.U_PRICE);
                  //  e.data.VAT_AMOUNT = Number(e.data.AMOUNT) * Number(e.data.VAT_RATE) / 100;
                 //   e.data.TOTAL_AMT = Number(e.data.AMOUNT) * Number(e.data.VAT_AMOUNT);
                },
                //------------------------------------------------------------------
                On_SetItemService() {
                    var objData = this.$refs.gridItem.getSelectRowsData();
                    var objServiceItem = this.$refs.gridAdjust.getDataSource();

                    objData.forEach((item) => {
                        var p_status = "I";
                        objServiceItem.forEach((row) => {
                            if (item.ITEM_CODE == row.ITEM_CODE ) {
                                p_status = "U";
                            }
                        });
                        if (p_status == 'I') {

                            let insertRow = {};
                            insertRow.PK = "";
                            insertRow.TLG_CS_DEBITNOTE_M_PK = this.SETTLE_DD_M_PK;
                            insertRow.TCS_ITEM_PK = item.TCS_ITEM_PK;
                            insertRow.QTY = "1";
                            insertRow.UOM = item.UOM;
                            insertRow.SERVICE_TYPE = item.SERVICE_TYPE;
                            insertRow.U_PRICE =  item.STANDARD_PRICE;
                            insertRow.AMT = item.STANDARD_PRICE;
                            insertRow.VAT_RATE = "";
                            insertRow.VAT_AMT = "";                       
                            insertRow.ADJ_ITEM_YN = "Y";      
                            insertRow.DESCRIPTION = "";
                            this.$refs.gridAdjust.addRowStruct(insertRow);
                        }
                    });
                    this.dlg_item = false;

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
                        case "RELOAD": 
                            if (!this.$refs.entryForm.validate()) {
                              return this.showNotification(
                                "warning",
                                this.$t("please_input_closing_date", "common"),
                                ""
                              );
                            }
                           this.OnReload('Reload');
                           this.$refs.dataGridLeft.loadData();
                        break;
                        case "RELOAD_ONE": 
                            if (this.mstData.stock_fromDate == '' || this.mstData.stock_fromDate == null) {
                                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_stock_fromDate");
                                return false;
                            }
                            if (this.mstData.stock_toDate == '') {
                                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_stock_toDate");
                                return false;
                            }
                            if (this.mstData.closingDate == '') {
                                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_closingDate");
                                return false;
                            }
                             if (this.mstData.TCO_BUSPARTNER_PK == '') {
                                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_SELECT_CONSIGNOR");
                                return false;
                            }
                           this.OnLoadOne('Reload_one');
                           this.$refs.dataGridLeft.loadData();
                        break;
                         case "RELEASE_ONE": 
                           this.OnReleaseOne('Release');
                           this.$refs.dataGridLeft.loadData();
                        break;
                        case "RELEASE": 
                           this.OnRelease('Release');
                           this.$refs.dataGridLeft.loadData();
                        break;
                        case "CONFIRM": 
                           this.OnConfirm('CONFIRM');
                           this.$refs.dataGridLeft.loadData();
                           //this.onPosMess() ;
                        break;
                        
                        case "CANCEL": 
                           this.OnCancel('CANCEL');
                           this.$refs.dataGridLeft.loadData();
                        break;
                        case "PRINT": 
                            var obj = this.$refs.dataGridLeft.getSelectRowsData(); 
                            if (obj.length == 0) 
                            {
                              this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
                              return;
                            }
                            this.onReport(this.$refs.dataGridLeft.getSelectRowsData()[0].PK,this.$refs.dataGridLeft.getSelectRowsData()[0].TCO_COMPANY_PK);
                        break;               
                        case "PDF": 
                            var obj = this.$refs.dataGridLeft.getSelectRowsData(); 
                            if (obj.length == 0) 
                            {
                              this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
                              return;
                            }
                            this.onReportPDF(this.$refs.dataGridLeft.getSelectRowsData()[0].PK,this.$refs.dataGridLeft.getSelectRowsData()[0].TCO_COMPANY_PK);
                        break;
                        case "NEW_SERVICE":
                          this.dlg_item = true;
                        break;
                        case "SEARCH_ITEM":
                            this.$refs.gridItem.loadData();
                            break;
                        case "SET_ITEM_SERVICE":
                            this.On_SetItemService();
                            break;
                        case "SAVE_SERVICE":
                            this.$refs.gridAdjust.saveData();

                            var total_net = 0;
                            var total_vat = 0;
                            var objServiceItem = this.$refs.gridAdjust.getDataSource();
                            /*objServiceItem.forEach((row) => {
                                total_net = total_net + Number(row.AMOUNT);
                                total_vat = total_vat + Number(row.VAT_AMOUNT);
                            });
                            this.POP_DATA.TOTAL_NET_AMT = this._formatNumber(total_net, 2);
                            this.POP_DATA.TOTAL_VAT_AMT = this._formatNumber(total_vat, 2);*/
                            break;
                        case "DELETE_SERVICE":
                            this.$refs.gridAdjust.deleteRows();
                        break;
                        case "SAVE_M":                          
                            this.On_Savem();
                        break;
                    }
                }, 
               
                //----------------------------------------------
                onCellClickGrdSearch(_event)
                {
                    this.SETTLE_DD_M_PK = _event.data.PK;
                    this.mstData.consignor = _event.data.PARTNER_NAME;
                    this.mstData.closingDate = _event.data.TR_DATE ;
                    this.mstData.make_time = _event.data.MAKE_TIME ;
                    this.mstData.make_by = _event.data.MAKE_BY ;
                    this.mstData.status = _event.data.STATUS ;
                    this.mstData.stock_fromDate = _event.data.DATE_FROM ;
                    this.mstData.stock_toDate = _event.data.DATE_TO ;
                    this.mstData.settle_month = _event.data.YYYYMM ;
                    this.mstData.TCO_BUSPARTNER_PK= _event.data.TCO_BUSPARTNER_PK ;
                    this.mstData.TLG_CS_DEBITNOTE_M_PK= _event.data.TLG_CS_DEBITNOTE_M_PK ;
                    this.DESCRIPTION= _event.data.DESCRIPTION ;
                    this.Slip_no= _event.data.SLIP_NO ;
                    this.Settlement_cycle = _event.data.SCYCLE ;
                    this.selectedCompany_2 =  _event.data.TCO_COMPANY_PK; 
                    this.selectedBiz_2 =  _event.data.TCO_BUSPLACE_PK; 
                                      
                    this.f_lag0   =  true;       
                    this.f_lag1   =  true;          
                    this.f_lag2   =  true;          
                    this.f_lag3   =  true;          
                    this.$refs.dataGridSummary.loadData();
                    this.$refs.dataGridStockDetail.loadData();
                    this.$refs.dataGridServiceItemDetail.loadData();
                    this.$refs.gridAdjust.loadData();
                    this.On_SetButton() ;
                }, 

                async OnReload(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50040_LOAD", 
                        para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.mstData.stock_fromDate, this.mstData.stock_toDate,this.mstData.closingDate,this.mstData.DESCRIPTION] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                   
                },
                //-----------------------------------------
                 async OnLoadOne(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50110_LOAD_ONE", 
                        para: ["INSERT" ,this.selectedCompany_2, this.selectedBiz_2, this.mstData.stock_fromDate, this.mstData.stock_toDate,this.mstData.closingDate,this.mstData.DESCRIPTION, this.mstData.TCO_BUSPARTNER_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                   
                },
                //-----------------------------------------
                async OnReleaseOne(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50040_RELEASE_ONE", 
                        para: ["DELETE" ,this.selectedCompany_2, this.selectedBiz_2, this.mstData.stock_fromDate, this.mstData.stock_toDate,  this.mstData.settle_month,this.mstData.TCO_BUSPARTNER_PK, this.mstData.TLG_CS_DEBITNOTE_M_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                   
                },
                //-----------------------------------------
                async OnRelease(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50040_RELEASE", 
                        para: ["DELETE" ,this.selectedCompany_2, this.selectedBiz_2, this.mstData.stock_fromDate, this.mstData.stock_toDate,  this.mstData.settle_month,this.mstData.TCO_BUSPARTNER_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                   
                },
                async OnConfirm(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50040_CONFIRM", 
                        para: ["CONFIRM" ,this.selectedCompany_2
                                         , this.selectedBiz_2
                                         , this.mstData.stock_fromDate
                                         , this.mstData.stock_toDate
                                         , this.mstData.settle_month
                                         , this.SETTLE_DD_M_PK 
                                         ,this.mstData.TCO_BUSPARTNER_PK] 
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                   
                },
                async onPosMess() 
                {
                    let res = await this.$axios.$post("dso/pushmobilemsg", {
                          proc: "lg_wms_sel_notice_log",
                          para: [this.mstData.TCO_BUSPARTNER_PK],
                        });
                 
                },
                async OnCancel(obj)
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50040_CANCEL", 
                         para: ["DELETE" ,
                               this.selectedCompany_2, 
                               this.selectedBiz_2, 
                               this.mstData.stock_fromDate, 
                               this.mstData.stock_toDate,  
                               this.mstData.settle_month,
                               this.SETTLE_DD_M_PK,
                               this.mstData.TCO_BUSPARTNER_PK]
                    };  
                    const result = await this._dsoCall(dso, "process", false);   
                    var color_msg = result[0].STATUS == 'E'? "warning":"success";
                    this.showNotification(  color_msg,  this.$t(result[0].ERROR_ID) +": "+ result[0].ERROR_NAME, "", 5000 ); 
                   
                },
                async GetStatus()
                {
                    const dso = 
                    { 
                        type: "process",  
                        updpro: "CW_PRO_CS50030_9_D_STATUS", 
                        para: [this.selectedCompany_2, this.selectedBiz_2, this.mstData.closingDate] 
                    };  
                    const result = await this._dsoCall(dso, "process", false); 
                    this.mstData.status = result[0].DAY_STATUS ;
                    this.On_SetButton() ;
                },
                //-----------------------------------------------------------------
                On_SetButton() 
                {
                 
                   switch (this.mstData.status) 
                   {
                      case "Unconfirm":
                          this.btn_load     = false;
                          this.btn_confirm  = false;
                          this.btn_load_one     = false;
                          this.btn_release_one  = false;
                          this.btn_release  = false;
                          this.btn_cancel   = true;
                          this.btn_new_detail = false;
                          this.btn_save_detail = false ;
                          this.btn_delete_detail = false ;
                          this.btn_sasve_m = false ;
                          
                      break;  
                      case "Confirm":
                         this.btn_load     = true;
                         this.btn_confirm  = true;
                         this.btn_release  = true;
                         this.btn_load_one     = true;
                         this.btn_release_one  = true;
                         this.btn_cancel   = false;
                         this.btn_new_detail = true;
                         this.btn_save_detail = true ;
                         this.btn_delete_detail = true ;
                         this.btn_sasve_m = true ;
                      break;    
                   }
                } ,
                /* REPORT EXCEL*/
                async onReport(PK,TCO_COMPANY_PK) 
                {
                   var param =  [{ P_RPT_ID: "rptCS50110", 
                                    P_RPT_URL: "report/CS/50", 
                                    P_RPT_FILE: "rpt_CS50110_Billing",
                                    P_M_PK: PK,
                                    P_COMPANY: TCO_COMPANY_PK,
                                    P_FILE_TYPE:".xlsx"}];

                    var file_nm = "rpt_CS50110_Billing_"+this.user.USER_ID+".xlsx";
                    var url_path = "/report/"+  "rptCS50110" + "/" + "rpt_CS50110_Billing"; 
                    try 
                    {  
                        
                        const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                     //  console.log(result);
                       this._ExcelSaveAs(result, file_nm); 
                    }  
                    catch (e) 
                    { 
                        this.showNotification("danger", e.message, "", 4000);
                    }
               },
                /* End report */

                /* REPORT PDF*/
                async onReportPDF(PK,TCO_COMPANY_PK) 
                {
                    var param =  [{ P_RPT_ID: "rptCS50040", 
                                    P_RPT_URL: "report/CS/50", 
                                    P_RPT_FILE: "rpt_CS50040_Billing",
                                    P_M_PK: PK,
                                    P_COMPANY: TCO_COMPANY_PK,
                                    P_FILE_TYPE:".pdf"}];

                    var file_nm = "rpt_CS50040_Billing_"+this.user.USER_ID+".pdf";
                    var url_path = "/report/"+  "rptCS50040" + "/" + "rpt_CS50040_Billing"; 
                    try 
                    {  
                        const result = await this.$axios.$get(url_path, { responseType : "blob", params: {para: param}});  
                        this._ExcelSaveAs(result, file_nm); 
                    }  
                    catch (e) 
                    { 
                        this.showNotification("danger", e.message, "", 4000);
                    }
               },
                /* End PDF */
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
                    this.mstData.TCO_BUSPARTNER_PK = item.PK;
                    this.mstData.consignor = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
                  }       
                }
             },

            onClearData(obj)
            {    
              switch (obj){
                case 'CUSTOMER01':
                  this.mstData.consignor = "";
                  this.mstData.TCO_BUSPARTNER_PK = "";        
                break;
            }  
       
    }, 
                
                
          }                         
};
/*==================================================================== END export default  ========================================================================================*/ 
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
 
