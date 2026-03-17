<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card class="pa-2 pt-0">
     <v-row align="center" justify="space-between" class="pt-1">
              <v-col cols="2" class="pt-0">              
                <BaseDatePicker v-model="dtDateFrom" default :label="$t('date')"></BaseDatePicker>                                        
              </v-col>
          
              <v-col cols="2" class="pt-0">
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
              <v-col md="1" class="pt-0">
                <BaseCheckbox :label="$t('show_lot_no')" true-value="Y" false-value="N" v-model="common.chk_lot_no" /> 
              </v-col>  
              <v-col cols="2" class="pt-0">
                <BaseInput
                    v-model="common.txtLotNo"
                    :label="$t('lot_no')"
                    :disabled="common.chk_lot_no =='N'"
                  />                    
              </v-col> 
              <v-col cols="4" class="pt-0">
                  <v-row justify="end" class="mr-1">
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="this.disSearch01!=0" @onclick="OnSearch(1)"/>
                  </v-row>
              </v-col>
              
            </v-row>
            <v-row align="center" justify="space-between" class="pt-0">
                <v-col cols="12" class="pt-0">
                  <!-- <DataGridView ref="grdDetail11" 
                    column-resizing-mode="widget" 
                    :auto_load="false" select_mode="MultipleHideBox" 
                    :max_height="grdHeight11" 
                    :header="dataList.headerGrid11" 
                    sel_procedure="LG_SEL_MECA160_01" 
                    :filter_paras="[
                                  dtDateFrom,
                                  common.lstCompany,
                                  user.PK,
                                  common.txtItemPK
                                  ]"  
                    @setDataSource="onAfterLoad('11')" 
                    @onRowPrepared = "onRowPreparedGrid11"             
                    />     -->
                     <BaseGridView
                  ref="grdDetail11"
                  :header="dataList.headerGrid11" 
                  sel_procedure="LG_SEL_MECA160_01"
                  :multiselect="true"
                  :headertype="1"
                  
                   :filter_paras="[
                                  dtDateFrom,
                                  common.lstCompany,
                                  user.PK,
                                  common.txtItemPK,
                                  common.chk_lot_no,
                                  common.txtLotNo
                                  ]"  
                  :height="gridHeight"
                 @setDataSource="onAfterLoad('11')" 
                    @onRowPrepared = "onRowPreparedGrid11"      
                />                 
                </v-col>             
            </v-row>         
    </v-card>    
    
    <itemdialog ref="refItemDialog" @callBackData="callBackItem" />
    <confirm-dialog ref="confirmDialog" @onConfirm="OnSearch('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>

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
    isRerender: "Y",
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
      lstWorkProcess: "",
      chk_lot_no: "Y",
      txtLotNo: ""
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
     gridHeight() {
      return this._calculateHeight(this.formContainerHeight,90);
    },
  },
  methods: {
    OnSearch(obj) {  
        if (obj == 1)
        {
          this.disSearch01 = 1; 
          if (this.isRerender != this.common.chk_lot_no) 
          {
         
            //this.$refs.grdDetail11.reRender();  
            this.processHeader1();
          }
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
           this.isRerender = this.common.chk_lot_no;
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
                  [
                  {dataField: "SEQ",caption: this.$t("no"),allowEditing: false,width: 30},
                  {dataField: "PARTNER_NAME",  caption: this.$t("customer"),allowEditing: false,width: 120},
                  {dataField: "LOT_NO",    caption: this.$t("lot_no"),allowEditing: false,width: 100, visible: this.common.chk_lot_no == 'Y'},
                  {dataField: "ITEM_CODE",    caption: this.$t("item_code"),allowEditing: false,width: 150}, 
                  {dataField: "ITEM_NAME",    caption: this.$t("item_name"),allowEditing: false,width: 150},
                  {
                    caption:  this.lstHeader01[0]["COL01"],alignment: 'center',visible: this.lstHeader01[1]["COL01"] == 'Y',format: "###,###,###.#",summaryType:'sum',
                    columns: [
                      {dataField: 'COL01', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL01"] == 'Y'},
                      {dataField: 'COL31', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL01"] == 'Y'},  
                    ]                           
                  },  
                   {
                    caption:  this.lstHeader01[0]["COL02"],alignment: 'center',visible: this.lstHeader01[1]["COL02"] == 'Y',
                    columns: [
                      {dataField: 'COL02', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL02"] == 'Y'},
                      {dataField: 'COL32', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL02"] == 'Y'},
                      
                    ]                           
                  },  
                   {
                    caption:  this.lstHeader01[0]["COL03"],alignment: 'center',visible: this.lstHeader01[1]["COL03"] == 'Y',
                    columns: [
                      {dataField: 'COL03', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL03"] == 'Y'},
                      {dataField: 'COL33', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL03"] == 'Y'},
                      
                    ]                           
                  },  
                    {
                    caption:  this.lstHeader01[0]["COL04"],alignment: 'center',visible: this.lstHeader01[1]["COL04"] == 'Y',
                    columns: [
                      {dataField: 'COL04', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL04"] == 'Y'},
                      {dataField: 'COL34', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL04"] == 'Y'},
                      
                    ]                           
                  },  
                    {
                    caption:  this.lstHeader01[0]["COL05"],alignment: 'center',visible: this.lstHeader01[1]["COL05"] == 'Y',
                    columns: [
                      {dataField: 'COL05', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL05"] == 'Y'},
                      {dataField: 'COL35', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL05"] == 'Y'},
                      
                    ]                           
                  },  
                    {
                    caption:  this.lstHeader01[0]["COL06"],alignment: 'center',visible: this.lstHeader01[1]["COL06"] == 'Y',
                    columns: [
                      {dataField: 'COL06', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL06"] == 'Y'},
                      {dataField: 'COL36', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL06"] == 'Y'},
                      
                    ]                           
                  },  
                    {
                    caption:  this.lstHeader01[0]["COL07"],alignment: 'center',visible: this.lstHeader01[1]["COL07"] == 'Y',
                    columns: [
                      {dataField: 'COL07', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL07"] == 'Y'},
                      {dataField: 'COL37', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL07"] == 'Y'},
                      
                    ]                           
                  },  
                    {
                    caption:  this.lstHeader01[0]["COL08"],alignment: 'center',visible: this.lstHeader01[1]["COL08"] == 'Y',
                    columns: [
                      {dataField: 'COL08', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL08"] == 'Y'},
                      {dataField: 'COL38', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL08"] == 'Y'},
                      
                    ]                           
                  },  
                    {
                    caption:  this.lstHeader01[0]["COL09"],alignment: 'center',visible: this.lstHeader01[1]["COL09"] == 'Y',
                    columns: [
                      {dataField: 'COL09', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL09"] == 'Y'},
                      {dataField: 'COL39', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL09"] == 'Y'},
                      
                    ]                           
                  },  
                    {
                    caption:  this.lstHeader01[0]["COL10"],alignment: 'center',visible: this.lstHeader01[1]["COL10"] == 'Y',
                    columns: [
                      {dataField: 'COL10', caption: this.$t('qty') , allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL10"] == 'Y'},
                      {dataField: 'COL40', caption: this.$t('pallet'), allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL10"] == 'Y'},
                      
                    ]                           
                  },  
                  { dataField: "SUM01",caption: this.$t("sum"),allowEditing: false,formatFloat: 2,width: this.colWidth}, 
                  {
                    caption: this.$t('product'),alignment: 'center',
                    columns: [
                      {dataField: 'COL11', caption: this.lstHeader01[0]["COL11"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL11"] == 'Y'},
                      {dataField: 'COL12', caption: this.lstHeader01[0]["COL12"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL12"] == 'Y'},
                      {dataField: 'COL13', caption: this.lstHeader01[0]["COL13"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL13"] == 'Y'},
                      {dataField: 'COL14', caption: this.lstHeader01[0]["COL14"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL14"] == 'Y'},
                      {dataField: 'COL15', caption: this.lstHeader01[0]["COL15"], allowEditing: false, formatFloat: 2, width: this.colWidth, visible: this.lstHeader01[1]["COL15"] == 'Y'}                                      
                    ]                           
                  },   
                  {dataField: "SUM02",caption: this.$t("sum"),allowEditing: false,formatFloat: 2,width: this.colWidth           },  
                  {dataField: "SUM03",caption: this.$t("total_qty"),allowEditing: false,formatFloat: 2,width: this.colWidth           },
                  // {
                  //   caption: this.$t('shipping'),
                  //   alignment: 'center',
                  //   columns: [
                  //     {dataField: 'SHIP01', caption: this.$t('today'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                  //     {dataField: 'SHIP02', caption: this.$t('month'), allowEditing: false, formatFloat: 2, width: this.colWidth},
                  //     {dataField: 'SHIP03', caption: this.$t('year'), allowEditing: false, formatFloat: 2, width: this.colWidth}                      
                  //   ]                           
                  // },         
                ];            
              this.dataList.headerGrid01.push({dataField: "ZZZZ", caption: "-", allowEditing: false}); 
              console.log(this.dataList.headerGrid01, 'test');
              this.dataList.headerGrid11 = [...this.dataList.headerGrid01];
              //this.$refs.grdDetail11.reRender();  
              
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

    onPopup(obj)
    {             
        if (obj == "ITEM1")
        {
          this.$refs.refItemDialog.multiSelectMode = true;  
          //this.$refs.refItemDialog.txtCompanyPK = this.common.lstCompany ;
          this.$refs.refItemDialog.dialogIsShow = true;
        }
       
     
    },
    onClearData(obj)
    {             
        if (obj == "ITEM1")
        {
          this.common.txtItemPK = '';
          this.common.txtItemName = '';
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
