<template>
  <v-container fluid class="pa-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col :md="cols_left" class="clsLeft pa-0" v-show="this.isShowLeft">
        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between"  class="pt-3" > 
            <v-col md="4" class="pt-0">
              <BaseDatePicker :label="$t('date_from')" v-model="modelSearch.P_FROM_DT" start />                    
            </v-col>
            <v-col md="4" class="pt-0">
              <BaseDatePicker :label="$t('date_to')" v-model="modelSearch.P_TO_DT" default />                    
            </v-col>
            
            <v-col md="4" class="pt-0">
              <div class="d-flex justify-center">
                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClickButton('btnSearch')" />
              </div>                   
            </v-col>
          </v-row>
          
          <v-row align="center" justify="space-between"  class="pt-0" >
            <v-col md="12" class="pt-0">
              <BaseSelect
                  :label="$t('company')"
                  v-model="modelSearch.P_COMPANY_PK"
                  :lstData="dataList.lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                  @change="onChangeField('lstCompanySearch')"
              />  
            </v-col>                  
          </v-row>
          <v-row align="center" justify="space-between"  class="pt-0" >
            <v-col md="12" class="pt-0">
              <BaseSelect
                  :label="$t('warehouse')"
                  v-model="modelSearch.P_WH_PK"
                  :lstData="dataList.lstWHSearch"
                  item-text="TEXT"
                  item-value="PK"
              />   
            </v-col>  
                           
          </v-row> 
          <v-row align="center" justify="space-between" class="pt-0"> 
            <v-col md="12" class="pt-0">  
              <BaseSelect
                :label="$t('trans_type')"
                v-model="modelSearch.P_TRANS_CODE"
                :lstData="dataList.lstTransType"
                item-text="NAME"
                item-value="CODE" 
                :text_all="$t('all')"                          
              />                                 
            </v-col>
          </v-row>  
        
          <v-row align="center" justify="space-between" class="pt-0">
            <v-col md="8" class="pt-0">
              <BaseInput :label="$t('search_no')" v-model="modelSearch.P_SEARCH_NO" />           
            </v-col>  
            <v-col md="4" class="pt-0">
              <BaseCheckbox :label="$t('user_yn')" true-value="Y" false-value="N" v-model="modelSearch.P_EMP_YN" />                               
            </v-col>                     
          </v-row>
    
          <v-row>
            <v-col md="12" class="pt-0" >
              <DataGridView
                      column-resizing-mode="widget"
                      ref="grdSearch"                   
                      sel_procedure="LG_SEL_5040075_NOCACHE"
                      upd_procedure=""
                      select_mode="Single"
                      :auto_load="false"                  
                      :max_height="limitHeightGrd1"                         
                      @cellClick="onCellClickGrdSearch"
                      :filter_paras="[                          
                          modelSearch.P_FROM_DT,
                          modelSearch.P_TO_DT,  
                          modelSearch.P_WH_PK,   
                          modelSearch.P_SEARCH_NO,                                                  
                          modelSearch.P_EMP_PK, 
                          modelSearch.P_EMP_YN, 
                          modelSearch.P_TRANS_CODE,                                                   
                          modelSearch.P_COMPANY_PK,
                          modelSearch.P_USER_PK
                      ]"                        
                      :update_paras="[]"
                      :header="[  
                        {dataField: 'PK',caption: this.$t('pk'), allowEditing: false, visible: false }, 
                        {dataField: 'STATUS',caption: this.$t('status'), allowEditing: false },                         
                        {dataField: 'SLIP_DATE',caption: this.$t('date'), allowEditing: false, dataType: 'date' },  
                        {dataField: 'SLIP_NO',caption: this.$t('slip_ref_no'), allowEditing: false },
                        {dataField: 'WH_NAME',caption: this.$t('warehouse'), allowEditing: false },         
                        {dataField: 'COMPANY_NAME',caption: this.$t('company'), allowEditing: false },
                      ]"                        
                  />         
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="cols_right" class="pa-0">
        <v-card class="pa-2 pt-0">
          <v-row align="center" justify="space-between" class="pt-3">    
            <v-col md="2" class="pt-0">
              <BaseInput :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" readonly />              
            </v-col>

            <v-col md="2" class="pt-0">
               <BaseDatePicker :label="$t('slip_date')" v-model="modelMaster.SLIP_DATE" default :readonly="_hasValue(DAYS) ? true : false" />
            </v-col>

            <v-col class="pt-0" md="2" align="center">
                <b style="color:red; ">{{this.modelMaster.STATUS}}</b>
              </v-col>

            <v-col md="6" class="pt-0">
              <v-row justify="end" class="mr-1">                   
                   <BaseButton icon_type="submit" :btn_text="$t('submit')" :disabled="!(modelMaster.STATUS_CODE=='1')" @onclick="onClickButton('btnSubmit')"/>                             
                   <BaseButton icon_type="new" :btn_text="$t('new')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewMaster')"/>
                   <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelMaster')"/>
                   <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSaveMaster')"/>
                 </v-row> 
            </v-col>
          
          </v-row>

          <v-row align="center" justify="space-between" class="pt-0" v-show="this._hasValue(this.DAYS) ? true : false">
            <v-col md="2" class="pt-0">
              <BaseDatePicker :label="$t('input_date')" v-model="modelMaster.INPUT_DATE" default />            
            </v-col>
            <v-col md="2" class="pt-0">
               <BaseTimePicker v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" />             
            </v-col>
            <v-col md="2" class="pt-0">              
              <BaseInput :label="$t('from_hour')" v-model="FROM_HOUR" readonly />
            </v-col>
            <v-col md="2" class="pt-0">                
              <BaseInput :label="$t('to_hour')" v-model="TO_HOUR" readonly />                         
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseInput :label="$t('days')" v-model="DAYS" readonly />              
            </v-col>       
             <v-col md="2" class="pt-0">              
            </v-col>           
          </v-row>

          <v-row align="center" justify="space-between" class="pt-0">
            <v-col md="6" class="pt-0">
              <BaseInput :label="$t('ref_no')" v-model="modelMaster.REF_NO" />              
            </v-col>                                   
            <v-col md="6" class="pt-0">
              <BaseInput :label="$t('charger_name')" v-model="modelMaster.CHARGER_NM" readonly />                                            
            </v-col>         
          </v-row>
          <v-row align="center" justify="space-between" class="pt-0">             
            <v-col md="6" class="pt-0">
              <BaseSelect
                  :label="$t('warehouse')"
                  v-model="modelMaster.TLG_IN_WAREHOUSE_PK"
                  :lstData="dataList.lstWHEntry"
                  item-text="TEXT"
                  item-value="PK"
              />   
            </v-col>                        
            <v-col md="6" class="pt-0">  
              <BaseInput :label="$t('pl_name')" v-model="modelMaster.PL_NM" readonly >   
                <template v-slot:append>                            
                  <BaseButton icon_type="find" onlyIcon @onclick="onClickLabel('PL_NM')" />
                  <BaseButton icon_type="clear" onlyIcon @onclick="(modelMaster.PL_PK = ''),(modelMaster.PL_NM = '')" />
                </template>
              </BaseInput>                 
            </v-col>           
          </v-row>  
          <v-row align="center" justify="space-between" class="pt-0"> 
            <v-col md="3" class="pt-0">  
              <BaseSelect
                :label="$t('trans_type')"
                v-model="modelMaster.TRANS_CODE"
                :lstData="dataList.lstTransType"
                item-text="NAME"
                item-value="CODE"                            
              />                                 
            </v-col> 
            <v-col md="3" class="pt-0">  
              <BaseSelect
                :label="$t('slip_type')"
                v-model="modelMaster.SLIP_TYPE"
                :lstData="dataList.lstSlipType"
                item-text="NAME"
                item-value="CODE"                            
              />                                 
            </v-col> 
            <v-col md="6" class="pt-0">
              <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION"  />
            </v-col>           
          </v-row>           
          <v-row align="center" justify="space-between" class="pt-0"> 
            <v-col md="1" class="pt-0" align="left">
               <v-row justify="begin" class="mr-1">                                      
                <BaseButton btn_type="icon" :icon_type="isShowLeft ? 'left' : 'right'" :btn_text="isShowLeft ?  $t('collapse') : $t('expand')" :disabled="isProcessing" @onclick="onShowLeft"/>  
                <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" v-show="false"/>                    
              </v-row>     
            </v-col>  
                  
            <v-col md="2" class="pt-0">
              <BaseInput :label="$t('total_qty')" v-model="modelMaster.TOTAL_QTY" number="0" readonly />                 
            </v-col>

            <v-col md="9" class="pt-0">
              <v-row justify="end" class="mr-1">                                                         
                   <BaseButton icon_type="new" :btn_text="$t('stock')" :disabled="isProcessing" @onclick="onClickButton('btnAddStock')"/>    
                   <BaseButton icon_type="new" :btn_text="$t('free_item')" v-show="false" :disabled="isProcessing" @onclick="onClickButton('btnAddFreeItem')"/>                       
                   <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDeleteDetail')"/>
                   <BaseButton icon_type="undelete" :btn_text="$t('undelete')" :disabled="isProcessing" @onclick="onClickButton('btnUnDeleteDetail')"/>                   
              </v-row> 
            </v-col>
          </v-row>
         
          <v-row align="center" justify="center">
            <v-col md="12" class="pt-0" >
              <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail"                   
                  sel_procedure="LG_SEL_5040075_2_NOCACHE"
                  upd_procedure="LG_UPD_5040075_2"
                  select_mode="MultipleHideBox"
                  :auto_load="false"                  
                  :max_height="limitHeightGrd2"                                         
                  @row-updated="onCheckUpdated"   
                  @setDataSource="onAfterLoad" 
                  @cellDblClick="onCellDbClick"                                        
                  :filter_paras="[modelMaster.PK]"                        
                  :update_paras="[
                    'PK','TLG_ST_OTHERS_M_PK','SEQ','REF_NO','TLG_IT_ITEM_PK','ITEM_CODE','ITEM_BC','ITEM_NAME',
                    'TR_UOM','TR_QTY','UNIT_PRICE','ITEM_AMOUNT','LOT_NO','PO_NO','GRADE','LOC_NAME','DESCRIPTION','TLG_SA_SALEORDER_M_PK','TLG_IN_WHLOC_PK'                              
                  ]"
                :header="[  
                    {dataField: 'PK',caption: 'pk', allowEditing: false, visible: false }, 
                    {dataField: 'TLG_ST_OTHERS_M_PK',caption: 'tlg_st_others_m_pk', allowEditing: false, visible: false }, 
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },                      
                    {dataField: 'REF_NO',caption: this.$t('ref_no'), allowEditing: true }, 
                                                                            
                    {dataField: 'TLG_IT_ITEM_PK',caption: 'item_pk', allowEditing: false, visible: false },
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false  },  
                    {dataField: 'ITEM_BC',caption: this.$t('item_bc'), allowEditing: false, visible: false  },                     
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false  }, 
                    {dataField: 'TR_UOM',caption: this.$t('uom'), allowEditing: false },
                    {dataField: 'TR_QTY',caption: this.$t('qty'), allowEditing: true, formatFloat: 2  },  
                    {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: true, formatFloat: 3  }, 
                    {dataField: 'ITEM_AMOUNT',caption: this.$t('item_amount'), allowEditing: true, formatFloat: 2  },                     
                    
                    {dataField: 'LOT_NO',caption: this.$t('lot_no'), allowEditing: false },
                    {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false },
                    {dataField: 'GRADE',caption: this.$t('grade'), allowEditing: false },                                    
                    {dataField: 'LOC_NAME',caption: this.$t('location'), allowEditing: false},
                    
                       
                    {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },  
                    {dataField: 'TLG_SA_SALEORDER_M_PK',caption: 'tlg_sa_saleorder_m_pk', allowEditing: false, visible: false },                                                                                                   
                    {dataField: 'TLG_IN_WHLOC_PK',caption: 'tlg_in_whloc_pk', allowEditing: false, visible: false },                                                                  
                                                         
                  ]"                        
              />         
            </v-col>
          </v-row>

        </v-card>
      </v-col>
    </v-row>


    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
		<alert-dialog ref="alertDialog"></alert-dialog>
 
    <currentstockdialog ref="refCurrentStockDialog" @callBackData="callBackCurrentStock"></currentstockdialog>
    <freeitemdialog ref="refFreeItemDialog" @callBackData="callBackFreeItem"></freeitemdialog>
    <warehouselocationdialog ref="refWHLoc" @callBackData="callBackLocation"/>
      
    <costcenterdialog ref="refPLCenter"  @returnData="callBackPLCenter"></costcenterdialog>
    <itemlogisticdialog ref="refItemLogisticDialog"  @callBackData="callBackItemLogistic" />
    <pologisticdialog ref="refPOLogisticDialog"  @callBackData="callBackPOLogistic" />


  </v-container>
</template>

<script>
import moment from "moment";
import ConfirmDialog from '@/components/dialog/ConfirmDialog';
import AlertDialog from '@/components/dialog/AlertDialog';
import currentstockdialog from "@/components/dialog/CurrentStockDialog";
import costcenterdialog from '@/components/dialog/CostCenterDialog';
import freeitemdialog from "@/components/dialog/FreeItemDialog";
import warehouselocationdialog from "@/components/dialog/WarehouseLocationDialog";

import itemlogisticdialog from '@/components/dialog/ItemLogisticDialog'
import pologisticdialog from '@/components/dialog/POLogisticDialog'


export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog, 
    currentstockdialog,
    costcenterdialog,
    freeitemdialog,
    warehouselocationdialog,
    itemlogisticdialog,
    pologisticdialog    
  },

  data: () => ({
    reqDialogIsShow: false,
    isPopYN: false,
    cols_right:9,
    cols_left:3,
    isShowLeft:true,
    isShowHideCols: false,

    dialogIsShow: false,

    FROM_HOUR: "", 
    TO_HOUR: "", 
    DAYS: "",

    dataList: { lstCompany: [], lstWHSearch: [], lstWHEntry: [], lstTransType: [], lstSlipType:[] },
    modelSearch : {
      P_WH_PK: "", 
      P_IN_WH_PK: "",
      P_SEARCH_NO: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_EMP_PK: "",
      P_EMP_YN: "Y",
      P_COMPANY_PK: "",
      P_USER_PK: "",
      P_TRANS_CODE:""
    },
    modelMaster: {
      _rowstatus: "",
      PK: "",
      DESCRIPTION: "",  
      SLIP_NO: "",
      SLIP_DATE: "",  
      STATUS: "",    
      TLG_IN_WAREHOUSE_PK: "",
      CHARGER_PK: "",
      CHARGER_NM: "",
      TRANS_CODE: "",  
      REF_NO: "",   
      PL_PK: "",
      PL_NM: "",       
      SLIP_TYPE: "",       
      INPUT_DATE: "",
      INPUT_HOUR: "",
      TCO_COMPANY_PK: "",
      STATUS_CODE: "",
      TOTAL_QTY: "0"
      },

    modelOthers:
    {
      QTY: 0,
      ITEMS: 0,
      CHK_AUTO: 'Y' 
    },
    

    objClick: "",
    isProcessing: false,

    dynamicHeader       : [],
    codeLabel           : "",
    nameLabel           : "",
    dialogTitle         : "",
    procedure           : "", 
    moreParas           : null,
    autoSearch          : false,
    action_dlg          : "",

    cellDblClickgrdDetail: {},
    
  }),
  created() {
    this.onBodyInit();
  },
   watch: {  
     isShowLeft(val)
    {
      if(val)
      {
        this.cols_right = 9;
        this.cols_left = 3;        
      }
      else
      {
        this.cols_right = 12;
        this.cols_left = 0;   
      }       
    },
    
    "modelMaster.INPUT_DATE"(val)
    {     
      if (this._hasValue(this.DAYS))
      {
        this.OnChangeInputDate();
      }      
    },  
    "modelMaster.INPUT_HOUR"(val)
    {     
      if (this._hasValue(this.DAYS))
      {
        this.OnChangeInputDate();
      }  
    },    
    "modelMaster.TRANS_CODE"(val)
    {     
      this.getSlipType(); 
    },  
   },
 
  computed: {   
    
    limitHeightGrd1() { return this.windowHeight * 0.63 },
    limitHeightGrd2() { 
      return this.windowHeight * 0.58 + (45 * (this._hasValue(this.DAYS) ? 0 : 1))
   },
    user() {
      return this.$store.getters["auth/user"];
    }
  },

  methods: {
    //==================================================================================
    async onBodyInit() {
      this.modelSearch.P_EMP_PK = this.user.THR_ABEMP_PK;
      this.modelSearch.P_USER_PK = this.user.PK; 

      this.dataList.lstTransType = [{CODE: 'I130', NAME: this.$t('orther_in')}, {CODE: 'O130', NAME: this.$t('orther_out')}];     
      this.dataList.lstCompany = await this._getCompanyByUser2(this.user.PK);   
     
      let lstCommoncode = await this._getCommonCode2( ['LGIN0310'], this.user.TCO_COMPANY_PK);
    
      let result = lstCommoncode[0];
      this.FROM_HOUR = result[0].VAL1;
      this.TO_HOUR = result[0].VAL2;
      this.DAYS = result[0].NUM1;  

      this.onAddNew_Master();     
    },

    async getOUTWH()
    {
      this.dataList.lstWHSearch = await this._getWarehouseLG("",this.user.PK,"FROM_WH","",this.modelSearch.P_COMPANY_PK);
      this.dataList.lstWHEntry = [...this.dataList.lstWHSearch];
      this.dataList.lstWHSearch.unshift({PK: "", TEXT: ""});       
    },

    async getSlipType()
    {
      this.dataList.lstSlipType = await this._getCommonCodePar('LGIN0204', this.modelMaster.TRANS_CODE );       
    },
   
    onChangeField(obj){
      switch(obj){
        case 'lstCompanySearch':
          this.$refs.grdSearch.Clear();
          this.getOUTWH();
          this.onAddNew_Master();                  
          break;    
      }
    },

    onAfterLoad()
    {
      //this.modelOthers.ITEMS = this.$refs.grdDetail.getDataSource().length;
      this.TotalAmount();
    },

    //==================================================================================

    GetDateTimeCurrent(){
      let date = new Date();
      let hours = date.getHours()<10 ? "0"+date.getHours() : date.getHours();
      let minutes = date.getMinutes()<10 ? "0"+date.getMinutes() : date.getMinutes();
      let HoursMinutes = hours+":"+minutes;      
      return HoursMinutes;
    },
    OnChangeInputDate(){
      this.CalculateVoucherDate();
    },
    CalculateVoucherDate(){
      let numvalue1 = Number(this.DAYS);
      let cha_value1 = this.FROM_HOUR.replace(':','');
      let cha_value2 = this.TO_HOUR.replace(':','');
      let date_day = new Date(this.modelMaster.INPUT_DATE.substr(0,4),this.modelMaster.INPUT_DATE.substr(4,2)-1,this.modelMaster.INPUT_DATE.substr(6,2));
      let date_hours = this.modelMaster.INPUT_HOUR.replace(':','');
      
      if(date_hours>=cha_value1 && date_hours<=cha_value2){
        date_day.setDate(date_day.getDate() + numvalue1);
        this.modelMaster.SLIP_DATE = moment(date_day).format("YYYYMMDD");
      }else{
        this.modelMaster.SLIP_DATE = this.modelMaster.INPUT_DATE ;
      }
    },

    //==================================================================================
    onShowHideCols()
    {
      this.isShowHideCols = !this.isShowHideCols;
      this.$refs.grdDetail.reRender();
    },
    //==================================================================================
    onShowLeft()    
    { 
      this.isShowLeft = !this.isShowLeft;     
    },    
    //==================================================================================
   
    onSaveValidate(){      
      return true;
    },
    //========================================================
    onCellClickGrdSearch(_event){
      this.modelMaster.PK = _event.data.PK;
      this.onUpdMaster("select");
    },

    onCellDbClick(_event) { 
        this.cellDblClickgrdDetail = _event;
        this.multiSelectMode = false;
        switch (_event.column.dataField) {        
          case 'LOC_NAME':
            this.$refs.refWHLoc.dialogIsShow = true;
            this.$refs.refWHLoc.gw_WarehousePK.value = this.modelMaster.TLG_IN_WAREHOUSE_PK;       
            this.objClick = 'POP_WHLOC_IN';
            break;          
         
          case "PO_NO":
              this.objClick = 'EX_PO_NO';
              this.$refs.refPOLogisticDialog.dialogIsShow = true;
            break;  
        }                 
    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      this.objClick = obj;
      switch(obj){
        case 'PL_NM':     
          this.$refs.refPLCenter.companyPK = this.modelSearch.P_COMPANY_PK;
          this.$refs.refPLCenter.dialogIsShow = true;
          break;    
      }
    },

    callBackLogisticCode(obj){
    },
        
    callBackPLCenter(objData){
      if(objData){
        switch(this.objClick){
          case 'PL_NM':
            this.modelMaster.PL_PK = objData.PK;
            this.modelMaster.PL_NM = objData.CODE +" - "+ objData.NAME;
            break;        
        }
      }
    },

    callBackLocation(item){
      if(item){  
        if (this.objClick == 'POP_WHLOC_IN')    
        {
          this.$refs.grdDetail.setCellValue("TLG_IN_WHLOC_PK",item.TLG_IN_WHLOC_PK,this.cellDblClickgrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("LOC_NAME",item.LOC_NAME,this.cellDblClickgrdDetail.data.PK);           
        }
      }
    },
    callBackItemLogistic(item){
      if(item){  
          this.$refs.grdDetail.setCellValue("TLG_IT_ITEM_PK",item.PK,this.cellDblClickgrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("ITEM_CODE",item.ITEM_CODE,this.cellDblClickgrdDetail.data.PK);           
          this.$refs.grdDetail.setCellValue("ITEM_NAME",item.ITEM_NAME,this.cellDblClickgrdDetail.data.PK);           
      }
    },
    callBackPOLogistic(item){
      if(item){  
          this.$refs.grdDetail.setCellValue("TLG_SA_SALEORDER_M_PK",item.PK,this.cellDblClickgrdDetail.data.PK);
          this.$refs.grdDetail.setCellValue("PO_NO",item.PO_NO,this.cellDblClickgrdDetail.data.PK);                     
      }
    },

    onClickButton(obj){
      if (obj != 'btnAgreeCF')
      {
        this.objClick = obj;
      }
      switch(obj){
        case 'btnSearch':
          this.$refs.grdSearch.loadData();
          break;       
        case 'btnAddNewMaster':
          this.onAddNew_Master();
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

        case 'btnSubmit':
          this.submitType = "SUBMIT";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));        
          break;
        case "btnCancel":
          this.submitType = "CANCEL";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break;  
  
        case 'btnAddStock':
          if(this.modelMaster.TLG_IN_WAREHOUSE_PK != ''){
            this.$refs.refCurrentStockDialog.dialogIsShow = true;
            this.$refs.refCurrentStockDialog.gw_Wh.value = this.modelMaster.TLG_IN_WAREHOUSE_PK;
            this.$refs.refCurrentStockDialog.gw_Wh.disabled = true;
            this.$refs.refCurrentStockDialog.gw_StockDate.disabled = true;
            this.$refs.refCurrentStockDialog.dataGrid2 = [];
            this.$refs.refCurrentStockDialog.dataGrid1 = [];
          }else{
            this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t("msg_pls_select_out_warehouse_first"));
          }
          break;                        
        case 'btnAddFreeItem':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          break;
          break;

        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail":
          this.$refs.grdDetail.unDeleteRows();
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
            case "btnDeleteDetail":
              this.$refs.grdDetail.deleteRows();
            break;
            case "btnSubmit":
               this.onProcess("SUBMIT");
            // break; 
            // case "btnCancel":
            //   this.onProcess("CANCEL");
            // break;             
          }
      }
    },

     /*NOTE: */
    async onSubmit(action) {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5040075",
        para: [this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      console.log(row);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
        this.onUpdMaster("select");
      }
    },
      
    onProcess(){
        if(this.objClick === 'btnSubmit')
        {
          this.onSubmit("SUBMIT") 
        }
       
      }, 
    
    //==============
    onAddNew_Master(){    
     
      this.modelMaster.PK = ""; 
      this.modelMaster.DESCRIPTION = ""; 
      this.modelMaster.SLIP_NO =  "***New Voucher***";
      this.modelMaster.SLIP_DATE = this._CurrentDate("");                  
      this.modelMaster.STATUS = "NEW";
      // this.modelMaster.TLG_IN_WAREHOUSE_PK = "";  
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;  
      this.modelMaster.CHARGER_NM = this.user.USER_NAME;
     // this.modelMaster.TRANS_CODE = ""; 
      this.modelMaster.REF_NO = "";        
      this.modelMaster.PL_PK = "";
      this.modelMaster.PL_NM = "";
     
      // this.modelMaster.SLIP_TYPE = "";       
      this.modelMaster.INPUT_DATE = this._CurrentDate("");
      this.modelMaster.INPUT_HOUR = this.GetDateTimeCurrent(); 
      this.modelMaster.TCO_COMPANY_PK = this.modelSearch.P_COMPANY_PK ;
      this.modelMaster.STATUS_CODE = "0";
      this.modelMaster.TOTAL_QTY = "0";      
        try
        {
          this.$refs.grdDetail.Clear();
        }
        catch
        {}
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "LG_SEL_5040075_1_NOCACHE",
        updpro: "LG_UPD_5040075_1",
        para: [this.modelMaster.PK],
        elname: [
          '_rowstatus', 'PK','DESCRIPTION','SLIP_DATE','SLIP_NO','STATUS','TLG_IN_WAREHOUSE_PK','CHARGER_PK','CHARGER_NM',
          'TRANS_CODE','REF_NO','PL_PK','PL_NM','SLIP_TYPE','INPUT_DATE', 'INPUT_HOUR','TCO_COMPANY_PK'
        ],
        data: this.modelMaster,
      };
      let rows = await this._dsoCall(dso, p_action, false);
      if (rows) {
        if (p_action == "delete") {
          this.onAddNew_Master();
          let index_grid_left = this.$refs.grdSearch.getDataSource().map(function (e) {return e.PK;}).indexOf(v_masterPK);
          if (index_grid_left > -1) {
            this.$refs.grdSearch.getDataSource().splice(index_grid_left, 1);
          }
        } else {
          this.modelMaster = { ...rows };
          if(p_action == 'update' || p_action == 'insert'){
            let newPK = this.modelMaster.PK;
            this.$refs.grdDetail.setValueColumnIfNull("TLG_ST_OTHERS_M_PK",newPK);
            this.$refs.grdDetail.saveData();
          }
          else if(p_action == "select")
          {
            this.$refs.grdDetail.loadData();            
          }
        }
      }
    },

    callBackCurrentStock(objData){
      if(objData){
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          insertRow.SEQ = (this.$refs.grdDetail.getDataSource().length+1);
          insertRow.REF_NO = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
         
          insertRow.TR_UOM = item.UOM;
          insertRow.TR_QTY = item.STOCK_QTY;   
         
          insertRow.LOT_NO = item.LOT_NO;          
          insertRow.PO_NO = item.PO_NO;
          insertRow.GRADE = item.GRADE;
          insertRow.LOC_NAME = item.LOC_NAME;
         
          insertRow.DESCRIPTION = "";
          insertRow.TLG_ST_OTHERS_M_PK = this.modelMaster.PK;                  
          insertRow.TLG_IN_WHLOC_PK = item.TLG_IN_WHLOC_PK;
          insertRow.TLG_SA_SALEORDER_M_PK = item.TLG_SA_SALEORDER_M_PK;
                  
          this.$refs.grdDetail.addRowStruct(insertRow);
        });
      }
    },
    
    //===============================
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach((item) => {
            let insertRow = {};
            
            insertRow.PK= this._uniqueID();
            insertRow.SEQ= this.$refs.grdDetail.getDataSource().length + 1;
            insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
            insertRow.ITEM_CODE = item.ITEM_CODE;
            insertRow.ITEM_NAME = item.ITEM_NAME;
           
            insertRow.TR_UOM = item.UOM;
           
            insertRow.TR_QTY = 0;   
                                         
            insertRow.TLG_ST_OTHERS_M_PK = this.modelMaster.PK;       
            this.$refs.grdDetail.addRowStruct(insertRow);
          
        });
      }
    },
   
   
    onCheckUpdated(e, colName) {
      if (!this.isPopYN)
      {
        this.InputProcess(e.data, colName);   
      }      
    },

    InputProcess(item, col){
     let dQuantiy = 0, dAmount = 0;
      if ( col == "TR_QTY" || col == "UNIT_PRICE")
        {   
          dQuantiy =  Number(item.TR_QTY);
          if (dQuantiy < 0)
          {
            this.$refs.alertDialog.showAlert("error", "Error", this.$t("value_must_greater_than_zero"));
            item.TR_QTY = 0;
          }     
          if (this._hasValue(item.UNIT_PRICE))    
          {
            dAmount = Number(item.TR_QTY) * Number(item.UNIT_PRICE) ;                     
          }    
          else{
            dAmount = 0;
          }
              
          item.ITEM_AMOUNT = dAmount; 
          this.TotalAmount();
        }  
        
    },
     //====================================================
    TotalAmount() {
        //---------CALCULATE AMOUNT---------------- 
        let sumQty1 = 0;

        for (let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++) {
            sumQty1 = sumQty1 + Number(this.$refs.grdDetail.getDataSource()[i].TR_QTY);
        }

        this.modelMaster.TOTAL_QTY = sumQty1;
    },

    //====================================================

    /*NOTE: */

    

  }
};
</script>
