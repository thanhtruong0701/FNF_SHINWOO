<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters class="pl-1 pr-1 pb-2 pt-2">
        <v-col cols="12">
            <v-row no-gutters class="pb-2">
                <v-col cols="12">
                    <v-card>
                        <v-row dense class="pl-5 pr-5">
                            <v-col cols="9">
                            </v-col>
                            <v-col cols="3" class="pl-10">
                                <div class="d-flex">
                                    <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH')" />
                                    <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="On_Click('NEW_POP')" />
                                    <BaseButton icon_type="update" :btn_text="$t('update')" @onclick="On_Click('MODIFY_POP')" />
                                    <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="On_Click('PRINT')" />
                                </div>
                            </v-col>
                        </v-row>
                        <v-row dense class="pl-5 pr-5 pt-3">
                            <v-col cols="4">
                                <BaseSelect :label="$t('company')" v-model="sel_Company" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                            </v-col>
                            <v-col cols="3">
                                <BaseSelect :label="$t('bus_place')" v-model="sel_bus_place" :lstData="cbo_bus_place" item-text="TEXT" item-value="PK" :text_all="$t('select_all')"  />
                            </v-col>
                            <v-col cols="3">
                                <BaseSelect :label="$t('biz_center')" v-model="sel_Biz" :lstData="cbo_Biz" item-text="TEXT" item-value="PK" :text_all="$t('select_all')" />
                            </v-col>
                            <v-col cols="2">
                                <v-text-field clearable dense hide-details :label="$t('contract_no')" v-model="txt_contract_no" @keypress.enter="On_Click('SEARCH')" ></v-text-field>
                            </v-col>
                          
                        </v-row>
                        <v-row dense class="pl-5 pr-5 pt-1 pb-2">
                            <v-col cols="4">
                                <v-text-field dense :readonly="true" hide-details :label="$t('consignor')" v-model="txt_consignor" @keypress.enter="On_Click('SEARCH')" >
                                    <template v-slot:append>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="On_Click('CONSIGNOR')">mdi-window-restore</v-icon>
                                            </template>
                                        </v-tooltip>
                                        <v-tooltip bottom>
                                            <template v-slot:activator="{ on }">
                                                <v-icon v-on="on" :color="currentTheme" @click="txt_consignor = '', txt_consignor_id = '', txt_consignor_pk = ''">mdi-eraser</v-icon>
                                            </template>
                                        </v-tooltip>
                                    </template>
                                </v-text-field>
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('contract_type')" v-model="sel_partner" :lstData="cbo_partner" item-text="NAME" item-value="CODE" :text_all="$t('select_all')" />
                            </v-col>
                            <v-col cols="2">
                                <BaseSelect :label="$t('status')" v-model="sel_status" :lstData="cbo_status" item-text="NAME" item-value="CODE" :text_all="$t('select_all')" />
                            </v-col>
                            <v-col cols="2">
                                <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('contract_from')" @returnValue="dt_from = $event"></date-picker>
                            </v-col>
                            <v-col cols="2">
                                <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('contract_to')" @returnValue="dt_from = $event"></date-picker>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
            <v-row dense>
                <v-col cols="12" class=" pt-1">
                    <DataGridView ref="gridData" :header="[  
                                    {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'SHORT_NAME',            caption: this.$t('biz_place') , allowEditing: false },
                                    {  dataField: 'PL_NM',            caption: this.$t('pl') , allowEditing: false },
                                    {  dataField: 'STATUS_NM',            caption: this.$t('status') , allowEditing: false }, 
                                    {  dataField: 'REVISION',       caption: this.$t('version') , allowEditing: false },
                                    {  dataField: 'CONTRACT_NO',        caption: this.$t('contract_no') , allowEditing: false  },
                                    {  dataField: 'CONTRACT_DATE',  caption: this.$t('contract_date') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'CONSIGNOR_ID', caption: this.$t('consignor_id') , allowEditing: false },
                                    {  dataField: 'CONSIGNOR_NM',          caption: this.$t('consignor_nm') , allowEditing: false }, 
                                    {  dataField: 'CONTRACT_START_DT',  caption: this.$t('contract_start_dt') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'CONTRACT_END_DT',  caption: this.$t('contract_end_dt') , allowEditing: false, dataType: 'date' },
                                    {  dataField: 'REVIEW_DATE',  caption: this.$t('review_date') , allowEditing: false, dataType: 'date' },
                                    
                                    {  dataField: 'DESCRIPTION',          caption: this.$t('description') , allowEditing: false }, 
                                 ]" sel_procedure="CW_SEL_CS50021_CT_NOCACHE" 
                                 :filter_paras="[this.sel_Company, this.sel_bus_place, this.sel_Biz, this.txt_contract_no,   this.txt_consignor_pk, this.txt_consignor_id, this.txt_consignor, this.sel_partner, this.dt_from, this.dt_from, this.sel_status ]" 
                                 :max_height="limitHeight" @is_process="isProcessing=$event" 
                                  @onRowPrepared="onRowPrepared"
                                 @cellDblClick="On_Click('MODIFY_POP')" />

                </v-col>
            </v-row>
        </v-col>
    </v-row>
    <!-- ================================================================= POPUP ======================================================================================= -->
    <v-dialog v-model="dlg_new_update" max-width="1500">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("consignment_contract") }}</span>
                <v-spacer></v-spacer>
                <v-icon dark @click="dlg_new_update = false">mdi-close-thick</v-icon>
            </v-card-title>
            <v-card-actions>
                <v-container fluid class="pt-0">
                    <v-row dense>
                        
                        <v-col cols="12">
                            <div class="d-flex">
                                <BaseSelect :label="$t('version')" v-model="sel_version" :lstData="cbo_version" item-text="NAME" item-value="CODE"  @change="onChangeRevision" />
                                <BaseButton icon_type="add_new" :btn_text="$t('revision')" :disabled="btn_revision" @onclick="On_Click('REVISION')" />
                                <BaseButton icon_type="add_new" :btn_text="$t('new')" @onclick="On_Click('NEW')" />
                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save" @onclick="On_Click('SAVE')" />
                               
                                <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="btn_confirm" @onclick="On_Click('CONFIRM')" />
                                <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="btn_cancel" @onclick="On_Click('CANCEL')" />
                                <BaseButton icon_type="print"   :btn_text="$t('EXCEL')"      :disabled="btn_print_p"      @onclick="On_Click('PRINT')"  />
                                <BaseButton icon_type="print"   :btn_text="$t('PDF')"      :disabled="btn_print_pdf"      @onclick="On_Click('PDF')"  />
                                <BaseButton icon_type="print"   :btn_text="$t('WORD')"      :disabled="btn_print_word"    @onclick="On_Click('WORD')"  />
                                <BaseButton icon_type="print"   :btn_text="$t('WORD EN')"   :disabled="btn_print_word_en" @onclick="On_Click('WORD_EN')"  />
                                <BaseButton icon_type="sync"   :btn_text="$t('update settlement')"   :disabled="btn_print_word_en" @onclick="On_Click('UPDATE_SETTLE')"  />
                                <BaseButton icon_type="copy"   :btn_text="$t('copy')"   :disabled="btn_copy" @onclick="On_Click('COPY')"  />
                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete" @onclick="On_Click('DELETE')" />
                            </div>
                        </v-col>
                    </v-row>
                    <v-row dense class="pl-5 pr-5 pt-3">
                        <v-col cols="4">
                            <BaseSelect :label="$t('company')" v-model="POP_DATA.TCO_COMPANY_PK" :lstData="cbo_Company" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('bus_place')" v-model="POP_DATA.TCO_BUSPLACE_PK" :lstData="cbo_bus_place" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('biz_center')" v-model="POP_DATA.TAC_ABPL_PK" :lstData="cbo_Biz" item-text="TEXT" item-value="PK" />
                        </v-col>
                        <v-col cols="2">
                            <v-text-field dense hide-details :label="$t('contract_no')" v-model="POP_DATA.CONTRACT_NO"></v-text-field>
                        </v-col>
                        <v-col cols="2">
                            <date-picker :defaultType="''" :isClearable="false" :isDisabled="false" :label="$t('contract_date')" :inputValue="POP_DATA.CONTRACT_DATE" @returnValue="POP_DATA.CONTRACT_DATE = $event"></date-picker>
                        </v-col>
                    </v-row>
                    <v-row dense class="pl-5 pr-5 pt-1">
                        <v-col cols="4">
                                <BaseInput :readonly="true" v-model="POP_DATA.CONSIGNOR_NM" :label="$t('consignor')" >
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="On_Click('CONSIGNOR_POP')">mdi-window-restore</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                        <v-col cols="2">
                            <v-text-field clearable dense disabled hide-details :label="$t('charger')" v-model="POP_DATA.CHARGER_NM">
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="On_Click('CHARGER')">mdi-window-restore</v-icon>
                                        </template>
                                    </v-tooltip>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="POP_DATA.CHARGER_PK='',POP_DATA.CHARGER_ID='',POP_DATA.CHARGER_NM=''">mdi-eraser</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>

                            </v-text-field>
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('status')" v-model="POP_DATA.STATUS" :lstData="cbo_status" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('contract_period_from')" :inputValue="POP_DATA.CONTRACT_START_DT" @returnValue="POP_DATA.CONTRACT_START_DT = $event"></date-picker>
                        </v-col>
                        <v-col cols="2">
                            <date-picker :defaultType="''" :isClearable="true" :isDisabled="false" :label="$t('contract_period_to')" :inputValue="POP_DATA.CONTRACT_END_DT" @returnValue="POP_DATA.CONTRACT_END_DT = $event"></date-picker>
                        </v-col>
                    </v-row>
                    <v-row dense class="pl-5 pr-5 pt-1">
                        <v-col cols="4">
                             <BaseInput :readonly="true" v-model="POP_DATA.CONSIGNOR_NM_BILL" :label="$t('bill_to')" >
                                <template v-slot:append>
                                    <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                            <v-icon v-on="on" :color="currentTheme" @click="On_Click('CONSIGNOR_BILL_POP')">mdi-window-restore</v-icon>
                                        </template>
                                    </v-tooltip>
                                </template>
                            </BaseInput>
                        </v-col>
                      
                        <v-col cols="2">
                            <BaseSelect :label="$t('contract_type')" v-model="POP_DATA.CONTRACT_TYPE" :lstData="list_contract_type" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="1">
                            <BaseSelect :label="$t('currency')" v-model="POP_DATA.CCY" :lstData="cbo_ccy" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="1">
                            <v-text-field dense hide-details :label="$t('ex_rate')" v-model="POP_DATA.EX_RATE"> </v-text-field>
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('storage_type')" v-model="POP_DATA.STORAGE_TYPE" :lstData="cbo_storage_type" item-text="NAME" item-value="CODE" />
                        </v-col>
                        <v-col cols="2">
                            <BaseSelect :label="$t('payment_term')" v-model="POP_DATA.PAYMENT_TERM" :lstData="cbo_payment_term" item-text="NAME" item-value="CODE" />
                        </v-col>
                    </v-row>
                    <v-row no-gutters>
                        <v-col cols="12" class="pt-3">
                            <v-tabs dark background-color="#4DB6AC" class="mb-2" height="35" show-arrows color="deep-orange darken-4" v-model="pop_tab_idx">
                               <v-tab>{{ $t('service_item') }} </v-tab>
                                <v-tab>{{ $t('partner_info') }} </v-tab>
                                <v-tab>{{ $t('policy') }} </v-tab>
                                <v-tab>{{ $t('settle_cycle') }} </v-tab>
                                <v-tab>{{ $t('attached_file') }} </v-tab>
                                <v-tab>{{ $t('bank_account') }} </v-tab>
                            </v-tabs>

                            <v-tabs-items v-model="pop_tab_idx" v-resize="onResize">
                                
                                <v-tab-item eager>
                                    <v-row dense>
                                        
                                         <v-col cols="1">
                                             <BaseInput v-model="txt_item_search" :label="$t('item_store')" @keyPressEnter="On_Click('ITEM_DETAIL')" />
                                        </v-col>
                                        <v-col cols="2">
                                           <BaseSelect :label="$t('select_date')" v-model="m_type_date" :lstData="cbo_type_date" item-text="NAME" item-value="CODE"  @change="onChangeTypeDate" />
                                        </v-col>
                                        <v-col cols="1"  v-show="v_show=='FROM'">
                                            <BaseDatePicker v-model="apply_to_dt" :label="$t('apply_to_dt')"  default />
                                        </v-col>
                                         <v-col cols="1"  v-show="v_show=='VAT'">
                                           <BaseSelect :label="$t('vat_rate')" v-model="m_vat_rate" :lstData="cbo_vat_rate" item-text="NAME" item-value="CODE" />
                                        </v-col>
                                         <v-col cols="1">
                                            <BaseButton icon_type="set" onlyIcon :disabled="btn_set_to_dt" @onclick="onSetDateto" />
                                        </v-col>
                                     
                                      
                                        <v-col md="4" class="pl-5 pt-0"  v-show="v_show=='GROUP'">
                                                <BaseInput
                                                v-model="TLG_IT_ITEMGRP_NM"
                                                :label="$t('item_group')"                     
                                                readonly
                                                >
                                                <template v-slot:append>
                                                    <BaseButton icon_type="find"  onlyIcon  :disabled="btn_find_grp" @onclick="onShowGroup" />
                                                    <BaseButton icon_type="reset" onlyIcon :disabled="btn_reset_grp" @onclick="onClearGroup" />
                                                    <BaseButton icon_type="set"   onlyIcon :disabled="btn_set_grp" @onclick="onSetGroup" />
                                                </template>
                                                
                                                </BaseInput>
                                        </v-col> 
                                         <v-col md="4" class="pl-5 pt-0"  v-show="v_show=='ITEM'">
                                                <BaseInput
                                                v-model="TLG_IT_ITEM_OT_NM"
                                                :label="$t('item')"                     
                                                readonly
                                                >
                                                <template v-slot:append>
                                                    <BaseButton icon_type="find"  onlyIcon  :disabled="btn_find_OT_Item" @onclick="onShow_Item_OT" />
                                                    <BaseButton icon_type="reset" onlyIcon :disabled="btn_reset_OT_Item" @onclick="onClear_OT_Item" />
                                                    <BaseButton icon_type="set"   onlyIcon :disabled="btn_set_OT_Item" @onclick="onSet_OT_Item" />
                                                </template>
                                                
                                                </BaseInput>
                                        </v-col> 
                                     
                                        <v-col cols="4">
                                            <div class="d-flex">
                                                <BaseButton icon_type="copy" :btn_text="$t('copy service charge')" :disabled="btn_copy_detail" @onclick="On_Click('COPY_SERVICE')" />
                                                <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="btn_new_detail" @onclick="On_Click('NEW_SERVICE')" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="On_Click('SAVE_SERVICE')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete_detail" @onclick="On_Click('DELETE_SERVICE')" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <DataGridView ref="gridServiceItem" :header="[   
                                                    {  dataField: 'SEQ'      ,  caption: this.$t('no')                , allowEditing: true,width:80, }, 
                                                    {  dataField: 'GRP_NM'      ,  caption: this.$t('grp_nm')          , allowEditing: false ,width:200,}, 
                                                    {  dataField: 'SERVICE_TYPE'   ,  caption: this.$t('service_type')  , allowEditing: true,width:100,
                                                       lookup: { dataSource: this.cbo_service_type, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },
                                                   
                                                    {  dataField: 'SERVICE_CODE_OT'   ,  caption: this.$t('service_code_ot') , allowEditing: false,width:100},
                                                    {  dataField: 'ITEM_CODE'         ,  caption: this.$t('service_item_code') , allowEditing: false,width:200},
                                                    {  dataField: 'PALLET_TYPE'       ,  caption: this.$t('pallet_type')               , allowEditing: true,width:80,
                                                       lookup: { dataSource: this.cbo_pallet_type, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },
                                                    {  dataField: 'SEVICE_NAME_INVOICE'       ,  caption: this.$t('service_litem_name') , allowEditing: true ,width:200,fixed:true  },
                                                    {  dataField: 'SEVICE_NAME_E'           ,  caption: this.$t('service_item_name') , allowEditing: true ,width:200},
                                                    {  dataField: 'DESCRIPTION'        ,  caption: this.$t('remark')             , allowEditing: true ,width:120,  }, 
                                                    {  dataField: 'UOM'                 ,  caption: this.$t('uom')               , allowEditing: true,width:80,
                                                       lookup: { dataSource: this.cbo_uom, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },

                                                    {  dataField: 'U_PRICE'            ,  caption: this.$t('unit_price')         , allowEditing: true, formatFloat: this.decimal_up ,width:120,  },
                                                    {  dataField: 'MIN_QTY'            ,  caption: this.$t('min_qty')         , allowEditing: true, formatFloat:'0',width:120,  },
                                                    {  dataField: 'MAX_QTY'            ,  caption: this.$t('max_qty')         , allowEditing: true, formatFloat:'0',width:120,  },
                                                    {  dataField: 'OVER_UOM'           ,  caption: this.$t('max_uom')               , allowEditing: true,width:120,
                                                       lookup: { dataSource: this.cbo_uom, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },
                                                  
                                                    {  dataField: 'OT_RATE'            ,  caption: this.$t('convert_rate')         , allowEditing: true, formatFloat:'2',width:120,  },
                                                    {  dataField: 'VAT_RATE'                 ,  caption: this.$t('vat_rate')               , allowEditing: true,width:120,
                                                       lookup: { dataSource: this.cbo_vat_rate, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },
                                                   
                                                    {  dataField: 'APPLY_FROM_DT'      ,  caption: this.$t('apply_from')         , allowEditing: true  ,dataType:'date',width:120,  },
                                                    {  dataField: 'APPLY_TO_DT'        ,  caption: this.$t('apply_to')           , allowEditing: true  ,dataType:'date',width:120,  },
                                                    {  dataField: 'REVIEW_DATE'        ,  caption: this.$t('review_date')           , allowEditing: true  ,dataType:'date',width:120,  },
                                                    {  dataField: 'AUTO_CAL_YN'        ,  caption: this.$t('in_default_yn')             , allowEditing: true ,width:120, dataType:'checkbox'}, 
                                                    {  dataField: 'DEFAULT_OUT'        ,  caption: this.$t('out_default_yn')             , allowEditing: true ,width:120, dataType:'checkbox'}, 
                                                    {  dataField: 'TRUCK_TYPE_NM'      ,  caption: this.$t('truck_type')          , allowEditing: false ,width:200,}, 
                                                    {  dataField: 'STORE_NAME'      ,  caption: this.$t('store')          , allowEditing: false ,width:200,}, 
                                                    {  dataField: 'ROUTE'                 ,  caption: this.$t('route')               , allowEditing: true,width:120,
                                                       lookup: { dataSource: this.lst_area, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },
                                                    {  dataField: 'FROM_LOCATION'                 ,  caption: this.$t('from_location')               , allowEditing: true,width:120,
                                                       lookup: { dataSource: this.lst_area, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },
                                                    {  dataField: 'TO_LOCATION'                 ,  caption: this.$t('to_location')               , allowEditing: true,width:120,
                                                       lookup: { dataSource: this.lst_area, displayExpr:'NAME', valueExpr: 'CODE' },    
                                                    },
                                                  
                                                    {  dataField: 'STORE_COMBINE'        ,  caption: this.$t('store_combine')             , allowEditing: true ,width:120,  }, 
                                                    {  dataField: 'DROP_POIT_FEE'            ,  caption: this.$t('drop_point_fee')         , allowEditing: true, formatFloat: this.decimal_up ,width:120,  },
                                                    {  dataField: 'COMBINE_YN'        ,  caption: this.$t('combine_yn')             , allowEditing: true ,width:120,  }, 
                                                    {  dataField: 'SCOPE_OF_WORK'        ,  caption: this.$t('scope_of_work')             , allowEditing: true ,width:120,  }, 
                                                    {  dataField: 'VN_SCOPE_OF_WORK'        ,  caption: this.$t('vn_scope_of_work')             , allowEditing: true ,width:120,  }, 
                                                   
                                                ]" :max_height="scroll_height - 36" 
                                                @is_process="isProcessing=$event" 
                                                sel_procedure="CW_SEL_CS20021_SEVITEM_NOCACHE" 
                                                :filter_paras="[this.POP_DATA.TLG_CONTRACT_M_PK, this.POP_DATA.PK, this.txt_item_search]" 
                                                upd_procedure="CW_UPD_CS20021_SVITEM" 
                                                :update_paras="['PK', 
                                                               'TLG_CONTRACT_M_HIS_PK', 
                                                               'TCS_ITEM_PK', 
                                                               'DESCRIPTION', 
                                                               'UOM',  
                                                               'TLG_CONTRACT_M_PK', 
                                                               'QTY',
                                                               'U_PRICE',
                                                               'OT_RATE ',
                                                               'APPLY_FROM_DT',
                                                               'APPLY_TO_DT',
                                                               'TLG_IT_ITEMGRP_PK',
                                                               'VAT_RATE',
                                                               'VAT_AMOUNT',
                                                               'SERVICE_TYPE',
                                                               'WEIGHT',
                                                               'SCOPE_OF_WORK',
                                                               'VN_SCOPE_OF_WORK' ,
                                                               'AUTO_CAL_YN',
                                                               'SEQ',
                                                               'MIN_QTY',
                                                                'MAX_QTY', 
                                                                'OVER_UOM', 
                                                                'SEVICE_NAME_INVOICE',
                                                                'ITEM_NORMAL_PK',
                                                                'REVIEW_DATE',
                                                                'PALLET_TYPE',
                                                                'SEVICE_NAME_E',
                                                                'TLG_WMS_TD_STORE_PK',
                                                                'TLG_WMS_TD_TRUCK_TYPE_PK',
                                                                'DEFAULT_OUT',
                                                                'ROUTE',
                                                                'FROM_LOCATION',
                                                                'TO_LOCATION',
                                                                'TLG_WMS_TD_STORE_PK_COMBINE',
                                                                'TCS_ITEM_PK_COMBINE',
                                                               ]" 
                                                @row-updated="On_CalGridSerItem" 
                                                select_mode="Multiple"
                                                @cellDblClick="openDialog"
                                                @selection-changed="selectionChanged"
                                                 />
                                </v-tab-item>
                                <v-tab-item eager>
                                    <v-card v-scroll.self="onScroll" class="overflow-y-auto" :height="scroll_height">
                                        <v-row>
                                            <v-col cols="3">
                                                <v-text-field disabled clearable dense hide-details :label="$t('consignor_code')" v-model="POP_DATA.CONSIGNOR_ID"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field disabled clearable dense hide-details :label="$t('consignor_name')" v-model="POP_DATA.CONSIGNOR_NM"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field disabled clearable dense hide-details :label="$t('short_name')" v-model="POP_DATA.CONSIGNOR_SNM"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <BaseSelect :label="$t('partner_type')" v-model="POP_DATA.PARTNER_TYPE" :lstData="cbo_partner" item-text="NAME" item-value="CODE" />
                                            </v-col>
                                        </v-row>
                                        <v-row>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('address')" v-model="POP_DATA.ADDRESS"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('phone_number')" v-model="POP_DATA.PHONE_NUM"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('fax_number')" v-model="POP_DATA.FAX_NO"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('email')" v-model="POP_DATA.EMAIL"></v-text-field>
                                            </v-col>
                                        </v-row>
                                        <v-row>
                                            <v-col cols="3">
                                                <BaseSelect :label="$t('business_condition')" v-model="POP_DATA.BUSINESS_CONDITION" :lstData="cbo_bus_condition" item-text="NAME" item-value="CODE" />
                                            </v-col>
                                            <v-col cols="3">
                                                <BaseSelect :label="$t('product')" v-model="POP_DATA.PRODUCT" :lstData="cbo_product" item-text="NAME" item-value="CODE" />
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('representative')" v-model="POP_DATA.REPRESENTATIVE"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <BaseSelect :label="$t('business')" v-model="POP_DATA.BUSSINESS_TYPE" :lstData="cbo_bus_type" item-text="NAME" item-value="CODE" />
                                            </v-col>
                                        </v-row>
                                        <v-row>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('corporation_number')" v-model="POP_DATA.CORPORATION_NO"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('account_holder')" v-model="POP_DATA.ACCOUNT_HOLDER"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('trading_bank')" v-model="POP_DATA.TRADING_BANK"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('account number')" v-model="POP_DATA.ACCOUNT_NUMBER"></v-text-field>
                                            </v-col>
                                        </v-row>
                                        <v-row>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('tax_classification')" v-model="POP_DATA.TAX_CLASSIFICATION"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('billing_for_accounting_fees')" v-model="POP_DATA.BILLING_FEE"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <BaseSelect :label="$t('sticker_charged_yn')" v-model="POP_DATA.STICKER_CHARGED_YN" :lstData="cbo_sticker" item-text="NAME" item-value="CODE" />
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('date_calculation')" v-model="POP_DATA.DATE_CAL"></v-text-field>
                                            </v-col>
                                        </v-row>
                                        <v-row>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('closing_standard')" v-model="POP_DATA.CLOSING_STANDARD"></v-text-field>
                                            </v-col>
                                            <v-col cols="3">
                                                <v-text-field clearable dense hide-details :label="$t('decimal_point_processing')" v-model="POP_DATA.DECIMAL_POINT"></v-text-field>
                                            </v-col>
                                            <v-col cols="6">
                                                <v-text-field clearable dense hide-details :label="$t('remark')" v-model="POP_DATA.DESCRIPTION"></v-text-field>
                                            </v-col>
                                        </v-row>
                                    </v-card>
                                </v-tab-item>
                                <v-tab-item eager>
                                    <v-row dense>
                                        <v-col cols="10"></v-col>
                                        <v-col cols="2">
                                            <div class="d-flex">
                                                <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="btn_new_detail" @onclick="On_Click('NEW_POLICY')" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="On_Click('SAVE_POLICY')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete_detail" @onclick="On_Click('DELETE_POLICY')" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <DataGridView ref="gridPolicy" :header="[  {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                                                    {  dataField: 'GROUP_ID',       caption: this.$t('group_id') , allowEditing: false },
                                                    {  dataField: 'GROUP_NM',       caption: this.$t('group_nm') , allowEditing: false },
                                                    {  dataField: 'PRIORITY',       caption: this.$t('priority') , allowEditing: false },
                                                    {  dataField: 'CODE',           caption: this.$t('code') , allowEditing: false  },
                                                    {  dataField: 'NAME_D',         caption: this.$t('name_d') , allowEditing: false  },
                                                    {  dataField: 'FURTHER_INFO',   caption: this.$t('further_info') , allowEditing: true },
                                                    {  dataField: 'DESCRIPTION',    caption: this.$t('description') , allowEditing: true  },
                                                ]" :max_height="scroll_height-36" @is_process="isProcessing=$event" 
                                                sel_procedure="CW_SEL_CS20020_POLICY_NOCACHE" 
                                                :filter_paras="[this.POP_DATA.TLG_CONTRACT_M_PK, this.POP_DATA.PK]" 
                                                upd_procedure="CW_UPD_CS20020_POLICY" 
                                                :update_paras="['PK', 'TLG_CONTRACT_M_PK', 'TLG_CONTRACT_M_HIS_PK', 'PRIORITY',  'CODE', 'NAME_D','FURTHER_INFO', 'GROUP_ID','DESCRIPTION']" select_mode="Multiple" />
                                </v-tab-item>
                                <v-tab-item eager>
                                    <v-row dense>
                                        <v-col cols="9"></v-col>
                                        <v-col cols="3">
                                            <div class="d-flex">
                                                <BaseButton icon_type="add_new" :btn_text="$t('cycle')" :disabled="btn_new_cycle" @onclick="On_Click('AUTO_CYCLE')" />
                                                <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="btn_new_detail" @onclick="On_Click('NEW_CYCLE')" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="On_Click('SAVE_CYCLE')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete_detail" @onclick="On_Click('DELETE_CYCLE')" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                     
                                    <DataGridView 
                                       ref="gridCycle" 
                                       :header="[  {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: true },
                                                   {  dataField: 'YYYY',           caption: this.$t('year') , allowEditing: true },
                                                   {  dataField: 'YYYYMM',          caption: this.$t('month') , allowEditing: true },
                                                   {  dataField: 'DATE_FROM',      caption: this.$t('from_date') , allowEditing: true,dataType:'date' },
                                                   {  dataField: 'DATE_TO',        caption: this.$t('date_to') , allowEditing: true,dataType:'date' },
                                                   {  dataField: 'DESCRIPTION',    caption: this.$t('description') , allowEditing: true },
                                                ]" 
                                        :max_height="scroll_height - 36" @is_process="isProcessing=$event" 
                                        sel_procedure="CW_SEL_CS20020_CYCLE_1_NOCACHE" 
                                        :filter_paras="[this.POP_DATA.PK, this.POP_DATA.TLG_CONTRACT_M_PK,this.P_AUTO_CYCLE]" 
                                        upd_procedure="CW_UPD_CS20020_CYCLE" 
                                        :update_paras="['PK', 'TLG_CONTRACT_M_HIS_PK', 'TLG_CONTRACT_M_PK','SEQ','YYYY','YYYYMM','DATE_FROM','DATE_TO','DESCRIPTION']"
                                        select_mode="Multiple"
                                    />
                                </v-tab-item>
                                <v-tab-item eager>
                                    <v-row dense class="pt-1">
                                        <v-col cols="8">
                                             <v-file-input  dense hide-details  prepend-icon="mdi-paperclip"  :accept="''" :label="$t('attach_file')" @change="selectedFile"   v-model="txtFile"  ></v-file-input>
                                        </v-col>
                                        <v-col cols="3">
                                            <div class="d-flex">
                                                <BaseButton icon_type="move_up" :btn_text="$t('upload')" :disabled="btn_new_detail" @onclick="onCallUploadFile" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="On_Click('SAVE_FILE')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete_detail" @onclick="On_Click('DELETE_FILE')" />
                                            </div> 
                                        </v-col>
                                    </v-row>
                                    <v-card v-scroll.self="onScroll" class="overflow-y-auto" :height="scroll_height-36">
                                        <DataGridView ref="gridAttachedFile" :header="[  {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                                       { dataField: 'FILE_NAME',            caption: this.$t('file_name') , allowEditing: false },
                                       { dataField: 'CRT_DT',            caption: this.$t('crt_dt') , allowEditing: false },
                                       { dataField: 'CRT_BY',            caption: this.$t('crt_by') , allowEditing: false }, 
                                       { dataField: 'REMARKS',            caption: this.$t('remarks') , allowEditing: true },

                                                ]" :max_height="scroll_height+1000"
                                                 @is_process="isProcessing=$event" 
                                                 sel_procedure="CW_SEL_CS20020_ATTACH" 
                                                 :filter_paras="[this.POP_DATA.PK, this.POP_DATA.TLG_CONTRACT_M_PK]" 
                                                 upd_procedure="CW_UPD_CS20020_ATTACH_REMARK" 
                                                :update_paras="['PK', 'TLG_CONTRACT_M_HIS_PK', 'TLG_CONTRACT_M_PK','REMARKS']"
                                                @cellDblClick="onCellDbClickAtt"    
                                        />
                                        <v-file-input chips counter class="d-none" multiple show-size small-chips any></v-file-input>
                                    </v-card>
                                </v-tab-item>
                                <v-tab-item eager>
                                    <v-row dense>
                                        <v-col cols="10"></v-col>
                                        <v-col cols="2">
                                            <div class="d-flex">
                                                <BaseButton icon_type="add_new" :btn_text="$t('new')" :disabled="btn_new_detail" @onclick="On_Click('NEW_BANK')" />
                                                <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="btn_save_detail" @onclick="On_Click('SAVE_BANK')" />
                                                <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="btn_delete_detail" @onclick="On_Click('DELETE_BANK')" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                    <DataGridView ref="gridBankAcount" :header="[   {  dataField: 'SEQ',            caption: this.$t('seq') , allowEditing: false },
                                                                                    {  dataField: 'CCY',            caption: this.$t('currentcy') , allowEditing: false },
                                                                                    {  dataField: 'BEDEFI_BANK_NM', caption: this.$t('bank_name')    , allowEditing: false },
                                                                                    {  dataField: 'ACCOUNT_NO',     caption: this.$t('account_no')   , allowEditing: false },
                                                                                    {  dataField: 'BRANCH',         caption: this.$t('branch')   , allowEditing: false },
                                                                                    {  dataField: 'USE_YN',         caption: this.$t('use_yn')       , allowEditing: true ,dataType:'checkbox'}, 
                                                                                    {  dataField: 'DEFAULT_YN',     caption: this.$t('default_yn')   , allowEditing: true,dataType:'checkbox' },
                                                                                    {  dataField: 'DESCRIPTION',    caption: this.$t('remark')   , allowEditing: true },
                                            ]" :max_height="scroll_height" @is_process="isProcessing=$event" 
                                            sel_procedure="CW_SEL_CS20020_BANK_NOCACHE" :filter_paras="[this.POP_DATA.TLG_CONTRACT_M_PK, this.POP_DATA.PK]" 
                                            upd_procedure="CW_UPD_CS20020_BANK" 
                                            :update_paras="['PK', 'TLG_CONTRACT_M_PK', 'TLG_CONTRACT_M_HIS_PK', 'TAC_BFBENEFICIARY_PK', 'TCO_BUSPARTNER_PK', 'USE_YN', 'DEFAULT_YN', 'DESCRIPTION']" />
                                </v-tab-item>
                            </v-tabs-items>
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-actions>
        </v-card>
    </v-dialog>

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
                            <v-text-field :label="$t('item_code_name')" v-model="txt_item" clearable dense hide-details  @keypress.enter="On_Click('SEARCH_ITEM')" />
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
                                     sel_procedure="CW_SEL_CS20020_ITEM_NOCACHE" 
                                     :filter_paras="[this.sel_item_group, this.txt_item, this.POP_DATA.TLG_CONTRACT_M_PK,this.POP_DATA.PK]" 
                                     :per_height="100" @is_process="isProcessing=$event" @onSelectionChanged="On_CountItem" select_mode="Multiple" />

                        </v-col>
                    </v-row>
                </v-container>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <v-dialog v-model="dlg_service_from_contract" max-width="1400">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("copy_service_charge") }}</span>
                <v-spacer></v-spacer>
                <v-icon dark @click="dlg_service_from_contract = false">mdi-close-thick</v-icon>
            </v-card-title>
            <v-card-actions>
                <v-container fluid class="pt-2">
                    <v-row no-gutters>
                        <v-col cols="2">
                             <v-text-field :label="$t('contract_no')" v-model="txt_copy_contract_no" clearable dense hide-details  @keypress.enter="On_Click('SEARCH_COPY_ITEM')" />
                        </v-col>
                        <v-col cols="1"></v-col>
                        <v-col cols="3">
                            <v-text-field :label="$t('item_code_name')" v-model="txt_copy_item" clearable dense hide-details  @keypress.enter="On_Click('SEARCH_COPY_ITEM')" />
                        </v-col>
                        <v-col cols="2">
                            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="On_Click('SEARCH_COPY_ITEM')" />
                        </v-col>
                        <v-spacer></v-spacer>
                        <v-col cols="2">
                            {{item_rows}}
                        </v-col>
                        <v-col cols="2">
                            <BaseButton icon_type="set" :btn_text="$t('select')" @onclick="On_Click('SET_COPY_SERVICE')" />
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="12">
                            <DataGridView ref="gridcopyItem" 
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
                                     sel_procedure="CW_SEL_CS20020_COPY_ITEM_NOCACHE" 
                                     :filter_paras="[this.txt_copy_contract_no, this.txt_copy_item]" 
                                     :per_height="100" @is_process="isProcessing=$event" @onSelectionChanged="On_CountCopyItem" select_mode="Multiple" />
              
               
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <v-dialog v-model="dlg_comm_policy" max-width="800">
        <v-card>
            <v-card-title class="headline primary-gradient white--text py-2">
                <span>{{ $t("get_item") }}</span>
                <v-spacer></v-spacer>
                <v-icon dark @click="dlg_comm_policy = false">mdi-close-thick</v-icon>
            </v-card-title>
            <v-card-actions>
                <v-container fluid class="pt-2">
                    <v-row no-gutters>
                        <v-col cols="3">

                        </v-col>
                        <v-col cols="3">

                        </v-col>
                        <v-col cols="2">

                        </v-col>
                        <v-spacer></v-spacer>
                        <v-col cols="2">
                            {{item_rows}}
                        </v-col>
                        <v-col cols="2">
                            <BaseButton icon_type="set" :btn_text="$t('select')" @onclick="On_Click('SET_POLICY')" />
                        </v-col>
                    </v-row>
                    <v-row>
                        <v-col cols="12">
                            <DataGridView ref="gridCommPolicy" :header="[  {  dataField: 'GROUP_CODE',           caption: this.$t('group_code') , allowEditing: false },
                                        {  dataField: 'GROUP_NAME',           caption: this.$t('group_name') , allowEditing: false },
                                        {  dataField: 'VAL1',           caption: this.$t('priority') , allowEditing: false },
                                        {  dataField: 'CODE',           caption: this.$t('code') , allowEditing: false },
                                        {  dataField: 'NAME',           caption: this.$t('name') , allowEditing: false },
                                        {  dataField: 'LNAME',          caption: this.$t('lname') , allowEditing: false },
                                        {  dataField: 'FNAME',          caption: this.$t('fname') , allowEditing: false }, 
                                    ]" sel_procedure="CW_SEL_CS20020_COMPOL_NOCACHE" :filter_paras="['0', 'CS0012']" :max_height="limitHeight-300" @is_process="isProcessing=$event" @onSelectionChanged="On_CountItemPolicy" select_mode="Multiple" />
                        </v-col>
                    </v-row>
                </v-container>
            </v-card-actions>
        </v-card>
    </v-dialog>

    
   
    <!-- ================================================================= POPUP ======================================================================================= -->
    <alert-dialog ref="alertDialog"></alert-dialog>
    <dynamic-dialog ref="dlg_pop" :companyPK="Number(sel_Company)" :header="dynamicHeader" :codeLabel="codeLabel" :nameLabel="nameLabel" :dialogTitle="dialogTitle" :procedure="procedure" :moreParas="moreParas" :autoSearch="autoSearch" @returnData="CallBack_DLG"></dynamic-dialog>
    <partner-dialog ref="partnerDialog" @callBackData="CallBackPartner" />
    <beneficiary-dialog ref="refBeneficiaryDialog" @returnData="handleReturnedBankAcc" />
    <dynamic-dialog
      ref="refDynamicDialog"
      :companyPK="user.TCO_COMPANY_PK"
      :header="dynamicHeader"
      :listLabel="listLabel"
      :listData="listData"
      :codeLabel="codeLabel"
      :nameLabel="nameLabel"
      :dialogTitle="dialogTitle"
      :procedure="procedure"
      :moreParas="moreParas"
      :autoSearch="autoSearch"
      :multiSelectMode="multiSelectMode"
      @returnData="onSelectItemInfo"
    ></dynamic-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <upd-infor ref="refUpdInfor"></upd-infor>
</v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
/*==================================================================== BEGIN IMPORT COMPONENT ======================================================================================*/
import DynamicDialog from "@/components/dialog/DynamicDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from "@/components/dialog/CWERPPartnerDialog";
import BeneficiaryDialog from "@/components/dialog/BeneficiaryDialog";
import UpdInfor from '@/pages/CS/20/CS20020_POP01';
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

/*==================================================================== END IMPORT COMPONENT & BEGIN export default==================================================================*/
export default {
    /*############### DEFAULT #######################*/
    layout: "default",
    middleware: "user",
    /*############### components ####################*/
    components: {
        AlertDialog,
        DynamicDialog,
        DatePicker,
        PartnerDialog,
        BeneficiaryDialog,
        UpdInfor,
        ConfirmDialog,
    },
    /*############### data ####################*/
    data: () =>
        ({
            dynamicHeader: [],
            codeLabel: "",
            nameLabel: "",
            dialogTitle: "",
            procedure: "",
            moreParas: null,
            autoSearch: false,
            action_dlg: "",
            sel_Company: "",
            cbo_Company: [],

            cbo_partner: [],
            sel_partner: "",

            list_contract_type: [],
            sel_contract_type: "",

            sel_Biz: "",
            cbo_Biz: [],
            
            lst_area: [],
            txt_consignor: "",
            txt_consignor_id: "",
            txt_consignor_pk: "",

            dlg_new_update: false,

            btn_revision: true,
            btn_save: true,
            btn_confirm: true,
            btn_cancel: true,
            btn_delete: true,
            btn_upload: true,
            btn_print_p: true,
            btn_print_pdf: true,
            btn_print_word: true,
            btn_print_word_en: true,
            cbo_version: [],
            sel_version: "",
            pop_tab_idx: 0,
            scrollInvoked: 0,

            cbo_partner: [],
            sel_partner: "",
            decimal_up :0,
            POP_PARAM: ["_rowstatus", "PK", "TCO_COMPANY_PK", "TAC_ABPL_PK",
                   "TCO_BUSPARTNER_PK", "CONSIGNOR_ID", "CONSIGNOR_NM", "CONSIGNOR_SNM",                  
                 "CONTRACT_NO", "CONTRACT_DATE", "STATUS",
                "CONTRACT_START_DT", "CONTRACT_END_DT", "CONTACT_NO", "DESCRIPTION", "REVISION", "PARTNER_TYPE", "TLG_CONTRACT_M_PK",
                "TCO_BUSPLACE_PK", "CHARGER_PK", "CHARGER_ID", "CHARGER_NM", "BUSSINESS_TYPE", "LIQUI_DATE", "BUSINESS_CONDITION", "ADDRESS", "PRODUCT",
                "FAX_NO", "EMAIL", "ACCOUNT_HOLDER", "TRADING_BANK", "ACCOUNT_NUMBER", "TAX_CLASSIFICATION", "BILLING_FEE",
                "STICKER_CHARGED_YN", "DECIMAL_POINT", "CONFIRM_BY", "CONFIRM_DT", "CANCEL_BY", "CANCEL_DT", "CCY", "EX_RATE", "CORPORATION_NO", "REPRESENTATIVE",
                "DATE_CAL", "CLOSING_STANDARD", "PHONE_NUM", "CONFIRM_YN", "TOTAL_NET_AMT", "TOTAL_VAT_AMT","STORAGE_TYPE","PAYMENT_TERM",
                 "TCO_BUSPARTNER_PK_BILL", "CONSIGNOR_ID_BILL", "CONSIGNOR_NM_BILL", "CONSIGNOR_SNM_BILL","CONTRACT_TYPE"
            ],
            POP_DATA: null,
            cbo_status: [],
            cbo_bus_place: [],
            cbo_bus_condition: [],
            cbo_product: [],
            cbo_bus_type: [],
            cbo_sticker: [],
            cbo_storage_type: [],
            cbo_payment_term: [],
            sel_grid: [],
            sel_bus_place: "",
            sel_status: "",
            txt_contract_no: "",
            dt_contract: "",
            dt_from: "",
            dt_to: "",
            cbo_uom: [],
            cbo_pallet_type: [],
            dlg_item: false,
            dlg_service_from_contract:false,
            txt_copy_contract_no:"",
            txt_copy_item:"",
            sel_item_group: "",
            cbo_item_group: [],
            txt_item: "",
            item_rows: "",
            txt_item_search:"",
            apply_from_dt:"",
            apply_to_dt:"",
            review_dt:"",
            TLG_IT_ITEMGRP_PK:"",
            TLG_IT_ITEMGRP_NM:"",
            TLG_IT_ITEM_OT_PK:"",
            TLG_IT_ITEM_OT_NM:"",
            STORE_NAME:"",
            STORE_PK:"",
            btn_copy_detail: true,
            btn_new_detail: true,
            btn_save_detail: true,
            btn_find_OT_Item: true,
            btn_reset_OT_Item: true,
            btn_set_OT_Item: true,
            btn_delete_detail: true,
            btn_new_cycle: true,
            btn_find_grp: true,
            btn_reset_grp: true,
            btn_set_grp: true,
            btn_set_from_dt: true,
            btn_set_to_dt: true,
            btn_copy: true,
            dlg_comm_policy: false,
            f_lag0: true,
            f_lag1: true,
            f_lag2: true,
            f_lag3: true,
            f_lag4: true,
            f_lag5: true,
            cbo_ccy: [],
            cbo_vat_rate: [],
            cbo_service_type: [],
            txtFile: [],
            fileSave: null,
            P_AUTO_CYCLE:"N",
            selectedAccount: "",
            cellDblClickgrdDetail: {},
            multiSelectMode: false,
            listLabel: "",
            listData: [],
            objClick: "",
            cbo_type_date: [],
            m_type_date:"FROM",
            m_vat_rate:"",
            v_show:"FROM",
           

        }),
    /*############### created #######################*/
    created() {
        this.getCompanyList();
         this.getListCodes();
        this.POP_DATA = this._initArray(this.POP_PARAM);
        //console.log(this.POP_DATA )
         this.cbo_type_date = [{CODE: "FROM", NAME: this.$t('apply_from_date')}, {CODE: "TO_DATE", NAME: this.$t('apply_to_date')}
                             , {CODE: "REVIEW", NAME: this.$t('review_date')}
                             , {CODE: "VAT_RATE", NAME: this.$t('vat_rate')}
                             , {CODE: "SERVICE_CODE_OT_TEXTBOX", NAME: this.$t('service_code_ot')}
                             , {CODE: "GROUP", NAME: this.$t('item_group')}
                             ];
   
    },
    /*############### watch ######################*/
    watch: {

        async "POP_DATA.CCY"(val) {
            if (val) {
                this.getExrate()
            }
        },
        async "POP_DATA.CONTRACT_DATE"(val) {
            if (val) {
                this.getExrate()
            }
        },
        async "POP_DATA.TCO_COMPANY_PK"(val) {
            if (val) {
                this.getCommonCode("PARTNER_TYPE");
                this.getCommonCode("STATUS");
                this.getCommonCode("BUS_CONDITION");
                this.getCommonCode("PRODUCT");
                this.getCommonCode("BUS_TYPE");
                this.getCommonCode("STICKER");
                this.getCommonCode("CCY");
                this.getCommonCode("VAT_RATE");
                this.getCommonCode("SERVICE_TYPE");
                this.getCommonCode("STORAGE_TYPE");
                this.getCommonCode("PAYMENT_TERM");
                this.getBizCenter();
                this.getBusPlace();
                this.getUom();
                this.getItemGroup();
            }
        },
        sel_version(val) {
            
            if (val) {
                this.On_CrtPop(val)
                this.pop_tab_idx = 0;
                this.f_lag0 = true;
                this.f_lag1 = true;
                this.f_lag2 = true;
                this.f_lag3 = true;
                this.f_lag4 = true;
                this.f_lag5 = true;
            }
        },
        dlg_new_update(val) {

            if (val == false) {
                if (this.action_dlg == 'SAVE' || this.action_dlg == 'DELETE' || this.action_dlg == 'CANCEL' || this.action_dlg == 'CONFIRM' || this.action_dlg == 'REVISION') {
                    this.On_GridSearch();
                }

                this.f_lag0 = true;
                this.f_lag1 = true;
                this.f_lag2 = true;
                this.f_lag3 = true;
                this.f_lag4 = true;
                this.f_lag5 = true;

            } else {
                this.pop_tab_idx = 0;
                // this.On_SetButton();
               // this.$refs.gridServiceItem.loadData();
            }

        },
        dlg_item(val) {
            setTimeout(() => {
                this.$refs.gridItem.Clear();
            }, 100);
        },
        dlg_comm_policy(val) {},
        /*pop_tab_idx(val) {
            
            setTimeout(() => {

                switch (val) {
                    case 0:
                         this.$refs.gridServiceItem.loadData();
                       
                    break;
                    case 1:
                      
                    break;
                    case 2:
                         this.$refs.gridPolicy.loadData();
                       
                    break;
                    case 3:
                         this.$refs.gridCycle.loadData();
                        
                    break;
                    case 4:
                         this.$refs.gridAttachedFile.loadData();
                       
                        break;
                    case 5:
                       this.$refs.gridBankAcount.loadData();
                      
                   break;
                }
            }, 500);
        }*/
    },
    /*############### computed ######################*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            return (this.windowHeight - 370)
        },
        scroll_height() {
            return (this.windowHeight / 2) + 20
        },
        limitHeightp() {
            return (this.windowHeight - 400)
        },
        limitHeight3() {
            return (this.windowHeight - 650)
        },
    },
    /*############### mounted #######################*/
    mounted() {
        this.sel_Company = this.user.TCO_COMPANY_PK;
        this.POP_DATA.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    },
    /*############### methods #######################*/
    methods: {
        onScroll() {
            this.scrollInvoked++;
        },
        async getCompanyList() {
            const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK]
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.cbo_Company = result;
            }
        },
        async getItemGroup() {
            const dso = {
                type: 'list',
                selpro: 'LG_LST_FREEITEM_DIALOG',
                para: ["ITEMGRP", this.POP_DATA.TCO_COMPANY_PK, this.user.PK, '']
            }
            const result = await this._dsoCall(dso, 'select', false);
            if (result) {
                this.cbo_item_group = result;
            }
        },
        async getBizCenter() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_PL",
                para: [this.POP_DATA.TCO_COMPANY_PK],
            };

            const result = await this._dsoCall(dso, "select", false);

            if (result) {
                this.cbo_Biz = result;
                if (result.length > 0) {
                    this.POP_DATA.TAC_ABPL_PK = result[0][0];
                }

            }

        },
        async getBusPlace() {
            const dso = {
                type: "list",
                selpro: "LG_SEL_WMS_BIZ1",
                para: [this.POP_DATA.TCO_COMPANY_PK],
            };

            const result = await this._dsoCall(dso, "select", false);

            if (result) {
                this.cbo_bus_place = result;
                if (result.length > 0) {
                    this.POP_DATA.TCO_BUSPLACE_PK = result[0][0];
                }
            }

        },
        async getExrate() {
            this.POP_DATA.EX_RATE = await this._getExchangeRate(this.POP_DATA.CONTRACT_DATE, this.POP_DATA.TCO_COMPANY_PK, this.POP_DATA.CCY);
            if (this.POP_DATA.CCY != "VND"){
             this.decimal_up=2 ;
            }else{
                this.decimal_up=0 ;
            }
        },
        async getUom() {
            const dso_uom = {
                type: 'list',
                selpro: 'LG_LST_UOM_C',
                para: [this.POP_DATA.TCO_COMPANY_PK]
            }
            this.cbo_uom = await this._dsoCall(dso_uom, 'select', false);
        },
        async getPallet_type() {
            const dso_uom = {
                type: 'list',
                selpro: 'LG_LST_UOM_C',
                para: [this.POP_DATA.TCO_COMPANY_PK]
            }
            this.cbo_uom = await this._dsoCall(dso_uom, 'select', false);
        },
       
        async getCommonCode(obj) {
            var Param = [];
            switch (obj) {
                case "PARTNER_TYPE":
                    this.Param = "CS2001";
                    break;
                case "STATUS":
                    this.Param = "CS0006";
                    break;
                case "BUS_CONDITION":
                    this.Param = "CS0008";
                    break;
                case "PRODUCT":
                    this.Param = "CS0009";
                    break;
                case "BUS_TYPE":
                    this.Param = "CS0010";
                    break;
                case "STICKER":
                    this.Param = "CS0007";
                    break;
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
                case "PAYMENT_TERM":
                    this.Param = "ACCR0020";
                break;    

            }
            const result = await this._getCommonCode(this.Param, this.POP_DATA.TCO_COMPANY_PK);
            if (result.length > 0) {
                switch (obj) {
                    case "PARTNER_TYPE":
                        this.cbo_partner = result;
                        this.list_contract_type= result;
                        break;
                    case "STATUS":
                        this.cbo_status = result;
                        break;
                    case "BUS_CONDITION":
                        this.cbo_bus_condition = result;
                        break;
                    case "PRODUCT":
                        this.cbo_product = result;
                        break;
                    case "BUS_TYPE":
                        this.cbo_bus_type = result;
                        break;
                    case "STICKER":
                        this.cbo_sticker = result;
                        break;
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
                     case "PAYMENT_TERM":
                        this.cbo_payment_term = result;
                        break;     

                }
            }
        },
        CallBack_DLG() {

        },
        async getListCodes() 
        {
            let lstCommoncode = await this._getCommonCode2(
                ["CS0038", "CS2002"],
                this.user.TCO_COMPANY_PK
            );
            this.cbo_pallet_type = lstCommoncode[0];
            this.lst_area = lstCommoncode[1];

         
       },
        CallBackPartner(data) {
           
            switch (this.action_dlg) {
                case "CONSIGNOR":
                    this.txt_consignor_pk = `${data.PK}`;
                    this.txt_consignor_id = `${data.PARTNER_ID}`;
                    this.txt_consignor = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
                    //this.sel_partner = `${data.PARTNER_TYPE}`;
                    break;
                case "CONSIGNOR_POP":

                    this.POP_DATA.TCO_BUSPARTNER_PK = data.PK;
                    this.POP_DATA.CONSIGNOR_ID = data.PARTNER_ID;
                    this.POP_DATA.CONSIGNOR_NM = data.PARTNER_ID+'-'+data.PARTNER_NAME;
                    this.POP_DATA.CONSIGNOR_SNM = data.PARTNER_NAME;
                    this.POP_DATA.CONTACT_NO = data.PK;
                    this.POP_DATA.DESCRIPTION = data.DESCRIPTION;
                    this.POP_DATA.PARTNER_TYPE = data.PARTNER_TYPE;
                    this.POP_DATA.BUSSINESS_TYPE = data.BUSINESS;
                    this.POP_DATA.BUSINESS_CONDITION = data.BUSINESS_CONDITION;
                    this.POP_DATA.ADDRESS = data.ADDR1;
                    this.POP_DATA.FAX_NO = data.FAX_NO;
                    this.POP_DATA.EMAIL = data.EMAIL_ADDRESS;
                    this.POP_DATA.ACCOUNT_HOLDER = data.PK;
                    this.POP_DATA.TRADING_BANK = data.PK;
                    this.POP_DATA.ACCOUNT_NUMBER = data.PK;
                    this.POP_DATA.TAX_CLASSIFICATION = data.TAX_CLASSIFICATION;
                    this.POP_DATA.BILLING_FEE = "";
                    this.POP_DATA.STICKER_CHARGED_YN = "";
                    this.POP_DATA.DECIMAL_POINT = "";
                    this.POP_DATA.CORPORATION_NO = data.CORP_NUMBER;
                    this.POP_DATA.REPRESENTATIVE = data.REPRESENTATIVE;
                    this.POP_DATA.DATE_CAL = "";
                    this.POP_DATA.CLOSING_STANDARD = "";
                    this.POP_DATA.PHONE_NUM = data.PHONE_NO;
                   // this.POP_DATA.TCO_COMPANY_PK = data.TCO_COMPANY_PK ;
                    this.POP_DATA.TCO_BUSPLACE_PK = data.TCO_BUSPLACE_PK ;

                    this.POP_DATA.TCO_BUSPARTNER_PK_BILL = data.PK;
                    this.POP_DATA.CONSIGNOR_ID_BILL = data.PARTNER_ID;
                    this.POP_DATA.CONSIGNOR_NM_BILL = data.PARTNER_ID +'-'+data.PARTNER_NAME;
                    this.POP_DATA.CONSIGNOR_SNM_BILL = data.PARTNER_NAME;

                    break;
                case "CONSIGNOR_BILL_POP": 
                //debugger
                    this.POP_DATA.TCO_BUSPARTNER_PK_BILL = data.PK;
                    this.POP_DATA.CONSIGNOR_ID_BILL = data.PARTNER_ID;
                    this.POP_DATA.CONSIGNOR_NM_BILL = data.PARTNER_ID +'-'+ data.PARTNER_NAME;
                    this.POP_DATA.CONSIGNOR_SNM_BILL = data.PARTNER_NAME;  
                break;
            }
        },
        On_change_Tab() {},
        On_Click(obj) {
            this.action_dlg = obj;
            switch (obj) {
                case "CONSIGNOR":
                    
                case "CONSIGNOR_POP":
                    this.$refs.partnerDialog.dialogIsShow = true
                    break;
                case "CONSIGNOR_BILL_POP":
                    this.$refs.partnerDialog.dialogIsShow = true
                    break;    
                case "SEARCH":
                    this.On_GridSearch();
                    break;
                case "NEW_POP":
                    this.dlg_new_update = true;
                    this.On_New();
                    break;
                case "NEW":
                    this.On_New();

                    break;
                case "MODIFY_POP":
                    this.sel_grid = this.$refs.gridData.getSelectRowsData();
                    
                    if (this.sel_grid.length == 0) {
                        this.$refs.alertDialog.showAlert("warning", "Error", "PLS_CHOOSE_ONE_ROW_TO_UPDATE");
                        return;
                    }
                    var p_his_pk = this.sel_grid[0].TLG_CONTRACT_M_HIS_PK;
                    var p_pk = this.sel_grid[0].TLG_CONTRACT_M_PK;
                   
                    this.Get_Version(p_pk, p_his_pk);
                    
                    this.dlg_new_update = true;
                   // this.$refs.gridServiceItem.loadData();
                break;
                case "SAVE":
                    if (this.On_ValtionSave() == true) {
                        this.On_CrtSavePop('UI');
                    }
                    break;
                case "DELETE":
                  
                    this.On_CrtSavePop('D');
                    break;
                case "CONFIRM":
                  
                    this.On_ConfirmCancel('CONFIRM');
                    break;
                case "CANCEL":
                   
                    this.On_ConfirmCancel('CANCEL');
                    break;
                case "REVISION":
                   
                    this.On_Revision();
                    break;
                case "UPDATE_SETTLE":
                  
                    this.On_UpdateSettle();
                    break;    
                case "COPY":
                  
                    this.On_Copy();
                    break;     
                case "NEW_SERVICE":
                    this.dlg_item = true;
                    break;
                case "COPY_SERVICE":
                    this.dlg_service_from_contract = true;
                    break;    
                case "SEARCH_ITEM":
                    this.$refs.gridItem.loadData();
                    break;
                 case "SEARCH_COPY_ITEM":
                    this.$refs.gridcopyItem.loadData();
                    break;    
                case "SET_ITEM_SERVICE":
                    this.On_SetItemService();
                    break;
                 case "SET_COPY_SERVICE":
                    this.On_SetCopyService();
                    break;    
                case "SAVE_SERVICE":
                    this.$refs.gridServiceItem.saveData();

                    var total_net = 0;
                    var total_vat = 0;
                    var objServiceItem = this.$refs.gridServiceItem.getDataSource();
                    objServiceItem.forEach((row) => {
                        total_net = total_net + Number(row.AMOUNT);
                        total_vat = total_vat + Number(row.VAT_AMOUNT);
                    });
                    this.POP_DATA.TOTAL_NET_AMT = this._formatNumber(total_net, 2);
                    this.POP_DATA.TOTAL_VAT_AMT = this._formatNumber(total_vat, 2);
                    break;
                case "DELETE_SERVICE":
                    this.$refs.gridServiceItem.deleteRows();
                    break;

                case "NEW_POLICY":
                    this.dlg_comm_policy = true;
                    setTimeout(() => {
                        this.$refs.gridCommPolicy.loadData();
                    }, 100);

                break;
                case "SET_POLICY":
                    this.On_SetPolicy();
                    break;
                case "SAVE_POLICY":
                    this.$refs.gridPolicy.saveData();
                    break;
                case "DELETE_POLICY":
                    this.$refs.gridPolicy.deleteRows();
                    break;
                case "NEW_CYCLE":
                     let insertRow = {};
                    insertRow.SEQ = this.$refs.gridCycle.getDataSource().length + 1;
                    insertRow.PK = this._uniqueID();
                    insertRow.TLG_CONTRACT_M_PK = this.POP_DATA.TLG_CONTRACT_M_PK;
                    insertRow.TLG_CONTRACT_M_HIS_PK = this.POP_DATA.PK;
                    insertRow.YYYY = '';
                    insertRow.YYYYMM = '';
                    insertRow.DATE_FROM = this.POP_PARAM.CONTRACT_START_DT;
                    insertRow.DATE_TO = '';
                    insertRow.DESCRIPTION = '';
                    this.$refs.gridCycle.addRowStruct(insertRow);

                break;
                case "AUTO_CYCLE":
                     this.P_AUTO_CYCLE="Y";
                     this.$refs.gridCycle.loadData();
                     // this.P_AUTO_CYCLE="N";
                break;
                case "SAVE_CYCLE":
                     this.P_AUTO_CYCLE="N";
                    this.$refs.gridCycle.saveData();
                break;
                case "DELETE_CYCLE":
                     this.P_AUTO_CYCLE="N";
                    this.$refs.gridCycle.deleteRows();
                break;
                case "NEW_BANK":
                    this.$refs.refBeneficiaryDialog.tco_buspartner_pk = this.POP_DATA.TCO_BUSPARTNER_PK;
                    this.$refs.refBeneficiaryDialog.selectedCompany = this.POP_DATA.TCO_COMPANY_PK;
                    this.$refs.refBeneficiaryDialog.dialogIsShow = true
                    break;
                case "SAVE_BANK":
                    this.$refs.gridBankAcount.saveData();
                    break;
                case "DELETE_BANK":
                    this.$refs.gridBankAcount.deleteRows();
                    break;
                case "SAVE_FILE":
                    this.$refs.gridAttachedFile.saveData();
                    break;
                case "DELETE_FILE":
                    this.$refs.gridAttachedFile.deleteRows();
                break;
                case "PRINT":
                    this.onReport(); 
                break;
                case "PDF":
                    this.onReportpdf(); 
                break;
                case "WORD":
                    this.onReportword('VN'); 
                break;
                case "WORD_EN":
                    this.onReportword('EN'); 
                break;
                case "ITEM_DETAIL":
                    this.$refs.gridServiceItem.loadData();
                break;
              
            }
        },
        async On_GridSearch() {
            this.$refs.gridData.loadData();
        },
        handleReturnedBankAcc(item) {

            let insertRow = {};
            insertRow.SEQ = this.$refs.gridBankAcount.getDataSource().length + 1;
            insertRow.PK = this._uniqueID();
            insertRow.TLG_CONTRACT_M_PK = this.POP_DATA.TLG_CONTRACT_M_PK;
            insertRow.TLG_CONTRACT_M_HIS_PK = this.POP_DATA.PK;
            insertRow.TAC_BFBENEFICIARY_PK = item.PK;
            insertRow.TCO_BUSPARTNER_PK = this.POP_DATA.TCO_BUSPARTNER_PK;
            insertRow.USE_YN = 'Y';
            insertRow.DEFAULT_YN = 'N';
            insertRow.CCY = item.CCY;
            insertRow.BEDEFI_BANK_NM = item.BEDEFI_BANK_NM;
            insertRow.ACCOUNT_NO = item.ACCOUNT_NO;
            insertRow.BRANCH = item.BRANCH;
            this.$refs.gridBankAcount.addRowStruct(insertRow);
        },
        On_New() {
            this.POP_DATA = this._initArray(this.POP_PARAM);
            //console.log(this.POP_DATA)
            var reset = {
                _rowstatus: "I",
                PK: "",
                TCO_COMPANY_PK: this.sel_Company,
                TAC_ABPL_PK: "",
                TCO_BUSPARTNER_PK: "",
                CONSIGNOR_ID: "",
                CONSIGNOR_NM: "",
                CONSIGNOR_SNM: "",
                CONTRACT_NO: "",
                CONTRACT_DATE: this._CurrentDate(""),
                STATUS: "1",
                CONTRACT_START_DT: "",
                CONTRACT_END_DT: "",
                CONTACT_NO: "",
                DESCRIPTION: "",
                REVISION: "",
                PARTNER_TYPE: "",
                TLG_CONTRACT_M_PK: "",
                TCO_BUSPLACE_PK: "",
                CHARGER_PK: "",
                CHARGER_ID: "",
                CHARGER_NM: "",
                BUSSINESS_TYPE: "",
                LIQUI_DATE: "",
                BUSINESS_CONDITION: "",
                ADDRESS: "",
                PRODUCT: "",
                FAX_NO: "",
                EMAIL: "",
                ACCOUNT_HOLDER: "",
                TRADING_BANK: "",
                ACCOUNT_NUMBER: "",
                TAX_CLASSIFICATION: "",
                BILLING_FEE: "",
                STICKER_CHARGED_YN: "",
                DECIMAL_POINT: "",
                CONFIRM_BY: "",
                CONFIRM_DT: "",
                CANCEL_BY: "",
                CANCEL_DT: "",
                CCY: "",
                EX_RATE: "",
                CORPORATION_NO: "",
                REPRESENTATIVE: "",
                DATE_CAL: "",
                CLOSING_STANDARD: "",
                PHONE_NUM: "",
                CONFIRM_YN: "N",
                TOTAL_NET_AMT: "0",
                TOTAL_VAT_AMT: "0",
                STORAGE_TYPE :"",
                PAYMENT_TERM :"",
                TCO_BUSPARTNER_PK_BILL:"",
            };
            this.POP_DATA = reset;
            if (this.cbo_Biz.length > 0) {
                this.POP_DATA.TAC_ABPL_PK = this.cbo_Biz[0].PK;
            }
            if (this.cbo_bus_place.length > 0) {
                this.POP_DATA.TCO_BUSPLACE_PK = this.cbo_bus_place[0].PK;
            }
            this.cbo_version = [];
            this.sel_version = "";
            this.sel_grid = [];
            this.On_SetButton();
        },
        On_SetButton() {

            switch (this.POP_DATA.CONFIRM_YN) {
                case "N":
                    this.btn_revision = true;
                    this.btn_print_p= false;
                    this.btn_print_pdf = false;
                    this.btn_print_word = false;
                    this.btn_print_word_en = false;
                    
                    this.btn_save = false;
                    this.btn_confirm = false;
                    this.btn_cancel = true;
                    this.btn_delete = false;
                    this.btn_new_detail = false;
                    this.btn_copy_detail = false;
                    this.btn_find_grp = false;
                    this.btn_reset_grp = false;
                    this.btn_set_grp = false;
                    this.btn_find_OT_Item = false;
                    this.btn_reset_OT_Item = false;
                    this.btn_set_OT_Item = false;
                    this.btn_set_from_dt = false;
                    this.btn_set_to_dt = false;
                    this.btn_save_detail = false;
                    this.btn_delete_detail = false;
                    this.btn_new_cycle= false;
                    if (this.POP_DATA.PK == "") {
                        this.btn_revision = true;
                        this.btn_save = false;
                        this.btn_confirm = true;
                        this.btn_cancel = true;
                        this.btn_delete = true;
                        this.btn_new_detail = true;
                        this.btn_copy_detail = true;
                        this.btn_save_detail = true;
                        this.btn_delete_detail = true;
                        this.btn_new_cycle= true;
                        this.btn_find_grp = true;
                        this.btn_reset_grp = true;
                        this.btn_set_grp = true;

                        this.btn_find_OT_Item = true;
                        this.btn_reset_OT_Item = true;
                        this.btn_set_OT_Item = true;

                        this.btn_set_from_dt = true;
                        this.btn_set_to_dt = true;
                    }
                break;
                case "Y":
                    this.btn_revision = false;
                    this.btn_save = true;
                    this.btn_confirm = true;
                    this.btn_cancel = false;
                    this.btn_delete = true;
                     this.btn_copy_detail = true;
                    this.btn_new_detail = true;
                    this.btn_save_detail = true;
                    this.btn_delete_detail = true;
                    this.btn_find_grp = true;
                    this.btn_reset_grp = true;
                    this.btn_set_grp = true;

                    this.btn_find_OT_Item = true;
                    this.btn_reset_OT_Item = true;
                    this.btn_set_OT_Item = true;
                   
                    this.btn_set_from_dt = true;
                    this.btn_set_to_dt = true;
                    this.btn_new_cycle= true;
                    this.btn_print_p= false;
                    this.btn_print_pdf = false;
                    this.btn_print_word = false;
                    this.btn_print_word_en = false;
                    
                break;
            }
        },
        async On_CrtPop(p_pk) 
        {
            var sp = "CW_SEL_CS20020_CT_M_NOCACHE";
            var param = [p_pk];
            const dso = {
                type: 'control',
                selpro: sp,
                para: param
            }
            const result = await this._dsoCall(dso, 'select', false)
            if (result) {
                this.POP_DATA = result;
            }

            this.On_SetButton();
          
        },
        async On_CrtSavePop(obj) {
            var p_action = this.POP_DATA.PK != "" ? 'U' : 'I';
            this.POP_DATA._rowstatus = (obj != "D") ? p_action : "D";
           
            const dso = {
                type: 'control',
                selpro: 'CW_SEL_CS20020_CT_M_NOCACHE',
                updpro: 'CW_UPD_CS20021_CT_M1',
                para: [this.POP_DATA.PK],
                elname: this.POP_PARAM,
                data: this.POP_DATA
            }
            const result = await this._dsoCall(dso, 'update', true);
            if (result) {
                if (obj == 'D') {
                    this.dlg_new_update = false;
                } else {
                    this.POP_DATA = result;
                    this.$refs.gridServiceItem.saveData();
                }
            }

            this.Get_Version(this.POP_DATA.TLG_CONTRACT_M_PK, this.POP_DATA.PK);
            this.On_SetButton();
        },
        On_ValtionSave() {
            if (this.POP_DATA.CONTRACT_NO == '' || this.POP_DATA.CONTRACT_NO == null) {
                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_CONTRACT_NO");
                return false;
            }
            if (this.POP_DATA.CONTRACT_DATE == '') {
                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_CONTRACT_DATE");
                return false;
            }
            if (this.POP_DATA.TCO_BUSPARTNER_PK == '') {
                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_CONSIGNOR");
                return false;
            }
            if (this.POP_DATA.TCO_BUSPLACE_PK == '') {
                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_BUS_PLACE");
                return false;
            }
            if (this.POP_DATA.TAC_ABPL_PK == '') {
                this.$refs.alertDialog.showAlert("warning", "Error", "PLS_INPUT_BIZ_CENTER");
                return false;
            }
            return true
        },
        async Get_Version(p_pk, p_his_pk) {
       
             const dso = {
                 type: "list",
                 selpro: "CW_PRO_CS20020_VER_NOCACHE", 
                 para: [this.POP_DATA.TCO_COMPANY_PK, p_pk, p_his_pk]
             };
             const result = await this._dsoCall(dso, "select", false);
             
             if (result) {
                 this.cbo_version = result;
                 this.sel_version = p_his_pk;

               
             } 
           
            setTimeout(() => {
            this.$refs.gridServiceItem.loadData();
            }, 20);
             
        },
        async On_ConfirmCancel(obj) {
            var p_confirm_yn = '';
            switch (obj) {
                case "CONFIRM":
                    p_confirm_yn = 'Y';
                    break;
                case "CANCEL":
                    p_confirm_yn = 'N';
                    break;
            }

            const dso = {
                type: "process",
                updpro: "CW_PRO_CS20020_CFM_CT",
                para: [this.sel_Company, this.POP_DATA.PK, p_confirm_yn]
            };
            const result = await this._dsoCall(dso, "process", false);
            var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
            this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
            this.On_CrtPop(this.POP_DATA.PK);
        },
        async On_Revision() {
            const dso = {
                type: "process",
                updpro: "CW_PRO_CS20020_RVS_CT",
                para: [this.POP_DATA.TCO_COMPANY_PK, this.POP_DATA.PK, this.POP_DATA.TLG_CONTRACT_M_PK]
            };
            const result = await this._dsoCall(dso, "process", false);
            var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
            this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
            if (result[0].REVISION > 0) {
                this.Get_Version(result[0].TLG_CONTRACT_M_PK, result[0].PK);
            }
        },
        async On_UpdateSettle()
        {
            const dso = {
                type: "process",
                updpro: "CW_PRO_CS20020_U_DAILY_SETTLE",
                para: [this.POP_DATA.TCO_COMPANY_PK, this.POP_DATA.PK, this.POP_DATA.TLG_CONTRACT_M_PK]
            };
            const result = await this._dsoCall(dso, "process", false);
            var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
            this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
           
        },
        async On_Copy()
        {
            const dso = {
                type: "process",
                updpro: "CW_PRO_CS20020_COPY",
                para: [this.POP_DATA.TCO_COMPANY_PK,this.POP_DATA.TCO_BUSPLACE_PK, this.POP_DATA.PK, this.POP_DATA.TLG_CONTRACT_M_PK]
            };
            const result = await this._dsoCall(dso, "process", false);
            var color_msg = result[0].STATUS == 'E' ? "warning" : "success";
            this.showNotification(color_msg, this.$t(result[0].ERROR_ID) + ": " + result[0].ERROR_NAME, "", 5000);
            var p_pk= result[0].TLG_CONTRACT_M_PK;
            var p_his_pk =result[0].TLG_CONTRACT_M_HIS_PK;
            this.POP_DATA.TLG_CONTRACT_M_HIS_PK =  result[0].TLG_CONTRACT_M_HIS_PK;
            this.POP_DATA.TLG_CONTRACT_M_PK =  result[0].TLG_CONTRACT_M_PK;
            this.On_CrtPop(p_his_pk);
            this.Get_Version(p_pk, p_his_pk)
        },
        
        On_CountItem() {
            this.item_rows = (this.$refs.gridItem.getSelectRowsData().length) + "  " + this.$t("row(s)");
        },

        On_CountCopyItem() {
            this.item_rows = (this.$refs.gridcopyItem.getSelectRowsData().length) + "  " + this.$t("row(s)");
        },
        //-----------------------------------------------

        onRowPrepared(e) 
        {      
            if(e.rowType === "data") 
            {
                if(e.data.RED_YN =="Y") 
                {
                    e.rowElement.style.fontWeight = "bold"
                    e.rowElement.style.color = "RED";
                }
            }
        },
        //-----------------------------------------------
        On_SetItemService() {
            var objData = this.$refs.gridItem.getSelectRowsData();
            var objServiceItem = this.$refs.gridServiceItem.getDataSource();

            objData.forEach((item) => {
                var p_status = "I";
              /*objServiceItem.forEach((row) => {
                    if (item.ITEM_CODE == row.ITEM_CODE ) {
                        p_status = "U";
                    }
                });*/
                if (p_status == 'I') {

                    let insertRow = {};
                    insertRow.PK = "";
                    insertRow.TLG_CONTRACT_M_HIS_PK = this.POP_DATA.PK;
                    insertRow.TCS_ITEM_PK = item.TCS_ITEM_PK;
                    insertRow.DESCRIPTION ==item.CALCULATED_;
                    insertRow.SEQ = this.$refs.gridServiceItem.getDataSource().length + 1;
                    insertRow.UOM = item.UOM;
                    insertRow.WEIGHT = "";
                    insertRow.TLG_CONTRACT_M_PK = this.POP_DATA.TLG_CONTRACT_M_PK;
                    insertRow.QTY = "1";
                    insertRow.U_PRICE =  item.STANDARD_PRICE;
                    insertRow.OT_RATE =  item.OT_RATE;
                    insertRow.AMOUNT = item.STANDARD_PRICE;
                    insertRow.APPLY_FROM_DT = item.VALID_FROM;
                    insertRow.APPLY_TO_DT = item.VALID_TO;
                    insertRow.TLG_IT_ITEMGRP_PK = item.TLG_IT_ITEMGRP_PK;
                    insertRow.ITEM_CODE = item.ITEM_CODE;
                    insertRow.ITEM_NAME = item.SERVICE_NAME;
                    insertRow.SEVICE_NAME_INVOICE = item.SERVICE_LNAME;
                    
                    insertRow.SERVICE_TYPE = item.SERVICE_TYPE;
                    insertRow.SCOPE_OF_WORK =  item.SCOPE_OF_WORK;
                    insertRow.VN_SCOPE_OF_WORK =  item.VN_SCOPE_OF_WORK;
                    insertRow.AUTO_CAL_YN =  item.AUTO_CAL_YN;
                    insertRow.ITEM_NORMAL_PK =  item.ITEM_NORMAL_PK;
                    this.$refs.gridServiceItem.addRowStruct(insertRow);
                }
            });
            this.dlg_item = false;

        },
        /*----------------*/
        On_SetCopyService() {
            var objData = this.$refs.gridcopyItem.getSelectRowsData();
            var objServiceItem = this.$refs.gridServiceItem.getDataSource();

            objData.forEach((item) => {
                var p_status = "I";
               /* objServiceItem.forEach((row) => {
                    if (item.ITEM_CODE == row.ITEM_CODE ) {
                        p_status = "U";
                    }
                });*/
                if (p_status == 'I') {

                    let insertRow = {};
                    insertRow.PK = "";
                    insertRow.TLG_CONTRACT_M_HIS_PK = this.POP_DATA.PK;
                    insertRow.TCS_ITEM_PK = item.TCS_ITEM_PK;
                    insertRow.DESCRIPTION ==item.CALCULATED_;
                    insertRow.SEQ = this.$refs.gridServiceItem.getDataSource().length + 1;
                    insertRow.UOM = item.UOM;
                    insertRow.WEIGHT = "";
                    insertRow.TLG_CONTRACT_M_PK = this.POP_DATA.TLG_CONTRACT_M_PK;
                    insertRow.QTY = "1";
                    insertRow.U_PRICE =  item.STANDARD_PRICE;
                    insertRow.OT_RATE =  item.OT_RATE;
                    insertRow.AMOUNT = item.STANDARD_PRICE;
                    insertRow.APPLY_FROM_DT = item.VALID_FROM;
                    insertRow.APPLY_TO_DT = item.VALID_TO;
                    insertRow.TLG_IT_ITEMGRP_PK = item.TLG_IT_ITEMGRP_PK;
                    insertRow.ITEM_CODE = item.ITEM_CODE;
                    insertRow.ITEM_NAME = item.SERVICE_NAME;
                    insertRow.SERVICE_TYPE = item.SERVICE_TYPE;
                    insertRow.SCOPE_OF_WORK =  item.SCOPE_OF_WORK;
                    insertRow.VN_SCOPE_OF_WORK =  item.VN_SCOPE_OF_WORK;
                    insertRow.AUTO_CAL_YN =  item.AUTO_CAL_YN;
                    insertRow.ITEM_NORMAL_PK =  item.ITEM_NORMAL_PK;
                    insertRow.SEVICE_NAME_INVOICE = item.SERVICE_LNAME;
                    this.$refs.gridServiceItem.addRowStruct(insertRow);
                }
            });
            this.dlg_service_from_contract = false;

        },
        /******************/
        On_CalGridSerItem(e) {

            e.data.AMOUNT = Number(e.data.QTY) * Number(e.data.U_PRICE);
            e.data.VAT_AMOUNT = Number(e.data.AMOUNT) * Number(e.data.VAT_RATE) / 100;
            e.data.TOTAL_AMT = Number(e.data.AMOUNT) * Number(e.data.VAT_AMOUNT);
        },
        On_CountItemPolicy() {
            this.item_rows = (this.$refs.gridCommPolicy.getSelectRowsData().length) + "  " + this.$t("row(s)");
        },
        On_SetPolicy() {
            var objData = this.$refs.gridCommPolicy.getSelectRowsData();

            objData.forEach((item) => {

                let insertRow = {};
                insertRow.PK = "";
                insertRow.TLG_CONTRACT_M_HIS_PK = this.POP_DATA.PK;
                insertRow.TLG_CONTRACT_M_PK = this.POP_DATA.TLG_CONTRACT_M_PK;
                insertRow.DESCRIPTION = "";
                insertRow.SEQ = this.$refs.gridPolicy.getDataSource().length + 1;
                insertRow.GROUP_ID = item.GROUP_CODE;
                insertRow.GROUP_NM = item.GROUP_NAME;
                insertRow.PRIORITY = item.VAL1;
                insertRow.CODE = item.CODE;
                insertRow.NAME_D = item.NAME;
                insertRow.FURTHER_INFO = "";

                this.$refs.gridPolicy.addRowStruct(insertRow);
            });
            this.dlg_comm_policy = false;
            this.$refs.gridCommPolicy.Clear();

        },
        selectedFile(file) {
            if (file == "" || file == "undefined") {
                return;
            }

            this.fileSave = file; 
        },
        onCallUploadFile() { 
          // console.log(this.txtFile);
            if (this.txtFile.size == 0 ) {
                return
            } 
            this.fileSave = this.txtFile;
            
            this.UploadFile();
        },
        async UploadFile() {  
            if (this.fileSave) { 
                let params = [
                    0, //p_tes_file_pk
                    "", //table_name
                    "TLG_CONTRACT_FILES", //p_master_table
                    this.POP_DATA.PK, //p_master_table_pk
                ];
                /*const fd = new FormData();
                fd.append('file', this.fileSave);
                fd.append('proc', 'CW_UPD_CS20020_ATTACH');
                fd.append('folder', "CS50")
                fd.append('para', JSON.stringify(params)); 
                const res = await this.$axios({
                    method: 'post',
                    url: '/dso/uploadfile', //uploadfile2
                    data: fd
                });*/
                const fd = new FormData();
                fd.append("file", this.fileSave);
                fd.append("proc", "CW_UPD_CS20020_ATTACH");
                fd.append("para", JSON.stringify(params));

                const res = await this.$axios({
                method: "post",
                url: "/dso/uploadfile",
                data: fd,
                });
                if (res.data.data) {
                    this.showNotification("success", this.$t("process_success", "common"), "");
                    //console.log(res.data.data);
                    this.fileSave = null;
                    this.txtFile = [];
                    this.$refs.gridAttachedFile.loadData();
                } else {
                    this.showNotification("danger", this.$t("error_occurs", "common"), "");
                }
            }
        },
        /*-----------------------------------------------------------------------*/
       /* onCellDbClickAtt(_event) 
        {  
                    var array = new Uint8Array([_event.data.FILE_CONTENT]);
                    let _blob = new Blob([array], {
                    type: `${_event.data.FILE_TYPE}`
                    });
                    let _url = window.URL.createObjectURL(_blob);
                    var tag_a = document.createElement("a");
                    document.body.appendChild(tag_a);
                    tag_a.style = "display: none";
                    tag_a.href = _url;
                    tag_a.download = _event.data.FILE_NAME;
                    tag_a.click();
                    window.URL.revokeObjectURL(_url);
                    tag_a.remove();
        },*/
        onCellDbClickAtt(_event) {
            let arrayBuffer = _event.data.FILE_CONTENT.data;

            var baseData = new Uint8Array(arrayBuffer);
            saveAs(
                new Blob([baseData], {
                type: "application/octet-stream",
                }),
                [_event.data.FILE_NAME]
            );
        },
        /*-----------------------------------------------------------------------*/ 
        async openDialog(row) 
        {
            this.cellDblClickgrdDetail = row;
            switch (row.column.dataField) 
            {
                case "VN_SCOPE_OF_WORK":
                    this.objClick="VN_SCOPE_OF_WORK";
                break;    
                case "SCOPE_OF_WORK":        
                    this.objClick = "SCOPE_OF_WORK";   
                break;
            }
            
            if (row.column.dataField === "SERVICE_CODE_OT"   ) 
            {
                this.objClick = 'SERVICE_CODE_OT';
                this.listData = await this._callProcedure("CW_SEL_CATEGORY_LIST", [ this.selectedCompany,]);
                this.dialogTitle = this.$t("item_code");
                this.listLabel = this.$t("category");
                this.codeLabel = this.$t("item_code");
                this.nameLabel = this.$t("item_name");
                this.dynamicHeader = this.BuildDynamicHeader("SERVICE_CODE_OT");
                this.procedure = "CW_SEL_CS20020_p2_NOCACHE";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
                this.selectedAccount = { ...row };  
            } 
            if (row.column.dataField === "SCOPE_OF_WORK" ||row.column.dataField === "VN_SCOPE_OF_WORK"  ) 
            {
                this.$refs.refUpdInfor.P_TLG_CONTRACT_D_PK = row.data.PK;
                this.$refs.refUpdInfor.P_COL_NAME = this.objClick;
                this.$refs.refUpdInfor.dialogIsShow = true;     
            }    
            /*if (this.objClick!="")
            {
                this.$refs.refUpdInfor.P_TLG_CONTRACT_D_PK = row.data.PK;
                this.$refs.refUpdInfor.P_COL_NAME = this.objClick;
                this.$refs.refUpdInfor.dialogIsShow = true; 
            }*/
            if (row.column.dataField === "GRP_NM") 
            {
                this.objClick = 'GRP_NM_G';
                this.listData = await this._callProcedure("CW_SEL_CS20020_ITEMGRP_LIST", [ this.selectedCompany,]);
                this.dialogTitle = this.$t("item_code");
                this.listLabel = this.$t("item_group");
                this.codeLabel = this.$t("item_code");
                this.nameLabel = this.$t("item_name");
                this.dynamicHeader = this.BuildDynamicHeader("GRP_NM");
                this.procedure = "CW_SEL_CS20020_ITEMGRP_NOCACHE";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
                this.selectedAccount = { ...row };
              
            }
            if (row.column.dataField === "STORE_NAME") 
            {
                this.objClick = 'STORE_NAME';
               // this.listData = await this._callProcedure("CW_SEL_CS20020_ITEMGRP_LIST", [ this.selectedCompany,]);
                this.dialogTitle = this.$t("store");
                //this.listLabel = this.$t("Partner");
                this.codeLabel = this.$t("store_id");
                this.nameLabel = this.$t("store_name");
                this.codeLabel1 = this.$t("store_id");
                this.nameLabel1 = this.$t("store_name");
                this.dynamicHeader = this.BuildDynamicHeader("STORE_NAME");
                this.procedure = "CW_SEL_CS20021_STORE_NOCACHE";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
                this.selectedAccount = { ...row };
              
            } if (row.column.dataField === "TRUCK_TYPE_NM") 
            {
                this.objClick = 'TRUCK_TYPE_NM';
               // this.listData = await this._callProcedure("CW_SEL_CS20020_ITEMGRP_LIST", [ this.selectedCompany,]);
                this.dialogTitle = this.$t("truck_type");
                //this.listLabel = this.$t("Partner");
                this.codeLabel = this.$t("truck_type_id");
                this.nameLabel = this.$t("truck_type_name");
                this.codeLabel1 = this.$t("truck_type_id");
                this.nameLabel1 = this.$t("truck_type_name");
                this.dynamicHeader = this.BuildDynamicHeader("TRUCK_TYPE_NM");
                this.procedure = "CW_SEL_CS20021_TRUCKT_NOCACHE";
                this.moreParas = null;
                this.autoSearch = true;
                this.multiSelectMode = false;
                this.$refs.refDynamicDialog.dialogIsShow = true;
                this.selectedAccount = { ...row };
              
            }

        }, 
        /*---------------------------------------------------*/
        BuildDynamicHeader(p_table_nm) 
        {
            let header = [];
            if (p_table_nm == "GRP_NM") 
            {
                header = [
               
                {
                    dataField: "ITEMGRP_NAME",
                    caption: this.$t("item_grp"),
                }
            
                ];
                return header;
            } if (p_table_nm == "TRUCK_TYPE_NM") 
            {
                header = [
               
                {
                    dataField: "TRUCK_TYPE_ID",
                    caption: this.$t("truck_type_id"),
                },
                {
                    dataField: "TRUCK_TYPE_NM",
                    caption: this.$t("truck_type_name"),
                },
            
                ];
                return header;
            }
            if (p_table_nm == "STORE_NAME") 
            {
                header = [
               
                {
                    dataField: "STORE_ID",
                    caption: this.$t("store_id"),
                },
                {
                    dataField: "STORE_NAME",
                    caption: this.$t("store_name"),
                },
            
                ];
                return header;
            }
            if (p_table_nm == "SERVICE_CODE_OT") 
            {
                header = [
               
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("service_code"),
                },
                {
                    dataField: "SERVICE_NAME",
                    caption: this.$t("service_name"),
                },
                {
                    dataField: "SERVICE_LNAME",
                    caption: this.$t("service_lname"),
                },
                ];
                return header;
            }
            if (p_table_nm == "SERVICE_CODE_OT_TEXTBOX") 
            {
                header = [
               
                {
                    dataField: "ITEM_CODE",
                    caption: this.$t("service_code"),
                },
                {
                    dataField: "SERVICE_NAME",
                    caption: this.$t("service_name"),
                },
                {
                    dataField: "SERVICE_LNAME",
                    caption: this.$t("service_lname"),
                },
                ];
                return header;
            }
            
        },
        /*---------------------------------------------------*/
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
       
        /*---------------------------------------------------*/
        onSelectItemInfo(item)
        {
            //console.log(this.objClick);
            if ( this.objClick == 'GRP_NM_G')
            {
                this.$refs.gridServiceItem.setCellSelected("TLG_IT_ITEMGRP_PK",  item.TLG_IT_ITEMGRP_PK)  	
                this.$refs.gridServiceItem.setCellSelected("GRP_NM",    item.ITEMGRP_NAME) 
            }
            else if (this.objClick == 'GRP_NM_TEXTBOX')                                       
            {
                this.TLG_IT_ITEMGRP_PK = item.TLG_IT_ITEMGRP_PK;
                this.TLG_IT_ITEMGRP_NM = item.ITEMGRP_NAME;
            } 
            else if (this.objClick == 'SERVICE_CODE_OT')                                       
            {
               // console.log( item.ITEM_NORMAL_PK);
                this.$refs.gridServiceItem.setCellSelected("ITEM_NORMAL_PK",  item.TCS_ITEM_PK)  	
                this.$refs.gridServiceItem.setCellSelected("SERVICE_CODE_OT",    item.ITEM_CODE) 
            }  
            else if (this.objClick == 'SERVICE_CODE_OT_TEXTBOX')                                       
            {
                this.TLG_IT_ITEM_OT_PK = item.TCS_ITEM_PK;
                this.TLG_IT_ITEM_OT_NM = item.ITEM_CODE + '-' + item.SERVICE_NAME;
            } else if (this.objClick == 'STORE_NAME')                                       
            {
                this.$refs.gridServiceItem.setCellSelected("TLG_WMS_TD_STORE_PK",  item.TLG_WMS_TD_STORE_PK)  	
                this.$refs.gridServiceItem.setCellSelected("STORE_NAME",    item.STORE_NAME) 
            }else if (this.objClick == 'TRUCK_TYPE_NM')                                       
            {
                console.log( 'this.objClick ' + this.objClick );
                console.log( 'item.TLG_TRUCK_TYPE_PK ' + item.TLG_TRUCK_TYPE_PK );
                console.log( 'item.TRUCK_TYPE_NM ' + item.TRUCK_TYPE_NM );

                this.$refs.gridServiceItem.setCellSelected("TLG_WMS_TD_TRUCK_TYPE_PK",  item.TLG_TRUCK_TYPE_PK)  	
                this.$refs.gridServiceItem.setCellSelected("TRUCK_TYPE_NM",    item.TRUCK_TYPE_NM) 
            }              
        
        },
        /* REPORT EXCEL*/
        async onReport() 
        {
             var param =  [{ P_RPT_ID: "rptCS50020", P_RPT_URL: "report/CS/50", P_RPT_FILE: "rpt_CS50020_Contract",
                             P_COMPANY_PK: this.POP_DATA.TCO_COMPANY_PK,
                             P_TCO_BUSPLACE_PK:this.POP_DATA.TCO_BUSPLACE_PK,
                             P_CONTRACT_M_HIS_PK :  this.POP_DATA.PK,
                             P_CONTRACT_M_PK:this.POP_DATA.TLG_CONTRACT_M_PK,
                              P_FILE_TYPE:".xlsx"
                          }];


                    var file_nm = "rpt_CS50020_Contract_"+this.user.USER_ID+".xlsx";
                    var url_path = "/report/"+  "rptCS50020" + "/" + "rpt_CS50020_Contract"; 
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
        /* End report */
        /* REPORT PDF*/
        async onReportpdf() 
        {
             var param =  [{ P_RPT_ID: "rptCS50020", P_RPT_URL: "report/CS/50", P_RPT_FILE: "rpt_CS50020_Contract",
                             P_COMPANY_PK: this.POP_DATA.TCO_COMPANY_PK,
                             P_TCO_BUSPLACE_PK:this.POP_DATA.TCO_BUSPLACE_PK,
                             P_CONTRACT_M_HIS_PK :  this.POP_DATA.PK,
                             P_CONTRACT_M_PK:this.POP_DATA.TLG_CONTRACT_M_PK,
                             P_FILE_TYPE:".pdf"

                          }];


                    var file_nm = "rpt_CS50020_Contract_"+this.user.USER_ID+".pdf";
                    var url_path = "/report/"+  "rptCS50020" + "/" + "rpt_CS50020_Contract"; 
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
        /* End report */
        async onReportword(lang) 
        {
            let reportType = "word";
            let contract_name = this.POP_DATA.CONTRACT_NO +lang+ ".docx";
            let report_path = "report/CS/20/rpt_CS20020_CONTRACT_"+ lang +".docx"; 
            var param =  [{ P_RPT_ID: "rptCS50020", P_RPT_URL: "report/CS/50", P_RPT_FILE: "rpt_CS50020_Contract",
                             P_COMPANY_PK: this.POP_DATA.TCO_COMPANY_PK,
                             P_TCO_BUSPLACE_PK:this.POP_DATA.TCO_BUSPLACE_PK,
                             P_CONTRACT_M_HIS_PK :  this.POP_DATA.PK,
                             P_CONTRACT_M_PK:this.POP_DATA.TLG_CONTRACT_M_PK,
                             P_FILE_TYPE:".pdf"

                          }];
            let doc = {};
            doc = 
            {
              KEY: "TLG_CONTRACT_M_HIS_PK",
              proc: "CW_RPT_CS20020_1_NOCACHE",
              params:[this.POP_DATA.TCO_COMPANY_PK,this.POP_DATA.TCO_BUSPLACE_PK, this.POP_DATA.PK,this.POP_DATA.TLG_CONTRACT_M_PK,],
              details: {
                       EMPLOYEE: { proc: "CW_RPT_CS20020_2_NOCACHE", params:[this.POP_DATA.PK,this.POP_DATA.TLG_CONTRACT_M_PK], }
              }
            }
            
                    let res = null;
                    try 
                    {  
                        console.log(report_path);
                        res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,doc: JSON.stringify(doc), reporttype:"word"  } }  );
                        this._DocSaveAs(res,contract_name); 
                        this.isProcessing = false;
                    }  
                    catch (e) 
                    { 
                        this.showNotification("danger", e.message, "", 4000);
                    }           
            
        },

        /* End onReportword report */
       
        onSetDatefrom() 
        {      
            this.$refs.gridServiceItem.setCellSelected("APPLY_FROM_DT",this.apply_from_dt);
        }, 
        /*--------------------------------------- */
        onChangeTypeDate()
        {
            console.log(this.m_type_date);
            switch(this.m_type_date)
            {
                case "FROM":
                      this.v_show="FROM";
                 break;
                case "TO_DATE":
                       this.v_show="FROM";
                break;
                case "REVIEW":
                     this.v_show="FROM";
                break;
                case "VAT_RATE":
                     this.v_show="VAT";
                break;
                 case "GROUP":
                     this.v_show="GROUP";
                break;
                 case "SERVICE_CODE_OT_TEXTBOX":
                     this.v_show="ITEM";
                break;
            }   
        },   
        /* ------------------------------------*/
        onChangeRevision()
        {
            this.$refs.gridServiceItem.loadData();
            this.$refs.gridPolicy.loadData();
            this.$refs.gridAttachedFile.loadData();
            this.$refs.gridBankAcount.loadData();
        },     
        /*-------------------------------------*/
        onSetDateto() 
        {   
            switch(this.m_type_date)
            {
                case "FROM":
                    
                      this.$refs.gridServiceItem.setCellSelected("APPLY_FROM_DT",this.apply_to_dt);
                break;
                case "TO_DATE":
                   
                      this.$refs.gridServiceItem.setCellSelected("APPLY_TO_DT",this.apply_to_dt);
                break;
                case "REVIEW":
                   
                      this.$refs.gridServiceItem.setCellSelected("REVIEW_DATE",this.apply_to_dt);
                break;
                 case "VAT_RATE":
                   
                     this.$refs.gridServiceItem.setCellSelected("VAT_RATE",this.m_vat_rate);
                break;
            }   
        }, 
        /*-------------------------------------*/
        async onShowGroup(row)
        {      
            this.objClick = 'GRP_NM_TEXTBOX';
            this.listData = await this._callProcedure("CW_SEL_CS20020_ITEMGRP_LIST", [ this.selectedCompany,]);
            this.dialogTitle = this.$t("item_code");
            this.listLabel = this.$t("item_group");
            this.codeLabel = this.$t("item_code");
            this.nameLabel = this.$t("item_name");
            this.dynamicHeader = this.BuildDynamicHeader("GRP_NM");
            this.procedure = "CW_SEL_CS20020_ITEMGRP_NOCACHE";
            this.moreParas = null;
            this.autoSearch = true;
            this.multiSelectMode = false;
            this.$refs.refDynamicDialog.dialogIsShow = true;
            this.selectedAccount = { ...row };                                        
        },
        /*----------------------------------------*/
        onClearGroup()
        {      
            this.TLG_IT_ITEMGRP_PK = "";
            this.TLG_IT_ITEMGRP_NM = ""; 
        }, 
        /*----------------------------------------*/
        onSetGroup() 
        {      
            this.$refs.gridServiceItem.setCellSelected("TLG_IT_ITEMGRP_PK",this.TLG_IT_ITEMGRP_PK);
            this.$refs.gridServiceItem.setCellSelected("GRP_NM",this.TLG_IT_ITEMGRP_NM);
        }, 
        /*----------------------------------------*/
        callBackGroup(item) 
        {
            if (item) 
            {
                if ( this.objClick == 'GRP_NM_G')
                {
                    this.$refs.gridServiceItem.setCellValue("TLG_IT_ITEMGRP_PK",item.TLG_IT_ITEM_PK,this.cellDblClickGrdDetail.data.PK);
                    this.$refs.gridServiceItem.setCellValue("GRP_NM",item.ITEM_CODE + '-' + item.ITEM_NAME,this.cellDblClickGrdDetail.data.PK);
                }
                else if (this.objClick == 'GRP_NM_TEXTBOX')                                       
                {
                    this.TLG_IT_ITEMGRP_PK = item.TLG_IT_ITEMGRP_PK;
                    this.TLG_IT_ITEMGRP_NM = item.ITEMGRP_NAME;

                } else if (this.objClick == 'STORE_NAME')                                       
                {
                    //this.$refs.gridServiceItem.setCellValue("STORE_NAME",item.TLG_IT_ITEM_PK,this.cellDblClickGrdDetail.data.PK);
                   // this.$refs.gridServiceItem.setCellValue("GRP_NM",item.ITEM_CODE + '-' + item.ITEM_NAME,this.cellDblClickGrdDetail.data.PK);

                }
            }
        },
        //----------------------------------------------------
         /*-------------------------------------*/
        async onShow_Item_OT(row)
        {      
            this.objClick = 'SERVICE_CODE_OT_TEXTBOX';
            this.listData = await this._callProcedure("CW_SEL_CATEGORY_LIST", [ this.selectedCompany,]);
            this.dialogTitle = this.$t("item_code");
            this.listLabel = this.$t("category");
            this.codeLabel = this.$t("item_code");
            this.nameLabel = this.$t("item_name");
            this.dynamicHeader = this.BuildDynamicHeader("SERVICE_CODE_OT_TEXTBOX");
            this.procedure = "CW_SEL_CS20020_p2_NOCACHE";
            this.moreParas = null;
            this.autoSearch = true;
            this.multiSelectMode = false;
            this.$refs.refDynamicDialog.dialogIsShow = true;
            this.selectedAccount = { ...row };                                  
        },
        /*----------------------------------------*/
        onClear_OT_Item()
        {      
            this.TLG_IT_ITEM_OT_PK = "";
            this.TLG_IT_ITEM_OT_NM = ""; 
        }, 
        /*----------------------------------------*/
        onSet_OT_Item() 
        {      
            this.$refs.gridServiceItem.setCellSelected("ITEM_NORMAL_PK",this.TLG_IT_ITEM_OT_PK);
            this.$refs.gridServiceItem.setCellSelected("SERVICE_CODE_OT",this.TLG_IT_ITEM_OT_NM);
        }, 


    }
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
