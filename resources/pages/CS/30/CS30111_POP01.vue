<template>  
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Incoming_Result_Entry" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('incoming_result_entry') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-row no-gutters>     
              <v-col md="12" class="pa-1">       
                <v-row no-gutters>
                  <v-col md="12">
                    <v-card class="pa-2 pt-0" v-show="true">
                      <v-row align="center" justify="space-between" no-gutters>               
                        <v-col md="12">                    
                            <v-row class="pt-1" align="center" justify="space-between"> 
                                <v-col md="2" class="pt-2">
                                  <v-select
                                      v-model="modelMaster.TCO_COMPANY_PK"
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
                                      v-model="modelMaster.TCO_BUSPLACE_PK"
                                      :label="$t('biz_center')"
                                      :items="dataList.lstBizCenter1"
                                      item-value="PK"
                                      item-text="TEXT"
                                      dense
                                      
                                      hide-details
                                  />
                                </v-col>
                                  <v-col md="1" class="pt-1"  align="center">
                                    <b style="color:red; ">{{this.modelMaster.SLIP_STATUS}} </b>                                                         
                                  </v-col>                                       
                                  <v-col md="7" class="pt-0" align="right" justify="space-between">
                                    <v-row justify="end" class="mr-1">                                    
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')"/>
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onClickButton('btnSaveMaster')"/>
                                      <BaseButton icon_type="approve" :btn_text="$t('confirm')" :disabled="modelMaster.STATUS=='3' || !_hasValue(modelMaster.PK)"  @onclick="onClickButton('btnSubmit')"/>
                                      <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="modelMaster.STATUS!='3'"  @onclick="onClickButton('btnCancel')"/>
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteMaster')"/>   
                                      <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onClickButton('btnPrint')" />
                                      <BaseButton icon_type="attach" :btn_text="$t('attach files')" :disabled="isProcessing" @onclick="onClickButton('btnAttach')"  />
                                    </v-row>                                                                                                                                                                   
                                  </v-col>                                                                     
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >                        
                              <v-col md="2" class="pt-0">
                                <v-text-field
                                  v-model="modelMaster.RR_NO"
                                  :label="$t('rr_no')"                   
                                  readonly
                                  dense
                                  hide-details
                                />
                              </v-col>  
                              <v-col md="2"  class="pt-0">
                                <date-picker
                                  :inputValue="modelMaster.RR_DATE"
                                  :label="$t('rr_date')"
                                  @returnValue="modelMaster.RR_DATE = $event"
                                  placeholder=" "
                                ></date-picker>                          
                              </v-col> 
                              <v-col md="2"  class="pt-0">
                                <date-picker
                                  :inputValue="modelMaster.CRT_DT"
                                  :label="$t('rr_crt_dt')"
                                  @returnValue="modelMaster.CRT_DT = $event"
                                  :defaultType="''"
                                  placeholder=" "
                                  isDisabled
                                ></date-picker>                          
                              </v-col>         
                              <v-col md="2" class="pt-0">
                                <v-text-field
                                  v-model="modelMaster.RI_NO"
                                  :label="$t('ri_no')"                   
                                  readonly
                                  dense
                                  hide-details
                                >
                                  <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon                                          
                                            v-on="on"
                                            :disabled="modelMaster.STATUS!='0'"
                                            :color="currentTheme"
                                            @click="onClickLabel('RODIALOG')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("get_data") }}</span>
                                      </v-tooltip>                                    
                                    </template>
                                 </v-text-field>    
                              </v-col>  
                              <v-col md="2"  class="pt-0">
                                <date-picker
                                  :inputValue="modelMaster.RI_DATE"
                                  :label="$t('ri_date')"
                                  @returnValue="modelMaster.RI_DATE = $event"
                                  :defaultType="''"
                                  placeholder=" "
                                  isDisabled
                                ></date-picker>                          
                              </v-col>                           
                              <v-col md="1" class="pt-0">
                                <v-select                
                                  :label="$t('storage_type')"
                                  v-model="modelMaster.STORAGE_TYPE"                   
                                  item-value="CODE"
                                  item-text="NAME"
                                  :items="dataList.lstStorageStatus01"  
                                  :disabled="true"              
                                  dense
                                  hide-details
                                />
                              </v-col>                                                                        
                               <v-col md="1" class="pt-0">
                                <v-select                
                                  :label="$t('incoming_status')"
                                  v-model="modelMaster.INCOME_STATUS"                   
                                  item-value="CODE"
                                  item-text="NAME"
                                  :items="dataList.lstIncomeStatus01"  
                                  :disabled="true"             
                                  dense
                                  hide-details
                                />
                              </v-col>                                           
                            </v-row> 
                            <v-row class="pt-0" align="center" justify="space-between" >
                                <v-col md="2" class="pt-0">
                                 <date-picker
                                  :inputValue="modelMaster.RO_DATE"
                                  :label="$t('ro_date')"
                                  @returnValue="modelMaster.RO_DATE = $event"
                                  :defaultType="''"  
                                  isDisabled                              
                                  placeholder=" "
                                ></date-picker>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <date-picker
                                    :inputValue="modelMaster.INCOME_PLAN_DATE"
                                    :label="$t('incoming_plan_date')"
                                    @returnValue="modelMaster.INCOME_PLAN_DATE = $event"
                                    :defaultType="''"
                                    placeholder=" "
                                    isDisabled
                                  ></date-picker>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.RO_NO"
                                    :label="$t('ro_no')"    
                                    :disabled="true"                
                                    dense
                                    hide-details
                                  >                                     
                                  </v-text-field>
                                </v-col>  
                                <v-col md="2"  class="pt-0">
                                   <v-text-field
                                    v-model="modelMaster.BL_NO"
                                    :label="$t('bl_no')"    
                                    :disabled="true"                
                                    dense
                                    hide-details
                                  />
                                </v-col>                              
                                <v-col md="2"  class="pt-0">
                                  <v-select                
                                    :label="$t('origin')"
                                    v-model="modelMaster.ORIGIN"                   
                                    item-value="CODE"
                                    item-text="NAME"
                                    :items="dataList.lstOrigin01"     
                                    :disabled="true"           
                                    dense                                    
                                    hide-details

                                  />                                                           
                                </v-col>     
                                <v-col md="2"  class="pt-0">
                                  <number-control :outlined="false" :disabled="true" :inputValue="modelMaster.CARTON_QTY" @returnValue="modelMaster.CARTON_QTY = $event" :label="$t('carton_qty')" :precision="0"></number-control>                                    
                                </v-col>                                           
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >
                                <v-col md="4" class="pt-0">
                                  <v-text-field
                                    :label="$t('consignor')"
                                    v-model="modelMaster.PARTNER_NAME"
                                    :disabled="true" 
                                    dense
                                    hide-details
                                  >                                  
                                  </v-text-field>
                                </v-col>                                 
                                <v-col md="2" class="pt-0">
                                  <v-select                
                                    :label="$t('partner_type')"
                                    v-model="modelMaster.PARTNER_TYPE"                   
                                    item-value="CODE"
                                    item-text="NAME"
                                    :items="dataList.lstPartnerType01"   
                                    :disabled="true"             
                                    dense                                    
                                    hide-details

                                  />
                                </v-col> 
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.TRUCK_NO"
                                    :label="$t('truck_container_no')"   
                                    :disabled="true"                 
                                    dense
                                    hide-details
                                  />
                                </v-col>  
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    :label="$t('consigor_pic')"
                                    v-model="modelMaster.CONSIG_PIC_NAME"                                                                 
                                    :disabled="true" 
                                    dense
                                    hide-details
                                  >
                                  </v-text-field>
                                </v-col>                                 
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.CONTACT_NO"
                                    :label="$t('contact_no')"   
                                    :disabled="true"                 
                                    dense
                                    hide-details
                                  />
                                </v-col>
                               
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >             
                              <v-col md="4"  class="pt-0">
                                <v-text-field
                                    v-model="modelMaster.ADDRESS"
                                    :label="$t('address')"    
                                    :disabled="true"                                                    
                                    dense
                                    hide-details
                                  />                            
                              </v-col> 
                              <v-col md="4"  class="pt-0">
                                 <v-text-field
                                    v-model="modelMaster.DESCRIPTION"
                                    :label="$t('remark')"                   
                                    clearable
                                    dense
                                    hide-details
                                  />                              
                              </v-col>  
                              <v-col md="2" class="pt-0">
                                <BaseInput
                                  v-model="modelMaster.HANDLING_PIC"
                                  :label="$t('handling_pic')"                     
                                  readonly
                                >
                                  <template v-slot:append>
                                    <BaseButton icon_type="find" onlyIcon @onclick="onShowEmpMap" />
                                  </template>
                                </BaseInput>
																
                              </v-col>    
															<v-col md="2" class="pt-0">
																<v-text-field v-model="modelMaster.ORD_SLIP_NO" :label="$t('ord_slip_no')" clearable dense hide-details disabled readonly/>
															</v-col>
                              
                            </v-row>     
                            <v-row class="pt-0" align="center" justify="space-between" >
                              <v-col md="1"  class="pt-0">
                                <BaseDatePicker v-model="modelMaster.FR_DATE" :label="$t('from_date')"  disabled/>
                              </v-col>
                              <v-col md="1"  class="pt-0">
                                <BaseTimePicker v-model="modelMaster.FR_TIME" :label="$t('from_time')" disabled />
                              </v-col>
                              <v-col md="1"  class="pt-0">
                                <BaseDatePicker v-model="modelMaster.TO_DATE" :label="$t('to_date')" disabled/>
                              </v-col>
                              <v-col md="1"  class="pt-0">
                                <BaseTimePicker v-model="modelMaster.TO_TIME" :label="$t('to_time')" disabled />
                              </v-col>
                              <v-col md="1" class="pt-0"> 
                                <BaseInput v-model="modelMaster.DOCK_NO" :label="$t('dock_no')" disabled />                               
                              </v-col>
                              <v-col md="1" class="pt-0"> 
                                <BaseInput v-model="modelMaster.SEAL_NO" :label="$t('seal_no')" disabled />                               
                              </v-col>
                              
                              <v-col md="1" class="pt-0">   
                                <BaseSelect
                                  :label="$t('item_service_yn')"
                                  v-model="modelMaster.TCS_ITEM_YN"
                                  :lstData="dataList.lstCallBillYN"
                                  item-text="NAME"
                                  item-value="CODE"   
                                  disabled 
                                />                              
                              </v-col>
                              <v-col md="1" class="pt-0">                                                       
                              </v-col>
                              <v-col md="1"  class="pt-0">
                                <BaseDatePicker v-model="modelMaster.T_FR_DATE" :label="$t('truck_from_date')" v-show="false"  />
                              </v-col>
                              <v-col md="1"  class="pt-0">
                                <BaseTimePicker v-model="modelMaster.T_FR_TIME" :label="$t('truck_from_time')"  v-show="false" />
                              </v-col>
                              <v-col md="1"  class="pt-0">
                                <BaseDatePicker v-model="modelMaster.T_TO_DATE" :label="$t('truck_to_date')"  v-show="false" />
                              </v-col>
                              <v-col md="1"  class="pt-0">
                                <BaseTimePicker v-model="modelMaster.T_TO_TIME" :label="$t('truck_to_time')"  v-show="false" />
                              </v-col>
                            </v-row>                                                                  
                        </v-col>
                      </v-row>    
                      <v-row class="px-3 py-0" align="center" justify="space-between" >
                        <v-tabs
                          dark
                          background-color="primary-gradient"
                          class="mb-2"
                          height="35"
                          show-arrows
                          v-model="selectedIndex01"
                          slider-color="white"
                          slider-size="5"
                        >
                          <v-tab>{{ $t("rr_detail") }} </v-tab>                        
                          <v-tab>{{ $t("service_fee") }} </v-tab>                         
                        </v-tabs>
                      </v-row> 
                      <v-row v-show="selectedIndex01 == 0" class="pt-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">    
                                    <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteDetail1')"/>                                                                      
                                </v-row>                                                                                                        
                        </v-col>                   
                      </v-row>            
                      <v-row v-show="selectedIndex01 == 0" align="center" justify="space-between" class="px-2 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGirdView
                            column-resizing-mode="widget"
                            ref="grdDetail"                   
                            sel_procedure="CW_SEL_CS30111_POP01_2"
                            upd_procedure="CW_UPD_CS30111_POP01_2"
                            select_mode="MultipleHideBox"
                            @setDataSource="onAfterLoad(1)"
                            @cellClick="onCellCickGrdDetail01" 
                            :auto_load="false"
                            :max_height="limitHeight/3"                            
                            :filter_paras="[
                                  this.modelMaster.PK                        
                              ]"                   
                            :update_paras="[ 
                              'PK',                             
                              'TLG_RO_RESULT_M_PK',                  
                              ]"
                          :header="[  
                            {  dataField: 'SEQ',  caption: $t('seq') , allowEditing: false },
                            {  dataField: 'CATEROGY',  caption: $t('category') , allowEditing: false }, 
                            {  dataField: 'ITEM_CODE',  caption: $t('item_code') , allowEditing: false }, 
                            {  dataField: 'ITEM_NAME',  caption: $t('item_name') , allowEditing: false},
                            {  dataField: 'UOM',  caption: $t('uom') , allowEditing: false },
                            {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                            {dataField: 'RI_P_COUNT',caption: this.$t('ri_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'RI_QTY',caption: this.$t('ri_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'REQ_P_COUNT',caption: this.$t('req_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },                                                               
                            {dataField: 'REQ_QTY',caption: this.$t('req_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } , 
                            {dataField: 'RR_P_COUNT',caption: this.$t('result_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 } , 
                            {dataField: 'RR_QTY',caption: this.$t('result_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } ,
                         
                            {  dataField: 'LOT_NO',  caption: $t('lot_no') , allowEditing: false},
                            {  dataField: 'EXPIRE_DATE',  caption:$t('expire_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'MANUFACT_DATE',  caption: $t('manufact_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'P_SIZE',  caption: $t('size') , allowEditing: false },
                            {  dataField: 'DESCRIPTION',  caption: $t('description') , allowEditing: true }                                                                                                                              
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                      <v-row v-show="false" class="pt-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">                   
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_get_data')" :disabled="modelMaster.STATUS=='3'" @onclick="onClickButton('btnLoadNewDetail3')"/>                  
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="modelMaster.STATUS=='3'" @onclick="onClickButton('btnAddNewDetail3')"/> 
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnSaveDetail3')"/>                                                                           
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteDetail3')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnUnDeleteDetail3')"/>
                                </v-row>                                                                                                        
                        </v-col>                   
                      </v-row>      
                      <v-row v-show="false" class="px-2 py-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-0">
                          <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail03"                   
                            sel_procedure="CW_SEL_CS30111_POP01_4"
                            upd_procedure="CW_UPD_CS30111_POP01_4"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight/3"                            
                            :filter_paras="[
                                this.modelMaster.PK                                
                              ]"                   
                            :update_paras="[ 
                              'PK', 
                              'SEQ',
                              'CATEROGY',
                              'TLG_IT_ITEM_PK',
                              'ITEM_CODE',
                              'ITEM_NAME',
                              'UOM',
                              'W_COUNT',
                              'P_COUNT',
                              'QTY', 
                              'TIME_TYPE',
                              'DESCRIPTION',
                              'TLG_RO_RESULT_D_PK',
                              'TLG_RO_RESULT_M_PK'                   
                              ]"
                          :header="[  
                            {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                            {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false},
                            {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                            {dataField: 'P_COUNT',caption: this.$t('p_count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 ,
                              calculateCellValue: function (rowData) {                  
                                return rowData.W_COUNT * rowData.P_COUNT;                
                              },
                            },
                            {dataField: 'TIME_TYPE',caption: this.$t('time_type'), allowEditing: true,
                               lookup: { dataSource: this.dataList.lstTimeType, displayExpr:'NAME', valueExpr: 'CODE' } 
                             },  
                            {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true }
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                      <v-row v-show="selectedIndex01 == 1" class="pt-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">                                    
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="true" @onclick="onClickButton('btnAddNewDetail4')"/>         
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="true"  @onclick="onClickButton('btnSaveDetail4')"/>                                                                    
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="true"  @onclick="onClickButton('btnDeleteDetail4')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="true"  @onclick="onClickButton('btnUnDeleteDetail4')"/>
                                </v-row>                                                                                                        
                        </v-col>                   
                      </v-row>      
                      <v-row v-show="selectedIndex01 == 1" class="px-2 py-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-0">
                          <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail04"                   
                            sel_procedure="CW_SEL_CS30111_POP01_5"
                            upd_procedure="CW_UPD_CS30111_POP01_5"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight/3"
                            @row-updated="onCheckUpdated" 
                            :filter_paras="[
                                this.modelMaster.PK                                
                              ]"                      
                            :update_paras="[ 
                              'PK',
                              'SEQ',
                              'CATEROGY',
                              'TLG_IT_ITEM_PK',
                              'ITEM_CODE',
                              'ITEM_NAME',
                              'UOM',
                              'S_FR_DT',
                              'S_FR_TIME',
                              'S_TO_DT',
                              'S_TO_TIME',
                              'QTY',
                              'UNIT_PRICE',
                              'AMOUNT',
                              'DESCRIPTION',                                                                                         
                              'TLG_RO_RESULT_M_PK'                 
                              ]"                             
                          :header="[  
                            {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                            {dataField: 'CATEROGY',caption: this.$t('service_group'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('service_id'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('service_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false},
                            {dataField: 'S_FR_DT',  caption: $t('from_dt') , allowEditing: true, dataType: 'date'},
                            {dataField: 'S_FR_TIME',  caption: $t('from_time') , allowEditing: true, dataType: 'time'},
                            {dataField: 'S_TO_DT',  caption: $t('to_date') , allowEditing: true, dataType: 'date'},
                            {dataField: 'S_TO_TIME',  caption: $t('to_time') , allowEditing: true, dataType: 'time'},
                            {dataField: 'QTY',caption: this.$t('qty'), allowEditing: true, formatFloat:'2' },
                            {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: true, formatFloat:'0', visible: false},
                            {dataField: 'AMOUNT',caption: this.$t('amount'), allowEditing: true, formatFloat:'0', visible: false,
                              calculateCellValue: function (rowData) {                  
                                return rowData.UNIT_PRICE * rowData.QTY;                
                              },

                             },
                            {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true }
                          ]"                        
                          />
                        </v-col>
                      </v-row>

                      <v-row v-show="selectedIndex01 == 2" class="pt-0" align="center" justify="space-between" >
                        <v-col md="1" class="pt-0">   
                                <BaseSelect
                                  :label="$t('handling_item')"
                                  v-model="modelMaster.TCS_ITEM_PK"
                                  :lstData="dataList.lstTCSITEM"
                                  item-text="ITEM_CODE"
                                  item-value="PK"   
                                   
                                />                              
                        </v-col>
                        <v-col md="2" class="pt-0">   
                            <BaseInput v-model="modelMaster.TOTAL_QTY0" :label="$t('sum_ro_do_qty')" number="3" readonly />                    
                        </v-col>
                        <v-col md="2" class="pt-0">   
                            <BaseInput v-model="TT_HANDLING_QTY" :label="$t('sum_handling_qty')" number="3" readonly />                    
                        </v-col>
                          
                        <v-col md="3" class="pt-0" align="right" justify="space-between">  
                                <BaseInput
                                  v-model="MANAGER_NAME"
                                  :label="$t('manager_confirm')"                     
                                  readonly
                                >
                                  <template v-slot:append>
                                    <BaseButton icon_type="find" onlyIcon @onclick="onShowManager" />
                                    <BaseButton icon_type="reset" onlyIcon @onclick="onClearManager" />
                                    <BaseButton icon_type="set" onlyIcon @onclick="onSetManager" />
                                  </template>
                                 
                                </BaseInput>                                
                        </v-col>  
                        <v-col md="4" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">                                                                                                              
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="false" @onclick="onClickButton('btnAddNewMapEmp')"/> 
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="false"  @onclick="onClickButton('btnSaveMapEmp')"/>                                                                           
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false"  @onclick="onClickButton('btnDeleteMapEmp')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="false"  @onclick="onClickButton('btnUnDeleteMapEmp')"/>
                                </v-row>                                                                                                        
                        </v-col>                   
                      </v-row> 

                      <v-row v-show="selectedIndex01 == 2" class="px-2 py-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-0">
                          
                          <DataGridView
                          column-resizing-mode="widget"
                                  ref="grdEmpMap1"                   
                                  sel_procedure="CW_SEL_EMP_MAP_V2_1"
                                  upd_procedure="CW_UPD_EMP_MAP_V2_1"
                                  select_mode="MultipleHideBox"
                                  :auto_load="false"
                                  :max_height="limitHeight/3"
                                  @row-updated="onEmpMapCheckUpdated"
                                  @setDataSource="onAfterLoadEmpMap()"
                                  :filter_paras="['TLG_RO_RESULT_M', this.modelMaster.PK]"                   
                                  :update_paras="['SEQ', 'PK', 'TABLE_NAME', 'TABLE_PK', 'THR_EMPLOYEE_PK', 'EMP_ID', 'EMP_NAME', 
                                    'TCS_ITEM_PK', 'HANDLING_QTY', 'ALLOCATE_PERCENT', 'PAY_RATIO', 'MANAGER_PK', 'MANAGER_ID', 'MANAGER_NAME','DESCRIPTION',
                                    'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK']"
                                :header="[                                         
                                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: true }, 
                                  {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false },  
                                  {dataField: 'TABLE_NAME',caption: 'TABLE_NAME', allowEditing: false, visible: false },   
                                  {dataField: 'TABLE_PK',caption: 'TABLE_PK', allowEditing: false, visible: false }, 
                                  {dataField: 'THR_EMPLOYEE_PK',caption: 'THR_EMPLOYEE_PK', allowEditing: false, visible: false },    
                                  {dataField: 'EMP_ID',caption: this.$t('employee_id'), allowEditing: false },   
                                  {dataField: 'EMP_NAME',caption: this.$t('employee_name'), allowEditing: false }, 
                                  {dataField: 'TCS_ITEM_PK',caption:  this.$t('handling_item'), allowEditing: false,
                                    lookup: { dataSource: this.dataList.lstTCSITEM, displayExpr:'ITEM_CODE', valueExpr: 'PK' } 
                                  }, 
                                  {dataField: 'ALLOCATE_PERCENT',caption: this.$t('handling_rate'), allowEditing: true, formatFloat: 0 },
                                  {dataField: 'HANDLING_QTY',caption: this.$t('ro_do_qty'), allowEditing: false, formatFloat: 3 },                                  
                                  {dataField: 'PAY_RATIO',caption: this.$t('pay_ratio'), allowEditing: true, formatFloat: 0 },
                                  {dataField: 'TT_HANDLING_QTY',caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 3 },    
                                  {dataField: 'MANAGER_PK',caption: 'MANAGER_PK', allowEditing: false, visible: false },  
                                  {dataField: 'MANAGER_ID',caption: 'MANAGER_ID', allowEditing: false, visible: false },  
                                  {dataField: 'MANAGER_NAME',caption: this.$t('manager_name'), allowEditing: false },                                   
                                  {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },
                                  {dataField: 'TCO_COMPANY_PK',caption: 'TCO_COMPANY_PK', allowEditing: false, visible: false },  
                                  {dataField: 'TCO_BUSPLACE_PK',caption: 'TCO_BUSPLACE_PK', allowEditing: false, visible: false },                                                                                                   
                                ]"       

                             
                          />
                        </v-col>
                      </v-row>


                      <v-row class="pt-0"  align="center" justify="space-between" > 
                        <v-col md="1" class="pt-0" align="right" justify="space-between">  
                                <BaseInput
                                  v-model="TCS_ITEM_NM"
                                  :label="$t('item_service')"                     
                                  readonly
                                  v-show="false"
                                >
                                  <template v-slot:append>
                                    <BaseButton icon_type="find" onlyIcon @onclick="onShowItemService" />
                                    <BaseButton icon_type="reset" onlyIcon @onclick="onClearItemService" />
                                    <BaseButton icon_type="set" onlyIcon @onclick="onSetItemService" />
                                  </template>
                                 
                                </BaseInput>                                
                        </v-col>  
                        <v-col md="1" class="pt-0" align="right" justify="space-between">  
                           <v-row justify="begin" class="mr-1">   
                                <BaseButton icon_type="save" :btn_text="$t('update_item_service')" :disabled="modelMaster.STATUS!='3'"  @onclick="onClickButton('btnUpdateDetail2')" v-show="false" />   
                           </v-row>    
                        </v-col>    
                        <v-col md="1" class="pt-0">   
                          <BaseSelect
                            :label="$t('cal_bill_yn')"
                            v-model="modelMaster.CAL_BILL_YN"
                            :lstData="dataList.lstCallBillYN"
                            item-text="NAME"
                            item-value="CODE"    
                          />                              
                        </v-col>
                        <v-col md="2" class="pt-0">   
                          <v-row justify="begin" class="mr-1">   
                             <BaseButton icon_type="set" onlyIcon @onclick="onSetCalBillYN" />
                             <BaseButton icon_type="save" :btn_text="$t('update_cal_bill_yn')" :disabled="modelMaster.STATUS!='3'"  @onclick="onClickButton('btnUpdateCalBillYN')" />   
                          </v-row>                               
                        </v-col>                                                                                    
                        <v-col md="7" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">   
                                      <BaseButton icon_type="search" :btn_text="$t('search_all_detail')" :disabled="isProcessing" @onclick="onClickButton('btnSearchAll')"/>
                                      <BaseButton icon_type="approve" :btn_text="$t('check_all')" :disabled="modelMaster.STATUS=='3'" @onclick="onClickButton('btnCheckAllDetail2')"/>
                                      <BaseButton icon_type="cancel"  :btn_text="$t('un_check_all')" :disabled="modelMaster.STATUS=='3'" @onclick="onClickButton('btnUnCheckAllDetail2')"/> 
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnSaveDetail2')"/>                                                                                                                                            
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteDetail2')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnUnDeleteDetail2')"/>
                                </v-row>                                                                                                        
                        </v-col>                                                                                        
                      </v-row>         
                      <v-row align="center" justify="space-between" class="px-2 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGirdView
                            column-resizing-mode="widget"
                            ref="grdDetail02"                   
                            sel_procedure="CW_SEL_CS30111_POP01_3"
                            upd_procedure="CW_UPD_CS30111_POP01_3"
                            select_mode="MultipleHideBox"
                             @setDataSource="onAfterLoad(2)"    
                             @cellDblClick="onCellDbClick"                         
                            :auto_load="false"
                            :max_height="limitHeight*2/3 - 70"
                            
                            :filter_paras="[
                                  this.grdDtl01Key, 
                                  this.modelMaster.PK, 
                                  this.searchAll                          
                              ]"                   
                            :update_paras="[ 
                              'PK',
                              'SEQ',
                              'STORAGE_TYPE_NM',
                              'STRG_NAME',
                              'LOCATION_ID',
                              'PALLET_NO',
                              'CATEROGY',
                              'ITEM_CODE',
                              'ITEM_NAME',
                              'UOM',
                              'CONFIRM_YN',
                              'W_COUNT',
                              'P_COUNT',
                              'QTY',
                              'LOT_NO',
                              'EXPIRE_DATE',
                              'MANUFACT_DATE',
                              'P_SIZE',
                              'DESCRIPTION',
                              'TLG_RO_RESULT_D_PK',
                              'TLG_RO_RESULT_M_PK',
                              'TLG_IT_ITEM_PK',
                              'TLG_WMS_LOCATION_PK',
                              'TLG_IN_STORAGE_PK',
                              'STORAGE_TYPE',
                              'TCS_ITEM_PK',
                              'TCS_ITEM_NM',
                              'CAL_BILL_YN'           
                              ]"
                          :header="[ 
                            {  dataField: 'SEQ',  caption: $t('seq') , allowEditing: false }, 
                            {  dataField: 'STORAGE_TYPE',  caption: $t('storage_type_nm') }, 
                            {  dataField: 'STRG_NAME',  caption: $t('strg_name') , allowEditing: false},
                            {  dataField: 'LOCATION_ID',  caption: $t('location_id') , allowEditing: false }, 
                            {  dataField: 'PALLET_NO',  caption: $t('pallet_no') , allowEditing: false},
                            {  dataField: 'CATEROGY',  caption: $t('category') , allowEditing: false},
                            {  dataField: 'ITEM_CODE',  caption: $t('item_code') , allowEditing: false},
                            {  dataField: 'ITEM_NAME',  caption: $t('item_name') , allowEditing: false},
                            {  dataField: 'UOM',  caption: $t('uom') , allowEditing: false},
                            {  dataField: 'CONFIRM_YN',  caption: $t('confirm_yn') , allowEditing: true,allowEditing: true, dataType:'checkbox' },
                            {  dataField: 'W_COUNT',  caption: $t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                            {  dataField: 'P_COUNT',  caption: $t('p_count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                            {  dataField: 'QTY',  caption: $t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                            {  dataField: 'PACKING_WEIGHT',caption: this.$t('packing_weight'), allowEditing: false, formatFloat:  this.cwCommonParam.CW_F_NUM3 },
                            {  dataField: 'LOT_NO',  caption: $t('lot_no') , allowEditing: false},
                            {  dataField: 'GRADE',  caption: $t('grade') , allowEditing: false },
                            {  dataField: 'EXPIRE_DATE',  caption: $t('expire_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'MANUFACT_DATE',  caption: $t('manufact_date') , allowEditing: false, dataType: 'date'},
                            {  dataField: 'P_SIZE',  caption: $t('p_size') , allowEditing: false },
                            {  dataField: 'TCS_ITEM_NM',  caption: $t('tcs_item_name') , allowEditing: false },                            
                            {  dataField: 'CAL_BILL_YN',caption: this.$t('cal_bill_yn'), allowEditing: true, 
                              lookup: { dataSource: this.dataList.lstCallBillYN , displayExpr:'NAME', valueExpr: 'CODE' } 
                            },   
                            {  dataField: 'DESCRIPTION',  caption: $t('description') , allowEditing: true },                                                     
                            {  dataField: 'SCAN_BY',  caption: $t('scan_by') , allowEditing: false },
                            {  dataField: 'SCAN_DT',  caption: $t('scan_dt') , allowEditing: false }
                                                                                    
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                    </v-card>                      
                  </v-col>
                </v-row>
              </v-col>
            </v-row>   
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog>           
          <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
          <alert-dialog ref="alertDialog"></alert-dialog>
          <r-o-dialog ref="refRODialog"  @callBackData="callBackData" />
          <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem" ></free-item-dialog>
          <free-item2-dialog ref="refFreeItem2Dialog" @callBackData="callBackFreeItem2" ></free-item2-dialog>
          <c-w-emp-map ref="refCWEmpMapDialog"  @callBackData="callBackDataEmpMap"/> 
          <employee-dialog ref="refEmployeeDialog" @callBackData="callBackMapEmp"></employee-dialog>     
  </v-container>
  
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import DataGirdView from "@/components/control/DataGridView";
import BaseButton from '@/components/control/BaseButton';
import NumberControl from '@/components/control/NumberControl.vue';
import RODialog from '@/pages/CS/30/CS30111_POP02';
import FreeItemDialog from  '@/pages/CS/30/CS30010_POP02';
import FreeItem2Dialog from  '@/pages/CS/30/CS30010_POP03';
import CWEmpMap from "@/components/dialog/CWEmployeeMapp";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";


export default {
  layout: "default",
  middleware: "user",

  components: {
    'number-control': NumberControl,
    "date-picker": DatePicker,
    'date-control': DateControlPicker, 
    DataGirdView,
    ConfirmDialog,
    AlertDialog,
    BaseButton,
    RODialog,
    FreeItemDialog,
    FreeItem2Dialog,
    CWEmpMap,
    EmployeeDialog
  },
  data: () => ({
    dialogIsShow:false,
    grdDtl01Key: "",
    isAddNewDetail: 0,
    searchAll: 1,
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
      lstIncomeStatus01: [],
      lstIncomeType01: [],
      lstStorageStatus01: [],
      lstSettleOption01: [],
      lstUOM01: [],
      lstTimeType:[],
      lstCallBillYN: [],
      lstTCSITEM: []   
    },
    selectedIndex01: 0,
    isRefresh: 0,
    isBegin: 0,
    isReloadDetail1: 0,

    TCS_ITEM_NM: "",
    TCS_ITEM_PK: "",

    MANAGER_NAME: "",
    MANAGER_ID: "",
    MANAGER_PK: "",
    TT_HANDLING_QTY: 0,
    
    modelMaster:{
      _rowstatus: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      RR_NO: "",
      RR_DATE:"",
      SLIP_STATUS: "",
      TLG_RO_IN_REQ_M_PK: "",
      RI_NO: "",
      RI_DATE: "",
      STORAGE_TYPE: "",            
      RO_NO: "",
      BL_NO: "",
      RO_DATE: "",
      INCOME_PLAN_DATE: "",
      PARTNER_NAME: "",
      PARTNER_TYPE: "",
      ORIGIN: "",      
      TRUCK_NO: "",
      CARTON_QTY: "",
      ADDRESS: "",      
      CONSIG_PIC_NAME: "",
      CONTACT_NO: "",
      INCOME_STATUS: "",
      TLG_RO_M_PK: "",  
      DESCRIPTION: "",   
      FR_DATE: "" ,
      FR_TIME: "",
      TO_DATE: "",
      TO_TIME: "",
      STATUS: "",
      HANDLING_PIC: "",
      TCO_BUSPARTNER_PK: "",
      CRT_DT: "",
      DOCK_NO: "",
      SEAL_NO: "",
      CAL_BILL_YN: "",
      TCS_ITEM_YN: "",
      T_FR_DATE: "" ,
      T_FR_TIME: "",
      T_TO_DATE: "",
      T_TO_TIME: "",
      TCS_ITEM_PK: "",
      TOTAL_QTY1: 0,
      TOTAL_QTY2: 0,
      TOTAL_QTY3: 0,
      TOTAL_QTY4: 0,
      TOTAL_QTY5: 0,
      TOTAL_QTY6: 0,
      TOTAL_QTY0: 0,
			ORD_SLIP_NO: ""
    }, 
    objClick: "",    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstCallBillYN = [{CODE: "Y", NAME: this.$t('yes')}, {CODE: "N", NAME: this.$t('no')}, {CODE: "X", NAME: this.$t('x')}, {CODE: "Z", NAME: this.$t('z')}];
    this.SYS_SEL_LIST_UOM([this.user.TCO_COMPANY_PK]);
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.CW_SEL_TCS_ITEM_LIST(['UOM', '']);
    // this.LG_LST_CS30111(["ITEMGROUP", "", this.user.PK]);
    this.getListCodes();
    //this.CW_SEL_CS30111_1([this._CurrentDate()]);
  },


  watch: {
   dialogIsShow(val)
   {
     if (val)
     {
       this.selectedIndex01 = 0;
       this.isRefresh = 0;
       this.searchAll = 1;
       if (!this._hasValue(this.modelMaster.PK))
       {
         this.onAddNew_Master();
       }
       else
       {
         this.onUpdMaster("select");
       }
     }
     else
     {    
       this.modelMaster.PK = "";
       this.grdDtl01Key = "";
       this.$refs.grdDetail.Clear();
       this.$refs.grdDetail02.Clear();
       this.$refs.grdEmpMap1.Clear();
       this.$emit("callBackData", this.isRefresh);
     }
   },
   "modelMaster.TCS_ITEM_PK"(val)
   {
     this.onChangeTCSITEM();
   }
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 520;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {

   onShowEmpMap()
    {
      if (!this._hasValue(this.modelMaster.PK))
      {
        return;
      }
      this.$refs.refCWEmpMapDialog.NOTES = this.$t('result_no') + ': ' + this.modelMaster.RR_NO;
      this.$refs.refCWEmpMapDialog.TABLE_NAME = 'TLG_RO_RESULT_M' ;
      this.$refs.refCWEmpMapDialog.TABLE_PK = this.modelMaster.PK;
      this.$refs.refCWEmpMapDialog.dialogIsShow = true;
    },
    callBackDataEmpMap(obj) {        
      if (obj == 1)
          {
            //this.isRefresh = 1;
            this.onUpdMaster("select");
          }       
      },

    onAddNew_Master() {        
      this.modelMaster.PK ="";
      this.modelMaster.RR_NO ="***New RR_NO***";
      this.modelMaster.RR_DATE =this._CurrentDate("-");
      this.modelMaster.SLIP_STATUS="";
      this.modelMaster.TLG_RO_IN_REQ_M_PK = "";
      this.modelMaster.RI_NO ="";
      this.modelMaster.RI_DATE ="";
      this.modelMaster.STORAGE_TYPE="";
      this.modelMaster.RO_NO ="";
      this.modelMaster.BL_NO ="";
      this.modelMaster.RO_DATE = null;
      this.modelMaster.INCOME_PLAN_DATE = null;      
      this.modelMaster.PARTNER_NAME ="";
      this.modelMaster.PARTNER_TYPE ="";
      this.modelMaster.ORIGIN ="";            
      this.modelMaster.TRUCK_NO ="";
      this.modelMaster.CARTON_QTY = 0;
      this.modelMaster.ADDRESS ="";     
      this.modelMaster.CONSIG_PIC_NAME ="";                  
      this.modelMaster.CONTACT_NO ="";
      this.modelMaster.INCOME_STATUS ="";
      this.modelMaster.TLG_RO_M_PK ="";       
      this.modelMaster.DESCRIPTION ="";
      this.modelMaster.FR_DATE = "" ;
      this.modelMaster.FR_TIME = "";
      this.modelMaster.TO_DATE = "";
      this.modelMaster.TO_TIME = "";
      this.modelMaster.STATUS ="0";   
      this.modelMaster.HANDLING_PIC = "";
      this.modelMaster.TCO_BUSPARTNER_PK = "";
      this.modelMaster.CRT_DT= "";
      this.modelMaster.DOCK_NO = "";
      this.modelMaster.SEAL_NO = "";
      this.modelMaster.CAL_BILL_YN = "Y";
      this.modelMaster.TCS_ITEM_YN = "Y";
      this.modelMaster.T_FR_DATE = "";
      this.modelMaster.T_FR_TIME = "";
      this.modelMaster.T_TO_DATE = "";
      this.modelMaster.T_TO_TIME = "";
      try{
        this.$refs.grdDetail.Clear();    
        this.$refs.grdDetail02.Clear(); 
        //this.$refs.grdDetail03.Clear();                     
        this.$refs.grdDetail04.Clear();                     
      }
      catch
      {
      }
      
    },

    async onUpdMaster(p_action) {
      await this._clearCache("N");
      
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS30111_POP01_1 ",
        updpro: "CW_UPD_CS30111_POP01_1 ",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "RR_NO",
          "RR_DATE",
          "SLIP_STATUS",
          "TLG_RO_IN_REQ_M_PK",
          "RI_NO",
          "RI_DATE",
          "STORAGE_TYPE",
          "RO_NO",
          "BL_NO",
          "RO_DATE",
          "INCOME_PLAN_DATE",
          "PARTNER_NAME",
          "PARTNER_TYPE",
          "ORIGIN",
          "TRUCK_NO",
          "CARTON_QTY",
          "ADDRESS",
          "CONSIG_PIC_NAME",
          "CONTACT_NO",
          "INCOME_STATUS",
          "TLG_RO_M_PK",  
          "DESCRIPTION",
          "FR_DATE",
          "FR_TIME",
          "TO_DATE",
          "TO_TIME",
          "DOCK_NO",
          "SEAL_NO",
          "CAL_BILL_YN",
          "TCS_ITEM_YN",
          "T_FR_DATE",
          "T_FR_TIME",
          "T_TO_DATE",
          "T_TO_TIME"

        ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.isRefresh = 1;
          this.onAddNew_Master();          
        } else {
          this.modelMaster = { ...rows };
          if(p_action == 'update' || p_action == 'insert'){
            this.isRefresh = 1;
            for(let i = 0; i < this.$refs.grdDetail02.getDataSource().length; i++){
              if (!this._hasValue(this.$refs.grdDetail02.getDataSource()[i].TLG_RO_RR_M_PK))
              {
                this.$refs.grdDetail02.getDataSource()[i].TLG_RO_RR_M_PK = this.modelMaster.PK ;
              }   
            }
            this.$refs.grdDetail02.saveData(); 
          }
          else if(p_action == "select")
          {             
            //this.$refs.grdDetail.loadData();
            this.onSearchGridDetail(); 
            if ( !this._hasValue(this.modelMaster.TCS_ITEM_PK)) 
            {
              this.modelMaster.TCS_ITEM_PK = this.dataList.lstTCSITEM[0].PK;
            }   
            this.onChangeTCSITEM();                           
          }
        }
      }
    },
    /*---Tab Handling Worker----*/
    onChangeTCSITEM()
    {
      let tcsitem = this.dataList.lstTCSITEM.find(x => x["PK"] === this.modelMaster.TCS_ITEM_PK );
      switch(tcsitem.TOTAL_QTY_SEQ)
      {
        case 1:
          this.modelMaster.TOTAL_QTY0 = this.modelMaster.TOTAL_QTY1;
          break;
        case 2:
          this.modelMaster.TOTAL_QTY0 = this.modelMaster.TOTAL_QTY2;
          break; 
        case 3:
          this.modelMaster.TOTAL_QTY0 = this.modelMaster.TOTAL_QTY3;
          break;
        case 4:
          this.modelMaster.TOTAL_QTY0 = this.modelMaster.TOTAL_QTY4;
          break;
        case 5:
          this.modelMaster.TOTAL_QTY0 = this.modelMaster.TOTAL_QTY5;
          break;
        case 6:
          this.modelMaster.TOTAL_QTY0 = this.modelMaster.TOTAL_QTY6;
          break;         
      }
      if (this.$refs.grdEmpMap1.getDataSource().length > 0)
      {
        this.onProcessQty3();
      }
      
    },

    callBackMapEmp(objData) {        
        if (objData) {
          if(this.objClick == "EMP_NAME")
          {
            objData.forEach(item => {         
                let insertRow = {};
                insertRow.PK = this._uniqueID();
                insertRow.SEQ = this.$refs.grdEmpMap1.getDataSource().length  + 1;
                insertRow.TABLE_NAME = 'TLG_RO_RESULT_M';
                insertRow.TABLE_PK = this.modelMaster.PK;
                insertRow.THR_EMPLOYEE_PK = item.PK;
                insertRow.EMP_ID = item.EMP_ID;
                insertRow.EMP_NAME = item.FULL_NAME; 
                insertRow.TCS_ITEM_PK = this.modelMaster.TCS_ITEM_PK; 
                insertRow.HANDLING_QTY = 0; 
                insertRow.ALLOCATE_PERCENT = 0; 
                insertRow.PAY_RATIO = 100;  
                insertRow.MANAGER_PK = this.MANAGER_PK;  
                //insertRow.MANAGER_ID = this.MANAGER_ID;  
                insertRow.MANAGER_NAME = this.MANAGER_NAME;          
                insertRow.DESCRIPTION = "";     
                insertRow.TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;     
                insertRow.TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;        
                this.$refs.grdEmpMap1.addRowStruct(insertRow);               
            });
            this.onProcessQty();
          }
          else if (this.objClick == "MANAGER_NAME")
         {
           console.log(objData);
           this.MANAGER_PK = objData.PK;
           this.MANAGER_ID = objData.EMP_ID;
           this.MANAGER_NAME = objData.FULL_NAME;
         }
      }
    }, 

    onAfterLoadEmpMap()
    {
      let rows = this.$refs.grdEmpMap1.getDataSource().length;
      let tt_handling_qty = 0;
      let tt_qty = 0;
      for (let i = 0; i < rows ; i++)
      {
        tt_handling_qty = Number(this.$refs.grdEmpMap1.getDataSource()[i].HANDLING_QTY) * Number(this.$refs.grdEmpMap1.getDataSource()[i].PAY_RATIO) / 100 ;    
        this.$refs.grdEmpMap1.getDataSource()[i].TT_HANDLING_QTY = tt_handling_qty;            
        tt_qty = tt_qty + tt_handling_qty;
      }
      this.TT_HANDLING_QTY = tt_qty;
    },

    onEmpMapCheckUpdated(e, colName) {
      let item = e.data;
      if (colName == "ALLOCATE_PERCENT")
        {                
          this.onProcessQty2(item);
        }  
      if (colName == "PAY_RATIO")
        {                
          this.onAfterLoadEmpMap();
        }      
        
      //this.onAfterLoadEmpMap();
    },
   

    onProcessQty()
    {
      let rows = this.$refs.grdEmpMap1.getDataSource().length;
      let rate = Math.round(100/rows, 0);
      let end_rate = 100 - (rows - 1) * rate;
      let qty = ((this.modelMaster.TOTAL_QTY0 * rate) / 100).toFixed(3);
      let end_qty = this.modelMaster.TOTAL_QTY0 - ((rows - 1) * qty);

      for (let i = 0; i < rows - 1; i++)
      {
        this.$refs.grdEmpMap1.getDataSource()[i].ALLOCATE_PERCENT = rate;
        //this.$refs.grdEmpMap1.getDataSource()[i].HANDLING_QTY =  qty;
        this.$refs.grdEmpMap1.setCellValue("HANDLING_QTY",qty,this.$refs.grdEmpMap1.getDataSource()[i].PK);
        
      }

      this.$refs.grdEmpMap1.getDataSource()[rows - 1].ALLOCATE_PERCENT = end_rate;
      //this.$refs.grdEmpMap1.getDataSource()[rows - 1].HANDLING_QTY = end_qty;
      this.$refs.grdEmpMap1.setCellValue("HANDLING_QTY",qty,this.$refs.grdEmpMap1.getDataSource()[rows - 1].PK);

      this.onAfterLoadEmpMap();

    },
    onProcessQty2(item)
    {
      let rows = this.$refs.grdEmpMap1.getDataSource().length;
      item.HANDLING_QTY = ((Number(this.modelMaster.TOTAL_QTY0) * Number(item.ALLOCATE_PERCENT)) / 100).toFixed(3);
      let rate = 0;
      let qty = 0;
    
      for (let i = 0; i < rows - 1; i++)
      {
        rate = rate + Number(this.$refs.grdEmpMap1.getDataSource()[i].ALLOCATE_PERCENT) ;
        qty = qty +  Number(this.$refs.grdEmpMap1.getDataSource()[i].HANDLING_QTY) ;       
      }

      let end_rate = 100 -  rate;
      let end_qty = Number(this.modelMaster.TOTAL_QTY0) -  qty;

      this.$refs.grdEmpMap1.getDataSource()[rows - 1].ALLOCATE_PERCENT = end_rate;
      //this.$refs.grdEmpMap1.getDataSource()[rows - 1].HANDLING_QTY = end_qty;
      this.$refs.grdEmpMap1.setCellValue("HANDLING_QTY",end_qty,this.$refs.grdEmpMap1.getDataSource()[rows - 1].PK);

      this.onAfterLoadEmpMap();

    },
    onProcessQty3()
    {    
       let rows = this.$refs.grdEmpMap1.getDataSource().length;
      let total_qty = 0;
      let qty = 0;
    
      for (let i = 0; i < rows - 1; i++)
      {   
        
        qty = ((Number(this.modelMaster.TOTAL_QTY0) * Number(this.$refs.grdEmpMap1.getDataSource()[i].ALLOCATE_PERCENT)) / 100).toFixed(3);
        this.$refs.grdEmpMap1.getDataSource()[i].HANDLING_QTY = qty;
        this.$refs.grdEmpMap1.setCellValue("TCS_ITEM_PK",this.modelMaster.TCS_ITEM_PK,this.$refs.grdEmpMap1.getDataSource()[i].PK);
        total_qty = Number(total_qty) +  Number(qty);
      }
      let end_qty = Number(this.modelMaster.TOTAL_QTY0) -  Number(total_qty);

      this.$refs.grdEmpMap1.getDataSource()[rows - 1].HANDLING_QTY = end_qty;
      this.$refs.grdEmpMap1.setCellValue("TCS_ITEM_PK",this.modelMaster.TCS_ITEM_PK,this.$refs.grdEmpMap1.getDataSource()[rows - 1].PK);

      this.onAfterLoadEmpMap();

    },

    onShowManager() {      
        this.objClick = 'MANAGER_NAME';
        this.$refs.refEmployeeDialog.dialogIsShow = true; 
        this.$refs.refEmployeeDialog.multiSelectMode = false;                                           
    },
    onClearManager() {      
        this.MANAGER_PK = "";
        this.MANAGER_ID = ""; 
        this.MANAGER_NAME = "";
    }, 
    onSetManager() {      
      this.$refs.grdEmpMap1.setCellSelected("MANAGER_PK",this.MANAGER_PK);
      this.$refs.grdEmpMap1.setCellSelected("MANAGER_NAME",this.MANAGER_NAME);
    }, 

    /* ---------------------*/
    onSearchGridDetail()
     {
        this.$refs.grdDetail.loadData();
        this.$refs.grdDetail02.loadData();  
        //this.$refs.grdDetail03.loadData();
        this.$refs.grdDetail04.loadData();  
        this.$refs.grdEmpMap1.loadData();           
     },
    /* ---------------------*/
    onSaveGridDetail() {       
      this.$refs.grdDetail.saveData()
    },
    /* ---------------------*/
    onDeleteGridDetail() {
       this.$refs.grdDetail.deleteRows()
    },
    onUnDeleteGridDetail() {
       this.$refs.grdDetail.unDeleteRows()
    },

    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelMaster.TCO_BUSPARTNER_PK = "";
          this.modelMaster.PARTNER_NAME = "";   
          this.modelMaster.CONSIG_PIC_PK = "";
          this.modelMaster.CONSIG_PIC_NAME = ""; 
        break;
        case 'COSIGNOR_PIC':
          this.modelMaster.CONSIG_PIC_PK = "";
          this.modelMaster.CONSIG_PIC_NAME = "";   
        break;
      }  
       
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'RODIALOG')
        {
          this.modelMaster.TLG_RO_IN_REQ_M_PK = item.PK;
          this.onAutoAddNew();          
        }     
        else if (this.objClick == 'CUSTOMER01')
        {           
        }
        else if (this.objClick == 'COSIGNOR_PIC')
        {            
        }
      }
    },

    onAfterLoad(id)
    {    
      if (id == 1  && this.isReloadDetail1 == 1)
      {     
        this.isReloadDetail1 = 0;         
        if ( this.$refs.grdDetail.getDataSource().length == 0 )         
            {
               this.onAddNew_Master();  
            }
                 
      }
      if (id == 2 && this.isReloadDetail1 == 1)
      {
        
        this.isReloadDetail1 = 0;
        this.$refs.grdDetail.loadData();
      }
      
    },

    onCheckAll(value)
    {  
      let isReRender = 0;    
      for(let i = 0; i < this.$refs.grdDetail02.getDataSource().length; i++){
        if (this.$refs.grdDetail02.getDataSource()[i].CONFIRM_YN != value)
        {
          //this.$refs.grdDetail02.setCellValue("CONFIRM_YN",value,this.$refs.grdDetail02.getDataSource()[i].PK);
          this.$refs.grdDetail02.getDataSource()[i].CONFIRM_YN = value ;
           if (this.$refs.grdDetail02.getDataSource()[i]._rowstatus == '')
          {
            this.$refs.grdDetail02.getDataSource()[i]._rowstatus = 'u';
          }
        }   
      }
      if (isReRender == 1)
      {
       // this.$refs.grdDetail02.reRender();
      }
    },

    onGetDataGrdDetail3()
    {
      var arrRowSelected =  this.$refs.grdDetail.getDataSource();//getSelectRowsData();
            for(var i = 0; i < arrRowSelected.length; i++){
                this.onAddGrd31(arrRowSelected[i]);
            }
    },

    onAddNewDetail3()
    {
      var arrRowSelected =  this.$refs.grdDetail03.getSelectRowsData();//getSelectRowsData();
      if (arrRowSelected.length > 0 ) 
      {
        for(var i = 0; i < arrRowSelected.length; i++){
                this.onAddGrd32(arrRowSelected[i]);
            }
      }
      else
      {
        this.$refs.alertDialog.showAlert( "warning","warning",this.$t("pls_select_one_detail") );
      }
            
    },
    onAddGrd31(entry){     
      let idx = this.$refs.grdDetail03.getDataSource().findIndex((d) => d["TLG_RO_RESULT_D_PK"] == entry.PK);
      if (idx < 0)
      {
          this.$refs.grdDetail03.addRowStruct({
              PK: "", 
              SEQ: this.$refs.grdDetail03.getDataSource().length + 1,
              CATEROGY: entry.CATEROGY,
              TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,
              ITEM_CODE: entry.ITEM_CODE,
              ITEM_NAME: entry.ITEM_NAME,
              UOM: entry.UOM,
              W_COUNT: entry.W_COUNT,
              P_COUNT: entry.RR_P_COUNT,
              QTY: entry.RR_QTY, 
              TIME_TYPE: this.dataList.lstTimeType[0].CODE,
              DESCRIPTION: "",
              TLG_RO_RESULT_D_PK: entry.PK,
              TLG_RO_RESULT_M_PK: entry.TLG_RO_RESULT_M_PK
            });
      }          
    },

    onAddGrd32(entry){          
          this.$refs.grdDetail03.addRowStruct({
              PK: "", 
              SEQ: this.$refs.grdDetail03.getDataSource().length + 1,
              CATEROGY: entry.CATEROGY,
              TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,
              ITEM_CODE: entry.ITEM_CODE,
              ITEM_NAME: entry.ITEM_NAME,
              UOM: entry.UOM,
              W_COUNT: entry.W_COUNT,
              P_COUNT: 0,
              QTY: 0, 
              TIME_TYPE: this.dataList.lstTimeType[0].CODE,
              DESCRIPTION: "",
              TLG_RO_RESULT_D_PK: entry.TLG_RO_RESULT_D_PK,
              TLG_RO_RESULT_M_PK: entry.TLG_RO_RESULT_M_PK
            });    
    },

    onAddNewDetail4()
    {
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          this.$refs.refFreeItemDialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
          this.$refs.refFreeItemDialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
          this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK ;
          this.$refs.refFreeItemDialog.P_PRICE_DATE = this.modelMaster.RR_DATE;            
          this.$refs.refFreeItemDialog.dialogIsShow = true;    
  
    },

    onCheckUpdated(e, colName) {
      let item = e.data;
      if ( colName == "S_FR_DT" || colName == "S_FR_TIME" || colName == "S_TO_DT" || colName == "S_TO_TIME")
        {                
          if (this._hasValue(item.S_FR_DT) && this._hasValue(item.S_FR_TIME) && this._hasValue(item.S_TO_DT) && this._hasValue(item.S_TO_TIME) )
          {         
            let from_dt = new Date(item.S_FR_DT.substring(0,4) + '-' + item.S_FR_DT.substring(4,6) + '-' + item.S_FR_DT.substring(6,8) + 'T' + item.S_FR_TIME );
            let to_dt = new Date(item.S_TO_DT.substring(0,4) + '-' + item.S_TO_DT.substring(4,6) + '-' + item.S_TO_DT.substring(6,8)  + 'T' + item.S_TO_TIME);
            let diffTime = Math.abs(to_dt - from_dt);
            let qty = diffTime / (1000 * 60 * 60);
            item.QTY =  qty.toFixed(2);
          }
        }     
    },

   
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
            let insertRow = {};
            insertRow.PK= this._uniqueID();
            insertRow.SEQ= this.$refs.grdDetail04.getDataSource().length + 1;
            insertRow.CATEROGY = item.GRP_NM; 
            insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;  
            insertRow.ITEM_CODE=  item.ITEM_CODE;          
            insertRow.ITEM_NAME=  item.ITEM_NAME;          
            insertRow.UOM= item.UOM;
            insertRow.QTY= 0;
            insertRow.UNIT_PRICE= item.UNIT_PRICE;
            insertRow.AMOUNT= 0;
            insertRow.DESCRIPTION= "";                      
            insertRow.TLG_RO_RESULT_M_PK = this.modelMaster.PK ;
            this.$refs.grdDetail04.addRowStruct(insertRow);          
        });
      }
    },

    callBackFreeItem2(item) {
      if (item) {
          if ( this.objClick == 'TCS_ITEM_NM')
          {
          this.$refs.grdDetail02.setCellValue("TCS_ITEM_PK",item.TLG_IT_ITEM_PK,this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail02.setCellValue("TCS_ITEM_NM",item.ITEM_CODE + '-' + item.ITEM_NAME,this.cellDblClickGrdDetail.data.PK);
          }
          else if (this.objClick == 'TCS_ITEM_NM_M')                                       
          {
            this.TCS_ITEM_PK = item.TLG_IT_ITEM_PK;
            this.TCS_ITEM_NM = item.ITEM_CODE + '-' + item.ITEM_NAME;
          }
      }
    },

    onCellDbClick(_event) { 
      return;
        this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        switch (_event.column.dataField) {
        case "TCS_ITEM_NM":  
            //this.$refs.refFreeItem2Dialog.dataGrid1 = [];
            //this.$refs.refFreeItem2Dialog.dataGrid2 = [];
            this.$refs.refFreeItem2Dialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK ;
            this.$refs.refFreeItem2Dialog.P_PRICE_DATE = this.modelMaster.RR_DATE; 
            //this.$refs.refFreeItem2Dialog.gw_ItemGrp_PK.value = "HANDLING";            
            this.$refs.refFreeItem2Dialog.dialogIsShow = true;
          break;
       
        }                 
    }, 
    onShowItemService() {      
        this.objClick = 'TCS_ITEM_NM_M';
            //this.$refs.refFreeItem2Dialog.dataGrid1 = [];
            //this.$refs.refFreeItem2Dialog.dataGrid2 = [];
            this.$refs.refFreeItem2Dialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK ;
            this.$refs.refFreeItem2Dialog.P_PRICE_DATE = this.modelMaster.RR_DATE;  
            //this.$refs.refFreeItem2Dialog.gw_ItemGrp_PK.value = "HANDLING";          
            this.$refs.refFreeItem2Dialog.dialogIsShow = true;                                              
    },
    onClearItemService() {      
        this.TCS_ITEM_PK = "";
        this.TCS_ITEM_NM = ""; 
    }, 
    onSetItemService() {      
      this.$refs.grdDetail02.setCellSelected("TCS_ITEM_PK",this.TCS_ITEM_PK);
      this.$refs.grdDetail02.setCellSelected("TCS_ITEM_NM",this.TCS_ITEM_NM);
    }, 

    onSetCalBillYN() {      
      this.$refs.grdDetail02.setCellSelected("CAL_BILL_YN",this.modelMaster.CAL_BILL_YN);      
    }, 

    
    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      this.objClick = obj;
      switch(obj){    
        case 'RODIALOG':          
          this.$refs.refRODialog.dataList.lstCompany1 =  [...this.dataList.lstCompany1];
          this.$refs.refRODialog.dataList.lstBizCenter1 =  [...this.dataList.lstBizCenter1];
          this.$refs.refRODialog.modelSearch.P_TCO_COMPANY_PK =  this.modelMaster.TCO_COMPANY_PK;
          this.$refs.refRODialog.modelSearch.P_TCO_BUSPLACE_PK =  this.modelMaster.TCO_BUSPLACE_PK;
          if (this.isBegin == 0)
          {
            this.$refs.refRODialog.dataList.lstPartnerType01 =  [...this.dataList.lstPartnerType01];
            this.$refs.refRODialog.dataList.lstOrigin01 =  [...this.dataList.lstOrigin01];
            this.$refs.refRODialog.dataList.lstIncomeType01 =  [...this.dataList.lstIncomeType01];
            this.$refs.refRODialog.dataList.lstIncomeStatus01 =  [...this.dataList.lstIncomeStatus01]; 
            this.$refs.refRODialog.dataList.lstStorageStatus01 =  [...this.dataList.lstStorageStatus01];

            this.$refs.refRODialog.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refRODialog.dataList.lstOrigin01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refRODialog.dataList.lstIncomeType01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refRODialog.dataList.lstIncomeStatus01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refRODialog.dataList.lstStorageStatus01.unshift({ CODE: "", NAME: "All" });

            this.isBegin = 1; 
          }
          
          this.$refs.refRODialog.dialogIsShow = true;
          break;    
        case 'CUSTOMER01':          
          // this.$refs.delitoDialog.dialogIsShow = true;
          // break;
        case 'COSIGNOR_PIC':
          // if (!this._hasValue(this.modelMaster.TCO_BUSPARTNER_PK))
          // {
          //   return;
          // }
          // this.$refs.refPartnerConfirmDialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK ;
          // this.$refs.refPartnerConfirmDialog.P_BUSPARTNER_NM = this.modelMaster.PARTNER_NAME;
          // this.$refs.refPartnerConfirmDialog.dialogIsShow = true;
          break;  
      }
    },

    onClickButton(obj) {
      switch (obj) {       
        case "btnAddNewMaster":         
            this.onAddNew_Master();
          break; 
        case "btnSaveMaster":  
            this.objClick = "btnSaveMaster";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;    
        case "btnDeleteMaster":
            this.objClick = "btnDeleteMaster";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");            
          break;  
            
        case "btnAddNewDetail":                  
          break;
        case "btnSaveDetail1":
          this.objClick = "btnSaveDetail1";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save")
          );
          break;
        case "btnDeleteDetail1":
          this.objClick = "btnDeleteDetail1";
          this.$refs.confirmDialog.showConfirm(this.$t("all_detail_data_of_this_item_will_be_delete_do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail1":
          this.$refs.grdDetail.unDeleteRows();
          break;  

        case "btnSearchAll":
          this.searchAll = 1;
          this.$refs.grdDetail02.loadData();                           
          break;  
        case "btnCheckAllDetail2":
          this.onCheckAll("Y");                       
          break;
        case "btnUnCheckAllDetail2":
          this.onCheckAll("N");                      
          break;      
        case "btnSaveDetail2":
          this.objClick = "btnSaveDetail2";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail2":
          this.objClick = "btnDeleteDetail2";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail2":
          this.$refs.grdDetail02.unDeleteRows();
          break;   
        
        case "btnUpdateDetail2":
          this.objClick = "btnSaveDetail2";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_update_item_service"));
          break;
        
        case "btnUpdateCalBillYN":
          this.objClick = "btnSaveCalBillYN";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_update_cal_bill_yn"));
          break;

        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm"));
          break; 
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break;  
        
        case "btnLoadNewDetail3": 
          this.onGetDataGrdDetail3();
          break;
        case "btnAddNewDetail3": 
          this.onAddNewDetail3();                
          break;
        case "btnSaveDetail3":
          this.objClick = "btnSaveDetail3";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail3":
          this.objClick = "btnDeleteDetail3";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail3":
          this.$refs.grdDetail03.unDeleteRows();
          break;  
        
        case "btnAddNewDetail4": 
          this.onAddNewDetail4();                
          break;
        case "btnSaveDetail4":
          this.objClick = "btnSaveDetail4";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail4":
          this.objClick = "btnDeleteDetail4";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail4":
          this.$refs.grdDetail04.unDeleteRows();
          break;  

        case "btnAddNewMapEmp":
            this.objClick = 'EMP_NAME';
            this.$refs.refEmployeeDialog.dialogIsShow = true; 
            this.$refs.refEmployeeDialog.multiSelectMode = true;    
          break; 
       case "btnSaveMapEmp":
          this.objClick = "btnSaveMapEmp";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteMapEmp":
          this.objClick = "btnDeleteMapEmp";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteMapEmp":
          this.$refs.grdEmpMap1.unDeleteRows();
          break;      
        
        case "btnAgreeCF":    
          switch (this.objClick){
            case "btnSaveMaster":           
              let action = "";                                 
              if (!this._hasValue(this.modelMaster.PK)) {               
                  action = "insert";
              } else {
                  action = "update";
              }                                               
              this.onUpdMaster(action);
            break;       
            case "btnDeleteMaster":
              this.onUpdMaster("delete");
            break;  
            case "btnSaveDetail1":
              this.isRefresh = 1;
              this.$refs.grdDetail.saveData();          
            break;  
            case "btnDeleteDetail1":
              this.isRefresh = 1;
              this.isReloadDetail1 = 1;
              this.$refs.grdDetail.deleteRows2();
            break; 
            case "btnSaveDetail2":
              this.isRefresh = 1;
              this.isReloadDetail1 = 1;
              this.$refs.grdDetail02.saveData();          
            break;  
            case "btnDeleteDetail2":
              this.$refs.grdDetail02.deleteRows();
            break;  
            case "btnSubmit":
              this.onProcess("CONFIRM");
            break; 
            case "btnCancel":
              this.onProcess("CANCEL");
            break;  
            
            case "btnSaveDetail3":
              //this.isRefresh = 1;
              //this.isReloadDetail1 = 1;
              this.$refs.grdDetail03.saveData();          
            break;  
            case "btnDeleteDetail3":
              this.$refs.grdDetail03.deleteRows();
            break;  

            case "btnSaveDetail4":
              //this.isRefresh = 1;
              //this.isReloadDetail1 = 1;
              this.$refs.grdDetail04.saveData();          
            break;  
            case "btnDeleteDetail4":
              this.$refs.grdDetail04.deleteRows();
            break;  

            case "btnSaveMapEmp":
              this.$refs.grdEmpMap1.saveData();          
            break;  
            case "btnDeleteMapEmp":
              this.$refs.grdEmpMap1.deleteRows();
            break; 

            case "btnSaveCalBillYN":             
              this.onUpdateCalBillYN();          
            break; 
                       
          } 
          
          break;        
      }
    },

    onCellCickGrdDetail01(_event)
    {    
      this.grdDtl01Key = _event.data.PK;
      this.searchAll = 0;
      this.$refs.grdDetail02.loadData();
    },


    onProcess(pos)
    {
      switch(pos)
        {
          case 'CONFIRM' :                                      
          case 'CANCEL' :             
                  this.onConfirm(pos);;              
            break;          
        }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelMaster.TCO_COMPANY_PK
          ]);
          break;         
      }
    },
     /*NOTE: */
    async onAutoAddNew(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30111_POP01_2",
        para: [this.modelMaster.TLG_RO_IN_REQ_M_PK, this.modelMaster.RR_DATE ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.modelMaster.PK = row[0]["PK"];
        this.isRefresh = 1;
        this.searchAll = 1;
        this.showNotification("success","Information",this.$t("success"));        
        this.onUpdMaster("select");
      }
    },
    /*NOTE: */
    async onConfirm(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30111_POP01_1",
        para: [action,this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {      
        this.isRefresh = 1;
        this.searchAll = 1;
        this.showNotification("success","Information",this.$t("success"));        
        this.onUpdMaster("select");
        if (action === "CONFIRM")
        {
          this.onPosMess();
        }
      }
    },
    /*update cal bill yn detail: */
    async onUpdateCalBillYN(action) {

      let selectedData = this.$refs.grdDetail02.getDataSource();
      let lstPK = '';
      let lstCalBillYN = '';
      for (let i = 0; i < selectedData.length; i++)
      {
        if (selectedData[i]._rowstatus == 'u')
        {    
          lstPK = lstPK + (lstPK == '' ? '' :'/') + selectedData[i].PK;
          lstCalBillYN = lstCalBillYN + (lstCalBillYN == '' ? '' :'/') + selectedData[i].CAL_BILL_YN;
        }
      }   
      if (lstPK != '')  
      {
        const dso = {
          type: "process",
          updpro: "CW_PRO_CS30111_POP01_3",
          para: ['RR',this.modelMaster.PK, this.modelMaster.CAL_BILL_YN, lstPK, lstCalBillYN ],
        };
        let row = await this._dsoCall(dso, action, false);
        if (row) {       
          this.showNotification("success","Information",this.$t("success"));        
          this.$refs.grdDetail02.loadData()
        }
      }
      else{
        this.$refs.alertDialog.showAlert( "warning","warning",this.$t("no_row_need_update") );
      }
    },
    /*NOTE: */
    async onPosMess() {
      let res = await this.$axios.$post("dso/pushmobilemsg", {
            proc: "lg_wms_sel_notice_log",
            para: [this.modelMaster.TCO_BUSPARTNER_PK],
          });
      console.log(res);    
    },
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelMaster.TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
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
        this.modelMaster.TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      //this.$refs.grdDetail.reRender(); 
    },
     async getListCodes() {
       let lstCommoncode = await this._getCommonCode2( ['CS0017'],  this.user.TCO_COMPANY_PK  );
       this.dataList.lstTimeType = lstCommoncode[0];
      // this.dataList.lstOrigin01 = lstCommoncode[1];
      // this.dataList.lstIncomeType01 = lstCommoncode[2];
      // this.dataList.lstIncomeStatus01 = lstCommoncode[3];   
     },
     async SYS_SEL_LIST_UOM(_param) {
      const dso = {
        type: "list",
        selpro: "lg_lst_uom",
        para: _param,
      };
      this.dataList.lstUOM01 = await this._dsoCall(dso, "select", false);     
    },

    async CW_SEL_TCS_ITEM_LIST(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_TCS_ITEM_LIST",
        para: _param,
      };
      this.dataList.lstTCSITEM = await this._dsoCall(dso, "select", false);     
    },
    /*NOTE: */
  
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
