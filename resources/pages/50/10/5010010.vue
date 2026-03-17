<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row lign="center" justify="space-between" no-gutters>
      <v-col md="3" fluid class="pa-0">
        <v-row lign="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-1" outlined tile>
              <v-container fluid class="pa-1">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="4" >
                    <date-picker :inputValue="modelSearch.FROM_DT" :label="$t('from_dt')" @returnValue="modelSearch.FROM_DT = $event" placeholder=" "></date-picker>
                  </v-col>
                  <v-col class="px-1 py-2" md="1" align="center">
                    ~
                  </v-col>
                   <v-col class="px-1 py-2" md="4">
                    <date-picker :label="$t('to_dt')" @returnValue="modelSearch.TO_DT = $event" placeholder=" "></date-picker>
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSearch')">
                      <v-icon>mdi-magnify</v-icon>                     
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="12">
                    <v-select v-model="modelSearch.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company')"
                          placeholder=" " persistent-hint dense hide-details />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="12">
                    <v-text-field clearable dense hide-details :label="$t('item')" v-model="modelSearch.ITEM" placeholder=" "></v-text-field>  
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="9">
                    <v-text-field clearable dense hide-details :label="$t('partner/no')" v-model="modelSearch.PARTNER_NO" placeholder=" "></v-text-field>  
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user')" v-model="modelSearch.USER_YN"></v-checkbox>
                   </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="pa-0" md="12">
                    <DxDataGrid ref="refGrdSearch" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdSearch" 
                      :height="heightGridLeft" :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true"
                      :column-auto-width="true" @cell-click="onCellClickGrdSearch">
                        <DxPaging :enabled="false" />
                        <DxColumn data-field="PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                        <DxColumn data-field="STATUS" :caption="$t('grd1_status')" 
                                    dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
                        <DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                                    dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                        <DxColumn data-field="REQ_DATE" :caption="$t('grd1_date')" 
                                    data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                        <DxColumn data-field="PARTNER_NAME" :caption="$t('grd1_partner')" 
                                    dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                        <DxSelection mode="single" show-check-boxes-mode="none" />
                    </DxDataGrid>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      <v-col md="9" fluid class="pa-0">
        <v-row lign="center" justify="space-between" no-gutters>
          <v-col md="12" class="pa-1">
            <v-card class="pa-1" outlined tile>
              <v-container fluid class="pa-1">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="4">
                    <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" :disabled="true" placeholder=" " dense hide-details  />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <date-picker :inputValue="modelMaster.REQ_DT" @returnValue="modelMaster.REQ_DT = $event"  :label="$t('slip_date')" placeholder=" "
                          dense hide-details/>
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    
                  </v-col>
                  <v-col class="px-1 py-2" md="4" align="right">
                    <v-btn icon v-show="gw_btnAddNew.visibled" tile color="success" :disabled="gw_btnAddNew.disabled" @click="onClickButton('btnAddNew')" :title="$t('btn_addnew')">
                      <v-icon>mdi-plus-thick</v-icon>
                    </v-btn>
                    <v-btn icon v-show="gw_btnSave.visibled" tile color="success" :disabled="gw_btnSave.disabled" @click="onClickButton('btnSave')" :title="$t('btn_save')">
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                    <v-btn icon v-show="gw_btnDelete.visibled" tile color="error" :disabled="gw_btnDelete.disabled" @click="onClickButton('btnDelete')" :title="$t('btn_del')">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                    <v-btn icon v-show="gw_btnSubmit.visibled" tile color="#29B6F6" :disabled="gw_btnSubmit.disabled" @click="onClickButton('btnSubmit')" :title="$t('btn_submit')" >
                      <v-icon>mdi-check</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="3">
                    <v-text-field clearable dense hide-details :label="$t('ref_no')" v-model="modelMaster.REF_NO" />
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-select :label="$t('out_type')" v-model="modelMaster.OUT_TYPE" :items="dataList.lstOutType" item-text="CODEDESC" item-value="CODEKEY" 
                        placeholder=" " persistent-hint dense hide-details></v-select>
                  </v-col>
                  <v-col class="px-1 py-2" md="6">
                    <v-text-field v-model="modelMaster.EMP_NM" :label="$t('emp_nm')" :disabled="true" placeholder=" " dense hide-details  />
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-0" md="5">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="1" class="px-1 py-2" align="right">
                        <v-btn icon tile color="success" @click="openDeliTo" dark>
                          <v-icon>mdi-information-outline</v-icon>
                        </v-btn>
                      </v-col>
                      <v-col md="11" class="px-1 py-2" align="left">
                        <v-text-field  :label="$t('deli_to')" v-model="modelMaster.DELI_TO_NAME" @click:clear="onClearDeliTo"  @dblclick="openDeliTo"
                          :placeholder="$t('doubleclick_to_get_data')" readonly clearable dense hide-details />
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col class="px-1 py-0" md="4">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="1" class="px-1 py-2" align="right">
                        <v-btn icon tile color="success" @click="openDeliLoc" dark>
                          <v-icon>mdi-information-outline</v-icon>
                        </v-btn>
                      </v-col>
                      <v-col md="11" class="px-1 py-2" align="left">
                        <v-text-field  :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC" @click:clear="onClearDeliLoc"  @dblclick="openDeliLoc"
                          :placeholder="$t('doubleclick_to_get_data')" readonly clearable dense hide-details />
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-select :label="$t('dest_port')" v-model="modelMaster.DEST_PORT" :items="dataList.lstDestPort" item-text="CODEDESC" item-value="CODEKEY" 
                        @dblclick="onClickLabel('DEST_PORT')" placeholder=" " persistent-hint dense hide-details/>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field clearable dense hide-details :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-select :label="$t('ccy')" v-model="modelMaster.CCY_UNIT" :items="dataList.lstCCY" item-text="CODEDESC" item-value="CODEKEY"
                        placeholder=" " persistent-hint dense hide-details/>
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field clearable dense hide-details :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" placeholder=" "/>
                  </v-col>
                  <v-col class="px-1 py-2" md="3">
                    <v-text-field clearable dense hide-details :label="$t('seal_no')" v-model="modelMaster.SEAL_NO" placeholder=" "/>
                  </v-col>
                  <v-col class="px-1 py-1" md="3">
                    <v-row align="center" justify="space-between" no-gutters>
                      <v-col md="6" class="px-1 py-1">
                        <date-picker :inputValue="modelMaster.ETD" @returnValue="modelMaster.ETD = $event"  :label="$t('etd')" placeholder=" "/>
                      </v-col>
                      <v-col md="6" class="px-1 py-1">
                        <date-picker :inputValue="modelMaster.ETA" @returnValue="modelMaster.ETA = $event"  :label="$t('eta')" placeholder=" "/>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field clearable dense hide-details :label="$t('booking_no')" v-model="modelMaster.BOOKING_NO" placeholder=" "/>
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field clearable dense hide-details :label="$t('cont_no')" v-model="modelMaster.CONT_NO" placeholder=" "/>
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field clearable dense hide-details :label="$t('vessel_name')" v-model="modelMaster.VESSEL_NAME" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="2">
                    <v-text-field clearable dense hide-details :label="$t('closing_time')" v-model="modelMaster.CLOSING_TIME" placeholder=" " />
                  </v-col>
                  <v-col class="px-1 py-2" md="4">
                    <v-text-field clearable dense hide-details :label="$t('description')" v-model="modelMaster.DESCRIPTION" placeholder=" " />
                  </v-col>
                </v-row>
                <v-row class="pa-0" align="center">
                  <v-col md="1" class="px-1 py-0">
                    <v-btn class="ma-0" v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" @click="onClickButton('btnShowAllCol')">
                      <v-icon>{{  gw_btnShowAllCol.value ? 'mdi-eye' : 'mdi-eye-off' }}</v-icon>
                    </v-btn>
                  </v-col>
                  <v-col md="1" class="px-1 py-0">

                  </v-col>
                  <v-col md="2" class="px-1 py-0">
                    
                  </v-col>
                  <v-col md="2" class="px-1 py-0">
                    <v-checkbox dense hide-details class="ma-0" :color="currentTheme" :label="$t('auto_cal_yn')" v-model="isAutoCal" />
                  </v-col>
                  <v-col md="6" class="px-1 py-0" align="right">
                    <v-btn icon v-show="gw_btnGDReq.visibled" :disabled="gw_btnGDReq.disabled" tile color="#78909C" @click="onClickButton('btnDeliPlan')" :title="$t('btn_deliplan')" >
                      <v-icon>mdi-calendar</v-icon>
                    </v-btn>
                    <v-btn icon v-show="gw_btnSaveDetail.visibled" tile color="success" @click="onClickButton('btnSaveDetail')" :title="$t('btn_save')">
                      <v-icon>mdi-content-save</v-icon>
                    </v-btn>
                    <v-btn icon v-show="gw_btnDeleteDetail.visibled" tile color="error" @click="onClickButton('btnDeleteDetail')" :title="$t('btn_del')">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col class="pa-0" md="12">
                    <DxDataGrid  ref="refGrdDetail" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdDetail" 
                                :height="heightGridDetail" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" 
                                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared"
                                :onCellDblClick="onCellDblClickGrdDetail">
                      <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                      <DxPaging :enabled="false"/>
                      <DxSelection mode="multiple" show-check-boxes-mode="none" />
                      <DxKeyboardNavigation :edit-on-key-press="true" />

                      <DxColumn data-field="PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn  data-field="SEQ" :allow-editing="false" :caption="$t('seq')" :width="60"/>
                      <DxColumn  data-field="REF_NO" :allow-editing="true" :caption="$t('ref_no')" :width="125" />
                      <DxColumn data-field="REQ_ITEM_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn  data-field="REQ_ITEM_CODE" :allow-editing="false" :caption="$t('out_item_code')" data-type="date" :width="90" />            
                      <DxColumn  data-field="ITEM_BC" :allow-editing="false" :caption="$t('item_bc')" :width="90" />  
                      <DxColumn  data-field="REQ_ITEM_NAME"  :allow-editing="false" :caption="$t('out_item_nm')" :width="200"/>  
                      <DxColumn  data-field="CUST_ITEM_CODE" :visible="false" :allow-editing="false" :caption="$t('cust_item_code')" :width="200"/>
                      <DxColumn  data-field="CUST_ITEM_NAME" :visible="false" :allow-editing="false" :caption="$t('cust_item_name')" :width="200"/>   
                      <DxColumn  data-field="REQ_QTY" :allow-editing="true" :caption="$t('req_qty')" :width="90"
                                  dataType="number" format="###,###,###"/>     
                      <DxColumn  data-field="REQ_UOM" :allow-editing="false" :caption="$t('req_uom')" :width="90"/>     
                      <DxColumn  data-field="ITEM_QTY" :allow-editing="false" :caption="$t('item_qty')" :width="90" 
                                  dataType="number" format="###,###,###"/>     
                      <DxColumn  data-field="ITEM_UOM" :allow-editing="false" :caption="$t('item_uom')" :width="90"/>     
                      <DxColumn  data-field="PALLET_QTY" :allow-editing="false" :caption="$t('pallet_qty')" :width="90"/>     
                      <DxColumn  data-field="UNIT_PRICE" :allow-editing="false" :caption="$t('u_price')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />     
                      <DxColumn  data-field="ITEM_AMT" :allow-editing="false" :caption="$t('item_amt')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      
                      <DxColumn  data-field="DC_RATE_1" :allow-editing="false" :caption="$t('dc_rate_1')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_AMT_1" :allow-editing="false" :caption="$t('dc_amt_1')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_RATE_2" :allow-editing="false" :caption="$t('dc_rate_2')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_AMT_2" :allow-editing="false" :caption="$t('dc_amt_2')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_RATE_3" :allow-editing="false" :caption="$t('dc_rate_3')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_AMT_3" :allow-editing="false" :caption="$t('dc_amt_3')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_RATE_4" :allow-editing="false" :caption="$t('dc_rate_4')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_AMT_4" :allow-editing="false" :caption="$t('dc_amt_4')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      <DxColumn  data-field="DC_AMT_TT" :allow-editing="false" :caption="$t('dc_amt_tt')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />
                      
                      <DxColumn  data-field="VAT_RATE" :allow-editing="false" :caption="$t('vat_rate')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value" />     
                      <DxColumn  data-field="VAT_AMT" :allow-editing="false" :caption="$t('vat_amt')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value"/>  
                      <DxColumn  data-field="TOTAL_AMT" :allow-editing="false" :caption="$t('total_amt')" :width="90" 
                                  dataType="number" format="###,###,###" :visible="gw_btnShowAllCol.value"/>     
                      <DxColumn  data-field="LOT_NO" :allow-editing="false" :caption="$t('lot_no')" :width="100"/>     
                      <DxColumn  data-field="PO_NO" :allow-editing="false" :caption="$t('po_no')" :width="100" />     
                      <DxColumn  data-field="GRADE" :allow-editing="false" :caption="$t('grade')" :width="90"/>
                      <DxColumn data-field="WH_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>     
                      <DxColumn  data-field="WH_NM" :allow-editing="false" :caption="$t('warehouse')" :width="90"/>     
                      <DxColumn  data-field="WHLOC_NM" :allow-editing="false" :caption="$t('whloc')" :width="90" />     
                      <DxColumn  data-field="DESCRIPTION" :allow-editing="true" :caption="$t('description')" :width="90"/>  
                      <DxColumn data-field="TLG_GD_REQ_M_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="TABLE_NAME" :visible="false"
                            dataType="string" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="TLG_SA_SALEORDER_M_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="TLG_IN_WHLOC_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="SOURCE_BPG_YN" :visible="false"
                            dataType="string" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn  data-field="ATT_1" :allow-editing="false" :caption="$t('att_1')" :width="120" />  
                    </DxDataGrid>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>                   
        </v-row>
      </v-col>
    </v-row>
    <v-dialog ref="refSODialog" max-width="1200" v-model="isShowSODialog">
      <v-card v-resize="onResize">
        <v-card-title class="headline primary-gradient white--text py-2">{{ $t('deli_plan')+": "+modelMaster.DELI_TO_NAME}}</v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="2" class="px-1 py-2" align="right">
                <v-select :label="$t('so_type_dt')" v-model="modelSO.TYPE_DT" :items="dataList.lstTypeDT" item-text="CODEDESC" item-value="CODEKEY"
                      persistent-hint dense hide-details/>
              </v-col>
              <v-col md="3" class="px-1 py-2">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="5" class="px-1 py-2">
                    <date-picker :label="$t('from_dt')" :inputValue="modelSO.FROM_DT" @returnValue="modelSO.FROM_DT = $event"  />
                  </v-col>
                  <v-col md="2" class="px-1 py-2" align="center">
                    ~
                  </v-col>
                  <v-col md="5" class="px-1 py-2">
                    <date-picker :label="$t('to_dt')" :inputValue="modelSO.TO_DT" @returnValue="modelSO.TO_DT = $event"  />
                  </v-col>
                </v-row>
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field clearable dense hide-details :label="$t('slip_no')" v-model="modelSO.SLIP_NO" />
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field clearable dense hide-details :label="$t('item')" v-model="modelSO.ITEM" />
              </v-col>
              <v-col md="1" class="px-1 py-2">
                <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('bal')" v-model="modelSO.BAL_YN" />
              </v-col>
              <v-col md="2" class="px-1 py-2" align="right">
                <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchDeliPlan')" :title="$t('btn_search')">
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12" class="px-1 py-2">
                <DxDataGrid column-resizing-mode="widget" ref="refGrdSOSlip" 
                    :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSOSlip" 
                    :height="heightGridSOSlip"  :no-data-text="$t('no_data', 'common')" @selection-changed="onSelectionChanged_GrdSOSlip"
                    :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrdSOSlip">
                    
                  <DxColumn data-field="SLIP_NO" :caption="$t('slip_no')"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="SO_ITEM_NO" :caption="$t('so_item_no')" 
                              dataType="string" :allow-editing="false" width="110" css-class="cell-align-left" />
                  <DxColumn data-field="PLAN_DT" :caption="$t('deli_dt')" 
                              data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center" />
                  <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                              dataType="string" :allow-editing="false" width="110" css-class="cell-align-left" />
                  <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                              dataType="string" :allow-editing="false" width="150" css-class="cell-align-left" />
                  <DxColumn data-field="ORD_UOM" :caption="$t('ord_uom')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="PLAN_QTY" :caption="$t('ord_qty')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="ITEM_UOM" :caption="$t('item_uom')" :visible="false"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="PLAN_ST_QTY" :caption="$t('item_qty')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REQ_QTY" :caption="$t('req_qty')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="BAL_ORD_QTY" :caption="$t('ord_bal')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="BAL_ST_QTY" :caption="$t('item_bal')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="TLG_GD_PLAN_M_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="ITEM_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="TLG_CO_SALEORDER_D_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="TABLE_NAME" 
                              dataType="string" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="UNIT_PRICE" :caption="$t('ord_u_price')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn  data-field="DC_RATE_1" dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_rate_1')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_1"  dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_amt_1')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_RATE_2"  dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_rate_2')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_2" dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_amt_2')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_RATE_3" dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_rate_3')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_3" dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_amt_3')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_RATE_4" dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_rate_4')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_4" dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_amt_4')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_TT" dataType="number" format="###,###,###" :allow-editing="false" :caption="$t('dc_amt_tt')" :width="90" :visible="false" />
                  <DxColumn data-field="STR_SEQ" :caption="$t('str_seq')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="VAT_RATE" :caption="$t('vat_rate')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF02_UOM" :caption="$t('ref02_uom')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF02_UNIT_PRICE" :caption="$t('ref02_u_price')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF03_UOM" :caption="$t('ref03_uom')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF03_UNIT_PRICE" :caption="$t('ref03_u_price')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="TLG_SA_SALEORDER_D_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="PO_NO" :caption="$t('po_no')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="CUR_STOCK" :caption="$t('ava_stock')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  
                  <DxColumn data-field="TLG_SA_SALEORDER_M_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>

                  <DxEditing mode="cell" :allow-updating="false" startEditAction="dblClick" />
                  <DxSelection mode="single" show-check-boxes-mode="none" />
                  <DxPaging :enabled="false"/>
                </DxDataGrid>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="4" class="px-1 py-2">
                <v-select :label="$t('warehouse')" v-model="modelSO.WH_PK" :items="dataList.lstWarehouse" item-text="CODEDESC" item-value="CODEKEY"
                      persistent-hint dense hide-details/>
              </v-col>
              <v-col md="8" class="px-1 py-2">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12" class="px-1 py-2">
                <DxDataGrid column-resizing-mode="widget" ref="refGrdSOStock" 
                    :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSOStock" 
                    :height="heightGridSOStock"  :no-data-text="$t('no_data', 'common')"
                    :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowDblClick="onRowDblClickGrdSOStock">
                    
                  <DxColumn data-field="LOT_NO" :caption="$t('lot_no')" :visible="false"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="STOCK_QTY" :caption="$t('stock_qty')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="TLG_IN_WAREHOUSE_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="TLG_IT_ITEM_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="UOM" :caption="$t('uom')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="WH_NM" :caption="$t('warehouse')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  
                  <DxColumn data-field="ORD_UOM" :caption="$t('ord_uom')" :visible="false"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />

                  <DxColumn data-field="ORD_QTY" :caption="$t('ord_qty')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="PO_NO" :caption="$t('po_no')" :visible="false"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="GRADE" :caption="$t('grade')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="LOC_NAME" :caption="$t('loc_name')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="TLG_SA_SALEORDER_M_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="TLG_IN_WHLOC_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxEditing mode="cell" :allow-updating="false" startEditAction="dblClick" />
                  <DxSelection mode="multiple" show-check-boxes-mode="none" />
                  <DxPaging :enabled="false"/>
                </DxDataGrid>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="8" class="px-1 py-2">
                
              </v-col>
              <v-col md="4" class="px-1 py-2" align="right">
                <v-btn icon tile dark color="warning"  @click="onClickButton('btnSelectSOStock')" :title="$t('btn_select')">
                  <v-icon>mdi-hand</v-icon>
                </v-btn>
                <v-btn icon tile dark color="error"  @click="onClickButton('btnRemoveSOSelected')" :title="$t('btn_remove')">
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
                <v-btn icon tile dark color="success"  @click="onClickButton('btnGetSOSelected')" :title="$t('btn_get')">
                  <v-icon>mdi-check</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12" class="px-1 py-2">
                <DxDataGrid column-resizing-mode="widget" ref="refGrdSOSelected" 
                    :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSOSelected" 
                    :height="heightGridSOSelected"  :no-data-text="$t('no_data', 'common')"
                    :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowDblClick="onRowDblClickGrdSOSelected">
                  <DxPaging :enabled="false" />
                  <DxColumn data-field="SLIP_NO" :caption="$t('po_no')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="SO_ITEM_NO" :caption="$t('so_item_no')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="ITEM_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="ORD_UOM" :caption="$t('ord_uom')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="BAL_ORD_QTY" :caption="$t('ord_bal')" 
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="ITEM_UOM" :caption="$t('item_uom')" :visible="false"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="BAL_ST_QTY" :caption="$t('item_bal')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="STOCK_QTY" :caption="$t('stock_qty')"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="ORD_QTY" :caption="$t('ord_qty')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="LOT_NO" :caption="$t('lot_no')" :visible="false"
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="TLG_IT_ITEM_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="STOCK_ITEM_CODE" :caption="$t('stock_item_code')" :visible="false"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="STOCK_ITEM_NAME" :caption="$t('stock_item_name')" :visible="false"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="UOM" :caption="$t('uom')" :visible="false"
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="TLG_CO_SALEORDER_D_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="TLG_IN_WAREHOUSE_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="WH_NM" :caption="$t('warehouse')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="DESCRIPTION" :caption="$t('description')" 
                            dataType="string" :allow-editing="true" width="150" css-class="cell-align-left"/>
                  <DxColumn data-field="TABLE_NAME" 
                              dataType="string" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="TABLE_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="UNIT_PRICE" :caption="$t('ord_u_price')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />

                  <DxColumn  data-field="DC_RATE_1" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_rate_1')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_1" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_amt_1')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_RATE_2" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_rate_2')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_2" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_amt_2')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_RATE_3" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_rate_3')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_3" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_amt_3')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_RATE_4" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_rate_4')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_4" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_amt_4')" :width="90" :visible="false" />
                  <DxColumn  data-field="DC_AMT_TT" :allow-editing="false" dataType="number" format="###,###,###" :caption="$t('dc_amt_tt')" :width="90" :visible="false" />

                  <DxColumn data-field="STR_SEQ" :caption="$t('str_seq')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="VAT_RATE" :caption="$t('vat_rate')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF02_UOM" :caption="$t('ref02_uom')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF02_UNIT_PRICE" :caption="$t('ref02_u_price')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF02_QTY" :caption="$t('ref02_qty')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF03_UOM" :caption="$t('ref03_uom')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF03_UNIT_PRICE" :caption="$t('ref03_u_price')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="REF03_QTY" :caption="$t('ref03_qty')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="PO_NO" :caption="$t('po_no')" 
                              dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                  <DxColumn data-field="TLG_SA_SALEORDER_M_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="PLAN_QTY" :caption="$t('ord_qty')" :visible="false"
                              dataType="number" format="###,###,###.##" :allow-editing="false" width="80" css-class="cell-align-right" />
                  <DxColumn data-field="GRADE" :caption="$t('grade')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="LOC_NAME" :caption="$t('loc_name')" 
                              dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                  <DxColumn data-field="TLG_IN_WHLOC_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>
                  <DxColumn data-field="TLG_SA_SALEORDER_D_PK" 
                              dataType="number" :allow-editing="false" :visible="false"/>

                  <DxEditing mode="cell" :allow-updating="false" startEditAction="dblClick" :confirmDelete="false"/>
                  <DxSelection mode="multiple" show-check-boxes-mode="none" />
                  <DxPaging :enabled="false"/>
                </DxDataGrid>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
    <partnerdialog ref="partnerdialog" @callBackData="mappingPartner" /> 
    <partnerlocdialog ref="partnerlocdialog" @returnPartnerLocInfo="mappingPartnerLoc" />
    <alert-dialog ref="alertDialog" />
    <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse" />
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation" />
    <delete-confirm-dialog ref="refDeleteConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('DETAIL')" />
    <delete-master-confirm-dialog ref="refDeleteMasterConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('MASTER')" />
    <submit-dialog ref="refSubmitConfirm" :dialogInfo="[$t('do_you_want_submit')]" @onConfirm="onSubmit()" />
  </v-container>
</template>

<script>


import { DxSelectBox } from 'devextreme-vue';
import CellGridCheckbox from '@/components/table/CellGridCheckbox';
import PartnerDialog from '@/components/dialog/PartnerDialog';
import PartnerLocDialog from '@/components/dialog/PartnerLocDialog';
import DatePicker from '@/components/control/DatePicker';
import AlertDialog from '@/components/dialog/AlertDialog';
import WarehouseDialog from '@/components/dialog/WarehouseDialog';
import WarehouseLocationDialog from '@/components/dialog/WarehouseLocationDialog';
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxSelection,
  DxFilterRow
} from 'devextreme-vue/data-grid';

var selectedRow = []
var selectedRowCancel = []
export default {
  
  layout: 'default',
  middleware: 'user',
  
  components: { DxSelectBox,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxSelection,
    DxFilterRow,
    'date-picker': DatePicker,
    'alert-dialog': AlertDialog,
    'warehouse-dialog': WarehouseDialog,
    'warehouse-location-dialog': WarehouseLocationDialog,
    'delete-confirm-dialog': ConfirmDialog,
    'delete-master-confirm-dialog': ConfirmDialog,
    'submit-dialog': ConfirmDialog,
    partnerdialog: () => import("@/components/dialog/PartnerDialog"),
    partnerlocdialog: () => import("@/components/dialog/PartnerLocDialog")

    
    },

  data: () => ({   

    modelSearch: { FROM_DT: "", TO_DT: "", PARTNER_NO: "", ITEM: "", USER_YN: "Y", COMPANY: ""},

    modelMaster: { ACTION: "", PK: "", REQ_DT: "", SLIP_NO: "", STATUS: "", BOOKING_NO: "", VESSEL_NAME: "", CONT_NO: "", SEAL_NO: "", CLOSING_TIME: "",
                  DELI_TO_PK: "", DELI_TO_NAME: "", DELI_LOC_PK: "", DELI_LOC: "", ETD: "", ETA: "", DESCRIPTION: "", OUT_TYPE: "",
                  DEST_PORT: "", EMP_PK: "", EMP_NM: "", TOTAL_AMT: 0, CCY_UNIT: "", EX_RATE: 1, TCO_COMPANY_PK: ""},
                
    modelSO: {TYPE_DT: "", FROM_DT: "", TO_DT: "", SLIP_NO: "", ITEM: "", BAL_YN: true, WH_PK: "", ITEM_PK: "", ORD_UOM: "", PO_NO: "", TLG_SA_SALEORDER_M_PK: ""},

    dataList: { lstCCY: [], lstCompany: [], lstDestPort:[], lstOutType:[], lstTypeDT: [], lstWarehouse: []},

    dsGrdSearch:[],
    dsGrdDetail:[],
    dsGrdSOSlip: [],
    dsGrdSOStock: [],
    dsGrdSOSelected: [],


    isAutoCal: true,
    isShowSODialog: false,

    visibleDetail: {UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false,
                    DC_RATE_1: false, DC_RATE_2: false, DC_RATE_3: false, DC_RATE_4: false, 
                    DC_AMT_1: false, DC_AMT_2: false, DC_AMT_3: false, DC_AMT_4: false, DC_AMT_TT: false},

    gw_btnSubmit: { disabled: false, visibled: true},
    gw_btnSave: { disabled: false, visibled: true},
    gw_btnDelete: { disabled: false, visibled: true},
    gw_btnDeleteDetail: { disabled: false, visibled: true},
    gw_btnSaveDetail: { disabled: false, visibled: true},
    gw_btnGDReq: { disabled: false, visibled: true},
    gw_btnShowAllCol: {disabled: false, visibled: true, value: false},
    gw_btnAddNew: { disabled: false, visibled: true},

    cellDblClickGrdDetail: {},
  }),

  mounted() {   
    this.LG_LST_5010010(["COMPANY",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.LG_LST_5010010(["OUT_TYPE",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.LG_LST_5010010(["DEST_PORT",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.LG_LST_5010010(["CCY",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.LG_LST_5010010(["WAREHOUSE",this.user.TCO_COMPANY_PK, this.user.PK]);

    this.dataList.lstTypeDT.unshift({CODEKEY: "1", CODEDESC: this.$t('order_dt')});
    this.dataList.lstTypeDT.unshift({CODEKEY: "2", CODEDESC: this.$t('plan_dt')});

    this.modelSO.TYPE_DT = "1";

    let today = new Date();
    this.modelSO.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelSearch.TO_DT   = this._CurrentDate();
    this.modelMaster.REQ_DT = this._CurrentDate();
    this.modelMaster.ETD = this._CurrentDate();
    this.modelMaster.ETA = this._CurrentDate();
    this.modelMaster.EMP_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.EMP_NM = this.user.EMP_ID+" - "+ this.user.USER_NAME;
    this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },         
    heightGridLeft() { return this.windowHeight -300 },
    heightGridDetail() { return this.windowHeight -380 },
    heightGridSOSlip() { return 160 },
    heightGridSOStock() { return 200 },
    heightGridSOSelected() { return 200 },
  },

  methods: { 
    resetInputData(){
      this.modelMaster= { ACTION: "", PK: "", REQ_DT: this._CurrentDate(), SLIP_NO: "", STATUS: "", BOOKING_NO: "", VESSEL_NAME: "", CONT_NO: "", SEAL_NO: "", CLOSING_TIME: "",
                  DELI_TO_PK: "", DELI_TO_NAME: "", DELI_LOC_PK: "", DELI_LOC: "", ETD: this._CurrentDate(), ETA: this._CurrentDate(), DESCRIPTION: "", OUT_TYPE: "",
                  DEST_PORT: "", EMP_PK: this.user.THR_ABEMP_PK, EMP_NM: "", TOTAL_AMT: 0, CCY_UNIT: "", EX_RATE: 1, TCO_COMPANY_PK: this.user.TCO_COMPANY_PK};

      this.modelMaster.OUT_TYPE = this.dataList.lstOutType.length>0 ? this.dataList.lstOutType[0].CODEKEY : "";
      this.modelMaster.CCY_UNIT = this.dataList.lstCCY.length>0 ? this.dataList.lstCCY[0].CODEKEY : "";
      this.modelMaster.EMP_NM = this.user.EMP_ID+" - "+ this.user.USER_NAME;
      this.dsGrdDetail = [];
		},
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.DSO_GRD_5010010();
          break;
        case 'btnAddNew':
          this.resetInputData();
          break;
        case 'btnSave':
          if(this.onSaveValidate()){
            if(this.modelMaster.PK == ""){
              this.modelMaster.ACTION = "INSERT";
              this.modelMaster._rowstatus = "INSERT";
            }else{
              this.modelMaster.ACTION = "UPDATE";
              this.modelMaster._rowstatus = "UPDATE";
            }
            this.DSO_5010010_1('update');
          }
          break;
        case 'btnDelete':
          this.$refs.refDeleteMasterConfirm.dialogIsShow = true;
          
          break;
        case 'btnSubmit':
          this.$refs.refSubmitConfirm.dialogIsShow = true;
          
          break;
        case 'btnDeliPlan':
          if(this.modelMaster.DELI_TO_PK != ""){
            this.dsGrdSOSlip = [];
            this.dsGrdSOStock = [];
            this.dsGrdSOSelected = [];
            this.isShowSODialog = true;
          }else{
            this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t('msg_input_deli_to'));
          }
          
          break;
        case 'btnSaveDetail':
          if(this.modelMaster.PK != ""){
            this.DSO_GRD_5010010_2('update');
          }else{
            this.DSO_5010010_1('update');
          }
          break;
        case 'btnDeleteDetail':
          this.$refs.refDeleteConfirm.dialogIsShow = true;
            
          break;
        case 'btnShowAllCol':
          this.gw_btnShowAllCol.value = !this.gw_btnShowAllCol.value;
          break;
        case 'btnSearchDeliPlan':
          this.dsGrdSOStock = [];
          this.DSO_GRD_5010010_POP_PLAN_1();
          break;
        case 'btnSelectSOStock':
          var arrRowSelectedSOSlip =  this.$refs.refGrdSOSlip.instance.getSelectedRowsData();
          var arrRowSelectedStock =  this.$refs.refGrdSOStock.instance.getSelectedRowsData();
          for(var i = 0; i < arrRowSelectedStock.length; i++){
            var rowData = {};
            rowData.STOCK_QTY =arrRowSelectedStock[i].STOCK_QTY;
            rowData.ORD_QTY =arrRowSelectedStock[i].STOCK_QTY;
            rowData.LOT_NO =arrRowSelectedStock[i].LOT_NO;
            rowData.TLG_IT_ITEM_PK =arrRowSelectedStock[i].TLG_IT_ITEM_PK;
            rowData.STOCK_ITEM_CODE =arrRowSelectedStock[i].ITEM_CODE;
            rowData.STOCK_ITEM_NAME =arrRowSelectedStock[i].ITEM_NAME;
            rowData.UOM =arrRowSelectedStock[i].UOM;
            rowData.TLG_IN_WAREHOUSE_PK =arrRowSelectedStock[i].TLG_IN_WAREHOUSE_PK;
            rowData.WH_NM =arrRowSelectedStock[i].WH_NM;
            rowData.PO_NO =arrRowSelectedStock[i].PO_NO;
            rowData.TLG_SA_SALEORDER_M_PK =arrRowSelectedStock[i].TLG_SA_SALEORDER_M_PK;
            rowData.GRADE =arrRowSelectedStock[i].GRADE;
            rowData.LOC_NAME =arrRowSelectedStock[i].LOC_NAME;
            rowData.TLG_IN_WHLOC_PK =arrRowSelectedStock[i].TLG_IN_WHLOC_PK;
            if(arrRowSelectedSOSlip.length>0){
              rowData.SLIP_NO = arrRowSelectedSOSlip[0].SLIP_NO;
              rowData.SO_ITEM_NO = arrRowSelectedSOSlip[0].SO_ITEM_NO;
              rowData.ITEM_PK = arrRowSelectedSOSlip[0].ITEM_PK;
              rowData.ITEM_CODE = arrRowSelectedSOSlip[0].ITEM_CODE;
              rowData.ITEM_NAME = arrRowSelectedSOSlip[0].ITEM_NAME;
              rowData.ORD_UOM = arrRowSelectedSOSlip[0].ORD_UOM;
              rowData.BAL_ORD_QTY = arrRowSelectedSOSlip[0].BAL_ORD_QTY;
              rowData.ITEM_UOM = arrRowSelectedSOSlip[0].ITEM_UOM;
              rowData.BAL_ST_QTY = arrRowSelectedSOSlip[0].BAL_ST_QTY;
              rowData.TLG_CO_SALEORDER_D_PK = arrRowSelectedSOSlip[0].TLG_CO_SALEORDER_D_PK;
              rowData.TABLE_NAME = arrRowSelectedSOSlip[0].TABLE_NAME;
              rowData.TABLE_PK = arrRowSelectedSOSlip[0].TLG_GD_PLAN_M_PK;
              rowData.UNIT_PRICE = arrRowSelectedSOSlip[0].UNIT_PRICE;
              rowData.STR_SEQ = arrRowSelectedSOSlip[0].STR_SEQ;
              rowData.VAT_RATE = arrRowSelectedSOSlip[0].VAT_RATE;
              rowData.REF02_UNIT_PRICE = arrRowSelectedSOSlip[0].REF02_UNIT_PRICE;
              rowData.REF03_UNIT_PRICE = arrRowSelectedSOSlip[0].REF03_UNIT_PRICE;
              rowData.TLG_SA_SALEORDER_D_PK = arrRowSelectedSOSlip[0].TLG_SA_SALEORDER_D_PK;

              rowData.DC_RATE_1 = arrRowSelectedSOSlip[0].DC_RATE_1;
              rowData.DC_RATE_2 = arrRowSelectedSOSlip[0].DC_RATE_2;
              rowData.DC_RATE_3 = arrRowSelectedSOSlip[0].DC_RATE_3;
              rowData.DC_RATE_4 = arrRowSelectedSOSlip[0].DC_RATE_4;

            }
            
            this.dsGrdSOSelected.unshift(rowData);
          }
          break;
        case 'btnRemoveSOSelected':
          var arrRowSelected =  this.$refs.refGrdSOSelected.instance.getSelectedRowsData();
          for(var i = arrRowSelected.length -1; i >= 0; i--){
              var rowIndex = this.$refs.refGrdSOSelected.instance.getRowIndexByKey(arrRowSelected[i]);
              this.$refs.refGrdSOSelected.instance.deleteRow(rowIndex);
              this.$refs.refGrdSOSelected.instance.refresh();
            }
          this.$refs.refGrdSOSelected.instance.clearSelection();
          break;
        case 'btnGetSOSelected':
          this.isShowSODialog = false;
          this.dsGrdSOSelected.forEach(item => {
            var insertRow = {};
            insertRow.SEQ = (this.dsGrdDetail.length+1);
            insertRow.REF_NO = item.SO_ITEM_NO;
            insertRow.REQ_ITEM_PK = item.TLG_IT_ITEM_PK;
            insertRow.REQ_ITEM_CODE = item.STOCK_ITEM_CODE;
            insertRow.ITEM_BC = "";
            insertRow.REQ_ITEM_NAME = item.STOCK_ITEM_NAME;
            insertRow.CUST_ITEM_CODE = "";
            insertRow.CUST_ITEM_NAME = "";
            insertRow.REQ_QTY = (item.BAL_ORD_QTY > item.ORD_QTY) ? item.ORD_QTY : item.BAL_ORD_QTY;
            insertRow.REQ_UOM = item.ORD_UOM;
            insertRow.ITEM_QTY = (item.STOCK_QTY > item.BAL_ST_QTY) ? item.BAL_ST_QTY : item.STOCK_QTY;
            insertRow.ITEM_UOM = item.UOM;
            insertRow.PALLET_QTY = 0;
            insertRow.UNIT_PRICE = item.UNIT_PRICE;
            insertRow.ITEM_AMT = 0;
            insertRow.VAT_RATE = item.VAT_RATE;
            insertRow.VAT_AMT = 0;
            insertRow.DC_RATE_1 = 0; // item.DC_RATE_1;
            insertRow.DC_AMT_1 = 0;
            insertRow.DC_RATE_2 = 0; //item.DC_RATE_2;
            insertRow.DC_AMT_2 = 0;
            insertRow.DC_RATE_3 = 0; //item.DC_RATE_3;
            insertRow.DC_AMT_3 = 0;
            insertRow.DC_RATE_4 = 0; //item.DC_RATE_4;
            insertRow.DC_AMT_4 = 0;
            insertRow.DC_AMT_TT = 0;
            insertRow.TOTAL_AMT = 0;
            insertRow.LOT_NO = item.LOT_NO;
            insertRow.PO_NO = item.PO_NO;
            insertRow.GRADE = item.GRADE;
            insertRow.WH_PK = item.TLG_IN_WAREHOUSE_PK;
            insertRow.WH_NM = item.WH_NM;
            insertRow.WHLOC_NM = item.LOC_NAME;
            insertRow.DESCRIPTION = item.DESCRIPTION;
            insertRow.TLG_GD_REQ_M_PK = this.modelMaster.PK;
            insertRow.TLG_SA_SALEORDER_D_PK = item.TLG_SA_SALEORDER_D_PK;
            insertRow.TABLE_NAME = item.TABLE_NAME;
            insertRow.TABLE_PK = item.TABLE_PK;
            insertRow.TLG_CO_SALEORDER_D_PK = item.TLG_CO_SALEORDER_D_PK;
            insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
            insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
            insertRow.ATT_1 = "";
            insertRow.SOURCE_BPG_YN = "N";
            insertRow._rowstatus = "INSERT";
            insertRow.RowID = this._uniqueID();
            this.calculateAmt(insertRow);
            this.dsGrdDetail.unshift(insertRow);
          });
          break;
      }
    },
    onClickLabel(obj){
      switch(obj){
        case 'DEST_PORT':
          
          break;
      }
    },
    onCellClickGrdSearch(_event){
      if(_event.data){
        this.modelMaster.PK = _event.data.PK;
        this.DSO_GRD_5010010_2('select');
        this.DSO_5010010_1('select');
      }
    },
    onSelectionChanged_GrdSOSlip(_event){
      if(_event.selectedRowsData.length==0){
        this.dsGrdSOStock = [];
      }else{
        this.$refs.refGrdSOStock.instance.clearSelection();
        this.DSO_GRD_5010010_POP_PLAN_2('select');
      }
    },
    onCellClickGrdSOSlip(_event){
      this.modelSO.ITEM_PK = _event.data.ITEM_PK;
      this.modelSO.ORD_UOM = _event.data.ORD_UOM;
      this.modelSO.PO_NO = _event.data.PO_NO;
      this.modelSO.TLG_SA_SALEORDER_M_PK = _event.data.TLG_SA_SALEORDER_M_PK;
    },
    onRowDblClickGrdSOStock(_event){
      var arrRowSelectedSOSlip =  this.$refs.refGrdSOSlip.instance.getSelectedRowsData();
      var rowData = {};
      rowData.STOCK_QTY =_event.data.STOCK_QTY;
      rowData.ORD_QTY =_event.data.STOCK_QTY;
      rowData.LOT_NO =_event.data.LOT_NO;
      rowData.TLG_IT_ITEM_PK =_event.data.TLG_IT_ITEM_PK;
      rowData.STOCK_ITEM_CODE =_event.data.ITEM_CODE;
      rowData.STOCK_ITEM_NAME =_event.data.ITEM_NAME;
      rowData.UOM =_event.data.UOM;
      rowData.TLG_IN_WAREHOUSE_PK =_event.data.TLG_IN_WAREHOUSE_PK;
      rowData.WH_NM =_event.data.WH_NM;
      rowData.PO_NO =_event.data.PO_NO;
      rowData.TLG_SA_SALEORDER_M_PK =_event.data.TLG_SA_SALEORDER_M_PK;
      rowData.GRADE =_event.data.GRADE;
      rowData.LOC_NAME =_event.data.LOC_NAME;
      rowData.TLG_IN_WHLOC_PK =_event.data.TLG_IN_WHLOC_PK;
      if(arrRowSelectedSOSlip.length>0){
        rowData.SLIP_NO = arrRowSelectedSOSlip[0].SLIP_NO;
        rowData.SO_ITEM_NO = arrRowSelectedSOSlip[0].SO_ITEM_NO;
        rowData.ITEM_PK = arrRowSelectedSOSlip[0].ITEM_PK;
        rowData.ITEM_CODE = arrRowSelectedSOSlip[0].ITEM_CODE;
        rowData.ITEM_NAME = arrRowSelectedSOSlip[0].ITEM_NAME;
        rowData.ORD_UOM = arrRowSelectedSOSlip[0].ORD_UOM;
        rowData.BAL_ORD_QTY = arrRowSelectedSOSlip[0].BAL_ORD_QTY;
        rowData.ITEM_UOM = arrRowSelectedSOSlip[0].ITEM_UOM;
        rowData.BAL_ST_QTY = arrRowSelectedSOSlip[0].BAL_ST_QTY;
        rowData.TLG_CO_SALEORDER_D_PK = arrRowSelectedSOSlip[0].TLG_CO_SALEORDER_D_PK;
        rowData.TABLE_NAME = arrRowSelectedSOSlip[0].TABLE_NAME;
        rowData.TABLE_PK = arrRowSelectedSOSlip[0].TLG_GD_PLAN_M_PK;
        rowData.UNIT_PRICE = arrRowSelectedSOSlip[0].UNIT_PRICE;
        rowData.STR_SEQ = arrRowSelectedSOSlip[0].STR_SEQ;
        rowData.VAT_RATE = arrRowSelectedSOSlip[0].VAT_RATE;
        rowData.REF02_UNIT_PRICE = arrRowSelectedSOSlip[0].REF02_UNIT_PRICE;
        rowData.REF03_UNIT_PRICE = arrRowSelectedSOSlip[0].REF03_UNIT_PRICE;
        rowData.TLG_SA_SALEORDER_D_PK = arrRowSelectedSOSlip[0].TLG_SA_SALEORDER_D_PK;

        rowData.DC_RATE_1 = arrRowSelectedSOSlip[0].DC_RATE_1;
              rowData.DC_RATE_2 = arrRowSelectedSOSlip[0].DC_RATE_2;
              rowData.DC_RATE_3 = arrRowSelectedSOSlip[0].DC_RATE_3;
              rowData.DC_RATE_4 = arrRowSelectedSOSlip[0].DC_RATE_4;
      }
      this.dsGrdSOSelected.unshift(rowData);
    },
    onCellDblClickGrdDetail(_event){
      switch(_event.column.dataField){
        case 'WH_NM': 
          this.$refs.refWarehouse.dialogIsShow = true;
          this.cellDblClickGrdDetail = _event;
          break;
        case 'WHLOC_NM':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = _event.data.WH_PK;
          this.cellDblClickGrdDetail = _event;
          break;
        case 'REQ_ITEM_CODE':

          break;
        case 'REQ_ITEM_NAME':

          break;
      }
    },
    onRowDblClickGrdSOSelected(_event){
      var rowIndex = this.$refs.refGrdSOSelected.instance.getRowIndexByKey(_event.data);
      this.$refs.refGrdSOSelected.instance.deleteRow(rowIndex);
      this.$refs.refGrdSOSelected.instance.refresh();
    },
    onSubmit(){
      this.LG_PRO_5010010('update');
    },
    onDelete(obj){
      switch(obj){
        case 'MASTER':
          if(this.modelMaster.PK != ""){
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_5010010_1('update');
          }
          break;
        case 'DETAIL':
          var arrRowSelected =  this.$refs.refGrdDetail.instance.getSelectedRowsData();
          var isUpdate = false;
          for(var i = 0; i < arrRowSelected.length; i++){
            if(this._hasValue(arrRowSelected[i].PK)){
              var arrIdx = this.dsGrdDetail.findIndex(e => e.PK == arrRowSelected[i].PK);
              this.dsGrdDetail[arrIdx]._rowstatus = 'DELETE';
              isUpdate = true;
            }else{
              var arrIdx = this.dsGrdDetail.findIndex(e => e.RowID == arrRowSelected[i].RowID);
              this.dsGrdDetail.splice(arrIdx,1);
            }
          }
            
          if(isUpdate){
            this.DSO_GRD_5010010_2('update');
          }
          break;
      }
    },
    onSaveValidate(){
      if(this.modelMaster.DELI_TO_PK == ""){
        this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t('msg_input_deli_to'));
        return false;
      }
      return true;
    },
    callBackWarehouse(objData){
      if(objData){
        /*this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WH_PK", objData.PK);
        this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WH_NM", (objData.WH_ID+" - "+objData.WH_NAME));
        this.$refs.refGrdDetail.instance.saveEditData();*/
      }
    },
    callBackLocation(objData){
      if(objData){
        /*this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_IN_WHLOC_PK", objData.TLG_IN_WHLOC_PK);
        this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WHLOC_NM", objData.LOC_NAME);
        this.$refs.refGrdDetail.instance.saveEditData();*/
      }
    },
    async LG_LST_5010010(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5010010',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCompany.unshift({CODEKEY: "", CODEDESC: ""});
        break;
        case 'OUT_TYPE':
          this.dataList.lstOutType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstOutType.unshift({CODEKEY: "", CODEDESC: ""});
          break;
        case 'DEST_PORT':
          this.dataList.lstDestPort = await this._dsoCall(dso, 'select', false);
          this.dataList.lstDestPort.unshift({CODEKEY: "", CODEDESC: ""});
          break;
        case 'CCY':
          this.dataList.lstCCY = await this._dsoCall(dso, 'select', false);
          this.dataList.lstCCY.unshift({CODEKEY: "", CODEDESC: ""});
          break;
        case 'WAREHOUSE':
          this.dataList.lstWarehouse = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWarehouse.unshift({CODEKEY: "", CODEDESC: ""});
          break;
      }
    },
    
    /*NOTE: */
		async DSO_GRD_5010010(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010010',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.PARTNER_NO, this.modelSearch.ITEM, 
              this.user.THR_ABEMP_PK, this.modelSearch.USER_YN ? "Y" : "N", this.modelSearch.COMPANY]
      }
      this.dsGrdSearch = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
    async DSO_5010010_1(action= 'update'){
      const dso = {
        type: "control",
        selpro: "LG_SEL_5010010_1",
        updpro: "LG_UPD_5010010_1",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK", "SLIP_NO", "REQ_DT",  "REF_NO", "EMP_PK", "DELI_TO_PK", "DELI_LOC_PK", "TOTAL_AMT", "CCY_UNIT", "EX_RATE", "DESCRIPTION", 
                  "OUT_TYPE", "BOOKING_NO", "CONT_NO", "SEAL_NO", "CLOSING_TIME", "VESSEL_NAME", "DEST_PORT", "ETD", "ETA", "TCO_COMPANY_PK"],
        data: this.modelMaster
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
          this.modelMaster = { ...row };
          for(let i = 0; i < this.dsGrdDetail.length; i++){
            this.dsGrdDetail[i].TLG_GD_REQ_M_PK = this.modelMaster.PK;
          }
          this.DSO_GRD_5010010_2('update');
        }
      }
    },
    /*NOTE: */
		async DSO_GRD_5010010_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010010_2',
        updpro: 'LG_UPD_5010010_2',
        para: [this.modelMaster.PK],
        elname: [ '_rowstatus', 'PK', 'SEQ', 'REF_NO', 'REQ_ITEM_PK', 'REQ_QTY', 'REQ_UOM', 'ITEM_QTY', 'ITEM_UOM', 
                  'PALLET_QTY', 'UNIT_PRICE', 'ITEM_AMT', 'VAT_RATE', 'VAT_AMT', 'DC_RATE_1', 'DC_AMT_1', 'DC_RATE_2', 'DC_AMT_2', 'DC_RATE_3', 'DC_AMT_3', 
                  'DC_RATE_4', 'DC_AMT_4', 'DC_AMT_TT', 'TOTAL_AMT', 'LOT_NO', 'PO_NO', 'GRADE', 'WH_PK', 'DESCRIPTION', 'TLG_GD_REQ_M_PK', 'TLG_SA_SALEORDER_D_PK', 
                  'TABLE_NAME', 'TABLE_PK', 'TLG_CO_SALEORDER_D_PK', 'TLG_SA_SALEORDER_M_PK', 'TLG_IN_WHLOC_PK', 'ATT_1', 'SOURCE_BPG_YN'],
        data: this.dsGrdDetail
      }
      const result = await this._dsoCall(dso, action, false);
      if(result){
        this.dsGrdDetail = result;
      }
    },
    /*NOTE: */
		async DSO_GRD_5010010_3(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010010_3',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.PARTNER_NO, this.modelSearch.ITEM, 
              this.user.THR_ABEMP_PK, this.modelSearch.USER_YN ? "Y" : "N", this.modelSearch.COMPANY]
      }
      this.dsGrdSearch = await this._dsoCall(dso, 'select', false);
    },
    async LG_PRO_5010010(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5010010',
        para: [this.modelMaster.PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
      }
    },
    /*NOTE: */
		async DSO_GRD_5010010_POP_PLAN_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010010_POP_PLAN_1',
        para: [this.modelMaster.TCO_COMPANY_PK, this.modelMaster.DELI_TO_PK, this.modelSO.TYPE_DT, this.modelSO.FROM_DT, 
                this.modelSO.TO_DT, this.modelSO.SLIP_NO, this.modelSO.ITEM, this.modelSO.BAL_YN ? "Y" : "N"]
      }
      this.dsGrdSOSlip = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
		async DSO_GRD_5010010_POP_PLAN_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010010_POP_PLAN_2',
        para: [this.modelSO.WH_PK, this.modelSO.ITEM_PK, this.modelSO.ORD_UOM, this.modelMaster.TCO_COMPANY_PK, 
               this.user.PK, this.modelSO.PO_NO, this.modelSO.TLG_SA_SALEORDER_M_PK]
      }
      this.dsGrdSOStock = await this._dsoCall(dso, 'select', false);
    },
    openDeliTo() {       
      this.$refs.partnerdialog.dialogIsShow = true
    },
    mappingPartner(item) {          
      this.modelMaster.DELI_TO_PK = item.PK
      this.modelMaster.DELI_TO_NAME = item.PARTNER_NAME    
    },
    onClearDeliTo(){
      this.modelMaster.DELI_TO_PK = "";
      this.modelMaster.DELI_TO_NAME = "";
    },
    openDeliLoc() {          
      this.$refs.partnerlocdialog.dialogIsShow = true;
      this.$refs.partnerlocdialog.selectedCompany = this.modelSearch.COMPANY;
      this.$refs.partnerlocdialog.txtLocName = "LTNL";
      this.$refs.partnerlocdialog.partnerPK = this.modelMaster.DELI_TO_PK;
    },   
    mappingPartnerLoc(item) {          
      this.modelMaster.DELI_LOC_PK = item.PK;
      this.modelMaster.DELI_LOC = item.LOC_NM;
    },
    onClearDeliLoc(){
      this.modelMaster.DELI_LOC_PK = "";
      this.modelMaster.DELI_LOC = "";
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
        this.calculateAmt(e.data);
      }
    },
    calculateAmt(item){
      var req_qty = Number(item.REQ_QTY);
      var u_price = Number(item.UNIT_PRICE);

      var item_amt = req_qty*u_price;
      var vat_rate = this._hasValue(this.modelMaster.VAT_RATE) ? Number(this.modelMaster.VAT_RATE)/100 : 0;
      var vat_amt = item_amt * vat_rate;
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

      var total_amt = item_amt + vat_amt - dc_total_amt;

      item.ITEM_AMT = item_amt;
      item.VAT_AMT = vat_amt;
      item.DC_AMT_1 = dc_Amt_1;
      item.DC_AMT_2 = dc_Amt_2;
      item.DC_AMT_3 = dc_Amt_3;
      item.DC_AMT_4 = dc_Amt_4;
      item.DC_AMT_TT = dc_total_amt;
      item.TOTAL_AMT = total_amt;
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && e.column.dataField == "REQ_QTY") {
        var colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#F9FBE7";
        e.cellElement.style.backgroundColor = colorEnableEdit;
      }
    },
  }
}
</script>
