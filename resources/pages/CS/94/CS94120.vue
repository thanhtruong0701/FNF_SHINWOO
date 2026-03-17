<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <BaseTabs>
      <BaseTab :name="$t('ri_box_pallet_confirm')">
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
                <v-row align="center" justify="space-between" >
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="modelSearch01.P_TCO_COMPANY_PK"
                      :lstData="dataList.lstCompany1"
                      item-text="TEXT"
                      item-value="PK"
                      @change="onChangeField('lstCompany1')"
                    />                         
                  </v-col>
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="modelSearch01.P_TCO_BUSPLACE_PK"
                      :lstData="dataList.lstBizCenter1"
                      item-text="TEXT"
                      item-value="PK"                            
                    />                             
                  </v-col>
                  <v-col md="2" class="pt-3">  
                      <BaseInput v-model="modelSearch01.P_TCO_BUSPARTNER_NAME" :label="$t('consignor')"/>
                  </v-col> 
                
                  <v-col md="4" class="pt-3">  
                      <v-row justify="end" class="mr-1"> 
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/>  
                          <BaseButton icon_type="process" :btn_text="$t('confirm')" :disabled="isProcessing"  @onclick="onClickButton('btnConfirm01')"/>
                      </v-row>                                                                                                  
                    </v-col>  
                                            
                </v-row>       
                <v-row align="center" justify="space-between" >              
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch01.P_RO_NO" :label="$t('ro_no')" @keyPressEnter="onClickButton('btnSearch01')" />
                  </v-col> 
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch01.P_RI_NO" :label="$t('ri_no')" @keyPressEnter="onClickButton('btnSearch01')" />
                  </v-col>  
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch01.P_FROM_DATE" start :label="$t('ri_date_from')"  />                                                                                        
                  </v-col>
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch01.P_TO_DATE" default :label="$t('ri_date_to')"  />                                                                        
                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('status')"
                      v-model="modelSearch01.P_STATUS"
                      :lstData="dataList.lstStatus"
                      item-text="NAME"
                      item-value="CODE"                            
                    />                             
                  </v-col>
                  <v-col md="2"  class="pt-0">
                                                                                      
                  </v-col>
                </v-row>
            </v-card>
          
          </v-col>
        </v-row>  
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
                
                <v-row align="center" justify="space-between" class="pa-0">
                  <v-col cols="12" class="pt-0">
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdDetail01"                   
                      sel_procedure="CW_SEL_CS94120_1_NOCACHE"
                      upd_procedure=""
                      @setDataSource="onAfterLoad('1')"
                      select_mode="Multiple"
                      :auto_load="false"
                      :max_height="limitHeight1"
                      @cellClick="onCellClickGrd01"
                      :filter_paras="[
                          this.modelSearch01.P_TCO_COMPANY_PK,
                          this.modelSearch01.P_TCO_BUSPLACE_PK,
                          this.modelSearch01.P_TCO_BUSPARTNER_NAME,
                          this.modelSearch01.P_RO_NO,
                          this.modelSearch01.P_RI_NO,
                          this.modelSearch01.P_FROM_DATE,
                          this.modelSearch01.P_TO_DATE,
                          this.modelSearch01.P_STATUS                                       
                        ]"                   
                      :update_paras="[ 
                        'PK'                       
                        ]"
                    :header="[           

                      {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false, allowMerge:true },                                              
                      {dataField: 'RI_NO',caption: this.$t('ri_no'), allowEditing: false, allowMerge:true },                        
                      {dataField: 'RI_DATE',caption: this.$t('ri_date'), allowEditing: false, dataType: 'date', allowMerge:true },
                      {dataField: 'BOX_APPROVE_YN',caption: this.$t('box_approve_yn'), allowEditing: false, allowMerge:true },                        
                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },                                     
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                                     
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                                                       
                      {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                      {dataField: 'BOX_W_COUNT',caption: this.$t('box_w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'BOX_P_COUNT',caption: this.$t('box_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                      {dataField: 'SCAN_FROM',caption: this.$t('scan_from'), allowEditing: false }                                                                      
                    ]"                        
                    />
                  </v-col>
                </v-row>
                
                <v-row align="center" justify="space-between" class="pa-0">
                  
                  <v-col cols="6" class="pt-0">
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdDetail11"                   
                      sel_procedure="CW_SEL_CS94120_2_NOCACHE"
                      upd_procedure=""
                      @setDataSource="onAfterLoad('2')"
                      select_mode="Single"
                      :auto_load="false"
                      :max_height="limitHeight2"
                      @cellClick="onCellClickGrd11"          
                      :filter_paras="[
                          this.modelSearch01.P_TCO_COMPANY_PK,
                          this.modelSearch01.P_TCO_BUSPLACE_PK,
                          this.modelSearch01.P_TCO_BUSPARTNER_PK,
                          this.modelSearch01.P_TLG_RO_IN_REQ_D_PK,                     
                          this.modelSearch01.P_STATUS                                    
                        ]"                   
                      :update_paras="[ 
                                  
                        ]"
                    :header="[      
                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },                                     
                      {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false },                                     
                      {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },                                                       
                      {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                      {dataField: 'BOX_W_COUNT',caption: this.$t('box_w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'BOX_P_COUNT',caption: this.$t('box_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },                  
                    ]"                        
                    />
                  </v-col>
                  <v-col cols="6" class="pt-0">
                    <BaseTabs>
                      <BaseTab :name="$t('consignor_barcode_maped')">
                        <v-row dense>
                          <v-col md="4">
                            <b class="textColor1">{{ this.$t("consignor_barcode_map") }}</b>
                          </v-col>
                        
                          <v-col md="8">
                            <div class="d-flex justify-end">
                              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing"  @onclick="onClickButton('btnAddNew31')"/>
                              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete31')"/>
                              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onClickButton('btnSave31')"/>
                            </div>
                          </v-col>
                        </v-row> 
                        <v-row align="center" justify="space-between" class="pa-0">
                          <v-col cols="12" class="pt-0">
                      
                            <DataGridView
                              column-resizing-mode="widget"
                              ref="grdDetail21"                   
                              sel_procedure="CW_SEL_CS94120_3_NOCACHE"
                              upd_procedure="CW_UPD_CS94120_3"
                              @setDataSource="onAfterLoad('3')"
                              select_mode="Multiple"
                              :auto_load="false"
                              :max_height="limitHeight21"
                                        
                              :filter_paras="[
                                  this.modelSearch01.P_TCO_COMPANY_PK,
                                  this.modelSearch01.P_TCO_BUSPLACE_PK,
                                  this.modelSearch01.P_TCO_BUSPARTNER_PK,
                                  this.modelSearch01.P_TLG_RO_IN_REQ_DD_PK,                     
                                  this.modelSearch01.P_STATUS                                    
                                ]"                   
                              :update_paras="[ 
                                'PK', 'TLG_RO_IN_REQ_DD_PK', 'SEQ', 'BOX_BARCODE',  'QTY'
                                  ,'ATT_01','ATT_02','ATT_03'
                                  , 'ATT_04', 'ATT_05', 'ATT_06'
                                  , 'ATT_07', 'ATT_08', 'ATT_09'
                                ]"
                            :header="[      
                              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },
                              {dataField: 'BOX_BARCODE',caption: this.$t('box_pallet_no'), allowEditing: true },                          
                              {dataField: 'CUR_PALLET_NO',caption: this.$t('cur_pallet_no'), allowEditing: false },            
                              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM3 },                                                             
                              {dataField: 'ATT_01',caption: this.$t('box_att_01'), allowEditing: false },
                              {dataField: 'ATT_02',caption: this.$t('box_att_02'), allowEditing: false },
                              {dataField: 'ATT_03',caption: this.$t('box_att_03'), allowEditing: false },
                              {dataField: 'ATT_04',caption: this.$t('box_att_04'), allowEditing: false, visible: false },
                              {dataField: 'ATT_05',caption: this.$t('box_att_05'), allowEditing: false, visible: false },
                              {dataField: 'ATT_06',caption: this.$t('box_att_06'), allowEditing: false, visible: false },
                              {dataField: 'ATT_07',caption: this.$t('box_att_07'), allowEditing: false, visible: false },
                              {dataField: 'ATT_08',caption: this.$t('box_att_08'), allowEditing: false, visible: false },
                              {dataField: 'ATT_09',caption: this.$t('box_att_09'), allowEditing: false, visible: false },
                              {dataField: 'SCAN_BY',caption: this.$t('scan_by'), allowEditing: false },
                              {dataField: 'SCAN_DT',caption: this.$t('scan_dt'), allowEditing: false },                  
                            ]"                        
                            />
                          </v-col>
                        </v-row>
                      </BaseTab>
                       <BaseTab :name="$t('lost_barcode_scan')">
                        <v-row dense>
                          <v-col md="4">
                            <b class="textColor1">{{ this.$t("lost_barcode_scan") }}</b>
                          </v-col>
                        
                          <v-col md="8">
                            <div class="d-flex justify-end">                              
                              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete41')"/>  
                              <BaseButton icon_type="save" :btn_text="$t('make_slip')" :disabled="isProcessing"  @onclick="onClickButton('btnMakeSlip41')"/>                            
                            </div>
                          </v-col>
                        </v-row> 
                        <v-row align="center" justify="space-between" class="pa-0">
                          <v-col cols="12" class="pt-0">
                      
                            <DataGridView
                              column-resizing-mode="widget"
                              ref="grdDetail31"                   
                              sel_procedure="CW_SEL_CS94120_4_NOCACHE"
                              upd_procedure=""
                              @setDataSource="onAfterLoad('3')"
                              select_mode="Multiple"
                              :auto_load="false"
                              :max_height="limitHeight21"
                                        
                              :filter_paras="[
                                  this.modelSearch01.P_TCO_COMPANY_PK,
                                  this.modelSearch01.P_TCO_BUSPLACE_PK,
                                  this.modelSearch01.P_TCO_BUSPARTNER_PK,
                                  this.modelSearch01.P_TLG_RO_IN_REQ_D_PK,  
                                  this.modelSearch01.P_TLG_RO_IN_REQ_DD_PK,                     
                                  this.modelSearch01.P_STATUS                                    
                                ]"                   
                              :update_paras="[ 
                                'PK', 'TLG_RO_IN_REQ_DD_PK', 'SEQ', 'BOX_BARCODE',  'QTY'
                                  ,'ATT_01','ATT_02','ATT_03'
                                  , 'ATT_04', 'ATT_05', 'ATT_06'
                                  , 'ATT_07', 'ATT_08', 'ATT_09'
                                ]"
                            :header="[  
                                
                              {dataField: 'RI_PALLET_NO',caption: this.$t('ri_pallet_no'), allowEditing: false },                                     
                              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },
                              {dataField: 'BOX_BARCODE',caption: this.$t('box_pallet_no'), allowEditing: false },                                     
                              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                              {dataField: 'ATT_01',caption: this.$t('box_att_01'), allowEditing: false },
                              {dataField: 'ATT_02',caption: this.$t('box_att_02'), allowEditing: false },
                              {dataField: 'ATT_03',caption: this.$t('box_att_03'), allowEditing: false },
                              {dataField: 'ATT_04',caption: this.$t('box_att_04'), allowEditing: false, visible: false },
                              {dataField: 'ATT_05',caption: this.$t('box_att_05'), allowEditing: false, visible: false },
                              {dataField: 'ATT_06',caption: this.$t('box_att_06'), allowEditing: false, visible: false },
                              {dataField: 'ATT_07',caption: this.$t('box_att_07'), allowEditing: false, visible: false },
                              {dataField: 'ATT_08',caption: this.$t('box_att_08'), allowEditing: false, visible: false },
                              {dataField: 'ATT_09',caption: this.$t('box_att_09'), allowEditing: false, visible: false },
                              {dataField: 'SCAN_BY',caption: this.$t('scan_by'), allowEditing: false },
                              {dataField: 'SCAN_DT',caption: this.$t('scan_dt'), allowEditing: false },                  
                            ]"                        
                            />
                          </v-col>
                        </v-row>
                      </BaseTab>
                    </BaseTabs>  
                  </v-col>
                </v-row>

          </v-col>
        </v-row>                
      </BaseTab>
      <BaseTab :name="$t('box_pallet_trans')">
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
                <v-row align="center" justify="space-between" >
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="modelSearch02.P_TCO_COMPANY_PK"
                      :lstData="dataList.lstCompany1"
                      item-text="TEXT"
                      item-value="PK"
                      @change="onChangeField('lstCompany1')"
                    />                         
                  </v-col>
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="modelSearch02.P_TCO_BUSPLACE_PK"
                      :lstData="dataList.lstBizCenter1"
                      item-text="TEXT"
                      item-value="PK"                            
                    />                             
                  </v-col>
                  <v-col md="2" class="pt-3">  
                      <BaseInput v-model="modelSearch02.P_TCO_BUSPARTNER_NAME" :label="$t('consignor')" />
                  </v-col> 
                
                  <v-col md="4" class="pt-3">  
                      <v-row justify="end" class="mr-1"> 
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch02')"/>                            
                      </v-row>                                                                                                  
                    </v-col>  
                                            
                </v-row>       
                <v-row align="center" justify="space-between" >              
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch02.P_RO_NO" :label="$t('ro_no')"  />
                  </v-col> 
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch02.P_RI_NO" :label="$t('ri_no')" />
                  </v-col>  
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch02.P_FROM_DATE" start :label="$t('ri_date_from')"  />                                                                                        
                  </v-col>
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch02.P_TO_DATE" default :label="$t('ri_date_to')"  />                                                                        
                  </v-col>
                 
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch02.P_ITEM" :label="$t('item')"  />
                  </v-col>
                  <v-col md="2" class="pt-0">  
                     
                  </v-col>
                 
                </v-row>
                <v-row align="center" justify="space-between" >              
                 
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('trans_type')"
                      v-model="modelSearch02.P_TRANS_TYPE"
                      :lstData="dataList.lstTransType"
                      item-text="NAME"
                      item-value="CODE"                            
                    />                             
                  </v-col>
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch02.P_FROM_TR_DATE" start :label="$t('tr_date_from')"  />                                                                                        
                  </v-col>
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch02.P_TO_TR_DATE" default :label="$t('tr_date_to')"  />                                                                        
                  </v-col>
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch02.P_SLIP_NO" :label="$t('slip_no')"  />
                  </v-col>
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch02.P_PALLET_NO" :label="$t('pallet_no')"  />
                  </v-col>
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch02.P_BOX_BARCODE" :label="$t('box_barcode')"  />
                  </v-col>
                </v-row>
            </v-card>
          
          </v-col>
        </v-row>  
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
                
                <v-row align="center" justify="space-between" class="pa-0">
                  <v-col cols="12" class="pt-0">
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdDetail02"                   
                      sel_procedure="CW_SEL_CS94120_02_1_NOCACHE"
                      upd_procedure=""
                      @setDataSource="onAfterLoad('1')"
                      select_mode="Multiple"
                      :auto_load="false"
                      :max_height="limitHeight3"
                     
                      :filter_paras="[
                          this.modelSearch02.P_TCO_COMPANY_PK,
                          this.modelSearch02.P_TCO_BUSPLACE_PK,
                          this.modelSearch02.P_TCO_BUSPARTNER_PK,
                          this.modelSearch02.P_TCO_BUSPARTNER_NAME,
                          
                          this.modelSearch02.P_RO_NO,
                          this.modelSearch02.P_RI_NO,
                          this.modelSearch02.P_FROM_DATE,
                          this.modelSearch02.P_TO_DATE,
                          this.modelSearch02.P_TRANS_TYPE,
                          this.modelSearch02.P_SLIP_NO,
                          this.modelSearch02.P_FROM_TR_DATE,
                          this.modelSearch02.P_TO_TR_DATE,
                          this.modelSearch02.P_PALLET_NO,
                          this.modelSearch02.P_ITEM,
                          this.modelSearch02.P_BOX_BARCODE

                        ]"                   
                      :update_paras="[ 
                        'PK'                       
                        ]"
                    :header="[           
                      {dataField: 'PARTNER_NM',caption: this.$t('partner_nm'), allowEditing: false, allowMerge:true },   
                      {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false, allowMerge:true },                                              
                      {dataField: 'RI_NO',caption: this.$t('ri_no'), allowEditing: false, allowMerge:true },                        
                      {dataField: 'RI_DATE',caption: this.$t('ri_date'), allowEditing: false, dataType: 'date', allowMerge:true },
                      {dataField: 'TRANS_TYPE',caption: this.$t('tr_type'), allowEditing: false, allowMerge:true },                        
                      {dataField: 'SLIP_NO',caption: this.$t('slip_no'), allowEditing: false, allowMerge:true },                                     
                      {dataField: 'TR_DATE',caption: this.$t('tr_date'), allowEditing: false, dataType: 'date', allowMerge:true },                                     
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, allowMerge:true },                                                                         
                      {dataField: 'OLD_PALLET_NO',caption: this.$t('old_pallet_no'), allowEditing: false, allowMerge:true },   
                      {dataField: 'NEW_PALLET_NO',caption: this.$t('new_pallet_no'), allowEditing: false, allowMerge:true },   
                      {dataField: 'RI_PALLET_NO',caption: this.$t('ri_pallet_no'), allowEditing: false, allowMerge:true },      
                      {dataField: 'CUR_PALLET_NO',caption: this.$t('cur_pallet_no'), allowEditing: false, allowMerge:true },   
                      {dataField: 'BOX_BARCODE',caption: this.$t('box_barcode'), allowEditing: false },                         
                      {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                      {dataField: 'WEIGHT_UNIT',caption: this.$t('ri_weight_unit'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }                                                                                    
                    ]"                        
                    />
                  </v-col>
                </v-row>

          </v-col>
        </v-row>                
      </BaseTab>
      <BaseTab :name="$t('ro_box_pallet_confirm')">
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
            <v-card class="pa-2 py-0 rounded" outlined tile>
                <v-row align="center" justify="space-between" >
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="modelSearch03.P_TCO_COMPANY_PK"
                      :lstData="dataList.lstCompany1"
                      item-text="TEXT"
                      item-value="PK"
                      @change="onChangeField('lstCompany1')"
                    />                         
                  </v-col>
                  <v-col md="3" class="pt-3">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="modelSearch03.P_TCO_BUSPLACE_PK"
                      :lstData="dataList.lstBizCenter1"
                      item-text="TEXT"
                      item-value="PK"                            
                    />                             
                  </v-col>
                  <v-col md="2" class="pt-3">  
                      <BaseInput v-model="modelSearch03.P_TCO_BUSPARTNER_NAME" :label="$t('consignor')"/>
                  </v-col> 
                
                  <v-col md="4" class="pt-3">  
                      <v-row justify="end" class="mr-1"> 
                          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch03')"/>  
                          <BaseButton icon_type="process" :btn_text="$t('confirm')" :disabled="isProcessing"  @onclick="onClickButton('btnConfirm03')"/>
                      </v-row>                                                                                                  
                    </v-col>  
                                            
                </v-row>       
                <v-row align="center" justify="space-between" >              
                  <v-col md="2" class="pt-0">  
                      <BaseInput v-model="modelSearch03.P_RO_NO" :label="$t('ro_no')" @keyPressEnter="onClickButton('btnSearch03')" />
                  </v-col>                  
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch03.P_FROM_DATE" start :label="$t('ro_date_from')"  />                                                                                        
                  </v-col>
                  <v-col md="2"  class="pt-0">
                    <BaseDatePicker v-model="modelSearch03.P_TO_DATE" default :label="$t('ro_date_to')"  />                                                                        
                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('status')"
                      v-model="modelSearch03.P_STATUS"
                      :lstData="dataList.lstStatus"
                      item-text="NAME"
                      item-value="CODE"                            
                    />                             
                  </v-col>
                  <v-col md="1"  class="pt-0">
                      <BaseSelect
                        :label="$t('storage_type')"
                        v-model="modelSearch03.STORAGE_TYPE"
                        :lstData="dataList.lstStorageType"
                        item-text="NAME"
                        item-value="CODE"
                      />                                                                                                                                                       
                  </v-col> 
                  <v-col md="3"  class="pt-0">
                        <BaseInput v-model="modelSearch03.LIST_LOCATION_RI" :label="$t('list_ri_location')" >                                                                                                                                       
                          <template v-slot:append>                                         
                            <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('RI_LOCATION')" />
                          </template>
                        </BaseInput>      
                  </v-col>   
                </v-row>
            </v-card>
          
          </v-col>
        </v-row>  
        <v-row align="center" justify="space-between" no-gutters>               
          <v-col md="12">
                
                <v-row align="center" justify="space-between" class="pa-0">
                  <v-col cols="12" class="pt-0">
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdDetail03"                   
                      sel_procedure="CW_SEL_CS94120_03_1_NOCACHE"
                      upd_procedure=""
                      @setDataSource="onAfterLoad('1')"
                      select_mode="Multiple"
                      :auto_load="false"
                      :max_height="limitHeight1"
                      @cellClick="onCellClickGrd03"
                      :filter_paras="[
                          this.modelSearch03.P_TCO_COMPANY_PK,
                          this.modelSearch03.P_TCO_BUSPLACE_PK,
                          this.modelSearch03.P_TCO_BUSPARTNER_PK,
                          this.modelSearch03.P_RO_NO,
                          this.modelSearch03.P_RI_NO,
                          this.modelSearch03.P_FROM_DATE,
                          this.modelSearch03.P_TO_DATE,
                          this.modelSearch03.P_STATUS                                       
                        ]"                   
                      :update_paras="[ 
                        'PK'                       
                        ]"
                    :header="[           

                      {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false, allowMerge:true },                                                                    
                      {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false, dataType: 'date', allowMerge:true },
                      {dataField: 'RI_NO',caption: this.$t('ri_no'), allowEditing: false },                        
                      {dataField: 'BOX_APPROVE_YN',caption: this.$t('box_approve_yn'), allowEditing: false },                        
                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },                                     
                      {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },                                     
                      {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },                                                       
                      {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'P_COUNT',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                      {dataField: 'BOX_W_COUNT',caption: this.$t('box_w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },                      
                      {dataField: 'BOX_COUNT',caption: this.$t('box_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                      {dataField: 'BOX_P_COUNT',caption: this.$t('box_p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },                      
                    ]"                        
                    />
                  </v-col>
                </v-row>
                
                <v-row align="center" justify="space-between" class="pa-0">
                  
                  <v-col cols="6" class="pt-0">
                    <DataGridView
                      column-resizing-mode="widget"
                      ref="grdDetail13"                   
                      sel_procedure="CW_SEL_CS94120_03_2_NOCACHE"
                      upd_procedure=""
                      @setDataSource="onAfterLoad('2')"
                      select_mode="Single"
                      :auto_load="true"
                      :max_height="limitHeight2"
                      @cellClick="onCellClickGrd13"          
                      :filter_paras="[
                          this.modelSearch03.P_TCO_COMPANY_PK,
                          this.modelSearch03.P_TCO_BUSPLACE_PK,
                          this.modelSearch03.P_TCO_BUSPARTNER_PK,
                          this.modelSearch03.P_TLG_RO_IN_REQ_D_PK,                     
                          this.modelSearch03.P_STATUS                                    
                        ]"                   
                      :update_paras="[ 
                                  
                        ]"
                    :header="[      
                      {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, width: 50 },                                     
                      {dataField: 'PALLET_NO',caption: this.$t('pallet_no'), allowEditing: false, width: 120 },                                     
                      {dataField: 'LOCATION_ID',caption: this.$t('location'), allowEditing: false },                                                       
                      {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                      {dataField: 'BOX_W_COUNT',caption: this.$t('box_w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {dataField: 'BOX_P_COUNT',caption: this.$t('box_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                      {dataField: 'BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },                  
                    ]"                        
                    />
                  </v-col>
                  <v-col cols="6" class="pt-0">
                    <BaseTabs>
                      <BaseTab :name="$t('consignor_barcode_maped')">
                        <v-row dense>
                          <v-col md="4">
                            <b class="textColor1">{{ this.$t("consignor_barcode_map") }}</b>
                          </v-col>
                        
                          <v-col md="8">
                            <div class="d-flex justify-end">
                              <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing"  @onclick="onClickButton('btnAddNew33')"/>
                              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete33')"/>
                              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onClickButton('btnSave33')"/>
                            </div>
                          </v-col>
                        </v-row> 
                        <v-row align="center" justify="space-between" class="pa-0">
                          <v-col cols="12" class="pt-0">
                      
                            <DataGridView
                              column-resizing-mode="widget"
                              ref="grdDetail23"                   
                              sel_procedure="CW_SEL_CS94120_03_3_NOCACHE"
                              upd_procedure="CW_UPD_CS94120_03_3"
                              @setDataSource="onAfterLoad('3')"
                              select_mode="Multiple"
                              :auto_load="false"
                              :max_height="limitHeight21"
                                        
                              :filter_paras="[
                                  this.modelSearch03.P_TCO_COMPANY_PK,
                                  this.modelSearch03.P_TCO_BUSPLACE_PK,
                                  this.modelSearch03.P_TCO_BUSPARTNER_PK,
                                  this.modelSearch03.P_TLG_RO_IN_REQ_DD_PK,                     
                                  this.modelSearch03.P_STATUS                                    
                                ]"                   
                              :update_paras="[ 
                                'PK', 'TLG_RO_IN_REQ_DD_PK', 'SEQ', 'BOX_BARCODE',  'QTY'
                                  ,'ATT_01','ATT_02','ATT_03'
                                  , 'ATT_04', 'ATT_05', 'ATT_06'
                                  , 'ATT_07', 'ATT_08', 'ATT_09'
                                ]"
                            :header="[      
                              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, width: 50  },
                              {dataField: 'BOX_BARCODE',caption: this.$t('box_pallet_no'), allowEditing: true  },                          
                              {dataField: 'CUR_PALLET_NO',caption: this.$t('cur_pallet_no'), allowEditing: false, width: 120},            
                              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM3 },                                                             
                              {dataField: 'ATT_01',caption: this.$t('box_att_01'), allowEditing: false, visible: false },
                              {dataField: 'ATT_02',caption: this.$t('box_att_02'), allowEditing: false, visible: false },
                              {dataField: 'ATT_03',caption: this.$t('box_att_03'), allowEditing: false, visible: false },
                              {dataField: 'ATT_04',caption: this.$t('box_att_04'), allowEditing: false, visible: false },
                              {dataField: 'ATT_05',caption: this.$t('box_att_05'), allowEditing: false, visible: false },
                              {dataField: 'ATT_06',caption: this.$t('box_att_06'), allowEditing: false, visible: false },
                              {dataField: 'ATT_07',caption: this.$t('box_att_07'), allowEditing: false, visible: false },
                              {dataField: 'ATT_08',caption: this.$t('box_att_08'), allowEditing: false, visible: false },
                              {dataField: 'ATT_09',caption: this.$t('box_att_09'), allowEditing: false, visible: false },
                              {dataField: 'SCAN_BY',caption: this.$t('scan_by'), allowEditing: false },
                              {dataField: 'SCAN_DT',caption: this.$t('scan_dt'), allowEditing: false },                  
                            ]"                        
                            />
                          </v-col>
                        </v-row>
                      </BaseTab>
                       <BaseTab :name="$t('lost_barcode_scan')">
                        <v-row dense>
                          <v-col md="4">
                            <b class="textColor1">{{ this.$t("lost_barcode_scan") }}</b>
                          </v-col>
                        
                          <v-col md="8">
                            <div class="d-flex justify-end">                              
                              <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete43')"/>  
                              <BaseButton icon_type="save" :btn_text="$t('make_slip')" :disabled="isProcessing"  @onclick="onClickButton('btnMakeSlip43')"/>                            
                            </div>
                          </v-col>
                        </v-row> 
                        <v-row align="center" justify="space-between" class="pa-0">
                          <v-col cols="12" class="pt-0">
                      
                            <DataGridView
                              column-resizing-mode="widget"
                              ref="grdDetail33"                   
                              sel_procedure="CW_SEL_CS94120_03_4_NOCACHE"
                              upd_procedure=""
                              @setDataSource="onAfterLoad('3')"
                              select_mode="Multiple"
                              :auto_load="false"
                              :max_height="limitHeight21"
                                        
                              :filter_paras="[
                                  this.modelSearch03.P_TCO_COMPANY_PK,
                                  this.modelSearch03.P_TCO_BUSPLACE_PK,
                                  this.modelSearch03.P_TCO_BUSPARTNER_PK,
                                  this.modelSearch03.P_TLG_RO_IN_REQ_D_PK,                                    
                                  this.modelSearch03.P_STATUS                                    
                                ]"                   
                              :update_paras="[ 
                                'PK', 'TLG_RO_IN_REQ_DD_PK', 'SEQ', 'BOX_BARCODE',  'QTY'
                                  ,'ATT_01','ATT_02','ATT_03'
                                  , 'ATT_04', 'ATT_05', 'ATT_06'
                                  , 'ATT_07', 'ATT_08', 'ATT_09'
                                ]"
                            :header="[  
                                
                              {dataField: 'RI_PALLET_NO',caption: this.$t('ri_pallet_no'), allowEditing: false },                                     
                              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },
                              {dataField: 'BOX_BARCODE',caption: this.$t('box_pallet_no'), allowEditing: false },                                     
                              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },  
                              {dataField: 'ATT_01',caption: this.$t('box_att_01'), allowEditing: false },
                              {dataField: 'ATT_02',caption: this.$t('box_att_02'), allowEditing: false },
                              {dataField: 'ATT_03',caption: this.$t('box_att_03'), allowEditing: false },
                              {dataField: 'ATT_04',caption: this.$t('box_att_04'), allowEditing: false, visible: false },
                              {dataField: 'ATT_05',caption: this.$t('box_att_05'), allowEditing: false, visible: false },
                              {dataField: 'ATT_06',caption: this.$t('box_att_06'), allowEditing: false, visible: false },
                              {dataField: 'ATT_07',caption: this.$t('box_att_07'), allowEditing: false, visible: false },
                              {dataField: 'ATT_08',caption: this.$t('box_att_08'), allowEditing: false, visible: false },
                              {dataField: 'ATT_09',caption: this.$t('box_att_09'), allowEditing: false, visible: false },
                              {dataField: 'SCAN_BY',caption: this.$t('scan_by'), allowEditing: false },
                              {dataField: 'SCAN_DT',caption: this.$t('scan_dt'), allowEditing: false },                  
                            ]"                        
                            />
                          </v-col>
                        </v-row>
                      </BaseTab>
                    </BaseTabs>  
                  </v-col>
                </v-row>

          </v-col>
        </v-row>                
      </BaseTab>
    </BaseTabs>    
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <viewlocationdialog ref="refViewLocationDialog"   @callBackData="callBackData"/>
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import viewlocationdialog from  '@/pages/CS/30/CS30010_POP07';


export default {
  layout: "default",
  middleware: "user",

  async asyncData({ route }) {
    return {
      p_type: route.query.P_TYPE
    }
  },

  components: {
    ConfirmDialog,
    AlertDialog,
    viewlocationdialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstTotalAllocation:[],
      selectedDatas:[],
      lstStatus: [],
      lstTransType: [],
      lstStorageType: [],
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,

    isHideAMT: true,
       
    modelSet: {            
      P_ALLOCATION_01: 0,
      P_ALLOCATION_02: 0,
    },
    modelSearch01:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_TCO_BUSPARTNER_NAME: "",
      P_RI_NO: "",
      P_FROM_DATE: "",
      P_TO_DATE: ""      ,
      P_EMP_SEARCH: "",
      P_MANAGER_SEARCH: "",
      P_ITEM_SEARCH: "",
      
      P_TRUCK_NO: "",
      P_RO_NO: "",
      P_THR_EMP_PK: "",
      P_TOTAL_ALLOCATION: "",
      P_RODO_M_PK: "",
      P_RODO_TYPE: "",
      P_STATUS: "",
      P_TLG_RO_IN_REQ_D_PK: "",
      P_TLG_RO_IN_REQ_DD_PK: "",
      P_LIST_PK: ""
    },

    modelSearch02:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_TCO_BUSPARTNER_NAME: "",
      P_RI_NO: "",
      P_RO_NO: "",
      P_FROM_DATE: "",
      P_TO_DATE: ""      ,
      
      P_TRANS_TYPE: "",
      P_SLIP_NO: "",
      P_FROM_TR_DATE: "",
      P_TO_TR_DATE: "",
      P_PALLET_NO: "",
      P_ITEM: "",
      P_BOX_BARCODE: "",
      P_TLG_RO_IN_REQ_DD_PK: ""
    },
    modelSearch03:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_TCO_BUSPARTNER_NAME: "",
      P_RI_NO: "",
      P_FROM_DATE: "",
      P_TO_DATE: ""      ,
      P_EMP_SEARCH: "",
      P_MANAGER_SEARCH: "",
      P_ITEM_SEARCH: "",
      
      P_TRUCK_NO: "",
      P_RO_NO: "",
      P_THR_EMP_PK: "",
      P_TOTAL_ALLOCATION: "",
      P_RODO_M_PK: "",
      P_RODO_TYPE: "",
      P_STATUS: "",
      P_TLG_RO_IN_REQ_D_PK: "",
      P_TLG_RO_IN_REQ_DD_PK: "",
      P_LIST_PK: "",

      LIST_LOCATION_RI: "",
      STORAGE_TYPE: "MAN"
    },

    
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.dataList.lstStatus = [{CODE: '', NAME: this.$t('all')},{CODE: '1', NAME: this.$t('save')}, {CODE: '3', NAME: this.$t('approved')}];    
    this.dataList.lstTransType = [{CODE: '', NAME: this.$t('all')},{CODE: 'I200', NAME: this.$t('divide_pallet')}, {CODE: 'I60', NAME: this.$t('moving_location')}, {CODE: 'I70', NAME: this.$t('exchange_in')}];    
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    //this.CW_SEL_TCS_ITEM_LIST(['UOM', '']);
    this.isHideAMT = (this.p_type == 1);
    //console.log(this.p_type);     
    this.getListCodes();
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
    limitHeight1() {
      return this.windowHeight * 0.3;
    },
    limitHeight2() {
      return this.windowHeight * 0.4;
    },
    limitHeight21() {
      return this.windowHeight * 0.3;
    },
    limitHeight3() {
      return this.windowHeight * 0.7;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {

     async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGIN0220'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstStorageType = lstCommoncode[0]; 
     },
      onClickLabel(obj){
      this.objClick = obj;
      switch(obj){               
        case 'RI_LOCATION':
          this.$refs.refViewLocationDialog.locatoinStorageType = this.modelSearch03.STORAGE_TYPE ;
          this.$refs.refViewLocationDialog.locationPartnerPK = this.modelSearch03.TCO_BUSPARTNER_PK ;
          this.$refs.refViewLocationDialog.locatoinLocID = this.modelSearch03.LIST_LOCATION_RI ;
          
          this.$refs.refViewLocationDialog.dialogIsShow = true;
          break;
      }
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'RI_LOCATION')
        {
          this.modelSearch03.LIST_LOCATION_RI = item;       
        }
      }
    },
    //========================================================
    onCellClickGrd01(_event){
      this.modelSearch01.P_TLG_RO_IN_REQ_D_PK = _event.data.PK;
      this.modelSearch01.P_TLG_RO_IN_REQ_DD_PK = '';
      this.onClickButton("btnSearch11");
      this.onClickButton("btnSearch31");
    },
    onCellClickGrd11(_event){
      this.modelSearch01.P_TLG_RO_IN_REQ_DD_PK = _event.data.PK;
      this.onClickButton("btnSearch21");
      this.onClickButton("btnSearch31");
    },

    //========================================================
    onCellClickGrd03(_event){
      this.modelSearch03.P_TLG_RO_IN_REQ_D_PK = _event.data.PK;
      this.modelSearch03.P_TLG_RO_IN_REQ_DD_PK = '';
      this.onClickButton("btnSearch13");
      this.onClickButton("btnSearch33");
    },
    onCellClickGrd13(_event){
      this.modelSearch03.P_TLG_RO_IN_REQ_DD_PK = _event.data.PK;
      this.onClickButton("btnSearch23");
      //this.onClickButton("btnSearch33");
    },

    onAfterLoad(id)
    {
      switch (id)
      {
        case '1':
            //this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
            // if (this.$refs.grdDetail01.getDataSource().length > 0)
            // {
            //   this.modelSearch01.P_TLG_RO_IN_REQ_D_PK = this.$refs.grdDetail01.getDataSource()[i].PK;
            //   this.onClickButton("btnSearch11");
            // }
          break;
        case '2':
          ///this.returnRows2 = this.$refs.grdDetail02.getDataSource().length;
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
          this.$refs.grdDetail01.loadData();  
          this.$refs.grdDetail11.Clear();                 
          this.$refs.grdDetail21.Clear();
          break;
        case "btnSearch11":
          this.$refs.grdDetail11.loadData();        
          break;         
        case "btnSearch21":
          this.$refs.grdDetail21.loadData();        
          break; 
        case "btnSearch31":
          this.$refs.grdDetail31.loadData();        
          break;    
        case "btnSearch02":
          this.$refs.grdDetail02.loadData();        
          break;   
        case "btnAddNew31":
            let insertRow = {};           
            insertRow.PK     = this._uniqueID();
            insertRow.TLG_RO_IN_REQ_DD_PK = this.modelSearch01.P_TLG_RO_IN_REQ_DD_PK;
            insertRow.SEQ             = this.$refs.grdDetail21.getDataSource().length + 1;
            insertRow.QTY             = 1;            
            this.$refs.grdDetail21.addRowStruct(insertRow);
          break;
        case "btnDelete31":
          this.$refs.grdDetail21.deleteRows();        
          break; 
        case "btnSave31":
          this.$refs.grdDetail21.saveData();        
          break; 
        case "btnDelete41":
          this.objClick = "btnDelete41";        
          let selectedData3 = this.$refs.grdDetail31.getSelectRowsData();
          if (selectedData3.length > 0 )
          {          
            let lstPK = selectedData3.map(q => {
                return q["PK"];
              }).join('/'); 
             this.modelSearch01.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break; 
                          

        case "btnMakeSlip41":
          this.objClick = "btnMakeSlip41";        
         
          let selectedData4 = this.$refs.grdDetail31.getSelectRowsData();
          if (selectedData4.length > 0 )
          {          
            let lstPK = selectedData4.map(q => {
                return q["PK"];
              }).join('/'); 
             this.modelSearch01.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;                       
        case "btnConfirm01":
          this.objClick = "btnConfirm01";        
          let lstPK = '';
          let PK = '';
          let lstRINO = '';
          let RINO = '';
          let selectedData = this.$refs.grdDetail01.getSelectRowsData();
          if (selectedData.length > 0 )
          {
            RINO = selectedData[0].RI_NO;
            PK = selectedData[0].TLG_RO_IN_REQ_M_PK;
            lstPK = PK;
            lstRINO = RINO;
            for (let i = 1; i < selectedData.length; i++)
            {
              if  (PK != selectedData[i].TLG_RO_IN_REQ_M_PK)
              {
                PK = selectedData[i].TLG_RO_IN_REQ_M_PK;
                lstPK = lstPK + '/' + PK;
                lstRINO = lstRINO + ',' + selectedData[i].RI_NO;
              }
            }
          }
          
          if (lstRINO != '')
          {
             this.modelSearch01.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm_data") + ' ri no: ' + lstRINO); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;  
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel")
          );
          break; 
          
          
        // --tab 3
        case "btnSearch03":
          this.$refs.grdDetail03.loadData();  
          this.$refs.grdDetail13.Clear();                 
          this.$refs.grdDetail23.Clear();
          break;
        case "btnSearch13":
          this.$refs.grdDetail13.loadData();        
          break;         
        case "btnSearch23":
          this.$refs.grdDetail23.loadData();        
          break; 
        case "btnSearch33":
          this.$refs.grdDetail33.loadData();        
          break; 
        
         case "btnAddNew33":
            let insertRow33 = {};           
            insertRow33.PK     = this._uniqueID();
            insertRow33.TLG_RO_IN_REQ_DD_PK = this.modelSearch03.P_TLG_RO_IN_REQ_DD_PK;
            insertRow33.SEQ             = this.$refs.grdDetail23.getDataSource().length + 1;
            insertRow33.QTY             = 1;            
            this.$refs.grdDetail23.addRowStruct(insertRow33);
          break;
        case "btnDelete33":
          this.$refs.grdDetail23.deleteRows();        
          break; 
        case "btnSave33":
          this.$refs.grdDetail23.saveData();        
          break; 
        case "btnDelete43":
          this.objClick = "btnDelete43";        
          let selectedData33 = this.$refs.grdDetail33.getSelectRowsData();
          if (selectedData33.length > 0 )
          {          
            let lstPK = selectedData33.map(q => {
                return q["PK"];
              }).join('/'); 
             this.modelSearch03.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break; 
                          

        case "btnMakeSlip43":
          this.objClick = "btnMakeSlip43";        
         
          let selectedData43 = this.$refs.grdDetail33.getSelectRowsData();
          if (selectedData43.length > 0 )
          {          
            let lstPK = selectedData43.map(q => {
                return q["PK"];
              }).join('/'); 
             this.modelSearch03.P_LIST_PK = lstPK;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm_selected_data") ); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;                       
        case "btnConfirm03":
          this.objClick = "btnConfirm03";        
          let lstPK3 = '';
          let PK3 = '';
          let lstRONO = '';
          let RONO = '';
          let selectedData31 = this.$refs.grdDetail03.getSelectRowsData();
          if (selectedData31.length > 0 )
          {
            RONO = selectedData31[0].RO_NO;
            PK3 = selectedData31[0].PK;
            lstPK3 = PK3;
            lstRONO = RONO;
            for (let i = 1; i < selectedData31.length; i++)
            {
              if  (PK3 != selectedData31[i].PK)
              {
                PK3 = selectedData31[i].PK;
                lstPK3 = lstPK3 + '/' + PK3;
                lstRONO = lstRONO + ',' + selectedData31[i].RO_NO;
              }
            }
          }
          
          if (lstRONO != '')
          {
             this.modelSearch03.P_LIST_PK = lstPK3;
             this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm_data") + ' ro no: ' + lstRONO); 
          }
          else
          {
            this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
            return;
          }
                     
          break;  
        //-------------------------  

         
        case "btnAgreeCF":    
          if (this.objClick == "btnConfirm01") {
            this.onProcess("CONFIRM");  
          } else if (this.objClick == "btnDelete41") {
            this.onProcess2("DELETE04");  
          } else if (this.objClick == "btnMakeSlip41") {
            this.onProcess2("MAKESLIP04");  
          } else if (this.objClick == "btnCancel") {
            this.onProcess("CANCEL");  
          } else if (this.objClick == "btnConfirm03") {
            this.onProcessRO("CONFIRM");  
          } else if (this.objClick == "btnDelete43") {
            this.onProcess2RO("DELETE34");  
          } else if (this.objClick == "btnMakeSlip43") {
            this.onProcess2RO("MAKESLIP34");  
          }
          break;        
      }
    },
   
    async onProcess(action) {
     
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS94120_01",
        para: [action,
              this.modelSearch01.P_LIST_PK              
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].RTN_MESS));
        this.$refs.grdDetail01.loadData();   
        this.$refs.grdDetail11.Clear(); 
        this.$refs.grdDetail21.Clear();       
      }
    },

    async onProcessRO(action) {
     
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS94120_03_1",
        para: [action,
              this.modelSearch03.P_LIST_PK, this.modelSearch03.STORAGE_TYPE, this.modelSearch03.LIST_LOCATION_RI              
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].RTN_MESS));
        this.$refs.grdDetail03.loadData();   
        this.$refs.grdDetail13.Clear(); 
        this.$refs.grdDetail23.Clear();       
      }
    },

     async onProcess2(action) {
     
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS94120_02",
        para: [action,
              this.modelSearch01.P_LIST_PK              
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].RTN_MESS));
       if (action == 'DELETE04' )
        {  
          this.$refs.grdDetail31.loadData();           
        }
        else if (action == 'MAKESLIP04' )
        {  
          this.$refs.grdDetail01.loadData();  
          this.$refs.grdDetail11.loadData();  
          this.$refs.grdDetail21.loadData();           
          this.$refs.grdDetail31.loadData();   
        }     
      }
    },
    async onProcess2RO(action) {
     
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS94120_03_2",
        para: [action,
              this.modelSearch03.P_LIST_PK              
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].RTN_MESS));
       if (action == 'DELETE34' )
        {  
          this.$refs.grdDetail33.loadData();           
        }
        else if (action == 'MAKESLIP34' )
        {  
          this.$refs.grdDetail03.loadData();  
          this.$refs.grdDetail13.loadData();  
          this.$refs.grdDetail23.loadData();           
          this.$refs.grdDetail33.loadData();   
        }     
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch01.P_TCO_COMPANY_PK
          ]);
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
        this.modelSearch01.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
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
        this.modelSearch01.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async CW_SEL_TCS_ITEM_LIST(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_TCS_ITEM_LIST",
        para: _param,
      };
      this.dataList.lstTCSITEM = await this._dsoCall(dso, "select", false); 
      this.dataList.lstTCSITEM.unshift({ PK: "", ITEM_CODE: "All" });    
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
