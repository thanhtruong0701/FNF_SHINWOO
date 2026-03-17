<template>  
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Picking_List_Entry" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('picking_list_entry') }}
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
                                      <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="modelMaster.STATUS != '3'"  @onclick="onClickButton('btnPrint')" />                                     
                                    </v-row>                                                                                                                                                                   
                                  </v-col>                                                                     
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >                        
                              <v-col md="2" class="pt-0">
                                <v-text-field
                                  v-model="modelMaster.PS_NO"
                                  :label="$t('ps_no')"                   
                                  readonly
                                  dense
                                  hide-details
                                />
                              </v-col>  
                              <v-col md="2"  class="pt-0">
                                <date-picker
                                  :inputValue="modelMaster.PS_DATE"
                                  :label="$t('ps_date')"
                                  @returnValue="modelMaster.PS_DATE = $event"
                                ></date-picker>                          
                              </v-col> 
                              <v-col md="2" class="pt-0">
                               <date-picker
                                    :inputValue="modelMaster.OUT_PLAN_DATE"
                                    :label="$t('out_plan_date')"
                                    @returnValue="modelMaster.OUT_PLAN_DATE = $event"
                                    :defaultType="''"
                                    placeholder=" "                                    
                                  ></date-picker>
                              </v-col>  
                              <v-col md="6"  class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.DESCRIPTION"
                                    :label="$t('remark')"                   
                                    clearable
                                    dense
                                    hide-details
                                  />                               
                              </v-col>                           
                            </v-row>
                            <v-row class="pt-0"  align="center" justify="space-between" >                                          
                              <v-col md="8"  class="pt-0">
                                                    
                              </v-col> 
                              <v-col md="4" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">                                                                                                                                                                                   
                                   <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteDetail1')"/>                                                                        
                                </v-row>                                                                                                        
                              </v-col>                                                                                        
                            </v-row>                                             
                        </v-col>
                      </v-row>              
                      <v-row align="center" justify="space-between" class="px-0 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGirdView
                            column-resizing-mode="widget"
                            ref="grdDetail"                   
                            sel_procedure="CW_SEL_CS40041_POP01_2_NOCACHE"
                            upd_procedure="CW_UPD_CS40041_POP01_2"
                            select_mode="MultipleHideBox"
                            @setDataSource="onAfterLoad(1)"
                            @cellClick="onCellCickGrdDetail01" 
                            :auto_load="false"
                            :max_height="limitHeight * 0.25 "
                          
                            :filter_paras="[
                                  this.modelMaster.PK                        
                              ]"                   
                            :update_paras="[ 
                              'PK',                             
                              'TLG_DO_PS_M_PK',                  
                              ]"
                          :header="[  
                              {dataField: 'SEQ',              caption: this.$t('seq') ,        allowEditing: false },  
                              {dataField: 'DO_NO',            caption: this.$t('do_no') ,        allowEditing: false },  
                              {dataField: 'RO_NO',            caption: this.$t('ro_no') ,        allowEditing: false },  
                              {dataField: 'DI_NO',            caption: this.$t('di_no') ,        allowEditing: false },  
                              {dataField: 'DI_DATE',          caption: this.$t('di_date') ,        allowEditing: false ,     dataType:'date'},  
                              {dataField: 'PARTNER_NAME',       caption: this.$t('consignor') ,        allowEditing: false },                                                           
                              {dataField: 'ITEM_CODE',        caption: this.$t('item_code'),   allowEditing: false },  
                              {dataField: 'ITEM_NAME',        caption: this.$t('item_name'),   allowEditing: false },  
                              {dataField: 'UOM',              caption: this.$t('unit'),        allowEditing: true },
                              {dataField: 'WEIGHT_UNIT',      caption: this.$t('w_count'),     allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                              {dataField: 'QTY',              caption: this.$t('count'),       allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                              {dataField: 'TOTAL_WEIGHT',     caption: this.$t('qty'),         allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }, 
                              {dataField: 'P_SIZE',           caption: this.$t('size'),        allowEditing: false },                                              
                              {dataField: 'LOT_NO',           caption: this.$t('serial_no_lot_no'), allowEditing: false },      
                              {dataField: 'EXPIRE_DATE',      caption: this.$t('expire_date'), allowEditing: false,     dataType:'date' },                                          
                              {dataField: 'MANU_DATE',        caption: this.$t('manu_date'), allowEditing: false,     dataType:'date' },      
                              {dataField: 'DESCRIPTION',      caption: this.$t('remark')       , allowEditing: false  }                                                                                                                                
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                      <v-row class="pt-0"  align="center" justify="space-between" >                                                                   
                       
                        <v-col md="12" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">   
                                      <BaseButton icon_type="add_new" :btn_text="$t('get_item')" :disabled="modelMaster.STATUS=='3'" @onclick="onClickButton('btnAddNewDetail1')" />
                                      <BaseButton icon_type="search" :btn_text="$t('search_all_detail')" :disabled="isProcessing" @onclick="onClickButton('btnSearchAll')"/>
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnSaveDetail2')"/>                                                                                                                                            
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnDeleteDetail2')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="modelMaster.STATUS=='3'"  @onclick="onClickButton('btnUnDeleteDetail2')"/>
                                </v-row>                                                                                                        
                        </v-col>                                                                                        
                      </v-row>         
                      <v-row align="center" justify="space-between" class="px-0 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGirdView
                            column-resizing-mode="widget"
                            ref="grdDetail02"                   
                            sel_procedure="CW_SEL_CS40041_POP01_3_NOCACHE"
                            upd_procedure="CW_UPD_CS40041_POP01_3"
                            select_mode="MultipleHideBox"
                             @setDataSource="onAfterLoad(2)"                             
                            :auto_load="false"
                            :max_height="limitHeight*0.35"
                          
                            :filter_paras="[
                                  this.grdDtl01Key, 
                                  this.modelMaster.PK, 
                                  this.searchAll                          
                              ]"                   
                            :update_paras="[ 
                              'PK','TLG_DO_DI_M_PK','TLG_IT_ITEM_PK','WEIGHT_UNIT','TOTAL_WEIGHT','QTY','P_SIZE','LOT_NO','EXPIRE_DATE',
                              'MANU_DATE','DESCRIPTION', 'TLG_RO_M_PK','TLG_RO_D_PK', 'RO_NO','UOM','PALLET_NO','TLG_WMS_LOCATION_PK','TLG_IN_STORAGE_PK',
                              'DOD_SEQ','TLG_DO_M_HIS_PK','TLG_DO_M_PK','DO_NO','TLG_DO_PS_D_PK','TLG_DO_PS_M_PK','TLG_DO_DI_DD_PK','TLG_DO_DI_D_PK'        
                              ]"
                          :header="[ 
                              {dataField: 'SEQ',              caption: this.$t('seq') ,        allowEditing: false },  
                              {dataField: 'DO_NO',            caption: this.$t('do_no') ,        allowEditing: false },  
                              {dataField: 'RO_NO',            caption: this.$t('ro_no') ,        allowEditing: false },  
                              {dataField: 'DI_NO',            caption: this.$t('di_no') ,        allowEditing: false },  
                              {dataField: 'DI_DATE',          caption: this.$t('di_date') ,        allowEditing: false ,     dataType:'date'},                               
                              {dataField: 'PARTNER_NAME',       caption: this.$t('consignor') ,        allowEditing: false },                               
                              {dataField: 'STRG_NAME',        caption: this.$t('strg_name'),   allowEditing: false },
                              {dataField: 'LOCATION_ID',      caption: this.$t('location'),   allowEditing: false },                                                                  
                              {dataField: 'ITEM_CODE',        caption: this.$t('item_code'),   allowEditing: false },  
                              {dataField: 'ITEM_NAME',        caption: this.$t('item_name'),   allowEditing: false },  
                              {dataField: 'UOM',              caption: this.$t('unit'),        allowEditing: true },
                              {dataField: 'WEIGHT_UNIT',      caption: this.$t('w_count'),     allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                              {dataField: 'QTY',              caption: this.$t('count'),       allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                              {dataField: 'TOTAL_WEIGHT',     caption: this.$t('qty'),         allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }, 
                              {dataField: 'P_SIZE',           caption: this.$t('size'),        allowEditing: false },                                              
                              {dataField: 'LOT_NO',           caption: this.$t('serial_no_lot_no'), allowEditing: false },      
                              {dataField: 'EXPIRE_DATE',      caption: this.$t('expire_date'), allowEditing: false,     dataType:'date' },                                          
                              {dataField: 'MANU_DATE',        caption: this.$t('manu_date'), allowEditing: false,     dataType:'date' },      
                              {dataField: 'DESCRIPTION',      caption: this.$t('remark')       , allowEditing: false  }                                                        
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
          <d-i-dialog ref="refDIDialog"  @callBackData="callBackDI" />
     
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
import DIDialog from '@/pages/CS/40/CS40041_POP02';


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
    DIDialog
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
      selectList:[],
      selectedDatas:[]
    },

    isRefresh: 0,
    isBegin: 0,
    isReloadDetail1: 0,

    modelMaster:{
      _rowstatus: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      PS_NO: "",
      PS_DATE:"",
      SLIP_STATUS: "",    
      OUT_PLAN_DATE: "",
      DESCRIPTION: "",    
      STATUS: ""

    }, 
    objClick: "",    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_UOM([this.user.TCO_COMPANY_PK]);
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    // this.LG_LST_CS40041(["ITEMGROUP", "", this.user.PK]);
    //this.getListCodes();
    //this.CW_SEL_CS40041_1([this._CurrentDate()]);
  },


  watch: {
   dialogIsShow(val)
   {
     if (val)
     {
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
       this.$emit("callBackData", this.isRefresh);
     }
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
      return this.windowHeight;
    },
    cwCommonParam() {
        return {...this.$store.getters["auth/cwCommonParam"]}
      }
  },
  methods: {

   
    onAddNew_Master() {        
      this.modelMaster.PK ="";
      this.modelMaster.PS_NO ="***New PS_NO***";
      this.modelMaster.PS_DATE =this._CurrentDate("-");
      this.modelMaster.SLIP_STATUS="NEW";
      this.modelMaster.OUT_PLAN_DATE = null;            
      this.modelMaster.DESCRIPTION ="";
      this.modelMaster.STATUS ="0";   
      try{
        this.$refs.grdDetail.Clear();    
        this.$refs.grdDetail02.Clear();                     
      }
      catch
      {
      }
      
    },

    async onUpdMaster(p_action) {
    
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS40041_POP01_1_NOCACHE ",
        updpro: "CW_UPD_CS40041_POP01_1 ",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "PS_NO",
          "PS_DATE",               
          "OUT_PLAN_DATE",         
          "DESCRIPTION",
          "SLIP_STATUS"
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
              if (!this._hasValue(this.$refs.grdDetail02.getDataSource()[i].TLG_DO_PS_M_PK))
              {
                this.$refs.grdDetail02.getDataSource()[i].TLG_DO_PS_M_PK = this.modelMaster.PK ;
              }   
            }
            this.isReloadDetail1 = 1;
            this.$refs.grdDetail02.saveData(); 
          }
          else if(p_action == "select")
          {           
            //this.$refs.grdDetail.loadData();
            this.onSearchGridDetail(); 
                      
          }
        }
      }
    },

    /* ---------------------*/
    onSearchGridDetail()
     {
        this.$refs.grdDetail.loadData();   
        this.$refs.grdDetail02.loadData();        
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
        
        break;
        case 'COSIGNOR_PIC':
          
        break;
      }  
       
    },

    
    callBackDI(objData) {
      if (objData) {
        objData.forEach(item => {
                      let insertRow = {};
                      insertRow.SEQ                 = this.$refs.grdDetail02.getDataSource().length + 1;
                      insertRow.PK                  = this._uniqueID(); 
                      insertRow.TLG_DO_DI_M_PK      = item.TLG_DO_DI_M_PK     ;
                      insertRow.TLG_IT_ITEM_PK      = item.TLG_IT_ITEM_PK     ;
                      insertRow.WEIGHT_UNIT         = item.WEIGHT_UNIT        ;
                      insertRow.TOTAL_WEIGHT        = item.TOTAL_WEIGHT       ;
                      insertRow.QTY                 = item.QTY                ;
                      insertRow.P_SIZE              = item.P_SIZE             ;
                      insertRow.LOT_NO              = item.LOT_NO             ;
                      insertRow.EXPIRE_DATE         = item.EXPIRE_DATE        ;
                      insertRow.MANU_DATE           = item.MANU_DATE          ;
                      insertRow.DESCRIPTION         = item.DESCRIPTION        ;                    
                      insertRow.RO_NO               = item.RO_NO              ;
                      insertRow.UOM                 = item.UOM                ;
                      insertRow.PALLET_NO           = item.PALLET_NO          ;                    
                      insertRow.DO_NO               = item.DO_NO              ;
                      insertRow.TLG_DO_PS_M_PK      = this.modelMaster.PK     ;
                      insertRow.TLG_DO_DI_DD_PK     = item.PK    ;
                      insertRow.TLG_DO_DI_D_PK      = item.TLG_DO_DI_D_PK     ;  
                      insertRow.DI_NO               = item.DI_NO            	;
                      insertRow.DI_DATE             = item.DI_DATE            ;
                      insertRow.TRUCT_CONTAINER_NO  = item.TRUCT_CONTAINER_NO ;                        
                      insertRow.LOCATION_ID         = item.LOCATION_ID        ;  
                      insertRow.LOCATION_NAME       = item.LOCATION_NAME      ;  
                      insertRow.STRG_ID             = item.STRG_ID            ;  
                      insertRow.STRG_NAME           = item.STRG_NAME          ;  
                      insertRow.ITEM_CODE           = item.ITEM_CODE          ;  
                      insertRow.ITEM_NAME           = item.ITEM_NAME          ;  
                      insertRow.PARTNER_NAME        = item.PARTNER_NAME          ;  
                      
                      this.$refs.grdDetail02.addRowStruct(insertRow); 
        });
        this.objClick = "btnSaveMaster";
        this.onClickButton('btnAgreeCF');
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
        else
        {
          this.grdDtl01Key = "";
          this.searchAll = 1;
          this.$refs.grdDetail02.loadData();
        }    
                 
      }
      if (id == 2 && this.isReloadDetail1 == 1)
      {
        
        this.isReloadDetail1 = 0;
        this.$refs.grdDetail.loadData();
      }

    },


    onShowPop(obj){

      this.objClick = obj;
      switch(obj){    
        case 'DIDialog':          
          this.$refs.refDIDialog.dataList.lstCompany1 =  [...this.dataList.lstCompany1];
          this.$refs.refDIDialog.dataList.lstBizCenter1 =  [...this.dataList.lstBizCenter1];
          this.$refs.refDIDialog.modelSearch.P_TCO_COMPANY_PK =  this.modelMaster.TCO_COMPANY_PK;
          this.$refs.refDIDialog.modelSearch.P_TCO_BUSPLACE_PK =  this.modelMaster.TCO_BUSPLACE_PK;
          if (this.isBegin == 0)
          {
            this.$refs.refDIDialog.dataList.lstPartnerType01 =  [...this.dataList.lstPartnerType01];
            this.$refs.refDIDialog.dataList.lstOrigin01 =  [...this.dataList.lstOrigin01];
            this.$refs.refDIDialog.dataList.lstIncomeType01 =  [...this.dataList.lstIncomeType01];
            this.$refs.refDIDialog.dataList.lstIncomeStatus01 =  [...this.dataList.lstIncomeStatus01]; 
            this.$refs.refDIDialog.dataList.lstStorageStatus01 =  [...this.dataList.lstStorageStatus01];

            this.$refs.refDIDialog.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refDIDialog.dataList.lstOrigin01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refDIDialog.dataList.lstIncomeType01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refDIDialog.dataList.lstIncomeStatus01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refDIDialog.dataList.lstStorageStatus01.unshift({ CODE: "", NAME: "All" });

            this.isBegin = 1; 
          }
          
          this.$refs.refDIDialog.dialogIsShow = true;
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
            
        case "btnAddNewDetail1": 
            this.onShowPop('DIDialog');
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
        case "btnSubmit":
          this.objClick = "btnSubmit";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_confirm"));
          break; 
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          break;    
        case "btnPrint":                          
           this.onReport(this.modelMaster.PK);           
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
        updpro: "CW_PRO_CS40041_POP01_2",
        para: [this.modelMaster.TLG_DO_DI_M_PK, this.modelMaster.PS_DATE ],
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
        updpro: "CW_PRO_CS40041_POP01_1",
        para: [action,this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {      
        this.isRefresh = 1;
        this.searchAll = 1;
        this.showNotification("success","Information",this.$t("success"));        
        this.onUpdMaster("select");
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
      // let lstCommoncode = await this._getCommonCode2( ['CODC0010','CODC0010','CS0002','CS0001' ],  this.user.TCO_COMPANY_PK  );
      // this.dataList.lstPartnerType01 = lstCommoncode[0];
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
    /*NOTE: */

     async onReport(PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/40/rpt_CS40041_01.xlsx"; 
            report_name = "rpt_CS40041_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:K3", proc: "CW_RPT_BUSPLACE_INFO", params: [this.modelMaster.TCO_BUSPLACE_PK],imageColumns: ["COM_PIC"]   },//header
                  { range: "A5:K14", proc: "CW_RPT_CS40041_01_1", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 9, proc: "CW_RPT_CS40041_01_2", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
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
