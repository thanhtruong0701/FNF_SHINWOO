<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">
        <v-col md="2" class="pt-0">
          <BaseSelect
            :label="$t('company')"
            v-model="common.lstCompany"
            :lstData="dataList.lstCompany1"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>               
        <v-col md="3" class="pt-0">
          <BaseInput
              v-model="common.txtCustomerName"
              :label="$t('customer')"
              readonly
            >
            <template v-slot:append>
              <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
              <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
            </template>
          </BaseInput>  
        </v-col>  
        <v-col md="3" class="pt-0">
          <BaseInput
              v-model="common.txtItemName"
              :label="$t('item')"
              readonly
            >
            <template v-slot:append>
              <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('ITEM1')" />           
              <BaseButton icon_type="find" onlyIcon @onclick="onPopup('ITEM1')" />
            </template>
          </BaseInput>      
        </v-col>    
            
        <v-col md="2" class="pt-0">
          <BaseSelect
            :label="$t('data_type')"
            v-model="common.lstDataType"
            :lstData="dataList.lstDataType"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>   
        <v-col md="2" class="pt-0">                   
          <BaseSelect
            :label="$t('order_type')"
            v-model="common.lstOrderType2"
            :lstData="dataList.lstOrderType2"
            item-text="TEXT"
            item-value="PK"                   
          />         
        </v-col>          
      </v-row>
    </v-card>    
    
    <BaseTabs>
      <BaseTab :name="$t('tab_yearly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtYearFrom" year default :label="$t('year_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtYearTo" year default :label="$t('year_to')"></BaseDatePicker> 
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="this.disSearch01!=0" @onclick="OnSearch(1)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">                
              </v-col>
              <v-col cols="5" class="pt-0">                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{this.grd1Header}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="grdHeight11" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_9020OTM210_01_1" 
                    :filter_paras="[
                                  execkey01,
                                  dtYearFrom,
                                  dtYearTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstDataType,
                                  common.lstOrderType2,
                                  common.lstCompany
                                  ]"  
                    @setDataSource="onAfterLoad('11')" 
                    @onRowPrepared = "onRowPreparedGrid11"             
                    />                     
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('production_quantity_fg')}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail12" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight12" 
                  :header="dataList.headerGrid11" 
                  sel_procedure="LG_SEL_9020OTM210_01_2" 
                  :filter_paras="[
                            execkey01,
                            dtYearFrom,
                            dtYearTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"                        
                 @onRowPrepared = "onRowPreparedGrid12"
                 @setDataSource="onAfterLoad('12')"
                  />                     
              </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('productivity')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail13" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight13" 
                  :header="dataList.headerGrid12" 
                  sel_procedure="LG_SEL_9020OTM210_01_3" 
                  :filter_paras="[
                            execkey01,
                            dtYearFrom,
                            dtYearTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid13"
                  @setDataSource="onAfterLoad('13')"
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_rate')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail14" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight14" 
                  :header="dataList.headerGrid12" 
                  sel_procedure="LG_SEL_9020OTM210_01_4" 
                  :filter_paras="[
                            execkey01,
                            dtYearFrom,
                            dtYearTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid14"
                  @setDataSource="onAfterLoad('14')"
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_qty')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail15" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight14" 
                  :header="dataList.headerGrid12" 
                  sel_procedure="LG_SEL_9020OTM210_01_5" 
                  :filter_paras="[
                            execkey01,
                            dtYearFrom,
                            dtYearTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid15"
                  />                     
              </v-col>
            </v-row>
                
      </BaseTab>
      <BaseTab :name="$t('tab_monthly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtMFrom" month default :label="$t('month_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtMTo" month default :label="$t('month_to')"></BaseDatePicker> 
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="this.disSearch02!=0" @onclick="OnSearch(2)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">                
              </v-col>
              <v-col cols="5" class="pt-0">                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{this.grd1Header}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="grdHeight21" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_9020OTM210_02_1" 
                    :filter_paras="[
                                  execkey02,
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstDataType,
                                  common.lstOrderType2,
                                  common.lstCompany
                                  ]"  
                    @setDataSource="onAfterLoad('21')" 
                    @onRowPrepared = "onRowPreparedGrid21"             
                    />                     
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('production_quantity_fg')}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail22" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight22" 
                  :header="dataList.headerGrid21" 
                  sel_procedure="LG_SEL_9020OTM210_02_2" 
                  :filter_paras="[
                            execkey02,
                            dtMFrom,
                            dtMTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"                        
                 @onRowPrepared = "onRowPreparedGrid22"
                 @setDataSource="onAfterLoad('22')"
                  />                     
              </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('productivity')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail23" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight23" 
                  :header="dataList.headerGrid22" 
                  sel_procedure="LG_SEL_9020OTM210_02_3" 
                  :filter_paras="[
                            execkey02,
                            dtMFrom,
                            dtMTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid23"
                  @setDataSource="onAfterLoad('23')"
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_rate')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail24" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight24" 
                  :header="dataList.headerGrid22" 
                  sel_procedure="LG_SEL_9020OTM210_02_4" 
                  :filter_paras="[
                            execkey02,
                            dtMFrom,
                            dtMTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid24"
                  @setDataSource="onAfterLoad('24')"
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_qty')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail25" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight24" 
                  :header="dataList.headerGrid22" 
                  sel_procedure="LG_SEL_9020OTM210_02_5" 
                  :filter_paras="[
                            execkey02,
                            dtMFrom,
                            dtMTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid25"
                  />                     
              </v-col>
            </v-row>
                
      </BaseTab>
      <BaseTab :name="$t('tab_weekly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('from_week')"
                  v-model="dtWFrom"
                  :lstData="dataList.lstWeek01"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col>             
              <v-col cols="1" class="pt-0">              
                <BaseDatePicker v-model="dtYFrom" year default :label="$t('from_year')"></BaseDatePicker>                                       
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('to_week')"
                  v-model="dtWTo"
                  :lstData="dataList.lstWeek02"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col> 
              <v-col cols="1" class="pt-0">
                <BaseDatePicker v-model="dtYTo" year default :label="$t('to_year')"></BaseDatePicker>
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="this.disSearch03!=0" @onclick="OnSearch(3)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">
               
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{this.grd1Header}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail31" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="grdHeight31" 
                    :header="dataList.headerGrid31" 
                    sel_procedure="LG_SEL_9020OTM210_03_1" 
                    :filter_paras="[
                                  execkey03,
                                  dtWFrom,
                                  dtYFrom,
                                  dtWTo,
                                  dtYTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstDataType,
                                  common.lstOrderType2,
                                  common.lstCompany
                                  ]"  
                    @setDataSource="onAfterLoad('31')" 
                    @onRowPrepared = "onRowPreparedGrid31"             
                    />                     
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('production_quantity_fg')}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail32" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight32" 
                  :header="dataList.headerGrid31" 
                  sel_procedure="LG_SEL_9020OTM210_03_2" 
                  :filter_paras="[
                            execkey03,
                            dtWFrom,
                            dtYFrom,
                            dtWTo,
                            dtYTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"                        
                 @onRowPrepared = "onRowPreparedGrid32"
                 @setDataSource="onAfterLoad('32')"
                  />                     
              </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('productivity')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail33" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight33" 
                  :header="dataList.headerGrid32" 
                  sel_procedure="LG_SEL_9020OTM210_03_3" 
                  :filter_paras="[
                            execkey03,
                            dtWFrom,
                            dtYFrom,
                            dtWTo,
                            dtYTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid33"
                  @setDataSource="onAfterLoad('33')"
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_rate')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail34" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight34" 
                  :header="dataList.headerGrid32" 
                  sel_procedure="LG_SEL_9020OTM210_03_4" 
                  :filter_paras="[
                            execkey03,
                            dtWFrom,
                            dtYFrom,
                            dtWTo,
                            dtYTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid34"
                  @setDataSource="onAfterLoad('34')"
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_qty')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail35" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight34" 
                  :header="dataList.headerGrid32" 
                  sel_procedure="LG_SEL_9020OTM210_03_5" 
                  :filter_paras="[
                            execkey03,
                            dtWFrom,
                            dtYFrom,
                            dtWTo,
                            dtYTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid35"
                  />                     
              </v-col>
            </v-row>
                
      </BaseTab>
      <BaseTab :name="$t('tab_daily')">
            <v-row align="center" justify="space-between" class="pt-1">
               <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtDateFrom" start :label="$t('date_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtDateTo" default :label="$t('date_to')"></BaseDatePicker> 
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="this.disSearch04!=0" @onclick="OnSearch(4)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">               
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{this.grd1Header}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail41" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="grdHeight41" 
                    :header="dataList.headerGrid41" 
                    sel_procedure="LG_SEL_9020OTM210_04_1" 
                    :filter_paras="[
                            execkey04,
                            dtDateFrom,
                            dtDateTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                  ]"  
                    @setDataSource="onAfterLoad('41')" 
                    @onRowPrepared = "onRowPreparedGrid41"             
                    />                     
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('production_quantity_fg')}}</b> </i>                                          
                </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0" v-show="this.isShowGrd02">
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail42" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight42" 
                  :header="dataList.headerGrid41" 
                  sel_procedure="LG_SEL_9020OTM210_04_2" 
                  :filter_paras="[
                            execkey04,
                            dtDateFrom,
                            dtDateTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"                        
                 @onRowPrepared = "onRowPreparedGrid42"
                  @setDataSource="onAfterLoad('42')" 
                  />                     
              </v-col>             
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('productivity')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail43" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight43" 
                  :header="dataList.headerGrid42" 
                  sel_procedure="LG_SEL_9020OTM210_04_3" 
                  :filter_paras="[
                            execkey04,
                            dtDateFrom,
                            dtDateTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid43"
                  @setDataSource="onAfterLoad('43')" 
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_rate')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail44" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight44" 
                  :header="dataList.headerGrid42" 
                  sel_procedure="LG_SEL_9020OTM210_04_4" 
                  :filter_paras="[
                            execkey04,
                            dtDateFrom,
                            dtDateTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid44"
                   @setDataSource="onAfterLoad('44')" 
                  />                     
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pl-5 pt-0">              
                  <i> <b>{{$t('defect_qty')}}</b> </i>                                          
                </v-col>             
            </v-row>   
            <v-row align="center" justify="space-between" class="pt-0">              
              <v-col cols="12" class="pt-0">
                <DataGridView ref="grdDetail45" 
                  column-resizing-mode="widget" 
                  :auto_load="false" select_mode="MultipleHideBox" 
                  :max_height="grdHeight44" 
                  :header="dataList.headerGrid42" 
                  sel_procedure="LG_SEL_9020OTM210_04_5" 
                  :filter_paras="[
                            execkey04,
                            dtDateFrom,
                            dtDateTo,
                            common.txtCustomerPK,
                            common.txtItemPK,                                  
                            common.lstDataType,
                            common.lstOrderType2,
                            common.lstCompany
                                ]"  
                  @onRowPrepared = "onRowPreparedGrid45"
                  />                     
              </v-col>
            </v-row>
                
      </BaseTab>
    </BaseTabs>            
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="refCustomer" @callBackData="callBackPartner" />
    <itemdialog ref="refItemDialog" @callBackData="callBackItem" />
  </v-container>
</template>

<script>

import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/OTMPartnerDialog_v2';
import itemdialog from '@/pages/90/20/9020OTM070_POP_ITEM';
export default {
  layout: "default",
  middleware: "user",
  
  components: {
    ConfirmDialog,
    AlertDialog,
    'partner-dialog' : PartnerDialog,
    itemdialog
  },
  data: () => ({
    width11: 6,
    width12: 6,
    width21: 6,
    width22: 6,
    width31: 6,
    width32: 6,
    isBegin: 1,
    dtYearFrom: "",
    dtYearTo: "",
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom:"",
    dtDateTo:"",
    dtYFrom:"",
    dtYTo:"",
    dtWFrom:"",
    dtWTo:"",
    dataList: {
      headerGrid01: [],
      headerGrid02: [],            

      headerGrid11: [],
      headerGrid12: [],           
      headerGrid21: [],
      headerGrid22: [],
      headerGrid31: [],
      headerGrid32: [],

      headerGrid41: [],      
      headerGrid42: [],
      lstCompany1: [], 
      lstWeek01: [],   
      lstWeek02: [],  
      lstWeekDF: [],     
      lstDataType: [{PK: '1', TEXT: 'Item'}, {PK: '2', TEXT: 'Process'}] , 
      lstLine: [],
      lstOrderType2:[{PK: 'IN', TEXT: 'Internal'}, {PK: 'TR', TEXT: 'Tryout'}, {PK: '', TEXT: 'Select All'}]
    },
    isShowMess: "N",
    selectedTab: "1",
    common: {    
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstCompany: "",   
      txtCustomerPK: "" ,
      txtCustomerName: "",
      txtItemPK: "",
      txtItemName: "",
      lstOrderType2: "IN",
      lstDataType: "1"      ,
      lstLine: ""
    },
    grdHeight11: 80,
    grdHeight12: 80,
    grdHeight13: 80,
    grdHeight14: 80,

    grdHeight21: 80,
    grdHeight22: 80,
    grdHeight23: 80,
    grdHeight24: 80,

    grdHeight31: 80,
    grdHeight32: 80,
    grdHeight33: 80,
    grdHeight34: 80,

    grdHeight41: 80,
    grdHeight42: 80,
    grdHeight43: 80,
    grdHeight44: 80,
    
    lstHeader01:[],
    lstHeader02:[],

    execkey01: "",
    execkey02: "",
    execkey03: "",
    execkey04: "",

    rowsCount11: 0,
    rowsCount12: 0,
    rowsCount13: 0,
    rowsCount14: 0,

    rowsCount21: 0,
    rowsCount22: 0,
    rowsCount23: 0,
    rowsCount24: 0,

    rowsCount31: 0,
    rowsCount32: 0,
    rowsCount33: 0,
    rowsCount34: 0,

    rowsCount41: 0,
    rowsCount42: 0,
    rowsCount43: 0,
    rowsCount44: 0,

    disSearch01: 0,
    disSearch02: 0,
    disSearch03: 0,
    disSearch04: 0,
    objClick: "",

    grd1Header: "",    
    TypeHeader: "",
    isShowGrd02: "",
    rowHeight00: 28,
    grdHeight00: 30,
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */
   this.onChangeType();
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   this.initView();
   this.getWeekDF();
    
  },

 watch: {      
    dtYFrom(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListFrom();
      }
    },
    dtYTo(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListTo();
      }
    },  
    "common.lstDataType"(val)
    {
      this.onChangeType();
    }
   },
 
  mounted() {
    /*TODO: */
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01" ;
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
  },
  methods: {
    OnSearch(obj) {  
        if (obj == 1)
        {
          this.disSearch01 = 1;          
        }          
        else if (obj == 2)
        {
          this.disSearch02 = 1;          
        }          
        else if (obj == 3)
        {
          this.disSearch03 = 1;          
        }          
        else if (obj == 4)
        {
          this.disSearch04 = 1;          
        }          
        this.getHeader01(obj);
        this.getHeader02(obj);
        this.onProcessData(obj); 
        
    },
    limitHeight01(obj) {
      switch (obj)
      {
        case "11":
            this.grdHeight11 = this.grdHeight00 +  this.rowsCount11 * this.rowHeight00;  
          break;
        case "12":
            this.grdHeight12 = this.grdHeight00 +  this.rowsCount12 * this.rowHeight00;
          break;
        case "13":
            this.grdHeight13 = this.grdHeight00 +  this.rowsCount13 * this.rowHeight00;  
          break; 
        case "14":
            this.grdHeight14 = this.grdHeight00 +  this.rowsCount14 * this.rowHeight00; 
          break;  
        case "21":
            this.grdHeight21 = this.grdHeight00 +  this.rowsCount21 * this.rowHeight00; 
          break;
        case "22":
            this.grdHeight22 = this.grdHeight00 +  this.rowsCount22 * this.rowHeight00; 
          break;
        case "23":
            this.grdHeight23 = this.grdHeight00 +  this.rowsCount23 * this.rowHeight00;
          break; 
        case "24":
            this.grdHeight24 = this.grdHeight00 +  this.rowsCount24 * this.rowHeight00; 
          break; 
        case "31":
            this.grdHeight31 = this.grdHeight00 +  this.rowsCount31 * this.rowHeight00;  
          break;
        case "32":
            this.grdHeight32 = this.grdHeight00 +  this.rowsCount32 * this.rowHeight00;
          break;
        case "33":
            this.grdHeight33 = this.grdHeight00 +  this.rowsCount33 * this.rowHeight00;
          break; 
        case "34":
            this.grdHeight34 = this.grdHeight00 +  this.rowsCount34 * this.rowHeight00;
          break; 
        case "41":
            this.grdHeight41 = this.grdHeight00 +  this.rowsCount41 * this.rowHeight00;
          break;
        case "42":
            this.grdHeight42 = this.grdHeight00 +  this.rowsCount42 * this.rowHeight00;
          break;
        case "43":
            this.grdHeight43 = this.grdHeight00 +  this.rowsCount43 * this.rowHeight00;
          break; 
        case "44":
            this.grdHeight44 = this.grdHeight00 +  this.rowsCount44 * this.rowHeight00;
          break;          
      }

    },
    onRowPreparedGrid11(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid12(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid13(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid14(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid15(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid21(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid22(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid23(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid24(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid25(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid31(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid32(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid33(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid34(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid35(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid41(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid42(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid43(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid44(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid45(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";       
        }       
      }  
    },
    onAfterLoad(obj)
    {
       switch(obj)
       {
         case "11":
           this.rowsCount11 = this.$refs.grdDetail11.getDataSource().length;                   
           this.disSearch01 = 0;
         break; 
         case "12":
           this.rowsCount12 = this.$refs.grdDetail12.getDataSource().length;                              
         break;
         case "13":
           this.rowsCount13 = this.$refs.grdDetail13.getDataSource().length;                              
         break;
         case "14":
           this.rowsCount14 = this.$refs.grdDetail14.getDataSource().length;                   
         break;  
         case "21":
           this.rowsCount21 = this.$refs.grdDetail21.getDataSource().length;        
           this.disSearch02 = 0;
         break;  
         case "22":
           this.rowsCount22 = this.$refs.grdDetail22.getDataSource().length;                              
         break;
         case "23":
           this.rowsCount23 = this.$refs.grdDetail23.getDataSource().length;                              
         break;
         case "24":
           this.rowsCount24 = this.$refs.grdDetail24.getDataSource().length;                   
         break;   
         case "31":
           this.rowsCount31 = this.$refs.grdDetail31.getDataSource().length;        
           this.disSearch03 = 0;
         break;   
         case "32":
           this.rowsCount32 = this.$refs.grdDetail32.getDataSource().length;                              
         break;
         case "33":
           this.rowsCount33 = this.$refs.grdDetail33.getDataSource().length;                              
         break;
         case "34":
           this.rowsCount34 = this.$refs.grdDetail34.getDataSource().length;                   
         break;  
         case "41":
           this.rowsCount41 = this.$refs.grdDetail41.getDataSource().length;        
           this.disSearch04 = 0;
         break;    
         case "42":
           this.rowsCount42 = this.$refs.grdDetail42.getDataSource().length;                              
         break;
         case "43":
           this.rowsCount43 = this.$refs.grdDetail43.getDataSource().length;                              
         break;
         case "44":
           this.rowsCount44 = this.$refs.grdDetail44.getDataSource().length;                   
         break;    
       }
       this.limitHeight01(obj);
    },

    onChangeType()
    {
      if (this.common.lstDataType === "1" )
      {
        this.grd1Header = this.$t('good_quantity_casting');
        this.TypeHeader = this.$t('item');
        this.isShowGrd02 = true;
      }
      else
      {
        this.grd1Header = this.$t('good_quantity_by_process');
        this.TypeHeader = this.$t('process');
        this.isShowGrd02 = false;
      }

    },
    tabchanged1(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail22.reFresh();
           break;
         case 1:
            this.$refs.grdDetail23.reFresh();
           break;  
       }
    },

    onPopup(obj)
    {             
        if (obj == "ITEM1")
        {
          this.$refs.refItemDialog.multiSelectMode = true;  
          //this.$refs.refItemDialog.txtCompanyPK = this.common.lstCompany ;
          this.$refs.refItemDialog.dialogIsShow = true;
        }
        if (obj == "CUSTOMER01")
        {
          this.$refs.refCustomer.dialogIsShow = true;
        }
     
    },
    onClearData(obj)
    {             
        if (obj == "ITEM1")
        {
          this.common.txtItemPK = '';
          this.common.txtItemName = '';
        }
        if (obj == "CUSTOMER01")
        {
          this.common.txtCustomerPK = '';
          this.common.txtCustomerName = '';
        }     
    },
    callBackItem(item){
      if(item){  

                this.common.txtItemPK = item[0].PK;               
                this.common.txtItemName = item[0].ITEM_CODE; 
                for( var i=1; i < item.length; i++)	  
                {
                    this.common.txtItemPK = this.common.txtItemPK + "," + item[i].PK; 
                    this.common.txtItemName = this.common.txtItemName + "," + item[i].ITEM_CODE;  	
                }
                                
                this.common.txtCustomerPK   = "";
                this.common.txtCustomerName = "";   
      }
    },
    callBackPartner(item){
      if(item){  
        this.common.txtCustomerPK = item.PK;
        this.common.txtCustomerName = item.PARTNER_ID+" - "+item.PARTNER_NAME;
      }
    },
    
    processHeader1(id) {      
                 this.dataList.headerGrid01 = 
                  [{
                      dataField: "SEQ",
                      caption: this.$t("no"),
                      allowEditing: false,                  
                      width: 30
                  },                    
                  {
                      dataField: "WP_NAME",
                      caption: this.TypeHeader,
                      allowEditing: false,
                      width: 200             
                  }                 
                ];
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 85;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(3, '0');                    
                    fieldCaption = this.lstHeader01[0][fieldName];    

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              this.dataList.headerGrid01.push({dataField: "ZZZZ", caption: "-", allowEditing: false});                                          
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid11 = [...this.dataList.headerGrid01];                 
                  this.$refs.grdDetail11.reRender();  
                  this.$refs.grdDetail12.reRender();  
                break;
                case 2:
                  this.dataList.headerGrid21 = [...this.dataList.headerGrid01];                 
                  this.$refs.grdDetail21.reRender();  
                  this.$refs.grdDetail22.reRender(); 
                break;
                case 3:
                  this.dataList.headerGrid31 = [...this.dataList.headerGrid01];                 
                  this.$refs.grdDetail31.reRender();  
                  this.$refs.grdDetail32.reRender(); 
                break;
                case 4:
                  this.dataList.headerGrid41 = [...this.dataList.headerGrid01];                 
                  this.$refs.grdDetail41.reRender();  
                  this.$refs.grdDetail42.reRender(); 
                break;
              }
              // this.onProcessData(id); 
              
      },   
    processHeader2(id) {      
                 this.dataList.headerGrid02 = 
                  [{
                      dataField: "SEQ",
                      caption: this.$t("no"),
                      allowEditing: false,                  
                      width: 30
                  },                    
                  {
                      dataField: "WP_NAME",
                      caption: this.TypeHeader,
                      allowEditing: false,
                      width: 200             
                  }                  
                ];
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 85;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(3, '0');                    
                    fieldCaption = this.lstHeader02[0][fieldName];    

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid02.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              this.dataList.headerGrid02.push({dataField: "ZZZZ", caption: "-", allowEditing: false});                                          
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid12 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail13.reRender();  
                  this.$refs.grdDetail14.reRender();  
                  this.$refs.grdDetail15.reRender();  
                break;
                case 2:
                  this.dataList.headerGrid22 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail23.reRender();  
                  this.$refs.grdDetail24.reRender();  
                  this.$refs.grdDetail25.reRender();  
                break;
                case 3:
                  this.dataList.headerGrid32 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail33.reRender();  
                  this.$refs.grdDetail34.reRender();  
                  this.$refs.grdDetail35.reRender();  
                break;
                case 4:
                  this.dataList.headerGrid42 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail43.reRender();  
                  this.$refs.grdDetail44.reRender();  
                  this.$refs.grdDetail45.reRender();  
                break;
              }
              // this.onProcessData(id); 
              
      },   
    pushColumn(fieldName, fieldCaption,fieldWidth, isNumber) {
                let col;
                if (isNumber === 0)
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth,               
                    };
                }
                else
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth, 
                        dataType: 'number',
                        formatFloat: isNumber,                     
                    }; 
                }
                return col;
            },   
    initView() {
                this.dataList.headerGrid01 = 
                [{
                     dataField: "SEQ",
                    caption: this.$t("no"),
                    allowEditing: false,                  
                    width: 30
                 },                    
                 {
                    dataField: "WP_NAME",
                    caption: this.TypeHeader,
                    allowEditing: false,
                    width: 200             
                 },
                 {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
               ];
               this.dataList.headerGrid11 = [...this.dataList.headerGrid01];               
               this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid31 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid41 = [...this.dataList.headerGrid01];
               
               this.dataList.headerGrid12 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid22 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid32 = [...this.dataList.headerGrid01];
               this.dataList.headerGrid42 = [...this.dataList.headerGrid01];
            },


    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstCompany1.unshift({PK: "", TEXT: ""});
      this.common.lstCompany = "";
      // if (this.dataList.lstCompany1.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */
    async GSF20_LG_SEL_WORK_PROCESS_01() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
        para: null,
      };
      this.dataList.lstDataType = await this._dsoCall(dso, "select", false);
      this.dataList.lstDataType.unshift({PK: "", TEXT: ""});
      this.common.lstDataType = "";
      
    },
    
    async getWeekListFrom() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYFrom],
      };
      this.dataList.lstWeek01 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek01.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWFrom =  this.dataList.lstWeekDF[0]["W_FROM"];   
          this.getWeekListTo();      
        }
        else
        {
          this.dtWFrom = this.dataList.lstWeek01[0]["PK"]; 
        }                   
      }     
    },
    async getWeekListTo() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYTo],
      };
      this.dataList.lstWeek02 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek02.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWTo = this.dataList.lstWeekDF[0]["W_TO"];  
          this.isBegin = 0; 
        }
        else
        {
          this.dtWTo = this.dataList.lstWeek02[0]["PK"]; 
        }
      }     
    },
    async getWeekDF() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9020OTM210_00_1",
        para: [''],
      };
      this.dataList.lstWeekDF = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeekDF.length > 0) {
          this.dtYFrom = this.dataList.lstWeekDF[0]["Y_FROM"];
          this.dtYTo = this.dataList.lstWeekDF[0]["Y_TO"];
           this.getWeekListFrom();           
      }     
    },
    async onProcessData(obj) {  
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_01_2",
          para: [this.dtYearFrom,
                 this.dtYearTo,
                 this.common.txtCustomerPK,
                 this.common.txtItemPK,                                  
                 this.common.lstDataType,
                 this.common.lstOrderType2,
                 this.common.lstCompany
                ]
        };
        let result01 = await this._dsoCall(dso, "process", false);     
        if (result01.length > 0)
        {
          this.execkey01 = result01[0].EXECKEY;
          this.$refs.grdDetail11.loadData();
          this.$refs.grdDetail12.loadData();
          this.$refs.grdDetail13.loadData();
          this.$refs.grdDetail14.loadData();
          this.$refs.grdDetail15.loadData();
        }
      }    
      else if (obj === 2) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_02_2",
          para: [this.dtMFrom,
                 this.dtMTo,
                 this.common.txtCustomerPK,
                 this.common.txtItemPK,                                  
                 this.common.lstDataType,
                 this.common.lstOrderType2,
                 this.common.lstCompany
                ]
        };
        let result02 = await this._dsoCall(dso, "process", false);     
        if (result02.length > 0)
        {
          this.execkey02 = result02[0].EXECKEY;
          this.$refs.grdDetail21.loadData();
          this.$refs.grdDetail22.loadData();
          this.$refs.grdDetail23.loadData();
          this.$refs.grdDetail24.loadData();
          this.$refs.grdDetail25.loadData();
        }
      }
      else if (obj === 3) 
      {
        const dso3 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_03_2",
          para: [
                 this.dtWFrom,
                 this.dtYFrom,
                 this.dtWTo,
                 this.dtYTo,
                 this.common.txtCustomerPK,
                 this.common.txtItemPK,                                  
                 this.common.lstDataType,
                 this.common.lstOrderType2,
                 this.common.lstCompany
          ]
        };
        let result03 = await this._dsoCall(dso3, "process", false);     
        if (result03.length > 0)
        {
          this.execkey03 = result03[0].EXECKEY;
          this.$refs.grdDetail31.loadData();
          this.$refs.grdDetail32.loadData();
          this.$refs.grdDetail33.loadData();
          this.$refs.grdDetail34.loadData();
          this.$refs.grdDetail35.loadData();
        }
      }
      else if (obj === 4) 
      {
        const dso4 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_04_2",
          para: [
                 this.dtDateFrom,
                 this.dtDateTo,
                 this.common.txtCustomerPK,
                 this.common.txtItemPK,                                  
                 this.common.lstDataType,
                 this.common.lstOrderType2,
                 this.common.lstCompany
          ]
        };
        let result04 = await this._dsoCall(dso4, "process", false);     
        if (result04.length > 0)
        {
          this.execkey04 = result04[0].EXECKEY;
          this.$refs.grdDetail41.loadData();
          this.$refs.grdDetail42.loadData();
          this.$refs.grdDetail43.loadData();
          this.$refs.grdDetail44.loadData();
          this.$refs.grdDetail45.loadData();
        }
      } 
    },
    async getHeader01(obj) {
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_01_1",
          para: [this.dtYearFrom, this.dtYearTo]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader1(obj);
        }
      }
      else if (obj === 2) 
      {
        const dso2 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_02_1",
          para: [this.dtMFrom,this.dtMTo]
        };
        this.lstHeader01 = await this._dsoCall(dso2, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader1(obj);
        }
      }
      else if (obj === 3) 
      {
        const dso3 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_03_1",
          para: [this.dtWFrom, this.dtYFrom, this.dtWTo, this.dtYTo]
        };
        this.lstHeader01 = await this._dsoCall(dso3, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader1(obj);
        }
      }
      else if (obj === 4) 
      {
        const dso4 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_04_1",
          para: [this.dtDateFrom, this.dtDateTo]
        };
        this.lstHeader01 = await this._dsoCall(dso4, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader1(obj);
        }
      }
         
        
    },
    async getHeader02(obj) {
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_01_3",
          para:  [this.dtYearFrom, this.dtYearTo]
        };
        this.lstHeader02 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader02.length > 0)
        {
          this.processHeader2(obj);
        }
      }
      else if (obj === 2) 
      {
        const dso2 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_02_3",
          para: [this.dtMFrom,this.dtMTo]
        };
        this.lstHeader02 = await this._dsoCall(dso2, "process", false);     
        if (this.lstHeader02.length > 0)
        {
          this.processHeader2(obj);
        }
      }
      else if (obj === 3) 
      {
        const dso3 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_03_3",
          para: [this.dtWFrom, this.dtYFrom, this.dtWTo, this.dtYTo]
        };
        this.lstHeader02 = await this._dsoCall(dso3, "process", false);     
        if (this.lstHeader02.length > 0)
        {
          this.processHeader2(obj);
        }
      }
      else if (obj === 4) 
      {
        const dso4 = {
          type: "process",
          updpro: "LG_PRO_9020OTM210_04_3",
          para: [this.dtDateFrom, this.dtDateTo]
        };
        this.lstHeader02 = await this._dsoCall(dso4, "process", false);     
        if (this.lstHeader02.length > 0)
        {
          this.processHeader2(obj);
        }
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
