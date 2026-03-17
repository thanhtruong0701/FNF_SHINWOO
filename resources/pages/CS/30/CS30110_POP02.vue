<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="Incoming Instruction" max-width="1400" v-model="dialogIsShow"> 
      <v-card >
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('incoming_instruction_list') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container fluid class="px-3 py-3" v-resize="onResize">
            <v-row no-gutters>
              <v-col md="12">
                <v-card class="pa-2 pt-0">   
                  <v-row align="center" justify="space-between" no-gutters>               
                    <v-col md="12">
                      <v-card class="pa-2 py-0 rounded" outlined tile>
                        <v-row class="pt-0" align="center" justify="space-between" >
                            <v-col md="4" class="pt-2">
                              <v-select
                                  v-model="modelSearch.P_TCO_COMPANY_PK"
                                  :label="$t('company')"
                                  :items="dataList.lstCompany1"
                                  item-value="PK"
                                  item-text="TEXT"
                                  @change="onChangeField('lstCompany1')"
                                  readonly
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
                                  readonly
                                  dense                              
                                  hide-details
                              />
                            </v-col>
                          
                            <v-col md="2" class="pt-1"  align="center">
                              <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                            </v-col>  
                            <v-col md="4" class="pt-0" align="right" justify="space-between">  
                              <v-row justify="end" class="mr-1">
                                <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                            
                              </v-row>                                         
                            </v-col>                                          
                        </v-row>
                        <v-row class="pt-0" align="center" justify="space-between" >                        
                          <v-col md="2" class="pt-0">
                            <v-text-field
                              v-model="modelSearch.P_RI_NO"
                              :label="$t('ri_no')"                   
                              clearable
                              dense
                              hide-details
                              @keypress.enter="onClickButton('btnSearch')" 
                            />
                          </v-col>  
                          <v-col md="2"  class="pt-0">
                              <date-picker
                                        :inputValue="modelSearch.P_RI_DATE_FR"
                                        :label="$t('ri_date_from')"
                                        @returnValue="modelSearch.P_RI_DATE_FR = $event"
                                        :isClearable="true"
                                        :defaultType="''"
                                        placeholder=" "
                              ></date-picker>                                                           
                          </v-col>
                          <v-col md="2"  class="pt-0">
                            <date-picker
                                        :inputValue="modelSearch.P_RI_DATE_TO"
                                        :label="$t('ri_date_to')"
                                        @returnValue="modelSearch.P_RI_DATE_TO = $event"
                                        :isClearable="true"
                                        :defaultType="''"
                                        placeholder=" "
                              ></date-picker>                                                       
                          </v-col>                                                                     
                          <v-col md="2" class="pt-0">
                            <v-select                
                              :label="$t('storage_type')"
                              v-model="modelSearch.P_STORAGE_TYPE"                   
                              item-value="CODE"
                              item-text="NAME"
                              :items="dataList.lstStorageStatus01"               
                              dense                            
                              hide-details
                            />                  
                          </v-col>   
                          <v-col md="2" class="pt-0">                          
                          </v-col>                        
                          <v-col md="2" class="pt-0">                           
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
                                      :label="$t('incoming_date_to')"
                                      @returnValue="modelSearch.P_PLAN_DT_TO = $event"
                                      :isClearable="true"
                                      :defaultType="''"
                                      placeholder=" "
                              ></date-picker>                                                           
                          </v-col> 
                           <v-col md="2" class="pt-0">
                            <v-select                
                              :label="$t('incoming_type')"
                              v-model="modelSearch.P_INCOME_TYPE"                   
                              item-value="CODE"
                              item-text="NAME"
                              :items="dataList.lstIncomeType01"               
                              dense                              
                              hide-details
                            />
                          </v-col>                                                                                              
                        </v-row>
                        <v-row align="center" justify="space-between" >  
                          <v-col md="4" class="pt-0">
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
                                :label="$t('partner_type')"
                                v-model="modelSearch.P_PARTNER_TYPE"                   
                                item-value="CODE"
                                item-text="NAME"
                                :items="dataList.lstPartnerType01"               
                                dense
                                
                                hide-details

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
                            <v-col md="2" class="pt-0">
                              <v-select                
                                :label="$t('incoming_status')"
                                v-model="modelSearch.P_INCOME_STATUS"                   
                                item-value="CODE"
                                item-text="NAME"
                                :items="dataList.lstIncomeStatus01"               
                                dense
                                
                                hide-details
                              />
                          </v-col>                                                       
                        </v-row>                                    
                      </v-card>
                    
                    </v-col>
                  </v-row>              
                  <v-row align="center" justify="space-between"  no-gutters>                   
                          <v-col cols="12" class="py-0 px-3">
                            <DataGirdView
                              column-resizing-mode="widget"
                              ref="grdDetail01"                   
                              sel_procedure="CW_SEL_CS30110_POP02_1"
                              upd_procedure=""
                              @setDataSource="onAfterLoad"
                              @cellDblClick="onCellDbClick"
                              select_mode="MultipleHideBox"
                              :auto_load="false"
                              :max_height="limitHeight"
                            
                              :filter_paras="[
                                    this.modelSearch.P_TCO_COMPANY_PK,
                                    this.modelSearch.P_TCO_BUSPLACE_PK,
                                    this.modelSearch.P_RI_NO,
                                    this.modelSearch.P_RI_DATE_FR,
                                    this.modelSearch.P_RI_DATE_TO,
                                    this.modelSearch.P_STORAGE_TYPE,
                                    this.modelSearch.P_RO_NO,
                                    this.modelSearch.P_CONSIGNOR,
                                    this.modelSearch.P_ORIGIN,
                                    this.modelSearch.P_RO_DATE_FR,
                                    this.modelSearch.P_RO_DATE_TO,
                                    this.modelSearch.P_PLAN_DT_FR,
                                    this.modelSearch.P_PLAN_DT_TO,
                                    this.modelSearch.P_BL_NO,
                                    this.modelSearch.P_INCOME_TYPE,
                                    this.modelSearch.P_INCOME_STATUS
                                ]"                   
                              :update_paras="[ 
                                'PK'                       
                                ]"
                            :header="[  
                               {  dataField: 'SLIP_STATUS',  caption: $t('slip_status') , allowEditing: false }, 
                                {  dataField: 'RI_NO',  caption: $t('ri_no') , allowEditing: false }, 
                                {  dataField: 'RI_DATE',  caption: $t('ri_date') , allowEditing: false,  dataType: 'date'},
                                {  dataField: 'STORAGE_TYPE',  caption: $t('storage_type') , allowEditing: false},
                                {  dataField: 'RO_NO',  caption: $t('ro_no') , allowEditing: false }, 
                                {  dataField: 'RO_DATE',  caption: $t('ro_date') , allowEditing: false,  dataType: 'date'},
                                {  dataField: 'INCOMING_PLAN_DATE',  caption: $t('incoming_plan_date') , allowEditing: false,  dataType: 'date'},
                                {  dataField: 'PARTNER_ID',  caption: $t('partner_id') , allowEditing: false},
                                {  dataField: 'PARTNER_NAME',  caption: $t('partner_name') , allowEditing: false},
                                {  dataField: 'INCOME_TYPE',  caption: $t('income_type') , visible:false, allowEditing: false},
                                {  dataField: 'INCOME_STATUS',  caption: $t('income_status') , allowEditing: false},
                                {  dataField: 'BL_NO',  caption: $t('bl_no') , allowEditing: false },
                              
                                {  dataField: 'CARTON_QTY',  caption: $t('carton_qty') , allowEditing: false},
                                {  dataField: 'ORIGIN',  caption: $t('origin') , allowEditing: false},
                                {  dataField: 'ITEM_COUNT',  caption: $t('item_count') , allowEditing: false},
                                {  dataField: 'UNIT',  caption: $t('unit') , allowEditing: false },
                                {  dataField: 'W_COUNT',  caption: $t('w_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                                {  dataField: 'P_COUNT',  caption: $t('p_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                                {  dataField: 'QTY',  caption: $t('qty') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                                {  dataField: 'RESULT_P_COUNT',  caption: $t('rr_p_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                                {  dataField: 'RESULT_QTY',  caption: $t('rr_qty') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                                {  dataField: 'BAL_P_COUNT',  caption: $t('bal_p_count') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                                {  dataField: 'BAL_P_QTY',  caption: $t('bal_qty') , allowEditing:false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                                {  dataField: 'PK',  caption: $t('pk') , allowEditing:false ,visible:false }                                                                      
                            ]"                        
                            />
                          </v-col>                           
                  </v-row>        
                </v-card>
              </v-col>                       
            </v-row>    
          </v-container>
       </v-card-text>
      </v-card>  
    </v-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import DatePicker from "@/components/control/DatePicker";
import DataGirdView from "@/components/control/DataGridView";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    DataGirdView,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dialogIsShow: false,
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstPartnerType01: [],
      lstOrigin01: [],
      lstIncomeStatus01: [],
      lstIncomeType01: [],
      lstStorageStatus01: [],       
      lstSlipStatus01: [],
      selectList:[],
      selectedDatas:[]
    },
    CustomerType: "",
    chkCheckAll1: false,
    returnRows: 0,   
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_RI_NO: "",
      P_RI_DATE_FR: null,
      P_RI_DATE_TO: "",
      P_STORAGE_TYPE: "",
      P_RO_NO: null,
      P_CONSIGNOR: "",
      P_ORIGIN: "",
      P_RO_DATE_FR: null,
      P_RO_DATE_TO: null,
      P_PLAN_DT_FR: null,
      P_PLAN_DT_TO: null,
      P_BL_NO: "",
      P_INCOME_TYPE: "",
      P_INCOME_STATUS: ""
    },
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    //this.getListCodes();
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
    limitHeight() {
      return this.windowHeight - 350;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  methods: {

    callBackData(datas) {
      this.$emit("callBackData", datas);
      this.$refs.grdDetail01.Clear();
      this.dialogIsShow = false;
    },
    onCellDbClick(_event) {          
          let rtn_data = _event.data;
          this.callBackData(rtn_data);            
    },

    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnAddNew":         
          break;
        case "btnEdit":                   
          break;       
        case "btnAgreeCF":             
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
      this.dataList.lstStorageStatus01 = lstCommoncode[2];
      this.dataList.lstIncomeStatus01 = lstCommoncode[3]; 
      this.dataList.lstSlipStatus01  = lstCommoncode[4]; 

      this.dataList.lstPartnerType01.unshift({ CODE: "", NAME: "All" }); 
      this.dataList.lstOrigin01.unshift({ CODE: "", NAME: "All" });      
      this.dataList.lstStorageStatus01.unshift({ CODE: "", NAME: "All" });
      this.dataList.lstIncomeStatus01.unshift({ CODE: "", NAME: "All" });
      this.dataList.lstSlipStatus01.unshift({ CODE: "", NAME: "All" });      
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
