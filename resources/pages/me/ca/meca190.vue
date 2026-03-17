<template>
  <v-container fluid class="px-2 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">
        <v-col md="2" class="pt-0">
          <BaseSelect
            :label="$t('company')"
            v-model="common.lstCompany"
            :lstData="dataList.lstCompany1"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>               
        <v-col md="4" class="pt-0">
          <BaseSelect
            :label="$t('process')"
            v-model="common.lstWorkProcess"
            :lstData="dataList.lstWorkProcess"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>  
        <v-col md="2" class="pt-0">                   
          <BaseSelect
            :label="$t('data_type')"
            v-model="common.lstDataType"
            :lstData="dataList.lstDataType"
            item-text="TEXT"
            item-value="PK"  
            @change="OnChangeType()"               
          />         
        </v-col>      
          
        <v-col md="4" class="pt-0">
                      
        </v-col>          
      </v-row>
      <v-row align="center" justify="space-between" class="pt-0">
               <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtDateFrom" start :label="$t('date_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtDateTo" default :label="$t('date_to')"></BaseDatePicker> 
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">
                
              </v-col>
              <v-col cols="4" class="pt-0">
                
              </v-col>
              <v-col cols="1" class="pt-0">
              <v-row justify="begin" class="mr-1">
                <BaseButton btn_type="icon" :icon_type="isShowHideCols ? 'eye_on' : 'eye_off'" :btn_text="isShowHideCols ? $t('hide_cols') : $t('show_cols')" :disabled="isProcessing" @onclick="onShowHideCols" />
              </v-row>
            </v-col>
            </v-row>
    </v-card>    

            


    <v-row align="center" justify="space-between" class="pa-1">
      <v-col cols="12" class="pa-1">
        <DataGridView ref="grdDetail31" 
          column-resizing-mode="widget" 
          :auto_load="false" select_mode="MultipleHideBox" 
          :max_height="this.windowHeight * 0.73" 
        
          :header="[                                    
              {dataField: 'WORK_SHIFT', width: 70,caption: this.$t('work_shift'),allowEditing: false, allowMerge: true },
              {dataField: 'LINE_NAME', width: 180,caption: this.$t('line_name'),allowEditing: false,visible: (this.common.lstDataType == 1)},
              {dataField: 'ITEM_NAME', width: 180,caption: this.$t('item_name'),allowEditing: false,visible: (this.common.lstDataType == 2)},
              {caption: $t('mes_result_all'),alignment: 'center', visible: isShowHideCols,
                  columns: [
                    {dataField: 'MES_GOOD_QTY_ALL',caption: this.$t('good_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_DEFECT_QTY_ALL',caption: this.$t('ng_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_TOTAL_QTY_ALL',caption: this.$t('total_qty'),allowEditing: false, formatFloat: 0,visible: true},
                  ],
              },
              {caption: $t('mes_result_confirm'),alignment: 'center',
                  columns: [
                    {dataField: 'MES_GOOD_QTY',caption: this.$t('good_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_DEFECT_QTY',caption: this.$t('ng_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_TOTAL_QTY',caption: this.$t('total_qty'),allowEditing: false, formatFloat: 0,visible: true},
                  ],
              },
              {caption: $t('mes_income'),alignment: 'center',
                  columns: [
                    {dataField: 'MES_GOOD_QTY_02',caption: this.$t('good_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_DEFECT_QTY_02',caption: this.$t('ng_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_TOTAL_QTY_02',caption: this.$t('total_qty'),allowEditing: false, formatFloat: 0,visible: true},
                  ],
              },
              {caption: $t('mes_income_approve'),alignment: 'center', visible: isShowHideCols,
                  columns: [
                    {dataField: 'MES_GOOD_QTY_03',caption: this.$t('good_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_DEFECT_QTY_03',caption: this.$t('ng_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_TOTAL_QTY_03',caption: this.$t('total_qty'),allowEditing: false, formatFloat: 0,visible: true},
                  ],
              },
              {caption: $t('mes_income_save'),alignment: 'center', visible: isShowHideCols,
                  columns: [
                    {dataField: 'MES_GOOD_QTY_04',caption: this.$t('good_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_DEFECT_QTY_04',caption: this.$t('ng_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'MES_TOTAL_QTY_04',caption: this.$t('total_qty'),allowEditing: false, formatFloat: 0,visible: true},
                  ],
              },
              {caption: $t('gap'),alignment: 'center',
                  columns: [
                    {dataField: 'BAL_GOOD_QTY',caption: this.$t('good_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'BAL_DEFECT_QTY',caption: this.$t('ng_qty'),allowEditing: false, formatFloat: 0,visible: true},
                    {dataField: 'BAL_TOTAL_QTY',caption: this.$t('total_qty'),allowEditing: false, formatFloat: 0,visible: true},
                  ],
              },        
            ]"
          sel_procedure="LG_SEL_MECA190_01_1_NOCHACHE" 
          :filter_paras="[
                        dtDateFrom,
                        dtDateTo,                                
                        common.lstCompany,                                  
                        common.lstWorkProcess,
                        common.lstDataType,
                        ]"  
          @onRowPrepared = "onRowPreparedGrid31"
          />                     
      </v-col>
    </v-row>
        
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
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
    width11: 6,
    width12: 6,
    width21: 6,
    width22: 6,
    width31: 6,
    width32: 6,
    isBegin: 1,
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom:"",
    dtDateTo:"",
    dtYFrom:"",
    dtYTo:"",
    dtWFrom:"",
    dtWTo:"",
    dataList: {
      headerGrid01: [],
      headerGrid11: [],
      headerGrid21: [],
      headerGrid31: [],
      headerGrid02: [],
      headerGrid12: [],
      headerGrid22: [],
      headerGrid32: [],
      lstCompany1: [], 
      lstWeek01: [],   
      lstWeek02: [],  
      lstWeekDF: [],     
      lstWorkProcess: [], 
      lstLine: [],
      lstDataType:[{PK: 1, TEXT: 'Machine'}, {PK: 2, TEXT: 'Product'}]        
    },
    isShowMess: "N",
    selectedTab: "1",
    common: {    
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstCompany: "",   
      txtCustomerPK: "" ,
      txtCustomerName: "",
      txtItemPK: "",
      txtItemName: "",
      lstDataType: 1,
      lstWorkProcess: ""      ,
      lstLine: ""
    },

    isShowHideCols: false,
    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   this.GSF20_LG_SEL_WORK_PROCESS_01();
   
   this.limitHeight();
   //this.initView();
   //this.getWeekDF();
  },

 watch: {      

   },
 
  mounted() {
    /*TODO: */
    this.dtMFrom = new Date().toISOString().substr(0, 4) + "01" ;
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },

  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
      this.limitHeight02 =  this.windowHeight - 250;
    },

    onShowHideCols() {
      this.isShowHideCols = !this.isShowHideCols;
      this.$refs.grdDetail31.reRender();

    },
    //==============================================================================
    OnChangeType()
    {
      if (this.isBegin == 0)
      {
        this.$refs.grdDetail31.loadData();
      }
    },

    OnSearch(obj) {            
        //this.getHeader01(obj);                              
        this.$refs.grdDetail31.loadData();
        if (this.isBegin == 1)
        {
          this.isBegin = 0;
        }
       
    },

    onRowPreparedGrid31(e) {           
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },
  
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ROW_ORD === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";
       
        }
        else if(e.data.ROW_ORD === 3) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FF0000";
        }
        else if(e.data.ROW_ORD === 5) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#00FF00";
        }
      }  
    },
  
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
                type: "list",
                selpro: "sys_sel_list_company",
                para: [this.user.PK] //type array[]
            };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      }     
    },
    /*NOTE: */
    async GSF20_LG_SEL_WORK_PROCESS_01() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
        para: null,
      };
      this.dataList.lstWorkProcess = await this._dsoCall(dso, "select", false);
      //this.dataList.lstWorkProcess.unshift({PK: "", TEXT: ""});
      //this.common.lstWorkProcess = "";
      //this.getLine();
      // if (this.dataList.lstWorkProcess.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */

    async getWeekListFrom() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYFrom],
      };
      this.dataList.lstWeek01 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek01.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWFrom =  this.dataList.lstWeekDF[0]["W_FROM"];   
          this.getWeekListTo();      
        }
        else
        {
          this.dtWFrom = this.dataList.lstWeek01[0]["PK"]; 
        }                   
      }     
    },
    async getWeekListTo() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_GET_WEEKS_BY_YEAR",
        para: [this.dtYTo],
      };
      this.dataList.lstWeek02 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeek02.length > 0) {
        if (this.isBegin === 1)
        {
          this.dtWTo = this.dataList.lstWeekDF[0]["W_TO"];  
          this.isBegin = 0; 
        }
        else
        {
          this.dtWTo = this.dataList.lstWeek02[0]["PK"]; 
        }
      }     
    },
    async getWeekDF() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9020OTM080_00_1",
        para: [''],
      };
      this.dataList.lstWeekDF = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeekDF.length > 0) {
          this.dtYFrom = this.dataList.lstWeekDF[0]["Y_FROM"];
          this.dtYTo = this.dataList.lstWeekDF[0]["Y_TO"];
           this.getWeekListFrom();           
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
