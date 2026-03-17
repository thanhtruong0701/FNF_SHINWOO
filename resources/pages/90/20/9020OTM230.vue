<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
      <v-row align="center" justify="space-between" class="pt-2">
        <v-col md="3" class="pt-0">
          <BaseSelect
            :label="$t('company')"
            v-model="common.lstCompany"
            :lstData="dataList.lstCompany1"
            item-text="TEXT"
            item-value="PK"                   
          />                
        </v-col>               
        <v-col md="3" class="pt-0">         
        </v-col>  
        <v-col md="3" class="pt-0">
         
        </v-col>    
           
        <v-col md="2" class="pt-0">
        
        </v-col>   
        <v-col md="1" class="pt-0">                   
          
        </v-col>          
      </v-row>
    </v-card>    
    
    <BaseTabs>
      <BaseTab :name="$t('inventory_status_1_summary')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtDateFrom" default :label="$t('date')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="this.disSearch01!=0" @onclick="OnSearch(1)"/>
                </v-row>
              </v-col>
              <v-col cols="2" class="pt-0">                
              </v-col>
              <v-col cols="7" class="pt-0">                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="grdHeight11" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_9020OTM230_01_1" 
                    :filter_paras="[
                                  dtDateFrom,
                                  common.lstCompany,
                                  user.PK,
                                  ]"  
                    @setDataSource="onAfterLoad('11')" 
                    @onRowPrepared = "onRowPreparedGrid11"             
                    />                     
                </v-col>             
            </v-row>         
      </BaseTab>
      <BaseTab :name="$t('inventory_status_2_by_month')">
            <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtMFrom" month default :label="$t('month_from')"></BaseDatePicker>                                        
              </v-col>
              <v-col cols="2" class="pt-0">
                <BaseDatePicker v-model="dtMTo" month default :label="$t('month_to')"></BaseDatePicker> 
              </v-col>
              <v-col md="2" class="pt-0">
                <BaseSelect
                  :label="$t('process')"
                  v-model="common.lstWorkProcess"
                  :lstData="dataList.lstWorkProcess"
                  item-text="TEXT"
                  item-value="PK"                   
                />                
              </v-col>    
              <v-col cols="1" class="pt-0">
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="this.disSearch02!=0" @onclick="OnSearch(2)"/>
                </v-row>
              </v-col>
              <v-col cols="5" class="pt-0">                
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView ref="grdDetail21" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="grdHeight21" 
                    :header="dataList.headerGrid21" 
                    sel_procedure="LG_SEL_9020OTM230_02_1" 
                    :filter_paras="[
                                  dtMFrom,
                                  dtMTo,
                                  common.lstCompany, 
                                  common.lstWorkProcess, 
                                  user.PK
                                  ]"  
                    @setDataSource="onAfterLoad('21')" 
                    @onRowPrepared = "onRowPreparedGrid21"             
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
    dtMFrom:  "" ,
    dtMTo: "",
    dtDateFrom:"",
    dtDateTo:"",
  
    dataList: {
      headerGrid01: [],
      headerGrid02: [],            

      headerGrid11: [],         
      headerGrid21: [],
      lstCompany1: [], 
     
      lstWorkProcess: []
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
      lstDataType: "1"      ,
      lstWorkProcess: ""
    },
    grdHeight11: 80,
 
    grdHeight21: 80,
   
    lstHeader01:[],
    lstHeader02:[],


    rowsCount11: 0,
   
    rowsCount21: 0,
   
    disSearch01: 0,
    disSearch02: 0,
  
    objClick: "",

 
    TypeHeader: "",

    rowHeight00: 28,
    grdHeight00: 30,
    col02Width: 300,
    colWidth: 90,
    cellDblClickgrdDetail01: {}
  }),
  created() {
    /*TODO: */
   this.SYS_SEL_LIST_COMPANY([this.user.PK, '', '', '', '', 5]);
   this.GSF20_LG_SEL_WORK_PROCESS_01();
   this.getHeader01();
   this.initView();
  // this.getWeekDF();
    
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
    OnSearch(obj) {  
        if (obj == 1)
        {
          this.disSearch01 = 1;  
          this.$refs.grdDetail11.loadData();        
        }          
        else if (obj == 2)
        {
          this.disSearch02 = 1;   
          this.getHeader02();      
        }          
        
    },
    limitHeight01(obj) {
      switch (obj)
      {
        case "11":
            this.grdHeight11 = this.grdHeight00 +  this.rowsCount11 * this.rowHeight00;  
          break;               
        case "21":
            this.grdHeight21 = this.grdHeight00 +  this.rowsCount21 * this.rowHeight00; 
          break;
        
              
      }

    },
    onRowPreparedGrid11(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },
    
    onRowPreparedGrid21(e)
    {
      this.onRowPreparedGrid_ALL(e);
    },

    
    onRowPreparedGrid_ALL(e) {      
      if(e.rowType === "data") {       
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFFF00";       
        }       
      }  
    },
    onAfterLoad(obj)
    {
       switch(obj)
       {
         case "11":
           this.rowsCount11 = this.$refs.grdDetail11.getDataSource().length;                   
           this.disSearch01 = 0;
         break; 
 
         case "21":
           this.rowsCount21 = this.$refs.grdDetail21.getDataSource().length;        
           this.disSearch02 = 0;
         break;        
       }
       this.limitHeight01(obj);
    },


    tabchanged1(val)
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

    
    processHeader1() {      
                 this.dataList.headerGrid01 = 
                  [{
                      dataField: "SEQ",
                      caption: this.$t("no"),
                      allowEditing: false,                  
                      width: 30
                  },                    
                  {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("customer"),
                    allowEditing: false,
                    width: 120          
                  },
                  {
                      dataField: "ITEM_NAME",
                      caption: this.$t("item_name"),
                      allowEditing: false,
                      width: 310           
                  }, 
                  {
                    caption: this.$t('process'),
                    alignment: 'center',
                    columns: [
                      {dataField: 'COL01', caption: this.lstHeader01[0]["COL01"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL01"] == 'Y'},
                      {dataField: 'COL02', caption: this.lstHeader01[0]["COL02"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL02"] == 'Y'},
                      {dataField: 'COL03', caption: this.lstHeader01[0]["COL03"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL03"] == 'Y'},
                      {dataField: 'COL04', caption: this.lstHeader01[0]["COL04"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL04"] == 'Y'},
                      {dataField: 'COL05', caption: this.lstHeader01[0]["COL05"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL05"] == 'Y'},
                      {dataField: 'COL06', caption: this.lstHeader01[0]["COL06"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL06"] == 'Y'},
                      {dataField: 'COL07', caption: this.lstHeader01[0]["COL07"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL07"] == 'Y'},
                      {dataField: 'COL08', caption: this.lstHeader01[0]["COL08"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL08"] == 'Y'},
                      {dataField: 'COL09', caption: this.lstHeader01[0]["COL09"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL09"] == 'Y'},
                      {dataField: 'COL10', caption: this.lstHeader01[0]["COL10"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL10"] == 'Y'} 
                    ]                           
                  },  
                  {
                      dataField: "SUM01",
                      caption: this.$t("sum"),
                      allowEditing: false,
                      formatFloat: 2,
                      width: this.colWidth           
                  }, 
                  {
                    caption: this.$t('product'),
                    alignment: 'center',
                    columns: [
                      {dataField: 'COL11', caption: this.lstHeader01[0]["COL11"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL11"] == 'Y'},
                      {dataField: 'COL12', caption: this.lstHeader01[0]["COL12"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL12"] == 'Y'},
                      {dataField: 'COL13', caption: this.lstHeader01[0]["COL13"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL13"] == 'Y'},
                      {dataField: 'COL14', caption: this.lstHeader01[0]["COL14"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL14"] == 'Y'},
                      {dataField: 'COL15', caption: this.lstHeader01[0]["COL15"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL15"] == 'Y'}                                      
                    ]                           
                  },   
                  {
                      dataField: "SUM02",
                      caption: this.$t("sum"),
                      allowEditing: false,
                      formatFloat: 2,
                      width: this.colWidth           
                  },  
                  {
                    caption: this.$t('shipping'),
                    alignment: 'center',
                    columns: [
                      {dataField: 'SHIP01', caption: this.$t('today'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                      {dataField: 'SHIP02', caption: this.$t('month'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                      {dataField: 'SHIP03', caption: this.$t('year'), allowEditing: false, formatFloat: 2, width: this.colWidth}                      
                    ]                           
                  },         
                ];            
              this.dataList.headerGrid01.push({dataField: "ZZZZ", caption: "-", allowEditing: false}); 
              console.log(this.dataList.headerGrid01, 'test');
              this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
              this.$refs.grdDetail11.reRender();  
              
      },   
    processHeader2() {      
                 this.dataList.headerGrid02 = 
                  [{
                      dataField: "SEQ",
                      caption: this.$t("no"),
                      allowEditing: false,                  
                      width: 30
                  },                    
                  {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("customer"),
                    allowEditing: false,
                    width: 120          
                  },
                  {
                      dataField: "ITEM_NAME",
                      caption: this.$t("item_name"),
                      allowEditing: false,
                      width: 310           
                  },               
                ];
                let fieldCaption = "";
                let fieldName = "";
                let fieldWidth = 90;                
                let next = 0;
                let i = 1;
                while (next == 0)
                {
                  try
                  {
                    fieldName = "COL" + i.toString().padStart(2, '0');                    
                    fieldCaption = this.lstHeader02[0][fieldName];    

                    if (this._hasValue(fieldCaption))
                    {
                      this.dataList.headerGrid02.push(this.pushColumn(fieldName, fieldCaption, fieldWidth, 2));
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
              this.dataList.headerGrid02.push({dataField: "ZZZZ", caption: "-", allowEditing: false});                                          
              this.dataList.headerGrid21 = [...this.dataList.headerGrid02];
              this.$refs.grdDetail21.reRender();    
              this.$refs.grdDetail21.loadData(); 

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
                     dataField: "SEQ",
                    caption: this.$t("no"),
                    allowEditing: false,                  
                    width: 30
                 },                    
                 {
                    dataField: "PARTNER_NAME",
                    caption: this.$t("customer"),
                    allowEditing: false,
                    width: this.col02Width           
                 },
                 {
                    dataField: "ITEM_NAME",
                    caption: this.$t("item_name"),
                    allowEditing: false,
                    width: this.col02Width           
                 },
                 {
                    dataField: "ZZZZ",
                    caption: "-",
                    allowEditing: false            
                 }
               ];
               //this.dataList.headerGrid11 = [...this.dataList.headerGrid01];               
               this.dataList.headerGrid21 = [...this.dataList.headerGrid01];              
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
      this.dataList.lstWorkProcess = await this._dsoCall(dso, "select", false);
      //this.dataList.lstWorkProcess.unshift({PK: "", TEXT: ""});
      if (this.dataList.lstWorkProcess.length > 0) {
        this.common.lstWorkProcess = this.dataList.lstWorkProcess[0]["PK"];        
      }  
      //this.common.lstWorkProcess = "";
      
    },
    
    async getHeader01() {

        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM230_01_1",
          para: [this.dtDateFrom]
        };
        this.lstHeader01 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader01.length > 0)
        {
          this.processHeader1();
        }     
    },
    async getHeader02() {

        const  dso = {
          type: "process",
          updpro: "LG_PRO_9020OTM230_02_1",
          para:  [this.dtMFrom, this.dtMTo]
        };
        this.lstHeader02 = await this._dsoCall(dso, "process", false);     
        if (this.lstHeader02.length > 0)
        {
          this.processHeader2();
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
