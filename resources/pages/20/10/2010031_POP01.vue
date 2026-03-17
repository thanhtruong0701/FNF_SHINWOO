<template>
<v-container fluid v-resize="onResize">
    <v-dialog id="Receiving Order" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('receiving_order_entry') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-row class="pt-1" dense>
              <v-col :md="cols_left" class="clsLeft">
                <v-card class="pa-1" outlined tile :height="this.windowHeight * 0.87" >
                  <v-row align="center" justify="space-between">
                    <v-col md="5" class="pt-2">
                      <BaseDatePicker :label="$t('from_dt')" v-model="modelSearch.FROM_DT" start />
                    </v-col>
                    <v-col md="5" class="pt-2">
                      <BaseDatePicker :label="$t('to_dt')" v-model="modelSearch.TO_DT" today />
                    </v-col>
                    <v-col md="2" class="pt-2">
                      <div class="d-flex justify-center">
                        <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" />
                      </div>
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between"  class="pt-0" >
                    <v-col md="12" class="pt-0">
                      <BaseInput :label="$t('po_so_no')" v-model="modelSearch.SLIP_NO" />           
                    </v-col>                 
                  </v-row>
                  <v-row align="center" justify="space-between"  class="pt-0" >
                    <v-col md="12" class="pt-0">
                      <BaseInput :label="$t('style_partner')" v-model="modelSearch.SEARCH_NO" />              
                    </v-col>                 
                  </v-row>
                  <v-row align="center" justify="space-between"  class="pt-0" >
                    <v-col md="12" class="pt-0">
                      <BaseSelect
                          :label="$t('factory')"
                          v-model="modelSearch.FACTORY"
                          :lstData="dataList.lstFactory"
                          item-text="TEXT"
                          item-value="PK"
                      />
                    </v-col>                
                  </v-row>
                  <v-row align="center" justify="space-between"  class="pt-0" >
                    <v-col md="4" class="pt-0">
                      <BaseSelect
                          :label="$t('status')"
                          v-model="modelSearch.STATUS"
                          :lstData="dataList.lstStatus"
                          item-text="NAME"
                          item-value="CODE"
                      />
                    </v-col>   
                    <v-col md="4" class="pt-0">           
                    </v-col>  
                    <v-col md="4" class="pt-0">
                      <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.USER_YN" />           
                    </v-col>                 
                  </v-row>
                  <v-row>
                    <v-col md="12" class="pt-0" >
                      <DataGridView
                              column-resizing-mode="widget"
                              ref="refGrdSearch"                   
                              sel_procedure="LG_SEL_2010021_NOCACHE"
                              upd_procedure=""
                              select_mode="Single"
                              :auto_load="false"                  
                              :max_height="heightGridLeft"                         
                              @cellClick="onCellClickGrdSearch"

                              :filter_paras="[modelSearch.FROM_DT, modelSearch.TO_DT, modelSearch.SLIP_NO, modelSearch.SEARCH_NO, modelSearch.STATUS, this.user.THR_ABEMP_PK, this.modelSearch.USER_YN,  modelSearch.FACTORY ]"                   
                              :update_paras="[]"
                              :header="[  
                                {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, visible: false }, 
                                {dataField: 'SLIP_NO',caption: this.$t('grd1_slip_no'), allowEditing: false }, 
                                {dataField: 'ORDER_DT',caption: this.$t('grd1_date'), allowEditing: false, dataType: 'date' },  
                                {dataField: 'PARTNER_NAME',caption: this.$t('grd1_partner'), allowEditing: false },  
                                {dataField: 'ST_ITEM_NAME',caption: this.$t('grd1_st_item'), allowEditing: false },                                                         
                              ]"                        
                          />         
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
              <v-col :md="cols_right" class="pa-1">
                <v-card class="pa-1" outlined tile :height="this.windowHeight * 0.87" >
                    <v-row align="center" justify="space-between" no-gutters > 
                      <v-col md="1" class="pa-1" align="left">
                        <v-btn class="ma-1" icon tile color="success" @click="onShowLeft" :disabled="isPopYN||isProcessing" >
                          <v-icon>{{ this.isShowLeft == true ? 'mdi-arrow-left-thick' : 'mdi-arrow-right-thick' }} </v-icon>
                        </v-btn>
                      </v-col>  
                      <v-col md="2" class="pa-1">
                        <BaseDatePicker :label="$t('order_date')" v-model="modelMaster.ORDER_DT" today />
                      </v-col>
                      <v-col md="2" class="pa-1" >  
                        <BaseInput :label="$t('so_no')" v-model="modelMaster.SLIP_NO" />                
                      </v-col>
                      <v-col md="2" class="pa-1" align="center">
                        <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
                      </v-col>            
                      <v-col  md="5" class="pa-1" align="right">
                        <v-row justify="end" class="mr-1">                                                
                          <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')"/>
                          <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelMaster')"/>
                          <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveMaster')"/>
                          <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="modelMaster.STATUS=='APPROVED' || modelMaster.STATUS == ''" @onclick="onClickButton('btnSubmit')"/>
                          <BaseButton icon_type="attach" :btn_text="$t('attachfile')" :disabled="isProcessing" @onclick="onClickButton('btnAttachFile')"/>
                        </v-row> 
                      </v-col>         
                    </v-row>
                    <v-row align="center" justify="space-between" no-gutters > 
                      <v-card class="pt-0" width="100%" color="#ACEEEE">  
                        <v-row align="center" justify="space-between" no-gutters class="pt-0">         
                          <v-col md="7" class="pa-2">
                            <input type="radio" id="radDeliID" value="0" v-model="radType">
                              <label class="px-1" v-bind:style="{color: radType=='0' ? 'blue' : ''}"  for="radDeliID">{{$t('tab_delivery')}}</label>               
                            <input type="radio" id="radSaleTermID" value="1" v-model="radType">
                              <label class="px-1" v-bind:style="{color: radType=='1' ? 'blue' : ''}" for="radSaleTermID">{{$t('tab_sales_term')}}</label>
                            <input type="radio" id="radExtensID" value="2" v-model="radType">
                            <label class="px-1" v-bind:style="{color: radType=='2' ? 'blue' : ''}" for="radExtensID">{{$t('tab_extension_info')}}</label>
                            <input type="radio" id="radRemarkID" value="3" v-model="radType">
                            <label class="px-1" v-bind:style="{color: radType=='3' ? 'blue' : ''}" for="radRemarkID">{{$t('tab_remark')}}</label>
                            <!--<v-radio-group v-model="radType" row>
                              <v-radio label="Delivery" value="0"></v-radio>
                              <v-radio label="Discount" value="4"></v-radio>
                              <v-radio label="Sales Term" value="1"></v-radio>
                              <v-radio label="Extension Info" value="2"></v-radio>
                              <v-radio label="Remark" value="3"></v-radio>
                            </v-radio-group>-->
                          </v-col>
                          <v-col md="1" class="pt-0">
                            <BaseInput :label="$t('st_item_code')" v-model="modelMaster.ITEM_CODE" readonly />                    
                          </v-col>
                          <v-col md="4" class="pt-0">
                            <BaseInput :label="$t('st_item_nm')" v-model="modelMaster.ITEM_NAME" readonly />                    
                          </v-col>
                        </v-row>  
                      </v-card>
                    </v-row>
                    <!-- Delivery 1 -->                  
                    <v-row  align="center" justify="space-between" no-gutters class="clsDelivery" >
                      <v-col md="12" class="pa-2">
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="2" class="px-1 py-0">
                                <BaseInput :label="$t('deli_to_id')" v-model="modelMaster.DELI_TO_ID" readonly />       
                            </v-col>
                            <v-col md="4" class="px-1 py-0">
                                  <BaseInput :label="$t('deli_to_name')" v-model="modelMaster.DELI_TO_NAME" readonly >   
                                    <template v-slot:append>                            
                                      <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('DELI_TO')" />
                                    </template>
                                  </BaseInput>     
                            </v-col>
                            <v-col md="2" class="px-1 py-0">
                                  <BaseInput :label="$t('bill_to_id')" v-model="modelMaster.BILL_TO_ID"  readonly/>       
                            </v-col>
                            <v-col md="4" class="px-1 py-0">
                                  <BaseInput :label="$t('bill_to_name')" v-model="modelMaster.BILL_TO_NAME" readonly>   
                                    <template v-slot:append>                            
                                      <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('BILL_TO')" />
                                    </template>
                                  </BaseInput>                          
                            </v-col>
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-2">
                            <v-col md="3" class="pt-0">
                                <BaseSelect
                                    :label="$t('deli_method')"
                                    v-model="modelMaster.DELI_METHOD"
                                    :lstData="dataList.lstDeliMethod"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('DELI_METHOD')"
                                />
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseSelect
                                    :label="$t('deli_term')"
                                    v-model="modelMaster.DELI_TERM"
                                    :lstData="dataList.lstDeliTerm"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('DELI_TERM')"
                                />                     
                            </v-col> 
                            <v-col md="6" class="pt-0">
                              <BaseInput :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC" @click:clear="modelMaster.DELI_LOC = ''" />                     
                            </v-col>
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="3" class="pt-0">
                              <BaseSelect
                                    :label="$t('ex_nation')"
                                    v-model="modelMaster.EX_NATION"
                                    :lstData="dataList.lstExNation"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('EX_NATION')"
                                />   
                            </v-col>
                            <v-col md="3" class="pt-0">
                                <BaseSelect
                                    :label="$t('dest_nation')"
                                    v-model="modelMaster.DEST_NATION"
                                    :lstData="dataList.lstDestNation"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('DEST_NATION')"
                                />   
                            </v-col>
                            <v-col md="3" class="pt-0">
                                <BaseSelect
                                    :label="$t('ex_port')"
                                    v-model="modelMaster.EX_PORT"
                                    :lstData="dataList.lstExport"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('EX_PORT')"
                                />   
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseSelect
                                    :label="$t('dest_port')"
                                    v-model="modelMaster.DEST_PORT"
                                    :lstData="dataList.lstDestPort"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('DEST_PORT')"
                                />   
                            </v-col>                   
                            
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">                   
                            <v-col md="3" class="pt-0">
                              <BaseInput :label="$t('po_num')" v-model="modelMaster.PO_NO"/>                           
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseDatePicker :label="$t('po_dt')" v-model="modelMaster.PO_DATE" today />
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <v-row align="center" justify="space-between" class="pt-2">     
                                <v-col md="6" class="pt-0">
                                  <BaseDatePicker :label="$t('etd')" v-model="modelMaster.ETD" />
                                </v-col>
                                <v-col md="6" class="pt-0">
                                  <BaseDatePicker :label="$t('eta')" v-model="modelMaster.ETA" />
                                </v-col>
                              </v-row>
                            </v-col>  
                            <v-col md="3" class="pt-0">
                              <BaseSelect
                                    :label="$t('factory')"
                                    v-model="modelMaster.TLG_PR_FACTORY_PK"
                                    :lstData="dataList.lstFactoryMaster"
                                    item-text="TEXT"
                                    item-value="PK"
                                />                        
                            </v-col>
                          </v-row>
                      </v-col>
                    </v-row>
                    <!-- Discount  -->                  
                    <!-- Sales Term  -->
                    <v-row align="center" justify="space-between" no-gutters class="clsSales">  
                      <v-col md="12" class="pa-2">
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="4" class="pt-0">
                                <BaseSelect
                                    :label="$t('ord_type')"
                                    v-model="modelMaster.ORDER_TYPE"
                                    :lstData="dataList.lstOrdType"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('ORD_TYPE')"
                                />
                            </v-col>
                            <v-col md="4" class="pt-0">
                              <BaseSelect
                                    :label="$t('price_type')"
                                    v-model="modelMaster.PRICE_TYPE"
                                    :lstData="dataList.lstPriceType"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('PRICE_TYPE')"
                                />                      
                            </v-col>
                            <v-col md="4" class="pt-0">                      
                              <v-text-field :label="$t('emp_name')" v-model="modelMaster.EMP_NM" background-color="#CFD8DC"
                                  placeholder=" " readonly dense hide-details />
                            </v-col>
                            
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="4" class="pt-0">
                              <BaseSelect
                                    :label="$t('pay_method')"
                                    v-model="modelMaster.PAY_FORM"
                                    :lstData="dataList.lstPayMethod"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('PAY_METHOD')"
                                />                   
                            </v-col>
                            <v-col md="4" class="pt-0">
                              <BaseSelect
                                    :label="$t('pay_term')"
                                    v-model="modelMaster.PAY_TERM"
                                    :lstData="dataList.lstPayTerm"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('PAY_TERM')"
                                />                     
                            </v-col>
                            <v-col md="4" class="pt-0">
                                <BaseInput :label="$t('sale_rep')" v-model="modelMaster.SALE_REP"/>  
                            </v-col>
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="2" class="pt-0">
                              <BaseSelect
                                    :label="$t('ccy')"
                                    v-model="modelMaster.CCY_UNIT"
                                    :lstData="dataList.lstExRate"
                                    item-text="NAME"
                                    item-value="CODE"
                                />                        
                            </v-col>
                            <v-col md="2" class="pt-0">
                              <BaseInput :label="$t('ex_rate')" v-model="modelMaster.EXCHANGE_RATE" number="0" />                         
                            </v-col>
                            <v-col md="2" class="pt-0">
                              <BaseSelect
                                    :label="$t('disc_rate')"
                                    v-model="modelMaster.DISCOUNT_RATE"
                                    :lstData="dataList.lstDiscRate"
                                    item-text="NAME"
                                    item-value="CODE"
                                />                          
                            </v-col>
                            <v-col md="2" class="pt-0">
                              <BaseSelect
                                    :label="$t('tax_rate')"
                                    v-model="modelMaster.TAX_RATE"
                                    :lstData="dataList.lstTaxRate"
                                    item-text="NAME"
                                    item-value="CODE"
                                />   
                            </v-col>
                            <v-col md="4" class="pt-0">
                              <BaseInput :label="$t('buy_rep')" v-model="modelMaster.BUY_REP" />                       
                            </v-col>
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="3" class="pt-0">
                              <BaseInput :label="$t('ord_amt')" v-model="modelMaster.ORD_AMT" :number="formatNumber.ITEM_AMT" />                     
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseInput :label="$t('disc_amt')" v-model="modelMaster.TAX_AMT" :number="formatNumber.ITEM_AMT" />                     
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseInput :label="$t('tax_amt')" v-model="modelMaster.ORD_AMT" :number="formatNumber.TAX_AMT" />                     
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseInput :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" :number="formatNumber.TOTAL_AMT" />                     
                            </v-col>
                          </v-row>
                          
                      </v-col>                                              
                    </v-row>
                    <!-- Extension Info  -->
                    <v-row align="center" justify="space-between" no-gutters class="clsExtension" >  
                      <v-col md="12" class="pa-2">
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="3" class="pt-0">
                              <BaseSelect
                                    :label="$t('priority')"
                                    v-model="modelMaster.ORD_PRIORITY"
                                    :lstData="dataList.lstPriority"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('PRIORITY')"
                                />   
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseSelect
                                    :label="$t('prod_type')"
                                    v-model="modelMaster.PRO"
                                    :lstData="dataList.SALE_TYPE"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('PROD_TYPE')"
                                />   
                            </v-col>
                            <v-col md="3" class="pt-0">
                              <BaseSelect
                                    :label="$t('stock_type')"
                                    v-model="modelMaster.STOCK_TYPE"
                                    :lstData="dataList.lstStockType"
                                    item-text="NAME"
                                    item-value="CODE"
                                    :icon="true"
                                    @iconclick="onClickLabel('STOCK_TYPE')"
                                />                         
                            </v-col>
                            <v-col md="2" class="pt-0">  
                              <BaseInput :label="$t('contract_no')" v-model="modelMaster.CONTRACT_NO"/>                      
                            </v-col>
                            <v-col md="1" class="pt-0">
                              <BaseDatePicker :label="$t('contract_dt')" v-model="modelMaster.CONTRACT_DATE" />
                            </v-col>
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">  
                            <v-col md="4" class="pt-0">
                              <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('remark_1')" rows="3" clearable dense hide-details placeholder=" "  />                
                            </v-col>
                            <v-col md="4" class="pt-0">
                              <v-textarea v-model="modelMaster.ATT02" :label="$t('remark_2')" rows="3" clearable dense hide-details placeholder=" "  />                
                            </v-col>
                            <v-col md="4" class="pt-0">
                              <v-textarea v-model="modelMaster.ATT03" :label="$t('remark_3')" rows="3" clearable dense hide-details placeholder=" "  />                
                            </v-col>
                          </v-row>
                      </v-col>                        
                    </v-row>                  
                    <!-- Remark  -->
                    <v-row align="center" justify="space-between" no-gutters class="clsRemark"  > 
                      <v-col md="12" class="pa-2">
                          <v-row align="center" justify="space-between" class="pt-2">
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT05" :label="$t('remark_5')" rows="2" clearable dense hide-details placeholder=" "  />                     
                            </v-col>
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT06" :label="$t('remark_6')" rows="2" clearable dense hide-details placeholder=" "  />
                            </v-col>
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT07" :label="$t('remark_7')" rows="2" clearable dense hide-details placeholder=" "  />
                            </v-col>
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT08" :label="$t('remark_8')" rows="2" clearable dense hide-details placeholder=" "  />
                            </v-col>
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT09" :label="$t('remark_9')" rows="2" clearable dense hide-details placeholder=" "  />
                            </v-col>
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT10" :label="$t('remark_10')" rows="2" clearable dense hide-details placeholder=" "  />
                            </v-col>
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT11" :label="$t('remark_11')" rows="2" clearable dense hide-details placeholder=" "  />
                            </v-col>
                            <v-col md="3" class="pt-0" >
                              <v-textarea v-model="modelMaster.ATT12" :label="$t('remark_12')" rows="2" clearable dense hide-details placeholder=" "  />
                            </v-col>
                          </v-row>
                          <v-row align="center" justify="space-between" class="pt-0">
                            <v-col md="4" class="pt-0" >
                              <v-textarea v-model="modelMaster.PRODUCTION_MARKS" :label="$t('prod_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                            </v-col>    
                            <v-col md="4" class="pt-0" >
                              <v-textarea v-model="modelMaster.MARKING_MARKS" :label="$t('marking_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                            </v-col>  
                            <v-col md="4" class="pt-0" >
                              <v-textarea v-model="modelMaster.FINISHING_MARKS" :label="$t('finishing_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                            </v-col>                    
                          </v-row>      
                          <v-row align="center" justify="space-between" class="pt-2">  
                            <v-col md="6" class="pt-0" >
                              <v-textarea v-model="modelMaster.PACKING_MARKS" :label="$t('packing_remarks')" rows="3" clearable dense hide-details placeholder=" "  />
                            </v-col>    
                            <v-col md="6" class="pt-0" >
                              <v-textarea v-model="modelMaster.SHIPPING_MARKS" :label="$t('shipping_remarks')" rows="3" clearable dense hide-details  placeholder=" " />
                            </v-col>                         
                          </v-row>
                      </v-col>       
                    </v-row>               
                      
                    <v-row align="center" justify="space-between" no-gutters class="clsDetail" >  
                      <BaseTabs>
                        <BaseTab :name="$t('finish_good')">
                          <v-row align="center">  
                            <v-col md="3" class="py-0" align="left">
                              <v-row justify="begin" class="mr-1">                                                
                                <BaseButton icon_type="new" :btn_text="$t('so_item_price')" :disabled="isPopYN||isProcessing" @onclick="onClickButton('btnSOItemPrice')"/>
                                <BaseButton icon_type="new" :btn_text="$t('free_item')" :disabled="isPopYN||isProcessing" @onclick="onClickButton('btnFreeItem')"/>                      
                              </v-row>                       
                            </v-col>
                            <v-col md="2" class="py-0" align="center">
                              {{$t('item')}} {{txtRows}}          
                            </v-col>      
                            <v-col md="2" class="py-0">
                              {{$t('qty')}} {{txtQty}}
                            </v-col>   
                            <v-col  md="5" class="py-0" align="right"> 
                              <v-row justify="end" class="mr-1">                                                
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isPopYN||isProcessing" @onclick="onClickButton('btnSaveFinishGood')"/>
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isPopYN||isProcessing" @onclick="onClickButton('btnDelFinishGood')"/>                      
                              </v-row> 
                            </v-col> 
                          </v-row> 
                          <v-row>
                            <v-col md="12" class="pt-0">
                                  <DataGridView
                                    column-resizing-mode="widget"
                                    ref="refGrdFinishGood"                   
                                    sel_procedure="LG_SEL_2010021_2_NOCACHE"
                                    upd_procedure="LG_UPD_2010021_2"
                                    select_mode="MultipleHideBox"
                                    :auto_load="false"
                                    @setDataSource="onAfterLoadGrid(1)"
                                    :max_height="heightGridDetail"
                                    @row-updated="onCheckUpdated"
                                    @cellDblClick="onCellDbClick"
                                    :filter_paras="[
                                          this.modelMaster.PK                       
                                      ]"                   
                                    :update_paras="[ 
                                      'PK','TLG_CO_SALEORDER_M_PK','SO_ITEM_NO','SEQ_NUM','TLG_KL_RF_DESIGN_MAP_PK','TLG_MA_MOLD_PK','MOLD_CODE','TLG_IT_ITEM_PK','ITEM_CODE','ITEM_NAME',
                                      'CUST_ITEM_NM','ST_UOM','ST_ORD_QTY','REF_UNIT_PRICE','ORD_UOM','ORD_UNIT','ORD_QTY','UNIT_PRICE','LOT_UNIT','LOT_QTY','LOT_UOM','ITEM_AMOUNT','DISCOUNT_AMOUNT','TAX_AMOUNT','TOTAL_AMOUNT',
                                      'SALE_UNIT_PRICE','SALE_AMOUNT','ITEM_ETD','ITEM_ETA','DESCRIPTION','ITEM_TYPE','P_31','REF01_UOM','REF01_RATE','REF01_UNIT_PRICE',
                                      'REF01_QTY','REF02_UOM','REF02_RATE','REF02_UNIT_PRICE','REF02_QTY','REF03_UOM','REF03_RATE','REF03_UNIT_PRICE','REF03_QTY'                                     
                                      ]"
                                  :header="[  
                                    {dataField: 'PK',caption: 'pk', allowEditing: false, visible: false }, 
                                    {dataField: 'TLG_CO_SALEORDER_M_PK',caption: 'TLG_CO_SALEORDER_M_PK', allowEditing: false, visible: false }, 
                                    {dataField: 'SO_ITEM_NO',caption: this.$t('so_item_no'), allowEditing: false}, 
                                    {dataField: 'SEQ_NUM',caption: this.$t('seq'), allowEditing: true }, 
                                    {dataField: 'TLG_KL_RF_DESIGN_MAP_PK',caption: this.$t('design_no'), allowEditing: false, visible: false },                          
                                    {dataField: 'TLG_MA_MOLD_PK',caption: 'TLG_MA_MOLD_PK', allowEditing: false, visible: false }, 
                                    {dataField: 'MOLD_CODE',caption: this.$t('mold_code'), allowEditing: false, visible: isShowMold },
                                    {dataField: 'TLG_IT_ITEM_PK',caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false },
                                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, fixed: true},  
                                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                                    {dataField: 'CUST_ITEM_NM',caption: this.$t('cust_item'), allowEditing: false },
                                    {dataField: 'ST_UOM',caption: this.$t('item_uom'), allowEditing: false},    

                                    {dataField: 'ST_ORD_QTY',caption: this.$t('item_qty'), allowEditing: false, formatFloat: formatNumber.ST_QTY},
                                    {dataField: 'REF_UNIT_PRICE',caption: this.$t('u_price'), allowEditing: false, formatFloat: formatNumber.ORD_UNIT_PRICE },
                                    {dataField: 'ORD_UOM',caption: this.$t('ord_uom'), allowEditing: false},  
                                    {dataField: 'ORD_UNIT',caption: this.$t('ord_uom_unit'), allowEditing: false, formatFloat: 2 },                                                                                                   
                                    {dataField: 'ORD_QTY',caption: this.$t('ord_qty'), allowEditing: true, formatFloat: formatNumber.ORD_QTY },
                                    {dataField: 'UNIT_PRICE',caption: this.$t('ord_u_price'), allowEditing: true, formatFloat: formatNumber.ORD_UNIT_PRICE },
                                    {dataField: 'LOT_UNIT',caption: this.$t('lot_unit'), allowEditing: false, visible: false },
                                    {dataField: 'LOT_QTY',caption: this.$t('lot_qty'), allowEditing: false, visible: false, formatFloat: formatNumber.LOT_QTY },
                                    {dataField: 'LOT_UOM',caption: this.$t('_uom'), allowEditing: false, visible: false },
                                    {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amt'), allowEditing: false, formatFloat: formatNumber.ITEM_AMT},
                                    {dataField: 'DISCOUNT_AMOUNT',caption: this.$t('dis_amt'), allowEditing: false, formatFloat: formatNumber.ITEM_AMT },
                                    {dataField: 'TAX_AMOUNT',caption: this.$t('tax_amt'), allowEditing: false, formatFloat: formatNumber.TAX_AMT },
                                    {dataField: 'TOTAL_AMOUNT',caption: this.$t('total_amt'), allowEditing: false, formatFloat: formatNumber.TOTAL_AMT },
                                    {dataField: 'SALE_UNIT_PRICE',caption: this.$t('sale_u_price'), allowEditing: false, formatFloat: formatNumber.ORD_UNIT_PRICE },
                                    {dataField: 'SALE_AMOUNT',caption: this.$t('sale_amount'), allowEditing: false, formatFloat: formatNumber.TOTAL_AMT },
                                    
                                    {dataField: 'ITEM_ETD',caption: this.$t('etd_date'), allowEditing: true, dataType:'date' },                                          
                                    {dataField: 'ITEM_ETA',caption: this.$t('etd_date'), allowEditing: true, dataType:'date' },
                                    
                                    {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },  
                                    {dataField: 'ITEM_TYPE',caption: this.$t('_item_type'), allowEditing: false, visible: false },  
                                    {dataField: 'P_31',caption: this.$t('_levl'), allowEditing: false, visible: false },

                                    {dataField: 'REF01_UOM',caption: this.$t('ref01_uom'), allowEditing: false, visible: false },
                                    {dataField: 'REF01_RATE',caption: this.$t('ref01_rate'), allowEditing: false, visible: false,  formatFloat: 2 },
                                    {dataField: 'REF01_UNIT_PRICE',caption: this.$t('ref01_unit_price'), allowEditing: false, visible: false, formatFloat: 2 }, 
                                    {dataField: 'REF01_QTY',caption: this.$t('ref01_qty'), allowEditing: false, visible: false, formatFloat: 2 }, 
                                    {dataField: 'REF02_UOM',caption: this.$t('ref02_uom'), allowEditing: false, visible: false },
                                    {dataField: 'REF02_RATE',caption: this.$t('ref02_rate'), allowEditing: false, visible: false,  formatFloat: 2 },
                                    {dataField: 'REF02_UNIT_PRICE',caption: this.$t('ref02_unit_price'), allowEditing: false, visible: false, formatFloat: 2 }, 
                                    {dataField: 'REF02_QTY',caption: this.$t('ref02_qty'), allowEditing: false, visible: false, formatFloat: 2 }, 
                                    {dataField: 'REF03_UOM',caption: this.$t('ref03_uom'), allowEditing: false, visible: false },
                                    {dataField: 'REF03_RATE',caption: this.$t('ref03_rate'), allowEditing: false, visible: false,  formatFloat: 2 },
                                    {dataField: 'REF03_UNIT_PRICE',caption: this.$t('ref03_unit_price'), allowEditing: false, visible: false, formatFloat: 2 },       
                                    {dataField: 'REF03_QTY',caption: this.$t('ref03_qty'), allowEditing: false, visible: false, formatFloat: 2 }, 

                                  ]"                        
                                  />
                            </v-col>
                          </v-row>                  
                        </BaseTab>
                        <BaseTab :name="$t('services')">
                          <v-row>  
                            <v-col md="7" class="py-0"> 
                            </v-col>   
                            <v-col  md="5" class="py-0" align="right"> 
                              <v-row justify="end" class="mr-1"> 
                                <BaseButton icon_type="new" :btn_text="$t('btn_adddetail')" :disabled="isPopYN||isProcessing" @onclick="onClickButton('btnAddService')"/>                                               
                                <BaseButton icon_type="save" :btn_text="$t('btn_save')" :disabled="isPopYN||isProcessing" @onclick="onClickButton('btnSaveService')"/>
                                <BaseButton icon_type="delete" :btn_text="$t('btn_del')" :disabled="isPopYN||isProcessing" @onclick="onClickButton('btnDelService')"/>                      
                              </v-row> 
                            </v-col> 
                          </v-row> 
                          <v-row>
                              <v-col md="12" class="pt-0">
                                  <DataGridView
                                    column-resizing-mode="widget"
                                    ref="refGrdService"                   
                                    sel_procedure="LG_SEL_2010021_3_NOCACHE"
                                    upd_procedure="LG_UPD_2010021_3"
                                    select_mode="MultipleHideBox"
                                    :auto_load="false"
                                    @setDataSource="onAfterLoadGrid(2)"
                                    :max_height="heightGridDetail"
                                    @row-updated="onCheckUpdatedService"
                                    @cellDblClick="onCellDbClick"
                                    :filter_paras="[
                                          this.modelMaster.PK                       
                                      ]"                   
                                    :update_paras="[ 
                                      'PK','TLG_CO_SALEORDER_M_PK','TLG_IT_ITEM_PK','SO_ITEM_NO','SEQ_NUM','REF_NO','ITEM_CODE','CUST_ITEM_NM','ORD_QTY','ORD_UOM','UNIT_PRICE','ITEM_AMOUNT'                                     
                                      ]"
                                  :header="[  
                                    {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, visible: false }, 
                                    {dataField: 'TLG_CO_SALEORDER_M_PK',caption: 'TLG_CO_SALEORDER_M_PK', allowEditing: false, visible: false }, 
                                    {dataField: 'TLG_IT_ITEM_PK',caption: 'TLG_IT_ITEM_PK', allowEditing: false, visible: false },
                                    {dataField: 'SO_ITEM_NO',caption: this.$t('so_item_no'), allowEditing: false}, 
                                    {dataField: 'SEQ_NUM',caption: this.$t('seq'), allowEditing: false}, 
                                    {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false},                            
                                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                                    {dataField: 'CUST_ITEM_NM',caption: this.$t('cust_item'), allowEditing: false },

                                    {dataField: 'ORD_QTY',caption: this.$t('qty'), allowEditing: true, formatFloat: 0 },    
                                    {dataField: 'ORD_UOM',caption: this.$t('uom'), allowEditing: false},  
                                    {dataField: 'UNIT_PRICE',caption: this.$t('u_price'), allowEditing: true, formatFloat: 2 },                                                                                                   
                                    {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amt'), allowEditing: false, formatFloat: 2 }                          
                                  ]"                        
                                  />
                            </v-col>
                          </v-row>                  
                        </BaseTab>
                      </BaseTabs>    
                    </v-row>
              
              </v-card>
              </v-col>       
            </v-row> 
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog>

    <v-dialog max-width="500" v-model="isShowReportDialog">
      <v-card v-resize="onResize">
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("report_dialog") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="isShowReportDialog = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-1">
          <v-container>
            <v-row no-gutters>
              <v-col md="12" class="pa-1">
                <v-card  class="pa-1" outlined tile>
                  <v-row align="center" justify="space-between" class="pt-2">
                    <v-col class="px-1 py-2" md="8">
                      <v-select v-model="modelSearch.REPORT" :items="dataList.lstReport" item-text="CODEDESC" item-value="CODEKEY"
                          placeholder=" " :label="$t('report')" persistent-hint dense hide-details />
                    </v-col>
                    <v-col class="px-1 py-2" md="4">
                      <v-btn icon tile color="success" :disabled="isProcessing"  @click="onClickButton('btnPrint')" dark>
                        <v-icon>mdi-file-excel</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    <so-item-price-dialog ref="refSOItemPriceDialog"  @callBackData="callBackSOItemPrice" />
    <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
    <billto-dialog ref="billtoDialog" @callBackData="mappingBillTo" />
    <deli-loc-dialog ref="delilocdialog" @returnPartnerLocInfo="mappingDeliLoc" />
    <employee-dialog ref="employeeDialog" @callBackData="mappingEmp" />
    <alert-dialog ref="alertDialog" />
    <logistic-code-dialog ref="refLogisticCode"  @callBackData="callBackLogisticCode" />
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem" />
    <free-item-dialog ref="refFreeItemServiceDialog"  @callBackData="callBackFreeItemService" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <submit-dialog ref="refSubmitConfirm"  @onConfirm="onSubmit()" />
  </v-container>  
</template> 
 
<script>
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from '@/components/dialog/PartnerDialog';
import PartnerLocDialog from '@/components/dialog/PartnerLocDialog';
import EmployeeDialog from '@/components/dialog/EmployeeDialog';
import AlertDialog from '@/components/dialog/AlertDialog'
import LogisticCodeDialog from '@/components/dialog/CommonCodeDialog'
import FreeItemDialog from '@/components/dialog/FreeItemDialog_V2'
import SOItemPrice from '@/pages/20/10/2010021_POP01'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
export default {
  layout: 'default',
  middleware: 'user',

  components: {     
    'date-picker': DatePicker,
    'partner-dialog' : PartnerDialog,
    'billto-dialog' : PartnerDialog,
    'deli-loc-dialog' :PartnerLocDialog,
    'employee-dialog' :EmployeeDialog,
    'alert-dialog': AlertDialog,
    'logistic-code-dialog': LogisticCodeDialog,
    'free-item-dialog': FreeItemDialog,
    'so-item-price-dialog': SOItemPrice,
    'confirm-dialog': ConfirmDialog,
    'submit-dialog': ConfirmDialog,
  },

  data: () => ({
    dialogIsShow:false,
    objClick: "",
    isShowMold: false,
    radType:'',
    submitType: '',

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false,
                    DC_RATE_1: false, DC_RATE_2: false, DC_RATE_3: false, DC_RATE_4: false, 
                    DC_AMT_1: false, DC_AMT_2: false, DC_AMT_3: false, DC_AMT_4: false, DC_AMT_TT: false},

    modelSearch: { FROM_DT: "", TO_DT: "", SLIP_NO: "", SEARCH_NO: "", STATUS: "", USER_YN: "Y", FACTORY: "", REPORT: ""},

    modelMaster: {                                  
                 ACTION: "", PK: "", ORDER_DT: "", SLIP_NO: "", STATUS: "", TLG_IT_STITEM_PK: "", ITEM_CODE: "", ITEM_NAME: "", BILL_TO_PK: "", 
                  BILL_TO_ID: "", BILL_TO_NAME: "", DELI_TO_PK: "", DELI_TO_ID: "", DELI_TO_NAME: "", DELI_METHOD: "", DELI_TERM: "", DELI_LOC_PK: "", DELI_LOC: "",
                  EX_NATION: "", DEST_NATION: "", PO_NO: "", EX_PORT: "", DEST_PORT: "", PO_DATE: "", ORDER_TYPE: "", PRICE_TYPE: "", PAY_FORM: "", PAY_TERM: "",
                  EMP_PK: "", EMP_NM: "", ORD_AMT: 0, TAX_AMT: 0, TOTAL_AMT: 0, TAX_RATE: 0, CCY_UNIT: "", EXCHANGE_RATE: 1, SALE_REP: "",
                  BUY_REP: "", ORD_PRIORITY: "", SALE_TYPE: "", STOCK_TYPE: "", DESCRIPTION: "", ATT01: "", ATT02: "", CONTRACT_NO: "", CONTRACT_DATE: "", ATT05: "",
                  ATT06: "", ATT07: "", ATT08: "", ATT09: "", ATT10: "", ATT11: "", ATT12: "", ETD: "", ETA: "", DISCOUNT_AMOUNT: "", DISCOUNT_RATE: "",
                  PRODUCTION_MARKS: "",MARKING_MARKS: "",FINISHING_MARKS: "",PACKING_MARKS: "",SHIPPING_MARKS: "",TLG_PR_FACTORY_PK: ""                  
                  },


    dataList: {lstFactory: [], lstStockType:[], lstProType:[],lstPriority:[],lstDiscRate:[],lstTaxRate:[],lstExRate:[],lstPayTerm:[],
              lstPayMethod:[], lstPriceType:[],lstOrdType:[],lstDestPort:[],lstExport:[], lstFactoryMaster:[], lstDestNation:[], lstExNation:[],
              lstDeliTerm:[], lstDeliMethod:[], lstStatus:[], lstReport: []},
    dsGrdSearch: [],
    dsGrdFinishGood:[],
    dsGrdService:[],
    txtQty: 0,
    txtRows: 0,
    isShowSOItemPriceDialog: false,
    isShowLeft:true,
    cols_right:9,
    cols_left:3,
    isPopYN:false,
    isEnabled: true,
    isShowColFinishGoods: false,
    isShowReportDialog: false,

    formatNumber: { ORD_QTY: 0, ORD_UNIT_PRICE: 0, ITEM_AMT: 0, TAX_AMT: 0, TOTAL_AMT: 0,
                    ST_QTY: 0, ORD_UNIT: 0, LOT_UNIT: 0, LOT_QTY: 0, DISCOUNT_QTY: 0, 
                    MASK_ORD_QTY: "###,###,###", MASK_UNIT_PRICE: "###,###,###", MASK_ITEM_AMT: "###,###,###", MASK_TAX_AMT: "###,###,###", 
                    MASK_TOTAL_AMT: "###,###,###", MASK_ST_QTY: "###,###,###", MASK_ORD_UNIT: "###,###,###", MASK_LOT_UNIT: "###,###,###", 
                    MASK_LOT_QTY: "###,###,###", MASK_DISCOUNT_AMT: "###,###,###"},
  }),
 
  computed: {
    user() { return this.$store.getters["auth/user"] },
    heightGridLeft() { return this.windowHeight * 0.62 },
    heightGridDetail() { return this.windowHeight * 0.45 + (this.radType == '4' ? -50:0)},
    heightGridSOItemPriceSearch() { return this.windowHeight-700 },
    heightGridSOItemPriceSelected() { return this.windowHeight-700 },
  },
  mounted() {    
    this.getListCodes();
    let today = new Date();
    this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.EMP_NM = this.user.EMP_ID+" - "+ this.user.USER_NAME;
  },
  created() {       
    let today = new Date();
    this.lstCompany = this.user.TCO_COMPANY_PK;
    this.radType = "0";
    this.modelMaster.DC_TYPE_10 = this.$t("type_10");
    this.modelMaster.DC_TYPE_20 = this.$t("type_20");
    this.modelMaster.DC_TYPE_30 = this.$t("type_30");
  },
  watch: {
     radType(value)
     {       
       this.onShowMaster(value)
     },
     "modelMaster.DELI_TO_PK"(val){
       if (this._hasValue(val))
       {
         this.onChangeFormat("select");
       }       
     },
      "modelMaster.ORDER_TYPE"(val){
         this.isShowMold = (val == '20' ? true:false);               
     },
     isShowMold(val)
     {       
         this.$refs.refGrdFinishGood.reRender();
     },
   },
  methods: {
       onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        switch (_event.column.dataField) {
        case "MEASURE_ITEM_NM":  
        case "LABEL_ITEM_NM": 
        case "STICKER_STICK_NM":                  
            //this.$refs.refFreeItem2Dialog.dialogIsShow = true;                             
        break;
       
        }                 
    }, 

    onAfterLoadGrid(id)
    {
      if (id == 1)
      {
        this.txtRows = this.$refs.refGrdFinishGood.getDataSource().length;
        let total_qty = 0;
        for (var i=0 ; i<this.txtRows; i++)
				{
					total_qty = total_qty + Number(this.$refs.refGrdFinishGood.getDataSource()[i].ORD_QTY);					 
				}

				this.txtQty = total_qty;
      }
    },
    async getListCodes() {
      //this.LG_LST_2010020(["FACTORY",this.user.TCO_COMPANY_PK, this.user.PK]);
      //this.LG_LST_2010020(["REPORT",this.user.TCO_COMPANY_PK, this.user.PK]);
      this.dataList.lstFactory = await this._getFactoryByUsery(this.user.PK, this.user.PR_LEVEL);      
      this.dataList.lstFactory.unshift({PK: "", TEXT: ""});
      this.dataList.lstFactoryMaster = [...this.dataList.lstFactory];
      this.modelSearch.FACTORY = '';

      let lstCommoncode = await this._getCommonCode2( ['LG2010020','LGCM0250','LGCM0260','LGCM0210','IEBS0020','LGCM0220',
                                                      'IEBS0021','LGSA1020','LGCM0130','LGCM0110','LGCM0120', 'LG201002A',
                                                      'LGCM0100','LGSA1060','LGSA1040','LGSA1030','LGSA1050'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstStatus = lstCommoncode[0];
      this.dataList.lstDeliMethod = lstCommoncode[1];
      this.dataList.lstDeliTerm = lstCommoncode[2];
      this.dataList.lstExNation = lstCommoncode[3];
      this.dataList.lstExport = lstCommoncode[4];
      this.dataList.lstDestNation = lstCommoncode[5];
      this.dataList.lstDestPort = lstCommoncode[6];
      this.dataList.lstOrdType = lstCommoncode[7];
      this.dataList.lstPriceType = lstCommoncode[8];
      this.dataList.lstPayMethod = lstCommoncode[9];
      this.dataList.lstPayTerm = lstCommoncode[10];
      this.dataList.lstTaxRate = lstCommoncode[11];
      this.dataList.lstExRate = lstCommoncode[12];
      this.dataList.lstDiscRate = lstCommoncode[13];
      this.dataList.lstPriority = lstCommoncode[14];
      this.dataList.lstProType = lstCommoncode[15];
      //this.dataList.lstDiscRate = lstCommoncode[16];
      this.dataList.lstStockType = lstCommoncode[16];

      this.dataList.lstStatus.unshift({CODE: "", NAME: ""});
      /*this.dataList.lstStatus = await this._getCommonCode( 'LG2010020',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDeliMethod = await this._getCommonCode( 'LGCM0250',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDeliTerm = await this._getCommonCode( 'LGCM0260',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExNation = await this._getCommonCode( 'LGCM0210',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExport = await this._getCommonCode( 'IEBS0020',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDestNation = await this._getCommonCode( 'LGCM0220',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDestPort = await this._getCommonCode( 'IEBS0021',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstOrdType = await this._getCommonCode( 'LGSA1020',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPriceType = await this._getCommonCode( 'LGCM0130',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPayMethod = await this._getCommonCode( 'LGCM0110',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPayTerm = await this._getCommonCode( 'LGCM0120',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstTaxRate = await this._getCommonCode( 'LG201002A',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstExRate = await this._getCommonCode( 'LGCM0100',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstDiscRate = await this._getCommonCode( 'LGSA1060',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPriority = await this._getCommonCode( 'LGSA1040',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstProType = await this._getCommonCode( 'LGSA1030',  this.user.TCO_COMPANY_PK  );
      this.dataList.lstStockType = await this._getCommonCode( 'LGSA1050',  this.user.TCO_COMPANY_PK  );*/

      
    },
    resetInputData(){
      let oldFactory = this.modelMaster.TLG_PR_FACTORY_PK;
      this.modelMaster.PK = "";
      this.modelMaster = { ACTION: "", PK: "", ORDER_DT: "", SLIP_NO: "", STATUS: "", TLG_IT_STITEM_PK: "", ITEM_CODE: "", ITEM_NAME: "", BILL_TO_PK: "", 
                  BILL_TO_ID: "", BILL_TO_NAME: "", DELI_TO_PK: "", DELI_TO_ID: "", DELI_TO_NAME: "", DELI_METHOD: "", DELI_TERM: "", DELI_LOC_PK: "", DELI_LOC: "",
                  EX_NATION: "", DEST_NATION: "", PO_NO: "", EX_PORT: "", DEST_PORT: "", PO_DATE: "", ORDER_TYPE: "", PRICE_TYPE: "", PAY_FORM: "", PAY_TERM: "",
                  EMP_PK: "", EMP_NM: "", ORD_AMT: 0, TAX_AMT: 0, TOTAL_AMT: 0, TAX_RATE: 0, CCY_UNIT: "", EXCHANGE_RATE: 1, SALE_REP: "",
                  BUY_REP: "", ORD_PRIORITY: "", SALE_TYPE: "", STOCK_TYPE: "", DESCRIPTION: "", ATT01: "", ATT02: "", CONTRACT_NO: "", CONTRACT_DATE: "", ATT05: "",
                  ATT06: "", ATT07: "", ATT08: "", ATT09: "", ATT10: "", ATT11: "", ATT12: "", ETD: "", ETA: "", DISCOUNT_AMOUNT: "", DISCOUNT_RATE: "",
                  PRODUCTION_MARKS: "",MARKING_MARKS: "",FINISHING_MARKS: "",PACKING_MARKS: "",SHIPPING_MARKS: "",TLG_PR_FACTORY_PK: ""};
     
      this.modelMaster.TLG_PR_FACTORY_PK = oldFactory; 
      this.modelMaster.ORDER_DT = this._CurrentDate('');
      this.modelMaster.ETD = this._CurrentDate('');
      this.modelMaster.ETA = this._CurrentDate('');

      this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.EMP_NM = this.user.EMP_ID+" - "+ this.user.USER_NAME;

      this.$refs.refGrdFinishGood.Clear();
      this.$refs.refGrdService.Clear();
    },
    onShowMaster(value)
    {
      $(".clsDelivery").hide()
      $(".clsSales").hide()
      $(".clsExtension").hide()
      $(".clsRemark").hide()
      $(".clsDiscount").hide()
      $(".clsDetail").show()
      switch(value)
      {
        case "0" :        
           $(".clsDelivery").show() ;break;
        case "1" : $(".clsSales").show() ;break;
        case "2" : $(".clsExtension").show() ;break;
        case "3" : 
          $(".clsRemark").show(); 
          $(".clsDetail").hide();        
        break;
        case "4" :        
           $(".clsDiscount").show() ;break;
      }
    },
    OnRowPrepared(e)
    {          
      if (e.rowType === "data")  
      {                
        switch(e.data.STATUS)
        {
          case '00':
            e.rowElement.style.color = 'red'
            e.rowElement.style.backgroundColor = 'white'
            break;
          case '10':
            e.rowElement.style.color = 'red'
            e.rowElement.style.backgroundColor = 'white'
            break;
          case '20':
            e.rowElement.style.backgroundColor = '#e2efda'
            break;
          case '30':
            e.rowElement.style.backgroundColor = '#ffff00'
            break;
          case '40':
            e.rowElement.style.backgroundColor = '#f2f2f2'
            break;
                   
        }  
      }                                    
    },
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
    mappingPartner(item) {      
      if(item){    
        this.modelMaster.DELI_TO_PK = item.PK;
        this.modelMaster.DELI_TO_ID = item.PARTNER_ID;
        this.modelMaster.DELI_TO_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;

        if(!this._hasValue(this.modelMaster.BILL_TO_PK)){
          this.modelMaster.BILL_TO_PK = item.PK;
          this.modelMaster.BILL_TO_ID = item.PARTNER_ID;
          this.modelMaster.BILL_TO_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;
          this.DSO_GRD_2010021_3("select");
        }
      }
    },
    
    onClearDeliTo()
    {
      this.modelMaster.DELI_TO_PK = '';
      this.modelMaster.DELI_TO_ID = '';
      this.modelMaster.DELI_TO_NAME = '';
    },
    mappingBillTo(item) {  
      if(item){          
        this.modelMaster.BILL_TO_PK = item.PK;
        this.modelMaster.BILL_TO_ID = item.PARTNER_ID;
        this.modelMaster.BILL_TO_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;

        this.DSO_GRD_2010021_3("select");
      }
    },

    onClearBillTo()
    {
      this.modelMaster.BILL_TO_PK = "";
      this.modelMaster.BILL_TO_ID = "";
      this.modelMaster.BILL_TO_NAME = "";
    },
    openDeliLoc() {          
      this.$refs.delilocdialog.dialogIsShow = true
      this.$refs.delilocdialog.selectedCompany = this.user.TCO_COMPANY_PK           
      this.$refs.delilocdialog.partnerPK = this.deli_to_m_pk 

    },
    mappingDeliLoc(item) {    
      if(item){        
        this.modelMaster.DELI_LOC_PK = item.PK;
        this.modelMaster.DELI_LOC = item.LOC_NM;
      }
    },

    onClearDeliLoc()
    {
      this.modelMaster.DELI_LOC_PK = "";
      this.modelMaster.DELI_LOC = "";
    },     
        

    openEmployeeDialog() {       
      this.$refs.employeeDialog.dialogIsShow = true
    },   

    onClearEmployee()
    {
      this.modelMaster.EMP_PK = '';
      this.modelMaster.EMP_NM = '';
    },
    mappingEmp(item) {    
      if(item){  
        this.modelMaster.EMP_PK = item.PK;
        this.modelMaster.EMP_NM = item.EMP_ID+" - "+item.FULL_NAME;
      }
    },
    onLpad(xval)
    {
        var l_result;
        if(xval<10)
        {
            l_result='000'+xval+'0';
        }
        else if(xval<100)
        {
            l_result='00'+xval+'0';
        }
        else if(xval<1000)
        {
            l_result='0'+xval+'0';
        }
        return l_result;
    },
    callBackSOItemPrice(objData){
      if(objData){
        objData.forEach(item => {
          let seq = this.onLpad(this.$refs.refGrdFinishGood.getDataSource().length + 1, 5);
          let insertRow = {};
          insertRow.PK = this._uniqueID(); 
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO+"-"+seq;
          insertRow.SEQ_NUM = seq;
          insertRow.TLG_KL_RF_DESIGN_MAP_PK = "";
          insertRow.TLG_MA_MOLD_PK = "";
          insertRow.MOLD_CODE = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.ST_UOM = item.ORD_UOM;
          insertRow.ST_ORD_QTY = 0;
          insertRow.REF_UNIT_PRICE = "";
          insertRow.ORD_UOM = item.ORD_UOM;
          insertRow.ORD_UNIT = item.ORD_MIN_QTY;
          insertRow.ORD_QTY = 0;
          insertRow.UNIT_PRICE = item.UNIT_PRICE;
          insertRow.LOT_UNIT = "";
          insertRow.LOT_QTY = "";
          insertRow.LOT_UOM = "";
          insertRow.ITEM_AMOUNT = 0;
          insertRow.DISCOUNT_AMOUNT = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.SALE_UNIT_PRICE = item.UNIT_PRICE;
          insertRow.SALE_AMOUNT = 0;
          insertRow.ITEM_ETD = this.modelMaster.ETD.replace(/-/g,"");
          insertRow.ITEM_ETA = this.modelMaster.ETA.replace(/-/g,"");

          insertRow.DESCRIPTION = "";
          insertRow.ITEM_TYPE = "";
          insertRow.REF01_UOM = item.REF_UOM_1;
          insertRow.REF01_RATE = item.REF_UOM_RATE_1;
          insertRow.REF01_UNIT_PRICE = 0;
          insertRow.REF01_QTY = 0;

          insertRow.REF02_UOM = item.REF_UOM_2;
          insertRow.REF02_RATE = item.REF_UOM_RATE_2;
          insertRow.REF02_UNIT_PRICE = 0;
          insertRow.REF02_QTY = 0;

          insertRow.REF03_UOM = item.REF_UOM_3;
          insertRow.REF03_RATE = item.REF_UOM_RATE_3;
          insertRow.REF03_UNIT_PRICE = 0;
          insertRow.REF03_QTY = 0;
          insertRow.PRICE_TYPE = item.PRICE_TYPE_CODE;
         
          this.calculateAmt(insertRow);
          this.$refs.refGrdFinishGood.addRowStruct(insertRow); 
        });
      }
    },
    callBackFreeItem(objData){
      if(objData){
        objData.forEach(item => {
          let seq = this.onLpad(this.$refs.refGrdFinishGood.getDataSource().length + 1, 5);
          let insertRow = {};
          insertRow.PK = this._uniqueID(); 
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO+"-"+seq;
          insertRow.SEQ_NUM = seq;
          insertRow.TLG_KL_RF_DESIGN_MAP_PK = "";
          insertRow.TLG_MA_MOLD_PK = "";
          insertRow.MOLD_CODE = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = item.CUST_ITEM_CODE;
          insertRow.ST_UOM = item.UOM;
          insertRow.ST_ORD_QTY = 0;
          insertRow.REF_UNIT_PRICE = "";
          insertRow.ORD_UOM = item.UOM;
          insertRow.ORD_MIN_QTY = 1;
          insertRow.ORD_QTY = 0;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.LOT_UNIT = "";
          insertRow.LOT_QTY = "";
          insertRow.LOT_UOM = "";
          insertRow.ITEM_AMOUNT = 0;
          insertRow.DISCOUNT_AMOUNT = 0;
          insertRow.TAX_AMOUNT = 0;
          insertRow.TOTAL_AMOUNT = 0;
          insertRow.SALE_UNIT_PRICE = item.SALE_PRICE;
          insertRow.SALE_AMOUNT = 0;
          insertRow.ITEM_ETD = this.modelMaster.ETD.replace(/-/g,"");
          insertRow.ITEM_ETA = this.modelMaster.ETA.replace(/-/g,"");

          insertRow.DESCRIPTION = "";
          insertRow.ITEM_TYPE = "";
          insertRow.REF01_UOM = item.UOM_01;
          insertRow.REF01_RATE = item.RATE_01;
          insertRow.REF01_UNIT_PRICE = item.UNIT_PRICE_01;
          insertRow.REF01_QTY = 0;

          insertRow.REF02_UOM = item.UOM_02;
          insertRow.REF02_RATE = item.RATE_02;
          insertRow.REF02_UNIT_PRICE = item.UNIT_PRICE_02;
          insertRow.REF02_QTY = 0;

          insertRow.REF03_UOM = item.UOM_03;
          insertRow.REF03_RATE = item.RATE_03;
          insertRow.REF03_UNIT_PRICE = item.UNIT_PRICE_03;
          insertRow.REF03_QTY = 0;

          this.calculateAmt(insertRow);
          this.$refs.refGrdFinishGood.addRowStruct(insertRow); 
        });
      }
    },
    callBackFreeItemService(objData){
      if(objData){
        objData.forEach(item => {
           let seq = ((this.$refs.refGrdService.getDataSource().length + 1)+"").padStart(2, '0');
          let insertRow = {};
          insertRow.PK = "";
          insertRow.TLG_CO_SALEORDER_M_PK = this.modelMaster.PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.SO_ITEM_NO = this.modelMaster.SLIP_NO+""+seq;
          insertRow.SEQ_NUM = seq;
          insertRow.REF_NO = "";
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.CUST_ITEM_NM = "";
          insertRow.ORD_QTY = 0;
          insertRow.ORD_UOM = item.UOM;
          insertRow.UNIT_PRICE = item.SALE_PRICE;
          insertRow.ITEM_AMOUNT = 0;

          this.$refs.refGrdService.addRowStruct(insertRow); 
        });
      }
    },
    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'DELI_TO':
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'BILL_TO':
          this.$refs.billtoDialog.dialogIsShow = true;
          break;
        case 'DELI_METHOD':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGCM0250";
          break;
        case 'DELI_TERM':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGCM0260";
          break;
        case 'EX_NATION':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGCM0210";
          break;
        case 'DEST_NATION':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGCM0220";
          break;
        case 'EX_PORT':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "IEBS0020";
          break;
        case 'DEST_PORT':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "IEBS0021";
          break;
        case 'ORD_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGSA1020";
          break;
        case 'PRICE_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGCM0130";
          break;
        case 'PAY_METHOD':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGCM0110";
          break;
        case 'PAY_TERM':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGCM0120";
          break;
        case 'PRIORITY':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGSA1040";
          break;
        case 'PROD_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGSA1030";
          break;
        case 'STOCK_TYPE':
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.editable = true;
          this.$refs.refLogisticCode.parentcode= "LGSA1050";
          break;
        case 'SOITEMPRICE_CUST':
          this.$refs.SOItemPrice_CustDialog.dialogIsShow = true;
          break;
      }
    },
    onClickButton(obj){
      if (obj != 'btnAgreeCF')
      {
        this.objClick = obj;
      }
      switch(obj){
        case 'btnSearch':
          //this.DSO_GRD_2010020('select');
          this.$refs.refGrdSearch.loadData();
          break;
        case 'btnAddNewMaster':
          this.resetInputData();
        break;
        case 'btnSaveMaster':
          if(this.onSaveValidate()){
            let action = "";                                 
              if (!this._hasValue(this.modelMaster.PK)) {               
                  action = "insert";
              } else {
                  action = "update";
              }          
            this.onUpdMaster(action);
          }
          break;
        case 'btnDelMaster':
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnFreeItem':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
        case 'btnSaveFinishGood':
          if(this.onSaveValidate()){
            if(this.modelMaster.PK != ""){
              this.$refs.refGrdFinishGood.saveData() ;
            }else{
              this.onUpdMaster('insert');              
            }
          }
          break;
        case 'btnSubmit':
          this.submitType = "SUBMIT";
          this.$refs.refSubmitConfirm.showConfirm(this.$t("do_you_want_submit"));
         // this.$refs.refSubmitConfirm.dialogIsShow = true;          
          break;
        case "btnCancel":
          this.submitType = "CANCEL";
          this.$refs.refSubmitConfirm.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break;  

        case 'btnDelFinishGood':
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnSOItemPrice':
          if (this.$refs.refSOItemPriceDialog.dataList.lstExRatee.length == 0)
          {
            this.$refs.refSOItemPriceDialog.dataList.lstExRate = [...this.dataList.lstExRate];
            this.modelSOPrice.CCY = "KRW";
          }          
          this.$refs.refSOItemPriceDialog.dsGrdSOItemPriceSearch = [];
          this.$refs.refSOItemPriceDialog.dsGrdSOItemPriceSelected = [];
          this.$refs.refSOItemPriceDialog.modelSOPrice.CUST_NM = this.modelMaster.BILL_TO_NAME;
          this.$refs.refSOItemPriceDialog.modelSOPrice.CUST_PK = this.modelMaster.BILL_TO_PK;          
          this.$refs.refSOItemPriceDialog.dialogIsShow = true;
                    
          break;
        case 'btnSaveService':
          if(this.onSaveValidate()){
            if(this.modelMaster.PK != ""){
              this.$refs.refGrdService.saveData() ;
            }else{
              this.onUpdMaster('insert');              
            }
          }
        break;
        case 'btnDelService':
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnAddService':
          this.$refs.refFreeItemServiceDialog.dialogIsShow = true;
          this.$refs.refFreeItemServiceDialog.dataGrid1 = [];
          this.$refs.refFreeItemServiceDialog.dataGrid2 = [];
          break;
        case 'btnPrint':
          this.onReport();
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
            case "btnDelMaster":
              this.onUpdMaster("delete");
            break;  

            case "btnDelService":
              this.$refs.refGrdService.deleteRows();
            break;          
            case "btnDelFinishGood":
              this.$refs.refGrdFinishGood.deleteRows();
            break;
            // case "btnSubmit":
            //   this.onProcess("CONFIRM");
            // break; 
            // case "btnCancel":
            //   this.onProcess("CANCEL");
            // break;             
          }
      }
    },

    onSaveValidate(){
      if(this.modelMaster.DELI_TO_PK == ""){
        this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_INPUT_DELI_TO");
        return false;
      }else if(this.modelMaster.BILL_TO_PK == ""){
        this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_INPUT_BILL_TO_FIRST");
        return false;
      }else if(this.modelMaster.FACTORY == ""){
        this.$refs.alertDialog.showAlert("error", "Error", "PLEASE_SELECT_FACTORY_FIRST");
        return false;
      }

      for(var i = 0; i <this.dsGrdFinishGood.length; i++){
        if(!this._hasValue(this.dsGrdFinishGood[i].ST_ORD_QTY) && !this._hasValue(this.dsGrdFinishGood[i].ORD_QTY)){
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("msg_pls_input_quantity_for_row")+" "+this.dsGrdFinishGood[i].SEQ);
          return false;
        }

        if(this.dsGrdFinishGood[i].ORD_MIN_QTY > 1 && this.dsGrdFinishGood[i].ORD_MIN_QTY > his.dsGrdFinishGood[i].ORD_QTY){
          this.$refs.alertDialog.showAlert("error", "Error", this.$t("msg_pls_check_ord_qty_is_smaller_min_qty_for_row")+" "+this.dsGrdFinishGood[i].SEQ);
          return false;
        }
      }
      return true;
    },
    onCellClickGrdFinishGood(e){
      this.$refs.refGrdFinishGood.instance.focus(e.cellElement);
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dsGrdFinishGood.unshift(e.data);
      this.dsGrdFinishGood.pop();
    },

    onCheckUpdated(e, colName) {
      //this.InputProcess(e.data, colName); 
      //this.calculateAmt(e.data);   
    },


    rowInsertedService(e) {
      this.dsGrdService.unshift(e.data);
      this.dsGrdService.pop();
    },

    onCheckUpdatedService(e) {

    },
    calculateAmt(item){
      var ord_qty = Number(item.ORD_QTY);
      var u_price = Number(item.UNIT_PRICE);

      var item_amt = ord_qty*u_price;
      var discount_rate = this._hasValue(this.modelMaster.DISCOUNT_RATE) ? Number(this.modelMaster.DISCOUNT_RATE)/100 : 0;
      var dc_amt = item_amt * discount_rate;
      var vat_rate = this._hasValue(this.modelMaster.TAX_RATE) ? Number(this.modelMaster.TAX_RATE)/100 : 0;
      
      var dc_rate_1 = Number(item.DC_RATE_1)/100;
      var dc_rate_2 = Number(item.DC_RATE_2)/100;
      var dc_rate_3 = Number(item.DC_RATE_3)/100;
      var dc_rate_4 = Number(item.DC_RATE_4)/100;

      var dc_total_amt = 0;
      var dc_Amt_1 = Number((item_amt * dc_rate_1).toFixed(0));
      dc_total_amt += dc_Amt_1;
      var dc_Amt_2 = Number(((item_amt - dc_total_amt)*dc_rate_2).toFixed(0));
      dc_total_amt += dc_Amt_2;
      var dc_Amt_3 = Number(((item_amt - dc_total_amt)*dc_rate_3).toFixed(0));
      dc_total_amt += dc_Amt_3;
      var dc_Amt_4 = Number(((item_amt - dc_total_amt)*dc_rate_4).toFixed(0));
      dc_total_amt += dc_Amt_4;

      var vat_amt = (item_amt-dc_amt - dc_total_amt) * vat_rate;

      var total_amt = item_amt + vat_amt - dc_total_amt;

      item.REF_UNIT_PRICE = u_price;
      item.ST_ORD_QTY = ord_qty;
      item.ITEM_AMT = item_amt;
      item.DC_AMT = dc_amt;
      item.VAT_AMT = vat_amt;
      item.DC_AMT_1 = dc_Amt_1;
      item.DC_AMT_2 = dc_Amt_2;
      item.DC_AMT_3 = dc_Amt_3;
      item.DC_AMT_4 = dc_Amt_4;
      item.DC_AMT_TT = dc_total_amt;
      item.TOTAL_AMT = total_amt;
    },
    onCellClickGrdSearch(_event){
      if(_event.data){
        this.modelMaster.PK = _event.data.PK;
        this.dsGrdFinishGood = [];
        this.dsGrdService = [];
        this.onUpdMaster('select');       
      }
      
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && (e.column.dataField == "ORD_QTY" || e.column.dataField == "UNIT_PRICE" )) {
        let colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#F9FBE7";
        //this.$refs.grdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
    onSubmit(){
      this.LG_PRO_2010021_1('update');
    },

    async onReport(){
      try {
        this.processingDialog = true;
        var res = await this.$axios.$get("/report/rpt2010020/"+this.modelSearch.REPORT, {
            responseType: "blob",
            params: {
              para: [{MASTER_PK: this.modelMaster.PK}]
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
    callBackLogisticCode(obj){

    },
    //==================================================================================

    onSetItemSequence()
    {
      for(var i =0 ; i < this.$refs.refGrdFinishGood.getDataSource().length; i ++)
      {
          var val = this.$refs.refGrdFinishGood.getDataSource()[i].SEQ_NUM;
          this.$refs.refGrdFinishGood.setCellValue("SO_ITEM_NO",this.modelMaster.SLIP_NO + '-' + val, this.$refs.refGrdFinishGood.getDataSource()[i].PK);
      }
    },

    async onUpdMaster(action){
      this.modelMaster._rowstatus = action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_2010021_1_NOCACHE",
        updpro: "LG_UPD_2010021_1",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK","ORDER_DT","SLIP_NO","STATUS","TLG_IT_STITEM_PK","ITEM_CODE","ITEM_NAME","BILL_TO_PK","BILL_TO_ID","BILL_TO_NAME",
                "DELI_TO_PK","DELI_TO_ID","DELI_TO_NAME","DELI_METHOD","DELI_TERM","DELI_LOC_PK","DELI_LOC","EX_NATION","DEST_NATION","PO_NO","EX_PORT","DEST_PORT",
                "PO_DATE","ORDER_TYPE","PRICE_TYPE","PAY_FORM","PAY_TERM","EMP_PK","EMP_ID","EMP_NM","ORD_AMT","TAX_AMT","TOTAL_AMT","TAX_RATE","CCY_UNIT","EXCHANGE_RATE",
                "SALE_REP","BUY_REP","ORD_PRIORITY","SALE_TYPE","STOCK_TYPE","DESCRIPTION","ATT01","ATT02","CONTRACT_NO","CONTRACT_DATE","ATT05","ATT06","ATT07","ATT08","ATT09","ATT10","ATT11","ATT12","ETD","ETA",
                "DISCOUNT_AMOUNT","DISCOUNT_RATE","PRODUCTION_MARKS","MARKING_MARKS","FINISHING_MARKS","PACKING_MARKS","SHIPPING_MARKS","TLG_PR_FACTORY_PK"],
        data: this.modelMaster
      };
      const row = await this._dsoCall(dso, action, false);
      
      if (row) {
        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
          this.modelMaster = { ...row };
          if(action == 'update' || action == 'insert'){
            let newPK = this.modelMaster.PK;
            this.$refs.refGrdFinishGood.setValueColumnIfNull("TLG_CO_SALEORDER_M_PK",newPK);          
            this.$refs.refGrdService.setValueColumnIfNull("TLG_CO_SALEORDER_M_PK",newPK); 
            this.onSetItemSequence();
            this.$refs.refGrdFinishGood.saveData();
            this.$refs.refGrdService.saveData();
          }
          else if (action == 'select') 
          {
            this.$refs.refGrdFinishGood.loadData();
            this.$refs.refGrdService.loadData();
          }
        }

        this.isEnabled = (this.modelMaster.STATUS == "APPROVED" ? false : true);
      }
    },
    /*NOTE: */
		async DSO_GRD_2010020(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010020',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.SLIP_NO, this.modelSearch.SEARCH_NO, this.modelSearch.STATUS, 
              this.user.THR_ABEMP_PK, this.modelSearch.USER_YN ? "Y" : "N", this.modelSearch.FACTORY]
      }
      this.dsGrdSearch = await this._dsoCall(dso, action, false);
    },
    /*NOTE: */
		async DSO_GRD_2010021_3() {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_2010021_3_NOCACHE',
        para: [this.modelMaster.BILL_TO_PK],
        data: this.modelMaster
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        this.modelMaster.DC_TYPE_10 = row.DC_TYPE_10 ;
        this.modelMaster.RATE_1_10 = row.DC_RATE_1_10;
        this.modelMaster.RATE_2_10 = row.DC_RATE_2_10 ;
        this.modelMaster.RATE_3_10 = row.DC_RATE_3_10 ;
        this.modelMaster.RATE_4_10 = row.DC_RATE_4_10 ;
        this.modelMaster.DC_TYPE_20 = row.DC_TYPE_20 ;
        this.modelMaster.RATE_1_20 = row.DC_RATE_1_20 ;
        this.modelMaster.RATE_2_20 = row.DC_RATE_2_20 ;
        this.modelMaster.RATE_3_20 = row.DC_RATE_3_20 ;
        this.modelMaster.RATE_4_20 = row.DC_RATE_4_20 ;
        this.modelMaster.DC_TYPE_30 = row.DC_TYPE_30 ;
        this.modelMaster.RATE_1_30 = row.DC_RATE_1_30 ;
        this.modelMaster.RATE_2_30 = row.DC_RATE_2_30 ;
        this.modelMaster.RATE_3_30 = row.DC_RATE_3_30 ;
        this.modelMaster.RATE_4_30 = row.DC_RATE_4_30 ;
      }
    },
    /*NOTE: */
		async onChangeFormat(action='select') {
      const dso = {
        type: 'control',
        selpro: 'LG_SEL_2010021_0_NOCACHE',
        para: [this.modelMaster.DELI_TO_PK],
      }
      let row = await this._dsoCall(dso, "select", false);
      if (row) {
        if(!this._hasValue(this.modelMaster.PK)){
          this.modelMaster.BILL_TO_PK = row.BILL_TO_PK ;
          this.modelMaster.BILL_TO_ID = row.BILL_TO_ID;
          this.modelMaster.BILL_TO_NAME = row.BILL_TO_NAME;
          this.modelMaster.DELI_METHOD = row.DELI_METHOD;
          this.modelMaster.DELI_TERM = row.DELI_TERM;
          this.modelMaster.DELI_LOC_PK = row.DELI_LOC_PK;
          this.modelMaster.DELI_LOC = row.DELI_LOC;
          this.modelMaster.EX_NATION = row.EX_NATION;
          this.modelMaster.DEST_NATION = row.DEST_NATION;
          this.modelMaster.EX_PORT = row.EX_PORT;
          this.modelMaster.DEST_PORT = row.DEST_PORT;
          this.modelMaster.ORDER_TYPE = row.ORDER_TYPE;
          this.modelMaster.PRICE_TYPE = row.PRICE_TYPE;
          this.modelMaster.PAY_FORM = row.PAY_FORM;
          this.modelMaster.PAY_TERM = row.PAY_TERM;
          this.modelMaster.CCY_UNIT = row.CCY_UNIT;
          this.modelMaster.ORD_PRIORITY = row.ORD_PRIORITY;
          this.modelMaster.TAX_RATE = row.TAX_RATE;
          this.modelMaster.SALE_TYPE = row.SALE_TYPE;
          this.modelMaster.STOCK_TYPE = row.STOCK_TYPE;
          this.modelMaster.DISCOUNT_RATE = row.DISCOUNT_RATE;          
        }
        this.formatNumber.ORD_QTY = row.ORD_QTY;
        this.formatNumber.ORD_UNIT_PRICE = row.ORD_UNIT_PRICE;
        this.formatNumber.ITEM_AMT = row.ITEM_AMT;
        this.formatNumber.TAX_AMT = row.TAX_AMT;
        this.formatNumber.TOTAL_AMT = row.TOTAL_AMT;
        this.formatNumber.ST_QTY = row.ST_QTY;
        this.formatNumber.ORD_UNIT = row.ORD_UNIT;
        this.formatNumber.LOT_UNIT = row.LOT_UNIT;
        this.formatNumber.LOT_QTY = row.LOT_QTY;
        this.formatNumber.DISCOUNT_QTY = row.DISCOUNT_QTY;
        this.formatNumber.MASK_ORD_QTY = row.MASK_ORD_QTY;
        this.formatNumber.MASK_UNIT_PRICE = row.MASK_UNIT_PRICE;
        this.formatNumber.MASK_ITEM_AMT = row.MASK_ITEM_AMT;
        this.formatNumber.MASK_TAX_AMT = row.MASK_TAX_AMT;
        this.formatNumber.MASK_TOTAL_AMT = row.MASK_TOTAL_AMT;
        this.formatNumber.MASK_ST_QTY = row.MASK_ST_QTY;
        this.formatNumber.MASK_ORD_UNIT = row.MASK_ORD_UNIT;
        this.formatNumber.MASK_LOT_UNIT = row.MASK_LOT_UNIT;
        this.formatNumber.MASK_LOT_QTY = row.MASK_LOT_QTY;
        this.formatNumber.MASK_DISCOUNT_AMT = row.MASK_DISCOUNT_AMT;

        this.$refs.refGrdFinishGood.reRender();
      }
    },

    async LG_PRO_2010021_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_2010021_2',
        para: [this.modelMaster.PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.onUpdMaster('select');
      }
    },
    /*NOTE: */
		async LG_LST_2010020(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_2010020',
        para: _param
			}
			switch(_param[0]){
        case "FACTORY":
          const lstFactoryTemp = await this._dsoCall(dso, 'select', false);
          if(lstFactoryTemp){
            this.dataList.lstFactory = [...lstFactoryTemp];
            this.dataList.lstFactoryMaster = [...lstFactoryTemp];
            this.dataList.lstFactory.unshift({CODEKEY: "", CODEDESC: ""});
            this.modelMaster.TLG_PR_FACTORY_PK = this.dataList.lstFactoryMaster.length>0 ? this.dataList.lstFactoryMaster[0].CODEKEY : "";
          }
        break;
        case 'REPORT':
          // this.dataList.lstReport = await this._dsoCall(dso, 'select', false);
          // this.modelSearch.REPORT = this.dataList.lstReport.length>0 ? this.dataList.lstReport[0].CODEKEY : "";
          break;
      }
    },
  }
}
</script>
