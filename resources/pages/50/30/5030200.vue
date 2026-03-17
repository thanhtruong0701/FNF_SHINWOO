<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

    <v-row align="center" justify="space-between" no-gutters>               
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('stock_in')">
            <v-row align="center" justify="space-between" >
                <v-col md="2" class="pt-3">
                  <BaseSelect
                    :label="$t('company')"
                    v-model="modelSearch1.P_TCO_COMPANY_PK"
                    :lstData="dataList.lstCompany1"
                    item-text="TEXT"
                    item-value="PK"
                    @change="onChangeField('lstCompany1')"
                  />                         
                </v-col>
               
                <v-col md="2"  class="pt-3">
                  <BaseDatePicker v-model="modelSearch1.P_FROM_DATE"  start :label="$t('date_from')"  />                                                                        
                </v-col>
                <v-col md="2"  class="pt-3">
                  <BaseDatePicker v-model="modelSearch1.P_TO_DATE" default :label="$t('date_to')"  />                                                                        
                </v-col>
                <v-col md="2" class="pt-3">
                  <BaseSelect
                    :label="$t('warehouse')"
                    v-model="modelSearch1.P_WH_PK"
                    :lstData="dataList.lstWareHouse01"
                    item-text="WH_NAME"
                    item-value="PK" 
                    readonly                           
                  />                             
                </v-col>
               
                <v-col md="4" class="pt-3">  
                      <v-row justify="end" class="mr-1"> 
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/>   
                          <BaseButton icon_type="process" :btn_text="$t('make_stock_out')" :disabled="isProcessing" @onclick="onClickButton('btnProcess01')" v-show="(modelSearch1.P_STOCK_OUT_YN == 'N')"/>                                                                                                                                     
                          <BaseButton icon_type="delete" :btn_text="$t('delete_stock_out')" :disabled="isProcessing" @onclick="onClickButton('btnCancel01')" v-show="(modelSearch1.P_STOCK_OUT_YN == 'Y')"/>                        
                      </v-row>                                                                                                  
                </v-col>                
                                          
            </v-row>          
            <v-row align="center" justify="space-between" >                
                <v-col md="2"  class="pt-0">
                  <BaseInput v-model="modelSearch1.P_SEARCH_NO" :label="$t('slip_no')" />                                                           
                </v-col>   
                <v-col md="2" class="pt-0">
                  <BaseSelect
                    :label="$t('stock_out_yn')"
                    v-model="modelSearch1.P_STOCK_OUT_YN"
                    :lstData="dataList.lstYesNo"
                    item-text="NAME"
                    item-value="CODE"                            
                  />                             
                </v-col>
                <v-col md="2" class="pt-0">
                  <BaseSelect
                    :label="$t('stock_qty_yn')"
                    v-model="modelSearch1.P_STOCK_QTY_YN"
                    :lstData="dataList.lstYesNo"
                    item-text="NAME"
                    item-value="CODE"                            
                  />                             
                </v-col>
                
                <v-col md="2" class="pt-0"> 
                  <BaseInput :label="$t('supplier')" v-model="modelSearch1.P_CUSTOMER_NM" readonly >   
                    <template v-slot:append>                            
                      <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('SUPPLIER')" />
                      <BaseButton icon_type="clear" onlyIcon @onclick="onClearPartner" />
                    </template>
                  </BaseInput>      
                                                                                                                                
                </v-col> 
                <v-col md="2" class="pt-0">    
                                                                                                                                 
                </v-col> 
                <v-col md="2" class="pt-0">
                  <BaseSelect
                    :label="$t('out_wh')"
                    v-model="modelSearch1.P_OUT_WH_PK"
                    :lstData="dataList.lstWareHouse01"
                    item-text="WH_NAME"
                    item-value="PK"                            
                  />                             
                </v-col> 
                                          
            </v-row>       
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail10"                   
                  sel_procedure="LG_SEL_5030200_TAB01_0_V2"
                  upd_procedure=""
                  @setDataSource="onAfterLoad('10')"
                  select_mode="Multiple"
                  :auto_load="false"
                  :max_height="limitHeight1/3"
                  @cellClick="onCellClickGrd01"
                  :filter_paras="[
                      this.modelSearch1.P_FROM_DATE,
                      this.modelSearch1.P_TO_DATE,
                      this.modelSearch1.P_WH_PK,
                      this.modelSearch1.P_SEARCH_NO,
                      this.modelSearch1.P_EMP_PK,
                      this.modelSearch1.P_USER_YN,
                      this.modelSearch1.P_COMPANY_PK,
                      this.modelSearch1.P_USER_PK,  
                      this.modelSearch1.P_STOCK_OUT_YN,   
                      this.modelSearch1.P_CUSTOMER_PK,                   
                      this.modelSearch1.P_OUT_WH_PK,
                      this.modelSearch1.P_STOCK_QTY_YN                                          
                    ]"                  
                  :update_paras="[ 
                    'PK'                       
                    ]"
                   
                :header="[           
                  {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false },                                              
                  {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false },                        
                  {dataField: 'SLIP_DATE',caption: this.$t('slip_dt'), allowEditing: false, dataType: 'date' },
                  {dataField: 'AP_DATE',caption: this.$t('ap_date'), allowEditing: false, dataType: 'date' }, 
                  {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false}, 
                  {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false },  
                  {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false },
                  {dataField: 'PARTNER_NAME',caption: this.$t('supplier'), allowEditing: false },
                  {dataField: 'PL_NM',caption: this.$t('pl_nm'), allowEditing: false },
                  {dataField: 'FULL_NAME',caption: this.$t('charger'), allowEditing: false },
                  {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: false },
                  {dataField: 'OUT_WH_PK',caption: this.$t('out_warehouse'), allowEditing: false,
                    lookup: { dataSource: this.dataList.lstWareHouse01 , displayExpr:'WH_NAME', valueExpr: 'PK' } 
                   },                               
                  {dataField: 'STOCK_OUT_SLIP',caption: this.$t('stock_out_slip'), allowEditing: false },
                  {dataField: 'STOCK_OUT_BY',caption: this.$t('stock_out_by'), allowEditing: false },
                                                                                                           
                ]"                        
                />
              </v-col>
            </v-row>

            <v-row align="center" justify="space-between" class="pa-0">
              <v-col md="12">
              <BaseTabs>
                <BaseTab :name="$t('sub_material')">  
                  <v-row align="center" justify="space-between" class="pa-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView
                        column-resizing-mode="widget"
                        ref="grdDetail11"                   
                        sel_procedure="LG_SEL_5030200_TAB01_1"
                        upd_procedure=""
                        @setDataSource="onAfterLoad('11')"
                        select_mode="Multiple"
                        :auto_load="false"
                        :max_height="limitHeight1/3*2"
                                  
                        :filter_paras="[
                            this.modelSearch1.P_ST_INCOME_M_PK,
                            this.modelSearch1.P_D_OUT_WH_PK                          
                          ]"                   
                        :update_paras="[ 
                          'SEQ'
                          ]"
                      :header="[      
                          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },     
                          {dataField: 'PARENT_ITEM_CODE',caption: this.$t('parent_item_code'), allowEditing: false },     
                          {dataField: 'PARENT_ITEM_NAME',caption: this.$t('parent_item_name'), allowEditing: false},                                           
                          {dataField: 'T_LEVEL',caption: this.$t('t_level'), allowEditing: false },                                              
                          {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                        
                          {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                 
                          {dataField: 'ITEM_UOM',caption: this.$t('item_uom'), allowEditing: false },  
                          {dataField: 'NEED_QTY',caption: this.$t('need_qty'), allowEditing: false, formatFloat: 2 }, 
                          {dataField: 'LOSS_RATE',caption: this.$t('loss_rate'), allowEditing: false, formatFloat: 6 }, 
                          {dataField: 'NEED_QTY_01',caption: this.$t('need_qty'), allowEditing: false, formatFloat: 6 },
                          {dataField: 'REAL_DEDUCT_QTY',caption: this.$t('real_deduct_qty'), allowEditing: false, formatFloat: 6 } ,
                          {dataField: 'STOCK_QTY',caption: this.$t('stock_qty'), allowEditing: false, formatFloat: 6 }      
                                                                                              
                      ]"                        
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('slip_detail')">
                  <v-row align="center" justify="space-between" class="pa-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView
                        column-resizing-mode="widget"
                        ref="grdDetail12"                   
                        sel_procedure="LG_SEL_5030200_TAB01_2"
                        upd_procedure=""
                        @setDataSource="onAfterLoad('12')"
                        select_mode="Single"
                        :auto_load="false"
                        :max_height="limitHeight1/3*2"
                                  
                        :filter_paras="[
                            this.modelSearch1.P_ST_INCOME_M_PK                           
                          ]"                   
                        :update_paras="[ 
                          'SEQ'        
                          ]"
                      :header="[       
                          {dataField: 'SEQ',
                            caption: this.$t('seq'),          
                            allowEditing: false,
                            summaryType: 'count'
                          },
                          {
                            dataField: 'REF_NO',
                            caption: this.$t('ref_no'),          
                            allowEditing: true          
                          },   
                          {
                            dataField: 'REQ_ITEM_CODE',
                            caption: this.$t('req_item_code'),          
                            allowEditing: false,
                            visible: this.isShowHideCols     
                          },   
                          {
                            dataField: 'REQ_ITEM_NAME',
                            caption: this.$t('req_item_name'),          
                            allowEditing: false ,    
                            visible: this.isShowHideCols        
                          },  
                          {
                            dataField: 'IN_ITEM_CODE',
                            caption: this.$t('in_item_code'),          
                            allowEditing: false          
                          },   
                          {
                            dataField: 'IN_ITEM_NAME',
                            caption: this.$t('in_item_name'),          
                            allowEditing: false          
                          }, 
                          {
                            dataField: 'REQ_QTY',
                            caption: this.$t('req_qty'),          
                            allowEditing: true,
                            formatFloat: formatNumber.F_REQ_QTY,
                            visible: this.isShowHideCols ,
                            summaryType: 'sum'
                          },            
                          {
                            dataField: 'REQ_UOM',
                            caption: this.$t('uom'),          
                            allowEditing: true,
                            visible: this.isShowHideCols 
                          }, 
                          {
                            dataField: 'IN_QTY',
                            caption: this.$t('in_qty'),          
                            allowEditing: true,
                            formatFloat: formatNumber.F_IN_QTY,
                            summaryType: 'sum'
                          },            
                          {
                            dataField: 'IN_UOM',
                            caption: this.$t('uom'),          
                            allowEditing: false
                          },         
                          {
                            dataField: 'UNIT_PRICE',
                            caption: this.$t('unit_price'),          
                            allowEditing: true,
                            formatFloat:formatNumber.F_UNIT_PRICE
                          },   
                          {
                            dataField: 'ITEM_AMOUNT',
                            caption: this.$t('item_amt'),          
                            allowEditing: true,
                            formatFloat:formatNumber.F_ITEM_AMT
                          },                      
                          {
                            dataField: 'VAT_RATE',
                            caption: this.$t('vat_rate'),          
                            allowEditing: true,
                            formatFloat: 0
                          },   
                          {
                            dataField: 'VAT_AMOUNT',
                            caption: this.$t('vat_amt'),          
                            allowEditing: false,
                            formatFloat:formatNumber.F_TAX_AMT                      
                          },                      
                          {
                            dataField: 'TOTAL_AMOUNT',
                            caption: this.$t('total_amt'),          
                            allowEditing: false,
                            formatFloat:formatNumber.TOTAL_AMT                     
                          },    
                          {
                            dataField: 'LOT_NO',
                            caption: this.$t('lot_no'),          
                            allowEditing: true
                          }, 
                          {
                            dataField: 'PO_NO',
                            caption: this.$t('po_no'),          
                            allowEditing: false
                          },  
                          {
                            dataField: 'LOC_NAME',
                            caption: this.$t('loc_name'),          
                            allowEditing: false
                          },      
                          {
                            dataField: 'ITEM_BC',
                            caption: this.$t('item_bc'),          
                            allowEditing: false,
                            formatFloat: 0,
                            visible: this.isShowHideCols 
                          },               
                          {
                            dataField: 'ACCOUNT_NAME',
                            caption: this.$t('account_name'),          
                            allowEditing: false
                          }, 
                          {
                            dataField: 'PL_NM',
                            caption: this.$t('cost_center'),          
                            allowEditing: false
                          }, 
                          {
                            dataField: 'BUDGET_NM',
                            caption: this.$t('budget'),          
                            allowEditing: false         
                          }, 
                          {
                            dataField: 'DESCRIPTION',
                            caption: this.$t('remark'),          
                            allowEditing: true
                          }                                            
                        ]"                           
                      />
                    </v-col>
                  </v-row>  
                </BaseTab>
              </BaseTabs>
              </v-col>
            </v-row>     
          </BaseTab>
           <BaseTab :name="$t('prod_income')">
            <v-row align="center" justify="space-between" >
                <v-col md="2" class="pt-3">
                  <BaseSelect
                    :label="$t('company')"
                    v-model="modelSearch2.P_TCO_COMPANY_PK"
                    :lstData="dataList.lstCompany1"
                    item-text="TEXT"
                    item-value="PK"
                    @change="onChangeField('lstCompany2')"
                  />                         
                </v-col>
                
                <v-col md="2"  class="pt-3">
                  <BaseDatePicker v-model="modelSearch2.P_FROM_DATE"  start :label="$t('date_from')"  />                                                                        
                </v-col>
                <v-col md="2"  class="pt-3">
                  <BaseDatePicker v-model="modelSearch2.P_TO_DATE" default :label="$t('date_to')"  />                                                                        
                </v-col>
                <v-col md="2" class="pt-3">
                  <BaseSelect
                    :label="$t('warehouse')"
                    v-model="modelSearch2.P_WH_PK"
                    :lstData="dataList.lstWareHouse02"
                    item-text="WH_NAME"
                    item-value="PK" 
                    readonly                           
                  />                             
                </v-col>                               
                <v-col md="4" class="pt-3">  
                      <v-row justify="end" class="mr-1"> 
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch02')"/>   
                          <BaseButton icon_type="process" :btn_text="$t('make_stock_out')" :disabled="isProcessing" @onclick="onClickButton('btnProcess02')" v-show="(modelSearch2.P_STOCK_OUT_YN == 'N')"/>                                                                                                                                     
                          <BaseButton icon_type="delete" :btn_text="$t('delete_stock_out')" :disabled="isProcessing" @onclick="onClickButton('btnCancel02')" v-show="(modelSearch2.P_STOCK_OUT_YN == 'Y')"/>                        
                      </v-row>                                                                                                  
                </v-col> 
                              
            </v-row>

            <v-row align="center" justify="space-between" >
                <v-col md="2" class="pt-0">
                  <BaseSelect
                    :label="$t('factory')"
                    v-model="modelSearch2.P_FACTORY_PK"
                    :lstData="dataList.lstFactory"
                    item-text="FACTORY_NAME"
                    item-value="PK" 
                                               
                  />                             
                </v-col>
                <v-col md="2"  class="pt-0">
                  <BaseInput v-model="modelSearch2.P_SEARCH_NO" :label="$t('slip_no')" />                                                           
                </v-col>   
                <v-col md="2" class="pt-0">
                  <BaseSelect
                    :label="$t('stock_out_yn')"
                    v-model="modelSearch2.P_STOCK_OUT_YN"
                    :lstData="dataList.lstYesNo"
                    item-text="NAME"
                    item-value="CODE"                            
                  />                             
                </v-col>
                <v-col md="4" class="pt-0">  
                                                                                                                   
                </v-col> 
                <v-col md="2" class="pt-0">
                  <BaseSelect
                    :label="$t('out_wh')"
                    v-model="modelSearch2.P_OUT_WH_PK"
                    :lstData="dataList.lstWareHouse02"
                    item-text="WH_NAME"
                    item-value="PK"                            
                  />                             
                </v-col> 
                                          
            </v-row>            
                   
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail20"                   
                  sel_procedure="LG_SEL_5030200_TAB02_0"
                  upd_procedure=""
                  @setDataSource="onAfterLoad('20')"
                  select_mode="Multiple"
                  :auto_load="false"
                  :max_height="limitHeight1/3"
                  @cellClick="onCellClickGrd02"
                  :filter_paras="[
                      this.modelSearch2.P_FACTORY_PK,
                      this.modelSearch2.P_FROM_DATE,
                      this.modelSearch2.P_TO_DATE,
                      this.modelSearch2.P_WH_PK,
                      this.modelSearch2.P_SEARCH_NO,
                      this.modelSearch2.P_EMP_PK,
                      this.modelSearch2.P_USER_YN,
                      this.modelSearch2.P_COMPANY_PK,
                      this.modelSearch2.P_USER_PK,  
                      this.modelSearch2.P_STOCK_OUT_YN,
                      this.modelSearch2.P_OUT_WH_PK                             
                    ]"                   
                  :update_paras="[ 
                    'PK'                       
                    ]"
                   
                :header="[           
                  {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false },                                              
                  {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false },                        
                  {dataField: 'PROD_DATE',caption: this.$t('prod_date'), allowEditing: false, dataType: 'date' }, 
                  {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false}, 
                  {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: false },  
                  {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false },
                  {dataField: 'LINE_NAME',caption: this.$t('line_name'), allowEditing: false },
                  {dataField: 'FULL_NAME',caption: this.$t('charger'), allowEditing: false },
                  {dataField: 'CRT_BY',caption: this.$t('create_by'), allowEditing: false },
                  {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: false },  
                  {dataField: 'OUT_WH_PK',caption: this.$t('out_warehouse'), allowEditing: false,
                    lookup: { dataSource: this.dataList.lstWareHouse02 , displayExpr:'WH_NAME', valueExpr: 'PK' } 
                   },                               
                  {dataField: 'STOCK_OUT_SLIP',caption: this.$t('stock_out_slip'), allowEditing: false },
                  {dataField: 'STOCK_OUT_BY',caption: this.$t('stock_out_by'), allowEditing: false },
                                                                                                           
                ]"                        
                />
              </v-col>
            </v-row>

            <v-row align="center" justify="space-between" class="pa-0">
              <v-col md="12">
              <BaseTabs>
                <BaseTab :name="$t('sub_material')">  
                  <v-row align="center" justify="space-between" class="pa-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView
                        column-resizing-mode="widget"
                        ref="grdDetail21"                   
                        sel_procedure="LG_SEL_5030200_TAB02_1"
                        upd_procedure=""
                        @setDataSource="onAfterLoad('21')"
                        select_mode="Single"
                        :auto_load="false"
                        :max_height="limitHeight1/3*2"
                                  
                        :filter_paras="[
                            this.modelSearch2.P_ST_INCOME_M_PK,
                            this.modelSearch2.P_OUT_WH_PK                          
                          ]"                   
                        :update_paras="[ 
                          'SEQ'
                          ]"
                      :header="[      
                          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },     
                          {dataField: 'PARENT_ITEM_CODE',caption: this.$t('parent_item_code'), allowEditing: false },     
                          {dataField: 'PARENT_ITEM_NAME',caption: this.$t('parent_item_name'), allowEditing: false},                                           
                          {dataField: 'T_LEVEL',caption: this.$t('t_level'), allowEditing: false },                                              
                          {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                        
                          {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                 
                          {dataField: 'ITEM_UOM',caption: this.$t('item_uom'), allowEditing: false },  
                          {dataField: 'NEED_QTY',caption: this.$t('need_qty'), allowEditing: false, formatFloat: 2 }, 
                          {dataField: 'LOSS_RATE',caption: this.$t('loss_rate'), allowEditing: false, formatFloat: 6 }, 
                          {dataField: 'NEED_QTY_01',caption: this.$t('need_qty'), allowEditing: false, formatFloat: 6 },
                          {dataField: 'REAL_DEDUCT_QTY',caption: this.$t('real_deduct_qty'), allowEditing: false, formatFloat: 6 } ,
                          {dataField: 'STOCK_QTY',caption: this.$t('stock_qty'), allowEditing: false, formatFloat: 6 }      
                                                                                              
                      ]"                        
                      />
                    </v-col>
                  </v-row>
                </BaseTab>
                <BaseTab :name="$t('slip_detail')">
                  <v-row align="center" justify="space-between" class="pa-0">
                    <v-col cols="12" class="pt-0">
                      <DataGridView
                        column-resizing-mode="widget"
                        ref="grdDetail22"                   
                        sel_procedure="LG_SEL_5030200_TAB02_2"
                        upd_procedure=""
                        @setDataSource="onAfterLoad('22')"
                        select_mode="Single"
                        :auto_load="false"
                        :max_height="limitHeight1/3*2"
                                  
                        :filter_paras="[
                            this.modelSearch2.P_ST_INCOME_M_PK                           
                          ]"                   
                        :update_paras="[ 
                          'SEQ'        
                          ]"
                      :header="[       
                          {dataField: 'SEQ',
                            caption: this.$t('seq'),          
                            allowEditing: false,
                            summaryType: 'count'
                          },
                          {
                            dataField: 'REF_NO',
                            caption: this.$t('ref_no'),          
                            allowEditing: false          
                          },                            
                          {
                            dataField: 'ITEM_CODE',
                            caption: this.$t('item_code'),          
                            allowEditing: false          
                          },   
                          {
                            dataField: 'ITEM_NAME',
                            caption: this.$t('item_name'),          
                            allowEditing: false          
                          },                          
                          {
                            dataField: 'IN_QTY',
                            caption: this.$t('in_qty'),          
                            allowEditing: false,
                            formatFloat: formatNumber.F_IN_QTY,
                            summaryType: 'sum'
                          },            
                          {
                            dataField: 'IN_UOM',
                            caption: this.$t('uom'),          
                            allowEditing: false
                          },         
                          {
                            dataField: 'UNIT_PRICE',
                            caption: this.$t('unit_price'),          
                            allowEditing: false,
                            formatFloat:formatNumber.F_UNIT_PRICE
                          },   
                          {
                            dataField: 'ITEM_AMOUNT',
                            caption: this.$t('item_amt'),          
                            allowEditing: false,
                            formatFloat:formatNumber.F_ITEM_AMT
                          },                      
                         
                          {
                            dataField: 'LOT_NO',
                            caption: this.$t('lot_no'),          
                            allowEditing: false
                          }, 
                          {
                            dataField: 'PO_NO',
                            caption: this.$t('po_no'),          
                            allowEditing: false
                          }, 
                           {
                            dataField: 'START_TIME',
                            caption: this.$t('start_time'),          
                            allowEditing: false         
                          }, 
                          {
                            dataField: 'END_TIME',
                            caption: this.$t('end_time'),          
                            allowEditing: false
                          } ,  
                          {
                            dataField: 'WORK_TIME',
                            caption: this.$t('work_time'),          
                            allowEditing: false
                          } ,  
                          {
                            dataField: 'DESCRIPTION',
                            caption: this.$t('remark'),          
                            allowEditing: false
                          } ,       
                          {
                            dataField: 'LOC_NAME',
                            caption: this.$t('loc_name'),          
                            allowEditing: false
                          },      
                           
                                                              
                        ]"                           
                      />
                    </v-col>
                  </v-row>  
                </BaseTab>
              </BaseTabs>
              </v-col>
            </v-row>     
          </BaseTab>
        </BaseTabs> 
      </v-col>
    </v-row>                
           
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="mappingPartner" /> 
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from "@/components/dialog/PartnerDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog,
    "partner-dialog": PartnerDialog,
  },
  data: () => ({
    dataList: {
      lstFactory: [],
      lstCompany1: [],
      lstBizCenter1: [],
      lstTotalAllocation:[],
      selectedDatas:[],
      lstWareHouse01: [],
      lstWareHouse02: [],
      lstYesNo: []
    },

    isShowHideCols: false,    
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,

    modelSet: {            
      P_ALLOCATION_01: 0,
      P_ALLOCATION_02: 0,
    },
    modelSearch1:{
      P_FROM_DATE: '',
      P_TO_DATE: '',
      P_WH_PK: '',
      P_SEARCH_NO: '',
      P_EMP_PK: '',
      P_USER_YN: 'N',
      P_TCO_COMPANY_PK: '',
      P_USER_PK: '',
      P_STOCK_OUT_YN: 'N',
      P_ST_INCOME_M_PK: '',
      P_OUT_WH_PK: '',
      P_D_OUT_WH_PK: '',
      P_CUSTOMER_NM: '',
      P_CUSTOMER_PK: '',
      P_STOCK_QTY_YN: 'Y'
    },
    modelSearch2:{
      P_FACTORY_PK: '',
      P_FROM_DATE: '',
      P_TO_DATE: '',
      P_WH_PK: '',
      P_SEARCH_NO: '',
      P_EMP_PK: '',
      P_USER_YN: 'N',
      P_TCO_COMPANY_PK: '',
      P_USER_PK: '',
      P_STOCK_OUT_YN: 'N',
      P_ST_INCOME_M_PK: '',
      P_OUT_WH_PK: '',
      P_D_OUT_WH_PK: ''
    },

    formatNumber: {          
      CCY: "",
      F_REQ_QTY: 0,  
      F_IN_QTY: 0,
      F_UNIT_PRICE: 0,
      F_ITEM_AMT: 0,
      F_TAX_RATE: 0,
      F_TAX_AMT: 0,
      F_TOTAL_AMT: 0,
      F_REF_QTY: 0,   

      M_REQ_QTY: "",  
      M_IN_QTY: "",
      M_UNIT_PRICE: "",
      M_ITEM_AMT: "",
      M_TAX_RATE: "",
      M_TAX_AMT: "",
      M_TOTAL_AMT: "",
      M_REF_QTY: "",  
     
      AUTO_CAL: 'Y'
    },
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.getListCodes();
    this.dataList.lstTotalAllocation = [{CODE: '', NAME: this.$t('all')},{CODE: '100', NAME: this.$t('equal_to_100')}, {CODE: '<>100', NAME: this.$t('not_equal_to_100')}];    
    this.dataList.lstYesNo = [{CODE: 'Y', NAME: this.$t('yes')},{CODE: 'N', NAME: this.$t('no')}];  
    this.modelSearch1.P_STOCK_OUT_YN = 'N';  
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.modelSearch1.P_USER_PK = this.user.PK;
    this.modelSearch1.P_EMP_PK = this.user.THR_ABEMP_PK;   
    this.modelSearch2.P_USER_PK = this.user.PK;
    this.modelSearch2.P_EMP_PK = this.user.THR_ABEMP_PK;    
    
   },


  watch: {
   "modelSearch1.P_STOCK_OUT_YN"(val)
   {
     this.$refs.grdDetail10.loadData();
   },
   "modelSearch1.P_OUT_WH_PK"(val)
   {
     this.$refs.grdDetail10.loadData();
   },
  "modelSearch2.P_STOCK_OUT_YN"(val)
   {
     this.$refs.grdDetail20.loadData();
   },
   "modelSearch2.P_OUT_WH_PK"(val)
   {
     this.$refs.grdDetail20.loadData();
   },
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight1() {
      return this.windowHeight * 0.62;
    },
    limitHeight2() {
      return this.windowHeight * 0.3;
    }
  },
  methods: {

    onClickLabel(obj) {
      switch (obj) {
        case "SUPPLIER":
          this.$refs.partnerDialog.dialogIsShow = true;
          break;       
      }
    },

    mappingPartner(item) {
      if (item) {
        this.modelSearch1.P_CUSTOMER_PK = item.PK;
        this.modelSearch1.P_CUSTOMER_NM = item.PARTNER_ID + " - " + item.PARTNER_NAME;       
      }
    },
   
    onClearPartner() {
      this.modelSearch1.P_CUSTOMER_PK = "";
      this.modelSearch1.P_CUSTOMER_NM = "";
    },
    //========================================================
    onCellClickGrd01(_event){
      if (_event.columnIndex != 0)
      {
        this.modelSearch1.P_ST_INCOME_M_PK = _event.data.PK;
        this.modelSearch1.P_D_OUT_WH_PK = _event.data.OUT_WH_PK;
        this.$refs.grdDetail11.loadData();
        this.$refs.grdDetail12.loadData();  
      }
      
    },
    onCellClickGrd02(_event){
      if (_event.columnIndex != 0)
      {
        this.modelSearch2.P_ST_INCOME_M_PK = _event.data.PK;
        this.modelSearch2.P_D_OUT_WH_PK = _event.data.OUT_WH_PK;
        this.$refs.grdDetail21.loadData();
        this.$refs.grdDetail22.loadData();
      }
    },
    onAfterLoad(id)
    {
      switch (id)
      {
        case '10':
          this.modelSearch1.P_ST_INCOME_M_PK = '';
          this.modelSearch1.P_D_OUT_WH_PK = '';
          this.$refs.grdDetail11.Clear(); 
          this.$refs.grdDetail12.Clear();  
            //this.returnRows1 = this.$refs.grdDetail10.getDataSource().length;
          break;
        case '20':
           this.modelSearch2.P_ST_INCOME_M_PK = '';
           this.modelSearch2.P_D_OUT_WH_PK = '';
          this.$refs.grdDetail21.Clear(); 
          this.$refs.grdDetail22.Clear();  
          break;
        case '3':
          //this.returnRows3 = this.$refs.grdDetail03.getDataSource().length;
          break;
        case '4':
          //this.returnRows4 = this.$refs.grdDetail04.getDataSource().length;
          break;        
      }
      
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail10.loadData();        
          break;
              
        case "btnSearch02":
          this.$refs.grdDetail20.loadData();        
          break;              
       
        case "btnProcess01":
          this.objClick = "btnProcess01";
          if (this.$refs.grdDetail10.getSelectRowsData().length > 0)//if (this._hasValue(this.modelSearch1.P_ST_INCOME_M_PK))
          {
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_make_stock_out_slip")
            );
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
          }
          break;

        case "btnCancel01":
          this.objClick = "btnCancel01";
          if (this.$refs.grdDetail10.getSelectRowsData().length > 0)
          {
            this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel_and_delete_stock_out")
          );
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
          }
          break;  
        
        case "btnProcess02":
          this.objClick = "btnProcess02";
          if (this.$refs.grdDetail20.getSelectRowsData().length > 0)
          {
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_make_stock_out_slip")
            );
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
          }
          break;

        case "btnCancel02":
          this.objClick = "btnCancel02";
          if (this.$refs.grdDetail20.getSelectRowsData().length > 0)
          {
            this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel_and_delete_stock_out")
          );
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
          }
          break; 

        case "btnAgreeCF":    
          if (this.objClick == "btnProcess01") {
            this.onProcess("CONFIRM");          
          } else if (this.objClick == "btnCancel01") {
            this.onProcess("CANCEL");  
          } else if (this.objClick == "btnProcess02") {
            this.onProcess2("CONFIRM");          
          } else if (this.objClick == "btnCancel02") {
            this.onProcess2("CANCEL");  
          } 
          
          break;        
      }
    },
    
    onProcess(action) {
      let arrRowSelected =  this.$refs.grdDetail10.getSelectRowsData();
      let strIncomePK = '';
      let strWHPK = '';
        if (arrRowSelected.length == 0)
        {
          this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_income_slip_first"));
          return;
        }
        else
        {
          for(let i = 0; i < arrRowSelected.length; i++)
          {
            strIncomePK += ',' + arrRowSelected[i]["PK"];
            strWHPK += ',' + arrRowSelected[i]["OUT_WH_PK"];
          }
        }
        this.onProcess_run(action, strIncomePK, strWHPK);              
    },

    async onProcess_run(action,strIncomePK,strWHPK) {
      
       const dso = {
        type: "process",
        updpro: "LG_PRO_5030200_TAB01_0",
        para: [action,
              strIncomePK,
              strWHPK,              
              ],
      };

      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
        this.$refs.grdDetail10.loadData();   
        this.$refs.grdDetail11.Clear(); 
        this.$refs.grdDetail22.Clear();       
      }
    },

    onProcess2(action) {
      let arrRowSelected =  this.$refs.grdDetail20.getSelectRowsData();
      let strIncomePK = '';
      let strWHPK = '';
        if (arrRowSelected.length == 0)
        {
          this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_income_slip_first"));
          return;
        }
        else
        {
          for(let i = 0; i < arrRowSelected.length; i++)
          {
            strIncomePK += ',' + arrRowSelected[i]["PK"];
            strWHPK += ',' + arrRowSelected[i]["OUT_WH_PK"];
          }
        }
        this.onProcess2_run(action, strIncomePK, strWHPK);              
    },

    async onProcess2_run(action, strIncomePK, strWHPK) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5030200_TAB02_0",
        para: [action,
              strIncomePK,
              strWHPK                      
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
        this.$refs.grdDetail20.loadData();   
        this.$refs.grdDetail21.Clear(); 
        this.$refs.grdDetail22.Clear();       
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.onChangeCompany1();
          break;   
        case "lstCompany2":
          this.onChangeCompany2();
          break;           
      }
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
        this.modelSearch1.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
      }
      this.onChangeField("lstCompany1");
      this.onChangeField("lstCompany2");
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
        this.modelSearch1.P_WH_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      //this.$refs.grdDetail10.reRender(); 
    },

    async onChangeCompany1(){
      this.isProcessing = true;
      let param = ["",this.user.PK,"FROM_WH","",this.modelSearch1.P_TCO_COMPANY_PK,"",'Y'];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_COMPANY_WH_V4",
        para: param,
      };
      this.dataList.lstWareHouse01 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWareHouse01.length > 0)
      {
        const inWHIdx = this.dataList.lstWareHouse01.findIndex(x => x.WH_ID === this.DF_IN_WH_ID);
        if (inWHIdx > -1) {
          this.modelSearch1.P_WH_PK = this.dataList.lstWareHouse01[inWHIdx].PK;          
        }

        const outWHIdx = this.dataList.lstWareHouse01.findIndex(x => x.WH_ID === this.DF_OUT_WH_ID);
        if (outWHIdx > -1) {
          this.modelSearch1.P_OUT_WH_PK = this.dataList.lstWareHouse01[outWHIdx].PK;          
        }
      }
      //this.modelSearch1.P_WH_PK = 335;
      //this.modelSearch1.P_OUT_WH_PK = 333;       
    },
    async onChangeCompany2(){
      this.isProcessing = true;
      let param = ["",this.user.PK,"FROM_WH","",this.modelSearch2.P_TCO_COMPANY_PK,"",'Y'];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_COMPANY_WH_V4",
        para: param,
      };
      this.dataList.lstWareHouse02 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWareHouse02.length > 0)
      {
        const inWHIdx = this.dataList.lstWareHouse02.findIndex(x => x.WH_ID === this.DF_IN_WH_ID);
        if (inWHIdx > -1) {
          this.modelSearch2.P_WH_PK = this.dataList.lstWareHouse02[inWHIdx].PK;          
        }

        const outWHIdx = this.dataList.lstWareHouse02.findIndex(x => x.WH_ID === this.DF_OUT_WH_ID);
        if (outWHIdx > -1) {
          this.modelSearch2.P_OUT_WH_PK = this.dataList.lstWareHouse02[outWHIdx].PK;          
        }
      }
      // this.modelSearch2.P_WH_PK = 335;
      // this.modelSearch2.P_OUT_WH_PK = 333;      
      
      const dso2 = {
        type: "grid",
        selpro: "LG_SEL_COMPANY_USER_FACTORY_GSF20",
        para: [this.modelSearch2.P_TCO_COMPANY_PK,this.user.PK],
      };
      this.dataList.lstFactory = await this._dsoCall(dso2, "select", false);
      this.modelSearch2.P_FACTORY_PK =  '';
      //this.dataList.lstFactory.unshift({ PK: "", FACTORY_NAME: "" });   
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode( ['LGCM0280'],  this.user.TCO_COMPANY_PK  );
      this.DF_IN_WH_ID  = lstCommoncode[0]["VAL1"];
      this.DF_OUT_WH_ID  = lstCommoncode[0]["VAL2"];
    //   this.dataList.lstCurrency01 = lstCommoncode[0];
    //   this.dataList.lstPriceType01 = lstCommoncode[1];   
      
    //   this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
    //   this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
    //   this.modelSearch1.lstCurrency01 = "";   
    //   if (this.dataList.lstCurrency02.length > 0) {
    //         this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
    //   }       
      
    //   this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
    //   this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
    //   if (this.dataList.lstPriceType01.length > 0) {
    //         this.modelSearch1.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
    //       }  
    //  if (this.dataList.lstPriceType02.length > 0) {
    //         this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
    //       }     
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
