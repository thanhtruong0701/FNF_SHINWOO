<template>  
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Receiving Order" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('measure_weight_wi_entry') }}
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
                                      <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onClickButton('btnPrint')" />
                                      <BaseButton icon_type="attach" :btn_text="$t('attach_files')" :disabled="isProcessing" @onclick="onClickButton('btnAttach')"  />
                                    </v-row>                                                                                                                                                                   
                                  </v-col>                                                                     
                            </v-row>
                            <v-row class="pt-0" align="center" justify="space-between" >                        
                              <v-col md="2" class="pt-0">
                                <v-text-field
                                  v-model="modelMaster.MEASURE_NO"
                                  :label="$t('measure_no')"                   
                                  clearable
                                  dense
                                  hide-details
                                />
                              </v-col>  
                              <v-col md="1"  class="pt-0">
                                <date-picker
                                  :inputValue="modelMaster.MEASURE_DATE"
                                  :label="$t('measure_date')"
                                  @returnValue="modelMaster.MEASURE_DATE = $event"
                                  placeholder=" "
                                ></date-picker>                          
                              </v-col> 
                              <v-col md="1"  class="pt-0">
                                    <v-menu
                                      ref="menu"
                                      v-model="menu2"
                                      :close-on-content-click="false"
                                      :nudge-right="40"
                                      :return-value.sync="modelMaster.MEASURE_TIME"
                                      transition="scale-transition"                                  
                                    >
                                      <template v-slot:activator="{ on, attrs }">
                                        <v-text-field
                                          v-model="modelMaster.MEASURE_TIME"
                                          :label="$t('time')"
                                          readonly
                                          v-bind="attrs"
                                          v-on="on"
                                          dense
                                          hide-details
                                        ></v-text-field>
                                      </template>
                                      <v-time-picker
                                        v-if="menu2"
                                        v-model="modelMaster.MEASURE_TIME"
                                        >
                                        <v-spacer></v-spacer>
                                        <v-btn
                                          text
                                          color="primary"
                                          @click="menu2 = false"
                                        >
                                          Cancel
                                        </v-btn>
                                        <v-btn
                                          text
                                          color="primary"
                                          @click="$refs.menu.save(modelMaster.MEASURE_TIME)"
                                        >
                                          OK
                                        </v-btn>                                      
                                      </v-time-picker>
                                    </v-menu>                                                           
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
                              <v-col md="6" class="pt-0">                        
                              </v-col>                                      
                            </v-row> 
                            <v-row class="pt-0" align="center" justify="space-between" >
                                <v-col md="2" class="pt-0">
                                 <date-picker
                                  :inputValue="modelMaster.RO_DATE"
                                  :label="$t('ro_date')"
                                  @returnValue="modelMaster.RO_DATE = $event"
                                  :defaultType="''"
                                  placeholder=" "
                                ></date-picker>
                                </v-col>
                                <v-col md="2" class="pt-0">
                                  <date-picker
                                    :inputValue="modelMaster.INCOME_PLAN_DATE"
                                    :label="$t('incoming_plan_date')"
                                    @returnValue="modelMaster.INCOME_PLAN_DATE = $event"
                                    :defaultType="''"
                                    placeholder=" "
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
                                    <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :disabled="modelMaster.STATUS!='0'"
                                            :color="currentTheme"
                                            @click="onClickLabel('RODIALOG')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                        <span>{{ $t("get_data") }}</span>
                                      </v-tooltip>                                    
                                    </template>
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
                              <v-col md="8"  class="pt-0">
                                <v-text-field
                                    v-model="modelMaster.ADDRESS"
                                    :label="$t('address')"    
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
                            <v-row class="pt-0"  align="center" justify="space-between" >                                          
                              <v-col md="8"  class="pt-0">
                                 <v-text-field
                                    v-model="modelMaster.DESCRIPTION"
                                    :label="$t('remark')"                   
                                    clearable
                                    dense
                                    hide-details
                                  />                              
                              </v-col> 
                              <v-col md="4" class="pt-0" align="right" justify="space-between">  
                                <v-row justify="end" class="mr-1">                                                                                                                                                 
                                      <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="true"  @onclick="onClickButton('btnDeleteDetail')"/>                                     
                                      <BaseButton icon_type="undelete" :btn_text="$t('un_delete')" :disabled="true"  @onclick="onClickButton('btnUnDeleteDetail')"/>
                                </v-row>                                                                                                        
                              </v-col>                                                                                        
                            </v-row>                                             
                        </v-col>
                      </v-row>              
                      <v-row align="center" justify="space-between" class="px-2 py-0">
                        <v-col md="12" class="pt-0">
                          <DataGridView
                            column-resizing-mode="widget"
                            ref="grdDetail"                   
                            sel_procedure="CW_SEL_CS30040_POP01_2"
                            upd_procedure="CW_UPD_CS30040_POP01_2"
                            select_mode="MultipleHideBox"
                             @setDataSource="onAfterLoad"
                            :auto_load="false"
                            :max_height="limitHeight"
                          
                            :filter_paras="[
                                  this.modelMaster.PK,
                                  this.modelMaster.TLG_RO_M_PK,                                  
                                  this.SELECT_TYPE                                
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
                              'QTY',
                              'P_SIZE',
                              'LOT_NO',
                              'EXPIRE_DATE',
                              'MANUFACT_DATE',
                              'DESCRIPTION',
                              'TLG_RO_MEASURE_M_PK',
                              'TLG_IT_ITEM_PK',
                              'TLG_RO_D_PK'                       
                              ]"
                          :header="[  
                            {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                            {dataField: 'CATEROGY',caption: this.$t('category'), allowEditing: false },  
                            {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },  
                            {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                            {dataField: 'UOM',caption: this.$t('unit'), allowEditing: true,
                              lookup: { dataSource: this.dataList.lstUOM01, displayExpr:'NAME', valueExpr: 'CODE' } 
                            },
                            {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                            {dataField: 'P_COUNT',caption: this.$t('count'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                            {dataField: 'QTY',caption: this.$t('qty'), allowEditing: true, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                            {dataField: 'P_SIZE',caption: this.$t('size'), allowEditing: true },                                              
                            {dataField: 'LOT_NO',caption: this.$t('serial_no_lot_no'), allowEditing: true },      
                            {dataField: 'EXPIRE_DATE',caption: this.$t('expire_date'), allowEditing: true,     dataType:'date' },                                          
                            {dataField: 'MANUFACT_DATE',caption: this.$t('manu_date'), allowEditing: true,     dataType:'date' },                                          
                            {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true},                                          
                                                            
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
          <partner-dialog ref="delitoDialog" @callBackData="callBackData" />
          <r-o-dialog ref="refRODialog"  @callBackData="callBackData" />
     
  </v-container>
  
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import BaseButton from '@/components/control/BaseButton';
import NumberControl from '@/components/control/NumberControl.vue';
import RODialog from '@/pages/CS/30/CS30040_POP02';


export default {
  layout: "default",
  middleware: "user",

  components: {
    'number-control': NumberControl,
    "date-picker": DatePicker,
    'date-control': DateControlPicker, 
    DataGridView,
    ConfirmDialog,
    AlertDialog,
    BaseButton,
    RODialog
  },
  data: () => ({
     time: null,
        menu2: false,
        modal2: false,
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
    SELECT_TYPE: "MW",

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
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_UOM([this.user.TCO_COMPANY_PK]);
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    // this.LG_LST_CS30040(["ITEMGROUP", "", this.user.PK]);
    //this.getListCodes();
    //this.CW_SEL_CS30040_1([this._CurrentDate()]);
  },


  watch: {
   dialogIsShow(val)
   {
     if (val)
     {
       this.isRefresh = 0;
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
       this.$refs.grdDetail.Clear();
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
        this.$refs.grdDetail.Clear();                     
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
        selpro: "CW_SEL_CS30040_POP01_1 ",
        updpro: "CW_UPD_CS30040_POP01_1 ",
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
            for(let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++){
              if (!this._hasValue(this.$refs.grdDetail.getDataSource()[i].TLG_RO_MEASURE_M_PK))
              {
                this.$refs.grdDetail.getDataSource()[i].TLG_RO_MEASURE_M_PK = this.modelMaster.PK ;
              }   
            }
            this.onSaveGridDetail();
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
    callBackData(item) {      
      if(item){    
        if (this.objClick == 'RODIALOG')
        {
          this.modelMaster.RO_DATE = item.RO_DATE;
          this.modelMaster.INCOME_PLAN_DATE = item.INCOME_PLAN_DATE;
          this.modelMaster.RO_NO =item.RO_NO;
          this.modelMaster.BL_NO =item.BL_NO;
          this.modelMaster.PARTNER_NAME =item.PARTNER_NAME;
          this.modelMaster.PARTNER_TYPE =item.PARTNER_TYPE;
          this.modelMaster.ORIGIN =item.ORIGIN2;
          this.modelMaster.ADDRESS =item.ADDRESS;
          this.modelMaster.TRUCK_NO =item.TRUCK_NO;
          this.modelMaster.CARTON_QTY =item.CARTON_QTY;
          this.modelMaster.DESCRIPTION ="";
          this.modelMaster.CONSIG_PIC_NAME =item.CONSIG_PIC_NAME;
          this.modelMaster.INCOME_STATUS =item.INCOME_STATUS2;      
          this.modelMaster.INCOME_TYPE =item.INCOME_TYPE2;
          this.modelMaster.CONTACT_NO =item.CONTACT_NO;
          this.modelMaster.TLG_RO_M_PK =item.PK;   
          this.SELECT_TYPE = "RO";
          this.$refs.grdDetail.loadData();
        }     
        else if (this.objClick == 'CUSTOMER01')
        {           
        }
        else if (this.objClick == 'COSIGNOR_PIC')
        {            
        }
      }
    },

    onAfterLoad()
    {
      if (this.SELECT_TYPE == "RO")
      {
        for(let i = 0; i < this.$refs.grdDetail.getDataSource().length; i++){
          this.$refs.grdDetail.getDataSource()[i]._rowstatus = 'i' ;
        }               
        this.SELECT_TYPE = "MW";
      }
      
    },
    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};                     
          insertRow.PK = this._uniqueID(); 
          insertRow.SEQ = this.$refs.grdDetail.getDataSource().length + 1 ; 
          insertRow.CATEROGY = item.GRP_NM;                              
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;                   
          insertRow.UOM = item.UOM;
          insertRow.W_COUNT =  0;
          insertRow.P_COUNT =  0;
          insertRow.QTY =  0;
          insertRow.P_SIZE =  "";
          insertRow.LOT_NO =  "";
          insertRow.EXPIRE_DATE =  "";
          insertRow.MANUFACT_DATE =  "";         
          insertRow.MEASURE_YN =  "Y";
          insertRow.LABEL_ISSUE_YN = "Y";   
          insertRow.STICK_YN =  "Y";                    
          if(this.dataList.lstSettleOption01.length > 0)
          {
            insertRow.SETTLE_OPTION = this.dataList.lstSettleOption01[0]["CODE"];
          } 
          insertRow.TLG_RO_M_PK = "";
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK; 
          this.$refs.grdDetail.addRowStruct(insertRow); 
        });
      }
    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      this.objClick = obj;
      switch(obj){    
        case 'RODIALOG':          
          this.$refs.refRODialog.dataList.lstCompany1 =  [...this.dataList.lstCompany1];
          this.$refs.refRODialog.dataList.lstBizCenter1 =  [...this.dataList.lstBizCenter1];
          this.$refs.refRODialog.modelSearch.P_TCO_COMPANY_PK =  this.modelMaster.TCO_COMPANY_PK;
          this.$refs.refRODialog.modelSearch.P_TCO_BUSPLACE_PK =  this.modelMaster.TCO_BUSPLACE_PK;
          if (this.isBegin == 0)
          {
            this.$refs.refRODialog.dataList.lstPartnerType01 =  [...this.dataList.lstPartnerType01];
            this.$refs.refRODialog.dataList.lstOrigin01 =  [...this.dataList.lstOrigin01];
            this.$refs.refRODialog.dataList.lstIncomeType01 =  [...this.dataList.lstIncomeType01];
            this.$refs.refRODialog.dataList.lstIncomeStatus01 =  [...this.dataList.lstIncomeStatus01]; 

            this.$refs.refRODialog.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refRODialog.dataList.lstOrigin01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refRODialog.dataList.lstIncomeType01.unshift({ CODE: "", NAME: "All" });
            this.$refs.refRODialog.dataList.lstIncomeStatus01.unshift({ CODE: "", NAME: "All" });

            this.isBegin = 1; 
          }
          
          this.$refs.refRODialog.dialogIsShow = true;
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
        case "btnAddNewDetail":                  
          break;
        case "btnSaveDetail":
          this.objClick = "btnSaveDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save")
          );
          break;
        case "btnDeleteDetail":
          this.objClick = "btnDeleteDetail";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
        case "btnUnDeleteDetail":
          this.$refs.grdDetail.unDeleteRows();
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
              this.$refs.grdDetail.saveData();          
            break;  
            case "btnDeleteDetail":
              this.$refs.grdDetail.deleteRows();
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
        updpro: "CW_PRO_CS30040_POP01_1",
        para: [action,this.modelMaster.PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.isRefresh = 1;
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
