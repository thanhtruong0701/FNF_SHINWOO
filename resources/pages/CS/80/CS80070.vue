<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <BaseTabs>
    <BaseTab :name="$t('tab_summary')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="3" class="pt-2">
                          <v-text-field
                            v-model="modelSearch1.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                        </v-col>      
                        
                        <v-col md="1" class="pt-2">
                          <BaseSelect
                            :label="$t('partner_type')"
                            v-model="modelSearch1.P_PARTNER_TYPE"
                            :lstData="dataList.lstPartnerType"
                            item-text="NAME"
                            item-value="CODE"
                            :readonly="_hasValue(modelSearch1.P_CONSIGNOR_PK)"
                          />            
                        </v-col>
                                                                        
                        <v-col md="4" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch1')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport1" />
                            <BaseButton icon_type="print" :btn_text="$t('print_excel')" :disabled="isProcessing"  @onclick="onReport1_1" />
                            <BaseButton icon_type="process" :btn_text="$t('process_data')" :disabled="isProcessing" @onclick="onClickButton('btnProcess')"/>
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                       
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch1.P_ITEM_SEARCH"
                            :label="$t('Item')"                                            
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch1')" 
                            >
                           </v-text-field>
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch1.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch1.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch1.P_STOCK_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch1.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col> 
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_SHOW_TYPE"
                              :label="$t('show_data_type')"
                              :items="dataList.lstShowType1"
                              item-value="PK"
                              item-text="TEXT"                              
                              dense
                              
                              hide-details
                          />
                        </v-col>    
                        <v-col md="4" class="pt-0">
                         
                        </v-col>                                                                                                          
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS80070V2_1_NOCACHE"
                    upd_procedure=""
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared"
                   
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_SHOW_TYPE,
                          this.modelSearch1.P_PARTNER_TYPE                                                  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers1"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('tab_daily')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch2.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch2.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER02')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER02')" />
                            </template>
                           </v-text-field>
                        </v-col>   
                                                                  
                        <v-col md="4" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch2')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onReport2" />
                            <BaseButton icon_type="print" :btn_text="$t('print_excel')" :disabled="isProcessing"  @onclick="onReport2_1" />
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                       
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch2.P_ITEM_SEARCH"
                            :label="$t('Item')"                                            
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch2')" 
                            >
                           </v-text-field>
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch2.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch2.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch2.P_STOCK_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch2.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>   
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch2.P_SHOW_TYPE"
                              :label="$t('show_data_type')"
                              :items="dataList.lstShowType2"
                              item-value="PK"
                              item-text="TEXT"                              
                              dense
                              
                              hide-details
                          />
                        </v-col>    
                        <v-col md="4" class="pt-0">
                         
                        </v-col>                                                                                                          
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail02"                   
                    sel_procedure="CW_SEL_CS80070V2_2_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared2"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_ITEM_SEARCH,
                          this.modelSearch2.P_SHOW_TYPE
                                                  
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="headers2"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('tab_compare')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch3.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch3.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER03')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER03')" />
                            </template>
                           </v-text-field>
                        </v-col>   
                                                                  
                        <v-col md="4" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch3')"/>                           
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                       
                        
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch3.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch3.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch3.P_STOCK_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch3.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>   
                        <v-col md="8" class="pt-0">
                         
                        </v-col>                                                                                                          
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail03"                   
                    sel_procedure="CW_SEL_CS80070V2_3_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch3.P_CONSIGNOR,
                          this.modelSearch3.P_CONSIGNOR_PK,
                          this.modelSearch3.P_STOCK_DATE_FROM,
                          this.modelSearch3.P_STOCK_DATE_TO,
                          this.modelSearch3.P_ITEM_SEARCH,
                                                  
                      ]"                   
                  :header="[  
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_id'), allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                    {dataField: 'DAILY_DATE',caption: this.$t('order_date'), allowEditing: false, dataType: 'date' }, 
                    {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false},  
                    {dataField: 'ERROR_LOG',caption: this.$t('error_log'), allowEditing: false }                  
                  ]"                       
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('tab_location_addition')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch4.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch4.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER04')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER04')" />
                            </template>
                           </v-text-field>
                        </v-col>   
                                                                  
                        <v-col md="4" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch4')"/>                           
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                       
                        
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch4.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch4.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch4.P_STOCK_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch4.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>   
                        <v-col md="8" class="pt-0">
                         
                        </v-col>                                                                                                          
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail04"                   
                    sel_procedure="CW_SEL_CS80070V2_4_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch4.P_CONSIGNOR,
                          this.modelSearch4.P_CONSIGNOR_PK,
                          this.modelSearch4.P_STOCK_DATE_FROM,
                          this.modelSearch4.P_STOCK_DATE_TO,
                          this.modelSearch4.P_ITEM_SEARCH,
                                                  
                      ]"                   
                  :header="[  
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_id'), allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
                    {dataField: 'DAILY_DATE',caption: this.$t('order_date'), allowEditing: false, dataType: 'date' }, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false},  
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false},  
                    {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false}, 
                    {dataField: 'IN_QTY',caption: this.$t('in_qty'), allowEditing: false},  
                    {dataField: 'IN_LOCATION',caption: this.$t('in_location'), allowEditing: false},  
                    {dataField: 'MIN_RO_NO',caption: this.$t('min_ro_no'), allowEditing: false},  
                    {dataField: 'MAX_RO_NO',caption: this.$t('max_ro_no'), allowEditing: false},  
                    {dataField: 'OUT_QTY',caption: this.$t('out_qty'), allowEditing: false},  
                    {dataField: 'OUT_LOCATION',caption: this.$t('out_location'), allowEditing: false},  
                    {dataField: 'MIN_DO_NO',caption: this.$t('min_do_no'), allowEditing: false},  
                    {dataField: 'MAX_DO_NO',caption: this.$t('max_do_no'), allowEditing: false},      
                    {dataField: 'END_QTY',caption: this.$t('end_qty'), allowEditing: false},  
                    {dataField: 'END_LOCATION',caption: this.$t('end_location'), allowEditing: false},         
                  ]"                       
                  />
                </v-col>
              </v-row>
    </BaseTab>

    <BaseTab :name="$t('tab_check_auto_location')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-2">
                          <v-text-field
                            v-model="modelSearch5.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            :readonly="_hasValue(modelSearch5.P_CONSIGNOR_PK)"
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER02')" />           
                                <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER02')" />
                            </template>
                           </v-text-field>
                        </v-col>   
                                                                  
                        <v-col md="4" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch5')"/>                           
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>
                    <v-row class="pt-1" align="center" justify="space-between" >                       
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch5.P_ITEM_SEARCH"
                            :label="$t('Item')"                                            
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch5')" 
                            >
                           </v-text-field>
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch5.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch5.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                              <date-picker
                                      :inputValue="modelSearch5.P_STOCK_DATE_TO"
                                      :label="$t('stock_date_to')"
                                      @returnValue="modelSearch5.P_STOCK_DATE_TO = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>  
                         <v-col md="2"  class="pt-0">  
                          <BaseSelect :label="$t('storage_type')" v-model="modelSearch5.P_STORAGE_TYPE" :lstData="dataList.lstStorageType" item-text="TEXT" item-value="PK" readonly />
                        </v-col> 
                        <v-col md="4" class="pt-0">
                         
                        </v-col>                                                                                                          
                    </v-row>                                
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail05"                   
                    sel_procedure="CW_SEL_CS80070V2_5_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared2"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch5.P_CONSIGNOR,
                          this.modelSearch5.P_CONSIGNOR_PK,
                          this.modelSearch5.P_STOCK_DATE_FROM,
                          this.modelSearch5.P_STOCK_DATE_TO,
                          this.modelSearch5.P_ITEM_SEARCH,
                          this.modelSearch5.P_STORAGE_TYPE,                        
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[
                    {dataField: 'CONSIGNOR_NAME',caption: $t('consignor'), allowEditing: false}, 
                    {dataField: 'DAILY_DATE',caption: $t('daily_date'), allowEditing: false}, 
                    {dataField: 'ITEM_CODE',caption: $t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: $t('item_code'), allowEditing: false}, 
                    {dataField: 'LOCATION_ID',caption: $t('loacation_id') , allowEditing: false },     
                    {dataField: 'WEIGHT_UNIT',caption: $t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },           
                    {
                      caption: $t('begin'),
                      alignment: 'center',
                      columns: [                        
                        {dataField: 'BEGIN_QTY',caption: $t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BEGIN_TOTAL_WEIGHT',caption: $t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'BEGIN_PALLET_QTY',caption: $t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 },     
                        {dataField: 'BEGIN_PLT_COUNT',caption: $t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }      
                      ],
                    },
                    {
                      caption: $t('in'),
                      alignment: 'center',
                      columns: [                      
                        {dataField: 'IN_QTY',caption: $t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_TOTAL_WEIGHT',caption: $t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'IN_PALLET_QTY',caption: $t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 },   
                        {dataField: 'IN_PLT_COUNT',caption: $t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }            
                      ],
                    },
                    {
                      caption: $t('out'),
                      alignment: 'center',
                      columns: [                    
                        {dataField: 'OUT_QTY',caption: $t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'OUT_TOTAL_WEIGHT',caption: $t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                        {dataField: 'OUT_PALLET_QTY',caption: $t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 } ,
                        {dataField: 'OUT_PLT_COUNT',caption: $t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }                  
                      ],
                    },
                    {
                      caption: $t('end'),
                      alignment: 'center',
                      columns: [                       
                        {dataField: 'END_QTY',caption: $t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'END_TOTAL_WEIGHT',caption: $t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'END_PALLET_QTY',caption: $t('loc_count'), allowEditing: false, formatFloat: 0, width: 70 },
                         {dataField: 'END_PLT_COUNT',caption: $t('pallet_count'), allowEditing: false, formatFloat: 0, width: 70 }           
                      ],
                    },
                    {dataField: 'OUT_DEVIDE_YN',caption: $t('out_devide_yn'), allowEditing: false, width: 100},
                    {dataField: 'IN_ADD_YN',caption: $t('in_add_yn'), allowEditing: false, width: 100}
                                                                                
                  ]"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
    <BaseTab :name="$t('tab_do_date_check')">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">                 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                    <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TCO_COMPANY_PK"
                              :label="$t('company')"
                              :items="dataList.lstCompany1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstCompany1')"
                              dense
                              
                              hide-details
                          />
                        </v-col>
                        <v-col md="4" class="pt-2">
                          <v-select
                              v-model="modelSearch1.P_TAC_ABPL_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              @change="onChangeField('lstBizCenter1')"
                              dense
                              hide-details
                          />
                        </v-col>
                       <v-col md="2"  class="pt-2">
                              <date-picker
                                      :inputValue="modelSearch6.P_STOCK_DATE_FROM"
                                      :label="$t('stock_date_from')"
                                      @returnValue="modelSearch6.P_STOCK_DATE_FROM = $event"      
                                      placeholder=" "
                              ></date-picker>                                               
                        </v-col>    
                                                                  
                        <v-col md="4" class="pt-2" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch6')"/>                           
                          </v-row>                                         
                        </v-col>                                          
                    </v-row>                            
                  </v-card>
                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail06"                   
                    sel_procedure="CW_SEL_CS80070V2_6_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                    @onRowPrepared="onRowPrepared2"
                    @cellDblClick="onCellDbClick"
                    :filter_paras="[
                          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch6.P_STOCK_DATE_FROM,                      
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[
                    {dataField: 'PARTNER_ID',caption: $t('consignor_id'), allowEditing: false}, 
                    {dataField: 'PARTNER_NAME',caption: $t('consignor_name'), allowEditing: false}, 
                    {dataField: 'MOV_SLIP_NO',caption: $t('mov_slip_no'), allowEditing: false}, 
                    {dataField: 'MOV_DATE',caption: $t('mov_date'), allowEditing: false, dataType: 'date' }, 
                    {dataField: 'DIVIDE_NO',caption: $t('divide_no'), allowEditing: false}, 
                    {dataField: 'DEVIDE_DATE',caption: $t('divide_date'), allowEditing: false, dataType: 'date' },
                    {dataField: 'MOV_SLIP_NO_L2',caption: $t('move_slip_no_l2'), allowEditing: false}, 
                    {dataField: 'DO_NO',caption: $t('do_no'), allowEditing: false}, 
                    {dataField: 'DO_DATE',caption: $t('do_date'), allowEditing: false, dataType: 'date' },
                    {dataField: 'ITEM_CODE',caption: $t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: $t('item_code'), allowEditing: false}, 
                    {dataField: 'PALLET_NO',caption: $t('pallet_no') , allowEditing: false }                                       
                  ]"                        
                  />
                </v-col>
              </v-row>
    </BaseTab>
  </BaseTabs>  
       
    <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
     <viewdetaildialog ref="refViewDetail01Dialog"/>
  </v-container>
</template>

<script>

import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';

import viewdetaildialog from  '@/pages/CS/80/CS80070_POP01';


export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    PartnerDialog,
    viewdetaildialog
  },
  data: () => ({
    
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstStorage1: [],  
      selectList:[],
      selectedDatas:[],
      lstShowType1: [],
      lstShowType2: [],
      lstStorageType: [],
      lstPartnerType: [],
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows1: 0, 
      
    modelSearch1:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",
      P_SHOW_TYPE: "",
      P_PARTNER_TYPE: ""      
    },
    modelSearch2:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "", 
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",     
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",   
       P_SHOW_TYPE: ""  
    },
    modelSearch3:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "", 
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",     
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",    
    },
    modelSearch4:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "", 
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",     
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "",    
    },
    modelSearch5:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "", 
      P_CONSIGNOR: "",
      P_CONSIGNOR_PK: "",
      P_ITEM_SEARCH: "",     
      P_STOCK_DATE_FROM: "",
      P_STOCK_DATE_TO: "", 
      P_STORAGE_TYPE: "AUTO"   ,
    },
     modelSearch6:{
      P_TCO_COMPANY_PK: "",
      P_TAC_ABPL_PK: "",   
      P_STOCK_DATE_FROM: ""
    },
  
    objClick: "",
   
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    this.dataList.lstShowType1 = [{PK: "1", TEXT: this.$t("all_detail")}, {PK: "2", TEXT: this.$t("Consignor_Category") }, {PK: "3", TEXT: this.$t("Consignor") }]; 
    this.dataList.lstShowType2 = [{PK: "1", TEXT: this.$t("all_detail")}, {PK: "2", TEXT: this.$t("category") }, {PK: "3", TEXT: this.$t("Consignor") }]; 
    this.modelSearch1.P_SHOW_TYPE = "1";
    this.modelSearch2.P_SHOW_TYPE = "1";
    this.dataList.lstStorageType = [{PK: "", TEXT: this.$t('all')},{PK: "MAN", TEXT: this.$t('manual')}, {PK: "AUTO", TEXT: this.$t('auto')}];

    this.getPartnerTypeList();
  },

 

  watch: {   
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 280;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    headers1() {
      return [  
                   
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name') , allowEditing: false },     
                    {dataField: 'WEIGHT_UNIT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },           
                    {
                      caption: this.$t("begin"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BEGIN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'BEGIN_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }      
                      ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'IN_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'OUT_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                        {dataField: 'OUT_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("end"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'END_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'END_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'END_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }         
                      ],
                    }              
                                                                                
                  ];
    },
    headers2() {
      return [  
                    {dataField: 'DAILY_DATE',caption: this.$t('daily_date'), allowEditing: false}, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code_detail'), allowEditing: false}, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name_detail') , allowEditing: false },     
                    {dataField: 'WEIGHT_UNIT',caption: this.$t('w/cnt'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },           
                    {
                      caption: this.$t("begin"),
                      alignment: "center",
                      columns: [                        
                        {dataField: 'BEGIN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'BEGIN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'BEGIN_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }      
                      ],
                    },
                    {
                      caption: this.$t("in"),
                      alignment: "center",
                      columns: [                      
                        {dataField: 'IN_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'IN_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'IN_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("out"),
                      alignment: "center",
                      columns: [                    
                        {dataField: 'OUT_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'OUT_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                        {dataField: 'OUT_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }        
                      ],
                    },
                    {
                      caption: this.$t("end"),
                      alignment: "center",
                      columns: [                       
                        {dataField: 'END_QTY',caption: this.$t('ctn'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                        {dataField: 'END_TOTAL_WEIGHT',caption: this.$t('qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                        {dataField: 'END_PALLET_QTY',caption: this.$t('plts'), allowEditing: false, formatFloat: 0 }         
                      ],
                    },
                    {dataField: 'OUT_DEVIDE_YN',caption: this.$t('out_devide_yn'), allowEditing: false},
                    {dataField: 'IN_ADD_YN',caption: this.$t('in_add_yn'), allowEditing: false},                    
                                                                                
                  ];
    },
  },
  methods: {

     async getPartnerTypeList() {
      this.dataList.lstPartnerType = await this._getCommonCodePar('CODC0010', '1');
      this.dataList.lstPartnerType.unshift({CODE: '', NAME: this.$t('all')});
    },

    onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        if (!this._hasValue(_event.data.TLG_IT_ITEM_PK))
        {
          return;
        }
        // switch (_event.column.dataField) {
        // case "END_QTY":  
        // case "END_TOTAL_WEIGHT": 
        // case "END_PALLET_QTY":  
            //this.$refs.refFreeItem2Dialog.dataGrid1 = [];
            //this.$refs.refFreeItem2Dialog.dataGrid2 = [];
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TCO_COMPANY_PK = this.modelSearch1.TCO_COMPANY_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_TAC_ABPL_PK = this.modelSearch1.P_TAC_ABPL_PK;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_CONSIGNOR_PK = this.modelSearch1.P_CONSIGNOR_PK ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_ITEM_PK = _event.data.TLG_IT_ITEM_PK  ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_ITEM_SEARCH = _event.data.ITEM_CODE + ' - ' +  _event.data.ITEM_NAME  ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_DATE1 = _event.data.DAILY_DATE ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_STOCK_DATE_FROM = _event.data.DAILY_DATE2 ;
            this.$refs.refViewDetail01Dialog.modelSearch1.P_STOCK_DATE_TO = _event.data.DAILY_DATE2 ;
           
            //this.$refs.refFreeItem2Dialog.gw_ItemGrp_PK.value = "HANDLING";            
            this.$refs.refViewDetail01Dialog.dialogIsShow = true;
        //   break;
       
        // }                 
    }, 

    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ORDERS === 0  && e.data.ISTOTAL === 0 )
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599"; // "#FFFF00";// "#0DEBF4";
        }
        else if(e.data.ISTOTAL === 0 && e.data.ORDERS ===1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }
      
        else if(e.data.ISTOTAL === 1 && e.data.ORDERS === 4) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";// "#C0F40D";
        }
      }
    },
    onRowPrepared2(e) {  
       if(e.rowType === "data") {
       if(e.data.ISTOTAL === 1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }     
      }         
    },

    onAfterLoad()
    {
     
    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;    
      }
    },
    async onProcess() {
      const dso = {
        type: "process",
        updpro: "CW_DAILY_JOB",
        para: null,
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
       this.showNotification("success","Information",this.$t("success"));   
      }
    },
    onClickButton(obj) {
      switch (obj) {
         case "btnProcess":         
          this.onProcess();        
          break;   
        case "btnSearch1":
          // if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
          // {
          //   this.showNotification(
          //         "danger",
          //         this.$t("please_select_one_consignor"),
          //         "",
          //         4000
          //       );
          //   return;
          // }
          this.$refs.grdDetail01.loadData();        
          break;    
        case "btnSearch2":
          if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK) && this.modelSearch2.P_SHOW_TYPE != '3' )
          {
            this.showNotification(
                  "danger",
                  this.$t("please_select_one_consignor"),
                  "",
                  4000
                );
            return;
          }
          this.$refs.grdDetail02.loadData();        
          break;      
        case "btnSearch3":
          // if (!this._hasValue(this.modelSearch3.P_CONSIGNOR_PK))
          // {
          //   this.showNotification(
          //         "danger",
          //         this.$t("please_select_one_consignor"),
          //         "",
          //         4000
          //       );
          //   return;
          // }
          this.$refs.grdDetail03.loadData();        
          break; 
        case "btnSearch4":
          this.$refs.grdDetail04.loadData();        
          break; 
        case "btnSearch5":
          this.$refs.grdDetail05.loadData();        
          break;                                                              
        case "btnSearch6":
          this.$refs.grdDetail06.loadData();        
          break;          
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          } 
          
          break;        
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch1.P_TCO_COMPANY_PK
          ]);
          break; 
        case "lstBizCenter1":
          this.LG_GET_STORAGE_COMM2([
            this.modelSearch1.P_TCO_COMPANY_PK, this.modelSearch1.P_TAC_ABPL_PK
          ]);
          break;          
      }
    },

  /*NOTE: */
   
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch1.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch1.P_TAC_ABPL_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      this.onChangeField("lstBizCenter1");
    },
     /*NOTE: */
    async LG_GET_STORAGE_COMM2(_param) {
      const dso = {
        type: "list",
        selpro: "LG_GET_STORAGE_COMM2",
        para: _param,
      };
      this.dataList.lstStorage1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstStorage1.unshift({ PK: "", TEXT: "All" });
      if (this.dataList.lstStorage1.length > 0) {
        this.modelSearch1.P_TLG_IN_STORAGE_PK = this.dataList.lstStorage1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      // let lstCommoncode = await this._getCommonCode2( ['CODC0010','LGCM0210','CS0002','CS0001','CS0004','CS0005' ],  this.user.TCO_COMPANY_PK  );
      // this.dataList.lstPartnerType01 = lstCommoncode[0];     
      // this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });          
    },
    /*NOTE: */
    onPopup(obj){    
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01': 
        case 'CUSTOMER02': 
        case 'CUSTOMER03': 
        case 'CUSTOMER04':        
          this.$refs.delitoDialog.dialogIsShow = true;
          break;      
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {

          this.modelSearch1.P_CONSIGNOR_PK = item.PK;
          this.modelSearch1.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;    
          this.modelSearch1.P_PARTNER_TYPE = item.PARTNER_TYPE;                                 
        }      
        else if (this.objClick == 'CUSTOMER02')
        {
          this.modelSearch2.P_CONSIGNOR_PK = item.PK;
          this.modelSearch2.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }  
        else if (this.objClick == 'CUSTOMER03')
        {
          this.modelSearch3.P_CONSIGNOR_PK = item.PK;
          this.modelSearch3.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }  
        else if (this.objClick == 'CUSTOMER04')
        {
          this.modelSearch4.P_CONSIGNOR_PK = item.PK;
          this.modelSearch4.P_CONSIGNOR = item.PARTNER_ID+" - "+item.PARTNER_NAME;                           
        }       
      }
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelSearch1.P_CONSIGNOR = "";
          this.modelSearch1.P_CONSIGNOR_PK = "";        
        break;
        case 'CUSTOMER02':
          this.modelSearch2.P_CONSIGNOR = "";
          this.modelSearch2.P_CONSIGNOR_PK = "";        
        break;
         case 'CUSTOMER03':
          this.modelSearch3.P_CONSIGNOR = "";
          this.modelSearch3.P_CONSIGNOR_PK = "";        
        break;
         case 'CUSTOMER04':
          this.modelSearch4.P_CONSIGNOR = "";
          this.modelSearch4.P_CONSIGNOR_PK = "";        
        break;
      }  
       
    },

    async onReport1_1() {
       if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
       {
        //  this.showNotification(
        //       "danger",
        //       this.$t("please_select_one_consignor"),
        //       "",
        //       4000
        //     );
        //  return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_SHOW_TYPE,
                          this.modelSearch1.P_PARTNER_TYPE
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "xlsx";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_01.xlsx"; 
            report_name = "rpt_CS80070_01." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
                  { range: "A4:O7", proc: "CW_RPT_CS80070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4,  }, fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } } 
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },
     async onReport1() {
       if (!this._hasValue(this.modelSearch1.P_CONSIGNOR_PK))
       {
        //  this.showNotification(
        //       "danger",
        //       this.$t("please_select_one_consignor"),
        //       "",
        //       4000
        //     );
        //  return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch1.P_CONSIGNOR,
                          this.modelSearch1.P_CONSIGNOR_PK,
                          this.modelSearch1.P_STOCK_DATE_FROM,
                          this.modelSearch1.P_STOCK_DATE_TO,
                          this.modelSearch1.P_ITEM_SEARCH,
                          this.modelSearch1.P_SHOW_TYPE,
                          this.modelSearch1.P_PARTNER_TYPE
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_01.xlsx"; 
            report_name = "rpt_CS80070_01." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
                  { range: "A4:A7", proc: "CW_RPT_CS80070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4, }, fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } } 
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },


     async onReport2() {
       if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK))
       {
         this.showNotification(
              "danger",
              this.$t("please_select_one_consignor"),
              "",
              4000
            );
         return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_ITEM_SEARCH
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "pdf";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_02.xlsx"; 
            report_name = "rpt_CS80070_02." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
                  { range: "A4:O7", proc: "CW_RPT_CS80070V2_02_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_02_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4,}, fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } } 
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },
      async onReport2_1() {
       if (!this._hasValue(this.modelSearch2.P_CONSIGNOR_PK))
       {
         this.showNotification(
              "danger",
              this.$t("please_select_one_consignor"),
              "",
              4000
            );
         return;
       }
        let p_param = [
          this.modelSearch1.P_TCO_COMPANY_PK,
                          this.modelSearch1.P_TAC_ABPL_PK,                      
                          this.modelSearch2.P_CONSIGNOR,
                          this.modelSearch2.P_CONSIGNOR_PK,
                          this.modelSearch2.P_STOCK_DATE_FROM,
                          this.modelSearch2.P_STOCK_DATE_TO,
                          this.modelSearch2.P_ITEM_SEARCH
        ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";
        let report_name_ext = "xlsx";                  
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/80/rpt_CS80070_02.xlsx"; 
            report_name = "rpt_CS80070_02." + report_name_ext; 
            excel = [
              //sheet1 
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:O3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelSearch1.P_TAC_ABPL_PK]  },//header
                  { range: "A4:O7", proc: "CW_RPT_CS80070V2_02_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 10, proc: "CW_RPT_CS80070v2_02_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"], subStyle: { font : {   bold: true, name: 'Arial', family: 4, }, fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor : { argb: 'FFE599'},
                                        bgColor : { argb: 'FFE599'}
                                      } } 
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
