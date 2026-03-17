<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">

        <v-col md="2" class="pt-0">
          <BaseSelect
            :label="$t('company')"
            v-model="lstCompany"
            :lstData="dataList.lstCompany1"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>   
        <v-col cols="1" class="pt-0">              
          <BaseDatePicker v-model="dtDateFrom" start :label="$t('date_from')"></BaseDatePicker>                                        
        </v-col>
        <v-col cols="1" class="pt-0">
          <BaseDatePicker v-model="dtDateTo" default :label="$t('date_to')"></BaseDatePicker> 
        </v-col>            
        <v-col md="2" class="pt-0">
          <BaseSelect                  
            item-value="PK"
            item-text="TEXT"
            :label="$t('work_proc')"
            :lstData="dataList.lstWorkProcess"
            v-model="lstWP"
          ></BaseSelect>
        </v-col>
        <v-col md="2" class="pt-0">
          <BaseInput
              v-model="txtItemName"
              :label="$t('item')"
              readonly
            >
            <template v-slot:append>
              <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('ITEM1')" />           
              <BaseButton icon_type="find" onlyIcon @onclick="onPopup('ITEM1')" />
            </template>
          </BaseInput>      
        </v-col> 

        <v-col cols="4" class="pt-0">
          <v-row justify="end" class="mr-1">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(3)"/>
          </v-row>
        </v-col>
            
      </v-row>

    </v-card>                
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail31" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.8" 
                    
                    sel_procedure="LG_SEL_MECA150_01_1_NOCACHE" 
                    :filter_paras="[
                                      lstCompany,
                                      dtDateFrom,
                                      dtDateTo,
                                      lstWP,
                                      txtItemPK                                   
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid31"
                    :header="[                 
                    {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center'},
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false, allowMerge: true},
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false, allowMerge: true},
                    {dataField: 'WP_NAME',caption: this.$t('wip_wp'), allowEditing: false},
                   
                    {dataField: 'BEGIN_QTY',caption: this.$t('begin_qty'), allowEditing: false, formatFloat: 0},
                    {
                      caption: this.$t('in_period'),
                      alignment: 'center',                   
                      columns: [
                        {dataField: 'PROD_QTY',caption: this.$t('prod_qty'), allowEditing: false, formatFloat: 0, },
                        {dataField: 'NG_QTY',caption: this.$t('nf_qty'), allowEditing: false, formatFloat: 0},
                        {dataField: 'OUT_QTY',caption: this.$t('stock_out_qty'), allowEditing: false, formatFloat: 0},
                      ]         
                    },                                            
                    {dataField: 'END_QTY',caption: this.$t('end_qty'), allowEditing: false, formatFloat: 0}                            
                  ]"
                    />                     
                </v-col>             
            </v-row>
          
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>

    <itemdialog ref="refItemDialog" @callBackData="callBackItem" />
  </v-container>
</template>

<script>

import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";

import itemdialog from '@/pages/90/20/9020OTM070_POP_ITEM';
export default {
  layout: "default",
  middleware: "user",
  
  components: {
    ConfirmDialog,
    AlertDialog,
    itemdialog
  },
  data: () => ({  
    isBegin: 1,
    
    headerGrid01: [],
    dataList: {

      headerGrid31: [],      
      lstCompany1: [], 
      lstWeek01: [],   
      lstWeek02: [],  
      lstWeekDF: [],     
      lstWorkProcess: [], 
 
    },
    isShowMess: "N",
    selectedTab: "1",
   
      dtDateFrom: ""  ,
      dtDateTo: "",
      lstCompany: "",   
      txtCustomerPK: "" ,
      txtCustomerName: "",
      txtItemPK: "",
      txtItemName: "",
      chk_wi: "N",

    execkey01: "",
    execkey02: "",
    execkey03: "",
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */ 
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   this.limitHeight();
   //this.initView();
   this.getWorkProcess();
   //this.getWeekDF();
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
    
  },
  methods: {
    
    limitHeight() {
      this.limitHeight01 =  this.windowHeight - 250;
    },

    onAfterLoad(obj)
    {
       switch(obj)
       {
         case "12":
            this.$refs.grdDetail12.reFresh();
           break;
      
       }
    },
   
    onPopup(obj)
    {             
        if (obj == "ITEM1")
        {
          this.$refs.refItemDialog.multiSelectMode = true;  
          //this.$refs.refItemDialog.txtCompanyPK = this.lstCompany ;
          this.$refs.refItemDialog.dialogIsShow = true;
        }
       
     
    },
    onClearData(obj)
    {             
        if (obj == "ITEM1")
        {
          this.txtItemPK = '';
          this.txtItemName = '';
        }      
    },
    callBackItem(item){
      if(item){  

                this.txtItemPK = item[0].PK;               
                this.txtItemName = item[0].ITEM_CODE; 
                for( var i=1; i < item.length; i++)	  
                {
                    this.txtItemPK = this.txtItemPK + "," + item[i].PK; 
                    this.txtItemName = this.txtItemName + "," + item[i].ITEM_CODE;  	
                }
                                
                this.txtCustomerPK   = "";
                this.txtCustomerName = "";   
      }
    },

    OnSearch(obj) {            
        this.$refs.grdDetail31.loadData();                
    },



    onRowPreparedGrid31(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
   
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFE599";
       
        }
        else if(e.data.ISTOTAL === 2) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#F9CB9C";
        }       
      }  
    },
    
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_GET_COMMON_LIST",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      this.dataList.lstCompany1.unshift({PK: "", TEXT: ""});
      this.lstCompany = "";
      // if (this.dataList.lstCompany1.length > 0) {
      //   this.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */
    async getWorkProcess() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
        para: null,
      };
      this.dataList.lstWorkProcess = await this._dsoCall(dso, "select", false);
      this.dataList.lstWorkProcess.unshift({PK: "", TEXT: ""});       
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100'],  this.user.TCO_COMPANY_PK  );
      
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
