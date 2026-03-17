<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

    <v-row align="center" justify="space-between" no-gutters>               
      <v-col md="12">
        <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row align="center" justify="space-between" >
              <v-col md="4" class="pt-3">
                <BaseSelect
                  :label="$t('company')"
                  v-model="modelSearch.P_TCO_COMPANY_PK"
                  :lstData="dataList.lstCompany1"
                  item-text="TEXT"
                  item-value="PK"
                  @change="onChangeField('lstCompany1')"
                />                         
              </v-col>
              <v-col md="2" class="pt-3">
                <BaseSelect
                  :label="$t('biz_center')"
                  v-model="modelSearch.P_TCO_BUSPLACE_PK"
                  :lstData="dataList.lstBizCenter1"
                  item-text="TEXT"
                  item-value="PK"                            
                />                             
              </v-col>
              <v-col md="2"  class="pt-3">
                <BaseDatePicker v-model="modelSearch.P_MONTH" month default :label="$t('month')"  />                                                                        
              </v-col>
              <v-col md="4" class="pt-3">  
                    <v-row justify="end" class="mr-1"> 
                        <BaseButton icon_type="process" :btn_text="$t('process')" :disabled="isProcessing" @onclick="onClickButton('btnProcess')"/>                                                     
                        <BaseButton icon_type="confirm" :btn_text="$t('confirm')" :disabled="isProcessing" @onclick="onClickButton('btnConfirm')"/>                                                                                
                        <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onClickButton('btnCancel')"/>
                        <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing"  @onclick="onClickButton('btnPrint')"/>
                    </v-row>                                                                                                  
                </v-col>  
                                        
            </v-row>                            
        </v-card>
       
      </v-col>
    </v-row>  
    <v-row align="center" justify="space-between" no-gutters>               
      <v-col md="12">
        <BaseTabs>
          <BaseTab :name="$t('summary_by_emp')">
             <v-row align="center" justify="space-between" > 
              <v-col md="4"  class="pt-0">
               <BaseInput v-model="modelSearch.P_EMP_SEARCH" :label="$t('employee_id_name')" @keyPressEnter="onClickButton('btnSearch01')" />                                                           
              </v-col>               
              <v-col md="8" class="pt-3">  
                <v-row justify="end" class="mr-1">                        
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch01')"/>                                                                                                                                          
                </v-row>                                                                                                  
              </v-col>                                                       
            </v-row>               
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail01"                   
                  sel_procedure="CW_SEL_CS93020_TAB1_1"
                  upd_procedure=""
                  @setDataSource="onAfterLoad('1')"
                  select_mode="Single"
                  :auto_load="false"
                  :max_height="limitHeight1"
                  @cellClick="onCellClickGrd01"
                  :filter_paras="[
                      this.modelSearch.P_TCO_COMPANY_PK,
                      this.modelSearch.P_TCO_BUSPLACE_PK,
                      this.modelSearch.P_MONTH,
                      this.modelSearch.P_EMP_SEARCH                             
                    ]"                   
                  :update_paras="[ 
                    'PK'                       
                    ]"
                :header="[           
                  {dataField: 'EMPLOYEE_ID',caption: this.$t('employee_id'), allowEditing: false },                                              
                  {dataField: 'EMPLOYEE_NAME',caption: this.$t('employee_name'), allowEditing: false },                        
                  {dataField: 'ORG_NAME',caption: this.$t('org_name'), allowEditing: false },
                  {dataField: 'POSITION_NAME',caption: this.$t('position_name'), allowEditing: false }, 
                  {dataField: 'WORK_MON',caption: this.$t('work_mon'), allowEditing: false}, 
                  {dataField: 'NUM_OF_RO_DO',caption: this.$t('num_of_ro_do'), allowEditing: false, formatFloat: 0 },  
                  {dataField: 'HANDLING_QTY',caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 0 },                                        
                  {dataField: 'CCY',caption: this.$t('ccy'), allowEditing: false },
                  {dataField: 'HANDLING_AMOUNT',caption: this.$t('handling_amount'), allowEditing: false, formatFloat: 0 },
                                                                                         
                ]"                        
                />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" > 
              <v-col md="4"  class="pt-0">
                <BaseInput v-model="modelSearch.P_RODO_SEARCH" :label="$t('ro_do_search')" />                                                                        
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseInput v-model="modelSet.P_ALLOCATION_01" :label="$t('percent_allocation_update')" number="4" >   
                  <template v-slot:append>                            
                    <BaseButton icon_type="down" onlyIcon @onclick="onClickButton('btnSetData11')" />
                  </template>
                </BaseInput>                     
              </v-col>  
              <v-col md="6" class="pt-3">  
                    <v-row justify="end" class="mr-1">                        
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch11')"/>                                   
                        <BaseButton icon_type="save" :btn_text="$t('update')" :disabled="isProcessing" @onclick="onClickButton('btnUpdate11')"/>                                                                                
                    </v-row>                                                                                                  
                </v-col>                                                       
            </v-row>  
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail11"                   
                  sel_procedure="CW_SEL_CS93020_TAB1_2"
                  upd_procedure="CW_UPD_CS93020_TAB1_2"
                  @setDataSource="onAfterLoad('2')"
                  select_mode="Multiple"
                  :auto_load="false"
                  :max_height="limitHeight2"
                            
                  :filter_paras="[
                      this.modelSearch.P_TCO_COMPANY_PK,
                      this.modelSearch.P_TCO_BUSPLACE_PK,
                      this.modelSearch.P_THR_EMP_PK,
                      this.modelSearch.P_MONTH,
                      this.modelSearch.P_RODO_SEARCH                             
                    ]"                   
                  :update_paras="[ 
                    'SEQ','RODO_DATE','RODO_NO','RO_DO_TYPE','TRUCK_NO','TOTAL_QTY','HANDLING_QTY','ALLOCATE_PERCENT','PARTNER_NAME','DESCRIPTION','TLG_CW_EMP_MAP_PK'              
                    ]"
                :header="[      
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },     
                  {dataField: 'RODO_DATE',caption: this.$t('rodo_date'), allowEditing: false, dataType: 'date' },                                              
                  {dataField: 'RODO_NO',caption: this.$t('rodo_no'), allowEditing: false },                        
                  {dataField: 'RO_DO_TYPE',caption: this.$t('ro_do_type'), allowEditing: false },
                  {dataField: 'TRUCK_NO',caption: this.$t('truck_no'), allowEditing: false },  
                  {dataField: 'TOTAL_QTY',caption: this.$t('total_qty'), allowEditing: false, formatFloat: 0 },  
                  {dataField: 'HANDLING_QTY',caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 0 },  
                  {dataField: 'ALLOCATE_PERCENT',caption: this.$t('allocate_percent'), allowEditing: true, formatFloat: 4 },                                        
                  {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },
                  {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: true },
                  {dataField: 'TLG_CW_EMP_MAP_PK',caption: 'TLG_CW_EMP_MAP_PK', allowEditing: false, visible: false },
                                                                                         
                ]"                        
                />
              </v-col>
            </v-row>

          </BaseTab>
          <BaseTab :name="$t('summary_by_ro_do')">
            <v-row align="center" justify="space-between" > 
              <v-col md="4"  class="pt-0">
                <BaseSelect
                  :label="$t('total_percent_allocation')"
                  v-model="modelSearch.P_TOTAL_ALLOCATION"
                  :lstData="dataList.lstTotalAllocation"
                  item-text="NAME"
                  item-value="CODE"                
                /> 
                                                                                   
              </v-col>               
              <v-col md="8" class="pt-3">  
                <v-row justify="end" class="mr-1">                        
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch02')"/>                                                                                                                                          
                </v-row>                                                                                                  
              </v-col>                                                       
            </v-row>             
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail02"                   
                  sel_procedure="CW_SEL_CS93020_TAB2_1"
                  upd_procedure=""
                  @setDataSource="onAfterLoad('3')"
                  select_mode="Single"
                  :auto_load="false"
                  :max_height="limitHeight1"
                  @cellClick="onCellClickGrd02"          
                  :filter_paras="[
                      this.modelSearch.P_TCO_COMPANY_PK,
                      this.modelSearch.P_TCO_BUSPLACE_PK,
                      this.modelSearch.P_MONTH,
                      this.modelSearch.P_TOTAL_ALLOCATION  
                    ]"                   
                  :update_paras="[ 
                    'PK'                       
                    ]"
                :header="[           
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },     
                  {dataField: 'RODO_DATE',caption: this.$t('rodo_date'), allowEditing: false, dataType: 'date' },                                              
                  {dataField: 'RODO_SLIP_NO',caption: this.$t('rodo_no'), allowEditing: false },                        
                  {dataField: 'RO_DO_TYPE',caption: this.$t('ro_do_type'), allowEditing: false },                 
                  {dataField: 'NUM_OF_EMP',caption: this.$t('num_of_emp'), allowEditing: false, formatFloat: 0 },  
                  {dataField: 'HANDLING_QTY',caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 0 }, 
                  {dataField: 'CCY',caption: this.$t('ccy'), allowEditing: false },
                  {dataField: 'HANDLING_AMOUNT',caption: this.$t('handling_amount'), allowEditing: false, formatFloat: 0 },                                        
                  {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false },                 
                  {dataField: 'RODO_M_PK',caption: 'RODO_M_PK', allowEditing: false, visible: false },
                  {dataField: 'RODO_TYPE',caption: this.$t('rodo_type'), allowEditing: true },
                                                                                            
                ]"                    
                />
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" > 

              <v-col md="4" class="pt-0">
                <BaseInput v-model="modelSet.P_ALLOCATION_02" :label="$t('percent_allocation_update')" number="4" >   
                  <template v-slot:append>                            
                    <BaseButton icon_type="down" onlyIcon @onclick="onClickButton('btnSetData12')" />
                  </template>
                </BaseInput>                     
              </v-col>  
              <v-col md="6" class="pt-3">  
                    <v-row justify="end" class="mr-1">                        
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch12')"/>                                   
                        <BaseButton icon_type="save" :btn_text="$t('update')" :disabled="isProcessing" @onclick="onClickButton('btnUpdate12')"/>                                                                                
                    </v-row>                                                                                                  
                </v-col>                                                       
            </v-row>  
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView
                  column-resizing-mode="widget"
                  ref="grdDetail12"                   
                  sel_procedure="CW_SEL_CS93020_TAB2_2"
                  upd_procedure="CW_UPD_CS93020_TAB2_2"
                  @setDataSource="onAfterLoad('4')"
                  select_mode="Multiple"
                  :auto_load="false"
                  :max_height="limitHeight2"
                            
                  :filter_paras="[
                      this.modelSearch.P_TCO_COMPANY_PK,
                      this.modelSearch.P_TCO_BUSPLACE_PK,
                      this.modelSearch.P_MONTH,
                      this.modelSearch.P_RODO_M_PK,                      
                      this.modelSearch.P_RODO_TYPE                             
                    ]"                   
                  :update_paras="[ 
                    'SEQ','EMP_ID','FULL_NAME','ORG_NAME','POSITION','TOTAL_QTY','HANDLING_QTY','ALLOCATE_PERCENT','HANDLING_AMOUNT','DESCRIPTION','TLG_CW_EMP_MAP_PK'              
                    ]"
                :header="[      
                  {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false },
                  {dataField: 'EMP_ID',caption: this.$t('employee_id'), allowEditing: false },                                              
                  {dataField: 'FULL_NAME',caption: this.$t('employee_name'), allowEditing: false },                        
                  {dataField: 'ORG_NAME',caption: this.$t('org_name'), allowEditing: false },
                  {dataField: 'POSITION',caption: this.$t('position_name'), allowEditing: false }, 
                  {dataField: 'TOTAL_QTY',caption: this.$t('total_qty'), allowEditing: false, formatFloat: 0 },  
                  {dataField: 'HANDLING_QTY',caption: this.$t('handling_qty'), allowEditing: false, formatFloat: 0 },                                        
                  {dataField: 'ALLOCATE_PERCENT',caption: this.$t('allocate_percent'), allowEditing: true, formatFloat: 4 }, 
                  {dataField: 'HANDLING_AMOUNT',caption: this.$t('handling_amount'), allowEditing: false, formatFloat: 0 },
                  {dataField: 'DESCRIPTION',caption: this.$t('description'), allowEditing: true },
                  {dataField: 'TLG_CW_EMP_MAP_PK',caption: 'TLG_CW_EMP_MAP_PK', allowEditing: false, visible: false },                                                                                         
                ]"                                     
                />
              </v-col>
            </v-row>
          </BaseTab>
        </BaseTabs> 
      </v-col>
    </v-row>                
           
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";



export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    dataList: {
      lstCompany1: [],
      lstBizCenter1: [],
      lstTotalAllocation:[],
      selectedDatas:[]
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
       
    modelSet: {            
      P_ALLOCATION_01: 0,
      P_ALLOCATION_02: 0,
    },
    modelSearch:{
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_MONTH: "",      
      P_EMP_SEARCH: "",
      P_RODO_SEARCH: "",
      P_THR_EMP_PK: "",
      P_TOTAL_ALLOCATION: "",
      P_RODO_M_PK: "",
      P_RODO_TYPE: "",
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
    this.dataList.lstTotalAllocation = [{CODE: '', NAME: this.$t('all')},{CODE: '100', NAME: this.$t('equal_to_100')}, {CODE: '<>100', NAME: this.$t('not_equal_to_100')}];    
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
         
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
    limitHeight1() {
      return this.windowHeight * 0.3;
    },
    limitHeight2() {
      return this.windowHeight * 0.3;
    }
  },
  methods: {
    //========================================================
    onCellClickGrd01(_event){
      this.modelSearch.P_THR_EMP_PK = _event.data.THR_EMPLOYEE_PK;
      this.onClickButton("btnSearch11");
    },
    onCellClickGrd02(_event){
      this.modelSearch.P_RODO_M_PK = _event.data.RODO_M_PK;
      this.modelSearch.P_RODO_TYPE = _event.data.RODO_TYPE;
      this.onClickButton("btnSearch12");
    },
    onAfterLoad(id)
    {
      switch (id)
      {
        case '1':
            //this.returnRows1 = this.$refs.grdDetail01.getDataSource().length;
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

    onSetData11()
    {
      let arrRowSelected =  this.$refs.grdDetail11.getSelectRowsData();
      if (arrRowSelected.length == 0)
      {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
        return;
      }
      else
      {
        this.$refs.grdDetail11.getSelectRowsData().forEach((element) => {
          this.$refs.grdDetail11.setCellValue('ALLOCATE_PERCENT',this.modelSet.P_ALLOCATION_01,element.TLG_CW_EMP_MAP_PK, 'TLG_CW_EMP_MAP_PK');  
        });       
      }
    },

   onSetData12()
    {
      let arrRowSelected =  this.$refs.grdDetail12.getSelectRowsData();
      if (arrRowSelected.length == 0)
      {
        this.$refs.alertDialog.showAlert("warning", "warning", this.$t("please_select_detail_first"));
        return;
      }
      else
      {
        this.$refs.grdDetail12.getSelectRowsData().forEach((element) => {
          this.$refs.grdDetail12.setCellValue('ALLOCATE_PERCENT',this.modelSet.P_ALLOCATION_02,element.TLG_CW_EMP_MAP_PK, 'TLG_CW_EMP_MAP_PK');  
        });       
      }
    },
   
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch01":
          this.$refs.grdDetail01.loadData();        
          break;
        case "btnSearch11":
          this.$refs.grdDetail11.loadData();        
          break;   
        case "btnSetData11":
          this.onSetData11();        
          break;    
        case "btnUpdate11":
          this.$refs.grdDetail11.saveData();        
          break;
        case "btnSearch02":
          this.$refs.grdDetail02.loadData();        
          break;  
        case "btnSearch12":
          this.$refs.grdDetail12.loadData();        
          break;  
        case "btnSetData12":
          this.onSetData12();        
          break;    
        case "btnUpdate12":
          this.$refs.grdDetail12.saveData();        
          break;           
       
        case "btnProcess":
          this.objClick = "btnProcess";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_process_data")
          );
          break;
        case "btnConfirm":
          this.objClick = "btnConfirm";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_confirm")
          );
          break;  
        case "btnCancel":
          this.objClick = "btnCancel";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_cancel")
          );
          break;   
         
        case "btnAgreeCF":    
          if (this.objClick == "btnProcess") {
            this.onProcess("LOAD");          
          } else if (this.objClick == "btnConfirm") {
            this.onProcess("CONFIRM");  
          } else if (this.objClick == "btnCancel") {
            this.onProcess("CANCEL");  
          } 
          
          break;        
      }
    },
    async onProcess(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS93020_LOAD",
        para: [action,
              this.modelSearch.P_TCO_COMPANY_PK,
              this.modelSearch.P_TCO_BUSPLACE_PK,
              this.modelSearch.P_MONTH
              ],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success","Information",this.$t("success"));
        this.$refs.grdDetail01.Clear();   
        this.$refs.grdDetail02.Clear(); 
        this.$refs.grdDetail11.Clear(); 
        this.$refs.grdDetail12.Clear();       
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
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100','LGCM0130'],  this.user.TCO_COMPANY_PK  );
    //   this.dataList.lstCurrency01 = lstCommoncode[0];
    //   this.dataList.lstPriceType01 = lstCommoncode[1];   
      
    //   this.dataList.lstCurrency02 =  [...this.dataList.lstCurrency01];
    //   this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });                    
    //   this.modelSearch.lstCurrency01 = "";   
    //   if (this.dataList.lstCurrency02.length > 0) {
    //         this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
    //   }       
      
    //   this.dataList.lstPriceType02  = [...this.dataList.lstPriceType01];
    //   this.dataList.lstPriceType01.unshift({ CODE: "", NAME: "All" });
    //   if (this.dataList.lstPriceType01.length > 0) {
    //         this.modelSearch.lstPriceType01 = this.dataList.lstPriceType01[0]["CODE"];
    //       }  
    //  if (this.dataList.lstPriceType02.length > 0) {
    //         this.modelSet.lstPriceType02 = this.dataList.lstPriceType02[0]["CODE"];
    //       }     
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
