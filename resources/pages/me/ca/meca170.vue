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
            :label="$t('work_process')"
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
        <v-col md="2" class="pt-0">
          <BaseCheckbox :label="$t('lot_no')" true-value="Y" false-value="N" v-model="chk_wi" /> 
        </v-col>       

        <v-col cols="2" class="pt-0">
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
                    :header="dataList.headerGrid31" 
                    sel_procedure="LG_SEL_MECA170_01_1_NOCACHE" 
                    :filter_paras="[
                                      execkey03                                   
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid31"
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
 
    dtDateFrom:"",
    dtDateTo:"",
    
    headerGrid01: [],
    dataList: {
      headerGrid31: [],         
      lstCompany1: [],    
      lstWorkProcess: [],     
      lstStatus:[],
      lstDefect: []
    },
    isShowMess: "N",
    selectedTab: "1",
    
      lstCompany: "",         
      txtItemPK: "",
      txtItemName: "",
      lstStatus: "",
      chk_wi: "N",
      lstWP: "",
   
    lstHeader01:[],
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
   //this.dataList.lstStatus = [{PK: "", TEXT: this.$t('all')}, {PK: "1", TEXT: this.$t('save')}, {PK: "3", TEXT: this.$t('confirm')}, {PK: "4", TEXT: this.$t('prod_in')}, {PK: "5", TEXT: this.$t('stock_out')}, {PK: "2", TEXT: this.$t('cancel')}]
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   //this.getListCodes();
   //this.GSF20_LG_SEL_WORK_PROCESS_01();
   
   this.limitHeight();
   this.initView();
   this.getWorkProcess();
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

    onAfterLoad(obj)
    {
       switch(obj)
       {
         case "12":
            this.$refs.grdDetail12.reFresh();
           break;
         case "13":
            this.$refs.grdDetail13.reFresh();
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
        
    processHeader(id) {      
                this.headerGrid01 = [
                  {
                    dataField: "WORK_SHIFT",
                    caption: this.$t("work_shift"),                    
                    allowEditing: false,                         
                    width: 100,
                    fixed: true
                  },                               
                  {
                      dataField: "ITEM_CODE",
                      caption: this.$t("item_code"),
                      allowEditing: false,                      
                      width: 80,
                      fixed: true             
                  },
                  
                  {
                      dataField: "ITEM_NAME",
                      caption: this.$t("item_name"),
                      allowEditing: false,
                      width: 250,       
                      fixed: true             
                  },
                  {
                      dataField: "LOT_NO",
                      caption: this.$t("lot_no"),
                      allowEditing: false,                      
                      width: 150,
                      visible: (this.chk_wi == 'Y')
                  },
                  {
                      dataField: "C99999",
                      caption: this.$t("good_qty"),
                      allowEditing: false,
                      width: 100,
                      formatFloat: 0             
                  },
                ];
                
            
                let fieldCaption = "";
                let fieldName = "";                
                let fieldWidth = 100;                
                let next = 0;
                let i = 1;
                let lstCol = [];
                for (let i = 0; i < this.dataList.lstDefect.length; i++)
                {
                  fieldName = this.dataList.lstDefect[i].PK ;                   
                  fieldCaption = this.dataList.lstDefect[i].DEFECT_NAME;    
                  lstCol.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, i));                       
                }
                   

                let col = {   
                    caption: this.$t('defect_detail'),
                    alignment: 'center',                  
                    columns: lstCol
                  }; 

                 this.headerGrid01.push(col);  
                
                //console.log(this.headerGrid01);
                this.dataList.headerGrid31 = [...this.headerGrid01];              
                this.$refs.grdDetail31.reRender();                 
                this.$refs.grdDetail31.loadData();
                 
              
      },   
    pushColumn(fieldName, fieldCaption,fieldWidth, i) {
                 let col = {                      
                    dataField: 'C' + fieldName, caption: fieldCaption, allowEditing: false, formatFloat: 0                   
                  }; 
                 
                return col;
            },   
    initView() {
              this.headerGrid01 = [
                  {
                    dataField: "SEQ",
                    caption: this.$t("seq_no"),                    
                    allowEditing: false,                         
                    width: 60
                  },                               
                  {
                      dataField: "ITEM_CODE",
                      caption: this.$t("item_code"),
                      allowEditing: false,                      
                      width: 120             
                  },
                  
                  {
                      dataField: "ITEM_NAME",
                      caption: this.$t("item_name"),
                      allowEditing: false,
                      width: 250             
                  },
                  {
                      dataField: "LOT_NO",
                      caption: this.$t("lot_no"),
                      allowEditing: false,                      
                      width: 250,
                      visible: (this.chk_wi == 'Y')
                  },
                  {
                      dataField: "C99999",
                      caption: this.$t("good_qty"),
                      allowEditing: false,
                      width: 100,
                      formatFloat: 0             
                  },
                  {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
                ];
                

                            
               this.dataList.headerGrid31 = [...this.headerGrid01];               
            },

    OnSearch(obj) {            
        this.getHeader01(obj);                      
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
      //this.dataList.lstDefect = [...this.dataList.lstWorkProcess];
     
      //this.processHeader(1);
        
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCCYConvert = lstCommoncode[0];   
    },

    
    async getHeader01(obj) {
     
        const dso3 = {
          type: "list",
          selpro: "LG_PRO_MECA170_01_1_NOCACHE",
          para: [  this.lstCompany, 
                  this.dtDateFrom,
                  this.dtDateTo,                                   
                  this.txtItemPK,
                  this.lstWP,                                                                                      
                  this.chk_wi   
                 ]
        };
        this.dataList.lstDefect = await this._dsoCall(dso3, "select", false); 
    
        if (this.dataList.lstDefect)
        {
        
            this.execkey03 = this.dataList.lstDefect[0].EXECKEY;                 
            this.processHeader();
                      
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
