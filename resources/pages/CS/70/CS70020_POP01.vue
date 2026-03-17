<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="exchange_request" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('exchange_request') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-card class="pa-2 pt-0" v-show="true">
                <v-row class="pt-0" align="center" justify="space-between">
                  <v-col md="4" class="pt-3">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="modelMaster.TCO_COMPANY_PK"
                      :lstData="lstCompany"
                      item-text="TEXT"
                      item-value="PK"
                    />
                  </v-col>
                  <v-col md="2" class="pt-3">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="modelMaster.TCO_BUSPLACE_PK"
                      :lstData="lstBiz2"
                      item-text="TEXT"
                      item-value="PK"
                    />
                  </v-col>
                  <v-col md="1" class="pt-3"  align="center">
                    <b style="color:red; ">{{this.modelMaster.SLIP_STATUS}} </b>                                                         
                  </v-col> 
                 
                  <v-col md="5" class="pt-3" align="right" justify="space-between">
                    <v-row justify="end" class="mr-1">
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('new')"
                        @onclick="detailAddNew"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        @onclick="detailSave"
                        :disabled="modelMaster.STATUS == 3"
                      />
                      <BaseButton
                        icon_type="confirm"
                        :btn_text="$t('confirm')"
                        @onclick="detailComfirm"
                        :disabled="modelMaster.STATUS == 3"
                      />
                      <BaseButton
                        icon_type="cancel"
                        :btn_text="$t('cancel')"
                        @onclick="detailCancel"
                        :disabled="modelMaster.STATUS != 3"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        @onclick="detailDelete"
                        :disabled="modelMaster.STATUS == 3"
                      />
                      <BaseButton
                        icon_type="print"
                        :btn_text="$t('print')"
                        @onclick="detailPrint"
                      />
                    </v-row>
                  </v-col>     
                </v-row>

                <v-row class="pt-0" align="center" justify="space-between">                  
                  <v-col md="2" class="pt-0">
                    <BaseInput
                      v-model="modelMaster.SLIP_NO"
                      :label="$t('slip_no')"
                      readonly
                    />
                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseDatePicker
                      v-model="modelMaster.SLIP_DATE"
                      :label="$t('exchange_date')"
                      default
                    />
                  </v-col>
                                 
                               
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('exchage_status')"
                      v-model="modelMaster.EXCHANGE_STATUS"
                      :lstData="lstMoveStatus"
                      item-text="NAME"
                      item-value="CODE"
                      readonly
                    />
                  </v-col>
                  
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('storage_type')"
                      v-model="modelMaster.STORAGE_TYPE"
                      :lstData="lstStorageType"
                      item-text="NAME"
                      item-value="CODE"
                      readonly
                    />
                  </v-col>
                  <v-col md="4" class="pt-0">                   
                  </v-col>
                  <v-col md="4" class="pt-0">
                          <v-text-field
                            v-model="modelMaster.PARTNER_NAME"
                            :label="$t('consignor')"                   
                            readonly
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                <BaseButton icon_type="reset" onlyIcon :disabled="itemsCount > 0" @onclick="onClearData('CUSTOMER01')" />           
                                <BaseButton icon_type="find" onlyIcon :disabled="itemsCount > 0" @onclick="onPopup('CUSTOMER01')" />
                            </template>
                           </v-text-field>
                  </v-col>  
                  <v-col md="8" class="pt-0">
                    <BaseInput v-model="modelMaster.DESCRIPTION" :label="$t('remark')" />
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
                          <v-tab>{{ $t("tab_detail") }} </v-tab>                        
                          <v-tab>{{ $t("service_fee") }} </v-tab>
                        </v-tabs>
                </v-row> 
                <v-row v-show="selectedIndex01 == 0" class="pt-0" align="center" justify="space-between">
                        <v-col md="6" class="pt-0">
                          <v-text-field
                            v-model="TCS_ITEM_NM"
                            :label="$t('item_service')"                   
                            readonly
                            dense
                            hide-details
                            >
                             <template v-slot:append>
                                    <BaseButton icon_type="find" onlyIcon @onclick="onShowItemService" />
                                    <BaseButton icon_type="reset" onlyIcon @onclick="onClearItemService" />
                                    <BaseButton icon_type="set" onlyIcon @onclick="onSetItemService" />
                            </template>
                          </v-text-field>
                        </v-col>                              
                  <v-col md="6" class="pt-0" align="right" justify="space-between">
                    <v-row justify="end" class="mr-1">
                      <BaseButton
                        icon_type="find"
                        :btn_text="$t('stock')"
                        @onclick="showStock"
                        :disabled="modelMaster.STATUS =='3' || !_hasValue(modelMaster.TCO_BUSPARTNER_PK)"
                      />

                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete_detail')"
                        @onclick="detailRowDelete"
                        :disabled="modelMaster.STATUS =='3'"
                      />
                    </v-row>
                  </v-col>    
                </v-row>
                           
                <v-row v-show="selectedIndex01 == 0" class="px-0 py-0" align="center" justify="space-between" >
                  <v-col md="12" class="pt-0">
                    <DataGridView
                      ref="grdDetail1"
                      :header="[
                        {
                          dataField: 'SEQ',
                          caption: $t('seq'),
                          allowEditing: false,
                        },                                                
                                                                
                        {
                          dataField: 'RO_NO',
                          caption: $t('ro_no'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'RO_DATE',
                          caption: $t('ro_date'),
                          dataType: 'date',
                        },
                        {
                          dataField: 'CATEROGY',
                          caption: $t('category'),
                          allowEditing: false,
                        },

                        {
                          dataField: 'ITEM_CODE',
                          caption: $t('item_code'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'ITEM_NAME',
                          caption: $t('item_name'),
                          allowEditing: false,
                        },                                                
                        {
                          dataField: 'LOT_NO',
                          caption: $t('old_lot_no'),
                          allowEditing: false,
                          bgColor: '#CCCCCC'
                        },
                        {
                          dataField: 'EXPIRE_DATE',
                          caption: $t('old_expire_date'),
                          allowEditing: false,
                          dataType: 'date',
                          bgColor: '#CCCCCC'
                        },
                        {
                          dataField: 'MANUFACT_DATE',
                          caption: $t('old_manufact_date'),
                          allowEditing: false,
                          dataType: 'date',
                          bgColor: '#CCCCCC'
                        },
                        {
                          dataField: 'NEW_LOT_NO',
                          caption: $t('new_lot_no'),
                          allowEditing: true,
                          bgColor: '#FFFF00'
                        },                                                
                        {
                          dataField: 'NEW_EXPIRE_DATE',
                          caption: $t('new_expire_date'),
                          allowEditing: true,
                          dataType: 'date',
                          bgColor: '#FFFF00'
                        },
                        {
                          dataField: 'NEW_MANUFACT_DATE',
                          caption: $t('new_manufact_date'),
                          allowEditing: true,
                          dataType: 'date',
                          bgColor: '#FFFF00'
                        },
                        {
                          dataField: 'WEIGHT_UNIT',
                          caption: $t('weight_unit'),
                          allowEditing: false,
                          formatFloat: f_num1,
                        },
                        {
                          dataField: 'QTY',
                          caption: $t('qty'),
                          allowEditing: false,
                          formatFloat: f_num2,
                        },
                        {
                          dataField: 'TOTAL_WEIGHT',
                          caption: $t('total_weight'),
                          allowEditing: false,
                          formatFloat: f_num3,
                        },
                        {
                          dataField: 'P_SIZE',
                          caption: $t('p_size'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'GRADE',
                          caption: $t('grade'),
                          allowEditing: false,
                        },                        
                        {
                          dataField: 'STRG_NAME',
                          caption: $t('storage'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'LOCATION_NAME',
                          caption: $t('location'),
                          allowEditing: false,
                        },                                      
                        {
                          dataField: 'PALLET_NO',
                          caption: $t('old_pallet_id'),
                          allowEditing: false,
                          bgColor: '#CCCCCC'
                        },  
                        {
                          dataField: 'NEW_PALLET_NO',
                          caption: $t('new_pallet_id'),
                          allowEditing: false,
                          bgColor: '#FFFF00'
                        },     
                        {  dataField: 'TCS_ITEM_NM',  caption: $t('tcs_item_name') , allowEditing: false
                         , bgColor: '#FFF2CC'
                         },
                        {
                          dataField: 'DESCRIPTION',
                          caption: $t('description'),
                        },
                        {
                          dataField: 'PK',
                          caption: $t('pk'),
                          visible: false,
                        },
                        {
                          dataField: 'TLG_WMS_EXCHANGE_M_PK',
                          caption: $t('TLG_WMS_EXCHANGE_M_pk'),
                          visible: false ,
                        },
                        {
                          dataField: 'TLG_WMS_STOCK_CUR_D_PK',
                          caption: $t('tlg_wms_stock_cur_d_pk'),
                          visible: false,
                        }                       
                      ]"
                      :filter_paras="[modelMaster.PK]"
                      sel_procedure="CW_SEL_CS70020_POP01_2_NOCACHE"
                      upd_procedure="CW_UPD_CS70020_POP01_2"
                      :update_paras="[
                        'SEQ',
                        'PK',
                        'TLG_WMS_EXCHANGE_M_PK',
                        'TLG_WMS_STOCK_CUR_D_PK',
                        'LOT_NO',
                        'EXPIRE_DATE',
                        'MANUFACT_DATE',
                        'NEW_LOT_NO',
                        'NEW_EXPIRE_DATE',
                        'NEW_MANUFACT_DATE',
                        'TCS_ITEM_PK',
                        'DESCRIPTION',
                      ]"
                      :max_height="limitHeight"
                      @is_process="isProcessing = $event"
                      select_mode="Multiple"
                      @setDataSource="onAfterLoadGrid(1)"
                      @cellDblClick="onCellDbClick"
                    />
                  </v-col>
                </v-row>

                <v-row v-show="selectedIndex01 == 1" class="pt-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">                                    
                                      <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="modelMaster.STATUS=='3'" @onclick="onClickButton('btnAddNewDetail02')"/>         
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnSaveDetail02')"/>                                                                    
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteDetail02')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnUnDeleteDetail02')"/>
                                </v-row>                                                                                                        
                        </v-col>                   
                      </v-row>      
                <v-row v-show="selectedIndex01 == 1" class="px-0 py-0" align="center" justify="space-between" >
                        <v-col md="12" class="pt-1">
                          <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail02"                   
                            sel_procedure="CW_SEL_CS70020_POP01_4_NOCACHE"
                            upd_procedure="CW_UPD_CS70020_POP01_4"
                            select_mode="MultipleHideBox"
                            :auto_load="false"
                            :max_height="limitHeight"  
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
                              'TLG_WMS_EXCHANGE_M_PK'                 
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

              <Modal ref="stock" width="1200" :title="$t('stock')" @close="stockClose">
                <template v-slot:body>
                  <v-row>
                    <v-col cols="3">
                      <BaseSelect
                        :label="$t('storage_type')"
                        v-model="modelMaster.STORAGE_TYPE"
                        :lstData="lstStorageType"
                        item-text="NAME"
                        item-value="CODE"
                        readonly
                      />
                    </v-col>
                     <v-col cols="3">
                      <BaseInput v-model="stockStorageName" :label="$t('storage_name')" />
                    </v-col>
                    <v-col cols="3">
                      <BaseInput v-model="stockLocID" :label="$t('loc_id')" />
                    </v-col>
                    
                    <v-col cols="3">
                      <v-row>
                        <v-spacer></v-spacer>
                        <BaseButton
                          icon_type="search"
                          :btn_text="$t('search')"
                          @onclick="$refs.grdStock.loadData()"
                        />
                      </v-row>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="3">
                      <BaseInput v-model="stockRONo" :label="$t('ro_no')" />
                    </v-col>
                    <v-col cols="3">
                      <BaseInput v-model="stockItem" :label="$t('item')" />
                    </v-col>
                    <v-col cols="3">
                      <BaseInput v-model="stockLotNo" :label="$t('lot_no')" />
                    </v-col>
                    <v-col cols="3">
                      <BaseDatePicker v-model="stockExpDate" :label="$t('exp_date')" />
                    </v-col>
                  </v-row>
                  <v-row style="margin-top: 20px">
                    <v-col>
                      <DataGridView
                        ref="grdStock"
                        :header="[
                          {
                            dataField: 'STORAGE_TYPE_NM',
                            caption: $t('storage_type_nm'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'STRG_NAME',
                            caption: $t('strg_name'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'LOCATION_ID',
                            caption: $t('location_id'),
                            allowEditing: false,
                          },

                          {
                            dataField: 'PALLET_NO',
                            caption: $t('pallet_no'),
                            allowEditing: false,
                          },

                          {
                            dataField: 'CONSIGNOR',
                            caption: $t('consignor'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'RO_NO',
                            caption: $t('ro_no'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'RO_DATE',
                            caption: $t('ro_date'),
                            dataType: 'date',
                          },
                          {
                            dataField: 'CATEROGY',
                            caption: $t('category'),
                            allowEditing: false,
                          },

                          {
                            dataField: 'ITEM_CODE',
                            caption: $t('item_code'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'ITEM_NAME',
                            caption: $t('item_name'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'WEIGHT_UNIT',
                            caption: $t('weight_unit'),
                            allowEditing: false,
                            formatFloat: f_num1,
                          },
                          {
                            dataField: 'QTY',
                            caption: $t('qty'),
                            allowEditing: false,
                            formatFloat: f_num2,
                          },
                          {
                            dataField: 'TOTAL_WEIGHT',
                            caption: $t('total_weight'),
                            allowEditing: false,
                            formatFloat: f_num3,
                          },

                          {
                            dataField: 'P_SIZE',
                            caption: $t('p_size'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'LOT_NO',
                            caption: $t('lot_no'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'GRADE',
                            caption: $t('grade'),
                            allowEditing: false,
                          },
                          {
                            dataField: 'EXPIRE_DATE',
                            caption: $t('expire_date'),
                            allowEditing: false,
                            dataType: 'date',
                          },
                          {
                            dataField: 'MANUFACT_DATE',
                            caption: $t('manufact_date'),
                            allowEditing: false,
                            dataType: 'date',
                          },

                          {
                            dataField: 'DESCRIPTION',
                            caption: $t('description'),
                          },
                          {
                            dataField: 'PK',
                            caption: $t('pk'),
                            visible: false,
                          },
                        ]"
                        sel_procedure="CW_SEL_CS70020_POP01_3_NOCACHE"
                        :filter_paras="[
                          modelMaster.TCO_BUSPARTNER_PK,
                          modelMaster.STORAGE_TYPE,
                          stockStorageName,
                          stockLocID,
                          stockRONo,
                          stockItem,
                          stockLotNo,
                          stockExpDate                      
                        ]"
                        :max_height="limitHeight * 0.8"
                        @is_process="isProcessing = $event"
                        select_mode="Multiple"
                      />
                    </v-col>
                  </v-row>
                </template>
              </Modal>

              
              <ConfirmDialog
                ref="confirmDialog"
                :dialogInfo="[$t('do_you_want_delete')]"
                @onConfirm="onDelete()"
              />

              <ConfirmDialog
                ref="confirmDialog2"
                :dialogInfo="[$t('do_you_want_confirm_this_slip')]"
                @onConfirm="onCONFIRM()"
              />
              <ConfirmDialog
                ref="confirmDialog3"
                :dialogInfo="[$t('do_you_want_cancel_this_slip')]"
                @onConfirm="onCANCEL()"
              />
              </v-card>
            </v-container>
          </v-card-text>
        </v-card>
      </v-dialog>
      <AlertDialog ref="alertDialog" />
      <confirm-dialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
      <partner-dialog ref="refConsignorDialog" @callBackData="callBackData" />
      <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem" ></free-item-dialog>
      <free-item2-dialog ref="refFreeItem2Dialog" @callBackData="callBackFreeItem2" ></free-item2-dialog>
      <stockdialog ref="refStockDialog" @callBackData="callStockDialog" />
  </v-container>   
</template>
<script>

import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import FreeItemDialog from  '@/pages/CS/30/CS30010_POP02';
import FreeItem2Dialog from  '@/pages/CS/30/CS30010_POP03';
import stockdialog from  '@/pages/CS/70/CS70020_POP02';

export default {
  layout: "default",
  middleware: "user",
  
  components: {
    AlertDialog,
    ConfirmDialog,
    PartnerDialog,
    FreeItemDialog,
    FreeItem2Dialog,
    stockdialog
  },
  data: () => ({
    TCS_ITEM_PK: "",
    TCS_ITEM_NM: "",
    isRefresh: 0,
    dialogIsShow: false,
    selectedIndex01: 0,
    lstCompany: [],
    lstStatus: [],
    lstMoveStatus: [],

    lstStorageType: [],
    lstSlipType: [],

    lstBiz2: [],
    modelMaster: {
      _rowstatus: "",
      PK: null,
      STATUS: 3,
      SLIP_STATUS: null,
      EXCHANGE_STATUS: null,
      TCO_COMPANY_PK: null,
      TCO_BUSPLACE_PK: null,
      SLIP_NO: null,
      MOV_PLAN_DATE: null,
      SLIP_DATE: null,
      DESCRIPTION: null,
      STORAGE_TYPE: "MAN",
      SLIP_TYPE: null,
      TCO_BUSPARTNER_PK: "",
      PARTNER_NAME: ""
    },

    isNoAllowEdit: false,
    stockStorageName: null,
    stockLocID: null,
    stockRONo: null,
    stockLotNo: null,
    stockExpDate: null,
    stockItem: null,

    locatoinStorageName: null,
    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},
    objClick: "",

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.55;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  mounted() {
    //this.loadCommentCode();
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
  },

  watch: {
    "modelMaster.TCO_COMPANY_PK"(val) {
      this.loadBizCenterMaster();
    },
    dialogIsShow(val)
   {
     if (val)
     {       
        this.isRefresh = 0;
       if (!this._hasValue(this.modelMaster.PK))
       {
         this.detailAddNew();
       }
       else
       {         
        this.$nextTick(() => {
          this.onControl();
        });   
        
       }
     }
     else
     {           
       this.modelMaster.PK = "";
       //this.$refs.grdDetail01.Clear();
       this.$emit("callBackData", this.isRefresh);
     }
   },

  },

  methods: {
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


    onShowItemService() {      
        this.objClick = 'TCS_ITEM_NM_M';
            this.$refs.refFreeItem2Dialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK ;
            this.$refs.refFreeItem2Dialog.P_PRICE_DATE = this.modelMaster.SLIP_DATE;  
            //this.$refs.refFreeItem2Dialog.gw_ItemGrp_PK.value = "HANDLING";          
            this.$refs.refFreeItem2Dialog.dialogIsShow = true;                                              
    },
    onClearItemService() {      
        this.TCS_ITEM_PK = "";
        this.TCS_ITEM_NM = ""; 
    }, 
    onSetItemService() {      
      this.$refs.grdDetail1.setCellSelected("TCS_ITEM_PK",this.TCS_ITEM_PK);
      this.$refs.grdDetail1.setCellSelected("TCS_ITEM_NM",this.TCS_ITEM_NM);
    }, 

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
            let insertRow = {};
            insertRow.PK= this._uniqueID();
            insertRow.SEQ= this.$refs.grdDetail02.getDataSource().length + 1;
            insertRow.CATEROGY = item.GRP_NM; 
            insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;  
            insertRow.ITEM_CODE=  item.ITEM_CODE;          
            insertRow.ITEM_NAME=  item.ITEM_NAME;          
            insertRow.UOM= item.UOM;
            insertRow.QTY= 0;
            insertRow.UNIT_PRICE= item.UNIT_PRICE;
            insertRow.AMOUNT= 0;
            insertRow.DESCRIPTION= "";                      
            insertRow.TLG_WMS_EXCHANGE_M_PK = this.modelMaster.PK ;
            this.$refs.grdDetail02.addRowStruct(insertRow);          
        });
      }
    },

    callBackFreeItem2(item) {
      if (item) {
          if ( this.objClick == 'TCS_ITEM_NM')
          {
          this.$refs.grdDetail1.setCellValue("TCS_ITEM_PK",item.TLG_IT_ITEM_PK,this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail1.setCellValue("TCS_ITEM_NM",item.ITEM_CODE + '-' + item.ITEM_NAME,this.cellDblClickGrdDetail.data.PK);
          this.$refs.grdDetail1.refresh();
          }
          else if (this.objClick == 'TCS_ITEM_NM_M')                                       
          {
            this.TCS_ITEM_PK = item.TLG_IT_ITEM_PK;
            this.TCS_ITEM_NM = item.ITEM_CODE + '-' + item.ITEM_NAME;
          }
      }
    },

    onCellDbClick(_event) { 
        this.cellDblClickGrdDetail = _event;
        this.objClick = _event.column.dataField;
        switch (_event.column.dataField) {
        case "TCS_ITEM_NM":  
            this.$refs.refFreeItem2Dialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
            this.$refs.refFreeItem2Dialog.P_TCO_BUSPARTNER_PK =this.modelMaster.TCO_BUSPARTNER_PK;
            this.$refs.refFreeItem2Dialog.P_PRICE_DATE = this.modelMaster.SLIP_DATE; 
            //this.$refs.refFreeItem2Dialog.gw_ItemGrp_PK.value = "HANDLING";            
            this.$refs.refFreeItem2Dialog.dialogIsShow = true;                             
          break;
       
        }                 
    }, 

    onPopup(obj){      
      this.objClick = obj;
      switch(obj){        
        case 'CUSTOMER01':          
          this.$refs.refConsignorDialog.dialogIsShow = true;
          break;        
      }
    },
    onClearData(obj)
    {    
      switch (obj){
        case 'CUSTOMER01':
          this.modelMaster.TCO_BUSPARTNER_PK = "";
          this.modelMaster.PARTNER_NAME = "";        
        break;        
      }  
       
    },
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'CUSTOMER01')
        {
          this.modelMaster.TCO_BUSPARTNER_PK = item.PK;        
          this.modelMaster.PARTNER_NAME = item.PARTNER_ID+" - "+item.PARTNER_NAME;        
        }     
      }
    },

    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdDetail1.getDataSource().length;
    },


    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      let lstCommoncode = await this._getCommonCode2(
        ["CS0004", "CS0001", "LGIN0220", "CS0014"],
        this.user.TCO_COMPANY_PK
      );

      this.lstStatus = lstCommoncode[0];
      this.lstMoveStatus = lstCommoncode[1];
      this.lstStorageType = lstCommoncode[2];
      this.lstSlipType = lstCommoncode[3];
    },

    async loadBizCenterMaster() {
      this.isProcessing = true;
      let param = [this.modelMaster.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz2 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    hideMasterLayoutDetail(val) {
      this.itemsCount = 0;
      //let old_COMPANY = this.modelMaster.TCO_COMPANY_PK;
      //let old_SLIP_TYPE = this.modelMaster.SLIP_TYPE;
      //let old_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
      this.modelMaster._rowstatus = "";
        this.modelMaster.PK = null,
        this.modelMaster.STATUS = "0",
        this.modelMaster.SLIP_STATUS = 'NEW',
        this.modelMaster.EXCHANGE_STATUS = null,
        //this.modelMaster.TCO_COMPANY_PK = old_COMPANY,
        //this.modelMaster.TCO_BUSPLACE_PK = old_TCO_BUSPLACE_PK,
        this.modelMaster.SLIP_NO = null,
        this.modelMaster.MOV_PLAN_DATE = null,
        this.modelMaster.SLIP_DATE = null,
        this.modelMaster.DESCRIPTION = null,
        this.modelMaster.STORAGE_TYPE = "MAN",
        //this.modelMaster.SLIP_TYPE = old_SLIP_TYPE,
        this.modelMaster.TCO_BUSPARTNER_PK = "",
        this.modelMaster.PARTNER_NAME = ""


      if (this.$refs.grdDetail1) {
        this.$refs.grdDetail1.Clear();
      }

      if (val) {
        this.masterSearch();
      }
    },
    detailPrint() {
      if (this._hasValue(this.modelMaster.PK))
      {
        this.onReport(this.modelMaster.PK, this.modelMaster.TCO_COMPANY_PK);  
      }

    },
    masterPrint() {
       let selectRows = this.$refs.grdMaster.getSelectRowsData().length;
           if (selectRows == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }                      
           this.onReport(this.$refs.grdMaster.getSelectRowsData()[0].PK, this.$refs.grdMaster.getSelectRowsData()[0].TCO_COMPANY_PK);      
    },
    masterUpdate() {
      this.hideMasterLayoutDetail();

      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];

        this.modelMaster.PK = row.PK;

        this.$refs.masterLayout.showDetail();

        this.$nextTick(() => {
          this.onControl();
        });
      }
    },
    masterAddNew() {
      this.hideMasterLayoutDetail();
      this.$refs.masterLayout.showDetail();
    },
    masterSearch() {
      this.$refs.grdMaster.loadData();
    },

    masterCellDblClickData(data) {
      this.masterUpdate();
    },

    async onControl(type = "select") {
      if (type == "update") {
        if (this.modelMaster.PK) {
          this.modelMaster._rowstatus = "UPDATE";
        } else {
          this.modelMaster._rowstatus = "INSERT";
        }
      }

      if (type == "delete") {
        this.modelMaster._rowstatus = "DELETE";
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS70020_POP01_1_NOCACHE",
        updpro: " CW_UPD_CS70020_POP01_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "SLIP_NO",
          "SLIP_DATE",
          "MOV_PLAN_DATE",
          "TCO_BUSPARTNER_PK",
          "PARTNER_NAME",
          "SLIP_STATUS",
          "EXCHANGE_STATUS",
          "STORAGE_TYPE",
          "SLIP_TYPE",
          "DESCRIPTION"          
        ],
        data: this.modelMaster,
      };
    
      //"update"
      let row = await this._dsoCall(
        dso,
        type == "select" ? "select" : "update",
        false
      );
      if (row) {
        // let oldPK =

        this.modelMaster = {
          ...row,
        };

        if (type === "select") {
          this.$refs.grdDetail1.loadData();
          this.$refs.grdDetail02.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.modelMaster.PK;
          this.$refs.grdDetail1.setValueColumnIfNull(
            "TLG_WMS_EXCHANGE_M_PK",
            newPK
          );
          this.$refs.grdDetail02.setValueColumnIfNull(
            "TLG_WMS_EXCHANGE_M_PK",
            newPK
          );
          this.$refs.grdDetail1.saveData();
          this.$refs.grdDetail02.saveData();
        } else if (type === "delete") {
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.modelMaster.PK = "";
          this.$refs.grdDetail1.Clear();
           this.$refs.grdDetail02.Clear();
          this.$refs.masterLayout.hideDetail();
        }
      }
    },

    showStock_old() {
      try {
        if (this.$refs.grdDetail1.getDataSource().length > 0) {
          this.isNoAllowEdit = true;
        } else {
          this.isNoAllowEdit = false;
        }
      } catch {
        this.isNoAllowEdit = false;
      }

      this.$refs.stock.show();
    },
    showStock() {
      this.$refs.refStockDialog.STORAGE_TYPE =this.modelMaster.STORAGE_TYPE;
      this.$refs.refStockDialog.TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK;            
      this.$refs.refStockDialog.dialogIsShow = true;  
    },

    detailAddNew() {
      this.hideMasterLayoutDetail();
    },
    detailSave() {
      this.onControl("update");
    },

    detailComfirm() {
      this.$refs.confirmDialog2.dialogIsShow = true;
    },
    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70020_CONFIRM",
        para: ["CONFIRM", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.onControl();
      }
    },
    detailCancel() {
      this.$refs.confirmDialog3.dialogIsShow = true;
    },

    async onCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70020_CONFIRM",
        para: ["CANCEL", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.onControl();
      }
    },
    detailDelete() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.onControl("delete");
    },
   
     

    callStockDialog(objData) {
      if (objData) {
        let self = this;
          let mesg = "";
          let count = 0;
          let id = "";
        objData.forEach((entry) => {
            let idx = self.$refs.grdDetail1
              .getDataSource()
              .findIndex((d) => d["PALLET_NO"] == entry.PALLET_NO);
            if (idx >= 0) {
              count = count + 1;
              mesg = mesg + " - " + entry.PALLET_NO;
            } else {
              id = this._uniqueID();
              self.$refs.grdDetail1.addRowStruct({
                SEQ: self.$refs.grdDetail1.getDataSource().length + 1,
                STRG_NAME: entry.STRG_NAME,
                LOCATION_NAME: entry.LOCATION_ID,
                PALLET_NO: entry.PALLET_NO,
                RO_NO: entry.RO_NO,
                RO_DATE: entry.RO_DATE,
                CATEROGY: entry.CATEROGY,
                ITEM_CODE: entry.ITEM_CODE,
                ITEM_NAME: entry.ITEM_NAME,
                WEIGHT_UNIT: entry.WEIGHT_UNIT,
                QTY: entry.QTY,
                TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
                P_SIZE: entry.P_SIZE,
                LOT_NO: entry.LOT_NO,                
                EXPIRE_DATE: entry.EXPIRE_DATE,
                MANUFACT_DATE: entry.MANUFACT_DATE,
                NEW_LOT_NO: entry.LOT_NO,                
                NEW_EXPIRE_DATE: entry.EXPIRE_DATE,
                NEW_MANUFACT_DATE: entry.MANUFACT_DATE,
                GRADE: entry.GRADE,
                
                DESCRIPTION: entry.DESCRIPTION,
                TLG_WMS_STOCK_CUR_D_PK: entry.PK,
                TLG_WMS_EXCHANGE_M_PK: this.modelMaster.PK,
                PK: id 
              });
            }
          });
          this.itemsCount = self.$refs.grdDetail1.getDataSource().length;         
          if (count > 0) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "warning",
              this.$t("can_not_add_item") + " : (" + count + ") " + mesg
            );
          }
        }    
    },

    stockClose(val) {
      if (val == true) {
        if (this.$refs.grdStock.getSelectRowsData().length > 0) {
          let self = this;
          let mesg = "";
          let count = 0;
          let id = "";

          this.$refs.grdStock.getSelectRowsData().forEach((entry) => {
            let idx = self.$refs.grdDetail1
              .getDataSource()
              .findIndex((d) => d["PALLET_NO"] == entry.PALLET_NO);
            if (idx >= 0) {
              count = count + 1;
              mesg = mesg + " - " + entry.PALLET_NO;
            } else {
              id = this._uniqueID();
              self.$refs.grdDetail1.addRowStruct({
                SEQ: self.$refs.grdDetail1.getDataSource().length + 1,
                STRG_NAME: entry.STRG_NAME,
                LOCATION_NAME: entry.LOCATION_ID,
                PALLET_NO: entry.PALLET_NO,
                RO_NO: entry.RO_NO,
                RO_DATE: entry.RO_DATE,
                CATEROGY: entry.CATEROGY,
                ITEM_CODE: entry.ITEM_CODE,
                ITEM_NAME: entry.ITEM_NAME,
                WEIGHT_UNIT: entry.WEIGHT_UNIT,
                QTY: entry.QTY,
                TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
                P_SIZE: entry.P_SIZE,
                LOT_NO: entry.LOT_NO,                
                EXPIRE_DATE: entry.EXPIRE_DATE,
                NEW_LOT_NO: entry.LOT_NO,                
                NEW_EXPIRE_DATE: entry.EXPIRE_DATE,
                GRADE: entry.GRADE,
                MANUFACT_DATE: entry.MANUFACT_DATE,
                DESCRIPTION: entry.DESCRIPTION,
                TLG_WMS_STOCK_CUR_D_PK: entry.PK,
                TLG_WMS_EXCHANGE_M_PK: this.modelMaster.PK,
                PK: id 
              });
            }
          });
          this.itemsCount = self.$refs.grdDetail1.getDataSource().length;
          this.$refs.grdStock.Clear();
          if (count > 0) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "warning",
              this.$t("can_not_add_item") + " : (" + count + ") " + mesg
            );
          }
        }
      }
    },

    detailRowDelete() {
      this.$refs.grdDetail1.deleteRows();
    },

     
    onAddNewDetail02()
    {
          // this.$refs.refFreeItemDialog.dataGrid1 = [];
          // this.$refs.refFreeItemDialog.dataGrid2 = [];
          this.$refs.refFreeItemDialog.P_TCO_COMPANY_PK = this.modelMaster.TCO_COMPANY_PK;
          this.$refs.refFreeItemDialog.P_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
          this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK;
          this.$refs.refFreeItemDialog.P_PRICE_DATE = this.modelMaster.SLIP_DATE;            
          this.$refs.refFreeItemDialog.dialogIsShow = true;    
  
    },
     onClickButton(obj) {
      switch (obj) {                 
        case "btnAddNewDetail02": 
          this.onAddNewDetail02();                
          break;
        case "btnSaveDetail02":
          this.objClick = "btnSaveDetail02";
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail02":
          this.objClick = "btnDeleteDetail02";
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail02":
          this.$refs.grdDetail02.unDeleteRows();
          break;  
        
        case "btnAgreeCF":    
          switch (this.objClick){          
            case "btnSaveDetail02":
              this.$refs.grdDetail02.saveData();          
            break;  
            case "btnDeleteDetail02":
              this.$refs.grdDetail02.deleteRows();
            break;  
            
          } 
          
          break;        
      }
    },


      async onReport(PK, TCO_COMPANY_PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/70/rpt_CS70020_01.xlsx"; 
            report_name = "rpt_CS70020_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TCO_COMPANY_PK]  },//header
                  { range: "A5:P17", proc: "CW_RPT_CS70020_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 15, proc: "CW_RPT_CS70020_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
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

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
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

  },
};
</script>
