<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>     
      <v-col md="12" class="pa-1">       
        <v-row no-gutters>
          <v-col md="12">
            <v-card class="pa-2 pt-0" v-show="selectedTab === '1'">
              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">
                  <v-card class="pa-2 py-0 rounded" outlined tile>                      
                        <v-row align="center" justify="space-between"> 
                          <v-col md="1" class="pt-3">                           
                          </v-col> 
                          <v-col md="2"  class="pt-3">
                              <date-picker
                                      :inputValue="P_SHOW_DATE"
                                      :label="$t('date')"
                                      @returnValue="P_SHOW_DATE = $event"                                       
                                      placeholder=" "
                                      outlined
                              ></date-picker>                                               
                          </v-col> 
                          <v-col md="2" class="pt-3">   
                            <v-text-field
                              v-model="modelShow.L_NUM_OF_RO"
                              :label="$t('ro')"
                              readonly                                                 
                              dense
                              hide-details
                              outlined
                              filled
                            />                  
                          </v-col>                                       
                          <v-col md="2" class="pt-3">
                            <v-text-field
                              v-model="modelShow.L_NUM_OF_RI"
                              :label="$t('sticker_label_issue')"
                              readonly                                                 
                              dense
                              hide-details
                              outlined
                              filled
                            />    
                          </v-col>  
                          <v-col md="2" class="pt-3">
                            <v-text-field
                              v-model="modelShow.L_NUM_OF_PROCESSING"
                              :label="$t('sticker_label_print')" 
                              readonly                                                
                              dense
                              hide-details
                              outlined
                              filled
                            />   
                          </v-col>  
                          <v-col md="2" class="pt-3">
                            <v-text-field
                              v-model="modelShow.L_NUM_OF_COMPLETE"
                              :label="$t('sticker_label_print_completion')"                   
                              readonly
                              dense
                              hide-details
                              outlined
                              filled
                            />  
                          </v-col>   
                          <v-col md="1" class="pt-3">                           
                          </v-col>                                                                    
                       
                        </v-row>
                  </v-card> 
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                      <v-row class="pt-1" align="center" justify="space-between" >
                        <v-col md="2" class="pt-2">
                          <v-select
                              v-model="modelSearch.P_TCO_COMPANY_PK"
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
                              v-model="modelSearch.P_TCO_BUSPLACE_PK"
                              :label="$t('biz_center')"
                              :items="dataList.lstBizCenter1"
                              item-value="PK"
                              item-text="TEXT"
                              dense                              
                              hide-details
                          />
                        </v-col>
                       
                        <v-col md="2" class="pt-1"  align="center">
                          <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                        </v-col>  
                        <v-col md="6" class="pt-0" align="right" justify="space-between">  
                          <v-row justify="end" class="mr-1">
                            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>
                            <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')"/>
                            <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="isProcessing" @onclick="onClickButton('btnEdit')"/>
                            <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing"  @onclick="onClickButton('btnDelete')"/>
                            <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onClickButton('btnPrint')"  />
                          </v-row>                                         
                        </v-col>                                          
                      </v-row>
                      <v-row class="pt-0" align="center" justify="space-between" >                        
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_STICKER_NO"
                            :label="$t('sticker_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>  
                        <v-col md="2"  class="pt-0">
                           <date-picker
                                      :inputValue="modelSearch.P_MW_DATE_FR"
                                      :label="$t('sticker_label_date_from')"
                                      @returnValue="modelSearch.P_MW_DATE_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                            ></date-picker>                                                       
                        </v-col>
                        <v-col md="2"  class="pt-0">
                            <date-picker
                                      :inputValue="modelSearch.P_MW_DATE_TO"
                                      :label="$t('sticker_label_date_to')"
                                      @returnValue="modelSearch.P_MW_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                            ></date-picker>                                                      
                        </v-col>                                               
                       <v-col md="1" class="pt-0">
                          <v-select                
                            :label="$t('slip_status')"
                            v-model="modelSearch.P_SLIP_STATUS"                   
                            item-value="CODE"
                            item-text="NAME"
                            :items="dataList.lstSlipStatus01"               
                            dense                            
                            hide-details
                          />                        
                       </v-col>  
                       <v-col md="1" class="pt-0">
                          <v-select                
                            :label="$t('sticker_status')"
                            v-model="modelSearch.P_STICKER_STATUS"                   
                            item-value="CODE"
                            item-text="NAME"
                            :items="dataList.lstIncomeStatus01"               
                            dense
                            
                            hide-details
                          />                  
                       </v-col> 
                       <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_CONSIGNOR"
                            :label="$t('consignor')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>   
                       <v-col md="2" class="pt-0">
                          <v-select                
                            :label="$t('origin')"
                            v-model="modelSearch.P_ORIGIN"                   
                            item-value="CODE"
                            item-text="NAME"
                            :items="dataList.lstOrigin01"               
                            dense                            
                            hide-details
                          /> 
                        </v-col>                                            
                     </v-row> 
                      <v-row class="pt-0" align="center" justify="space-between" >                        
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_RO_NO"
                            :label="$t('ro_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>  
                        <v-col md="2"  class="pt-0">
                          <date-picker
                                      :inputValue="modelSearch.P_RO_DATE_FR"
                                      :label="$t('ro_date_from')"
                                      @returnValue="modelSearch.P_RO_DATE_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                            ></date-picker>                                                       
                        </v-col>
                        <v-col md="2"  class="pt-0">
                          <date-picker
                                      :inputValue="modelSearch.P_RO_DATE_TO"
                                      :label="$t('ro_date_to')"
                                      @returnValue="modelSearch.P_RO_DATE_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                            ></date-picker>                                                        
                        </v-col>     
                        <v-col md="2"  class="pt-0">
                          <date-picker
                                      :inputValue="modelSearch.P_PLAN_DT_FR"
                                      :label="$t('incoming_date_from')"
                                      @returnValue="modelSearch.P_PLAN_DT_FR = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                            ></date-picker>                                                   
                        </v-col>
                        <v-col md="2"  class="pt-0">
                           <date-picker
                                      :inputValue="modelSearch.P_PLAN_DT_TO"
                                      :label="$t('incoming_date_from')"
                                      @returnValue="modelSearch.P_PLAN_DT_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                            ></date-picker>                                                     
                        </v-col> 
                        <v-col md="2" class="pt-0">
                          <v-text-field
                            v-model="modelSearch.P_BL_NO"
                            :label="$t('bl_no')"                   
                            clearable
                            dense
                            hide-details
                            @keypress.enter="onClickButton('btnSearch')" 
                          />
                        </v-col>                                         
                     </v-row>                                                   
                  </v-card>                 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-2">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="CW_SEL_CS30061_2_NOCACHE"
                    upd_procedure="CW_UPD_CS30061_2"
                    @setDataSource="onAfterLoad"
                    select_mode="MultipleHideBox"
                    :auto_load="false"
                    :max_height="limitHeight"
                   
                    :filter_paras="[
                        this.modelSearch.P_TCO_COMPANY_PK,
                        this.modelSearch.P_TCO_BUSPLACE_PK,
                        this.modelSearch.P_SLIP_STATUS,
                        this.modelSearch.P_STICKER_NO,
                        this.modelSearch.P_MW_DATE_FROM,
                        this.modelSearch.P_MW_DATE_TO,
                        this.modelSearch.P_STICKER_STATUS,
                        this.modelSearch.P_RO_NO,
                        this.modelSearch.P_CONSIGNOR,
                        this.modelSearch.P_ORIGIN,
                        this.modelSearch.P_RO_DATE_FR,
                        this.modelSearch.P_RO_DATE_TO,
                        this.modelSearch.P_PLAN_DT_FR,
                        this.modelSearch.P_PLAN_DT_TO,
                        this.modelSearch.P_BL_NO 
                      ]"                   
                    :update_paras="[ 
                      'PK'                       
                      ]"
                  :header="[  
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, formatFloat:'0' }, 
                    {dataField: 'SLIP_STATUS',caption: this.$t('slip_status'), allowEditing: false }, 
                    {dataField: 'STICKER_STATUS',caption: this.$t('sticker_status'), allowEditing: false }, 
                    {dataField: 'STICKER_NO',caption: this.$t('sticker_no'), allowEditing: false },    
                    {dataField: 'STICKER_DATE',caption: this.$t('sticker_date'), allowEditing: false, dataType:'date' },                                          
                    {dataField: 'RO_NO',caption: this.$t('ro_no'), allowEditing: false },   
                    {dataField: 'RO_DATE',caption: this.$t('ro_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'INCOME_PLAN_DATE',caption: this.$t('incoming_plan_date'), allowEditing: false, dataType:'date' }, 
                    {dataField: 'PARTNER_ID',caption: this.$t('consignor_code'), allowEditing: false }, 
                    {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false },
                    {dataField: 'INCOME_TYPE',caption: this.$t('incoming_type'), allowEditing: false },  
                    {dataField: 'INCOME_STATUS',caption: this.$t('incoming_status'), allowEditing: false },
                    {dataField: 'BL_NO',caption: this.$t('bl_no'), allowEditing: false }, 
                    {dataField: 'CARTON_QTY',caption: this.$t('carton_qty'), allowEditing: false, formatFloat:'0' },     
                    {dataField: 'ORIGIN',caption: this.$t('origin'), allowEditing: false },
                    {dataField: 'ITEM_COUNT',caption: this.$t('item_count'), allowEditing: false, formatFloat:'0' },
                    {dataField: 'W_COUNT',caption: this.$t('w_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                    {dataField: 'P_COUNT',caption: this.$t('p_count'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                    {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 } 
                  ]"                        
                  />
                </v-col>
              </v-row>
            </v-card>                      
          </v-col>
        </v-row>
      </v-col>
    </v-row>    
       
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <form-entry ref="refFormEntry"  @callBackData="callBackData"/>
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DateControlPicker from '@/components/control/DateControl';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";
import FormEntry from "@/pages/CS/30/CS30061_POP01";
import BaseButton from '@/components/control/BaseButton';

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'date-control': DateControlPicker,
    DataGridView,
    ConfirmDialog,
    AlertDialog,
    FormEntry,
    BaseButton
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
      lstOrigin01: [],
      lstIncomeStatus01: [],
      lstIncomeType01: [],      
      lstSlipStatus01: [],
      selectList:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
    returnRows: 0,  
    P_SHOW_DATE: "" ,
    modelShow:{
      L_NUM_OF_RO:"",
      L_NUM_OF_RI:"",
      L_NUM_OF_PROCESSING:"",
      L_NUM_OF_COMPLETE:""
    },
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_SLIP_STATUS: "",
      P_STICKER_NO: "",
      P_MW_DATE_FROM: "",
      P_MW_DATE_TO: "",
      P_STICKER_STATUS: "",
      P_RO_NO: "",
      P_CONSIGNOR: "",
      P_ORIGIN: "",
      P_RO_DATE_FR: "",
      P_RO_DATE_TO: "",
      P_PLAN_DT_FR: "",
      P_PLAN_DT_TO: "",
      P_BL_NO: ""      
    },
    format:{
      qty01: "###,###,###.00",
      ratio01: "###,###,###.00",
      price01: "###,###,###.00"
    },
    dataGrid2: [],


    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
        
    // this.CW_LST_CS10040(["COLUMNS", "", this.user.PK]);
    // this.CW_LST_CS10040(["UOM", "", this.user.PK]);
    // this.CW_LST_CS10040(["ITEMGROUP", "", this.user.PK]);
    this.getListCodes();
    this.CW_SEL_CS30061_1([this._CurrentDate()]);
  },


  watch: {   
    P_SHOW_DATE(val)
    {
       this.onChangeField('viewDataByDate');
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
      return this.windowHeight - 350;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {

    callBackData(obj) {        
    if (obj == 1)
        {
          this.onClickButton("btnSearch");
          this.onChangeField('viewDataByDate');
        }       
    },

    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onClickLabel(obj){
      if(this.isPopYN)
      {
        return
      }
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;    
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddNew":         
           this.$refs.refFormEntry.dialogIsShow = true;
          break;
        case "btnEdit":         
           let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
           if (selectRows == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }      
           this.$refs.refFormEntry.modelMaster.PK =  this.$refs.grdDetail01.getSelectRowsData()[0].PK;
           this.$refs.refFormEntry.dialogIsShow = true;
          break;  
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
         
           if (this.$refs.grdDetail01.getSelectRowsData().length == 0)
           {
             this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
             return;
           }   
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;  
       
        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();          
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows2();
          } 
          
          break;        
      }
    },

    onChangeField(obj) {
      switch (obj) {   
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;  
        case "viewDataByDate":
          this.CW_SEL_CS30061_1([
            this.P_SHOW_DATE
          ]);
        break;           
      }
    },

  /*NOTE: */
    async CW_SEL_CS30061_1(_param) {
      const dso = {
        type: "list",
        selpro: "CW_SEL_CS30061_1",
        para: _param,
      };
      let rData = await this._dsoCall(dso, "select", false);
      if (rData.length > 0) {
        this.modelShow.L_NUM_OF_RO = rData[0]["L_NUM_OF_RO"];       
        this.modelShow.L_NUM_OF_RI = rData[0]["L_NUM_OF_RI"]; 
        this.modelShow.L_NUM_OF_PROCESSING = rData[0]["L_NUM_OF_PROCESSING"]; 
        this.modelShow.L_NUM_OF_COMPLETE = rData[0]["L_NUM_OF_COMPLETE"];         
      }    
      //this.$refs.grdDetail01.reRender(); 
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
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];        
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
        this.modelSearch.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];        
      }    
      //this.$refs.grdDetail01.reRender(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CODC0010','LGCM0210','CS0002','CS0001','CS0004','CS0005' ],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstPartnerType01 = lstCommoncode[0];
      this.dataList.lstOrigin01 = lstCommoncode[1];
      this.dataList.lstIncomeType01 = lstCommoncode[2];
      this.dataList.lstIncomeStatus01 = lstCommoncode[3]; 
      this.dataList.lstSlipStatus01  = lstCommoncode[4]; 

      this.$refs.refFormEntry.dataList.lstPartnerType01 =  [...this.dataList.lstPartnerType01];
      this.$refs.refFormEntry.dataList.lstOrigin01 =  [...this.dataList.lstOrigin01];
      this.$refs.refFormEntry.dataList.lstIncomeType01 =  [...this.dataList.lstIncomeType01];
      this.$refs.refFormEntry.dataList.lstIncomeStatus01 =  [...this.dataList.lstIncomeStatus01];
      this.$refs.refFormEntry.dataList.lstSettleOption01 =  lstCommoncode[5]; 

      this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" }); 
      this.dataList.lstOrigin01.unshift({ CODE: "", NAME: "All" });      
      this.dataList.lstIncomeType01.unshift({ CODE: "", NAME: "All" });
      this.dataList.lstIncomeStatus01.unshift({ CODE: "", NAME: "All" });
      this.dataList.lstSlipStatus01.unshift({ CODE: "", NAME: "All" });  
      

    },
    /*NOTE: */
    async CW_LST_CS10040(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10040",
        para: _param
      };
      switch (_param[0]) {
        
        case "UOM":
          this.dataList.lstUOM = await this._dsoCall(dso, "select", false);                         
          // if (this.dataList.lstUOM.length > 0) {
          //      this.modelSet.lstUOM = this.dataList.lstUOM[0]["CODE"];
          //  }
          break;                            
      }
    }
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
