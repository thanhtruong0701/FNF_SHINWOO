<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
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
        <v-col md="3" class="pt-0">
          <BaseInput
              v-model="common.txtCustomerName"
              :label="$t('customer')"
              readonly
            >
            <template v-slot:append>
              <BaseButton icon_type="reset" onlyIcon @onclick="onClearData('CUSTOMER01')" />           
              <BaseButton icon_type="find" onlyIcon @onclick="onPopup('CUSTOMER01')" />
            </template>
          </BaseInput>  
        </v-col>  
        <v-col md="3" class="pt-0">
          <BaseInput
              v-model="common.txtItemName"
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
          <BaseSelect
            :label="$t('order_type')"
            v-model="common.lstOrderType2"
            :lstData="dataList.lstOrderType2"
            item-text="TEXT"
            item-value="PK"                   
          />         
        </v-col>  
        <v-col md="2" class="pt-0">                   
          <BaseSelect
            :label="$t('defect_rate_type')"
            v-model="common.lstDefRateType"
            :lstData="dataList.lstDefRateType"
            item-text="TEXT"
            item-value="PK"                   
          />         
        </v-col>          
      </v-row>
      <v-row align="center" justify="space-between" class="pt-0">
        <v-col md="2" class="pt-0">         
        </v-col>               
        <v-col md="4" class="pt-0">         
        </v-col>  
        <v-col md="2" class="pt-0" align="end" >
          <i>Default CCY: VND</i>           
        </v-col>      
        <v-col md="2" class="pt-0">                   
          <BaseSelect
            :label="$t('ccy_convert')"
            v-model="common.lstCCYConvert"
            :lstData="dataList.lstCCYConvert"
            item-text="NAME"
            item-value="CODE"                   
          />         
        </v-col>  
        <v-col md="2" class="pt-0" >                   
          <BaseInput
              v-model="common.txtCCYUnit"
              :label="$t('ccy_unit')"  
              :precision="0" 
              number             
            />
        </v-col>          
      </v-row>
    </v-card>    
    <BaseTabs>
      <BaseTab :name="$t('tab_monthly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtMFrom" month default :label="$t('month_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtMTo" month default :label="$t('month_to')"></BaseDatePicker> 
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">                
              </v-col>
              <v-col cols="5" class="pt-0">                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.65" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_9020OTM120_01" 
                    :filter_paras="[
                                  dtMFrom,
                                  dtMTo,
                                  common.txtCustomerPK,
                                  common.txtItemPK,                                  
                                  common.lstCompany,   
                                  common.lstOrderType2,
                                  common.lstDefRateType,                                  
                                  common.lstCCYConvert,   
                                  common.txtCCYUnit
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid11"              
                    />                     
                </v-col>             
            </v-row>      
      </BaseTab>
      <BaseTab :name="$t('tab_weekly')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('from_week')"
                  v-model="dtWFrom"
                  :lstData="dataList.lstWeek01"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col>             
              <v-col cols="1" class="pt-0">              
                <BaseDatePicker v-model="dtYFrom" year default :label="$t('from_year')"></BaseDatePicker>                                       
              </v-col>
              <v-col md="1" class="pt-0">
                <BaseSelect
                  :label="$t('to_week')"
                  v-model="dtWTo"
                  :lstData="dataList.lstWeek02"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col> 
              <v-col cols="1" class="pt-0">
                <BaseDatePicker v-model="dtYTo" year default :label="$t('to_year')"></BaseDatePicker>
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(2)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">
               
              </v-col>
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.65" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_9020OTM120_02" 
                    :filter_paras="[
                                      dtWFrom,
                                      dtYFrom,
                                      dtWTo,
                                      dtYTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,                                  
                                      common.lstCompany,   
                                      common.lstOrderType2,
                                      common.lstDefRateType,                                  
                                      common.lstCCYConvert,   
                                      common.txtCCYUnit
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid21"
                    />                     
                </v-col>             
            </v-row>            
      </BaseTab>
      <BaseTab :name="$t('tab_daily')">
            <v-row align="center" justify="space-between" class="pt-1">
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
              <v-col cols="5" class="pt-0">
                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail31" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.65" 
                    :header="dataList.headerGrid31" 
                    sel_procedure="LG_SEL_9020OTM120_03" 
                    :filter_paras="[
                                      dtDateFrom,
                                      dtDateTo,
                                      common.txtCustomerPK,
                                      common.txtItemPK,                                  
                                      common.lstCompany,   
                                      common.lstOrderType2,
                                      common.lstDefRateType,                                  
                                      common.lstCCYConvert,   
                                      common.txtCCYUnit
                                  ]"  
                    @onRowPrepared = "onRowPreparedGrid31"
                    />                     
                </v-col>             
            </v-row>
      </BaseTab>
    </BaseTabs>            
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="refCustomer" @callBackData="callBackPartner" />
    <itemdialog ref="refItemDialog" @callBackData="callBackItem" />
  </v-container>
</template>

<script>

import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/OTMPartnerDialog_v2';
import itemdialog from '@/pages/90/20/9020OTM070_POP_ITEM';
export default {
  layout: "default",
  middleware: "user",
  
  components: {
    ConfirmDialog,
    AlertDialog,
    'partner-dialog' : PartnerDialog,
    itemdialog
  },
  data: () => ({  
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
      headerGrid02: [],            
      headerGrid03: [],            
      headerGrid11: [],
      headerGrid12: [],
      headerGrid13: [],
      headerGrid21: [],
      headerGrid22: [],
      headerGrid23: [],
      headerGrid31: [],      
      headerGrid32: [],
      headerGrid33: [],
      lstCompany1: [], 
      lstWeek01: [],   
      lstWeek02: [],  
      lstWeekDF: [],     
      lstDefRateType: [{PK: '1', TEXT: 'Per(%)'}, {PK: '2', TEXT: 'PPM'}], 
      lstCCYConvert: [],
      lstOrderType2:[{PK: 'IN', TEXT: 'Internal'}, {PK: 'TR', TEXT: 'Tryout'}, {PK: '', TEXT: 'Select All'}]        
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
      lstOrderType2: "IN",
      lstDefRateType: "1",
      lstCCYConvert: "",
      txtCCYUnit: ""
    },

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
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   this.getListCodes();
   //this.GSF20_LG_SEL_WORK_PROCESS_01();
   
   this.limitHeight();
   this.initView();
   this.getWeekDF();
  },

 watch: {      
    dtYFrom(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListFrom();
      }
    },
    dtYTo(val)
    {
      if (this.isBegin === 0)
      {
        this.getWeekListTo();
      }
    },
    "common.lstCCYConvert"(val)
    {     
      this.getCCYUnit();      
    }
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
    tabchanged1(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail12.reFresh();
           break;
         case 1:
            this.$refs.grdDetail13.reFresh();
           break;  
       }
    },
     tabchanged2(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail22.reFresh();
           break;
         case 1:
            this.$refs.grdDetail23.reFresh();
           break;  
       }
    },
     tabchanged3(val)
    {
      switch(val)
       {
         case 0:
            this.$refs.grdDetail32.reFresh();
           break;
         case 1:
            this.$refs.grdDetail33.reFresh();
           break;  
       }
    },

    onPopup(obj)
    {             
        if (obj == "ITEM1")
        {
          this.$refs.refItemDialog.multiSelectMode = true;  
          //this.$refs.refItemDialog.txtCompanyPK = this.common.lstCompany ;
          this.$refs.refItemDialog.dialogIsShow = true;
        }
        if (obj == "CUSTOMER01")
        {
          this.$refs.refCustomer.dialogIsShow = true;
        }
     
    },
    onClearData(obj)
    {             
        if (obj == "ITEM1")
        {
          this.common.txtItemPK = '';
          this.common.txtItemName = '';
        }
        if (obj == "CUSTOMER01")
        {
          this.common.txtCustomerPK = '';
          this.common.txtCustomerName = '';
        }     
    },
    callBackItem(item){
      if(item){  

                this.common.txtItemPK = item[0].PK;               
                this.common.txtItemName = item[0].ITEM_CODE; 
                for( var i=1; i < item.length; i++)	  
                {
                    this.common.txtItemPK = this.common.txtItemPK + "," + item[i].PK; 
                    this.common.txtItemName = this.common.txtItemName + "," + item[i].ITEM_CODE;  	
                }
                                
                this.common.txtCustomerPK   = "";
                this.common.txtCustomerName = "";   
      }
    },
    callBackPartner(item){
      if(item){  
        this.common.txtCustomerPK = item.PK;
        this.common.txtCustomerName = item.PARTNER_ID+" - "+item.PARTNER_NAME;
      }
    },
    
    processHeader(id) {      
                this.dataList.headerGrid01 = [
                  {
                    dataField: "ROW_NAME",
                    caption: this.$t("type"),                    
                    allowEditing: false,     
                    allowMerge: true,        
                    width: 130
                  },                               
                  {
                      dataField: "COMPANY_NAME",
                      caption: this.$t("company"),
                      allowEditing: false,
                      allowMerge: true,
                      width: 130             
                  },
                  
                  {
                      dataField: "WP_NAME",
                      caption: this.$t("w_process"),
                      allowEditing: false,
                      width: 80             
                  }
                ];
                
                
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 85;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(3, '0');                    
                    fieldCaption = this.lstHeader01[0][fieldName];    

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 0));                                                                  
                    }
                    else
                    {
                      next = 1;
                    }
                    i = i + 1;
                  }
                  catch
                  {
                    next = 1;
                  }
                }
              this.dataList.headerGrid01.push({dataField: "ZZZZ", caption: "-", allowEditing: false});                                            
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid11 = [...this.dataList.headerGrid01];               
                  this.$refs.grdDetail11.reRender();                              
                  this.$refs.grdDetail11.loadData();
                break;
                case 2:
                  this.dataList.headerGrid21 = [...this.dataList.headerGrid01];
                  this.$refs.grdDetail21.reRender();                    
                  this.$refs.grdDetail21.loadData();
                break;
                case 3:
                  this.dataList.headerGrid31 = [...this.dataList.headerGrid01];              
                  this.$refs.grdDetail31.reRender();                 
                  this.$refs.grdDetail31.loadData();                 
                break;
              }
              //this.onProcessData(id); 
              
      },   
    pushColumn(fieldName, fieldCaption,fieldWidth, isNumber) {
                let col;
                if (isNumber === 0)
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth,
                        alignment: "right"
                    };
                }
                else
                {
                  col = {
                        dataField: fieldName,
                        caption: fieldCaption,
                        allowEditing: false,
                        width: fieldWidth, 
                        dataType: 'number',
                        formatFloat: isNumber,                     
                    }; 
                }
                return col;
            },   
    initView() {
                this.dataList.headerGrid01 = 
                [{
                     dataField: "ROW_NAME",
                    caption: this.$t("type"),
                    allowEditing: false,
                    allowMerge: true,                      
                    width: 130
                 },                    
                 {
                    dataField: "COMPANY_NAME",
                    caption: this.$t("company"),
                    allowEditing: false,
                    allowMerge: true,   
                    width: 130             
                 },
                 {
                    dataField: "WP_NAME",
                    caption: this.$t("w_process"),
                    allowEditing: false,
                    width: 80             
                 },
                 {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
               ];
              
               this.dataList.headerGrid11 = [...this.dataList.headerGrid01];            
               this.dataList.headerGrid12 = [...this.dataList.headerGrid01];              
               this.dataList.headerGrid13 = [...this.dataList.headerGrid01];               
            },

    OnSearch(obj) {            
        this.getHeader01(obj);                      
    },

     onCellPreparedGrid11(e) {            
      
      if(e.rowType === "data") { 
        // if (e.column.caption == "ROW_NAME")
        // {
          if (e.value == "PROD QTYzzz (CASTING)")
          {
            e.value = "PROD QTY" + "\n" + "(CASTING)";
            console.log(e, 'test');
            alert(e.value);
          }        
        // }     
      }  
    },

    onRowPreparedGrid11(e) {  
      this.onRowPreparedGrid_ALL(e);          
    },
    onRowPreparedGrid21(e) {  
      this.onRowPreparedGrid_ALL(e);          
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
      this.common.lstCompany = "";
      // if (this.dataList.lstCompany1.length > 0) {
      //   this.common.lstCompany = this.dataList.lstCompany1[0]["PK"];        
      // }     
    },
    /*NOTE: */
    async GSF20_LG_SEL_WORK_PROCESS_01() {
      const dso = {
        type: "list",
        selpro: "GSF20_LG_SEL_WORK_PROCESS_01",
        para: null,
      };
      this.dataList.lstDefRateType = await this._dsoCall(dso, "select", false);
      this.dataList.lstDefRateType.unshift({PK: "", TEXT: ""});
      this.common.lstDefRateType = "";      
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['LGCM0100'],  this.user.TCO_COMPANY_PK  );
      this.dataList.lstCCYConvert = lstCommoncode[0];   
    },

    async getCCYUnit() {
      const dso = {
        type: "process",
        updpro: "LG_SEL_9020OTM120_00_3",
        para: [this.common.lstCCYConvert],
      };
      let result01 = await this._dsoCall(dso, "process", false);     
      if (result01.length > 0)
        {
          this.common.txtCCYUnit = result01[0].CCY_UNIT;
        }    
    },
    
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
        selpro: "LG_SEL_9020OTM120_00_1",
        para: [''],
      };
      this.dataList.lstWeekDF = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstWeekDF.length > 0) {
          this.dtYFrom = this.dataList.lstWeekDF[0]["Y_FROM"];
          this.dtYTo = this.dataList.lstWeekDF[0]["Y_TO"];
           this.getWeekListFrom();           
      }     
    },

    async getHeader01(obj) {
      if (obj === 1) 
      {
        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM120_01",
          para: [this.dtMFrom, this.dtMTo]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
      }
      else if (obj === 2) 
      {
        const dso2 = {
          type: "process",
          updpro: "LG_PRO_9020OTM120_02",
          para: [this.dtWFrom, this.dtYFrom, this.dtWTo, this.dtYTo]
        };
        this.lstHeader01 = await this._dsoCall(dso2, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
      }
      else if (obj === 3) 
      {
        const dso3 = {
          type: "process",
          updpro: "LG_PRO_9020OTM120_03",
          para: [this.dtDateFrom, this.dtDateTo]
        };
        this.lstHeader01 = await this._dsoCall(dso3, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
        }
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
