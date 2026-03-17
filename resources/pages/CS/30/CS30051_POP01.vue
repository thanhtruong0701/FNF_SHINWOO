<template>  
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Receiving Order" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('measure_weight_result') }}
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
                                      <BaseButton icon_type="approve" :btn_text="$t('confirm')" :disabled="modelMaster.MEASURE_STATUS=='COMPLETE' || !_hasValue(modelMaster.PK)"  @onclick="onClickButton('btnSubmit')"/>
                                      <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="modelMaster.MEASURE_STATUS!='COMPLETE'"  @onclick="onClickButton('btnCancel')"/>                                        
                                      <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onClickButton('btnPrint')" />
                                      <BaseButton icon_type="attach" :btn_text="$t('attach files')" :disabled="isProcessing" @onclick="onClickButton('btnAttach')"  />
                                    </v-row>                                                                                                                                                                   
                                  </v-col>                                                                     
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >                        
                              <v-col md="2" class="pt-0">
                                <v-text-field
                                  v-model="modelMaster.MEASURE_NO"
                                  :label="$t('measure_no')"                   
                                  readonly
                                  dense
                                  hide-details
                                />
                              </v-col>  
                              <v-col md="2"  class="pt-0">
                                <date-picker
                                  :inputValue="modelMaster.MEASURE_DATE"
                                  :label="$t('measure_date')"
                                  @returnValue="modelMaster.MEASURE_DATE = $event"
                                  placeholder=" "
                                ></date-picker>                          
                              </v-col> 
                              <v-col md="1"  class="pt-0">
                                <v-text-field
                                  v-model="modelMaster.MEASURE_TIME"
                                  :label="$t('time')"   
                                  readonly                                                  
                                  dense
                                  hide-details
                                />                                                                                       
                              </v-col> 
                            
                              <v-col md="2" class="pt-0">
                                <v-select                
                                  :label="$t('measure_status')"
                                  v-model="modelMaster.MEASURE_STATUS"                   
                                  item-value="CODE"
                                  item-text="NAME"
                                  :items="dataList.lstIncomeStatus01"  
                                  readonly             
                                  dense
                                  hide-details
                                />
                              </v-col>
                              <v-col md="2"  class="pt-0">
                                <date-picker
                                  :inputValue="modelMaster.RESULT_COMPLETE_DT"
                                  :label="$t('result_complete_date')"
                                  @returnValue="modelMaster.RESULT_COMPLETE_DT = $event"
                                  placeholder=" "
                                ></date-picker>                          
                              </v-col> 
                              <v-col md="1"  class="pt-0">
                                <v-text-field
                                  v-model="modelMaster.RESULT_COMPLETE_TIME"
                                  :label="$t('time')" 
                                  placeholder=" "                  
                                  readonly
                                  dense
                                  hide-details
                                />                                                                                              
                              </v-col>                                                                         
                              <v-col md="2" class="pt-0">                        
                              </v-col>                                      
                            </v-row> 
                            <v-row class="pt-0" align="center" justify="space-between" >
                                <v-col md="2" class="pt-0">
                                 <date-picker
                                  :inputValue="modelMaster.RO_DATE"
                                  :label="$t('ro_date')"
                                  @returnValue="modelMaster.RO_DATE = $event"
                                  placeholder=" "
                                  readonly
                                ></date-picker>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <date-picker
                                    :inputValue="modelMaster.INCOME_PLAN_DATE"
                                    :label="$t('incoming_plan_date')"
                                    @returnValue="modelMaster.INCOME_PLAN_DATE = $event"
                                    placeholder=" "
                                    readonly
                                  ></date-picker>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.RO_NO"
                                    :label="$t('ro_no')"    
                                    readonly               
                                    dense
                                    hide-details
                                  >                                     
                                  </v-text-field>
                                </v-col>  
                                <v-col md="2"  class="pt-0">
                                   <v-text-field
                                    v-model="modelMaster.BL_NO"
                                    :label="$t('bl_no')"    
                                    readonly               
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
                                    readonly          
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
                                    readonly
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
                                    readonly            
                                    dense                                    
                                    hide-details

                                  />
                                </v-col> 
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.TRUCK_NO"
                                    :label="$t('truck_container_no')"   
                                    readonly                
                                    dense
                                    hide-details
                                  />
                                </v-col>  
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    :label="$t('consigor_pic')"
                                    v-model="modelMaster.CONSIG_PIC_NAME"                                                                 
                                    readonly
                                    dense
                                    hide-details
                                  >
                                  </v-text-field>
                                </v-col>                                 
                                <v-col md="2" class="pt-0">
                                  <v-text-field
                                    v-model="modelMaster.CONTACT_NO"
                                    :label="$t('contact_no')"   
                                    readonly                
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
                                    readonly                                                   
                                    dense
                                    hide-details
                                  />                            
                              </v-col>  
                              <v-col md="4"  class="pt-0">
                                 <v-text-field
                                    v-model="modelMaster.DESCRIPTION"
                                    :label="$t('remark')"                   
                                    readonly
                                    dense
                                    hide-details
                                  />                              
                              </v-col>                            
                              <v-col md="2" class="pt-0">
                                <v-select                
                                  :label="$t('incoming_type')"
                                  v-model="modelMaster.INCOME_TYPE"                   
                                  item-value="CODE"
                                  item-text="NAME"
                                  :items="dataList.lstIncomeType01"
                                  readonly          
                                  dense                                  
                                  hide-details
                                />
                              </v-col>    
                              <v-col md="2" class="pt-0">
                                <v-select                
                                  :label="$t('incoming_status')"
                                  v-model="modelMaster.INCOME_STATUS"                   
                                  item-value="CODE"
                                  item-text="NAME"
                                  :items="dataList.lstIncomeStatus01"  
                                  readonly             
                                  dense
                                  hide-details
                                />
                              </v-col>                                                                                               
                            </v-row>  
                                                                
                        </v-col>
                      </v-row>              
                      <v-row align="center" justify="space-between" class="px-2 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail01"                   
                            sel_procedure="CW_SEL_CS30051_POP01_2"
                            upd_procedure=""
                            select_mode="MultipleHideBox"
                             @cellClick="onCellCickGrdDetail01" 
                            :auto_load="false"
                            :max_height="limitHeight/3"
                          
                            :filter_paras="[
                                  this.modelMaster.PK                                                            
                              ]"                   
                            :update_paras="[                                                  
                              ]"
                          :header="[  
                            {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                            {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false,
                              lookup: { dataSource: this.dataList.lstUOM01, displayExpr:'NAME', valueExpr: 'CODE' } 
                            },
                            {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                            {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'P_SIZE',caption: this.$t('size'), allowEditing: false },                                              
                            {dataField: 'LOT_NO',caption: this.$t('serial_no_lot_no'), allowEditing: false },      
                            {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: false,     dataType:'date' },                                          
                            {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: false,     dataType:'date' },                                          
                            {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: false},                                          
                                                            
                          ]"                        
                          />
                        </v-col>
                      </v-row>
                      <v-row class="pt-0"  align="center" justify="space-between" >                                                                   
                        <v-col md="1"  class="pt-0">
                            <number-control :outlined="false" :disabled="true" :inputValue="modelShow.P_COUNT" @returnValue="modelShow.P_COUNT = $event" :label="$t('total_count')" :precision="0"></number-control>                                    
                        </v-col>  
                        <v-col md="1"  class="pt-0">
                            <number-control :outlined="false" :disabled="true" :inputValue="modelShow.RO_QTY" @returnValue="modelShow.RO_QTY = $event" :label="$t('total_ro_qty')" :precision="0"></number-control>                                    
                        </v-col> 
                        <v-col md="1"  class="pt-0">
                            <number-control :outlined="false" :disabled="true" :inputValue="modelShow.MEASURE_QTY" @returnValue="modelShow.MEASURE_QTY = $event" :label="$t('total_mw_qty')" :precision="0"></number-control>                                    
                        </v-col> 
                        <v-col md="1"  class="pt-0">
                            <number-control :outlined="false" :disabled="true" :inputValue="modelShow.GAP" @returnValue="modelShow.GAP = $event" :label="$t('total_gap')" :precision="0"></number-control>                                    
                        </v-col>      
                        <v-col md="8" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">   
                                      <BaseButton icon_type="search" :btn_text="$t('search_all_detail')" :disabled="isProcessing" @onclick="onClickButton('btnSearchAll')"/>
                                      <BaseButton icon_type="add_new" :btn_text="$t('add_all_detail')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewAll')"/> 
                                      <BaseButton icon_type="add_new" :btn_text="$t('add_new_one_detail')" :disabled="isProcessing" @onclick="onClickButton('btnAddNewDetail')"/>  
                                      <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing"  @onclick="onClickButton('btnSaveDetail')"/>                                                                                                                                            
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false"  @onclick="onClickButton('btnDeleteDetail')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="false"  @onclick="onClickButton('btnUnDeleteDetail')"/>
                                </v-row>                                                                                                        
                        </v-col>                                                                                        
                      </v-row>         
                      <v-row align="center" justify="space-between" class="px-2 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail02"                   
                            sel_procedure="CW_SEL_CS30051_POP01_3"
                            upd_procedure="CW_UPD_CS30051_POP01_3"
                            select_mode="MultipleHideBox"
                             @setDataSource="onAfterLoad"                             
                            :auto_load="false"
                            :max_height="limitHeight*2/3"
                          
                            :filter_paras="[
                                  this.grdDtl01Key, 
                                  this.modelMaster.PK, 
                                  this.searchAll                          
                              ]"                   
                            :update_paras="[ 
                              'PK',
                              'SEQ',
                              'CATEROGY',
                              'ITEM_CODE',
                              'ITEM_NAME',
                              'UOM',
                              'W_COUNT',
                              'P_COUNT',
                              'RO_QTY',
                              'MEASURE_QTY',
                              'GAP',
                              'DESCRIPTION',
                              'TLG_RO_MEASURE_M_PK',
                              'TLG_RO_MEASURE_D_PK',
                              'TLG_IT_ITEM_PK'                  
                              ]"
                          :header="[  
                            {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                            {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('unit'), allowEditing: false,
                              lookup: { dataSource: this.dataList.lstUOM01, displayExpr:'NAME', valueExpr: 'CODE' } 
                            },
                            {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                            {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'RO_QTY',caption: this.$t('ro_qty(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'MEASURE_QTY',caption: this.$t('measure_weight_qty(kg)'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM3 },   
                            {dataField: 'GAP',caption: this.$t('gap(kg)'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true}
                                                            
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
  </v-container>
  
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import NumberControl from '@/components/control/NumberControl.vue';



export default {
  layout: "default",
  middleware: "user",

  components: {
    'number-control': NumberControl,
    "date-picker": DatePicker,
    'date-control': DateControlPicker, 
    ConfirmDialog,
    AlertDialog,
  },
  data: () => ({
    dialogIsShow:false,
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
      lstIncomeStatus01: [],
      lstIncomeType01: [],
      lstSettleOption01: [],
      lstUOM01: [],
      selectList:[],
      selectedDatas:[]
    },


    isRefresh: 0,
    isBegin: 0,
    grdDtl01Key: "",
    isAddNewDetail: 0,
    searchAll: 1,
    modelShow:{
      P_COUNT: 0,
      RO_QTY: 0,
      MEASURE_QTY: 0,
      GAP: 0
    },
    modelMaster:{
      _rowstatus: "",
      PK: "",
      TCO_COMPANY_PK: "",
      TCO_BUSPLACE_PK: "",
      MEASURE_NO: "",
      MEASURE_DATE: "",
      MEASURE_TIME: "",
      MEASURE_STATUS: "",
      SLIP_STATUS: "",
      RO_DATE: "",
      INCOME_PLAN_DATE: "",
      RO_NO: "",
      BL_NO: "",
      PARTNER_NAME: "",
      PARTNER_TYPE: "",
      ORIGIN: "",
      ADDRESS: "",
      TRUCK_NO: "",
      CARTON_QTY: "",
      DESCRIPTION: "",
      CONSIG_PIC_NAME: "",
      INCOME_STATUS: "",
      INCOME_TYPE: "",
      CONTACT_NO: "",
      TLG_RO_M_PK: "",      
      STATUS: ""
    },
    
    objClick: "",    
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_UOM([this.user.TCO_COMPANY_PK]);
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    // this.LG_LST_CS30051(["ITEMGROUP", "", this.user.PK]);
    //this.getListCodes();
    //this.CW_SEL_CS30051_1([this._CurrentDate()]);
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
       this.$refs.grdDetail01.Clear();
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
      return this.windowHeight - 450;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {

   
    onAddNew_Master() {        
      this.modelMaster.PK ="";
      this.modelMaster.MEASURE_NO ="***New MEASURE_NO***";
      this.modelMaster.MEASURE_DATE =this._CurrentDate("-");
      this.modelMaster.MEASURE_TIME ="";
      this.modelMaster.MEASURE_STATUS="";
      this.modelMaster.RO_DATE = null;
      this.modelMaster.INCOME_PLAN_DATE = null;
      this.modelMaster.RO_NO ="";
      this.modelMaster.BL_NO ="";
      this.modelMaster.PARTNER_NAME ="";
      this.modelMaster.PARTNER_TYPE ="";
      this.modelMaster.ORIGIN ="";
      this.modelMaster.ADDRESS ="";
      this.modelMaster.TRUCK_NO ="";
      this.modelMaster.CARTON_QTY =0;
      this.modelMaster.DESCRIPTION ="";
      this.modelMaster.CONSIG_PIC_NAME ="";
      this.modelMaster.INCOME_STATUS ="";      
      this.modelMaster.INCOME_TYPE ="";
      this.modelMaster.CONTACT_NO ="";
      this.modelMaster.TLG_RO_M_PK =""; 
      this.modelMaster.SLIP_STATUS="";
      this.modelMaster.STATUS ="0";   
      try{
        this.$refs.grdDetail01.Clear();                     
      }
      catch
      {

      }
      
    },

    async onUpdMaster(p_action) {
      let v_masterPK = this.modelMaster.PK;
      this.modelMaster._rowstatus = p_action.toString().toUpperCase();
      const dso = {
        type: "control",
        selpro: "CW_SEL_CS30051_POP01_1 ",
        updpro: "CW_UPD_CS30051_POP01_1 ",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_BUSPLACE_PK",
          "MEASURE_NO",
          "MEASURE_DATE",
          "MEASURE_TIME",
          "MEASURE_STATUS",
          "SLIP_STATUS",
          "RO_DATE",
          "INCOME_PLAN_DATE",
          "RO_NO",
          "BL_NO",
          "PARTNER_NAME",
          "PARTNER_TYPE",
          "ORIGIN",
          "ADDRESS",
          "TRUCK_NO",
          "CARTON_QTY",
          "DESCRIPTION",
          "CONSIG_PIC_NAME",
          "INCOME_STATUS",
          "INCOME_TYPE",
          "CONTACT_NO",
          "TLG_RO_M_PK"          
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
            for(let i = 0; i < this.$refs.grdDetail01.getDataSource().length; i++){
              if (!this._hasValue(this.$refs.grdDetail01.getDataSource()[i].TLG_RO_MEASURE_M_PK))
              {
                this.$refs.grdDetail01.getDataSource()[i].TLG_RO_MEASURE_M_PK = this.modelMaster.PK ;
              }   
            }
            this.onSaveGridDetail();
          }
          else if(p_action == "select")
          {           
            //this.$refs.grdDetail01.loadData();
            this.onSearchGridDetail(); 
            this.$refs.grdDetail02.loadData();
          }
        }
      }
    },

    /* ---------------------*/
    onSearchGridDetail()
     {
        this.$refs.grdDetail01.loadData();           
     },
    /* ---------------------*/
    onSaveGridDetail() {       
      this.$refs.grdDetail01.saveData()
    },
    /* ---------------------*/
    onDeleteGridDetail() {
       this.$refs.grdDetail01.deleteRows()
    },
    onUnDeleteGridDetail() {
       this.$refs.grdDetail01.unDeleteRows()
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
   
    onAddNewDetail() {
      if (!this._hasValue(this.grdDtl01Key) && this.$refs.grdDetail01.getSelectRowsData().length == 0 )
      {
        this.showNotification("warning", this.$t("pls_choose_one_detail_first"), "");
        return;               
      }
      let selectRow =  this.$refs.grdDetail01.getSelectRowsData()[0];         
     
      let insertRow = {};                     
      insertRow.PK = this._uniqueID();
      insertRow.SEQ = this.$refs.grdDetail02.getDataSource().length + 1; 
      insertRow.CATEROGY = selectRow.CATEROGY;
      insertRow.ITEM_CODE = selectRow.ITEM_CODE;
      insertRow.ITEM_NAME = selectRow.ITEM_NAME;
      insertRow.UOM = selectRow.UOM;
      insertRow.W_COUNT = selectRow.W_COUNT;
      insertRow.P_COUNT = 1;
      insertRow.RO_QTY = selectRow.W_COUNT;
      insertRow.MEASURE_QTY = selectRow.W_COUNT;
      insertRow.GAP = 0;
      insertRow.DESCRIPTION = "";
      insertRow.TLG_RO_MEASURE_M_PK = selectRow.TLG_RO_MEASURE_M_PK;
      insertRow.TLG_RO_MEASURE_D_PK = selectRow.PK;
      insertRow.TLG_IT_ITEM_PK = selectRow.TLG_IT_ITEM_PK;
      this.$refs.grdDetail02.addRowStruct(insertRow); 

      this.isAddNewDetail = 1;
    },
    onAddNewAll() {
      if (!this._hasValue(this.grdDtl01Key) && this.$refs.grdDetail01.getSelectRowsData().length == 0 )
      {
        this.showNotification("warning", this.$t("pls_choose_one_detail_first"), "");
        return;               
      }
      let selectRow =  this.$refs.grdDetail01.getSelectRowsData()[0];         
      for (let i = 1; i <= selectRow.P_COUNT; i++ )
      {
        let insertRow = {};                     
        insertRow.PK = this._uniqueID();
        insertRow.SEQ = this.$refs.grdDetail02.getDataSource().length + 1; 
        insertRow.CATEROGY = selectRow.CATEROGY;
        insertRow.ITEM_CODE = selectRow.ITEM_CODE;
        insertRow.ITEM_NAME = selectRow.ITEM_NAME;
        insertRow.UOM = selectRow.UOM;
        insertRow.W_COUNT = selectRow.W_COUNT;
        insertRow.P_COUNT = 1;
        insertRow.RO_QTY = selectRow.W_COUNT;
        insertRow.MEASURE_QTY = selectRow.W_COUNT;
        insertRow.GAP = 0;
        insertRow.DESCRIPTION = "";
        insertRow.TLG_RO_MEASURE_M_PK = selectRow.TLG_RO_MEASURE_M_PK;
        insertRow.TLG_RO_MEASURE_D_PK = selectRow.PK;
        insertRow.TLG_IT_ITEM_PK = selectRow.TLG_IT_ITEM_PK;
        this.$refs.grdDetail02.addRowStruct(insertRow); 
      }
      this.isAddNewDetail = 1;
    },

    onAfterLoad()
    {   
      this.searchAll = 0; 
      this.onCalTotal();
         
    },
    onCalTotal()
    {
      let p_count = 0;
      let ro_qty = 0;
      let mw_qty = 0;
      let gap_qty = 0;
      for(let i = 0; i < this.$refs.grdDetail02.getDataSource().length; i++){
          p_count += this.$refs.grdDetail02.getDataSource()[i].P_COUNT;
          ro_qty += this.$refs.grdDetail02.getDataSource()[i].RO_QTY;
          mw_qty += this.$refs.grdDetail02.getDataSource()[i].MEASURE_QTY;
          gap_qty += this.$refs.grdDetail02.getDataSource()[i].GAP;
        }  
      this.modelShow.P_COUNT = p_count;
      this.modelShow.RO_QTY = ro_qty;
      this.modelShow.MEASURE_QTY = mw_qty;
      this.modelShow.GAP = gap_qty;
    },

    onCellCickGrdDetail01(_event)
    {    
      this.grdDtl01Key = _event.data.PK;
      if (this.$refs.grdDetail02.getDataSource().length > 0 && this.isAddNewDetail == 1)
      {
        this.objClick = "ClickDetail01"
        this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_reload_detail_data"));
      }
      else
      {
        this.isAddNewDetail = 0;
        this.$refs.grdDetail02.loadData();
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
        case "btnSearchAll":
          this.searchAll = 1;
          this.$refs.grdDetail02.loadData();                           
          break;  
        case "btnAddNewDetail":
          this.onAddNewDetail();                           
          break;
        case "btnAddNewAll":
          this.onAddNewAll();                           
          break;  
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail":
          this.$refs.grdDetail02.unDeleteRows();
          break;  
        case "btnSubmit":
          this.onProcess("CONFIRM");
          break; 
        case "btnCancel":
          this.onProcess("CANCEL");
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
            case "btnSaveDetail":
              this.$refs.grdDetail02.saveData();          
            break;  
            case "btnDeleteDetail":
              this.$refs.grdDetail02.deleteRows();
            break;  
            case "ClickDetail01":
              this.isAddNewDetail = 0;
              this.$refs.grdDetail02.loadData();
            break;  
          } 
          
          break;        
      }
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
    async onConfirm(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS30051_POP01_1",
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
      //this.$refs.grdDetail01.reRender(); 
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
