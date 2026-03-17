<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="moving_approve" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('storage_moving_approve') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-card class="pa-2 pt-0" v-show="true">
                <v-row class="pt-0" align="center" justify="space-between">
                  <v-col md="2" class="pt-3">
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
                 
                  <v-col md="7" class="pt-3" align="right" justify="space-between">
                    <v-row justify="end" class="mr-1">
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('new')"
                        @onclick="detailAddNew"
                        v-show="false"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        @onclick="detailSave"
                        :disabled="modelMaster.STATUS == 3"
                        v-show="false"
                      />
                      <BaseButton
                        icon_type="confirm"
                        :btn_text="$t('approv')"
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
                        icon_type="confirm"
                        :btn_text="$t('send_inf')"
                        @onclick="detailInfSend"
                        :disabled="modelMaster.STATUS != 3 || modelMaster.MOV_STATUS == 'COMPLETE'"
                      />
                       <BaseButton
                        icon_type="cancel"
                        :btn_text="$t('cancel_inf')"
                        @onclick="detailInfCancel"
                        :disabled="modelMaster.STATUS != 3 || modelMaster.MOV_STATUS == 'COMPLETE'"                      
                      />
                       <BaseButton
                        icon_type="process"
                        :btn_text="$t('result_inf')"
                        @onclick="detailResult"
                        :disabled="modelMaster.STATUS !== 3 || modelMaster.MOV_STATUS == 'COMPLETE'"
                      />
                     
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        @onclick="detailDelete"
                        :disabled="modelMaster.STATUS == 3"
                        v-show="false"
                      />
                      <BaseButton
                        icon_type="print"
                        :btn_text="$t('print')"
                        @onclick="detailPrint"
                      />
                      <BaseButton icon_type="print" :btn_text="$t('print_pallet')" :disabled="isProcessing"  @onclick="onPrintPallet"  />

											<BaseButton
                        icon_type="process"
                        :btn_text="$t('result_inf_not_enought_qty')"
                        @onclick="detailResult02"
                        :disabled="modelMaster.STATUS !== 3 || modelMaster.MAN_YN !== 'Y' || modelMaster.FR_STORAGE_TYPE == 'MAN' || modelMaster.MOV_STATUS == 'COMPLETE' || modelMaster.SITE_NAME !=='WMS1'"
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
                      :label="$t('slip_date')"
                      default
                    />
                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseDatePicker
                      v-model="modelMaster.MOV_PLAN_DATE"
                      :label="$t('mov_plan_date')"
                    />
                  </v-col>
                  
                               
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('moving_status')"
                      v-model="modelMaster.MOV_STATUS"
                      :lstData="lstMoveStatus"
                      item-text="NAME"
                      item-value="CODE"
                      readonly
                    />
                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('from_storage_type')"
                      v-model="modelMaster.FR_STORAGE_TYPE"
                      :lstData="lstStorageType"
                      item-text="NAME"
                      item-value="CODE"
                      :readonly="itemsCount > 0"
                    />
                  </v-col>    
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('to_storage_type')"
                      v-model="modelMaster.TO_STORAGE_TYPE"
                      :lstData="lstStorageType"
                      item-text="NAME"
                      item-value="CODE"
                      
                    />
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
                  <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelMaster.STORAGE_COMM_NM "
                            :label="$t('storage_comm_nm')"                   
                            readonly
                            dense
                            hide-details
                            >                            
                           </v-text-field>
                  </v-col>                    
                  <v-col md="6" class="pt-0">
                    <BaseInput v-model="modelMaster.DESCRIPTION"  :label="$t('remark')" readonly />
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
                        v-show="false"
                      />

                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete_detail')"
                        @onclick="detailRowDelete"
                        :disabled="modelMaster.STATUS =='3'"
                        v-show="false"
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
                          dataField: 'UOM',
                          caption: $t('uom'),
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
                          summaryType:'sum'
                        },
                        {
                          dataField: 'TOTAL_WEIGHT',
                          caption: $t('total_weight'),
                          allowEditing: false,
                          formatFloat: f_num3,
                          summaryType:'sum'
                        },
                        {
                          dataField: 'LOT_NO',
                          caption: $t('lot_no'),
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
                          dataField: 'P_SIZE',
                          caption: $t('p_size'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'STRG_NAME',
                          caption: $t('storage'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'LOCATION_ID',
                          caption: $t('location'),
                          allowEditing: false,
                        },                                      
                        {
                          dataField: 'PALLET_NO',
                          caption: $t('pallet_id'),
                          allowEditing: false,
                        },                                              
                        {
                          dataField: 'GRADE',
                          caption: $t('grade'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'LOC_COMM_NM',
                          caption: $t('new_location'),
                          allowEditing: false,
                        },                                      
                        {
                          dataField: 'NEW_PALLET_NO',
                          caption: $t('new_pallet_id'),
                          allowEditing: false,                          
                        },   
                        {
                          dataField: 'DESCRIPTION',
                          caption: $t('description'),
                        },                                                                       
                        {  dataField: 'TCS_ITEM_NM',  caption: $t('tcs_item_name') , allowEditing: false, bgColor: '#FFF2CC' },                                                                                  
                      ]"
                      :filter_paras="[modelMaster.PK]"
                      sel_procedure="CW_SEL_CS70070_POP01_2_NOCACHE"
                      upd_procedure="CW_UPD_CS70070_POP01_2"
                      :update_paras="[
                        'PK','SEQ','RO_NO','ITEM_CODE','ITEM_NAME','UOM','WEIGHT_UNIT','QTY','TOTAL_WEIGHT'
                        ,'LOT_NO','EXPIRE_DATE','MANUFACT_DATE','P_SIZE','PALLET_NO','GRADE','PLT_TYPE','LOCATION_ID'
                        ,'DESCRIPTION', 'TCS_ITEM_NM','TCS_ITEM_PK'
                        ,'TLG_WMS_LOCATION_PK','TLG_IN_STORAGE_PK','TLG_IT_ITEM_PK','TLG_WMS_MOV_STORAGE_M_PK','TLG_RO_D_PK','TLG_RO_M_PK'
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
                            sel_procedure="CW_SEL_CS70070_POP01_4_NOCACHE"
                            upd_procedure="CW_UPD_CS70070_POP01_4"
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
                              'TLG_WMS_MOV_STORAGE_M_PK'                 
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
              <ConfirmDialog
                ref="confirmDialog4"
                :dialogInfo="[$t('do_you_want_send_inf_this_slip')]"
                @onConfirm="onINFSEND()"
              />
              <ConfirmDialog
                ref="confirmDialog5"
                :dialogInfo="[$t('do_you_want_cancel_inf_this_slip')]"
                @onConfirm="onINFCANCEL()"
              />
              <ConfirmDialog ref="confirmDialogResultInf" :dialogInfo="[$t('do_you_want_make_result')]" @onConfirm="onMakeResult()" />
							<ConfirmDialog ref="confirmDialogResultInf02" :dialogInfo="[$t('do_you_want_make_result_with_out_care_return_qty_from_auto_warehouse')]" @onConfirm="onMakeResult02()" />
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
      MOV_STATUS: null,
      TCO_COMPANY_PK: null,
      TCO_BUSPLACE_PK: null,
      SLIP_NO: null,
      MOV_PLAN_DATE: null,
      SLIP_DATE: null,
      DESCRIPTION: null,
      TO_STORAGE_TYPE: null,
      FR_STORAGE_TYPE: null,
      TCO_BUSPARTNER_PK: "",
      PARTNER_NAME: "",
      STORAGE_COMM_PK: "",
      STORAGE_COMM_NM: "",
      LOC_COMM_PK: "",
      LOC_COMM_NM: "",
			MAN_YN: "",
			SITE_NAME: "",
    },

    isNoAllowEdit: false,
    stockStorageName: null,
    stockLocID: null,

    locatoinStorageName: null,
    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},
    objClick: "",

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
    txtMasterPK:"",
    txtPalletNo:""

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
            insertRow.TLG_WMS_MOV_STORAGE_M_PK = this.modelMaster.PK ;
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
    showStock() {
      this.$refs.refStockDialog.STORAGE_TYPE =this.modelMaster.FR_STORAGE_TYPE;
      this.$refs.refStockDialog.TCO_BUSPARTNER_PK = this.modelMaster.TCO_BUSPARTNER_PK;            
      this.$refs.refStockDialog.dialogIsShow = true;  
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
                PK: id ,
                SEQ: self.$refs.grdDetail1.getDataSource().length + 1,
                RO_NO: entry.RO_NO,
                CATEROGY: entry.CATEROGY,
                ITEM_CODE: entry.ITEM_CODE,
                ITEM_NAME: entry.ITEM_NAME,
                UOM: entry.UOM,
                WEIGHT_UNIT: entry.WEIGHT_UNIT,
                QTY: entry.QTY,
                TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
                LOT_NO: entry.LOT_NO,                
                EXPIRE_DATE: entry.EXPIRE_DATE,
                MANUFACT_DATE: entry.MANUFACT_DATE,
                P_SIZE: entry.P_SIZE,
                PALLET_NO: entry.PALLET_NO,
                GRADE: entry.GRADE,
                PLT_TYPE: entry.PLT_TYPE,
                STRG_NAME: entry.STRG_NAME,
                LOCATION_ID: entry.LOCATION_ID,
                TLG_WMS_LOCATION_PK: entry.TLG_WMS_LOCATION_PK,    
                TLG_IN_STORAGE_PK:  entry.TLG_IN_STORAGE_PK,                               
                DESCRIPTION: "",
                TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,
                TLG_WMS_MOV_STORAGE_M_PK: this.modelMaster.PK,
                TLG_RO_D_PK:  entry.TLG_RO_D_PK,
                TLG_RO_M_PK:  entry.TLG_RO_M_PK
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
      //let old_FR_STORAGE_TYPE = this.modelMaster.FR_STORAGE_TYPE;
      //let old_TCO_BUSPLACE_PK = this.modelMaster.TCO_BUSPLACE_PK;
      this.modelMaster._rowstatus = "";
        this.modelMaster.PK = null,
        this.modelMaster.STATUS = "0",
        this.modelMaster.SLIP_STATUS = null,
        this.modelMaster.MOV_STATUS = 'WAITING',
        //this.modelMaster.TCO_COMPANY_PK = old_COMPANY,
        //this.modelMaster.TCO_BUSPLACE_PK = old_TCO_BUSPLACE_PK,
        this.modelMaster.SLIP_NO = null,
        this.modelMaster.MOV_PLAN_DATE = null,
        this.modelMaster.SLIP_DATE = null,
        this.modelMaster.DESCRIPTION = null,
        //this.modelMaster.TO_STORAGE_TYPE = null,
        //this.modelMaster.FR_STORAGE_TYPE = old_FR_STORAGE_TYPE,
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
        this.onReport(this.modelMaster.PK, this.modelMaster.TCO_BUSPLACE_PK);  
      }

    },
    masterPrint() {
       let selectRows = this.$refs.grdMaster.getSelectRowsData().length;
           if (selectRows == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }                      
           this.onReport(this.$refs.grdMaster.getSelectRowsData()[0].PK, this.$refs.grdMaster.getSelectRowsData()[0].TCO_BUSPLACE_PK);      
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
        selpro: "CW_SEL_CS70070_POP01_1_NOCACHE",
        updpro: " CW_UPD_CS70070_POP01_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "SLIP_NO",
          "SLIP_DATE",
          "MOV_PLAN_DATE",          
          "PARTNER_NAME",          
          "FR_STORAGE_TYPE",          
          "TO_STORAGE_TYPE",
          "DESCRIPTION",
          "TCO_BUSPARTNER_PK",     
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
            "TLG_WMS_MOV_STORAGE_M_PK",
            newPK
          );
          this.$refs.grdDetail02.setValueColumnIfNull(
            "TLG_WMS_MOV_STORAGE_M_PK",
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
          this.detailAddNew();
        }
      }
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
    detailCancel() {
      this.$refs.confirmDialog3.dialogIsShow = true;
    },
    detailInfSend() {
      this.$refs.confirmDialog4.dialogIsShow = true;
    },
    detailInfCancel() {
      this.$refs.confirmDialog5.dialogIsShow = true;
    },
    detailResult()
    {
      this.$refs.confirmDialogResultInf.dialogIsShow = true;      
    },  
		detailResult02()
    {
      this.$refs.confirmDialogResultInf02.dialogIsShow = true;      
    },   

    async onMakeResult() {
      const dso = {
        type: "process",
        updpro: "WCS_RR_CS70070_SYNC",
        para: ["RESULT", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.onControl();
      }
    },

		async onMakeResult02 () {
      const dso = {
        type: "process",
        updpro: "WCS_RR_CS70070_SYNC_NOT_ENOUGHT_QTY",
        para: ["RESULT", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.onControl();
      }
    },

    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70070_APPROVE_V2",
        para: ["CONFIRM", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.onControl();
      }
    },
    

    async onCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70070_APPROVE_V2",
        para: ["CANCEL", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.onControl();
      }
    },

    async onINFSEND() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70070_SEND_INF",
        para: ["CONFIRM", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
      }
    },
    

    async onINFCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70070_SEND_INF",
        para: ["CANCEL", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
      }
    },

    detailDelete() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },
    onDelete() {
      this.onControl("delete");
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
          this.$refs.confirmDialogAll.showConfirm(this.$t("do_you_want_save")
          );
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


      async onReport(PK, TAC_ABPL_PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];
        console.log(PK);

        switch(report_no) { 
          case "01": {
            report_path = "report/CS/70/rpt_CS70070_02.xlsx"; 
            report_name = "rpt_CS70070_02_" + this.user.USER_ID+ ".pdf"; 


            /*excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TAC_ABPL_PK]  },//header
                  { range: "A5:P17", proc: "CW_RPT_CS70070_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 15, proc: "CW_RPT_CS70070_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
                  }
                ],
              },
            ];*/
            excel = [
            //sheet1
            {
              sheet: 1,
              insertRange: [
                {
                  range: "A1:O3",
                  proc: "CW_RPT_BUSPLACE_INFO",
                  params: [TAC_ABPL_PK],
                }, //header
                 {
                   range: "A4:AC30",
                   proc: "CW_RPT_CS70070_01_2",
                   params: [...p_param],
                  }, //master
              ],
                insertRows: [
                  {
                    startRow: 22,
                    proc: "CW_RPT_CS7000_02_2_NOCACHE",
                    params: [...p_param],
                    stringColumns: ["ITEM_CODE", "ITEM_NAME"],
                    subStyle: { font: { bold: true, size: 16  } },
                  },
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

        const res = await this.$axios.$get("/dso/makereport", {
         responseType: "blob",
         params: { template: report_path, excel: JSON.stringify(excel), convert: "pdf" },
       });
       if (res) {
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
     
      async onPrintPallet() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS70070_1_NOCACHE",
        para: [this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success","Information",this.$t("success"));
      }
    },

  },
};
</script>
