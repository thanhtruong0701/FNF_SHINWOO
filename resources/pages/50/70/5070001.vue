<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

    <v-row align="center" justify="space-between" no-gutters>               
      <v-col md="12">                 
        <v-card class="pa-2 py-0 rounded" outlined tile>
            <v-row class="pt-1" align="center" justify="space-between" >
              <v-col md="4" class="pt-2">
                <BaseSelect
                  :label="$t('ware_house')"
                  v-model="modelSearch1.P_WH_PK"
                  :lstData="dataList.lstWH"
                  item-text="TEXT"
                  item-value="PK"
                />                            
              </v-col>
              <v-col md="2" class="pt-2">
                <BaseDatePicker v-model="modelSearch1.P_DATE_CHECK" :label="$t('date')" default />       
              </v-col>
              <v-col md="2" class="pt-2"> 
                <BaseInput v-model="modelSearch1.P_RANK_COUNT" :label="$t('ranking_count')" number="0" />                        
              </v-col>      
                                                                            
              <v-col md="4" class="pt-0" align="right" justify="space-between">  
                <v-row justify="end" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch1')"/>    
                  <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="$refs.grdDetail01.exportToExcelDefault()" />                       
                </v-row>                                         
              </v-col>                                          
            </v-row>
                                  
        </v-card>
        
      </v-col>
    </v-row>              
    <v-row align="center" justify="space-between" class="pa-0">
      <v-col cols="12" class="pt-0">
        <DataGridView
          column-resizing-mode="widget"
          ref="grdDetail01"                   
          sel_procedure="LG_SEL_5070001_1"
          upd_procedure=""
          @setDataSource="onAfterLoad"
          select_mode="MultipleHideBox"
          :auto_load="false"
          :max_height="limitHeight"                   
          @onCellPrepared = "onCellPreparedGrid02"
          @cellDblClick="onCellDbClick"
          :filter_paras="[
                this.modelSearch1.P_WH_PK,
                this.modelSearch1.P_DATE_CHECK,                      
                this.modelSearch1.P_RANK_COUNT,                                                                                          
            ]"                   
          :update_paras="[ 
            'PK'                       
            ]"
        :header="headers"                        
        />
      </v-col>
    </v-row>

   
  </v-container>
</template>

<script>

export default {
  layout: "default",
  middleware: "user",

  components: {
  },
  data: () => ({
    dataList: {
      lstWH: [],
    },
    selectedTab: "1",
    CustomerType: "",
    returnRows: 0,   
    modelSearch1:{
      P_WH_PK: "",
      P_DATE_CHECK: "",
      P_RANK_COUNT: "200",     
    },
    colWidth2: 52, 
    colWidth1: 200, 
    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.LG_LST_5070001_1(['WH']); 
    this.monitorWidth = window.innerWidth;
      if (this.monitorWidth - this._menuDrawerWidth - 660 > 470) {
          this.colWidth2 = (this.monitorWidth - (660 + this._menuDrawerWidth)) / 9;
          this.colWidth1 = 200;
        }
        else
        {
          this.colWidth2 = 55;
          this.colWidth1 = (this.monitorWidth - 560) / 3;
        }
    
    //this.getListCodes();
  },


  watch: { 
   _menuDrawerWidth(val)
   {
    this.onReSizeWidth();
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
      return this.windowHeight * 0.8 ;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    },
    headers() {
      return [  
                    {dataField: 'RANK_DE',caption: this.$t('ranking'), allowEditing: false, width: 50}, 
                    {
                      caption: this.$t("type_10"),
                      alignment: "center",
                      columns: [  
                        {dataField: 'ITEM_10',caption: this.$t('item_name'), allowEditing: false, width: this.colWidth1 },                         
                        {dataField: 'QTY_10',caption: this.$t('current_stock'), allowEditing: false, formatFloat: 0, width: this.colWidth2 },   
                        {dataField: 'ACTUAL_STOCK_10',caption: this.$t('actual_stock'), allowEditing: false, formatFloat: 0, width: this.colWidth2  },
                        {dataField: 'SAFE_QTY_10',caption: this.$t('safety_stock'), allowEditing: false, formatFloat: 0, width: this.colWidth2  }, 
                         
                      ]
                    },
                    {
                      caption: this.$t("type_20"),
                      alignment: "center",
                      columns: [             
                        {dataField: 'ITEM_20',caption: this.$t('item_name'), allowEditing: false, width: this.colWidth1 },                         
                        {dataField: 'QTY_20',caption: this.$t('current_stock'), allowEditing: false, formatFloat: 0, width: this.colWidth2 },   
                        {dataField: 'ACTUAL_STOCK_20',caption: this.$t('actual_stock'), allowEditing: false, formatFloat: 0, width: this.colWidth2 }, 
                        {dataField: 'SAFE_QTY_20',caption: this.$t('safety_stock'), allowEditing: false, formatFloat: 0,  width: this.colWidth2},
                       
                      ]
                    },
                    {
                      caption: this.$t("type_30"),
                      alignment: "center",
                      columns: [    
                        {dataField: 'ITEM_30',caption: this.$t('item_name'), allowEditing: false, width: this.colWidth1 },                         
                        {dataField: 'QTY_30',caption: this.$t('current_stock'), allowEditing: false, formatFloat: 0, width: this.colWidth2 },   
                        {dataField: 'ACTUAL_STOCK_30',caption: this.$t('actual_stock'), allowEditing: false, formatFloat: 0,  width: this.colWidth2 },
                        {dataField: 'SAFE_QTY_30',caption: this.$t('safety_stock'), allowEditing: false, formatFloat: 0, width: this.colWidth2 }, 
                         
                      ]
                    }                                                                       
                  ];
    },

  },
  methods: {
    onRowPrepared(e) {      
      if(e.rowType === "data") {
        if(e.data.ISTOTAL === 1) {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFECD9";
        }
      }
    },

    onCellPreparedGrid02(e) {   
      let color1 =  "#FF0000"; // red         
      let color2 =  "#FFFF00"; // yelow  
      if(e.rowType === "data") { 
        
        if (e.column.dataField == "ITEM_10" || e.column.dataField == "QTY_10" || e.column.dataField == "SAFE_QTY_10" || e.column.dataField == "ACTUAL_STOCK_10")
        {
          let status = e.data.CHECK_10;                
          if (status == "1")
          {
            e.cellElement.bgColor = color1
          }
          else if (status == "2")
          {
            e.cellElement.bgColor = color2
          }   
        
         } 
        else if (e.column.dataField == "ITEM_20" || e.column.dataField == "QTY_20" || e.column.dataField == "SAFE_QTY_20" || e.column.dataField == "ACTUAL_STOCK_20")
        {
          let status = e.data.CHECK_20;                
          if (status == "1")
          {
            e.cellElement.bgColor = color1
          }
          else if (status == "2")
          {
            e.cellElement.bgColor = color2
          } 
        
         } 
        else if (e.column.dataField == "ITEM_30" || e.column.dataField == "QTY_30" || e.column.dataField == "SAFE_QTY_30"  || e.column.dataField == "ACTUAL_STOCK_30")
        {
          let status = e.data.CHECK_30;                
          if (status == "1")
          {
            e.cellElement.bgColor = color1
          }
          else if (status == "2")
          {
            e.cellElement.bgColor = color2
          } 
        
         }   
      }  
    },

    onAfterLoad()
    {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },
    onCellDbClick(_event) { 

        this.$refs.refFormDetail.modelSearch1.P_ITEM_NAME  = _event.data.ITEM_NAME;                     
        this.$refs.refFormDetail.modelSearch1.P_WEIGHT_UNIT = _event.data.WEIGHT_UNIT ; 
        this.$refs.refFormDetail.modelSearch1.P_TLG_IT_ITEM_PK = _event.data.TLG_IT_ITEM_PK; 
        this.$refs.refFormDetail.modelSearch1.P_RO_NO    = _event.data.RO_NO; 
        this.$refs.refFormDetail.modelSearch1.P_EXPIRE_DATE = _event.data.EXPIRE_DATE ; 
        this.$refs.refFormDetail.dialogIsShow = true;
                
    },   
   

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch1":        
          this.$refs.grdDetail01.loadData();  
          if (this.monitorWidth != window.innerWidth)
          {
              this.monitorWidth = window.innerWidth;
            this.onReSizeWidth();
          }
          break;        
                                          
        case "btnAgreeCF":    
         
          break;        
      }
    },

   onReSizeWidth()
   {                
                 
        if (this.monitorWidth - this._menuDrawerWidth - 660 > 470) {
          this.colWidth2 = (this.monitorWidth - (660 + this._menuDrawerWidth)) / 9;
          this.colWidth1 = 200;
        }
        else
        {          
          this.colWidth2 = 55;
          this.colWidth1 = (this.monitorWidth - 560) / 3;
        }
        this.$refs.grdDetail01.reRender();                           
   },
    /*NOTE: */
    async LG_LST_5070001_1(_param) {
      const dso = {
        type: "list",
        selpro: "LG_LST_5070001_1",
        para: _param,
      };
      this.dataList.lstWH = await this._dsoCall(dso, "select", false);
      this.dataList.lstWH.push({ PK: "", TEXT: "" });
      if (this.dataList.lstWH.length > 0) {
        this.modelSearch1.P_WH_PK = this.dataList.lstWH[0]["PK"];               
      }
    },

    async getListCodes() {
    //   let lstCommoncode = await this._getCommonCode2( ['CS0035'],  this.user.TCO_COMPANY_PK  );
    //   this.dataList.lstExpiredStatus = lstCommoncode[0];     
    //   this.dataList.lstExpiredStatus.unshift({ CODE: "", NAME: "" });          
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
