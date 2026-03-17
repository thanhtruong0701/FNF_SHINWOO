<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">  
    
    <BaseTabs>
      <BaseTab :name="$t('tab_daily')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pl-3 pt-0">              
                <BaseDatePicker v-model="dtMTo" month default :label="$t('month')"></BaseDatePicker>                                        
              </v-col>             
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(1)"/>
                </v-row>
              </v-col>      
               <v-col cols="9" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="process" :btn_text="$t('target_setting')" :disabled="isProcessing" @onclick="OnSearch(3)"/>
                </v-row>
              </v-col>        
            </v-row>

              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.35" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_9020OTM100_01" 
                    :filter_paras="[
                                  dtMTo                                  
                                  ]"  
                    @onCellPrepared = "onCellPreparedGrid11"
                    />                     
                </v-col>             
              </v-row>
              
              <v-row align="center" justify="space-between" class="pt-0">              
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail12" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.35" 
                    :header="dataList.headerGrid12" 
                    sel_procedure="LG_SEL_9020OTM100_02" 
                    :filter_paras="[
                                  dtMTo                                 
                                  ]"  
                    @onCellPrepared = "onCellPreparedGrid12"
                    />                     
                </v-col>
              </v-row>
    
      </BaseTab>
      <BaseTab :name="$t('tab_monthly')">
            <v-row align="center" justify="space-between" class="pt-1">           
              <v-col cols="2" class="pl-3 pt-0">              
                <BaseDatePicker v-model="dtYFrom" year default :label="$t('from_year')"></BaseDatePicker>                                       
              </v-col>              
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="OnSearch(2)"/>
                </v-row>
              </v-col>
              <v-col cols="9" class="pt-0">
                
              </v-col>
            </v-row>
        
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.35" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_9020OTM100_03" 
                    :filter_paras="[                                 
                                  dtYFrom                                 
                                  ]"  
                    @onCellPrepared = "onCellPreparedGrid21"
                    />                     
                </v-col>
              </v-row>
            
              <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail22" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="this.windowHeight * 0.35" 
                    :header="dataList.headerGrid22" 
                    sel_procedure="LG_SEL_9020OTM100_04" 
                    :filter_paras="[
                                  dtYFrom                                 
                                  ]"  
                    @onCellPrepared = "onCellPreparedGrid22"
                    />                     
                </v-col>
              </v-row>
           
      </BaseTab>     
    </BaseTabs>            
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

    isBegin: 1,
    dtMTo:  "" ,  
    dtYFrom:"",
  
    dataList: {
      headerGrid01: [],
      headerGrid11: [],
      headerGrid21: [],
      headerGrid02: [],
      headerGrid12: [],       
    },
    isShowMess: "N",
    selectedTab: "1",
    
    lstHeader01:[],
    limitHeight01: 0,
    limitHeight02: 0,
    objClick: "",
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */
  //  this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
  //  this.GSF20_LG_SEL_WORK_PROCESS_01();
   this.dtYFrom = new Date().toISOString().substr(0, 4);
   this.limitHeight();
   this.initView();
  //  this.getWeekDF();
  },

 watch: {      
    dtMTo(val)
    {
      this.getHeader01(1);
    },
    dtYFrom(val)
    {
      if (this.isBegin === 0)
      {
        this.OnSearch(2);
      }
    },
   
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
      this.limitHeight02 =  this.windowHeight - 250;
    },
    
    processHeader(id) {      
                this.dataList.headerGrid01 = [{
                    dataField: "COL00",
                    caption:  this.lstHeader01[0]["COL00"],
                    allowEditing: false,
                    width: 80                
                 },         
               ];
                this.dataList.headerGrid02 = [...this.dataList.headerGrid01];
                let fieldCaption = "";
                let fieldCaption2 = "";
                let fieldName = "";
                let fieldWidth = 45;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(2, '0');                    
                    fieldCaption = this.lstHeader01[0][fieldName];    
                    fieldCaption2 = this.lstHeader01[1][fieldName]; 

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid01.push(this.pushColumn(fieldName, fieldCaption, fieldCaption2, fieldWidth, 0));                        
                      this.dataList.headerGrid02.push(this.pushColumn(fieldName, fieldCaption, fieldCaption2, fieldWidth, 2));                        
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
                
                this.dataList.headerGrid01.push({dataField: "COL32", caption: this.lstHeader01[1]["COL32"], alignment: "center", allowEditing: false,  width: 100});                        
                this.dataList.headerGrid02.push({dataField: "COL32", caption: this.lstHeader01[1]["COL32"], alignment: "center", allowEditing: false,  width: 40, formatFloat: 2}); 
                this.dataList.headerGrid02.push({dataField: "COL33", caption: this.$t("defect_rate"), alignment: "center", allowEditing: false,  width: 60, formatFloat: 2}); 
              switch(id)      
              {
                case 1:
                  this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
                  this.dataList.headerGrid12 = [...this.dataList.headerGrid02];
                  this.$refs.grdDetail11.reRender();  
                  this.$refs.grdDetail12.reRender();   
                  this.$refs.grdDetail11.loadData();
                  this.$refs.grdDetail12.loadData();               
                break;               
              }
      },   
    pushColumn(fieldName, fieldCaption1, fieldCaption2, fieldWidth, isNumber) {
                let col;
                if (isNumber === 0)
                {
                  col = {
                        caption: fieldCaption1,
                        alignment: "center",
                        allowEditing: false,                         
                        columns: [{dataField: fieldName, caption: fieldCaption2, alignment: "center", allowEditing: false, width: fieldWidth }]            
                    };
                }
                else
                {
                  col = {
                        caption: fieldCaption1,
                        allowEditing: false,
                        alignment: "center",                        
                        columns: [{dataField: fieldName, caption: fieldCaption2, alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]
                    }; 
                }
                return col;
            },
   
    initView() {
                this.dataList.headerGrid01 = 
                [{
                    dataField: "-",
                    caption: this.$t("-"),
                    allowEditing: false                  
                 }
               ];
               this.dataList.headerGrid11 = [...this.dataList.headerGrid01];          
               this.dataList.headerGrid12 = [...this.dataList.headerGrid01];
              let fieldWidth = 80;
              let isNumber = 2;

                this.dataList.headerGrid21 = [{
                    dataField: "COL00",
                    caption: this.dtYFrom ,
                    allowEditing: false,
                    width: 80                
                 },   
                 {
                    caption: this.$t("jan"), allowEditing: false, 
                    columns: [{dataField: "COL01", caption: "1", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 }, 
                 {
                    caption: this.$t("fab"), allowEditing: false, 
                    columns: [{dataField: "COL02", caption: "2", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 },  
                 {
                    caption: this.$t("mar"), allowEditing: false, 
                    columns: [{dataField: "COL03", caption: "3", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 }, 
                 {
                    caption: this.$t("apr"), allowEditing: false, 
                    columns: [{dataField: "COL04", caption: "4", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 },  
                 {
                    caption: this.$t("may"), allowEditing: false, 
                    columns: [{dataField: "COL05", caption: "5", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 }, 
                 {
                    caption: this.$t("jun"), allowEditing: false, 
                    columns: [{dataField: "COL06", caption: "6", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 },       
                 {
                    caption: this.$t("jul"), allowEditing: false, 
                    columns: [{dataField: "COL07", caption: "7", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 }, 
                 {
                    caption: this.$t("aug"), allowEditing: false, 
                    columns: [{dataField: "COL08", caption: "8", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 },  
                 {
                    caption: this.$t("sep"), allowEditing: false, 
                    columns: [{dataField: "COL09", caption: "9", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 }, 
                 {
                    caption: this.$t("oct"), allowEditing: false, 
                    columns: [{dataField: "COL10", caption: "10", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 },  
                 {
                    caption: this.$t("nov"), allowEditing: false, 
                    columns: [{dataField: "COL11", caption: "11", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 }, 
                 {
                    caption: this.$t("dec"), allowEditing: false,
                    columns: [{dataField: "COL12", caption: "12", alignment: "center", allowEditing: false, width: fieldWidth}]                
                 },  
                 {
                    dataField: "COL13",
                    caption: this.$t("avg"),
                    allowEditing: false,
                    width: 80                
                 },   
                 {
                    dataField: "-",
                    caption: "-",
                    allowEditing: false,              
                 },             
               ];

               this.dataList.headerGrid22 = [{
                    dataField: "COL00",
                    caption: this.dtYFrom ,
                    allowEditing: false,
                    width: 80                
                 },   
                 {
                    caption: this.$t("jan"), allowEditing: false, 
                    columns: [{dataField: "COL01", caption: "1", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 }, 
                 {
                    caption: this.$t("fab"), allowEditing: false, 
                    columns: [{dataField: "COL02", caption: "2", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 },  
                 {
                    caption: this.$t("mar"), allowEditing: false, 
                    columns: [{dataField: "COL03", caption: "3", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 }, 
                 {
                    caption: this.$t("apr"), allowEditing: false, 
                    columns: [{dataField: "COL04", caption: "4", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 },  
                 {
                    caption: this.$t("may"), allowEditing: false, 
                    columns: [{dataField: "COL05", caption: "5", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 }, 
                 {
                    caption: this.$t("jun"), allowEditing: false, 
                    columns: [{dataField: "COL06", caption: "6", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 },       
                 {
                    caption: this.$t("jul"), allowEditing: false, 
                    columns: [{dataField: "COL07", caption: "7", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 }, 
                 {
                    caption: this.$t("aug"), allowEditing: false, 
                    columns: [{dataField: "COL08", caption: "8", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 },  
                 {
                    caption: this.$t("sep"), allowEditing: false, 
                    columns: [{dataField: "COL09", caption: "9", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 }, 
                 {
                    caption: this.$t("oct"), allowEditing: false, 
                    columns: [{dataField: "COL10", caption: "10", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 },  
                 {
                    caption: this.$t("nov"), allowEditing: false, 
                    columns: [{dataField: "COL11", caption: "11", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 }, 
                 {
                    caption: this.$t("dec"), allowEditing: false,
                    columns: [{dataField: "COL12", caption: "12", alignment: "center", allowEditing: false, width: fieldWidth, formatFloat: isNumber }]                
                 },  
                 {
                    dataField: "COL13",
                    caption: this.$t("avg"),
                    allowEditing: false,
                    width: 80                
                 },  
                 {
                    dataField: "-",
                    caption: "-",
                    allowEditing: false,              
                 },               
               ];
             
    },

    OnSearch(obj) {   
      if (obj === 1) {
        this.$refs.grdDetail11.loadData();
        this.$refs.grdDetail12.loadData();                   
      }    
      else if (obj === 2) {
        this.isBegin = 0;
        this.$refs.grdDetail21.loadData();
        this.$refs.grdDetail22.loadData();                   
      }       
        
    },
    onCellPreparedGrid11(e) {            
      if (e.rowType === "header")
      {
        
        if (e.column.caption == "Sun")
         {
           e.cellElement.style.color = "#FF0000"
         }
         else if (e.column.caption == "Sat")
         {
           e.cellElement.style.color = "#0000FF"
         }   
         else
         {
           try
           {
             //console.log(this.lstHeader01[0][e.column.dataField]);
             if (this.lstHeader01[0][e.column.dataField] == "Sun")
              {
                e.cellElement.style.color = "#FF0000"
              }
              else if (this.lstHeader01[0][e.column.dataField] == "Sat")
              {
                e.cellElement.style.color = "#0000FF"
              }  
           }
           catch
           {

           }
         } 
        
      }
      else if(e.rowType === "data") {                
         if (e.value == "X")
         {
           e.cellElement.style.color = "#FF0000"
         }
         else if (e.value == "O")
         {
           e.cellElement.style.color = "#0000FF"
         }       
      }  
    },
    onCellPreparedGrid12(e) {      
      
      if (e.rowType === "header")
      {
        
        if (e.column.caption == "Sun")
         {
           e.cellElement.style.color = "#FF0000"
         }
         else if (e.column.caption == "Sat")
         {
           e.cellElement.style.color = "#0000FF"
         }   
         else
         {
           try
           {
             //console.log(this.lstHeader01[0][e.column.dataField]);
             if (this.lstHeader01[0][e.column.dataField] == "Sun")
              {
                e.cellElement.style.color = "#FF0000"
              }
              else if (this.lstHeader01[0][e.column.dataField] == "Sat")
              {
                e.cellElement.style.color = "#0000FF"
              }  
           }
           catch
           {

           }
         }         
      }
      else if(e.rowType === "data") {       
         let nDefect_rate = e.data.COL33;        
         if (e.value <= nDefect_rate)
         {
           e.cellElement.style.color = "#0000FF"
         } 
         else if (e.value > nDefect_rate)
         {
           e.cellElement.style.color = "#FF0000"
         }       
      }  
    },
    onCellPreparedGrid21(e) {      
     if(e.rowType === "data") {                
         if (e.value == "X")
         {
           e.cellElement.style.color = "#FF0000"
         }
         else if (e.value == "O")
         {
           e.cellElement.style.color = "#0000FF"
         }       
      }  
    },
    onCellPreparedGrid22(e) {      
      if(e.rowType === "data") {       
         let nDefect_rate = e.data.COL14;        
         if (e.value <= nDefect_rate)
         {
           e.cellElement.style.color = "#0000FF"
         } 
         else if (e.value > nDefect_rate)
         {
           e.cellElement.style.color = "#FF0000"
         }      
      }
    },
      
    async getHeader01(obj) {

        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM100_01",
          para: [this.dtMTo]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader(obj);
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
